const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".primary-nav");
const navigationLinks = [...document.querySelectorAll('.primary-nav a[href^="#"]')];

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.setAttribute("aria-label", isExpanded ? "Open navigation menu" : "Close navigation menu");
  navigation.classList.toggle("is-open", !isExpanded);
});

navigationLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navigation.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
  });
});

const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 },
);
document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navigationLinks.forEach((link) => {
        const isCurrent = link.getAttribute("href") === `#${entry.target.id}`;
        link.classList.toggle("is-current", isCurrent);
        if (isCurrent) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    });
  },
  { rootMargin: "-30% 0px -60% 0px" },
);
document.querySelectorAll("main section[id]").forEach((section) => sectionObserver.observe(section));

document.querySelectorAll(".filter-button").forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    document.querySelectorAll(".filter-button").forEach((item) => {
      const active = item === button;
      item.classList.toggle("is-active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    document.querySelectorAll(".project-card").forEach((card) => {
      const visible = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("is-hidden", !visible);
    });
  });
});

const skillContent = {
  admin: {
    title: "Administration & Operations",
    copy: "Keeping offices organised and work moving.",
    tools: ["Office administration", "Records management", "Document organisation", "Data entry", "Spreadsheet updates", "Correspondence & follow-ups", "Microsoft Word", "Excel", "PowerPoint", "Outlook", "Google Docs", "Google Sheets", "Google Drive"],
  },
  assist: {
    title: "Executive / Personal Assistance",
    copy: "Supporting the people who need to stay focused.",
    tools: ["Scheduling", "Lecturer & manager support", "Meeting information", "Document preparation", "SIWES coordination support"],
  },
  client: {
    title: "Client Support & Communication",
    copy: "Clear, timely and professional communication.",
    tools: ["Client enquiries", "Client follow-ups", "Official communications", "Announcements", "Written correspondence"],
  },
  social: {
    title: "Social Media Strategy & Management",
    copy: "Running accounts that look and sound like the brand.",
    tools: ["Instagram management", "TikTok management", "Content planning", "Content coordination", "Caption writing", "Brand consistency"],
  },
  design: {
    title: "UI/UX & Design",
    copy: "Interfaces, graphics and short-form visuals.",
    tools: ["Interface design in Figma", "Social graphics in Canva", "Photo editing in Photoshop", "Video editing in CapCut", "Visual consistency"],
  },
  web: {
    title: "Web Development",
    copy: "Building for the web, front to back.",
    tools: ["HTML5", "CSS3", "JavaScript", "React.js", "REST APIs", "Git", "GitHub", "VS Code"],
  },
  data: {
    title: "Programming & Data",
    copy: "Working with code and data.",
    tools: ["Python", "Flask", "MongoDB", "Pandas", "Jupyter Notebook"],
  },
  ai: {
    title: "AI & Machine Learning Concepts",
    copy: "Foundational understanding from study and projects.",
    tools: ["Machine learning foundations", "scikit-learn", "Natural language processing with spaCy", "AI concepts in project work", "Academic and project-level understanding"],
  },
  travel: {
    title: "Travel Technology",
    copy: "Systems behind travel bookings.",
    tools: ["Sabre · Introductory", "Amadeus · Introductory", "Travel documentation", "Introductory exposure to Sabre and Amadeus"],
  },
};

const skillTabs = [...document.querySelectorAll(".skill-tab")];
const skillPanel = document.querySelector("#skill-panel");
const skillTitle = document.querySelector("#skill-panel-title");
const skillCopy = document.querySelector("#skill-panel-copy");
const toolList = document.querySelector("#tool-list");

function selectSkillTab(tab, moveFocus = false) {
  const content = skillContent[tab.dataset.skill];
  if (!content) return;
  skillTabs.forEach((item) => {
    const selected = item === tab;
    item.classList.toggle("is-active", selected);
    item.setAttribute("aria-selected", String(selected));
    item.tabIndex = selected ? 0 : -1;
  });
  skillPanel.setAttribute("aria-labelledby", tab.id);
  skillTitle.textContent = content.title;
  skillCopy.textContent = content.copy;
  toolList.replaceChildren(...content.tools.map((tool) => {
    const chip = document.createElement("span");
    chip.className = "tool-chip";
    chip.textContent = tool;
    return chip;
  }));
  if (moveFocus) tab.focus();
}

skillTabs.forEach((tab, index) => {
  tab.addEventListener("click", () => selectSkillTab(tab));
  tab.addEventListener("keydown", (event) => {
    let nextIndex;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") nextIndex = (index + 1) % skillTabs.length;
    if (event.key === "ArrowUp" || event.key === "ArrowLeft") nextIndex = (index - 1 + skillTabs.length) % skillTabs.length;
    if (event.key === "Home") nextIndex = 0;
    if (event.key === "End") nextIndex = skillTabs.length - 1;
    if (nextIndex !== undefined) {
      event.preventDefault();
      selectSkillTab(skillTabs[nextIndex], true);
    }
  });
});
selectSkillTab(skillTabs[0]);

