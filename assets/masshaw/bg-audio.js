(function () {
  if (window.__mlAudioRouterInit) return;
  window.__mlAudioRouterInit = true;

  var KEY = 'mlBgAudioState';
  var playlist = [
    '/assets/misc/o4g3FXYuiUJIG0e5Lhik1jhMbVs.mp3',
    '/assets/misc/UtVnZ4bejiXG1fEDquBCWVKmDc.mp3',
    '/assets/misc/gZONRtDc7kkaczniZcXetSCw4U.mp3'
  ];
  var maxTrackSec = 60;
  var baseVol = 0.45;

  // On Highlights page, stop any playing background music
  if (location.pathname.indexOf('highlights') !== -1) {
    try { sessionStorage.setItem(KEY, JSON.stringify({ on: false, idx: 0, t: 0 })); } catch (e) {}
    return;
  }

  var state = { on: false, idx: 0, t: 0 };
  try {
    var saved = JSON.parse(sessionStorage.getItem(KEY) || 'null');
    if (saved && typeof saved.idx === 'number') state = saved;
  } catch (e) {}

  var soundOn = !!state.on;
  var trackIndex = ((state.idx % playlist.length) + playlist.length) % playlist.length;
  var bgAudio = new Audio(playlist[trackIndex]);
  bgAudio.volume = baseVol;
  window.__mlBgAudio = bgAudio;

  function saveState() {
    try {
      sessionStorage.setItem(KEY, JSON.stringify({
        on: soundOn,
        idx: trackIndex,
        t: bgAudio.currentTime || 0
      }));
    } catch (e) {}
  }

  function bindSoundButton() {
    var btn = document.getElementById('mlSoundBtn') || document.getElementById('glSoundBtn') || document.getElementById('abSoundBtn');
    var label = document.getElementById('mlSoundLabel') || document.getElementById('glSoundLabel') || document.getElementById('abSoundLabel');
    window.__mlSoundOn = soundOn;
    if (!btn || !label) return;

    function syncUI() {
      btn.classList.toggle('is-on', soundOn);
      btn.setAttribute('aria-pressed', String(soundOn));
      label.textContent = soundOn ? 'SOUND ON' : 'SOUND OFF';
      window.__mlSoundOn = soundOn;
    }

    syncUI();
    if (!btn.dataset.mlBound) {
      btn.dataset.mlBound = '1';
      btn.addEventListener('click', function () {
        soundOn = !soundOn;
        syncUI();
        if (soundOn) {
          bgAudio.play().catch(function () {});
        } else {
          bgAudio.pause();
        }
        saveState();
      });
    }
  }

  function playNextTrack() {
    trackIndex = (trackIndex + 1) % playlist.length;
    bgAudio.src = playlist[trackIndex];
    bgAudio.volume = baseVol;
    saveState();
    if (soundOn) {
      bgAudio.play().catch(function () {});
    }
  }

  bgAudio.addEventListener('loadedmetadata', function () {
    if (state.t > 0 && state.t < maxTrackSec && bgAudio.currentTime < 1) {
      try { bgAudio.currentTime = state.t; } catch (e) {}
    }
  }, { once: true });

  bgAudio.addEventListener('timeupdate', function () {
    if (bgAudio.currentTime >= maxTrackSec) {
      playNextTrack();
    } else if (bgAudio.currentTime >= maxTrackSec - 1.5) {
      bgAudio.volume = baseVol * Math.max(0, (maxTrackSec - bgAudio.currentTime) / 1.5);
    }
    saveState();
  });

  bgAudio.addEventListener('ended', playNextTrack);
  window.addEventListener('pagehide', saveState);

  bindSoundButton();
  if (soundOn) {
    bgAudio.play().catch(function () {
      document.addEventListener('pointerdown', function () {
        if (soundOn && bgAudio.paused) bgAudio.play().catch(function () {});
      }, { once: true });
    });
  }

  // Seamless SPA navigation between Home, Gallery, and About so audio never cuts out or flashes
  function isMusicRoute(pathname) {
    var p = pathname.replace(/\/+$/, '') || '/';
    return p === '/' || p === '/index.html' || p === '/gallery' || p === '/gallery.html' || p === '/about' || p === '/about.html';
  }

  var navigating = false;
  function softNavigate(url, push) {
    if (navigating) return;
    navigating = true;
    fetch(url.href, { credentials: 'same-origin' })
      .then(function (r) {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return r.text();
      })
      .then(function (html) {
        var doc = new DOMParser().parseFromString(html, 'text/html');
        document.title = doc.title;

        // Swap <head> styles cleanly
        Array.prototype.slice.call(document.head.querySelectorAll('style')).forEach(function (el) { el.remove(); });
        Array.prototype.slice.call(doc.head.querySelectorAll('style')).forEach(function (el) {
          document.head.appendChild(document.importNode(el, true));
        });
        Array.prototype.slice.call(doc.head.querySelectorAll('link[rel="stylesheet"]')).forEach(function (el) {
          var href = el.getAttribute('href');
          if (href && !document.head.querySelector('link[rel="stylesheet"][href="' + href + '"]')) {
            document.head.appendChild(document.importNode(el, true));
          }
        });

        // Swap <body> while preserving window.__mlBgAudio
        document.body.innerHTML = doc.body.innerHTML;
        bindSoundButton();
        if (window.__mlApplyEventSchedule) window.__mlApplyEventSchedule();

        // Execute inline scripts from the new page (skipping bg-audio.js)
        Array.prototype.slice.call(document.body.querySelectorAll('script')).forEach(function (oldScript) {
          var src = oldScript.getAttribute('src') || '';
          if (src.indexOf('bg-audio.js') !== -1) return;
          var s = document.createElement('script');
          if (src) {
            s.src = src;
          } else {
            s.textContent = oldScript.textContent;
          }
          oldScript.parentNode.replaceChild(s, oldScript);
        });

        if (push) history.pushState({}, '', url.pathname + url.search + url.hash);
        if (url.hash) {
          var target = document.querySelector(url.hash);
          if (target) { target.scrollIntoView(); } else { window.scrollTo(0, 0); }
        } else {
          window.scrollTo(0, 0);
        }
      })
      .catch(function () {
        location.href = url.href;
      })
      .finally(function () {
        navigating = false;
      });
  }

  document.addEventListener('click', function (e) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target.closest ? e.target.closest('a[href]') : null;
    if (!a) return;
    if (a.target === '_blank' || a.hasAttribute('download')) return;
    var url;
    try { url = new URL(a.getAttribute('href'), location.href); } catch (err) { return; }
    if (url.origin !== location.origin) return;

    // Clicking Highlights stops music immediately
    if (url.pathname.indexOf('highlights') !== -1) {
      soundOn = false;
      bgAudio.pause();
      saveState();
      return;
    }

    if (isMusicRoute(url.pathname)) {
      if (url.pathname === location.pathname && url.hash) return;
      e.preventDefault();
      softNavigate(url, true);
    }
  });

  window.addEventListener('popstate', function () {
    var url = new URL(location.href);
    if (isMusicRoute(url.pathname)) {
      softNavigate(url, false);
    } else {
      location.reload();
    }
  });
})();
