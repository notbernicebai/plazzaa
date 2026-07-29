# Change Log

## Navigation & Sidebar
* Add a floating compare button fixed to the bottom of the screen, visible on all pages except `/auth/sign-in`, `/auth/sign-out`, `/recommendations/questions`, `/user/profile`, `/user/profile/edit`, `/user/onboarding/step-1`, and `/user/onboarding/step-2`.
* Remove business category links and the search button from the sidebar.
* Replace the "My Plazzaa" link with a "Home" page link in the sidebar. This change was made because the saved businesses and recommendations sections from the "My Plazzaa" page are now located on the home page for logged-in users.
* Add an "Offers marketplace" link to the sidebar.
* Move the location switch button to the bottom of the sidebar.
* Change the application version number to a chip at the top of the sidebar.

## Offers
* Hide all expired offers from the platform.
* Hide start and end dates on offer UI elements when an offer lacks an end date.
* Add recurring days of the week to all offer UI elements.

## Home Page
* Add a button link on the "Access exclusive offers" UI element that directs to the offers marketplace.
* Add a "Your saved spots" section for logged-in users to show saved businesses. The cards in this section include a write a review button and a contact on WhatsApp button. This section links to the `/my-plazzaa/saved` page.
* Add a recommended businesses section for logged-in users based on user preferences from the onboarding flow. This section links to the `/my-plazzaa/recommendations` page.
* Hide the recommended businesses section if the user is not logged in.
* Show a prompt to complete onboarding instead of the recommended businesses section if the user is logged in but has not finished the onboarding flow.
* Replace the "Discover local businesses" section with the recommended businesses section when the user is logged in.

## Recommendations & Analytics
* Add a user rating questionnaire to the recommendations results page via a small rating UI element on each business card.
* Send the rating and related data to the Mixpanel dashboard under the event name `#RecommendationResultsRating`.
* The event payload contains:
  * The user rating (1-5).
  * The user name and email if logged in (or "anonymous" if not).
  * The choices selected by the user in the recommendation questionnaire.
  * The business name and ID.

## Discover Page
* Remove the previous hero and CTA cards.
* Update the UI to match the design language of the homepage.
* List all tags and categories of the platform.

## Business Cards
* Remove street and city names from business card UI elements, leaving only the local towns.