const projects = {
  talent: {
    type: "Academic project · Web app",
    title: "Smart Talent Acquisition System",
    description: "A web-based recruitment system for posting roles, receiving applications and helping recruiters review candidates. The project combines a Flask back end, React interface and MongoDB database, and explores AI concepts for candidate screening and matching. Focus areas included the recruiter and applicant front end, a Python and Flask API, application data storage, and candidate-matching concepts. My role: Developer. Tools and focus: Python, Flask, React, MongoDB and AI concepts.",
    tags: ["Python", "Flask", "React", "MongoDB", "AI concepts"],
    galleryImages: [
      { src: "assets/projects/smart-tas/01-cover-sign-up-sign-in.png", alt: "Smart TAS Sign Up page with a link to Sign In" },
      { src: "assets/projects/smart-tas/02-find-jobs.png", alt: "Smart TAS Find Jobs page with search and job listings" },
      { src: "assets/projects/smart-tas/03-employer-post-job.png", alt: "Smart TAS employer form for posting a new job" },
      { src: "assets/projects/smart-tas/04-applicant-profile.png", alt: "Smart TAS applicant profile with qualification and technical skills" },
      { src: "assets/projects/smart-tas/05-schedule-interview.png", alt: "Smart TAS interview scheduling form" },
      { src: "assets/projects/smart-tas/06-applicants.png", alt: "Smart TAS employer dashboard showing job applicants" },
      { src: "assets/projects/smart-tas/07-notifications.png", alt: "Smart TAS notifications list" },
      { src: "assets/projects/smart-tas/08-career-advisor.png", alt: "Smart TAS Career AI Advisory form" },
      { src: "assets/projects/smart-tas/09-resume-upload.png", alt: "Smart TAS profile resume upload screen" },
      { src: "assets/projects/smart-tas/10-saved-jobs.png", alt: "Smart TAS saved jobs list" },
      { src: "assets/projects/smart-tas/11-dashboard-job-matches.png", alt: "Smart TAS dashboard showing best job matches and upcoming interviews" },
      { src: "assets/projects/smart-tas/12-dashboard-overview.png", alt: "Smart TAS dashboard overview with profile completion and summary cards" },
    ],
  },
  vericart: {
    type: "E-commerce · Project",
    title: "VeriCart",
    description: "An e-commerce system covering the core of an online store: product listings, a shopping cart and the steps a customer takes to place an order. Focus areas included product listing and browsing, the shopping cart and the order flow. My role: Developer. Tools and focus: web development and e-commerce.",
    tags: ["E-commerce", "Web development"],
    coverIsFirstGalleryImage: true,
    showPagination: true,
    galleryImages: [
      { src: "assets/projects/vericart/01-cover-sign-in.png", alt: "VeriCart sign-in page for the VeritasMarket storefront" },
      { src: "assets/projects/vericart/02-seller-dashboard-overview.png", alt: "VeriCart seller dashboard with trust score and sales summary" },
      { src: "assets/projects/vericart/03-product-catalog.png", alt: "VeriCart product catalog with filters and product cards" },
      { src: "assets/projects/vericart/04-seller-dashboard-insights.png", alt: "VeriCart seller dashboard with sales prediction, stock alerts, and recent orders" },
      { src: "assets/projects/vericart/05-add-product-form.png", alt: "VeriCart form for adding a new product" },
    ],
  },
  skyne: {
    type: "Skincare app · Concept",
    title: "Skyne",
    description: "A skincare app concept. As Chief Marketing Officer (CMO), my focus was how the product would be positioned and presented to the people it was built for. Focus areas included product positioning, marketing direction and brand presentation. Tools and focus: product concept, marketing and branding.",
    tags: ["Skincare", "App concept", "CMO role"],
    coverIsFirstGalleryImage: true,
    showPagination: true,
    galleryImages: [
      { src: "assets/projects/skyne/01-cover-brands.png", alt: "SKYNE Brands page featuring trusted skincare brands" },
      { src: "assets/projects/skyne/02-products.png", alt: "SKYNE products page featuring premium skincare" },
      { src: "assets/projects/skyne/03-skin-analysis.png", alt: "SKYNE skin analysis page" },
      { src: "assets/projects/skyne/04-about-manifesto.png", alt: "SKYNE About page with the brand manifesto" },
    ],
  },
  securelink: {
    type: "SOS · Demonstration",
    title: "SecureLink",
    description: "A demonstration project built around an SOS feature for emergencies. I presented it at an exhibition, explaining to visitors what the project does and how it works. Focus areas included the SOS demonstration and exhibition presentation. My role: Exhibition presenter. Tools and focus: SOS demo and presentation.",
    presentationDetails: [
      { label: "Project focus", value: "SOS demonstration for emergencies" },
      { label: "Role", value: "Exhibition demo presenter" },
      { label: "Presentation", value: "Explained what the project does and how it works to exhibition visitors." },
    ],
    tags: ["SOS demonstration", "Exhibition presenter"],
  },
  abixa: {
    type: "Social media · Planning",
    title: "Abixa Analytics",
    description: "Content planning for Abixa Analytics’ social media—organising post ideas, captions and timing into a plan the team could work from. Focus areas included content ideas, a planning calendar, captions and timing. My role: Content planning. Tools and focus: content calendar, captions and scheduling. Supporting samples shown here are separate Excel-based planning, scheduling and tracking work; these workbooks were not created specifically for Abixa Analytics.",
    tags: ["Content planning", "Social media"],
    showPagination: true,
    galleryDisclaimer: "Supporting Excel planning, scheduling and tracking samples; not deliverables created for Abixa Analytics.",
    spreadsheetSlides: window.abixaSpreadsheetSamples.sections,
  },
  tedx: {
    type: "Campaign · Social media",
    title: "TEDx Veritas University",
    description: "I managed social media and coordinated content for TEDx Veritas University between March and June 2026, building attention around the event. Focus areas included social media management, content coordination and campaign posting. Result: over 67,000 organic views in 30 days. My role: Social Media Manager. Tools and focus: Instagram and content coordination.",
    tags: ["Social media", "Content coordination", "67,000+ organic views in 30 days"],
    coverIsFirstGalleryImage: true,
    showPagination: true,
    galleryImages: [
      { src: "assets/projects/tedx-veritas/IMG_4074.jpg", alt: "TEDx Veritas University original event image 1" },
      { src: "assets/projects/tedx-veritas/IMG_4514.jpg", alt: "TEDx Veritas University original event image 2" },
      { src: "assets/projects/tedx-veritas/IMG_4515.jpg", alt: "TEDx Veritas University original event image 3" },
      { src: "assets/projects/tedx-veritas/IMG_4516.jpg", alt: "TEDx Veritas University original event image 4" },
      { src: "assets/projects/tedx-veritas/IMG_4517.jpg", alt: "TEDx Veritas University original event image 5" },
    ],
  },
  vuna: {
    type: "Digital communications",
    title: "VUNA CSC",
    description: "As Media Head, I established VUNA CSC’s Instagram and TikTok presence and managed its digital communications, including announcements to members. Focus areas included account set-up, ongoing platform management and digital announcements. My role: Media Head / Account Manager. Tools and focus: Instagram, TikTok, Canva and CapCut.",
    tags: ["Instagram", "TikTok", "Digital communications"],
    coverIsFirstGalleryImage: true,
    showPagination: true,
    galleryImages: [
      { src: "assets/projects/Vuna/01-instagram-profile.jpg", alt: "VUNA CSC Instagram profile" },
      { src: "assets/projects/Vuna/02-instagram-insights.jpg", alt: "VUNA CSC Instagram Professional Dashboard insights" },
      { src: "assets/projects/Vuna/03-tiktok-profile.jpeg", alt: "VUNA CSC TikTok profile and content grid" },
    ],
  },
};

