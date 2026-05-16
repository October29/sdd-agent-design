# Delta for API Integration

## ADDED Requirements

### Requirement: API Client MUST Implement GET /images

The API client SHALL fetch image lists from Nekos API v4 with pagination support.

#### Scenario: Fetch images with default pagination

- GIVEN application requests image list
- WHEN no parameters provided
- THEN API MUST return paginated results with default limit (20 items)
- AND include pagination metadata (page, total_pages, has_more)

#### Scenario: Fetch images with custom page

- GIVEN user requests page 3 of images
- WHEN page parameter is set to 3
- THEN API MUST return images for page 3
- AND return correct metadata

#### Scenario: Fetch images with category filter

- GIVEN user requests images filtered by category
- WHEN category parameter is included
- THEN API MUST return only images matching that category

#### Scenario: Handle API rate limit

- GIVEN API returns 429 status (rate limited)
- WHEN request fails
- THEN application MUST display rate limit message
- AND retry after retry-after header or reasonable delay (60s)

---

### Requirement: API Client MUST Implement GET /images/{id}

The API client SHALL fetch individual image details by ID.

#### Scenario: Fetch image by valid ID

- GIVEN application requests image with ID "abc123"
- WHEN image exists in API
- THEN API MUST return complete image object with: id, title, image_url, tags[], artist{}, source_url, created_at

#### Scenario: Fetch image by invalid ID

- GIVEN application requests image with ID "invalid-id"
- WHEN image does not exist
- THEN API MUST return 404 error
- AND application MUST display "Image not found" message

---

### Requirement: API Client MUST Implement GET /tags

The API client SHALL fetch available tags for filtering.

#### Scenario: Fetch tags list

- GIVEN application requests tags
- WHEN API is available
- THEN API MUST return array of tag objects with: id, name, category, count

#### Scenario: Handle empty tags

- GIVEN API returns empty tags array
- WHEN no tags exist
- THEN application MUST display empty state message

---

### Requirement: API Client MUST Implement GET /artists

The API client SHALL fetch artist profiles.

#### Scenario: Fetch artists list

- GIVEN application requests artists
- WHEN API is available
- THEN API MUST return array of artist objects with: id, name, username, avatar_url, image_count

#### Scenario: Fetch single artist

- GIVEN application requests artist by ID
- WHEN artist exists
- THEN API MUST return full artist profile with bio, images[], social links

---

### Requirement: API Client MUST Handle Network Errors

The API client SHALL handle network failures gracefully.

#### Scenario: Network timeout

- GIVEN API request times out (>10s)
- WHEN connection fails
- THEN application MUST display retry button
- AND allow manual retry

#### Scenario: No internet connection

- GIVEN device has no internet
- WHEN API request is made
- THEN application MUST display offline message
- AND cache previously loaded data for offline viewing

---

## ADDED Scenarios

| Scenario | Type | Trigger |
|----------|------|----------|
| Fetch images default | Happy | App loads |
| Fetch images page | Happy | Page change |
| Fetch images category | Happy | Category filter |
| Handle rate limit | Edge | 429 response |
| Fetch image by ID | Happy | Detail request |
| Fetch invalid ID | Edge | 404 response |
| Fetch tags list | Happy | Filter open |
| Handle empty tags | Edge | Empty array |
| Fetch artists list | Happy | Artists tab |
| Fetch single artist | Happy | Artist click |
| Network timeout | Edge | 10s+ wait |
| No internet | Edge | Offline |