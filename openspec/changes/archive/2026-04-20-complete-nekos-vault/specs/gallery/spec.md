# Delta for Gallery

## ADDED Requirements

### Requirement: Gallery MUST Display Images in Masonry Layout

The gallery component SHALL render images in a responsive Masonry grid layout that adapts to viewport width.

#### Scenario: Masonry layout renders correctly

- GIVEN gallery component receives array of image objects with varying aspect ratios
- WHEN the component renders
- THEN images MUST be displayed in columns with minimal vertical gaps
- AND image containers MUST preserve original aspect ratios without distortion

#### Scenario: Masonry handles responsive breakpoints

- GIVEN viewport width changes
- WHEN gallery is visible
- THEN column count MUST adjust: 1 column (<640px), 2 columns (640-1024px), 3+ columns (>1024px)

---

### Requirement: Gallery MUST Implement Infinity Scroll

The gallery SHALL automatically fetch and append additional images when user scrolls near the bottom.

#### Scenario: Infinity scroll triggers on scroll

- GIVEN user has scrolled to 80% of current gallery content
- WHEN scroll position is detected
- THEN gallery MUST fetch next page from /images endpoint
- AND append new images to existing gallery without replacing current content

#### Scenario: Infinity scroll stops at end of results

- GIVEN API returns empty images array (no more results)
- WHEN next page is requested
- THEN gallery MUST display "No more images" indicator
- AND disable further scroll fetching

#### Scenario: Infinity scroll handles loading state

- GIVEN gallery is fetching additional images
- WHEN request is in progress
- THEN loading spinner or skeleton MUST be displayed
- AND user MUST NOT be able to trigger duplicate requests

---

### Requirement: Gallery MUST Support Tag Filtering

The gallery SHALL filter displayed images based on selected tags and filter criteria.

#### Scenario: Filter images by tag

- GIVEN user selects a tag filter (e.g., "cat", " IRL")
- WHEN filter is applied
- THEN gallery MUST display only images containing that tag
- AND clear any previous gallery content before loading filtered results

#### Scenario: Filter images by artist

- GIVEN user selects an artist filter
- WHEN filter is applied
- THEN gallery MUST display only images from that artist

#### Scenario: Clear filters

- GIVEN one or more filters are active
- WHEN user clicks "Clear filters"
- THEN gallery MUST reload all images without filters

---

### Requirement: Gallery MUST Show Image Modal

The gallery SHALL display a modal with full image details when an image is clicked.

#### Scenario: Open image modal

- GIVEN user clicks on an image thumbnail
- WHEN click action occurs
- THEN modal MUST open with: full-size image, title, tags, artist info, source URL
- AND body scroll MUST be locked

#### Scenario: Close image modal

- GIVEN image modal is open
- WHEN user clicks outside modal, clicks X button, or presses Escape
- THEN modal MUST close
- AND body scroll MUST be unlocked

#### Scenario: Modal navigation to next/prev image

- GIVEN image modal is open
- WHEN user clicks next/prev arrows
- THEN modal MUST display adjacent image from gallery

---

## ADDED Scenarios

| Scenario | Type | Trigger |
|----------|------|----------|
| Masonry layout renders | Happy | Component loads |
| Masonry responsive breakpoints | Edge | Viewport resize |
| Infinity scroll triggers | Happy | Scroll to 80% |
| Infinity scroll empty results | Edge | API returns empty |
| Infinity scroll loading state | Edge | Request in flight |
| Filter by tag | Happy | Tag selected |
| Filter by artist | Happy | Artist selected |
| Clear filters | Happy | Clear button click |
| Open image modal | Happy | Image click |
| Close modal (multiple ways) | Edge | Escape/click outside/X |
| Modal navigation | Happy | Arrow click |