const projectDialog = document.querySelector("#project-dialog");
const dialogVisual = document.querySelector("#dialog-visual");
const dialogType = document.querySelector("#dialog-type");
const dialogTitle = document.querySelector("#dialog-title");
const dialogDescription = document.querySelector("#dialog-description");
const dialogGallery = document.querySelector("#dialog-gallery");
const dialogDisclaimer = document.querySelector(".project-dialog .visual-disclaimer");
const dialogTags = document.querySelector("#dialog-tags");
const lightboxDialog = document.querySelector("#lightbox-dialog");
const lightboxVisual = document.querySelector("#lightbox-visual");
const lightboxCaption = document.querySelector(".lightbox-caption");

function closeDialog(dialog) {
  dialog.close();
  document.body.classList.remove("dialog-open");
}

function openLightbox(content, title, caption) {
  lightboxVisual.replaceChildren(content);
  lightboxDialog.setAttribute("aria-label", `Enlarged project image for ${title}`);
  lightboxCaption.textContent = caption;
  projectDialog.close();
  lightboxDialog.showModal();
  document.body.classList.add("dialog-open");
}

function renderImageCarousel(container, images, title, showPagination = false) {
  const carousel = document.createElement("div");
  carousel.className = "image-carousel";
  carousel.setAttribute("role", "region");
  carousel.setAttribute("aria-roledescription", "carousel");
  carousel.setAttribute("aria-label", `${title} screenshots`);

  const track = document.createElement("div");
  track.className = "gallery-track";
  track.id = "project-gallery-track";
  track.setAttribute("aria-busy", "true");
  track.tabIndex = 0;
  track.setAttribute("role", "group");
  track.setAttribute("aria-label", "Use the previous and next controls or swipe to browse screenshots");

  const slides = images.map((image, index) => {
    const slide = document.createElement("button");
    slide.className = "gallery-slide";
    slide.type = "button";
    slide.hidden = true;
    slide.setAttribute("aria-roledescription", "slide");
    slide.setAttribute("aria-label", `Enlarge ${image.alt}, image ${index + 1} of ${images.length}`);
    const screenshot = document.createElement("img");
    screenshot.alt = image.alt;
    screenshot.loading = "eager";
    screenshot.decoding = "async";
    slide.append(screenshot);
    slide.addEventListener("click", () => {
      const availableSlides = getAvailableSlides();
      const slideIndex = availableSlides.findIndex(({ slide: availableSlide }) => availableSlide === slide);
      const enlarged = document.createElement("img");
      enlarged.className = "lightbox-image";
      enlarged.src = image.src;
      enlarged.alt = image.alt;
      openLightbox(enlarged, title, `Image ${slideIndex + 1} of ${availableSlides.length} · ${image.alt}`);
    });
    return { slide, screenshot, image };
  });
  track.append(...slides.map(({ slide }) => slide));

  const controls = document.createElement("div");
  controls.className = "gallery-controls";
  controls.setAttribute("role", "group");
  controls.setAttribute("aria-label", "Screenshot navigation");
  const previous = document.createElement("button");
  previous.className = "gallery-control";
  previous.type = "button";
  previous.setAttribute("aria-label", `Previous ${title} screenshot`);
  previous.setAttribute("aria-controls", track.id);
  previous.textContent = "Previous";
  const counter = document.createElement("span");
  counter.className = "gallery-count";
  counter.setAttribute("aria-live", "polite");
  counter.setAttribute("aria-atomic", "true");
  const emptyMessage = document.createElement("p");
  emptyMessage.className = "gallery-empty";
  emptyMessage.textContent = "No project screenshots are available yet.";
  emptyMessage.hidden = true;
  const pagination = document.createElement("div");
  pagination.className = "gallery-pagination";
  pagination.setAttribute("role", "group");
  pagination.setAttribute("aria-label", `${title} screenshot pagination`);
  pagination.hidden = true;
  const paginationDots = showPagination ? slides.map(({ slide }, index) => {
    const dot = document.createElement("button");
    dot.className = "gallery-dot";
    dot.type = "button";
    dot.setAttribute("aria-label", `Show ${title} image ${index + 1} of ${images.length}`);
    dot.addEventListener("click", () => {
      const slideIndex = getAvailableSlides().findIndex(({ slide: availableSlide }) => availableSlide === slide);
      if (slideIndex >= 0) goTo(slideIndex);
    });
    pagination.append(dot);
    return { slide, dot };
  }) : [];
  const next = document.createElement("button");
  next.className = "gallery-control";
  next.type = "button";
  next.setAttribute("aria-label", `Next ${title} screenshot`);
  next.setAttribute("aria-controls", track.id);
  next.textContent = "Next";

  let settledImages = 0;
  let currentIndex = 0;
  let programmaticScroll = false;
  let scrollTimeout;

  function getAvailableSlides() {
    return slides.filter(({ slide }) => slide.isConnected && !slide.hidden);
  }

  function getCurrentIndex() {
    const availableSlides = getAvailableSlides();
    if (!availableSlides.length) return 0;
    const width = track.clientWidth || 1;
    return Math.max(0, Math.min(availableSlides.length - 1, Math.round(track.scrollLeft / width)));
  }

  function updateControls(index = currentIndex) {
    if (settledImages < slides.length) {
      counter.textContent = "Loading screenshots";
      previous.disabled = true;
      next.disabled = true;
      pagination.hidden = true;
      return;
    }

    const availableSlides = getAvailableSlides();
    if (!availableSlides.length) {
      controls.hidden = true;
      pagination.hidden = true;
      emptyMessage.hidden = false;
      return;
    }

    controls.hidden = false;
    pagination.hidden = !showPagination;
    emptyMessage.hidden = true;
    index = Math.max(0, Math.min(availableSlides.length - 1, index));
    counter.textContent = `Image ${index + 1} of ${availableSlides.length}`;
    previous.disabled = index === 0;
    next.disabled = index === availableSlides.length - 1;
    availableSlides.forEach(({ slide, image }, slideIndex) => {
      slide.setAttribute("aria-label", `Enlarge ${image.alt}, image ${slideIndex + 1} of ${availableSlides.length}`);
    });
    paginationDots.forEach(({ slide, dot }) => {
      const slideIndex = availableSlides.findIndex(({ slide: availableSlide }) => availableSlide === slide);
      if (slideIndex < 0) {
        dot.remove();
        return;
      }
      dot.setAttribute("aria-label", `Show ${title} image ${slideIndex + 1} of ${availableSlides.length}`);
      dot.classList.toggle("is-active", slideIndex === index);
      if (slideIndex === index) dot.setAttribute("aria-current", "true");
      else dot.removeAttribute("aria-current");
    });
  }

  function goTo(index) {
    const availableSlides = getAvailableSlides();
    const boundedIndex = Math.max(0, Math.min(availableSlides.length - 1, index));
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
    currentIndex = boundedIndex;
    programmaticScroll = behavior === "smooth";
    track.scrollTo({ left: track.clientWidth * boundedIndex, behavior });
    updateControls(currentIndex);
  }

  slides.forEach(({ slide, screenshot, image }) => {
    const settle = (available) => {
      if (available) {
        slide.hidden = false;
      } else {
        slide.remove();
        const dot = paginationDots.find((entry) => entry.slide === slide);
        if (dot) dot.dot.remove();
      }
      settledImages += 1;
      if (settledImages === slides.length) track.setAttribute("aria-busy", "false");
      updateControls();
    };
    screenshot.addEventListener("load", () => settle(true), { once: true });
    screenshot.addEventListener("error", () => settle(false), { once: true });
    screenshot.src = image.src;
  });

  previous.addEventListener("click", () => goTo(currentIndex - 1));
  next.addEventListener("click", () => goTo(currentIndex + 1));
  track.addEventListener("scroll", () => {
    if (!programmaticScroll) {
      currentIndex = getCurrentIndex();
      updateControls(currentIndex);
    }
    window.clearTimeout(scrollTimeout);
    scrollTimeout = window.setTimeout(() => {
      programmaticScroll = false;
      currentIndex = getCurrentIndex();
      updateControls(currentIndex);
    }, 150);
  }, { passive: true });
  track.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      goTo(currentIndex - 1);
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      goTo(currentIndex + 1);
    }
  });
  controls.append(previous, counter, next);
  carousel.append(track, emptyMessage, controls);
  if (showPagination) carousel.append(pagination);
  container.replaceChildren(carousel);
  updateControls(0);
}

