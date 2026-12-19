(function () {
  'use strict';

  var themesApi = window.RetroThemes;
  var generateCardHTML = window.generateRetroCardHTML;
  var defaultPrankImgs = Array.isArray(window.DEFAULT_PRANK_IMAGES) ? window.DEFAULT_PRANK_IMAGES : ['', '', ''];

  function makeDefaultPrankLayers() {
    return [
      { dataUrl: defaultPrankImgs[0] || '', caption: 'Certified Emgineer™ — Seriously, DO NOT peel again!' },
      { dataUrl: defaultPrankImgs[1] || '', caption: 'शिट... I told you to stop!! Do NOT peel this one!' },
      { dataUrl: defaultPrankImgs[2] || '', caption: 'Look what you made me do... happy birthday anyway 💀' }
    ];
  }

  function getTodayDateInput() {
    var now = new Date();
    var y = now.getFullYear();
    var m = String(now.getMonth() + 1).padStart(2, '0');
    var d = String(now.getDate()).padStart(2, '0');
    return y + '-' + m + '-' + d;
  }

  var state = {
    occasion: 'birthday',
    tone: 'goofy',
    occasionDate: getTodayDateInput(),
    theme: 'pastel-gingham',
    recipientName: 'Maya',
    senderName: 'Sam',
    pronouns: 'she/her',
    relationshipLabel: 'best friend',
    splashEyebrow: '',
    splashSub: '',
    splashBtn: '',
    splashAudioNote: '',
    headline: '',
    mainLetter: '',
    stickyNote: '',
    secretWish: '',
    timeCapsule: '',
    statusStat: '',
    stepMessages: {},
    reasons: [],
    wishlist: [],
    fortunes: [],
    defaultWidgets: {
      sticky: true,
      status: true,
      calendar: true,
      buddy: true,
      scratch: true,
      remote: true,
      prank: true,
      sketch: false
    },
    prank: {
      enabled: true,
      coverText: '⚠️ TOP SECRET — DO NOT PEEL',
      showInCredits: true,
      layers: makeDefaultPrankLayers()
    },
    photos: [
      { dataUrl: '', caption: 'Rare evidence of {{name}} touching grass' },
      { dataUrl: '', caption: 'Iced coffee funded on 2% battery' },
      { dataUrl: '', caption: 'Unsupervised 3 AM behavior' }
    ],
    featuredPhotoIndex: 0,
    startWithCRT: false,
    audio: {
      dataUrl: '',
      fileName: '',
      startWithRadioFilter: true,
      crackleLevel: 0.45
    }
  };

  var lastSynced = {
    recipientName: state.recipientName,
    senderName: state.senderName,
    relationshipLabel: state.relationshipLabel
  };
  var usingTokenPlaceholder = {
    recipientName: false,
    senderName: false,
    relationshipLabel: false
  };
  var tokenMap = {
    recipientName: '{{name}}',
    senderName: '{{sender}}',
    relationshipLabel: '{{relation}}'
  };

  var latestHtml = '';
  var previewTimer = null;

  var els = {
    occasion: document.getElementById('occasion'),
    tone: document.getElementById('tone'),
    occasionDate: document.getElementById('occasion-date'),
    themeGrid: document.getElementById('theme-grid'),
    recipientName: document.getElementById('recipient-name'),
    senderName: document.getElementById('sender-name'),
    pronouns: document.getElementById('pronouns'),
    relationshipLabel: document.getElementById('relationship-label'),
    headline: document.getElementById('headline'),
    mainLetter: document.getElementById('main-letter'),
    stickyNote: document.getElementById('sticky-note'),
    secretWish: document.getElementById('secret-wish'),
    timeCapsule: document.getElementById('time-capsule'),
    statusStat: document.getElementById('status-stat'),
    step1: document.getElementById('step-1'),
    step2: document.getElementById('step-2'),
    step3: document.getElementById('step-3'),
    step4: document.getElementById('step-4'),
    step5: document.getElementById('step-5'),
    step6: document.getElementById('step-6'),
    step7: document.getElementById('step-7'),
    step8: document.getElementById('step-8'),
    reasonsEditor: document.getElementById('reasons-editor'),
    addReasonBtn: document.getElementById('add-reason-btn'),
    wishlistEditor: document.getElementById('wishlist-editor'),
    addWishlistBtn: document.getElementById('add-wishlist-btn'),
    fortunesEditor: document.getElementById('fortunes-editor'),
    addFortuneBtn: document.getElementById('add-fortune-btn'),
    widgetDefaults: document.getElementById('widget-defaults'),
    prankEnabled: document.getElementById('prank-enabled'),
    prankCover: document.getElementById('prank-cover'),
    prankLayers: document.getElementById('prank-layers'),
    addPrankLayerBtn: document.getElementById('add-prank-layer-btn'),
    resetPrankBtn: document.getElementById('reset-prank-btn'),
    prankCredits: document.getElementById('prank-credits'),
    multiPhotoInput: document.getElementById('multi-photo-input'),
    photoCountBadge: document.getElementById('photo-count-badge'),
    photoSlots: document.getElementById('photo-slots'),
    audioInput: document.getElementById('audio-input'),
    audioStatus: document.getElementById('audio-status'),
    audioClearBtn: document.getElementById('audio-clear-btn'),
    crtStart: document.getElementById('crt-start'),
    radioFilterStart: document.getElementById('radio-filter-start'),
    radioCrackleDefault: document.getElementById('radio-crackle-default'),
    cracklePctLabel: document.getElementById('crackle-pct-label'),
    studioUrlInput: document.getElementById('studio-url'),
    studioUrlHint: document.getElementById('studio-url-hint'),
    smartPresetBtn: document.getElementById('smart-preset-btn'),
    sizeBadge: document.getElementById('size-badge'),
    previewDesktopBtn: document.getElementById('preview-desktop-btn'),
    previewMobileBtn: document.getElementById('preview-mobile-btn'),
    previewStage: document.getElementById('preview-stage'),
    previewModeLabel: document.getElementById('preview-mode-label'),
    previewFrame: document.getElementById('preview-frame'),
    reloadPreviewBtn: document.getElementById('reload-preview-btn'),
    downloadBtn: document.getElementById('download-btn')
  };

  function detectDefaultStudioUrl() {
    if (window.location.protocol === 'http:' || window.location.protocol === 'https:') {
      return window.location.origin + window.location.pathname;
    }
    return 'http://localhost:8000/';
  }

  function getStudioUrl() {
    return (els.studioUrlInput && els.studioUrlInput.value.trim()) || detectDefaultStudioUrl();
  }

  function updateStudioUrlHint() {
    if (!els.studioUrlHint) return;
    var val = getStudioUrl().toLowerCase();
    var isLocal = val.indexOf('localhost') !== -1 || val.indexOf('127.0.0.1') !== -1;
    els.studioUrlHint.hidden = !isLocal;
  }

  function formatBytes(bytes) {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return Math.round(bytes / 1024) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(2) + ' MB';
  }

  function escapeRegExp(s) {
    return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  function swapInString(text, key, oldStr, newStr, fromToken) {
    var val = String(text == null ? '' : text);
    var tok = tokenMap[key];
    if (fromToken) {
      if (!newStr) return val;
      return val.split(tok).join(newStr);
    }
    if (!oldStr) return val;
    var rx = new RegExp('\\b' + escapeRegExp(oldStr) + '\\b', 'g');
    return val.replace(rx, newStr || tok);
  }

  function syncGlobalIdentity(key, nextRaw) {
    var nextVal = nextRaw.trim();
    var oldVal = lastSynced[key];
    var fromToken = usingTokenPlaceholder[key];
    if (!fromToken && nextVal === oldVal) return;

    var replacement = nextVal || '';
    var textKeys = ['headline', 'mainLetter', 'stickyNote', 'secretWish', 'timeCapsule', 'statusStat', 'splashEyebrow', 'splashSub', 'splashBtn', 'splashAudioNote'];
    textKeys.forEach(function (fieldKey) {
      state[fieldKey] = swapInString(state[fieldKey], key, oldVal, replacement, fromToken);
    });
    Object.keys(state.stepMessages).forEach(function (sk) {
      state.stepMessages[sk] = swapInString(state.stepMessages[sk], key, oldVal, replacement, fromToken);
    });
    state.reasons = state.reasons.map(function (r) {
      return swapInString(r, key, oldVal, replacement, fromToken);
    });
    state.wishlist = state.wishlist.map(function (w) {
      return swapInString(w, key, oldVal, replacement, fromToken);
    });
    state.fortunes = state.fortunes.map(function (f) {
      return swapInString(f, key, oldVal, replacement, fromToken);
    });
    state.photos.forEach(function (p) {
      p.caption = swapInString(p.caption, key, oldVal, replacement, fromToken);
    });
    state.prank.coverText = swapInString(state.prank.coverText, key, oldVal, replacement, fromToken);
    state.prank.layers.forEach(function (l) {
      l.caption = swapInString(l.caption, key, oldVal, replacement, fromToken);
    });

    if (!nextVal) {
      usingTokenPlaceholder[key] = true;
      lastSynced[key] = '';
    } else {
      usingTokenPlaceholder[key] = false;
      lastSynced[key] = nextVal;
    }

    syncCopyInputs();
    renderReasons();
    renderWishlist();
    renderFortunes();
    renderPhotoSlots();
    renderPrankLayers();
  }

  function refreshSizeOnly() {
    latestHtml = generateCardHTML(state, { studioUrl: getStudioUrl() });
    var bytes = new Blob([latestHtml]).size;
    els.sizeBadge.textContent = 'Est. size: ' + formatBytes(bytes);
    els.sizeBadge.classList.toggle('is-heavy', bytes > 6 * 1024 * 1024);
  }

  function updatePreviewAndSize(immediate) {
    refreshSizeOnly();
    clearTimeout(previewTimer);
    if (immediate) {
      els.previewFrame.srcdoc = latestHtml;
    } else {
      previewTimer = setTimeout(function () {
        els.previewFrame.srcdoc = latestHtml;
      }, 170);
    }
  }

  function renderThemes() {
    els.themeGrid.innerHTML = '';
    Object.keys(themesApi.THEMES).forEach(function (id) {
      var theme = themesApi.THEMES[id];
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'theme-card' + (state.theme === id ? ' is-selected' : '');
      btn.setAttribute('role', 'radio');
      btn.setAttribute('aria-checked', String(state.theme === id));

      var dots = document.createElement('span');
      dots.className = 'theme-dots';
      theme.swatch.forEach(function (hex) {
        var i = document.createElement('i');
        i.style.background = hex;
        dots.appendChild(i);
      });

      var label = document.createElement('span');
      label.textContent = theme.name;
      btn.appendChild(dots);
      btn.appendChild(label);
      btn.addEventListener('click', function () {
        state.theme = id;
        renderThemes();
        updatePreviewAndSize(true);
      });
      els.themeGrid.appendChild(btn);
    });
  }

  function renderStringList(container, list, placeholderPrefix, onChanged) {
    container.innerHTML = '';
    list.forEach(function (item, idx) {
      var row = document.createElement('div');
      row.className = 'wishlist-row';
      var input = document.createElement('input');
      input.type = 'text';
      input.value = item;
      input.maxLength = 140;
      input.placeholder = placeholderPrefix + ' #' + (idx + 1);
      input.addEventListener('input', function () {
        list[idx] = input.value;
        updatePreviewAndSize(false);
      });

      var delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'mini-action-btn';
      delBtn.textContent = 'Remove';
      delBtn.addEventListener('click', function () {
        list.splice(idx, 1);
        onChanged();
        updatePreviewAndSize(true);
      });

      row.appendChild(input);
      row.appendChild(delBtn);
      container.appendChild(row);
    });
  }

  function renderReasons() {
    renderStringList(els.reasonsEditor, state.reasons, 'Compliment / reason', renderReasons);
  }

  function renderWishlist() {
    renderStringList(els.wishlistEditor, state.wishlist, 'Coupon / wish', renderWishlist);
  }

  function renderFortunes() {
    if (!els.fortunesEditor) return;
    renderStringList(els.fortunesEditor, state.fortunes, 'Scratch fortune', renderFortunes);
  }

  function renderPrankLayers() {
    if (!els.prankLayers) return;
    els.prankLayers.innerHTML = '';
    state.prank.layers.forEach(function (layer, idx) {
      var card = document.createElement('div');
      card.className = 'photo-slot';

      var thumb = document.createElement('div');
      thumb.className = 'prank-thumb';
      if (layer.dataUrl) {
        var img = document.createElement('img');
        img.src = layer.dataUrl;
        img.alt = 'Layer ' + (idx + 1);
        thumb.appendChild(img);
      } else {
        thumb.textContent = 'No img';
      }

      var fields = document.createElement('div');
      fields.className = 'slot-fields';

      var top = document.createElement('div');
      top.className = 'slot-top';

      var title = document.createElement('span');
      title.className = 'slot-label';
      title.textContent = 'Layer #' + (idx + 1);

      var actions = document.createElement('div');
      actions.className = 'slot-actions';

      var pickLabel = document.createElement('label');
      pickLabel.className = 'file-pick-label';
      pickLabel.textContent = layer.dataUrl ? 'Replace' : 'Upload';
      var fileInput = document.createElement('input');
      fileInput.type = 'file';
      fileInput.accept = 'image/*';
      fileInput.addEventListener('change', function () {
        var file = fileInput.files && fileInput.files[0];
        if (!file) return;
        compressImageToJpeg(file, 380, 0.8)
          .then(function (jpegUrl) {
            state.prank.layers[idx].dataUrl = jpegUrl;
            renderPrankLayers();
            updatePreviewAndSize(true);
          })
          .catch(function (err) { alert(err.message || 'Could not process image.'); });
      });
      pickLabel.appendChild(fileInput);
      actions.appendChild(pickLabel);

      var delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'mini-action-btn';
      delBtn.textContent = 'Remove';
      delBtn.addEventListener('click', function () {
        state.prank.layers.splice(idx, 1);
        renderPrankLayers();
        updatePreviewAndSize(true);
      });
      actions.appendChild(delBtn);

      top.appendChild(title);
      top.appendChild(actions);

      var capInput = document.createElement('input');
      capInput.type = 'text';
      capInput.className = 'slot-caption';
      capInput.maxLength = 120;
      capInput.placeholder = 'Layer caption...';
      capInput.value = layer.caption;
      capInput.addEventListener('input', function () {
        state.prank.layers[idx].caption = capInput.value;
        updatePreviewAndSize(false);
      });

      fields.appendChild(top);
      fields.appendChild(capInput);
      card.appendChild(thumb);
      card.appendChild(fields);
      els.prankLayers.appendChild(card);
    });
  }

  function compressImageToJpeg(file, maxDim, quality) {
    return new Promise(function (resolve, reject) {
      var reader = new FileReader();
      reader.onerror = function () { reject(new Error('Could not read image file')); };
      reader.onload = function () {
        var img = new Image();
        img.onerror = function () { reject(new Error('Invalid image format')); };
        img.onload = function () {
          var scale = Math.min(1, maxDim / Math.max(img.width || 1, img.height || 1));
          var w = Math.max(1, Math.round(img.width * scale));
          var h = Math.max(1, Math.round(img.height * scale));
          var canvas = document.createElement('canvas');
          canvas.width = w;
          canvas.height = h;
          var ctx = canvas.getContext('2d');
          ctx.fillStyle = '#FFFFFF';
          ctx.fillRect(0, 0, w, h);
          ctx.drawImage(img, 0, 0, w, h);
          resolve(canvas.toDataURL('image/jpeg', quality));
        };
        img.src = String(reader.result || '');
      };
      reader.readAsDataURL(file);
    });
  }

  function movePhoto(fromIdx, toIdx) {
    if (toIdx < 0 || toIdx >= state.photos.length) return;
    var featuredItem = state.photos[state.featuredPhotoIndex];
    var item = state.photos.splice(fromIdx, 1)[0];
    state.photos.splice(toIdx, 0, item);
    var nextFeat = state.photos.indexOf(featuredItem);
    state.featuredPhotoIndex = nextFeat >= 0 ? nextFeat : 0;
    renderPhotoSlots();
    updatePreviewAndSize(true);
  }

  function renderPhotoSlots() {
    els.photoSlots.innerHTML = '';
    var uploadedCount = state.photos.filter(function (p) { return Boolean(p.dataUrl); }).length;
    els.photoCountBadge.textContent = state.photos.length + ' slides (' + uploadedCount + ' uploaded • JPEG max 900px)';

    if (!state.photos.length) {
      var empty = document.createElement('div');
      empty.className = 'photo-empty-note';
      empty.textContent = 'No photos yet. Click "+ Add More Photos" above to upload as many snapshots as you want!';
      els.photoSlots.appendChild(empty);
      return;
    }

    state.photos.forEach(function (slot, idx) {
      var isFeat = idx === state.featuredPhotoIndex;
      var card = document.createElement('div');
      card.className = 'photo-slot';

      var thumb = document.createElement('div');
      thumb.className = 'slot-thumb';
      if (slot.dataUrl) {
        var img = document.createElement('img');
        img.src = slot.dataUrl;
        img.alt = slot.caption || ('Photo ' + (idx + 1));
        thumb.appendChild(img);
      } else {
        thumb.textContent = 'Empty';
      }

      var fields = document.createElement('div');
      fields.className = 'slot-fields';

      var top = document.createElement('div');
      top.className = 'slot-top';

      var title = document.createElement('span');
      title.className = 'slot-label';
      title.textContent = 'Photo #' + (idx + 1) + (isFeat ? ' (Featured in Letter)' : '');

      var actions = document.createElement('div');
      actions.className = 'slot-actions';

      var featBtn = document.createElement('button');
      featBtn.type = 'button';
      featBtn.className = 'mini-action-btn' + (isFeat ? ' is-featured' : '');
      featBtn.textContent = isFeat ? '★ Featured' : 'Set Featured';
      featBtn.addEventListener('click', function () {
        state.featuredPhotoIndex = idx;
        renderPhotoSlots();
        updatePreviewAndSize(true);
      });
      actions.appendChild(featBtn);

      var upBtn = document.createElement('button');
      upBtn.type = 'button';
      upBtn.className = 'mini-action-btn';
      upBtn.textContent = '↑';
      upBtn.title = 'Move up';
      upBtn.disabled = idx === 0;
      upBtn.addEventListener('click', function () { movePhoto(idx, idx - 1); });
      actions.appendChild(upBtn);

      var downBtn = document.createElement('button');
      downBtn.type = 'button';
      downBtn.className = 'mini-action-btn';
      downBtn.textContent = '↓';
      downBtn.title = 'Move down';
      downBtn.disabled = idx === state.photos.length - 1;
      downBtn.addEventListener('click', function () { movePhoto(idx, idx + 1); });
      actions.appendChild(downBtn);

      var pickLabel = document.createElement('label');
      pickLabel.className = 'file-pick-label';
      pickLabel.textContent = slot.dataUrl ? 'Replace' : 'Upload';
      var fileInput = document.createElement('input');
      fileInput.type = 'file';
      fileInput.accept = 'image/*';
      fileInput.addEventListener('change', function () {
        var file = fileInput.files && fileInput.files[0];
        if (!file) return;
        compressImageToJpeg(file, 900, 0.78)
          .then(function (jpegUrl) {
            state.photos[idx].dataUrl = jpegUrl;
            renderPhotoSlots();
            updatePreviewAndSize(true);
          })
          .catch(function (err) { alert(err.message || 'Could not process image.'); });
      });
      pickLabel.appendChild(fileInput);
      actions.appendChild(pickLabel);

      var delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'mini-action-btn';
      delBtn.textContent = 'Delete';
      delBtn.addEventListener('click', function () {
        state.photos.splice(idx, 1);
        if (state.featuredPhotoIndex >= state.photos.length) {
          state.featuredPhotoIndex = Math.max(0, state.photos.length - 1);
        }
        renderPhotoSlots();
        updatePreviewAndSize(true);
      });
      actions.appendChild(delBtn);

      top.appendChild(title);
      top.appendChild(actions);

      var capInput = document.createElement('input');
      capInput.type = 'text';
      capInput.className = 'slot-caption';
      capInput.maxLength = 100;
      capInput.placeholder = 'Polaroid caption...';
      capInput.value = slot.caption;
      capInput.addEventListener('input', function () {
        state.photos[idx].caption = capInput.value;
        updatePreviewAndSize(false);
      });

      fields.appendChild(top);
      fields.appendChild(capInput);
      card.appendChild(thumb);
      card.appendChild(fields);
      els.photoSlots.appendChild(card);
    });
  }

  function buildSmartPreset(occasion, tone, name, relationship, sender) {
    var who = (name || 'you').trim();
    var rel = (relationship || 'favorite person').trim();
    var from = (sender || 'me').trim();
    var preset = themesApi.getPreset(occasion, tone);
    function fill(str) {
      return String(str || '')
        .replace(/\{\{name\}\}/g, who)
        .replace(/\{\{sender\}\}/g, from)
        .replace(/\{\{relation\}\}/g, rel);
    }

    var defSteps = preset.stepMessages || {};
    return {
      splashEyebrow: fill(preset.splashEyebrow),
      splashSub: fill(preset.splashSub),
      splashBtn: fill(preset.splashBtn),
      splashAudioNote: fill(preset.splashAudioNote),
      headline: fill(preset.headline),
      mainLetter: fill(preset.mainLetter),
      stickyNote: fill(preset.stickyNote),
      secretWish: fill(preset.secretWish),
      timeCapsule: fill(preset.timeCapsule),
      statusStat: fill(preset.statusStat),
      reasons: (preset.reasons || []).map(fill),
      wishlist: (preset.wishlist || []).map(fill),
      fortunes: (preset.fortunes || []).map(fill),
      stepMessages: {
        step1: fill(defSteps.step1),
        step2: fill(defSteps.step2),
        step3: fill(defSteps.step3),
        step4: fill(defSteps.step4),
        step5: fill(defSteps.step5),
        step6: fill(defSteps.step6),
        step7: fill(defSteps.step7),
        step8: fill(defSteps.step8)
      }
    };
  }

  function applyPresetToState() {
    var preset = buildSmartPreset(
      state.occasion,
      state.tone,
      state.recipientName,
      state.relationshipLabel,
      state.senderName
    );
    state.splashEyebrow = preset.splashEyebrow;
    state.splashSub = preset.splashSub;
    state.splashBtn = preset.splashBtn;
    state.splashAudioNote = preset.splashAudioNote;
    state.headline = preset.headline;
    state.mainLetter = preset.mainLetter;
    state.stickyNote = preset.stickyNote;
    state.secretWish = preset.secretWish;
    state.timeCapsule = preset.timeCapsule;
    state.statusStat = preset.statusStat;
    state.stepMessages = preset.stepMessages;
    state.reasons = preset.reasons.slice();
    state.wishlist = preset.wishlist.slice();
    state.fortunes = preset.fortunes.slice();
    lastSynced.recipientName = state.recipientName.trim();
    lastSynced.senderName = state.senderName.trim();
    lastSynced.relationshipLabel = state.relationshipLabel.trim();
    usingTokenPlaceholder.recipientName = false;
    usingTokenPlaceholder.senderName = false;
    usingTokenPlaceholder.relationshipLabel = false;
  }

  function syncCopyInputs() {
    els.headline.value = state.headline;
    els.mainLetter.value = state.mainLetter;
    els.stickyNote.value = state.stickyNote;
    els.secretWish.value = state.secretWish;
    els.timeCapsule.value = state.timeCapsule;
    els.statusStat.value = state.statusStat;
    els.step1.value = state.stepMessages.step1;
    els.step2.value = state.stepMessages.step2;
    els.step3.value = state.stepMessages.step3;
    els.step4.value = state.stepMessages.step4;
    els.step5.value = state.stepMessages.step5;
    els.step6.value = state.stepMessages.step6;
    els.step7.value = state.stepMessages.step7;
    els.step8.value = state.stepMessages.step8;
  }

  function syncAllInputsFromState() {
    els.occasion.value = state.occasion;
    if (els.tone) els.tone.value = state.tone;
    if (els.occasionDate) els.occasionDate.value = state.occasionDate;
    els.recipientName.value = state.recipientName;
    els.senderName.value = state.senderName;
    els.pronouns.value = state.pronouns;
    els.relationshipLabel.value = state.relationshipLabel;
    if (els.crtStart) els.crtStart.checked = Boolean(state.startWithCRT);
    els.radioFilterStart.checked = state.audio.startWithRadioFilter;
    els.radioCrackleDefault.value = String(state.audio.crackleLevel);
    els.cracklePctLabel.textContent = Math.round(state.audio.crackleLevel * 100) + '%';
    syncCopyInputs();
    renderThemes();
    renderReasons();
    renderWishlist();
    renderFortunes();
    renderPhotoSlots();
    renderPrankLayers();
    if (els.prankEnabled) els.prankEnabled.checked = Boolean(state.prank.enabled);
    if (els.prankCover) els.prankCover.value = state.prank.coverText;
    if (els.prankCredits) els.prankCredits.checked = Boolean(state.prank.showInCredits);
    if (els.widgetDefaults) {
      els.widgetDefaults.querySelectorAll('[data-widget-key]').forEach(function (cb) {
        var wk = cb.getAttribute('data-widget-key');
        cb.checked = Boolean(state.defaultWidgets[wk]);
      });
    }
  }

  function bindIdentityField(el, key) {
    el.addEventListener('input', function () {
      state[key] = el.value;
      syncGlobalIdentity(key, el.value);
      updatePreviewAndSize(false);
    });
  }

  bindIdentityField(els.recipientName, 'recipientName');
  bindIdentityField(els.senderName, 'senderName');
  bindIdentityField(els.relationshipLabel, 'relationshipLabel');

  function bindTextField(el, key) {
    el.addEventListener('input', function () {
      state[key] = el.value;
      updatePreviewAndSize(false);
    });
  }

  bindTextField(els.pronouns, 'pronouns');
  bindTextField(els.headline, 'headline');
  bindTextField(els.mainLetter, 'mainLetter');
  bindTextField(els.stickyNote, 'stickyNote');
  bindTextField(els.secretWish, 'secretWish');
  bindTextField(els.timeCapsule, 'timeCapsule');
  bindTextField(els.statusStat, 'statusStat');

  ['step1', 'step2', 'step3', 'step4', 'step5', 'step6', 'step7', 'step8'].forEach(function (sk) {
    els[sk].addEventListener('input', function () {
      state.stepMessages[sk] = els[sk].value;
      updatePreviewAndSize(false);
    });
  });

  els.occasion.addEventListener('change', function () {
    state.occasion = els.occasion.value;
    updatePreviewAndSize(true);
  });

  if (els.tone) {
    els.tone.addEventListener('change', function () {
      state.tone = els.tone.value === 'sweet' ? 'sweet' : 'goofy';
      applyPresetToState();
      syncAllInputsFromState();
      updatePreviewAndSize(true);
    });
  }

  if (els.occasionDate) {
    els.occasionDate.addEventListener('change', function () {
      state.occasionDate = els.occasionDate.value || getTodayDateInput();
      updatePreviewAndSize(true);
    });
    els.occasionDate.addEventListener('input', function () {
      if (els.occasionDate.value) {
        state.occasionDate = els.occasionDate.value;
        updatePreviewAndSize(false);
      }
    });
  }

  els.smartPresetBtn.addEventListener('click', function () {
    applyPresetToState();
    syncAllInputsFromState();
    updatePreviewAndSize(true);
  });

  els.addReasonBtn.addEventListener('click', function () {
    state.reasons.push('Another reason ' + (state.recipientName || 'you') + ' is awesome');
    renderReasons();
    updatePreviewAndSize(true);
  });

  els.addWishlistBtn.addEventListener('click', function () {
    state.wishlist.push('A cozy surprise coupon');
    renderWishlist();
    updatePreviewAndSize(true);
  });

  if (els.addFortuneBtn) {
    els.addFortuneBtn.addEventListener('click', function () {
      state.fortunes.push('Lucky note for ' + (state.recipientName || 'you') + '!');
      renderFortunes();
      updatePreviewAndSize(true);
    });
  }

  if (els.widgetDefaults) {
    els.widgetDefaults.querySelectorAll('[data-widget-key]').forEach(function (cb) {
      cb.addEventListener('change', function () {
        var key = cb.getAttribute('data-widget-key');
        state.defaultWidgets[key] = cb.checked;
        if (key === 'prank' && els.prankEnabled) {
          state.prank.enabled = cb.checked;
          els.prankEnabled.checked = cb.checked;
        }
        updatePreviewAndSize(true);
      });
    });
  }

  if (els.prankEnabled) {
    els.prankEnabled.addEventListener('change', function () {
      state.prank.enabled = els.prankEnabled.checked;
      state.defaultWidgets.prank = els.prankEnabled.checked;
      var wcb = els.widgetDefaults && els.widgetDefaults.querySelector('[data-widget-key="prank"]');
      if (wcb) wcb.checked = els.prankEnabled.checked;
      updatePreviewAndSize(true);
    });
  }

  if (els.prankCover) {
    els.prankCover.addEventListener('input', function () {
      state.prank.coverText = els.prankCover.value;
      updatePreviewAndSize(false);
    });
  }

  if (els.prankCredits) {
    els.prankCredits.addEventListener('change', function () {
      state.prank.showInCredits = els.prankCredits.checked;
      updatePreviewAndSize(true);
    });
  }

  if (els.addPrankLayerBtn) {
    els.addPrankLayerBtn.addEventListener('click', function () {
      state.prank.layers.push({ dataUrl: '', caption: 'Bonus warning layer!' });
      renderPrankLayers();
      updatePreviewAndSize(true);
    });
  }

  if (els.resetPrankBtn) {
    els.resetPrankBtn.addEventListener('click', function () {
      state.prank.coverText = '⚠️ TOP SECRET — DO NOT PEEL';
      state.prank.layers = makeDefaultPrankLayers();
      if (els.prankCover) els.prankCover.value = state.prank.coverText;
      renderPrankLayers();
      updatePreviewAndSize(true);
    });
  }

  els.multiPhotoInput.addEventListener('change', function () {
    var files = Array.prototype.slice.call(els.multiPhotoInput.files || []);
    if (!files.length) return;
    Promise.all(files.map(function (file) {
      return compressImageToJpeg(file, 900, 0.78).then(function (dataUrl) {
        var cleanName = file.name.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' ');
        return { dataUrl: dataUrl, caption: cleanName || 'Sweet memory' };
      });
    }))
      .then(function (items) {
        items.forEach(function (item) {
          var emptyIdx = state.photos.findIndex(function (p) { return !p.dataUrl; });
          if (emptyIdx >= 0) {
            state.photos[emptyIdx].dataUrl = item.dataUrl;
            if (!state.photos[emptyIdx].caption) state.photos[emptyIdx].caption = item.caption;
          } else {
            state.photos.push(item);
          }
        });
        els.multiPhotoInput.value = '';
        renderPhotoSlots();
        updatePreviewAndSize(true);
      })
      .catch(function (err) {
        alert(err.message || 'Could not process one or more photos.');
      });
  });

  els.audioInput.addEventListener('change', function () {
    var file = els.audioInput.files && els.audioInput.files[0];
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function () {
      state.audio.dataUrl = String(reader.result || '');
      state.audio.fileName = file.name;
      els.audioStatus.textContent = 'Loaded: ' + file.name + ' (' + formatBytes(file.size) + ')';
      els.audioClearBtn.hidden = false;
      updatePreviewAndSize(true);
    };
    reader.onerror = function () { alert('Failed to read audio file.'); };
    reader.readAsDataURL(file);
  });

  els.audioClearBtn.addEventListener('click', function () {
    state.audio.dataUrl = '';
    state.audio.fileName = '';
    els.audioInput.value = '';
    els.audioStatus.textContent = 'No audio uploaded — using gentle Web Audio chord fallback.';
    els.audioClearBtn.hidden = true;
    updatePreviewAndSize(true);
  });

  if (els.crtStart) {
    els.crtStart.addEventListener('change', function () {
      state.startWithCRT = els.crtStart.checked;
      updatePreviewAndSize(true);
    });
  }

  els.radioFilterStart.addEventListener('change', function () {
    state.audio.startWithRadioFilter = els.radioFilterStart.checked;
    updatePreviewAndSize(true);
  });

  els.radioCrackleDefault.addEventListener('input', function () {
    state.audio.crackleLevel = parseFloat(els.radioCrackleDefault.value);
    els.cracklePctLabel.textContent = Math.round(state.audio.crackleLevel * 100) + '%';
    updatePreviewAndSize(false);
  });

  /* Two-way sync from Live Preview iframe so CRT / Radio / Crackle match exported HTML without interrupting playback */
  window.addEventListener('message', function (event) {
    var msg = event && event.data;
    if (!msg || msg.type !== 'retro-card-sync') return;
    if (typeof msg.startWithCRT === 'boolean') {
      state.startWithCRT = msg.startWithCRT;
      if (els.crtStart) els.crtStart.checked = msg.startWithCRT;
    }
    if (typeof msg.startWithRadioFilter === 'boolean') {
      state.audio.startWithRadioFilter = msg.startWithRadioFilter;
      els.radioFilterStart.checked = msg.startWithRadioFilter;
    }
    if (typeof msg.crackleLevel === 'number' && !isNaN(msg.crackleLevel)) {
      state.audio.crackleLevel = msg.crackleLevel;
      els.radioCrackleDefault.value = String(msg.crackleLevel);
      els.cracklePctLabel.textContent = Math.round(msg.crackleLevel * 100) + '%';
    }
    refreshSizeOnly();
  });

  function setPreviewMode(mode) {
    var isDesktop = mode === 'desktop';
    els.previewDesktopBtn.classList.toggle('is-active', isDesktop);
    els.previewDesktopBtn.setAttribute('aria-pressed', String(isDesktop));
    els.previewMobileBtn.classList.toggle('is-active', !isDesktop);
    els.previewMobileBtn.setAttribute('aria-pressed', String(!isDesktop));
    els.previewStage.classList.toggle('is-desktop', isDesktop);
    els.previewStage.classList.toggle('is-mobile', !isDesktop);
    els.previewModeLabel.textContent = isDesktop
      ? 'Live Preview — Desktop Mini-OS'
      : 'Live Preview — Mobile Single-Window (390×690)';
  }

  els.previewDesktopBtn.addEventListener('click', function () { setPreviewMode('desktop'); });
  els.previewMobileBtn.addEventListener('click', function () { setPreviewMode('mobile'); });
  els.reloadPreviewBtn.addEventListener('click', function () { updatePreviewAndSize(true); });

  if (els.studioUrlInput) {
    els.studioUrlInput.value = detectDefaultStudioUrl();
    els.studioUrlInput.addEventListener('input', function () {
      updateStudioUrlHint();
      updatePreviewAndSize(false);
    });
  }
  updateStudioUrlHint();

  els.downloadBtn.addEventListener('click', function () {
    var html = generateCardHTML(state, { studioUrl: getStudioUrl() });
    var slug = (state.recipientName || 'retro')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '') || 'retro';
    var blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = slug + '-retro-card.html';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  });

  applyPresetToState();
  syncAllInputsFromState();
  updatePreviewAndSize(true);
})();
