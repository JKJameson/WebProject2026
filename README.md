- install libraries required
``npm install``


- to minify CSS and JS
``npm run build``


- run the server
``node app.js``


## Shop and cart

- Products are in `data/products.json`. Edit this file to use your own products and images (put images in `public/images/products/hires/`).
- `/shop` lists every product, `/product/1` shows one product, `/cart` shows the cart, `/checkout` is yours to design.
- The cart is saved in the browser's localStorage by `public/js/cart.js`. Any button with `data-add-to-cart="ID"` adds that product.
- To restyle the cart rows, edit `cartItemHTML()` at the top of `cart.js` or style its class names in your CSS.

## Checklist
- [x] Home, About Us, Contact and Shop pages, 6+ products, a page for each
- [x] Cart works and survives a reload; Login, Register and Checkout designed
- [x] No real payment card fields anywhere
- [x] Site checked at 320px, tablet and desktop widths
- [x] CSS custom properties used for colours, fonts and spacing
- [x] No unused HTML or CSS of my own
- [x] <picture> used for art direction or format fallback
- [x] srcset and sizes used for product images
- [x] My CSS and JavaScript minified, and the site serves the minified files
- [x] Accessibility tool (WAVE or axe) run on every main page, issues fixed, screenshots taken
- [x] Whole site tested by keyboard only
- [ ] Lighthouse run in mobile and desktop modes on Home, Shop, a product page and Checkout, before and after screenshots taken
- [ ] Public GitHub repository with regular commits and a README
- [ ] Report completed using the template
- [x] I can explain every part of my work 