function renderSpreadsheetCover(container, dashboard) {
  const label = document.createElement("span");
  label.className = "abixa-sheet-cover-label";
  label.textContent = "READ-ONLY EXCEL SAMPLE";
  const title = document.createElement("strong");
  title.className = "abixa-sheet-cover-title";
  title.textContent = "Administrative Dashboard";
  const metrics = document.createElement("div");
  metrics.className = "abixa-sheet-cover-metrics";
  dashboard.metrics.slice(0, 4).forEach(({ label: metricLabel, value }) => {
    const metric = document.createElement("div");
    const name = document.createElement("span");
    name.textContent = metricLabel;
    const count = document.createElement("strong");
    count.textContent = String(value);
    metric.append(name, count);
    metrics.append(metric);
  });
  container.replaceChildren(label, title, metrics);
}

function renderSpreadsheetTable(headers, rows, title, widths = []) {
  const viewport = document.createElement("div");
  viewport.className = "abixa-sheet-table-viewport";
  viewport.tabIndex = 0;
  viewport.setAttribute("role", "region");
  viewport.setAttribute("aria-label", `Read-only spreadsheet table: ${title}`);

  const table = document.createElement("table");
  table.className = "abixa-sheet-table";
  table.setAttribute("aria-label", title);
  table.setAttribute("aria-readonly", "true");
  const colgroup = document.createElement("colgroup");
  headers.forEach((_, index) => {
    const column = document.createElement("col");
    const excelWidth = widths[index] || 18;
    column.style.width = `${Math.round(excelWidth * 7 + 18)}px`;
    colgroup.append(column);
  });
  const thead = document.createElement("thead");
  const headerRow = document.createElement("tr");
  headers.forEach((header) => {
    const cell = document.createElement("th");
    cell.scope = "col";
    cell.textContent = header;
    headerRow.append(cell);
  });
  thead.append(headerRow);
  const tbody = document.createElement("tbody");
  rows.forEach((row) => {
    const tableRow = document.createElement("tr");
    row.forEach((value) => {
      const cell = document.createElement("td");
      cell.textContent = value === "" ? "" : String(value);
      if (value === "Redacted") {
        cell.className = "abixa-sheet-redacted";
        cell.setAttribute("aria-label", "Redacted for privacy");
      }
      tableRow.append(cell);
    });
    tbody.append(tableRow);
  });
  table.append(colgroup, thead, tbody);
  viewport.append(table);
  return viewport;
}

