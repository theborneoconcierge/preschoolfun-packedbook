# Site Skeleton

`site-skeleton.css` is the project's shared responsive layout. Every new page must link it and use one of the page-shell patterns below. The shared CSS owns viewport sizing, safe areas, and common controls; page CSS should only describe page-specific content, artwork fit, and interaction placement.

## Choose a page layout

- **Text, activity, or card page:** Copy `page-template.html`. Use `.app-shell` and `.content-card`. The card adapts to available width and height and can scroll when content is taller than the screen.
- **Full-screen illustrated page or game:** Copy `artwork-page-template.html`. Use `.app-viewport` and `.responsive-artboard`. The stage fills the viewport; the shared CSS applies the selected image fit for portrait and landscape. Put interactive overlays inside the artboard so they share the same coordinate space.

## Artwork fit

Set `--art-fit-portrait` and `--art-fit-landscape` on `.responsive-artboard`:

- `cover` fills the view and can crop the image edges.
- `contain` preserves the whole image and can leave empty bands around it.
- `fill` uses every pixel of the view and can distort the image.

Choose the fit once for the artwork, based on which tradeoff preserves the important content. Use portrait and landscape `<source>` images only when the composition needs to differ between orientations.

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
2. Keep the shared shell classes and stylesheet. Do not redefine `html`, `body`, `.app-shell`, `.app-viewport`, or `.responsive-artboard` sizing in a page. If artwork needs a different crop, set the `--art-fit-*` variables on its artboard; if hotspots need different positions, keep those positions page-specific.
3. Check the first page that uses a new layout on a phone-sized portrait view, phone-sized landscape view, tablet portrait, tablet landscape, and desktop. Record any exception in the page CSS and explain why the shared pattern cannot express it. Pages using the same template and fit policy should not need new viewport CSS.

## Adoption rule

The shared stylesheet is the source of truth for layout behavior, not merely a reset. A page that loads it but replaces its shell dimensions or implements a second orientation layout is not using the skeleton. When repairing a recurring responsive issue, first update the shared pattern and its template, then remove page-level overrides that duplicate that behavior. Keep only genuine content-specific rules in the page.

`index.html` redirects to the cover. `page2.html` keeps its page-specific navigation and hotspot logic, but uses the shared `.app-viewport` stage. New illustrated pages should start from `artwork-page-template.html`.

`early-literacy.html` is the first lesson page using the shared media-player component. Its MP4 path is `videos/early-literacy.mp4`.
