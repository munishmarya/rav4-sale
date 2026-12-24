(function () {
  var PHOTOS = [
    { src: 'photos/01-front.jpg',      cap: 'Front view' },
    { src: 'photos/02-front-right.jpg', cap: 'Front · right side' },
    { src: 'photos/03-front-left.jpg',  cap: 'Front · left side' },
    { src: 'photos/04-boot.jpg',        cap: 'Boot / cargo space' },
    { src: 'photos/05-interior.jpg',    cap: 'Dashboard & interior' },
    { src: 'photos/06-rear-seats.jpg',  cap: 'Rear seats' },
    { src: 'photos/07-odometer.jpg',    cap: 'Odometer — 77,872 km' }
  ];

  var PUBLIC_URL = 'https://ledgermmarya.duckdns.org/concept-rav4/';
  var galleryUrl = (location.protocol === 'file:') ? PUBLIC_URL : (location.origin + location.pathname);

  var WA_NUMBER = '971508832046';
  var WA_TEXT = 'Hi, I saw your 2018 Toyota RAV4 EX 2.5L (AED 52,000) listing — is it still available?';
  var waHref = 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(WA_TEXT);
  ['waHero', 'waMain', 'waBar'].forEach(function (id) {
    var el = document.getElementById(id);
    if (el) el.href = waHref;
  });

  // Ad text builder
  var AD_TITLE = '2018 Toyota RAV4 EX 2.5L — GCC Specs — 78,000 km — Full Service History';
  var AD_BODY = [
    'For sale: 2018 Toyota RAV4 EX 2.5L — AED 52,000',
    '',
    '• 78,000 km',
    '• 2.5L petrol, automatic',
    '• GCC specs',
    '• Grey exterior, beige interior',
    '• Full service history',
    '• No accidents',
    '• Alloy wheels, parking sensors',
    '• Spacious boot',
    '',
    'Private sale in Expo City, Dubai. Viewing by appointment — serious buyers only.',
    '',
    'All photos: ' + galleryUrl,
    'WhatsApp: +971 50 883 2046'
  ].join('\n');
  var adBox = document.getElementById('adText');
  adBox.value = AD_BODY;
  adBox.style.height = 'auto';
  adBox.style.height = (adBox.scrollHeight + 2) + 'px';

  // Toast
  var toastEl = document.getElementById('toast');
  var toastTimer;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('show'); }, 1800);
  }

  function copyText(text, okMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { toast(okMsg); }, function () { fallbackCopy(text, okMsg); });
    } else {
      fallbackCopy(text, okMsg);
    }
  }
  function fallbackCopy(text, okMsg) {
    var ta = document.createElement('textarea');
    ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); toast(okMsg); } catch (e) { toast('Could not copy — select and copy manually'); }
    document.body.removeChild(ta);
  }

  document.getElementById('copyAd').addEventListener('click', function () { copyText(AD_BODY, 'Ad text copied ✓'); });
  document.getElementById('copyTitle').addEventListener('click', function () { copyText(AD_TITLE, 'Title copied ✓'); });
  document.getElementById('copyLink').addEventListener('click', function () { copyText(galleryUrl, 'Gallery link copied ✓'); });

  document.getElementById('shareBtn').addEventListener('click', function () {
    var data = { title: '2018 Toyota RAV4 EX 2.5L — AED 52,000', text: AD_TITLE, url: galleryUrl };
    if (navigator.share) { navigator.share(data).catch(function () {}); }
    else { copyText(galleryUrl, 'Link copied ✓'); }
  });

  // Lightbox
  var lb = document.getElementById('lightbox');
  var lbImg = document.getElementById('lbImg');
  var lbCap = document.getElementById('lbCap');
  var lbCount = document.getElementById('lbCount');
  var cur = 0, lastFocus = null;

  function openLb(i) {
    cur = (i + PHOTOS.length) % PHOTOS.length;
    lbImg.src = PHOTOS[cur].src;
    lbImg.alt = PHOTOS[cur].cap;
    lbCap.textContent = PHOTOS[cur].cap;
    lbCount.textContent = (cur + 1) + ' / ' + PHOTOS.length;
    if (lb.hidden) { lastFocus = document.activeElement; }
    lb.hidden = false;
    document.body.style.overflow = 'hidden';
    document.getElementById('lbClose').focus();
  }
  function closeLb() {
    lb.hidden = true;
    document.body.style.overflow = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  function step(d) { openLb(cur + d); }

  Array.prototype.forEach.call(document.querySelectorAll('[data-index]'), function (el) {
    el.addEventListener('click', function () { openLb(parseInt(el.getAttribute('data-index'), 10)); });
  });
  document.getElementById('lbClose').addEventListener('click', closeLb);
  document.getElementById('lbPrev').addEventListener('click', function () { step(-1); });
  document.getElementById('lbNext').addEventListener('click', function () { step(1); });
  lb.addEventListener('click', function (e) { if (e.target === lb) closeLb(); });
  document.addEventListener('keydown', function (e) {
    if (lb.hidden) return;
    if (e.key === 'Escape') closeLb();
    else if (e.key === 'ArrowLeft') step(-1);
    else if (e.key === 'ArrowRight') step(1);
  });
  // swipe
  var tx = null;
  lb.addEventListener('touchstart', function (e) { tx = e.changedTouches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', function (e) {
    if (tx === null) return;
    var dx = e.changedTouches[0].clientX - tx;
    if (Math.abs(dx) > 45) step(dx < 0 ? 1 : -1);
    tx = null;
  }, { passive: true });
})();
