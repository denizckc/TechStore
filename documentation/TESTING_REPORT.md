# Testing checklist and implementation status

This report distinguishes implemented source code from verified behavior. Only checks performed in the current project environment should be marked **Tested**. Firebase account tests require Firebase Console provider and authorized-domain setup; GitHub Pages checks require a student-created repository and deployment.

Status meanings: **Completed** = implemented in source; **Requires Firebase configuration** = depends on Console setup; **Requires student input** = student must supply a value/action; **Tested** = actually run and observed; **Not yet tested** = verification still needed.

| Area | Implementation status | Verification status |
|---|---|---|
| Required pages and relative navigation | Completed | Home, shop, detail, cart, account, about, contact, wishlist opened locally; Not fully tested |
| Dynamic DummyJSON loading and error state | Completed | Tested: live request returned 194 catalog records; 49 technology-category products shown. Failure/retry path not yet tested |
| Search, category and price filters, sorting, load more | Completed | Tested: title search; smartphone category; $300–$500; ascending price. Load more and empty results not yet tested |
| Product details and related products | Completed | Tested with API product ID 99; related products rendered |
| Cart add/update/remove, totals and local persistence | Completed | Tested: quantity change, subtotal/shipping, navigation and refresh persistence. Remove/duplicate-add edge cases not yet tested |
| Demo checkout (no real payment) | Completed | Tested after fix: preview stated no real payment and completion cleared the cart |
| Email/password registration and login | Completed | Requires Firebase configuration; Not yet tested |
| Google sign-in and Firebase auth state | Completed | Requires Firebase configuration and authorized domain; Not yet tested |
| Logout and personalized account greeting | Completed | Requires Firebase configuration; Not yet tested |
| Wishlist and persistent count | Completed | Tested: save, count, navigation, and wishlist display. Remove/refresh edge cases not yet tested |
| Local product rating and API/local distinction | Completed | Tested: selected 4/5 rating persisted and appeared as “You 4/5” beside API rating |
| Contact and newsletter validation/demo feedback | Completed | Tested: empty contact validation, successful demo feedback, newsletter valid submit. Invalid email/short-message cases not yet tested |
| Dark/light theme persistence | Completed | Tested: switched to dark and confirmed after page reload |
| Product comparison, recently viewed, toast, back-to-top | Completed | Comparison table and recent-products section tested; toast/back-to-top not yet tested |
| Responsive layouts at 375, 768, 1024, 1440 px | Completed in CSS | Tested for horizontal overflow at all four viewport widths after fixing the 375px header; other device/browser combinations not yet tested |
| GitHub Pages deployment | Relative paths and instructions completed | Requires student input; Not yet tested |
| Official team contact details and social profile URLs | Contact form and social platform links exist | Requires student input for official group details/profile URLs |

## Checklist for students

- [ ] Navigate between home, shop, cart, about, contact, account, wishlist, and product detail.
- [ ] Observe product loading, image fallback, and behavior during API/network failure.
- [ ] Search by product title; filter by category and min/max price; sort by price/rating/newest; load more; clear filters; verify empty results.
- [ ] Open more than one product and confirm the detail matches each ID; inspect related products.
- [ ] Add the same product twice; verify a single cart line with an increased quantity. Change quantity, remove an item, clear the cart, and refresh to verify persistence.
- [ ] Verify subtotal, shipping threshold, total, and demo checkout wording. Confirm no payment is requested.
- [ ] Add/remove wishlist items, navigate away, and refresh to confirm persistence and counter.
- [ ] Submit a product rating; refresh and confirm it persists and remains labeled separately from the API rating.
- [ ] Change theme; navigate to another page and refresh to confirm it persists without a visible wrong-theme flash.
- [ ] Validate contact form required fields, invalid email, short message and successful demo feedback. Confirm no server delivery is claimed.
- [ ] Test newsletter empty/invalid/valid input and read its demo feedback.
- [ ] Enable Firebase Email/Password and Google, add authorized local hostname, test registration/login/logout/auth state, and record actual results. Use a non-sensitive test account only.
- [ ] Test Google sign-in on the deployed Pages hostname after adding that hostname to Firebase Authorized domains.
- [ ] Check mobile menu and inspect layouts at 375, 768, 1024, and 1440 px for overflow.
- [ ] Inspect browser console and network panel for module errors, failed requests, or inaccessible assets.
- [ ] Publish to GitHub Pages and confirm every relative link and image works under the repository subpath.

## Execution record

- **2026-12-19 · Local HTTP server · ChatGPT in-app Chromium browser:** Opened the home, shop, product-detail (`id=99`), cart, account, about, contact, and wishlist pages. The live DummyJSON request loaded and rendered technology-category products. Search/filter/sort showed four smartphone products priced from $300 to $500 in ascending order. Quantity, shipping/total calculation, reload persistence, wishlist, 4/5 local rating, comparison table, recent-products block, contact required-field and success feedback, newsletter demo feedback, and dark-theme reload persistence were observed. The demo checkout preview disclosed that it takes no payment; its completion cleared the cart after the missing action binding was fixed.
- Responsive overflow check measured document width against viewport at **375, 768, 1024, and 1440 px**. A 375 px header overflow was found and fixed; all four measurements then showed no horizontal overflow.
- No console errors or warnings were returned in the inspected local page sessions. This is a smoke check, not a guarantee about every browser or network condition.
- Firebase registration/login/Google/logout were not submitted. They require the student to enable providers and authorize a hostname; no student account or deployed Pages domain was supplied. GitHub Pages deployment, API outage behavior, image-failure fallback, and the remaining checklist edge cases are still untested.

Do not mark the remaining items as passed based only on code review.
