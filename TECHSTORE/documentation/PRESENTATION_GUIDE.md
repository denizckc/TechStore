# TECHSTORE presentation guide

## Suggested 7–9 minute demonstration order

1. **Introduction (about 45 seconds).** “Our project is TECHSTORE, a responsive electronics store built for MIS326. It brings product browsing, a persistent demo cart, and account features together in a static website.”
2. **Problem and solution (about 45 seconds).** Explain that product catalogs can be difficult to browse; demonstrate category shortcuts, search, filters, sorting, and product detail navigation.
3. **Technology stack (about 60 seconds).** Point out HTML pages, CSS design system/responsive rules, vanilla JavaScript modules, DummyJSON, Firebase Authentication, localStorage, and GitHub Pages deployment target.
4. **API demo (about 60 seconds).** Search in the shop and open a detail page. Explain that product IDs, prices, descriptions, and catalog ratings come from DummyJSON. Filtering operates over the fetched records. Mention that best-seller grouping uses rating because the API data does not expose sales counts.
5. **Cart demo (about 60 seconds).** Add a product twice, change quantity, navigate away and back, and show the subtotal/shipping summary. Explain the threshold and persistence. Show the checkout preview and say explicitly that it does not take payment or place an order.
6. **Firebase demo (about 60–90 seconds).** After the Console provider and domain setup is complete, register/sign in, show the personalized account state on another page, then sign out. Explain `onAuthStateChanged` and that Firebase manages the session. If Firebase is not configured, describe the implemented flow honestly and show the setup guide instead of claiming a live login succeeded.
7. **Bonus features (about 60 seconds).** Demonstrate wishlist persistence, compare selection/table, a local product rating (distinguished from API rating), theme change, recently viewed products, and contact form validation.
8. **Challenges and conclusion (about 45 seconds).** Discuss static hosting with API/auth services, graceful API errors, and relative paths for GitHub Pages. Summarize what the team learned.

## Simple speaking notes

- “The browser requests current product records from DummyJSON. We map each response into one consistent product format before rendering it.”
- “The cart stores product IDs, quantities, and display information in localStorage so refreshes do not remove it. Firebase handles authentication separately.”
- “We never save a plaintext password ourselves. Firebase's SDK manages the authentication session.”
- “The rating a visitor submits stays in that browser. The catalog rating is supplied by the API, and the interface labels them separately.”
- “This is a demo checkout. We do not collect payment details, contact the payment provider, or place a real order.”

## Possible instructor questions

**Why use DummyJSON?** It provides a free public catalog API suitable for demonstrating asynchronous fetch, mapping, search, filters, and details without creating a backend.

**Why use localStorage for the cart?** The project is a static front end, and localStorage demonstrates persistence across reloads in the same browser. It is not a shared or server-verified cart.

**Is the Firebase API key a secret?** The web app configuration is intended for browser use. It does not replace API key restrictions, provider configuration, or Firebase Security Rules. Service account keys and passwords must remain private.

**Does checkout charge a card?** No. It is a clearly labeled demonstration and does not request card information or process a payment.

**How are best sellers selected?** The free product response has ratings but no sales counts, so the demo section uses catalog ratings and discloses this instead of inventing sales statistics.

**What happens if the API is unavailable?** The page reports the problem, offers retry on the shop, and uses an image placeholder when an image fails. It does not present fabricated records as live API results.

## Group task distribution template

Fill names in after the team agrees. For a different team size, combine or split the module rows; every member should be able to explain at least one implementation decision outside their assigned module.

| Member | Primary module | Review/demo responsibility |
|---|---|---|
| Member 1: [Name] | Homepage, shared layout, design system, responsive CSS | Explain component styling and mobile navigation |
| Member 2: [Name] | Shop, product details, API, search/filter/sort | Explain fetch, data mapping, and error states |
| Member 3: [Name] | Firebase, account page, cart, wishlist | Explain Firebase session handling and local persistence |
| Member 4: [Name] | Integration, QA, documentation, deployment, presentation coordination | Explain test evidence and GitHub Pages paths |

## Student-specific items to complete

- Add the actual team names, student numbers, and individual contributions.
- Add any official TECHSTORE social profile links and real project contact details the group chooses to publish; the current footer links to the platform homepages and contact form only.
- Add the real deployed URL only after publishing.
- Run the Firebase flow on both localhost and the deployed hostname before describing either as tested.
- Add actual test observations and any required screenshots; do not fabricate results.