function renderSpreadsheetSection(section) {
  const view = document.createElement("section");
  view.className = "abixa-sheet-view";
  const eyebrow = document.createElement("p");
  eyebrow.className = "abixa-sheet-eyebrow";
  eyebrow.textContent = "READ-ONLY · SANITIZED WORK SAMPLE";
  const heading = document.createElement("h3");
  heading.textContent = section.title;
  const sourceTitle = document.createElement("p");
  sourceTitle.className = "abixa-sheet-source-title";
  sourceTitle.textContent = section.sheetTitle;
  view.append(eyebrow, heading, sourceTitle);

  if (section.subtitle) {
    const subtitle = document.createElement("p");
    subtitle.className = "abixa-sheet-subtitle";
    subtitle.textContent = section.subtitle;
    view.append(subtitle);
  }

  if (section.metrics) {
    const metrics = document.createElement("div");
    metrics.className = "abixa-sheet-metrics";
    section.metrics.forEach(({ label, value }) => {
      const metric = document.createElement("div");
      const name = document.createElement("span");
      name.textContent = label;
      const count = document.createElement("strong");
      count.textContent = String(value);
      metric.append(name, count);
      metrics.append(metric);
    });
    const monthlyHeading = document.createElement("h4");
    monthlyHeading.textContent = "Monthly Activity";
    const categoryHeading = document.createElement("h4");
    categoryHeading.textContent = "Tasks by Category";
    view.append(
      metrics,
      monthlyHeading,
      renderSpreadsheetTable(section.monthlyHeaders, section.monthlyRows, "Monthly Activity"),
      categoryHeading,
      renderSpreadsheetTable(section.categoryHeaders, section.categoryRows, "Tasks by Category"),
    );
  } else {
    view.append(renderSpreadsheetTable(section.headers, section.rows, section.title, section.widths));
  }

  const note = document.createElement("p");
  note.className = "abixa-sheet-note";
  note.textContent = section.note;
  view.append(note);
  return view;
}

