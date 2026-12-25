# Custom Web Launcher (Chrome New Tab Extension)

[![Manifest V3](https://img.shields.io/badge/Chrome%20Extension-Manifest%20V3-blue)](./manifest.json)
[![Permissions: none](https://img.shields.io/badge/permissions-none-brightgreen)](./manifest.json)
[![MIT](https://img.shields.io/badge/license-see%20LICENSE-yellow.svg)](./LICENSE)
[![SIGCSE 2018 DOI](https://img.shields.io/badge/DOI-10.1145%2F3159450.3162362-blue)](https://doi.org/10.1145/3159450.3162362)
[![Release Chrome Extension](https://github.com/denisecase/custom-web-launcher/actions/workflows/release-chrome-extension.yml/badge.svg)](https://github.com/denisecase/custom-web-launcher/actions/workflows/release-chrome-extension.yml)
[![Check Links](https://github.com/denisecase/custom-web-launcher/actions/workflows/links.yml/badge.svg)](https://github.com/denisecase/custom-web-launcher/actions/workflows/links.yml)
[![SBOM](https://github.com/denisecase/custom-web-launcher/actions/workflows/sbom.yml/badge.svg)](https://github.com/denisecase/custom-web-launcher/actions/workflows/sbom.yml)

> Customized Chrome 'New Tab' Extension, which can be updated to reflect current links each semester.

Extensions are small browser add-ons that add new and useful features to Chrome.

This one replaces the new tab page with a clock, a greeting, and your links.
It is a working example for Northwest Missouri State University,
built with plain HTML, CSS, and JavaScript, and ready to customize for your school.

![New tab page with links, block NW, clock, and greeting](images/screenshot-nw.png)

## Installation

1. Get the files using one of these options:
   - Download the `custom-web-launcher` ZIP file from the
     [latest release](https://github.com/denisecase/custom-web-launcher/releases/latest) and extract it.
   - Fork this repository and clone your fork.
2. Move the folder somewhere permanent. Chrome runs the extension from this folder.
3. Open `chrome://extensions` in Chrome.
4. Turn on **Developer mode**.
5. Select **Load unpacked** and choose the folder containing `manifest.json`.
6. Open a new tab.

To return to the standard new tab page, turn off the extension in `chrome://extensions`.

## Customization

Open the folder in an editor such as [VS Code](https://code.visualstudio.com/).
Save your changes, then open a new tab to see them.

| Item           | File            | Change                                                  |
| -------------- | --------------- | ------------------------------------------------------- |
| Links          | `tab.html`      | Edit the `<a>` elements in the `links` section          |
| Heading        | `tab.html`      | Edit the text in the `<header>` element                 |
| Logo           | `tab.html`      | Add an image to `images`, then edit the `<img>` element |
| Greeting       | `tab.js`        | Edit `Bearcat` in the `GetGreeting` function            |
| Colors         | `tab.css`       | Edit `background-color` and `color`                     |
| Extension name | `manifest.json` | Edit `name`, then reload the extension                  |

Each link has an address and a label:

```html
<a href="https://www.example.com/">Label</a>
```

## Files

- `manifest.json` - extension name, version, icons, and settings
- `tab.html` - page content and links
- `tab.css` - page appearance
- `tab.js` - clock and greeting
- `images` - logo, icons, and screenshot
- `docs` - workshop slides

## Privacy

The extension requests no permissions, collects no data,
and makes no network requests of its own.

## SIGCSE 2018 Workshop

[302: Chrome Home: Six Fun Activities Introducing Basic Web Programming Techniques](https://sigcse2018.sigcse.org/attendees/workshops.html)

- Denise M. Case and Douglas Hawley
- Northwest Missouri State University
- Friday, February 23, 2018, 7:00 pm - 10:00 pm, Room: 302

This workshop provided participants with several small, fun classroom activities culminating in a useful web-based application that allows individuals to fully customize the page resulting from opening a new tab in Google Chrome. Attendees participated in and received Canvas lessons introducing popular web-based techniques including HTML, JSON, Cascading Style Sheets, JavaScript and Google Chrome extension creation and distribution. The workshop proceeded in six short lessons in which we:

1. download and install the free software required,
2. introduce basic concepts in HTML,
3. create and link cascading style sheets (CSS),
4. construct a JavaScript file implementing some basic logic constructs into our web page,
5. create a JSON manifest file to enable our app to serve as a Chrome extension, and
6. make the extension available in the Chrome Web Store (if desired, small cost).

Participants created a "New Tab" extension for their school that can be customized and shared.

### Workshop Slides

- [HTML](docs/HTML.pptx)
- [CSS](docs/CSS.pptx)
- [JavaScript](docs/JS.pptx)
- [JSON](docs/JSON.pptx)
- [Deployment](docs/Deploy.pptx)

The slides are the 2018 originals. Chrome has since moved to Manifest V3,
so use this repository's `manifest.json` as the current example.

### Workshop Links

- [Canvas lessons](https://nwmissouri.instructure.com/courses/16155) (may require sign-in)
- [Original Bitbucket repository](https://bitbucket.org/sigcse2018/chrome_home_nwmsu)

## Citation

Case, D., & Hawley, D. (2018).
Chrome Home: Six Fun Activities Introducing Basic Web Programming Techniques (Abstract Only).
In _Proceedings of the 49th ACM Technical Symposium on Computer Science Education_ (p. 1054). ACM.
<https://doi.org/10.1145/3159450.3162362>

See [CITATION.cff](./CITATION.cff).

## License

[MIT](./LICENSE)

The license covers this project, not the Northwest Missouri State University name or logo.
Replace the logo when customizing for another school.

## Releases

See [CHANGELOG.md](./CHANGELOG.md) for changes and the release procedure.

## References

- [Chrome extensions: get started](https://developer.chrome.com/docs/extensions/get-started)
- [Publish in the Chrome Web Store](https://developer.chrome.com/docs/webstore/publish)
- [Bing image URL](http://www.bing.com/HPImageArchive.aspx?format=js&idx=0&n=1)
- [Bing photo of the day (Stack Overflow)](https://stackoverflow.com/questions/10639914/is-there-a-way-to-get-bings-photo-of-the-day/45472526#45472526)
- [Clock](https://www.ricocheting.com/code/javascript/html-generator/date-time-clock)
