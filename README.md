# Ejindu Blessing Mmesomachukwu — Portfolio

A responsive portfolio built with plain HTML, CSS and JavaScript. No build step or package installation is required.

## View the website

Open `index.html` in a browser. For local development, a static file server or the VS Code Live Server extension can also be used.

## Editing the portfolio

- **Text and contact details:** Edit the relevant section in `index.html`.
- **Project information and filters:** Edit the project cards in `index.html` and the matching descriptions in the `projects` object in `script.js`. Keep each card's `data-project` value aligned with its project key.
- **Project galleries:** Smart TAS, VeriCart and SKYNE screenshots are stored in their respective folders under `assets/projects/`; each folder's `README.md` lists the expected filenames and order. Add a `galleryImages` array to a project's entry in `script.js` to reuse the image carousel for another project.
- **Project visuals:** Smart TAS uses the authentic screenshots in `assets/projects/smart-tas/`; other project mock-ups are HTML elements in `index.html`, styled in `styles.css`. Replace mock-ups only when authentic work samples are available.
- **Skills and tools:** Edit the `skillContent` object in `script.js`.
- **CV:** The original CV PDF is stored at `assets/cv/Blessing_Ejindu_CV.pdf`. The View CV links open it in a new tab, and the Download CV link saves it as `Blessing_Ejindu_CV.pdf`.
- **Contact form:** The form validates fields in the browser and sends submissions through the EmailJS browser SDK. Configure the EmailJS template's fixed recipient as `blessingejindu96@gmail.com`, set its reply-to to `{{email}}`, and use the `name`, `email`, `subject`, `message` and `time` template variables. The EmailJS public key is used in the browser; never put a private key or email password in the site.

## Accessibility and responsive behavior

The site includes a keyboard-accessible mobile navigation, active section indicators, keyboard-operable skill tabs, expandable experience details, focusable project dialogs and a reduced-motion preference. The layout adapts for mobile and tablet widths.

## Deployment test

Harmless README-only change to verify GitHub-to-Vercel production deployments.