function renderSpreadsheetCarousel(container, sections, title, showPagination = false) {
  const carousel = document.createElement("div");
  carousel.className = "image-carousel spreadsheet-carousel";
  carousel.setAttribute("role", "region");
  carousel.setAttribute("aria-roledescription", "carousel");
  carousel.setAttribute("aria-label", `${title} spreadsheet samples`);

  const track = document.createElement("div");
  track.className = "gallery-track spreadsheet-track";
  track.id = "project-gallery-track";
  track.tabIndex = 0;
  track.setAttribute("role", "group");
  track.setAttribute("aria-label", "Use the previous and next controls, arrow keys, or swipe to browse spreadsheet sections");
  const slides = sections.map((section, index) => {
    const slide = document.createElement("div");
    slide.className = "spreadsheet-slide";
    slide.setAttribute("role", "group");
    slide.setAttribute("aria-roledescription", "slide");
    slide.setAttribute("aria-label", `${section.title}, section ${index + 1} of ${sections.length}`);
    slide.append(renderSpreadsheetSection(section));
    return slide;
  });
  track.append(...slides);

  const controls = document.createElement("div");
  controls.className = "gallery-controls";
  controls.setAttribute("role", "group");
  controls.setAttribute("aria-label", "Spreadsheet section navigation");
  const previous = document.createElement("button");
  previous.className = "gallery-control";
  previous.type = "button";
  previous.setAttribute("aria-label", `Previous ${title} spreadsheet section`);
  previous.setAttribute("aria-controls", track.id);
  previous.textContent = "Previous";
  const counter = document.createElement("span");
  counter.className = "gallery-count";
  counter.setAttribute("aria-live", "polite");
  counter.setAttribute("aria-atomic", "true");
  const next = document.createElement("button");
  next.className = "gallery-control";
  next.type = "button";
  next.setAttribute("aria-label", `Next ${title} spreadsheet section`);
  next.setAttribute("aria-controls", track.id);
  next.textContent = "Next";
  const pagination = document.createElement("div");
  pagination.className = "gallery-pagination";
  pagination.setAttribute("role", "group");
  pagination.setAttribute("aria-label", `${title} spreadsheet pagination`);
  const dots = showPagination ? sections.map((section, index) => {
    const dot = document.createElement("button");
    dot.className = "gallery-dot";
    dot.type = "button";
    dot.setAttribute("aria-label", `Show ${section.title}, section ${index + 1} of ${sections.length}`);
    dot.addEventListener("click", () => goTo(index));
    pagination.append(dot);
    return dot;
  }) : [];

  let currentIndex = 0;
  let scrollTimeout;
  function updateControls() {
    counter.textContent = `Section ${currentIndex + 1} of ${slides.length}`;
    previous.disabled = currentIndex === 0;
    next.disabled = currentIndex === slides.length - 1;
    dots.forEach((dot, index) => {
      dot.classList.toggle("is-active", index === currentIndex);
      if (index === currentIndex) dot.setAttribute("aria-current", "true");
      else dot.removeAttribute("aria-current");
    });
  }
  function goTo(index) {
    currentIndex = Math.max(0, Math.min(slides.length - 1, index));
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
    track.scrollTo({ left: track.clientWidth * currentIndex, behavior });
    updateControls();
  }
  previous.addEventListener("click", () => goTo(currentIndex - 1));
  next.addEventListener("click", () => goTo(currentIndex + 1));
  track.addEventListener("scroll", () => {
    window.clearTimeout(scrollTimeout);
    scrollTimeout = window.setTimeout(() => {
      currentIndex = Math.max(0, Math.min(slides.length - 1, Math.round(track.scrollLeft / (track.clientWidth || 1))));
      updateControls();
    }, 150);
  }, { passive: true });
  track.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      goTo(currentIndex - 1);
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      goTo(currentIndex + 1);
    }
  });

  controls.append(previous, counter, next);
  carousel.append(track, controls);
  if (showPagination) carousel.append(pagination);
  container.replaceChildren(carousel);
  updateControls();
}

