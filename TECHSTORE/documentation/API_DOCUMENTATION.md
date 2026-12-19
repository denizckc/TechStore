# DummyJSON Products API

The catalog is loaded asynchronously with `fetch()` from [DummyJSON Products](https://dummyjson.com/products). The implementation in `js/api.js` requests up to 200 products and selects the fields used by this storefront. The API currently returns fewer records than that limit; the UI uses the records the service actually returns.

## Request and data mapping

- Catalog: `GET https://dummyjson.com/products?limit=200&select=id,title,description,price,category,rating,stock,thumbnail,images,brand,discountPercentage`
- Product detail fallback: `GET https://dummyjson.com/products/{id}`
- Stable product identity uses the API's numeric `id`.
- The normalizer maps records to `id`, `title`, `description`, `price`, `category`, `rating`, `stock`, `thumbnail`, `images`, `brand`, and `discountPercentage` fields. TECHSTORE then keeps the API records in the technology categories `laptops`, `smartphones`, `tablets`, `mobile-accessories`, `mens-watches`, and `womens-watches`; non-technology categories in the broad API catalog are not shown as electronics.
- Shop search scans title, description, category, and brand in the fetched catalog. Category, min/max price, sorting, and client-side pagination operate on this same API data.
- Homepage featured/popular groupings are selected from catalog ratings. “New discoveries” uses descending API product IDs as a simple ordering proxy because the response does not provide a publish date. The “Best sellers” section uses catalog ratings as a transparent stand-in because the free response does not report sales counts; neither section claims transaction or release-date data.
- Product detail pages use the `id` in the query string and request that exact product if it was not included in the downloaded catalog.

## Errors and limits

HTTP status, JSON parsing, and network errors are surfaced. The shop provides an error state and retry action. Images use API thumbnail URLs with a local SVG fallback. No complete hardcoded catalog is used as a substitute for the API. API-provided ratings are labeled as catalog ratings; a student's local rating is stored separately in localStorage.

The service and its data are external and can change. The project makes no claim that the API guarantees uptime or a particular catalog size.
