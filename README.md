<div align="center">

<img src="assets/banner.svg" alt="Saniya Pathan | Portfolio" width="100%">

<br>

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Responsive](https://img.shields.io/badge/Responsive-7c5cff?style=for-the-badge)
![Deployed](https://img.shields.io/badge/GitHub%20Pages-00d4c8?style=for-the-badge&logo=github&logoColor=black)

### My personal portfolio website
**Built with plain HTML, CSS and JavaScript. No frameworks.**

[🌐 Live Site](https://codecraft2026503.github.io/saniya_portfolio/) · [💼 LinkedIn](https://linkedin.com/in/saniya-pathan-b85160434) · [📧 Email](mailto:saniyapathan6416@gmail.com)

</div>

---

## 👩‍💻 About

I'm **Saniya Pathan**, a B.Tech Computer Science & Engineering student looking for an internship in **Python, Data Analysis, Machine Learning or Cloud**. This site shows my projects, certifications, internship and achievements in one place.

## ✨ Features

| | Feature |
|---|---|
| 🎨 | **5 colour styles** (🎨 button) plus **dark and light theme**, remembered in the browser |
| 🚀 | **Animated hero** with SP monogram, orbiting dots, floating skill chips, typing roles and counters |
| 🌌 | Intro loader, **particle network**, cursor ring, **3D tilt cards**, magnetic buttons |
| 🎉 | Confetti when the resume is downloaded |
| 🏷️ | Scrolling tech marquee and scroll-reveal animations |
| 📱 | **Project showcase** with swipeable screenshots and zoom |
| 📖 | **3D certificate book**: cover says *CERTIFICATES*, opens by itself, flip pages, zoom, open PDF |
| 🏆 | Achievements section (chess) and internship timeline |
| 📲 | Fully **responsive** (phones get a simple certificate list instead of the book) |

## 🧱 How the page is built

```mermaid
flowchart LR
    A[index.html] --> B[style.css + refine.css]
    A --> C[script.js]
    A --> D[book.css + book.js]
    A --> E[fx.css + fx.js]
    C --> C1[Theme, typing, counters,<br/>particles, reveal, lightbox]
    D --> D1[3D certificate book]
    E --> E1[Loader, tilt, cursor ring,<br/>confetti, colour styles]
    A --> F[(images/ and certs/)]
```

## 🗂️ Projects shown on the site

| Project | Stack |
|---|---|
| 🚑 **Accident Emergency Response System (AERS)** | Mobile app, admin dashboard, AI severity prediction |
| 🧾 **Online Ration Queue System** | PHP, MySQL, HTML, CSS, JavaScript |
| 🏥 **Hospital Management System** | PHP, MySQL, Bootstrap |
| ✈️ **Travel World** | HTML, CSS, JavaScript |

## ▶️ Run it locally

1. Download or clone the repo.
2. Open `index.html` in a browser, **or** use VS Code with the *Live Server* extension (right click `index.html` → *Open with Live Server*).
3. Keep internet on, because the fonts load from Google Fonts.

```bash
git clone https://github.com/codecraft2026503/saniya_portfolio.git
cd saniya_portfolio
```

## 🌐 Deploy on GitHub Pages

1. Push the code to the `main` branch.
2. Open the repo **Settings → Pages**.
3. Under *Branch* choose `main` and folder `/ (root)`, then **Save**.
4. After a minute the site is live at `https://codecraft2026503.github.io/saniya_portfolio/`.

## 📁 Folder structure

```
saniya_portfolio/
├── 📄 index.html
├── 🎨 style.css        # main styles
├── 🎨 refine.css       # polish
├── 🎨 book.css         # 3D certificate book
├── 🎨 fx.css           # animations + colour styles
├── ⚙️ script.js        # theme, typing, particles, reveal
├── ⚙️ book.js          # certificate data + book logic
├── ⚙️ fx.js            # loader, tilt, cursor, confetti, palette
├── 📄 Saniya_Pathan_Resume.pdf
├── 📁 assets/          # README banner
├── 📁 images/          # project screenshots (aers, rq, hospital, travel)
└── 📁 certs/           # certificate images and PDFs
```

## ✏️ Update the content

- **Certificates:** edit the `CERTS` list at the top of `book.js` and add the image and PDF to `certs/`.
- **Projects:** edit the project cards in `index.html` and add screenshots under `images/`.
- **Colours:** change `--a1` and `--a2` in `style.css`.

## 📬 Contact

| | |
|---|---|
| 📧 Email | saniyapathan6416@gmail.com |
| 💼 LinkedIn | [saniya-pathan-b85160434](https://linkedin.com/in/saniya-pathan-b85160434) |
| 🐙 GitHub | [codecraft2026503](https://github.com/codecraft2026503) |

---

<div align="center">

Made with ❤️ by **Saniya Pathan**

⭐ If you like this portfolio, give the repo a star!

</div>
