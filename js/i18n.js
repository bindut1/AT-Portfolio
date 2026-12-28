/*
 * Vietnamese / English switcher.
 *
 * Vietnamese is the source language and lives in index.html. Only the English
 * strings are listed here; the Vietnamese ones are read from the page.
 *
 *   data-i18n="key"                 swaps the element's content
 *   data-i18n-attr="alt:key;..."    swaps attributes
 *
 * Language on load: ?lang=en|vi, then the visitor's last choice, then English.
 */
(() => {
  const EN = {
    'meta.title': 'Nguyen Le Anh Thu — Portfolio',
    'meta.description':
      'Portfolio of Anh Thu — SEO Content Writer, Content Creator & Marketing, International Business student at the University of Greenwich Vietnam.',

    'a11y.skip': 'Skip to content',
    'a11y.top': 'Back to top',
    'a11y.sections': 'Sections',
    'a11y.language': 'Language',
    'a11y.menuOpen': 'Open menu',
    'a11y.menuClose': 'Close menu',
    'a11y.scroll': 'Scroll down to the introduction',
    'a11y.phone': 'Phone: ',
    'a11y.address': 'Address: ',

    'nav.brand': 'Anh Thu',
    'nav.hello': 'Hello',
    'nav.about': 'About me',
    'nav.skills': 'Skills',
    'nav.education': 'Education &amp; Skills',
    'nav.experience': 'Experience',
    'nav.projects': 'Projects',
    'nav.featured': 'Featured projects',
    'nav.contact': 'Contact',

    'alt.cover': 'Anh Thu smiling with her arms crossed',
    'alt.hello': 'Anh Thu in a denim jumpsuit, carrying a tote bag',
    'alt.about': 'Anh Thu in a white top, holding a phone',
    'alt.project1': 'Anh Thu sitting beside a laptop',
    'alt.project2': 'Anh Thu in sunglasses and a white dress',
    'alt.contact': 'Anh Thu waving hello',

    'hello.title': 'Hello,<br>I’m<br>Anh Thu',

    'about.title': 'About me',
    'about.p1':
      'Hi, I’m Anh Thu, an SEO Content Writer and final-year International Business student at the University of Greenwich Vietnam (graduating in 2027). I have been freelancing since 2021 and recently completed an internship as an SEO content writer at TOS. I enjoy turning search data into articles that are useful to readers and rank high on Google.',
    'about.p2':
      'I have experience in keyword research, search intent analysis, outlining and on-page optimization for many types of content. I hope to join a marketing team where I can keep learning and create content that delivers real results.',
    'about.p3':
      'This portfolio brings together the projects I’m most proud of. I hope it shows you what I can bring to your team.',

    'edu.title': 'Education',
    'edu.major': 'International Business',
    'cert.title': 'Certificates',
    'skills.title': 'Skills',
    'skills.keyword': 'Keyword research',
    'skills.design': 'Basic design',
    'skills.outline': 'Article outlining',
    'skills.competitor': 'Competitor analysis',
    'skills.data': 'Data analysis',
    'tools.title': 'Tools',

    'exp.title': '<span class="ln">Work</span> <span class="ln">experience</span>',
    'exp.tos.role': 'SEO Content Intern – TopOnSeek',
    'exp.tos.date': 'Aug 2026 – Oct 2026',
    'exp.tos.1': 'Wrote SEO articles for Uniqlo, closely following target keywords and SEO guidelines.',
    'exp.tos.2': 'Built keyword-based outlines to guide the structure and content of each article.',
    'exp.tos.3': 'Performed quality control (QC) on articles to ensure they met content and SEO standards.',
    'exp.tos.4': 'Updated and rewrote existing articles to better align with SEO best practices.',
    'exp.free.date': '2021 – Present',
    'exp.free.1': 'Write SEO articles across a wide range of industries and topics.',
    'exp.free.2': 'Adapt content to the topic and keyword requirements of each project.',
    'exp.kyna.role': 'English Teacher – Kyna English',
    'exp.kyna.date': '2023 – Present',
    'exp.kyna.1': 'Teach English online to learners from children to adults, adapting my approach to each age group.',
    'exp.kyna.2': 'Focus lessons on developing learners’ English communication skills.',
    'exp.gre.role': 'Admissions Collaborator – Greenwich Vietnam',
    'exp.gre.1': 'Posted promotional content on social media channels to attract prospective students.',
    'exp.gre.2': 'Advised students at partner high schools on admissions and introduced the university’s programs.',

    'featured.title': 'Featured<br>projects',

    'p1.title': 'Project 1',
    'p1.heading': 'Optimizing and revamping SEO content at TOS',
    'p1.text':
      'During my internship at TOS, I was responsible for outlining, writing and tracking rankings to improve search positions. A highlight was revamping an article targeting the keyword “noel” (Christmas): I reviewed the content, optimized its structure and on-page elements, and brought it to the top 1 position on Google.',
    'p1.links': 'I outlined and wrote all of the articles below (in Vietnamese):',

    'p2.title': 'Project 2',
    'p2.heading': 'Link building and article placement for Similac',
    'p2.text':
      'During my internship at TOS, I was in charge of off-page SEO for the Similac project: finding and working with suitable websites to publish articles and build backlinks to the brand’s website. I selected sites based on topical relevance and quality, making sure the published content read naturally and stayed true to the brand’s direction.',

    'contact.title': 'Contact',
  };

  const DEFAULT_LANG = 'en';
  const STORAGE_KEY = 'at-portfolio-lang';
  const root = document.documentElement;
  const isLang = (value) => value === 'vi' || value === 'en';

  // Storage can throw when it is blocked (private mode, strict settings).
  const readSaved = () => {
    try {
      return localStorage.getItem(STORAGE_KEY);
    } catch {
      return null;
    }
  };
  const save = (lang) => {
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      /* the choice just won't be remembered */
    }
  };

  /* ---------- Collect every translatable spot with its Vietnamese value ---------- */

  const entries = [];
  const add = (key, vi, set) => {
    if (!(key in EN)) console.warn(`[i18n] Missing English text for "${key}"`);
    entries.push({ vi, en: EN[key] ?? vi, set });
  };

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    add(el.dataset.i18n, el.innerHTML, (value) => (el.innerHTML = value));
  });
  document.querySelectorAll('[data-i18n-attr]').forEach((el) => {
    el.dataset.i18nAttr.split(';').forEach((pair) => {
      const [attr, key] = pair.split(':');
      add(key, el.getAttribute(attr), (value) => el.setAttribute(attr, value));
    });
  });

  /* ---------- Switching ---------- */

  const buttons = [...document.querySelectorAll('[data-lang]')];
  let current = 'vi'; // what the HTML is written in

  const apply = (lang) => {
    if (lang !== current) entries.forEach((entry) => entry.set(entry[lang]));
    current = lang;
    root.lang = lang;
    buttons.forEach((btn) => btn.setAttribute('aria-pressed', String(btn.dataset.lang === lang)));
  };

  const switchTo = (lang) => {
    if (lang === current) return;

    // Text length differs between languages: keep the section being read in place.
    const middle = window.innerHeight / 2;
    const section = [...document.querySelectorAll('.section')].find(
      (s) => s.getBoundingClientRect().bottom > middle
    );
    const before = section?.getBoundingClientRect().top;

    apply(lang);

    if (section) {
      const shift = section.getBoundingClientRect().top - before;
      if (shift) window.scrollBy({ top: shift, behavior: 'instant' });
    }

    save(lang);
    // Keep the address shareable: ?lang=vi opens the Vietnamese version.
    const url = new URL(window.location.href);
    if (lang === DEFAULT_LANG) url.searchParams.delete('lang');
    else url.searchParams.set('lang', lang);
    history.replaceState(null, '', url);

    document.dispatchEvent(new CustomEvent('languagechange'));
  };

  buttons.forEach((btn) => btn.addEventListener('click', () => switchTo(btn.dataset.lang)));

  const requested = new URLSearchParams(window.location.search).get('lang');
  apply([requested, readSaved()].find(isLang) ?? DEFAULT_LANG);
})();
