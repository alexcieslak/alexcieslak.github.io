# Alex Cieslak

A static landing page for cieslak.ca. Open `index.html` in a modern browser. All artwork, type and scripts are local. There is no build or installation step.

## Edit the page

- **Email** — In `index.html`, replace `alex@cieslak.ca` in the envelope link with your preferred address. Keep the `mailto:` prefix. The link opens the visitor’s configured mail app.
- **Biography** — Replace the two sample paragraphs inside `<div class="bio">`. Add more `<p>…</p>` elements as needed. Long text scrolls inside the dialog.
- **Name** — Update the page title, the `<h1>` and the email link’s accessible label in `index.html`.
- **Extra icons** — Copy the complete `<a class="action" …>…</a>` inside `.actions`. Change its `href`, `aria-label` and inline SVG. Use the same 32 × 32 view box to match the existing icons. The row centres and wraps automatically.
- **Colours and scale** — Edit the custom properties at the top of `style.css`. The first block controls the light palette, type and spacing. The dark block overrides colours when the visitor prefers dark mode. The tab icon has its own colours in `favicon.svg`.

## Publish on GitHub Pages

1. Unzip the archive. Put `index.html`, `style.css`, `script.js`, `favicon.svg`, `README.md` and the entire `assets` directory in the root of your GitHub repository. Keep filenames and paths unchanged.
2. Commit and push to your publishing branch, typically `main`.
3. Under **Settings → Pages → Build and deployment**, select **Deploy from a branch**. Choose the branch and **/ (root)**, then save.
4. Once deployment completes, use **Visit site** to check the default Pages address. Test the envelope and About Me controls.
5. To use **cieslak.ca**, first [verify ownership](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/verifying-your-custom-domain-for-github-pages). Save `cieslak.ca` under **Settings → Pages → Custom domain** and follow [GitHub’s apex domain DNS instructions](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site#configuring-an-apex-domain). Preserve existing email records. Enable **Enforce HTTPS** once the certificate is ready. Keep the `CNAME` file GitHub adds to the branch.

## Interaction and assets

Use Tab to reach the envelope and About Me controls. Enter opens the selected link or dialog. Close the dialog with the × button, Escape or a click outside. Focus returns to About Me. The site respects system settings for reduced motion and colour scheme.

DM Sans is bundled in `assets/dm-sans.woff` under the SIL Open Font License. Keep `assets/OFL.txt` with the font. The poster artwork and icons are inline SVG in `index.html`, with a repeating paper texture in `assets/grain.svg`.
