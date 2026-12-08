# Portfolio · Vinicius Alves

Personal portfolio of **Vinicius Alves**, Full-Stack Developer focused on **C#, .NET and Angular**.

A single-page, responsive website with a dark visual identity, animated background and scroll effects, built with **pure HTML, CSS and JavaScript**: no frameworks and no build step.

**Live:** https://alves-prg.github.io/Portfolio/

![Portfolio preview](imagens/preview.png)

---

## Highlights

### Visual identity
- Dark theme with a purple accent, defined with **CSS custom properties** (one place to change the whole palette)
- **Animated background**: square grid with parallax, purple light blobs and grid squares that light up around the mouse cursor (`mask-image` + CSS variables updated by JS)
- **Corner brackets** on boxes and cards that grow on hover
- Large profile photo with a rotating **conic-gradient ring**, a rotating square frame and floating tech chips
- Typography: **Poppins** for text and **JetBrains Mono** for code-style labels (`// about me`)

### Motion and interaction
- **Typing effect** cycling through roles on the home section
- **Scroll reveal** animations from different directions, with staggered cards (`IntersectionObserver`)
- **Scroll progress bar** and a header that shrinks and blurs on scroll
- **Infinite marquee** with the tech stack
- Mouse-following **spotlight** inside cards
- Animated buttons, back-to-top button and scroll indicator
- Scroll events throttled with `requestAnimationFrame` for smooth performance

### Sections
| Section | Content |
|---|---|
| **Home** | Introduction, typing effect, CV download and social links |
| **About** | Bio, highlights (education, background, focus) and skills |
| **Services** | Web, back-end and mobile development with expandable details |
| **Projects** | Cards with preview, tech tags, live demo and source code links |
| **Contact** | Contact channels and a form ready for a submission service |

### Accessibility
- Semantic HTML (`header`, `nav`, `main`, `section`, `article`, `footer`) and a single `h1`
- Visible focus outline for keyboard navigation (`:focus-visible`)
- `aria-expanded` / `aria-controls` on the menu and "Read More" buttons
- Form feedback announced to screen readers (`role="status"`)
- **Respects `prefers-reduced-motion`**: animations are disabled for users who ask for less motion
- Content stays visible if JavaScript is disabled (animations only hide elements when JS is running)

### Responsive
- Layout built with **CSS Grid** and **Flexbox**, fluid sizes with `clamp()`
- Mobile menu that closes on link click, **Esc** key or click outside
- Active menu link based on the section crossing the middle of the screen

### SEO and performance
- Meta description, **Open Graph** tags (link preview on LinkedIn/WhatsApp) and canonical URL
- Custom **SVG favicon**
- `preconnect` for Google Fonts, `defer` on the script and `loading="lazy"` on images below the fold

### Contact form
- Sends without reloading the page (`fetch` + `FormData`), with **loading, success and error states**
- Hidden honeypot field against spam bots
- If no submission service is configured, it shows an honest message pointing to LinkedIn instead of pretending the message was sent

---

## Built with

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)

- [Boxicons](https://boxicons.com/) for icons
- [Google Fonts](https://fonts.google.com/): Poppins and JetBrains Mono

## Main stack (as a developer)

C#, .NET, ASP.NET Core, Entity Framework Core, REST APIs, Angular, TypeScript, HTML, CSS, Java, SQL, Docker, Git and GitHub.

---

## Running locally

No installation needed. Clone the repository and open `index.html` in the browser:

```bash
git clone https://github.com/Alves-prg/Portfolio.git
cd Portfolio
```

## Project structure

```
Portfolio/
├── index.html        # page structure and content
├── css/
│   └── style.css     # visual identity, animations and responsive layout
├── js/
│   └── main.js       # menu, scroll effects, typing, reveal and contact form
├── imagens/          # photos, project previews, favicon and README preview
└── cv/               # CV available for download
```

## Customizing

| What | Where |
|---|---|
| Colors | `:root` variables at the top of `css/style.css` |
| Typing effect words | `data-palavras` attribute in the home `<h2 class="cargo">` |
| New project | Copy an `<article class="portfolio-box ...">` block in `index.html` |
| Tech marquee | `<span>` items inside `.faixa-trilha` (keep the list duplicated for a seamless loop) |
| Contact form | Set the form `action` to a service URL such as [Formspree](https://formspree.io/) |

## Roadmap

- [ ] Add real projects to the projects section
- [ ] Connect the contact form to Formspree
- [ ] Optimize the profile photo (WebP)

## Commit convention

This repository follows [Conventional Commits](https://www.conventionalcommits.org/): `feat`, `fix`, `refactor`, `style`, `docs`, `chore`, `perf`.

---

## Contact

- LinkedIn: [vinicius-alves-de-almeida](https://www.linkedin.com/in/vinicius-alves-de-almeida)
- GitHub: [Alves-prg](https://github.com/Alves-prg)
