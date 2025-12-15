// JavaScript: synchronize a fixed bottom scrollbar with the image row

const imageRow = document.getElementById('image-row');
const proxy = document.getElementById('scrollbar-proxy');
const proxyInner = document.getElementById('scrollbar-inner');

if (imageRow && proxy && proxyInner) {
  // set proxy inner width to match the scrollable content width
  function updateProxyWidth() {
    proxyInner.style.width = imageRow.scrollWidth + 'px';
  }

  // sync flags to avoid feedback loops
  let syncingFromImage = false;
  let syncingFromProxy = false;

  imageRow.addEventListener('scroll', () => {
    if (syncingFromProxy) return;
    syncingFromImage = true;
    proxy.scrollLeft = imageRow.scrollLeft;
    syncingFromImage = false;
  }, { passive: true });

  proxy.addEventListener('scroll', () => {
    if (syncingFromImage) return;
    syncingFromProxy = true;
    imageRow.scrollLeft = proxy.scrollLeft;
    syncingFromProxy = false;
  }, { passive: true });

  // when images load or window resizes, update the proxy width
  function onResizeOrLoad() {
    updateProxyWidth();
    proxy.scrollLeft = imageRow.scrollLeft;
  }

  window.addEventListener('resize', onResizeOrLoad);
  window.addEventListener('load', onResizeOrLoad);

  // also update when each image finishes loading
  const imgs = imageRow.querySelectorAll('img');
  imgs.forEach(img => img.addEventListener('load', updateProxyWidth));

  // allow mouse wheel (vertical) to scroll horizontally on imageRow
  imageRow.addEventListener('wheel', (e) => {
    // if horizontal wheel already present, don't interfere
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
    e.preventDefault();
    imageRow.scrollLeft += e.deltaY;
  }, { passive: false });

  // --- global wheel handler: convert vertical wheel anywhere on the page
  // into horizontal scrolling of the imageRow when appropriate.
  // This allows users to scroll images with the mouse wheel even when
  // the pointer is not hovering the image row or the bottom proxy.
  document.addEventListener('wheel', (e) => {
    // ignore if event is primarily horizontal
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;

    // if the event target is inside the image row or proxy, let their
    // specific handlers handle it (avoid double-handling)
    if (e.target.closest && (e.target.closest('.image-row') || e.target.closest('.scrollbar-proxy'))) {
      return;
    }

    // only convert if the imageRow actually has horizontal overflow
    if (imageRow.scrollWidth <= imageRow.clientWidth) return;

    // prevent page vertical scrolling and map vertical delta to horizontal
    e.preventDefault();
    imageRow.scrollLeft += e.deltaY;
  }, { passive: false });

  // initial setup
  updateProxyWidth();
}

// --- Second row: synchronize scrollbar proxy and handle wheel events ---
const imageRowSecond = document.getElementById('image-row-second');
const proxySecond = document.getElementById('scrollbar-proxy-second');
const proxyInnerSecond = document.getElementById('scrollbar-inner-second');

if (imageRowSecond && proxySecond && proxyInnerSecond) {
  function updateProxyWidthSecond() {
    proxyInnerSecond.style.width = imageRowSecond.scrollWidth + 'px';
  }

  let syncingFromImageSecond = false;
  let syncingFromProxySecond = false;

  imageRowSecond.addEventListener('scroll', () => {
    if (syncingFromProxySecond) return;
    syncingFromImageSecond = true;
    proxySecond.scrollLeft = imageRowSecond.scrollLeft;
    syncingFromImageSecond = false;
  }, { passive: true });

  proxySecond.addEventListener('scroll', () => {
    if (syncingFromImageSecond) return;
    syncingFromProxySecond = true;
    imageRowSecond.scrollLeft = proxySecond.scrollLeft;
    syncingFromProxySecond = false;
  }, { passive: true });

  function onResizeOrLoadSecond() {
    updateProxyWidthSecond();
    proxySecond.scrollLeft = imageRowSecond.scrollLeft;
  }

  window.addEventListener('resize', onResizeOrLoadSecond);
  window.addEventListener('load', onResizeOrLoadSecond);

  const imgsSecond = imageRowSecond.querySelectorAll('img');
  imgsSecond.forEach(img => img.addEventListener('load', updateProxyWidthSecond));

  imageRowSecond.addEventListener('wheel', (e) => {
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
    e.preventDefault();
    imageRowSecond.scrollLeft += e.deltaY;
  }, { passive: false });

  updateProxyWidthSecond();

  // Add click handler for img21 in the second row
  const img21 = imageRowSecond.querySelector('img[alt="img21"]');
  if (img21) {
    img21.style.cursor = 'pointer';
    img21.addEventListener('click', () => {
      openLightbox('img/img21-1.png');
    });
  }

  const img22 = imageRowSecond.querySelector('img[alt="img22"]');
  if (img22) {
    img22.style.cursor = 'pointer';
    img22.addEventListener('click', () => {
      openLightbox('img/img22-1.png');
    });
  }

  const img23 = imageRowSecond.querySelector('img[alt="img23"]');
  if (img23) {
    img23.style.cursor = 'pointer';
    img23.addEventListener('click', () => {
      openLightbox('img/img23-1.png');
    });
  }

  const img24 = imageRowSecond.querySelector('img[alt="img24"]');
  if (img24) {
    img24.style.cursor = 'pointer';
    img24.addEventListener('click', () => {
      openLightbox('img/img23-1.png');
    });
  }

  const img25 = imageRowSecond.querySelector('img[alt="img25"]');
  if (img25) {
    img25.style.cursor = 'pointer';
    img25.addEventListener('click', () => {
      openLightbox('img/img25-1.png');
    });
  }

  const img26 = imageRowSecond.querySelector('img[alt="img26"]');
  if (img26) {
    img26.style.cursor = 'pointer';
    img26.addEventListener('click', () => {
      openLightbox('img/img26-1.png');
    });
  }
}

