const compression = require('compression');

// load express
const express = require('express');
// load handlebars
const exphbs = require('express-handlebars');

// instantiate express
const app = express();

const PORT = 3000;

// configure express to use handlebars as templating engine
app.engine(
  'hbs',
  exphbs.engine({
    extname: '.hbs',
    // use this layout by default - if you have different layout
    // for say home page - you can toggle this in your code
    defaultLayout: 'default',
    // set location of layouts
    layoutsDir: 'views/layouts',
    // set location of partials - header, footer, etc
    partialsDir: 'views/partials',
    // helpers are small functions you can call from a template
    // e.g. {{euro price}} turns 12.5 into €12.50
    helpers: {
      euro: (amount) => '€' + Number(amount).toFixed(2)
    },
  })
);

// load the product catalogue from a JSON file
// each product has: id, name, description, price, image, alt
const products = require('./data/products.json');
const SITE_NAME = 'The Brewable Bean';
const DEFAULT_DESCRIPTION = 'Ethically sourced coffee beans and freshly ground coffee, roasted for rich aroma and smooth flavour.';

function buildHead(req, title, description, options = {}) {
  const url = `${req.protocol}://${req.get('host')}${options.path || req.path}`;
  const imagePath = options.image || '/images/brand/logo.svg';

  return {
    title,
    description,
    canonical: url,
    url,
    image: `${req.protocol}://${req.get('host')}${imagePath}`,
    type: options.type || 'website',
    robots: options.robots
  };
}
// set the view engine to handlesbards
app.set('view engine', 'hbs');
// where to find all of the view
app.set('views',  'views');

app.use(compression());

// parse HTML form submissions
app.use(express.urlencoded({ extended: true }));
// parse JSON request bodies
app.use(express.json());

// where to find static files - css, images, js

app.use(express.static('public', {
  maxAge: '1y',
  immutable: true
}));

// home page or home route
app.get('/', (req, res) => {

  // set active for navigation
  state={home:true}
  // set specifics for <head>
  head=buildHead(req, `${SITE_NAME} - Home`, DEFAULT_DESCRIPTION, {
    path: '/',
    image: '/images/hero/hero-1200.jpg'
  });

  // featured products
  const featuredProducts = products.slice(0, 3);

  // pass object to to render in "index"
  res.render('index', {state, head, featuredProducts});
  // send this to terminal where node app is running
  console.log('home')

});

// contact route
app.get('/contact', (req, res) => {
    state={contact : true}
    head=buildHead(req, `${SITE_NAME} - Contact`, 'Contact The Brewable Bean for questions about our coffee, orders, and delivery.');
    res.render('contact', { state, head, showForm: true, postDataJson: null });
    console.log('contact')
  });

app.get('/about', (req, res) => {
  const state = { about: true };
  const head = buildHead(req, `${SITE_NAME} - About`, 'Learn about The Brewable Bean and our approach to ethically sourced, expertly roasted coffee.');
  res.render('about', { state, head });
});

