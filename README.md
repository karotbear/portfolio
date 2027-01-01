# Karen Yu portfolio

Product design portfolio. Plain HTML, CSS and JavaScript: no build step and nothing to install.

**Live site:** https://karotbear.github.io/portfolio/

## Structure

```
index.html              Home
work/index.html         All projects
work/<project>/         One folder per case study
about-me/, contact/     About and Contact
home/                   Redirects the old /home address to the home page
css/                    One stylesheet per component or page
js/                     One script per feature
images/<project>/       Images grouped by case study
images/brand/           Logo, star and icons (SVG)
```

### CSS

| File                                                                             | What it styles                                             |
| -------------------------------------------------------------------------------- | ---------------------------------------------------------- |
| `base.css`                                                                       | Colors, fonts and defaults. Start here to change the look. |
| `header.css`, `footer.css`, `buttons.css`, `divider.css`                         | Parts on every page                                        |
| `call-to-action.css`, `facts.css`, `projects.css`                                | Parts shared by some pages                                 |
| `home.css`, `work.css`, `about.css`, `contact.css`                               | Single pages                                               |
| `case-study.css`, `summary.css`, `figures.css`, `carousel.css`, `image-zoom.css` | Case studies                                               |
| `monitors.css`                                                                   | Desktop monitor frames on the Leep Audio page              |

### JavaScript

| File                   | What it does                                            |
| ---------------------- | ------------------------------------------------------- |
| `table-of-contents.js` | Marks the current section in a case study               |
| `image-zoom.js`        | Opens an image full screen                              |
| `carousel.js`          | Previous / Next for image sequences                     |
| `contact-form.js`      | Checks the form and sends it to Google Forms            |
| `menu.js`              | Closes the Projects menu in the header with Escape      |
| `local-links.js`       | Makes links work when files are opened without a server |

## Common changes

- **Colors and fonts:** edit the variables at the top of `css/base.css`.
- **Header or footer:** these are repeated in each page, so make the same edit in all eight.
- **New case study:** copy a folder in `work/`, add images to `images/<project>/`, then add the project to `index.html`, `work/index.html` and the Work menu in every page's header.
- **Images:** always write `alt` text that describes what the image shows.

## Preview and publish

Open `index.html` in a browser, or run `python3 -m http.server` and visit http://localhost:8000.

GitHub Pages publishes the `main` branch automatically a minute or so after each push.

To format the code: `npx prettier --write .`