// --- Lightbox behavior for img1 -> show img1-1 overlay at 80% with back button
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxClose = document.getElementById('lightbox-close');
const lightboxBackdrop = document.getElementById('lightbox-backdrop');

function openLightbox(src) {
  if (!lightbox) return;
  lightboxImg.src = src;
  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  if (!lightbox) return;
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
  lightboxImg.src = '';
  document.body.style.overflow = '';
}

if (imageRow) {
  const img2 = imageRow.querySelector('img[alt="img2"]');
  if (img2) {
    img2.style.cursor = 'pointer';
    img2.addEventListener('click', () => {
      openLightbox('img/img2-1.png');
    });
  }

  const img3 = imageRow.querySelector('img[alt="img3"]');
  if (img3) {
    img3.style.cursor = 'pointer';
    img3.addEventListener('click', () => {
      openLightbox('img/img3-1.png');
    });
  }

  const img4 = imageRow.querySelector('img[alt="img4"]');
  if (img4) {
    img4.style.cursor = 'pointer';
    img4.addEventListener('click', () => {
      openLightbox('img/img4-1.png');
    });
  }

  const img5 = imageRow.querySelector('img[alt="img5"]');
  if (img5) {
    img5.style.cursor = 'pointer';
    img5.addEventListener('click', () => {
      openLightbox('img/img5-1.png');
    });
  }

  const img6 = imageRow.querySelector('img[alt="img6"]');
  if (img6) {
    img6.style.cursor = 'pointer';
    img6.addEventListener('click', () => {
      openLightbox('img/img6-1.png');
    });
  }

  const img7 = imageRow.querySelector('img[alt="img7"]');
  if (img7) {
    img7.style.cursor = 'pointer';
    img7.addEventListener('click', () => {
      openLightbox('img/img7-1.png');
    });
  }

  const img8 = imageRow.querySelector('img[alt="img8"]');
  if (img8) {
    img8.style.cursor = 'pointer';
    img8.addEventListener('click', () => {
      openLightbox('img/img8-1.png');
    });
  }

  const img9 = imageRow.querySelector('img[alt="img9"]');
  if (img9) {
    img9.style.cursor = 'pointer';
    img9.addEventListener('click', () => {
      openLightbox('img/img9-1.png');
    });
  }

  const img10 = imageRow.querySelector('img[alt="img10"]');
  if (img10) {
    img10.style.cursor = 'pointer';
    img10.addEventListener('click', () => {
      openLightbox('img/img10-1.png');
    });
  }

  const img11 = imageRow.querySelector('img[alt="img11"]');
  if (img11) {
    img11.style.cursor = 'pointer';
    img11.addEventListener('click', () => {
      openLightbox('img/img11-1.png');
    });
  }

  const img12 = imageRow.querySelector('img[alt="img12"]');
  if (img12) {
    img12.style.cursor = 'pointer';
    img12.addEventListener('click', () => {
      openLightbox('img/img12-1.png');
    });
  }

  const img13 = imageRow.querySelector('img[alt="img13"]');
  if (img13) {
    img13.style.cursor = 'pointer';
    img13.addEventListener('click', () => {
      openLightbox('img/img13-1.png');
    });
  }

  const img14 = imageRow.querySelector('img[alt="img14"]');
  if (img14) {
    img14.style.cursor = 'pointer';
    img14.addEventListener('click', () => {
      openLightbox('img/img14-1.png');
    });
  }

  const img15 = imageRow.querySelector('img[alt="img15"]');
  if (img15) {
    img15.style.cursor = 'pointer';
    img15.addEventListener('click', () => {
      openLightbox('img/img15-1.png');
    });
  }

  const img16 = imageRow.querySelector('img[alt="img16"]');
  if (img16) {
    img16.style.cursor = 'pointer';
    img16.addEventListener('click', () => {
      openLightbox('img/img16-1.png');
    });
  }

  const img17 = imageRow.querySelector('img[alt="img17"]');
  if (img17) {
    img17.style.cursor = 'pointer';
    img17.addEventListener('click', () => {
      openLightbox('img/img17-1.png');
    });
  }

  const img18 = imageRow.querySelector('img[alt="img18"]');
  if (img18) {
    img18.style.cursor = 'pointer';
    img18.addEventListener('click', () => {
      openLightbox('img/img18-1.png');
    });
  }

  const img19 = imageRow.querySelector('img[alt="img19"]');
  if (img19) {
    img19.style.cursor = 'pointer';
    img19.addEventListener('click', () => {
      openLightbox('img/img19-1.png');
    });
  }

  const img20 = imageRow.querySelector('img[alt="img20"]');
  if (img20) {
    img20.style.cursor = 'pointer';
    img20.addEventListener('click', () => {
      openLightbox('img/img20-1.png');
    });
  }

  const img21 = imageRowSecond.querySelector('img[alt="img21"]');
  if (img21) {
    img21.style.cursor = 'pointer';
    img21.addEventListener('click', () => {
      openLightbox('img/img21-1.png');
    });
  }
}

if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
if (lightboxBackdrop) lightboxBackdrop.addEventListener('click', closeLightbox);
// also close on Escape
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeLightbox(); });