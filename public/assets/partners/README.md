# Official Partner Logo Assets

Place partner-approved official logo files in this directory before enabling them in `src/data/partners.js`.

## Recommended File Naming

- `<slug>-light.svg` (or `.png` / `.webp`) — full-color or dark artwork designed for **light backgrounds**
- `<slug>-dark.svg` (or `.png` / `.webp`) — white or light artwork designed for **dark backgrounds**

Example:
- `promised-light.svg`
- `promised-dark.svg`
- `primus-light.svg`
- `primus-dark.svg`

## Activation Checklist

1. Confirm written permission or published brand-guideline authorization to display the partner's logo on Softkhlome.
2. Add the approved SVG, PNG, or WebP asset(s) to this folder without altering proportions or trademark styling.
3. Update the matching record in `src/data/partners.js`:
   - Set `logoApproved: true`
   - Set `logoLight` and/or `logoDark` paths to match the filenames above
   - Verify `logoAlt` accurately names the partner organization

Until `logoApproved` is set to `true` (or if an image fails to load), the `<PartnerLogo />` component displays a clean typographic monogram and partner wordmark fallback.
