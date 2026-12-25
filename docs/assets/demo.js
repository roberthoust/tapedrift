// The tape demo: a looped beat whose speed and pitch follow the slider, like tape.
// Nothing is downloaded or played until the visitor presses play.
// On the "slow down a song online" page the visitor can also open a file of their own. It is
// played straight from their device and never uploaded.
(function () {
  const deck = document.getElementById('deck');
  if (!deck) return;
  const slider = document.getElementById('rate'), playButton = document.getElementById('play');
  const playLabel = document.getElementById('playLabel'), hint = document.getElementById('hint');
  const tapeRate = document.getElementById('tapeRate'), tapeName = document.getElementById('tapeName');
  const cassette = deck.querySelector('.cassette'), reels = deck.querySelectorAll('.reel');
  const wave = document.querySelector('.wave'), video = document.querySelector('.film video');
  const stillness = matchMedia('(prefers-reduced-motion: reduce)');
  const MIN = 0.7, MAX = 1.2;
  // Seconds: bars 2 to 9 of the 10-bar demo beat (140 BPM).
  const LOOP_START = 1.7142857142857142, LOOP_END = 15.428571428571429;

  let rate = 1, context, gain, buffer, loading, source, playing = false, position = 0, lastFrame = 0;

  // The visitor's own song, once they open one.
  let own = null;
  const file = document.getElementById('file'), seek = document.getElementById('seek');

  function setRate(value) {
    rate = Math.min(MAX, Math.max(MIN, Math.round(value * 100) / 100));
    const normal = Math.abs(rate - 1) < 0.001;
    const name = normal ? 'Normal speed' : rate < 1 ? 'Slowed' : 'Sped up';
    slider.value = rate;
    slider.style.setProperty('--fill', (rate - MIN) / (MAX - MIN) * 100 + '%');
    slider.setAttribute('aria-valuetext', rate.toFixed(2) + ' times, ' + name.toLowerCase());
    tapeRate.textContent = rate.toFixed(2) + '×';
    tapeName.textContent = name;
    deck.classList.toggle('bent', !normal);
    // A short glide, so steps sound like a motor changing speed and not like a click.
    if (own) own.playbackRate = own.defaultPlaybackRate = rate;
    if (source) source.playbackRate.setTargetAtTime(rate, context.currentTime, 0.04);
  }

  function say(text) {
    hint.textContent = text || 'Drag the tape to change the speed.';
  }

  async function loadBeat() {
    const response = await fetch(deck.dataset.audio);
    if (!response.ok) throw new Error('Beat not found');
    const bytes = await response.arrayBuffer();
    return new Promise((done, fail) => context.decodeAudioData(bytes, done, fail));
  }

  function frame(now) {
    if (!playing) return;
    const seconds = Math.min(0.1, (now - lastFrame) / 1000);
    lastFrame = now;
    if (!stillness.matches) {
      position += seconds * rate;
      reels.forEach(reel => reel.setAttribute('transform', 'rotate(' + (-position * 70 % 360).toFixed(1) + ')'));
      if (wave) wave.style.transform = 'translateX(' + -(position * 45 % 800).toFixed(1) + 'px)';
    }
    requestAnimationFrame(frame);
  }

  function show(on) {
    playing = on;
    deck.classList.toggle('playing', on);
    playLabel.textContent = on ? 'Pause' : own ? 'Play' : 'Play the beat';
    if (on) { lastFrame = performance.now(); requestAnimationFrame(frame); }
  }

  let wanted = false;
  async function play() {
    wanted = true;
    if (own) return own.play().catch(() => {});
    // Lets sound through when the iPhone's ring switch is on silent (Safari 16.4 and later).
    if (navigator.audioSession) navigator.audioSession.type = 'playback';
    try {
      if (!context) {
        context = new (window.AudioContext || window.webkitAudioContext)();
        gain = context.createGain();
        gain.connect(context.destination);
      }
      const awake = context.resume();
      if (!buffer) {
        say('Loading the beat…');
        loading = loading || loadBeat();
        buffer = await loading;
      }
      await awake;
      if (!wanted || source) return;
      if (video && !video.paused) video.pause();
      source = context.createBufferSource();
      source.buffer = buffer;
      source.loop = true;
      // The file starts with a spare bar, so the loop never touches the silence some
      // audio formats add at the ends of a file.
      source.loopStart = LOOP_START;
      source.loopEnd = LOOP_END;
      source.playbackRate.value = rate;
      source.connect(gain);
      source.start(0, LOOP_START);
      show(true);
      say();
    } catch (error) {
      loading = null;
      wanted = false;
      say('The beat didn’t load. Check your connection and tap again.');
    }
  }

  function pause() {
    wanted = false;
    if (own) return own.pause();
    if (source) { source.stop(); source.disconnect(); source = null; }
    if (playing) { show(false); }
  }

  playButton.addEventListener('click', () => (playing ? pause() : play()));
  slider.addEventListener('input', () => setRate(+slider.value));
  slider.addEventListener('keydown', event => {
    const step = { ArrowLeft: -0.05, ArrowDown: -0.05, ArrowRight: 0.05, ArrowUp: 0.05 }[event.key];
    if (step) { event.preventDefault(); setRate(rate + step); }
  });
  deck.querySelectorAll('.step').forEach(button =>
    button.addEventListener('click', () => setRate(rate + Number(button.dataset.step))));

  // Dragging anywhere on the cassette works too.
  let grab = null;
  cassette.addEventListener('pointerdown', event => {
    if (event.button) return;
    grab = { x: event.clientX, rate };
    cassette.setPointerCapture(event.pointerId);
  });
  cassette.addEventListener('pointermove', event => {
    if (grab) setRate(grab.rate + (event.clientX - grab.x) / cassette.clientWidth * (MAX - MIN));
  });
  ['pointerup', 'pointercancel'].forEach(name => cassette.addEventListener(name, () => { grab = null; }));

  document.addEventListener('visibilitychange', () => { if (document.hidden && !own) pause(); });
  if (file) {
    const clock = document.getElementById('clock'), label = document.getElementById('fileLabel');
    const time = s => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
    file.addEventListener('change', () => {
      const song = file.files[0];
      if (!song) return;
      pause();
      if (!own) {
        own = new Audio();
        // Off = pitch follows speed, like tape.
        own.preservesPitch = own.webkitPreservesPitch = false;
        own.addEventListener('play', () => show(true));
        own.addEventListener('pause', () => show(false));
        own.addEventListener('timeupdate', () => {
          seek.value = own.duration ? own.currentTime / own.duration : 0;
          seek.style.setProperty('--fill', seek.value * 100 + '%');
          clock.textContent = time(own.currentTime);
        });
        own.addEventListener('error', () => {
          show(false);
          say('This file won’t play. Copy-protected songs and some formats don’t work.');
        });
        seek.addEventListener('input', () => { if (own.duration) own.currentTime = seek.value * own.duration; });
      }
      if (own.src) URL.revokeObjectURL(own.src);
      own.src = URL.createObjectURL(song);
      setRate(rate);
      document.getElementById('seekRow').hidden = false;
      label.textContent = 'Open another song';
      deck.classList.add('has-song');
      say(song.name);
      play();
    });
  }
  if (video) {
    // The whole video is one button: tap to play, tap to pause. The browser's own
    // controls are only there without JavaScript.
    const watch = document.getElementById('watch');
    const update = () => {
      watch.classList.toggle('on', !video.paused);
      watch.setAttribute('aria-label', video.paused ? 'Play video' : 'Pause video');
    };
    video.controls = false;
    watch.hidden = false;
    watch.addEventListener('click', () => {
      if (video.paused) video.play().catch(update); else video.pause();
    });
    video.addEventListener('play', () => { pause(); update(); });
    video.addEventListener('pause', update);
    video.addEventListener('ended', () => { video.load(); update(); }); // Back to the cover image.
    update();
  }
  setRate(1);
})();
