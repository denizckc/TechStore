# TECHSTORE

TECHSTORE is a responsive, static electronics storefront built for the MIS326 Web Programming final project. It uses vanilla JavaScript modules, DummyJSON product data, Firebase Authentication, and localStorage for shopping preferences. It does not process payments or send contact/newsletter messages to a server.

## Run locally

1. Install Python 3, or use another static web server.
2. Open a terminal in this project folder and run `python -m http.server 8000`.
3. Visit `http://localhost:8000`. ES modules and Firebase sign-in should be tested through HTTP, not by opening `index.html` as a file.
4. Follow [FIREBASE_SETUP.md](FIREBASE_SETUP.md) before testing account flows.

The storefront loads product data from DummyJSON. An internet connection is required for the live catalog and Firebase CDN modules. If the catalog request fails, the shop shows a retry state; it does not silently replace API data with invented products.

## Pages

`index.html`, `shop.html`, `product-detail.html`, `cart.html`, `login.html`, `about.html`, `contact.html`, and `wishlist.html` are the site pages. Relative links and asset paths support GitHub Pages project repositories.

## Project docs

- [Firebase setup](documentation/FIREBASE_SETUP.md)
- [API integration](documentation/API_DOCUMENTATION.md)
- [Testing checklist and status](documentation/TESTING_REPORT.md)
- [Project report draft](PROJECT_REPORT.md)
- [Presentation guide](documentation/PRESENTATION_GUIDE.md)

The provided Firebase web app configuration is included in `js/firebase.js` as requested. It is client-side configuration, not a server secret; review API key restrictions and Firebase Security Rules in the Firebase Console. Never add service-account credentials or passwords to this repository.
