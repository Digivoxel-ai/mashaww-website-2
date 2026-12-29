(function () {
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

  var btn = document.getElementById('mlSoundBtn') || document.getElementById('glSoundBtn') || document.getElementById('abSoundBtn');
  var label = document.getElementById('mlSoundLabel') || document.getElementById('glSoundLabel') || document.getElementById('abSoundLabel');
  if (!btn || !label) return;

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

  function updateUI() {
    btn.classList.toggle('is-on', soundOn);
    btn.setAttribute('aria-pressed', String(soundOn));
    label.textContent = soundOn ? 'SOUND ON' : 'SOUND OFF';
    window.__mlSoundOn = soundOn;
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

  btn.addEventListener('click', function () {
    soundOn = !soundOn;
    updateUI();
    if (soundOn) {
      bgAudio.play().catch(function () {});
    } else {
      bgAudio.pause();
    }
    saveState();
  });

  updateUI();
  if (soundOn) {
    bgAudio.play().catch(function () {
      var resumeOnce = function () {
        if (soundOn && bgAudio.paused) {
          bgAudio.play().catch(function () {});
        }
      };
      document.addEventListener('pointerdown', resumeOnce, { once: true });
    });
  }
})();
