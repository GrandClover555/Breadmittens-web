(() => {
  /* 1. Upgrade Input Jumlah Tamu (#catGuests) menjadi Stepper Bergaya Web */
  const guestInput = document.getElementById('catGuests');
  if (guestInput && !guestInput.parentElement.classList.contains('qty-stepper')) {
    const wrap = document.createElement('div');
    wrap.className = 'qty-stepper';
    guestInput.parentNode.insertBefore(wrap, guestInput);

    const minusBtn = document.createElement('button');
    minusBtn.type = 'button';
    minusBtn.className = 'step-btn';
    minusBtn.setAttribute('aria-label', 'Kurangi jumlah tamu');
    minusBtn.textContent = '−';

    const plusBtn = document.createElement('button');
    plusBtn.type = 'button';
    plusBtn.className = 'step-btn';
    plusBtn.setAttribute('aria-label', 'Tambah jumlah tamu');
    plusBtn.textContent = '+';

    wrap.append(minusBtn, guestInput, plusBtn);

    const stepGuest = (delta) => {
      const min = Number(guestInput.min) || 5;
      const max = Number(guestInput.max) || 300;
      const cur = Number(guestInput.value) || 20;
      guestInput.value = Math.min(max, Math.max(min, cur + delta));
      guestInput.dispatchEvent(new Event('input', { bubbles: true }));
    };
    minusBtn.addEventListener('click', () => stepGuest(-5));
    plusBtn.addEventListener('click', () => stepGuest(5));
  }

  /* 2. Upgrade Dropdown Jenis Acara (#catType) menjadi Gaya Urutan Bawaan */
  const catSelect = document.getElementById('catType');
  if (catSelect && !document.getElementById('catTypeWrap')) {
    const ddWrap = document.createElement('div');
    ddWrap.className = 'sort-dd';
    ddWrap.id = 'catTypeWrap';

    const ddBtn = document.createElement('button');
    ddBtn.type = 'button';
    ddBtn.className = 'sort-btn';
    ddBtn.setAttribute('aria-haspopup', 'listbox');
    ddBtn.setAttribute('aria-expanded', 'false');

    const ddLabel = document.createElement('span');
    ddLabel.id = 'catTypeLabel';
    ddLabel.textContent = catSelect.options[catSelect.selectedIndex]?.text || 'Meeting Kantor (1.5 porsi/orang)';

    const ddCaret = document.createElement('span');
    ddCaret.setAttribute('aria-hidden', 'true');
    ddCaret.textContent = '▾';
    ddBtn.append(ddLabel, ddCaret);

    const ddMenu = document.createElement('div');
    ddMenu.className = 'sort-menu';
    ddMenu.setAttribute('role', 'listbox');
    ddMenu.hidden = true;

    [...catSelect.options].forEach((opt) => {
      const item = document.createElement('button');
      item.type = 'button';
      item.className = 'sort-opt';
      item.setAttribute('role', 'option');
      item.dataset.val = opt.value;
      item.setAttribute('aria-selected', opt.selected ? 'true' : 'false');
      item.textContent = opt.text;
      item.addEventListener('click', () => {
        catSelect.value = opt.value;
        ddLabel.textContent = opt.text;
        ddMenu.querySelectorAll('.sort-opt').forEach(b => b.setAttribute('aria-selected', 'false'));
        item.setAttribute('aria-selected', 'true');
        ddMenu.hidden = true;
        ddBtn.setAttribute('aria-expanded', 'false');
        catSelect.dispatchEvent(new Event('change', { bubbles: true }));
      });
      ddMenu.appendChild(item);
    });

    ddBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const willOpen = ddMenu.hidden;
      ddMenu.hidden = !willOpen;
      ddBtn.setAttribute('aria-expanded', String(willOpen));
    });
    document.addEventListener('click', (e) => {
      if (!ddWrap.contains(e.target)) {
        ddMenu.hidden = true;
        ddBtn.setAttribute('aria-expanded', 'false');
      }
    });

    catSelect.hidden = true;
    catSelect.parentNode.insertBefore(ddWrap, catSelect);
    ddWrap.append(ddBtn, ddMenu, catSelect);
  }

  /* 3. Fix Bug Gambar Nge-Blink saat Tombol Favorit (.fav) Diklik */
  const grid = document.getElementById('grid');
  if (grid) {
    const trimmedCache = new Map();
    const observePhotos = () => {
      grid.querySelectorAll('img.emo-photo').forEach((img) => {
        const key = img.alt || img.dataset.id || '';
        if (img.dataset.trimmed === '1' && key) {
          trimmedCache.set(key, img.src);
        } else if (key && trimmedCache.has(key)) {
          img.src = trimmedCache.get(key);
          img.dataset.trimmed = '1';
        }
      });
    };

    const mo = new MutationObserver(observePhotos);
    mo.observe(grid, { childList: true, subtree: true, attributes: true, attributeFilter: ['data-trimmed'] });

    grid.addEventListener('click', (e) => {
      const favBtn = e.target.closest('.fav');
      if (!favBtn) return;

      const card = favBtn.closest('.card.prod');
      const prodId = favBtn.dataset.fav || card?.dataset.id;
      if (!prodId) return;

      const activeChip = document.querySelector('#chips .chip[aria-pressed="true"]');
      const isFavFilter = activeChip && /favorit/i.test(activeChip.textContent);

      if (!isFavFilter) {
        e.stopImmediatePropagation();
        e.preventDefault();
        let favs = [];
        try { favs = JSON.parse(localStorage.getItem('bm-fav') || '[]'); } catch (_) {}
        const idx = favs.indexOf(prodId);
        const nowFav = idx === -1;
        if (nowFav) favs.push(prodId);
        else favs.splice(idx, 1);
        try { localStorage.setItem('bm-fav', JSON.stringify(favs)); } catch (_) {}

        favBtn.setAttribute('aria-pressed', String(nowFav));
        favBtn.textContent = nowFav ? '♥' : '♡';
      }
    }, true);
  }
})();