app.post('/contact', (req, res) => {
  const state = { contact: true };
  const head = buildHead(req, `${SITE_NAME} - Contact`, 'Contact The Brewable Bean for questions about our coffee, orders, and delivery.');
  const postData = req.body || {};
  const errors = [];

  const name = (postData.name || '').trim();
  const email = (postData.email || '').trim();
  const message = (postData.message || '').trim();

  if (!name || !email || !message) {
    errors.push('Please complete all required fields.');
  }

  // Accept letters, spaces, apostrophes and hyphens (2-80 chars, starts with a letter).
  const namePattern = /^[A-Za-z][A-Za-z '\-]{1,79}$/;
  if (!name) {
    errors.push('Name is required.');
  } else if (!namePattern.test(name)) {
    errors.push('Please enter a valid full name.');
  }

  if (message.length < 10) {
    errors.push('Please enter a message of at least 10 characters.');
  }

  postData.name = name;
  postData.email = email;
  postData.message = message;

  if (errors.length > 0) {
    return res.status(400).render('contact', {
      state,
      head,
      showForm: true,
      errors,
      postData
    });
  }

  res.render('contact', {
    state,
    head,
    showForm: false,
    postData,
    postDataJson: JSON.stringify(postData, null, 2)
  });
});

// register routes - show form and submitted data only (no account creation)
app.get('/register', (req, res) => {
  const state = { register: true };
  const head = buildHead(req, `${SITE_NAME} - Register`, 'Create an account at The Brewable Bean.', { robots: 'noindex, follow' });
  res.render('register', { state, head, showForm: true, postDataJson: null });
});

app.post('/register', (req, res) => {
  const state = { register: true };
  const head = buildHead(req, `${SITE_NAME} - Register`, 'Create an account at The Brewable Bean.', { robots: 'noindex, follow' });
  const postData = req.body || {};
  const errors = [];

  const name = (postData.name || '').trim();
  const email = (postData.email || '').trim();
  const password = postData.password || '';
  const password2 = postData.password2 || '';

  if (!name || !email || !password || !password2) {
    errors.push('Please complete all required fields.');
  }

  const namePattern = /^[A-Za-z][A-Za-z '\-]{1,79}$/;
  if (!name) {
    errors.push('Name is required.');
  } else if (!namePattern.test(name)) {
    errors.push('Please enter a valid full name.');
  }

  if (password !== password2) {
    errors.push('Passwords do not match.');
  }

  postData.name = name;
  postData.email = email;

  if (errors.length > 0) {
    return res.status(400).render('register', {
      state,
      head,
      showForm: true,
      errors,
      postData
    });
  }

  res.render('register', {
    state,
    head,
    showForm: false,
    postData,
    postDataJson: JSON.stringify(postData, null, 2)
  });
});

// login routes - show form and submitted data only (no auth implementation)
app.get('/login', (req, res) => {
  const state = { login: true };
  const head = buildHead(req, `${SITE_NAME} - Login`, 'Login to your The Brewable Bean account.', { robots: 'noindex, follow' });
  res.render('login', { state, head, showForm: true, postDataJson: null });
});

app.post('/login', (req, res) => {
  const state = { login: true };
  const head = buildHead(req, `${SITE_NAME} - Login`, 'Login to your The Brewable Bean account.', { robots: 'noindex, follow' });
  const postData = req.body || {};
  const errors = [];

  const email = (postData.email || '').trim();
  const password = postData.password || '';

  if (!email || !password) {
    errors.push('Please complete all required fields.');
  }

  postData.email = email;

  if (errors.length > 0) {
    return res.status(400).render('login', {
      state,
      head,
      showForm: true,
      errors,
      postData
    });
  }

  res.render('login', {
    state,
    head,
    showForm: false,
    postData,
    postDataJson: JSON.stringify(postData, null, 2)
  });
});



// shop route - lists every product
app.get('/shop', (req, res) => {
  const state = { shop: true };
  const searchQuery = (req.query.q || '').trim();
  const queryLower = searchQuery.toLowerCase();

  const filteredProducts = !searchQuery
    ? products
    : products.filter((product) => {
      const haystack = [product.name, product.category, product.description]
        .join(' ')
        .toLowerCase();
      return haystack.includes(queryLower);
    });

  const head = buildHead(
    req,
    searchQuery ? `Search: ${searchQuery} - ${SITE_NAME}` : `${SITE_NAME} - Shop`,
    searchQuery
      ? `Browse The Brewable Bean coffee results for "${searchQuery}".`
      : 'Shop ethically sourced whole bean and ground coffee at The Brewable Bean.',
    {
      path: '/shop',
      robots: searchQuery ? 'noindex, follow' : 'index, follow'
    }
  );

  res.render('shop', {
    state,
    head,
    products: filteredProducts,
    searchQuery,
    hasSearch: Boolean(searchQuery),
    resultsCount: filteredProducts.length
  });
});

// product detail route - :id is a route parameter
// e.g. /product/3 gives req.params.id === '3'
app.get('/product/:id', (req, res) => {
  // find the one product whose id matches the URL
  const product = products.find((p) => p.id === req.params.id);

  // no match - send a 404 page instead
  if (!product) {
    const head = buildHead(req, 'Product not found - The Brewable Bean', 'The requested coffee product could not be found.', {
      path: req.path,
      robots: 'noindex, follow'
    });
    return res.status(404).render('404', { head });
  }

 // const state = { shop: true };
 const state = {}
  const head = buildHead(req, `${product.name} - ${SITE_NAME}`, product.description, {
    path: `/product/${product.id}`,
    image: `/images/products/800w/${product.image}`,
    type: 'product'
  });
  res.render('product', { state, head, product });
});

// cart route - the page itself is mostly empty;
// public/js/cart.js fills it in from localStorage in the browser
app.get('/cart', (req, res) => {
  const state = { cart: true };
  const head = buildHead(req, `Your cart - ${SITE_NAME}`, 'Review the coffee products in your Brewable Bean shopping cart.', { robots: 'noindex, follow' });
  res.render('cart', { state, head });
});

// checkout route - a starting point for your checkout form
app.get('/checkout', (req, res) => {
  const state = { cart: true };
  const head = buildHead(req, `Checkout - ${SITE_NAME}`, 'Complete your The Brewable Bean order.', { robots: 'noindex, follow' });
  res.render('checkout', { state, head, showForm: true, postDataJson: null });
});

// checkout POST route - show the submitted form data
app.post('/checkout', (req, res) => {
  const state = { cart: true };
  const head = buildHead(req, `Checkout - ${SITE_NAME}`, 'Complete your The Brewable Bean order.', { robots: 'noindex, follow' });
  const postData = req.body || {};
  const errors = [];
  const name = (postData.name || '').trim();
  const email = (postData.email || '').trim();
  const password = postData.password || '';
  const password2 = postData.password2 || '';

  if (!name || !email || !password || !password2) {
    errors.push('Please complete all required fields.');
  }

  // Accept letters, spaces, apostrophes and hyphens (2-80 chars, starts with a letter).
  const namePattern = /^[A-Za-z][A-Za-z '\-]{1,79}$/;
  if (!name) {
    errors.push('Name is required.');
  } else if (!namePattern.test(name)) {
    errors.push('Please enter a valid full name.');
  }

  if (password !== password2) {
    errors.push('Passwords do not match.');
  }

  postData.name = name;
  postData.email = email;

  if (errors.length > 0) {
    return res.status(400).render('checkout', {
      state,
      head,
      showForm: true,
      errors,
      postData
    });
  }

  res.render('checkout', {
    state,
    head,
    showForm: false,
    postData,
    postDataJson: JSON.stringify(postData, null, 2)
  });
});


// sends the product list as JSON so cart.js can look up
// names, prices and images for the ids stored in the cart
// e.g. GET /api/products returns the whole products array
// this is not rendered instead it returns data to the browser in JSON format
app.get('/api/products', (req, res) => {
  res.json(products);
});



// Start the server
// this code will give an error if the port is already in use,
//  for example if you have another terminal running the app

app.listen(PORT, (error) => {
  // error is only set if the server could not start
  if (error) {
    if (error.code === 'EADDRINUSE') {
      console.error(`Port ${PORT} is already in use. Is the app already running in another terminal?`);
    } else {
      console.error('Server failed to start:', error.message);
    }
    process.exit(1); // stop the program with a "failed" exit code
  }

  console.log(`Server is running on http://localhost:${PORT}`);
});