# TECHSTORE: Interactive E-commerce Website

**MIS326 Web Programming Final Project — Izmir Bakircay University**  
**Group members:** [Add names and student numbers]  
**Instructor:** [Add instructor name]  
**Submission date:** [Add date]  
**Deployment URL:** [Add URL after publishing]

## 1. Introduction

TECHSTORE is a responsive electronics storefront developed as a university web programming project. It demonstrates how a static website can combine live product data, client-side interaction, browser persistence, and managed authentication without requiring a custom backend.

## 2. Project objectives

The project aims to provide a coherent shopping experience and demonstrate HTML5, CSS3, JavaScript modules, asynchronous API requests, form validation, localStorage, and Firebase Authentication. The implementation also provides a basis for discussing modular code, accessible controls, responsive layouts, and honest boundaries in a demo checkout.

## 3. Project concept

TECHSTORE presents electronics and everyday technology in categories such as computers, phones, audio, and accessories. Product records are provided at runtime by DummyJSON. The catalog can be searched, filtered, sorted, and opened as product details. The cart, wishlist, selected theme, comparison choices, recent products, and browser-local ratings persist in localStorage.

## 4. Design process, wireframes, and mockups

The design uses a shared navigation/footer, a restrained navy/green palette, reusable product cards, and responsive grid layouts. The homepage wireframe is: navigation → hero and call to action → category shortcuts → featured/popular/new products → promotional panel → newsletter → footer. The shop wireframe is: page introduction → search/category/sort controls → price controls → result count → product grid → pagination. The detail wireframe is: breadcrumb → image and product summary → quantity/add action → rating → related products. Cart, account, contact, about, and wishlist use the same spacing and components.

These are textual wireframe descriptions, not screenshots or formal visual mockup artifacts. Students can add their own sketches/screenshots and identify who created them before submission.

## 5. Technologies used

- HTML5 semantic page structure and form controls.
- CSS3 custom properties, Grid, Flexbox, media queries, and reduced-motion handling.
- Vanilla JavaScript ES modules.
- DummyJSON Products API for catalog records.
- Firebase Authentication modular Web SDK for email/password and Google provider flows.
- localStorage for non-sensitive preferences and shopping state.
- GitHub Pages as the intended static hosting target.

## 6. Website architecture

Each page has its own HTML entry file and loads shared CSS and `js/main.js`. JavaScript modules separate API access, Firebase initialization, authentication, catalog rendering, cart, wishlist, ratings, contact form, navigation, theme, and utilities. Paths are relative so a repository-subpath deployment can resolve them. Firebase Authentication manages its own session; the application does not copy passwords or auth tokens into localStorage.

## 7. API integration

`js/api.js` fetches DummyJSON product records and maps responses to a consistent product shape. The shop performs search and filtering over returned data. Product detail uses the numeric API ID. Network, HTTP, and parsing errors are surfaced in the UI. The “Best sellers” heading is a demo grouping based on catalog rating; DummyJSON's response is not used as sales data.

## 8. Firebase Authentication

`js/firebase.js` imports Firebase Web SDK version 10.14.1 and initializes the supplied web app once. `js/auth.js` uses the shared Firebase Auth instance for email registration/sign-in, Google popup (with a limited redirect fallback), `onAuthStateChanged`, and sign-out. The app presents actionable errors for common setup problems. The project owner must enable Email/Password and Google and authorize the local/deployed hostnames before those flows can be confirmed operational.

## 9. Shopping cart implementation

Cart entries use API product IDs, product display details, price, and integer quantity. Adding the same ID updates one line, quantity is bounded from 1 to 99, and totals recalculate from the stored items. Shipping is free at the configured demo threshold; otherwise the interface adds the displayed demo rate. Checkout presents an order preview and clears the cart only after the user completes the demo flow. No payment is processed and no real order is placed.

## 10. Bonus features

The implementation includes persistent wishlist and counter, local star rating distinct from the API catalog rating, theme preference, product comparison (up to three items), recently viewed products, toast feedback, and back-to-top control. Contact and newsletter forms validate input but do not transmit data.

## 11. Responsive design

CSS media queries adapt the navigation, product grid, form layouts, and summaries for narrower screens. The target review widths are 375, 768, 1024, and 1440 pixels. Actual visual verification at these widths must be recorded in `documentation/TESTING_REPORT.md` after testing.

## 12. Challenges and solutions

The project keeps the static hosting constraint while using a dynamic catalog and managed authentication: API requests run in the browser, and Firebase supplies the authentication service. GitHub Pages subpath compatibility is addressed with relative links. API outages are handled with visible errors and retry controls. Client-side demo forms state clearly that no server receives the data.

## 13. Testing

The test checklist is in `documentation/TESTING_REPORT.md`. This draft does not invent results. Students should add the browser, device, date, actual observations, and any fixes after running the checklist. Firebase testing depends on Console configuration; deployment checks depend on the actual repository and domain.

## 14. Conclusion

TECHSTORE demonstrates a maintainable static storefront that integrates external catalog data and Firebase Authentication while providing responsive shopping interactions. Before submission, the group should configure Firebase, test the deployed domain, run the full responsive and interaction checklist, add group and course details, and attach actual evidence requested by the instructor.

## Student actions before submission

- Replace the team, instructor, date, contribution, and deployment placeholders.
- Add official team contact details and brand social profile URLs if the group wants them published; the current social links open platform homepages.
- Enable Firebase providers and authorize local/deployed hostnames, then record real account-test results.
- Complete the remaining testing checklist and attach actual screenshots or other evidence requested by the instructor.
