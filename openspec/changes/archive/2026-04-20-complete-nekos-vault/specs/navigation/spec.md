# Delta for Navigation

## ADDED Requirements

### Requirement: App MUST Provide Gallery View

The application SHALL display the main gallery as the default/home view.

#### Scenario: Navigate to gallery view

- GIVEN user is on any view
- WHEN user clicks "Gallery" in navigation
- THEN application MUST display gallery view with Masonry layout
- AND load initial image set from /images endpoint

#### Scenario: Gallery view displays URL path

- GIVEN gallery view is active
- WHEN page loads
- THEN URL MUST be "/gallery" or "/" (root)

---

### Requirement: App MUST Provide Detail View

The application SHALL display full image details in a dedicated view.

#### Scenario: Navigate to detail view

- GIVEN user clicks image in gallery
- WHEN navigation occurs
- THEN detail view MUST display with full image, metadata, artist info
- AND URL MUST update to "/image/{id}"

#### Scenario: Direct navigation to detail view

- GIVEN user visits "/image/{id}" directly via URL
- WHEN page loads
- THEN detail view MUST fetch and display that specific image

#### Scenario: Detail view back navigation

- GIVEN user is on detail view
- WHEN user clicks back button or browser back
- THEN application MUST return to gallery view
- AND preserve current gallery state and scroll position

---

### Requirement: Navigation MUST Support History API

The application SHALL integrate with browser history for back/forward navigation.

#### Scenario: Browser back button

- GIVEN user clicks browser back button
- WHEN history navigation occurs
- THEN application MUST navigate to previous view
- AND update URL accordingly

#### Scenario: Browser forward button

- GIVEN user clicks browser forward button
- WHEN history navigation occurs
- THEN application MUST navigate to next view in history

#### Scenario: Deep link preservation

- GIVEN user shares URL "/image/abc123"
- WHEN another user opens that link
- THEN application MUST display the exact same view and image

---

### Requirement: Navigation MUST Handle 404 States

The application SHALL handle invalid routes gracefully.

#### Scenario: Invalid image ID

- GIVEN user visits "/image/invalid-id"
- WHEN image does not exist
- THEN application MUST display "Image not found" message
- AND provide link back to gallery

#### Scenario: Unknown route

- GIVEN user visits unknown route "/foobar"
- WHEN route is not defined
- THEN application MUST redirect to gallery view

---

## ADDED Scenarios

| Scenario | Type | Trigger |
|----------|------|----------|
| Navigate to gallery | Happy | Nav click |
| Gallery URL path | Edge | Page load |
| Navigate to detail | Happy | Image click |
| Direct detail URL | Happy | URL visit |
| Back navigation | Happy | Back button |
| Browser back | Happy | History back |
| Browser forward | Happy | History forward |
| Deep link sharing | Happy | URL open |
| Invalid image ID | Edge | Bad ID URL |
| Unknown route | Edge | Random URL |