/* ============================================================
   BEYOND THE TRENDS — page builder
   This file loads content/site.json and fills the page.
   That JSON file is what the admin dashboard (/admin) edits.
   You should not need to edit this file.
   ============================================================ */

fetch("content/site.json?_=" + Date.now())
  .then((res) => res.json())
  .then((C) => renderSite(C))
  .catch((err) => console.error("Could not load site content:", err));

// Pulls the video ID out of any common YouTube URL shape
// (youtu.be/ID, watch?v=ID, /embed/ID, /shorts/ID).
function getYouTubeId(url) {
  if (!url) return null;
  const match = /(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([\w-]{11})/.exec(url);
  return match ? match[1] : null;
}

function renderSite(C) {
  const $ = (id) => document.getElementById(id);

  // Hides a whole section (and its nav link) when its dashboard toggle is off.
  function setSectionVisible(sectionId, navId, visible) {
    const section = $(sectionId);
    const nav = $(navId);
    if (visible === false) {
      if (section) section.style.display = "none";
      if (nav) nav.style.display = "none";
    }
  }

  /* ---------- Contact links ---------- */
  const waUrl =
    "https://wa.me/" +
    C.contact.whatsappNumber +
    "?text=" +
    encodeURIComponent(C.contact.whatsappMessage);
  const igUrl = "https://instagram.com/" + C.contact.instagramHandle;

  document.querySelectorAll(".wa-link").forEach((el) => {
    el.href = waUrl;
    el.target = "_blank";
    el.rel = "noopener";
  });
  $("cta-ig").href = igUrl;
  $("footer-ig").href = igUrl;

  /* ---------- Hero ---------- */
  $("hero-eyebrow").textContent = C.hero.eyebrow;
  $("hero-line1").textContent = C.hero.line1;
  $("hero-line2").textContent = C.hero.line2;
  $("hero-line3").textContent = C.hero.line3;
  $("hero-subline").textContent = C.hero.subline;
  $("hero-btn").textContent = C.hero.buttonText;
  $("hero-img").src = C.hero.image;

  /* ---------- About ---------- */
  $("about-eyebrow").textContent = C.about.eyebrow;
  $("about-title").textContent = C.about.title;
  $("about-title-accent").textContent = C.about.titleAccent;
  $("about-img").src = C.about.image;

  const paras = $("about-paragraphs");
  C.about.paragraphs.forEach((text) => {
    const p = document.createElement("p");
    p.textContent = text;
    paras.appendChild(p);
  });

  const checklist = $("about-checklist");
  C.about.checklist.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    checklist.appendChild(li);
  });

  /* ---------- Services ---------- */
  $("services-title").textContent = C.servicesTitle;
  $("services-title-accent").textContent = C.servicesTitleAccent;
  $("services-note").textContent = C.servicesNote;

  const carousel = $("services-carousel");
  C.services.forEach((s) => {
    const card = document.createElement("article");
    card.className = "service-card" + (s.comingSoon ? " soon" : "");

    const tag = document.createElement("span");
    tag.className = "service-tag";
    tag.textContent = s.tag;

    const name = document.createElement("h3");
    name.className = "service-name";
    name.textContent = s.name;

    const desc = document.createElement("p");
    desc.className = "service-desc";
    desc.textContent = s.description;

    card.append(tag, name, desc);

    if (!s.comingSoon) {
      const link = document.createElement("a");
      link.className = "service-link wa-link";
      link.href = waUrl;
      link.target = "_blank";
      link.rel = "noopener";
      link.textContent = "Book this session →";
      card.appendChild(link);
    }
    carousel.appendChild(card);
  });

  $("services-prev").addEventListener("click", () =>
    carousel.scrollBy({ left: -360, behavior: "smooth" })
  );
  $("services-next").addEventListener("click", () =>
    carousel.scrollBy({ left: 360, behavior: "smooth" })
  );

  /* ---------- Gallery ---------- */
  setSectionVisible("gallery", "nav-gallery", C.showGallery);
  $("gallery-title").textContent = C.galleryTitle;
  $("gallery-title-accent").textContent = C.galleryTitleAccent;

  const galleryGrid = $("gallery-grid");
  C.gallery.forEach((src, i) => {
    const img = document.createElement("img");
    img.src = src;
    img.alt = "Styling look " + (i + 1) + " by Beyond The Trends";
    img.loading = "lazy";
    galleryGrid.appendChild(img);
  });

  /* ---------- Videos ---------- */
  setSectionVisible("videos", "nav-videos", C.showVideos);
  $("videos-title").textContent = C.videosTitle;
  $("videos-title-accent").textContent = C.videosTitleAccent;

  const videosGrid = $("videos-grid");
  let needsInstagramEmbedScript = false;

  (C.videos || []).forEach((url) => {
    const wrapper = document.createElement("div");
    wrapper.className = "video-embed";

    const youtubeId = getYouTubeId(url);
    const instagramMatch = /instagram\.com\/(reel|p|tv)\/([^/?]+)/.exec(url || "");

    if (youtubeId) {
      const iframe = document.createElement("iframe");
      iframe.src = "https://www.youtube-nocookie.com/embed/" + youtubeId;
      iframe.title = "Beyond The Trends styling video";
      iframe.loading = "lazy";
      iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
      iframe.allowFullscreen = true;
      wrapper.appendChild(iframe);
    } else if (instagramMatch) {
      const blockquote = document.createElement("blockquote");
      blockquote.className = "instagram-media";
      blockquote.setAttribute("data-instgrm-permalink", url);
      blockquote.setAttribute("data-instgrm-version", "14");
      wrapper.appendChild(blockquote);
      needsInstagramEmbedScript = true;
    } else if (url) {
      const link = document.createElement("a");
      link.href = url;
      link.target = "_blank";
      link.rel = "noopener";
      link.className = "video-fallback-link";
      link.textContent = "Watch video ↗";
      wrapper.appendChild(link);
    }

    if (wrapper.childNodes.length) videosGrid.appendChild(wrapper);
  });

  if (needsInstagramEmbedScript) {
    const script = document.createElement("script");
    script.async = true;
    script.src = "https://www.instagram.com/embed.js";
    document.body.appendChild(script);
  }

  /* ---------- Testimonials ---------- */
  setSectionVisible("testimonials", "nav-testimonials", C.showTestimonials);
  $("testimonials-title").textContent = C.testimonialsTitle;
  $("testimonials-title-accent").textContent = C.testimonialsTitleAccent;

  const tGrid = $("testimonials-grid");
  C.testimonials.forEach((t) => {
    const card = document.createElement("article");
    card.className = "testimonial-card";

    const stars = document.createElement("div");
    stars.className = "stars";
    stars.textContent = "★".repeat(Math.max(1, Math.min(5, t.stars)));

    const quote = document.createElement("p");
    quote.className = "testimonial-quote";
    quote.textContent = "“" + t.quote + "”";

    const name = document.createElement("p");
    name.className = "testimonial-name";
    name.textContent = t.name;

    const detail = document.createElement("p");
    detail.className = "testimonial-detail";
    detail.textContent = t.detail;

    card.append(stars, quote, name, detail);
    tGrid.appendChild(card);
  });

  /* ---------- CTA ---------- */
  $("cta-eyebrow").textContent = C.cta.eyebrow;
  $("cta-title").textContent = C.cta.title;
  $("cta-title-accent").textContent = C.cta.titleAccent;
  $("cta-text").textContent = C.cta.text;
  $("cta-btn").textContent = C.cta.buttonText;

  /* ---------- Footer ---------- */
  $("footer-line").textContent = C.footer.line;

  /* ---------- Mobile menu ---------- */
  const burger = $("burger");
  const nav = $("nav");
  burger.addEventListener("click", () => {
    burger.classList.toggle("open");
    nav.classList.toggle("open");
  });
  nav.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => {
      burger.classList.remove("open");
      nav.classList.remove("open");
    })
  );
}