renderSpreadsheetCover(
  document.querySelector("[data-abixa-spreadsheet-cover]"),
  window.abixaSpreadsheetSamples.sections[0],
);

document.querySelectorAll(".project-open").forEach((button) => {
  button.addEventListener("click", () => {
    const card = button.closest(".project-card");
    const project = projects[card.dataset.project];
    if (!project) return;
    dialogVisual.replaceChildren(card.querySelector(".project-art").cloneNode(true));
    dialogType.textContent = project.type;
    dialogTitle.textContent = project.title;
    dialogDescription.textContent = project.description;
    dialogGallery.classList.remove("has-image-carousel", "has-text-presentation", "has-spreadsheet-carousel");
    if (project.spreadsheetSlides?.length) {
      dialogGallery.classList.add("has-spreadsheet-carousel");
      dialogGallery.setAttribute("aria-label", `${project.title} read-only spreadsheet samples`);
      dialogDisclaimer.textContent = project.galleryDisclaimer;
      renderSpreadsheetCarousel(dialogGallery, project.spreadsheetSlides, project.title, project.showPagination);
    } else if (project.galleryImages?.length) {
      dialogGallery.classList.add("has-image-carousel");
      dialogGallery.setAttribute("aria-label", `${project.title} project screenshots`);
      dialogDisclaimer.textContent = project.galleryDisclaimer || (project.coverIsFirstGalleryImage
        ? "The cover image is also the first gallery slide."
        : "The gallery contains project screenshots; the cover artwork is a conceptual mock-up.");
      renderImageCarousel(dialogGallery, project.galleryImages, project.title, project.showPagination);
    } else if (project.presentationDetails?.length) {
      dialogGallery.classList.add("has-text-presentation");
      dialogGallery.setAttribute("aria-label", `${project.title} presentation details`);
      dialogDisclaimer.textContent = "Text-only project presentation; no original images were supplied.";
      const presentation = document.createElement("section");
      presentation.className = "text-project-presentation";
      const presentationLabel = document.createElement("p");
      presentationLabel.className = "text-project-presentation-label";
      presentationLabel.textContent = "EXHIBITION PRESENTATION";
      const presentationHeading = document.createElement("h3");
      presentationHeading.textContent = "An SOS demonstration, presented in person";
      const presentationDetails = document.createElement("dl");
      presentationDetails.className = "text-presentation-details";
      project.presentationDetails.forEach(({ label, value }) => {
        const row = document.createElement("div");
        const term = document.createElement("dt");
        term.textContent = label;
        const detail = document.createElement("dd");
        detail.textContent = value;
        row.append(term, detail);
        presentationDetails.append(row);
      });
      presentation.append(presentationLabel, presentationHeading, presentationDetails);
      dialogGallery.replaceChildren(presentation);
    } else {
      dialogGallery.setAttribute("aria-label", "Temporary project mock-up gallery");
      dialogDisclaimer.textContent = "These are conceptual mock-ups, not authentic screenshots or deliverables.";
      dialogGallery.replaceChildren(...[0, 1, 2].map((index) => {
        const thumbnail = document.createElement("button");
        thumbnail.className = "gallery-thumb";
        thumbnail.type = "button";
        thumbnail.setAttribute("aria-label", `Enlarge temporary mock-up view ${index + 1} of ${project.title}`);
        const visual = card.querySelector(".project-art").cloneNode(true);
        visual.classList.add(`gallery-variation-${index + 1}`);
        thumbnail.append(visual);
        thumbnail.addEventListener("click", () => {
          openLightbox(visual.cloneNode(true), project.title, `Conceptual mock-up view ${index + 1} of 3 · Not an authentic work sample.`);
        });
        return thumbnail;
      }));
    }
    dialogTags.replaceChildren(...project.tags.map((tag) => {
      const chip = document.createElement("span");
      chip.textContent = tag;
      return chip;
    }));
    projectDialog.showModal();
    document.body.classList.add("dialog-open");
  });
});

