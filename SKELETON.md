# Site Skeleton

`site-skeleton.css` is the project's shared responsive layout. Every new page must link it and use one of the page-shell patterns below. The shared CSS owns viewport sizing, safe areas, and common controls; page CSS should only describe page-specific content, artwork fit, and interaction placement.

## Choose a page layout

- **Text, activity, or card page:** Copy `page-template.html`. Use `.app-shell` and `.content-card`. The card adapts to available width and height and can scroll when content is taller than the screen.
- **Full-screen illustrated page or game:** Copy `artwork-page-template.html`. Use `.app-viewport` and `.full-viewport-art`. The shared class fills the viewport edge to edge using the same full-frame rule as Page 30. Put interactive overlays inside the artboard so they share the same coordinate space.

## Full-screen artwork

Use `.full-viewport-art` for edge-to-edge activity artwork. The image fills the frame in both orientations; provide portrait and landscape source images composed for those frames. Select them with orientation media conditions. Avoid viewport-width cutoffs for mobile/tablet art selection because Chrome viewport measurements can change while the browser settles after launch or rotation.

## Interactive controls

Place controls in `.artboard-overlay` as HTML elements above the image. Set their orientation-specific percentage positions with the `--control-*-portrait` and `--control-*-landscape` variables. Keep changing text, audio state, and navigation in the HTML controls; text printed into an image cannot update when a user changes state. Use a transparent `.artboard-control--hit-area` only when the artwork already contains a static control graphic and no changing label needs to be visible.

## Shared behavior

- The template includes `viewport-fit=cover`; the viewport stage uses dynamic viewport units and has no document scroll. Device status and gesture bars remain part of the operating system UI.
- Standard content pages use safe-area padding and a readable maximum width.
- Buttons have at least a 48px touch target and a visible keyboard-focus style.
- Reduced-motion preferences are respected.
- Lesson pages can reuse `.media-player`, `.media-frame`, and `.media-status` for a responsive native video player.

## Building pages

1. Copy the matching template and update its page content, title, links, and artwork.
2. Keep the shared shell classes and stylesheet. Do not redefine `html`, `body`, `.app-shell`, `.app-viewport`, or `.full-viewport-art` sizing in a page. Keep image sources orientation-based and keep hotspots page-specific.
3. Check the first page that uses a new layout on a phone-sized portrait view, phone-sized landscape view, tablet portrait, tablet landscape, and desktop. Record any exception in the page CSS and explain why the shared pattern cannot express it. Pages using the same template and fit policy should not need new viewport CSS.

## Adoption rule

The shared stylesheet is the source of truth for layout behavior, not merely a reset. A page that loads it but replaces its shell dimensions or implements a second orientation layout is not using the skeleton. When repairing a recurring responsive issue, first update the shared pattern and its template, then remove page-level overrides that duplicate that behavior. Keep only genuine content-specific rules in the page.

`index.html` redirects to the cover. `page2.html` keeps its page-specific navigation and hotspot logic, but uses the shared `.app-viewport` stage. New illustrated pages should start from `artwork-page-template.html`.

`early-literacy.html` is the first lesson page using the shared media-player component. Its MP4 path is `videos/early-literacy.mp4`.