document.querySelector(".dialog-close").addEventListener("click", () => closeDialog(projectDialog));
document.querySelector(".lightbox-close").addEventListener("click", () => closeDialog(lightboxDialog));

const cvDialog = document.querySelector("#cv-dialog");
const cvDialogFrame = document.querySelector("#cv-dialog-frame");
const cvDialogClose = document.querySelector(".cv-dialog-close");
const cvPdfUrl = "assets/cv/Blessing_Ejindu_CV.pdf";

function openCvPreview() {
  cvDialogFrame.src = `${cvPdfUrl}#view=FitH&toolbar=1&navpanes=0`;
  cvDialog.showModal();
  document.body.classList.add("dialog-open");
}

document.querySelectorAll("#hero-view-cv, #view-cv").forEach((viewLink) => {
  viewLink.addEventListener("click", (event) => {
    event.preventDefault();
    openCvPreview();
  });
});

cvDialogClose.addEventListener("click", () => closeDialog(cvDialog));
[projectDialog, lightboxDialog, cvDialog].forEach((dialog) => {
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) closeDialog(dialog);
  });
  dialog.addEventListener("close", () => {
    if (!projectDialog.open && !lightboxDialog.open && !cvDialog.open) document.body.classList.remove("dialog-open");
  });
});

document.querySelector("#current-year").textContent = String(new Date().getFullYear());

const contactForm = document.querySelector("#contact-form");
const formFeedback = document.querySelector("#form-feedback");
const contactSubmit = contactForm.querySelector("[type='submit']");
const contactSubmitLabel = contactSubmit.firstChild;
const originalSubmitLabel = contactSubmitLabel.textContent;
const emailJsServiceId = "service_hiic5eb";
const emailJsTemplateId = "template_o5r3kkp";
const emailJsPublicKey = "jeVtwjMWZesLUc2Tc";
let emailJsInitialized = false;
let contactFormIsSending = false;

contactForm.addEventListener("invalid", () => {
  formFeedback.textContent = "Please complete all fields and check that your email address is valid.";
  formFeedback.classList.add("is-error");
}, true);
contactForm.addEventListener("input", () => {
  if (contactFormIsSending) return;
  formFeedback.textContent = "";
  formFeedback.classList.remove("is-error");
});
contactForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (contactFormIsSending) return;
  formFeedback.classList.remove("is-error");
  if (!contactForm.reportValidity()) {
    formFeedback.textContent = "Please complete each field with a valid email address.";
    formFeedback.classList.add("is-error");
    return;
  }
  const formData = new FormData(contactForm);
  const name = String(formData.get("name")).trim();
  const senderEmail = String(formData.get("email")).trim();
  const messageSubject = String(formData.get("subject")).trim();
  const message = String(formData.get("message")).trim();
  if (name.length < 2 || !senderEmail || message.length < 10) {
    formFeedback.textContent = "Please enter your name and a message of at least 10 characters.";
    formFeedback.classList.add("is-error");
    return;
  }

  contactForm.querySelector("[name='time']").value = new Date().toLocaleString();
  contactFormIsSending = true;
  contactSubmit.disabled = true;
  contactForm.setAttribute("aria-busy", "true");
  contactSubmitLabel.textContent = "Sending... ";
  formFeedback.textContent = "Sending your message...";

  try {
    if (!window.emailjs) {
      throw new Error("EmailJS SDK did not load");
    }
    if (!emailJsInitialized) {
      window.emailjs.init({ publicKey: emailJsPublicKey });
      emailJsInitialized = true;
    }
    await window.emailjs.sendForm(emailJsServiceId, emailJsTemplateId, contactForm);
    contactForm.reset();
    formFeedback.textContent = "Thanks for reaching out. Your message has been sent.";
  } catch (error) {
    console.error("EmailJS contact form submission failed:", error);
    formFeedback.textContent = "Your message could not be sent. Please try again or email blessingejindu96@gmail.com directly.";
    formFeedback.classList.add("is-error");
  } finally {
    contactFormIsSending = false;
    contactSubmit.disabled = false;
    contactForm.removeAttribute("aria-busy");
    contactSubmitLabel.textContent = originalSubmitLabel;
  }
});
