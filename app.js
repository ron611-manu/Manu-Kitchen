(function () {
  const STORAGE_KEY = 'manus_kitchen_recipes_v7';
  const CHECKS_KEY = 'manus_kitchen_checks_v3';
  const THEME_KEY = 'manus_kitchen_theme_v1';
  const PALETTE_KEY = 'manus_kitchen_palette_v1';
  const LANG_KEY = 'manus_kitchen_lang_v1';
  const EDITOR_KEY = 'manus_kitchen_editor_session_v1';
  const EDITOR_PASS_KEY = 'manus_kitchen_editor_pass_v2';
  const NOTIFY_KEY = 'manus_kitchen_notify_v1';

  const I18N = {
    es: {
      searchPlaceholder: 'Buscar receta…',
      favorites: 'Favoritas',
      newRecipe: 'Nueva receta',
      navCover: 'Portada',
      navIndex: 'Índice',
      navNavidad: 'Navidad',
      navPostres: 'Postres',
      navSalados: 'Salados',
      navBebidas: 'Bebidas & Brunch',
      prevPage: 'Página anterior',
      nextPage: 'Página siguiente',
      authorBio:
        'Soy estudiante de Ciencias Económicas en Venezuela, tengo 20 años y desde pequeña he ido guardando las recetas que han acompañado las mesas de mi familia. Este recetario es mi forma de atesorarlas y compartirlas contigo con mucho cariño.',
      madeInVzla: 'Hecho con amor desde Venezuela',
      editorLogin: 'Soy la dueña / Entrar',
      editorActive: 'Dueña activa (Gestionar)',
      logoutEditor: 'Salir',
      openIndex: 'Abrir el índice',
      coverSubtitle: 'Recetario de cocina, sobremesa y celebraciones',
      coverDedication: 'Colección familiar ordenada por capítulos: Navidad, Postres, Salados y Bebidas & Brunch.',
      indexTitle: 'Índice General',
      indexRightTitle: 'Capítulos III & IV',
      indexLead: 'Haz clic en cualquier capítulo o receta para abrir la página.',
      indexFavLead: 'Mostrando únicamente tus recetas favoritas.',
      indexRightLead: 'Platos salados de bistró, desayunos lentos y copas para brindar.',
      chapterRecipes: 'Recetas de este capítulo',
      openWord: 'Abrir',
      time: 'Tiempo',
      servings: 'Porciones',
      difficulty: 'Dificultad',
      method: 'Temp. / Método',
      nutritionTitle: 'Nutrición por porción (aproximado)',
      kcal: 'kcal',
      protein: 'Proteína',
      carbs: 'Carbos',
      fat: 'Grasas',
      timerBtn: 'Temporizador',
      ingredientsTitle: 'Ingredientes',
      dryGroup: 'Ingredientes secos',
      liquidGroup: 'Ingredientes líquidos',
      stepsTitle: 'Preparación',
      noteLabel: 'Nota de cocina',
      unitOriginal: 'Original',
      unitG: 'gr',
      unitCups: 'Tazas',
      unitOz: 'oz',
      unitTbsp: 'cdas',
      unitMl: 'ml',
      paletteTitle: 'Colorimetría del recetario',
      paletteIntro: 'Elige la paleta de color de toda la web y del sensor de luz:',
      printTitle: 'Imprimir o guardar en PDF',
      printIntro: 'Selecciona una o varias recetas para descargarlas o imprimirlas juntas en un documento limpio.',
      previewBtn: 'Vista previa',
      hidePreviewBtn: 'Ocultar vista previa',
      downloadPdfBtn: 'Imprimir / Guardar PDF',
      notifyTitle: 'Avisos de nuevas recetas',
      notifyIntro: 'Elige tus capítulos favoritos para enterarte cada vez que publique una receta nueva.',
      notifyEmailLabel: 'Tu correo electrónico',
      notifyChaptersLabel: 'Capítulos que te interesan',
      enableAlertsBtn: 'Activar alertas en este navegador',
      cancelBtn: 'Cancelar',
      saveSubBtn: 'Guardar suscripción'
    },
    en: {
      searchPlaceholder: 'Search recipe…',
      favorites: 'Favorites',
      newRecipe: 'New recipe',
      navCover: 'Cover',
      navIndex: 'Index',
      navNavidad: 'Christmas',
      navPostres: 'Desserts',
      navSalados: 'Savory',
      navBebidas: 'Drinks & Brunch',
      prevPage: 'Previous page',
      nextPage: 'Next page',
      authorBio:
        'I am a 20-year-old Economics student in Venezuela who has spent years gathering the recipes that shaped my family’s table. This cookbook is my way of keeping them alive and sharing them with you with love.',
      madeInVzla: 'Made with love from Venezuela',
      editorLogin: 'Owner login',
      editorActive: 'Owner active (Manage)',
      logoutEditor: 'Exit',
      openIndex: 'Open index',
      coverSubtitle: 'Cookbook for home cooking, gatherings & celebrations',
      coverDedication: 'Family collection arranged by chapters: Christmas, Desserts, Savory, and Drinks & Brunch.',
      indexTitle: 'Table of Contents',
      indexRightTitle: 'Chapters III & IV',
      indexLead: 'Click any chapter or recipe to open its page.',
      indexFavLead: 'Showing your favorite recipes only.',
      indexRightLead: 'Bistro savory dishes, slow mornings, and sparkling drinks.',
      chapterRecipes: 'Recipes in this chapter',
      openWord: 'Open',
      time: 'Time',
      servings: 'Servings',
      difficulty: 'Difficulty',
      method: 'Temp. / Method',
      nutritionTitle: 'Nutrition per serving (approx.)',
      kcal: 'kcal',
      protein: 'Protein',
      carbs: 'Carbs',
      fat: 'Fat',
      timerBtn: 'Timer',
      ingredientsTitle: 'Ingredients',
      dryGroup: 'Dry ingredients',
      liquidGroup: 'Liquid ingredients',
      stepsTitle: 'Instructions',
      noteLabel: 'Kitchen note',
      unitOriginal: 'Original',
      unitG: 'g',
      unitCups: 'Cups',
      unitOz: 'oz',
      unitTbsp: 'tbsp',
      unitMl: 'ml',
      paletteTitle: 'Colorimetry & Theme',
      paletteIntro: 'Choose the color palette for the website and ambient light sensor:',
      printTitle: 'Print or Save as PDF',
      printIntro: 'Select one or more recipes to print or download together in a clean document.',
      previewBtn: 'Preview',
      hidePreviewBtn: 'Hide preview',
      downloadPdfBtn: 'Print / Save PDF',
      notifyTitle: 'New Recipe Alerts',
      notifyIntro: 'Pick your favorite chapters to get notified whenever a new recipe is published.',
      notifyEmailLabel: 'Your email address',
      notifyChaptersLabel: 'Chapters you love',
      enableAlertsBtn: 'Enable browser alerts',
      cancelBtn: 'Cancel',
      saveSubBtn: 'Save subscription'
    }
  };

  const chapters = window.BOOK_CHAPTERS || [];
  let recipes = loadJson(STORAGE_KEY, window.DEFAULT_RECIPES || []);
  let checkedMap = loadJson(CHECKS_KEY, {});
  let lang = localStorage.getItem(LANG_KEY) || 'es';
  let isEditor = localStorage.getItem(EDITOR_KEY) === 'true';

  let currentPageIndex = 0;
  let onlyFavorites = false;
  let currentScaleFactor = 1;
  let currentDryUnitMode = 'original';
  let currentLiquidUnitMode = 'original';
  let currentMediaIndex = 0;
  let activeStepIndex = null;
  let uploadedMediaItems = [];
  let selectedPrintIds = new Set();

  // Timer state
  let timerTotalSeconds = 0;
  let timerRemainingSeconds = 0;
  let timerInterval = null;
  let timerRunning = false;

  // DOM refs
  const ambientLightLayer = document.getElementById('ambientLightLayer');
  const bookSpread = document.getElementById('bookSpread');
  const pageIndicator = document.getElementById('pageIndicator');
  const prevPageBtn = document.getElementById('prevPageBtn');
  const nextPageBtn = document.getElementById('nextPageBtn');
  const goCoverBtn = document.getElementById('goCoverBtn');
  const favFilterBtn = document.getElementById('favFilterBtn');
  const searchInput = document.getElementById('searchInput');
  const searchResults = document.getElementById('searchResults');
  const printBtn = document.getElementById('printBtn');
  const themeToggleBtn = document.getElementById('themeToggleBtn');
  const langToggleBtn = document.getElementById('langToggleBtn');
  const openPaletteBtn = document.getElementById('openPaletteBtn');
  const paletteModal = document.getElementById('paletteModal');
  const closePaletteBtn = document.getElementById('closePaletteBtn');
  const paletteOptions = Array.from(document.querySelectorAll('.palette-option'));
  const ribbonTabs = Array.from(document.querySelectorAll('.ribbon-tab'));

  // Editor Auth DOM
  const editorAuthBtn = document.getElementById('editorAuthBtn');
  const editorAuthLabel = document.getElementById('editorAuthLabel');
  const quickLogoutBtn = document.getElementById('quickLogoutBtn');
  const editorModal = document.getElementById('editorModal');
  const editorModalBody = document.getElementById('editorModalBody');
  const closeEditorBtn = document.getElementById('closeEditorBtn');

  // Print Modal DOM
  const printModal = document.getElementById('printModal');
  const closePrintBtn = document.getElementById('closePrintBtn');
  const printSearchInput = document.getElementById('printSearchInput');
  const printSelectList = document.getElementById('printSelectList');
  const printPreviewBox = document.getElementById('printPreviewBox');
  const togglePrintPreviewBtn = document.getElementById('togglePrintPreviewBtn');
  const confirmPrintBtn = document.getElementById('confirmPrintBtn');
  const printSheet = document.getElementById('printSheet');

  // Notifications DOM
  const notifyBtn = document.getElementById('notifyBtn');
  const notifyModal = document.getElementById('notifyModal');
  const notifyForm = document.getElementById('notifyForm');
  const closeNotifyBtn = document.getElementById('closeNotifyBtn');
  const cancelNotifyBtn = document.getElementById('cancelNotifyBtn');
  const enableBrowserPushBtn = document.getElementById('enableBrowserPushBtn');
  const notifyStatusText = document.getElementById('notifyStatusText');
  const topicChips = Array.from(document.querySelectorAll('.topic-chip'));

  // Recipe Modal DOM
  const recipeModal = document.getElementById('recipeModal');
  const recipeForm = document.getElementById('recipeForm');
  const modalTitle = document.getElementById('modalTitle');
  const openAddModalBtn = document.getElementById('openAddModalBtn');
  const closeModalBtn = document.getElementById('closeModalBtn');
  const cancelModalBtn = document.getElementById('cancelModalBtn');
  const recipeMediaFileInput = document.getElementById('recipeMediaFileInput');

  // Timer DOM
  const floatingTimer = document.getElementById('floatingTimer');
  const timerRecipeLabel = document.getElementById('timerRecipeLabel');
  const timerDisplay = document.getElementById('timerDisplay');
  const timerToggleBtn = document.getElementById('timerToggleBtn');
  const timerResetBtn = document.getElementById('timerResetBtn');
  const timerCloseBtn = document.getElementById('timerCloseBtn');

  function t(key) {
    return (I18N[lang] && I18N[lang][key]) || I18N.es[key] || key;
  }

  function loadJson(key, fallback) {
    try {
      const saved = localStorage.getItem(key);
      if (saved) return JSON.parse(saved);
    } catch (_) {
      // ignore
    }
    return JSON.parse(JSON.stringify(fallback));
  }

  function saveJson(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (_) {
      // ignore
    }
  }

  // Ambient Light Sensor outside book cards
  let lightTimeout = null;
  function triggerAmbientLight(x, y) {
    ambientLightLayer.style.setProperty('--light-x', `${x}px`);
    ambientLightLayer.style.setProperty('--light-y', `${y}px`);
    ambientLightLayer.classList.add('is-lit');
    clearTimeout(lightTimeout);
    lightTimeout = setTimeout(() => {
      ambientLightLayer.classList.remove('is-lit');
    }, 1100);
  }

  document.addEventListener('pointerdown', (e) => {
    const insideCard = e.target.closest('.book-wrapper, .topbar, .site-footer-inner, dialog, .search-results, .floating-timer, .chapter-ribbons, .page-controls');
    if (!insideCard) {
      triggerAmbientLight(e.clientX, e.clientY);
    }
  });

  // Theme & Color Palettes
  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    themeToggleBtn.setAttribute('aria-pressed', String(theme === 'dark'));
    localStorage.setItem(THEME_KEY, theme);
  }

  function applyPalette(palette) {
    document.documentElement.setAttribute('data-palette', palette);
    localStorage.setItem(PALETTE_KEY, palette);
    paletteOptions.forEach((btn) => btn.classList.toggle('is-active', btn.dataset.palette === palette));
  }

  applyTheme(localStorage.getItem(THEME_KEY) || 'light');
  applyPalette(localStorage.getItem(PALETTE_KEY) || 'rosa');

  themeToggleBtn.addEventListener('click', () => {
    const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(next);
  });

  openPaletteBtn.addEventListener('click', () => paletteModal.showModal());
  closePaletteBtn.addEventListener('click', () => paletteModal.close());
  paletteOptions.forEach((btn) => {
    btn.addEventListener('click', () => {
      applyPalette(btn.dataset.palette);
      triggerAmbientLight(window.innerWidth * 0.15, window.innerHeight * 0.2);
    });
  });

  // Language ES | EN
  function applyLanguage() {
    document.documentElement.lang = lang;
    searchInput.placeholder = t('searchPlaceholder');
    langToggleBtn.textContent = lang === 'es' ? 'ES | EN' : 'EN | ES';
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      el.textContent = t(el.dataset.i18n);
    });
    editorAuthLabel.textContent = isEditor ? t('editorActive') : t('editorLogin');
    renderCurrentPage();
  }

  langToggleBtn.addEventListener('click', () => {
    lang = lang === 'es' ? 'en' : 'es';
    localStorage.setItem(LANG_KEY, lang);
    applyLanguage();
  });

  // Editor Mode & Login
  function syncEditorUI() {
    document.querySelectorAll('.editor-only').forEach((el) => {
      el.hidden = !isEditor;
    });
    editorAuthLabel.textContent = isEditor ? t('editorActive') : t('editorLogin');
    renderCurrentPage();
  }

  function attachPasswordToggle(inputId, btnId) {
    const input = document.getElementById(inputId);
    const btn = document.getElementById(btnId);
    if (!input || !btn) return;
    btn.addEventListener('click', () => {
      const show = input.type === 'password';
      input.type = show ? 'text' : 'password';
      btn.setAttribute('aria-pressed', String(show));
      btn.setAttribute('aria-label', show ? 'Ocultar contraseña' : 'Ver contraseña');
      btn.innerHTML = show
        ? `<svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><path d="M2.5 10 C4.5 6.2, 7.2 4.5, 10 4.5 C12.8 4.5, 15.5 6.2, 17.5 10 C15.5 13.8, 12.8 15.5, 10 15.5 C7.2 15.5, 4.5 13.8, 2.5 10 Z" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M3.5 16.5 L16.5 3.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>`
        : `<svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><path d="M2.5 10 C4.5 6.2, 7.2 4.5, 10 4.5 C12.8 4.5, 15.5 6.2, 17.5 10 C15.5 13.8, 12.8 15.5, 10 15.5 C7.2 15.5, 4.5 13.8, 2.5 10 Z" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="10" cy="10" r="2.4" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>`;
    });
  }

  function openEditorModal() {
    if (!isEditor) {
      editorModalBody.innerHTML = `
        <p class="modal-intro">Ingresa tu clave de dueña para agregar, editar o eliminar recetas, subir fotos/videos y cambiar los colores de la web.</p>
        <div class="form-field">
          <label for="editorPassInput">Clave de dueña</label>
          <div class="password-wrap">
            <input type="password" id="editorPassInput" required placeholder="••••••">
            <button type="button" class="password-toggle-btn" id="toggleEditorPassBtn" aria-label="Ver contraseña" aria-pressed="false">
              <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><path d="M2.5 10 C4.5 6.2, 7.2 4.5, 10 4.5 C12.8 4.5, 15.5 6.2, 17.5 10 C15.5 13.8, 12.8 15.5, 10 15.5 C7.2 15.5, 4.5 13.8, 2.5 10 Z" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="10" cy="10" r="2.4" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>
            </button>
          </div>
        </div>
        <div id="editorErrorMsg" class="notify-status"></div>
        <div class="modal-footer" style="padding:0.75rem 0 0; border-top:none; background:none;">
          <button type="button" class="pill-btn" id="cancelEditorBtn">Cancelar</button>
          <button type="submit" class="pill-btn pill-btn--accent">Entrar</button>
        </div>
      `;
      document.getElementById('cancelEditorBtn').addEventListener('click', () => editorModal.close());
      attachPasswordToggle('editorPassInput', 'toggleEditorPassBtn');
    } else {
      editorModalBody.innerHTML = `
        <p class="modal-intro">Sesión de dueña activa. Puedes agregar o editar recetas, subir fotos/videos y cambiar la colorimetría.</p>
        <div class="form-field">
          <label for="newEditorPassInput">Cambiar clave de dueña</label>
          <div class="password-wrap">
            <input type="password" id="newEditorPassInput" placeholder="Nueva clave (mín. 4 caracteres)">
            <button type="button" class="password-toggle-btn" id="toggleNewPassBtn" aria-label="Ver contraseña" aria-pressed="false">
              <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><path d="M2.5 10 C4.5 6.2, 7.2 4.5, 10 4.5 C12.8 4.5, 15.5 6.2, 17.5 10 C15.5 13.8, 12.8 15.5, 10 15.5 C7.2 15.5, 4.5 13.8, 2.5 10 Z" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="10" cy="10" r="2.4" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>
            </button>
          </div>
        </div>
        <div class="modal-footer" style="padding:0.75rem 0 0; border-top:none; background:none; justify-content:space-between;">
          <button type="button" class="pill-btn" id="logoutEditorBtn">Cerrar sesión</button>
          <button type="submit" class="pill-btn pill-btn--accent">Guardar clave</button>
        </div>
      `;
      document.getElementById('logoutEditorBtn').addEventListener('click', () => {
        isEditor = false;
        localStorage.setItem(EDITOR_KEY, 'false');
        editorModal.close();
        syncEditorUI();
      });
      attachPasswordToggle('newEditorPassInput', 'toggleNewPassBtn');
    }
    editorModal.showModal();
  }

  document.getElementById('editorForm').addEventListener('submit', (e) => {
    e.preventDefault();
    if (!isEditor) {
      const entered = document.getElementById('editorPassInput').value;
      const savedPass = localStorage.getItem(EDITOR_PASS_KEY) || 'Ron0611*';
      if (entered === savedPass) {
        isEditor = true;
        localStorage.setItem(EDITOR_KEY, 'true');
        editorModal.close();
        syncEditorUI();
      } else {
        document.getElementById('editorErrorMsg').textContent = 'Clave incorrecta. Intenta nuevamente.';
      }
    } else {
      const nextPass = document.getElementById('newEditorPassInput').value.trim();
      if (nextPass.length >= 4) {
        localStorage.setItem(EDITOR_PASS_KEY, nextPass);
        editorModal.close();
      }
    }
  });

  editorAuthBtn.addEventListener('click', openEditorModal);
  closeEditorBtn.addEventListener('click', () => editorModal.close());
  quickLogoutBtn.addEventListener('click', () => {
    isEditor = false;
    localStorage.setItem(EDITOR_KEY, 'false');
    syncEditorUI();
  });

  // Notifications & Topic Chips
  topicChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const next = !chip.classList.contains('is-selected');
      chip.classList.toggle('is-selected', next);
      chip.setAttribute('aria-pressed', String(next));
    });
  });

  notifyBtn.addEventListener('click', () => {
    const saved = loadJson(NOTIFY_KEY, null);
    if (saved) {
      document.getElementById('notifyEmailInput').value = saved.email || '';
      if (Array.isArray(saved.cats)) {
        topicChips.forEach((chip) => {
          const sel = saved.cats.includes(chip.dataset.cat);
          chip.classList.toggle('is-selected', sel);
          chip.setAttribute('aria-pressed', String(sel));
        });
      }
      notifyStatusText.textContent = saved.email ? `Suscripción activa para ${saved.email}` : '';
    }
    notifyModal.showModal();
  });
  closeNotifyBtn.addEventListener('click', () => notifyModal.close());
  cancelNotifyBtn.addEventListener('click', () => notifyModal.close());

  enableBrowserPushBtn.addEventListener('click', async () => {
    if (!('Notification' in window)) {
      notifyStatusText.textContent = 'Tu navegador no soporta alertas locales.';
      return;
    }
    const perm = await Notification.requestPermission();
    notifyStatusText.textContent =
      perm === 'granted' ? 'Alertas activadas en este navegador.' : 'Permiso no concedido.';
  });

  notifyForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('notifyEmailInput').value.trim();
    const cats = topicChips.filter((c) => c.classList.contains('is-selected')).map((c) => c.dataset.cat);
    saveJson(NOTIFY_KEY, { email, cats, updatedAt: new Date().toISOString() });
    notifyStatusText.textContent = `Suscripción guardada (${cats.length} capítulos).`;
    setTimeout(() => notifyModal.close(), 650);
  });

  // Ingredient Equivalences Engine
  function convertIngredient(ing, targetUnit, scale) {
    const baseAmt = (Number(ing.amount) || 0) * scale;
    const origUnit = (ing.unit || '').toLowerCase();
    if (!baseAmt) return { amount: '', unit: ing.unit || '' };

    if (targetUnit === 'original') {
      return { amount: formatAmount(baseAmt), unit: ing.unit || '' };
    }

    const convertible = ['g', 'gr', 'gramos', 'ml', 'oz', 'onzas', 'cda', 'cdas', 'cucharada', 'cucharadas', 'taza', 'tazas'];
    if (!convertible.includes(origUnit)) {
      return { amount: formatAmount(baseAmt), unit: ing.unit || '' };
    }

    const density = ing.density || 1;
    // Normalize to ml first
    let ml = baseAmt;
    if (origUnit === 'g' || origUnit === 'gr' || origUnit === 'gramos') ml = baseAmt / density;
    else if (origUnit === 'oz' || origUnit === 'onzas') ml = baseAmt * 29.5735;
    else if (origUnit === 'cda' || origUnit === 'cdas' || origUnit === 'cucharada' || origUnit === 'cucharadas') ml = baseAmt * 15;
    else if (origUnit === 'taza' || origUnit === 'tazas') ml = baseAmt * 240;

    let resultVal = ml;
    let outUnit = targetUnit;
    if (targetUnit === 'g') {
      resultVal = ml * density;
      outUnit = lang === 'en' ? 'g' : 'gr';
    } else if (targetUnit === 'ml') {
      resultVal = ml;
      outUnit = 'ml';
    } else if (targetUnit === 'cups') {
      resultVal = ml / 240;
      outUnit = lang === 'en' ? 'cups' : 'tazas';
    } else if (targetUnit === 'oz') {
      resultVal = (ml * density) / 28.3495;
      outUnit = 'oz';
    } else if (targetUnit === 'tbsp') {
      resultVal = ml / 15;
      outUnit = lang === 'en' ? 'tbsp' : 'cdas';
    }

    return { amount: formatAmount(resultVal), unit: outUnit };
  }

  function formatAmount(num) {
    if (typeof num !== 'number' || Number.isNaN(num)) return '';
    const rounded = Math.round(num * 100) / 100;
    const whole = Math.floor(rounded);
    const frac = rounded - whole;
    const fracMap = [
      [0.25, '¼'],
      [0.33, '⅓'],
      [0.5, '½'],
      [0.67, '⅔'],
      [0.75, '¾']
    ];
    for (const [val, sym] of fracMap) {
      if (Math.abs(frac - val) < 0.06) {
        return whole > 0 ? `${whole}${sym}` : sym;
      }
    }
    return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(1).replace(/\.0$/, '');
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getRecipeText(recipe, field) {
    if (lang === 'en' && recipe[`${field}_en`]) return recipe[`${field}_en`];
    return recipe[field];
  }

  function getChapterText(ch, field) {
    if (lang === 'en' && ch[`${field}_en`]) return ch[`${field}_en`];
    return ch[field];
  }

  // Book Pagination
  function getFilteredRecipes() {
    return onlyFavorites ? recipes.filter((r) => r.favorite) : recipes;
  }

  function buildBookPages() {
    const list = getFilteredRecipes();
    const pages = [{ type: 'cover' }, { type: 'index' }];
    chapters.forEach((chapter) => {
      const chapterRecipes = list.filter((r) => r.category === chapter.id);
      if (chapterRecipes.length > 0 || !onlyFavorites) {
        pages.push({ type: 'chapter', chapter, recipes: chapterRecipes });
        chapterRecipes.forEach((recipe) => {
          pages.push({ type: 'recipe', recipe, chapter });
        });
      }
    });
    return pages;
  }

  function navigateTo(index, resetRecipeState = true) {
    const pages = buildBookPages();
    const clamped = Math.max(0, Math.min(index, pages.length - 1));
    if (resetRecipeState) {
      currentScaleFactor = 1;
      currentDryUnitMode = 'original';
      currentLiquidUnitMode = 'original';
      currentMediaIndex = 0;
      activeStepIndex = null;
    }

    bookSpread.classList.add('is-turning');
    setTimeout(() => {
      currentPageIndex = clamped;
      renderCurrentPage();
      bookSpread.classList.remove('is-turning');
    }, 140);
  }

  function navigateToNavKey(navKey) {
    const pages = buildBookPages();
    if (navKey === 'cover') return navigateTo(0);
    if (navKey === 'index') return navigateTo(1);
    if (navKey.startsWith('chapter:')) {
      const catId = navKey.split(':')[1];
      const idx = pages.findIndex((p) => p.type === 'chapter' && p.chapter.id === catId);
      if (idx !== -1) navigateTo(idx);
    }
  }

  function navigateToRecipeId(recipeId) {
    const pages = buildBookPages();
    const idx = pages.findIndex((p) => p.type === 'recipe' && p.recipe.id === recipeId);
    if (idx !== -1) navigateTo(idx);
  }

  function updateRibbonHighlight(page) {
    ribbonTabs.forEach((tab) => {
      const nav = tab.dataset.nav;
      let active = false;
      if (page.type === 'cover' && nav === 'cover') active = true;
      else if (page.type === 'index' && nav === 'index') active = true;
      else if ((page.type === 'chapter' || page.type === 'recipe') && nav === `chapter:${page.chapter.id}`) {
        active = true;
      }
      tab.classList.toggle('is-active', active);
    });
  }

  function renderCurrentPage() {
    const pages = buildBookPages();
    if (currentPageIndex >= pages.length) currentPageIndex = 0;
    const page = pages[currentPageIndex];

    updateRibbonHighlight(page);
    prevPageBtn.disabled = currentPageIndex === 0;
    nextPageBtn.disabled = currentPageIndex === pages.length - 1;

    if (page.type === 'cover') {
      pageIndicator.textContent = `${t('navCover')} · 1 / ${pages.length}`;
      renderCover();
    } else if (page.type === 'index') {
      pageIndicator.textContent = `${t('navIndex')} · 2 / ${pages.length}`;
      renderIndex(pages);
    } else if (page.type === 'chapter') {
      pageIndicator.textContent = `${getChapterText(page.chapter, 'title')} · ${currentPageIndex + 1} / ${pages.length}`;
      renderChapterIntro(page, currentPageIndex + 1);
    } else if (page.type === 'recipe') {
      pageIndicator.textContent = `${getChapterText(page.chapter, 'title')} · ${currentPageIndex + 1} / ${pages.length}`;
      renderRecipe(page.recipe, page.chapter, currentPageIndex + 1);
    }
  }

  function renderCover() {
    const chButtons = chapters
      .map(
        (ch) => `
        <button type="button" class="cover-chapter-link" data-cover-ch="${ch.id}">
          <span>${escapeHtml(getChapterText(ch, 'number'))} · ${escapeHtml(getChapterText(ch, 'title'))}</span>
          <span aria-hidden="true">→</span>
        </button>
      `
      )
      .join('');

    bookSpread.innerHTML = `
      <div class="book-page book-page--left cover-left">
        <div class="cover-frame">
          <svg class="cover-bow" viewBox="0 0 44 40" width="58" height="52" aria-hidden="true">
            <path d="M12 24.5 C7.5 23.5, 5.5 18.5, 8 14.5 C9.8 11.8, 13 11.2, 14.5 12 C15.2 7.5, 19.5 5.5, 23.5 7 C26 7.8, 27.5 9.8, 27.8 11.5 C31.5 10.5, 35.5 13, 35.8 17 C36.2 21, 33 24.2, 29 24.8" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M11.5 25 C17.5 23.2, 24.5 23.5, 30 25.8 L27.8 30.8 C22.5 29.2, 17 29.2, 11.8 30.5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          <h1 class="cover-title">Manu’s Kitchen</h1>
          <div class="cover-subbrand">en casa</div>
          <p class="cover-subtitle">${t('coverSubtitle')}</p>
          <div class="cover-divider"></div>
          <p class="cover-dedication">${t('coverDedication')} (${recipes.length})</p>
          <button type="button" class="pill-btn pill-btn--accent" id="openBookBtn">${t('openIndex')}</button>
        </div>
      </div>
      <div class="book-page cover-welcome-right">
        <div class="chapter-badge">${lang === 'en' ? 'Welcome' : 'Bienvenida'}</div>
        <h2 class="section-heading">${lang === 'en' ? 'Chapters in this book' : 'Capítulos del recetario'}</h2>
        <p class="section-lead">${lang === 'en' ? 'Select any chapter below to start cooking.' : 'Elige cualquier capítulo para empezar a cocinar.'}</p>
        <div class="cover-chapters-preview">${chButtons}</div>
        <div class="page-folio"><span>Manu’s Kitchen en casa</span><span>p. 1</span></div>
      </div>
    `;
    document.getElementById('openBookBtn').addEventListener('click', () => navigateTo(1));
    bookSpread.querySelectorAll('[data-cover-ch]').forEach((btn) => {
      btn.addEventListener('click', () => navigateToNavKey(`chapter:${btn.dataset.coverCh}`));
    });
  }

  function renderIndex(pages) {
    const filtered = getFilteredRecipes();
    const leftChapters = chapters.slice(0, 2);
    const rightChapters = chapters.slice(2, 4);

    const renderGroup = (ch) => {
      const items = filtered.filter((r) => r.category === ch.id);
      const rows = items.length
        ? items
            .map((r) => {
              const pNum = pages.findIndex((p) => p.type === 'recipe' && p.recipe.id === r.id) + 1;
              return `
                <li class="index-item" data-recipe-id="${escapeHtml(r.id)}">
                  <span class="index-item-title">${r.favorite ? '♥ ' : ''}${escapeHtml(getRecipeText(r, 'title'))}</span>
                  <span class="index-item-dots"></span>
                  <span class="index-item-time">${r.prepMinutes} min · p. ${pNum}</span>
                </li>
              `;
            })
            .join('')
        : `<li class="index-item"><span class="index-item-time">—</span></li>`;

      return `
        <div class="index-group">
          <button type="button" class="index-chapter-btn" data-chapter="${ch.id}">
            ${escapeHtml(getChapterText(ch, 'number'))} · ${escapeHtml(getChapterText(ch, 'title'))}
          </button>
          <ul class="index-list">${rows}</ul>
        </div>
      `;
    };

    bookSpread.innerHTML = `
      <div class="book-page book-page--left">
        <h2 class="section-heading">${t('indexTitle')}</h2>
        <p class="section-lead">${onlyFavorites ? t('indexFavLead') : t('indexLead')}</p>
        ${leftChapters.map(renderGroup).join('')}
        <div class="page-folio"><span>Manu’s Kitchen en casa</span><span>p. 2</span></div>
      </div>
      <div class="book-page book-page--alt">
        <h2 class="section-heading">${t('indexRightTitle')}</h2>
        <p class="section-lead">${t('indexRightLead')}</p>
        ${rightChapters.map(renderGroup).join('')}
        <div class="page-folio"><span>${t('navIndex')}</span><span>p. 3</span></div>
      </div>
    `;

    bookSpread.querySelectorAll('[data-chapter]').forEach((btn) => {
      btn.addEventListener('click', () => navigateToNavKey(`chapter:${btn.dataset.chapter}`));
    });
    bookSpread.querySelectorAll('[data-recipe-id]').forEach((item) => {
      item.addEventListener('click', () => navigateToRecipeId(item.dataset.recipeId));
    });
  }

  function renderChapterIntro(page, pageNum) {
    const { chapter, recipes: chRecipes } = page;
    const cardsHtml = chRecipes.length
      ? chRecipes
          .map(
            (r) => `
            <button type="button" class="chapter-recipe-card" data-recipe-id="${escapeHtml(r.id)}">
              <div>
                <h3 class="chapter-card-title">${escapeHtml(getRecipeText(r, 'title'))}</h3>
                <span class="chapter-card-meta">${r.prepMinutes} min · ${r.servings} ${t('servings').toLowerCase()}</span>
              </div>
              <span aria-hidden="true">${t('openWord')}</span>
            </button>
          `
          )
          .join('')
      : `<p class="section-lead">—</p>`;

    bookSpread.innerHTML = `
      <div class="book-page book-page--left cover-left">
        <div class="cover-frame">
          <div class="chapter-badge">${escapeHtml(getChapterText(chapter, 'number'))}</div>
          <h2 class="chapter-title-xl">${escapeHtml(getChapterText(chapter, 'title'))}</h2>
          <p class="section-lead" style="max-width:34ch;">${escapeHtml(getChapterText(chapter, 'subtitle'))}</p>
          <div class="cover-divider"></div>
          <p class="chapter-quote">${escapeHtml(getChapterText(chapter, 'accentNote'))}</p>
        </div>
      </div>
      <div class="book-page">
        <div class="editorial-photo-wrap editorial-photo-wrap--recipe">
          <img class="editorial-photo" src="${escapeHtml(chapter.image)}" alt="${escapeHtml(getChapterText(chapter, 'title'))}">
        </div>
        <h3 class="subsection-title subsection-title--rule">${t('chapterRecipes')}</h3>
        <div class="chapter-recipe-cards">${cardsHtml}</div>
        <div class="page-folio"><span>${escapeHtml(getChapterText(chapter, 'title'))}</span><span>p. ${pageNum}</span></div>
      </div>
    `;

    bookSpread.querySelectorAll('[data-recipe-id]').forEach((btn) => {
      btn.addEventListener('click', () => navigateToRecipeId(btn.dataset.recipeId));
    });
  }

  function renderIngredientGroup(list, recipeId, prefix, unitMode) {
    if (!list || !list.length) return '';
    const recipeChecks = checkedMap[recipeId] || {};
    return list
      .map((ing, idx) => {
        const key = `${prefix}-${idx}`;
        const checked = !!recipeChecks[key];
        const conv = convertIngredient(ing, unitMode, currentScaleFactor);
        return `
          <li class="ingredient-item">
            <label>
              <input type="checkbox" class="ingredient-checkbox" data-ing-key="${key}" ${checked ? 'checked' : ''}>
              <span class="ingredient-text">
                ${conv.amount ? `<span class="ingredient-qty">${conv.amount} ${escapeHtml(conv.unit)}</span> ` : ''}${escapeHtml(ing.name)}
              </span>
            </label>
          </li>
        `;
      })
      .join('');
  }

  function renderRecipe(recipe, chapter, pageNum) {
    const scaledServings = Math.max(1, Math.round(recipe.servings * currentScaleFactor));
    const nutri = recipe.nutrition || { kcal: 0, protein: 0, carbs: 0, fat: 0 };
    const tags = Array.isArray(recipe.tags) ? recipe.tags : [];
    const dryList = recipe.dryIngredients || recipe.ingredients || [];
    const liquidList = recipe.liquidIngredients || [];

    const stepsArr = lang === 'en' && Array.isArray(recipe.steps_en) ? recipe.steps_en : recipe.steps;
    const stepsHtml = stepsArr
      .map(
        (step, idx) => `
        <li class="step-item ${activeStepIndex === idx ? 'is-active' : ''}" data-step-idx="${idx}">
          <span>${escapeHtml(step)}</span>
        </li>
      `
      )
      .join('');

    const mediaList =
      Array.isArray(recipe.media) && recipe.media.length
        ? recipe.media
        : [{ type: recipe.mediaType || 'image', src: recipe.image || chapter.image || 'assets/cover-bow.jpg' }];
    if (currentMediaIndex >= mediaList.length) currentMediaIndex = 0;
    const activeMedia = mediaList[currentMediaIndex];
    const isVideo =
      activeMedia.type === 'video' ||
      /\.(mp4|webm)$/i.test(activeMedia.src) ||
      activeMedia.src.startsWith('data:video');
    const mediaElementHtml = isVideo
      ? `<video class="editorial-photo" src="${escapeHtml(activeMedia.src)}" autoplay loop muted playsinline controls></video>`
      : `<img class="editorial-photo" src="${escapeHtml(activeMedia.src)}" alt="${escapeHtml(getRecipeText(recipe, 'title'))}" style="${getPhotoInlineStyle(recipe)}">`;
    const carouselControlsHtml =
      mediaList.length > 1
        ? `
        <button type="button" class="carousel-btn carousel-btn--prev" id="carouselPrevBtn" aria-label="Anterior">‹</button>
        <button type="button" class="carousel-btn carousel-btn--next" id="carouselNextBtn" aria-label="Siguiente">›</button>
        <div class="carousel-dots">
          ${mediaList
            .map(
              (_, i) =>
                `<button type="button" class="carousel-dot ${i === currentMediaIndex ? 'is-active' : ''}" data-slide="${i}" aria-label="Foto ${i + 1}"></button>`
            )
            .join('')}
        </div>
      `
        : '';
    const mediaHtml = `${mediaElementHtml}${carouselControlsHtml}`;

    const dryUnits = [
      { id: 'original', label: t('unitOriginal') },
      { id: 'g', label: t('unitG') },
      { id: 'cups', label: t('unitCups') },
      { id: 'oz', label: t('unitOz') },
      { id: 'tbsp', label: t('unitTbsp') }
    ];

    const liquidUnits = [
      { id: 'original', label: t('unitOriginal') },
      { id: 'cups', label: t('unitCups') },
      { id: 'ml', label: t('unitMl') },
      { id: 'tbsp', label: t('unitTbsp') }
    ];

    bookSpread.innerHTML = `
      <div class="book-page book-page--left">
        <div class="recipe-header-row">
          <span class="recipe-chapter-tag">${escapeHtml(getChapterText(chapter, 'number'))} · ${escapeHtml(getChapterText(chapter, 'title'))}</span>
          <div class="recipe-actions-inline">
            <button type="button" class="mini-icon-btn ${recipe.favorite ? 'is-fav' : ''}" id="toggleFavBtn" title="${t('favorites')}" aria-label="${t('favorites')}">♥</button>
            ${
              isEditor
                ? `
              <button type="button" class="mini-icon-btn" id="editRecipeBtn" title="Editar" aria-label="Editar">✎</button>
              <button type="button" class="mini-icon-btn" id="deleteRecipeBtn" title="Eliminar" aria-label="Eliminar">✕</button>
            `
                : ''
            }
          </div>
        </div>

        <h2 class="recipe-title">${escapeHtml(getRecipeText(recipe, 'title'))}</h2>
        <p class="recipe-subtitle">${escapeHtml(getRecipeText(recipe, 'subtitle'))}</p>

        ${
          tags.length
            ? `<div class="recipe-tags-row">${tags.map((tag) => `<span class="tag-chip">${escapeHtml(tag)}</span>`).join('')}</div>`
            : ''
        }

        <div class="editorial-photo-wrap editorial-photo-wrap--recipe editorial-photo-wrap--${escapeHtml(recipe.photoStyle?.shape || 'rounded')}">${mediaHtml}</div>

        <div class="recipe-meta-bar">
          <div class="meta-cell">
            <span class="meta-label">${t('time')}</span>
            <span class="meta-value">${recipe.prepMinutes} min</span>
          </div>
          <div class="meta-cell">
            <span class="meta-label">${t('servings')}</span>
            <div class="scaler-controls">
              <button type="button" class="scaler-btn" id="scaleDownBtn" aria-label="-">−</button>
              <span class="meta-value">${scaledServings}</span>
              <button type="button" class="scaler-btn" id="scaleUpBtn" aria-label="+">+</button>
            </div>
          </div>
          <div class="meta-cell">
            <span class="meta-label">${t('difficulty')}</span>
            <span class="meta-value">${escapeHtml(recipe.difficulty)}</span>
          </div>
          <div class="meta-cell">
            <span class="meta-label">${t('method')}</span>
            <span class="meta-value">${escapeHtml(recipe.ovenTemp || '—')}</span>
          </div>
        </div>

        <div class="nutrition-card">
          <div class="nutrition-header">
            <span class="nutrition-title">${t('nutritionTitle')}</span>
          </div>
          <div class="nutrition-grid">
            <div class="nutri-stat"><span class="nutri-val">${nutri.kcal}</span><span class="nutri-lbl">${t('kcal')}</span></div>
            <div class="nutri-stat"><span class="nutri-val">${nutri.protein} g</span><span class="nutri-lbl">${t('protein')}</span></div>
            <div class="nutri-stat"><span class="nutri-val">${nutri.carbs} g</span><span class="nutri-lbl">${t('carbs')}</span></div>
            <div class="nutri-stat"><span class="nutri-val">${nutri.fat} g</span><span class="nutri-lbl">${t('fat')}</span></div>
          </div>
        </div>

        <div class="recipe-left-actions">
          <button type="button" class="pill-btn" id="startTimerBtn">${t('timerBtn')} (${recipe.prepMinutes} min)</button>
          ${recipe.source ? `<span class="recipe-source">${escapeHtml(recipe.source)}</span>` : ''}
        </div>

        <div class="page-folio"><span>Manu’s Kitchen en casa</span><span>p. ${pageNum}</span></div>
      </div>

      <div class="book-page book-page--alt">
        <h3 class="subsection-title subsection-title--rule">${t('ingredientsTitle')}</h3>

        ${
          dryList.length
            ? `
          <div class="ing-group-header">
            <span class="ing-group-label">${t('dryGroup')}</span>
            <div class="unit-pills" role="group" aria-label="Equivalencias secos">
              ${dryUnits
                .map(
                  (u) =>
                    `<button type="button" class="unit-pill ${currentDryUnitMode === u.id ? 'is-active' : ''}" data-dry-unit="${u.id}">${u.label}</button>`
                )
                .join('')}
            </div>
          </div>
          <ul class="ingredients-list">${renderIngredientGroup(dryList, recipe.id, 'dry', currentDryUnitMode)}</ul>
        `
            : ''
        }

        ${
          liquidList.length
            ? `
          <div class="ing-group-header">
            <span class="ing-group-label">${t('liquidGroup')}</span>
            <div class="unit-pills" role="group" aria-label="Equivalencias líquidos">
              ${liquidUnits
                .map(
                  (u) =>
                    `<button type="button" class="unit-pill ${currentLiquidUnitMode === u.id ? 'is-active' : ''}" data-liq-unit="${u.id}">${u.label}</button>`
                )
                .join('')}
            </div>
          </div>
          <ul class="ingredients-list">${renderIngredientGroup(liquidList, recipe.id, 'liq', currentLiquidUnitMode)}</ul>
        `
            : ''
        }

        <h3 class="subsection-title subsection-title--rule">${t('stepsTitle')}</h3>
        <ol class="steps-list">${stepsHtml}</ol>

        ${
          getRecipeText(recipe, 'note')
            ? `
          <div class="marginalia-box">
            <div class="marginalia-label">${t('noteLabel')}</div>
            <p class="marginalia-text">${escapeHtml(getRecipeText(recipe, 'note'))}</p>
          </div>
        `
            : ''
        }
      </div>
    `;

    if (mediaList.length > 1) {
      document.getElementById('carouselPrevBtn').addEventListener('click', () => {
        currentMediaIndex = (currentMediaIndex - 1 + mediaList.length) % mediaList.length;
        renderCurrentPage();
      });
      document.getElementById('carouselNextBtn').addEventListener('click', () => {
        currentMediaIndex = (currentMediaIndex + 1) % mediaList.length;
        renderCurrentPage();
      });
      bookSpread.querySelectorAll('[data-slide]').forEach((dot) => {
        dot.addEventListener('click', () => {
          currentMediaIndex = Number(dot.dataset.slide);
          renderCurrentPage();
        });
      });
    }

    document.getElementById('toggleFavBtn').addEventListener('click', () => {
      recipe.favorite = !recipe.favorite;
      saveJson(STORAGE_KEY, recipes);
      renderCurrentPage();
    });

    if (isEditor) {
      document.getElementById('editRecipeBtn').addEventListener('click', () => openRecipeModal(recipe));
      document.getElementById('deleteRecipeBtn').addEventListener('click', () => {
        if (confirm(`¿Eliminar "${recipe.title}"?`)) {
          recipes = recipes.filter((r) => r.id !== recipe.id);
          saveJson(STORAGE_KEY, recipes);
          navigateTo(1);
        }
      });
    }

    document.getElementById('scaleDownBtn').addEventListener('click', () => {
      const nextServings = Math.max(1, scaledServings - 1);
      currentScaleFactor = nextServings / recipe.servings;
      renderCurrentPage();
    });

    document.getElementById('scaleUpBtn').addEventListener('click', () => {
      const nextServings = scaledServings + 1;
      currentScaleFactor = nextServings / recipe.servings;
      renderCurrentPage();
    });

    bookSpread.querySelectorAll('[data-dry-unit]').forEach((btn) => {
      btn.addEventListener('click', () => {
        currentDryUnitMode = btn.dataset.dryUnit;
        renderCurrentPage();
      });
    });

    bookSpread.querySelectorAll('[data-liq-unit]').forEach((btn) => {
      btn.addEventListener('click', () => {
        currentLiquidUnitMode = btn.dataset.liqUnit;
        renderCurrentPage();
      });
    });

    document.getElementById('startTimerBtn').addEventListener('click', () => {
      startKitchenTimer(getRecipeText(recipe, 'title'), recipe.prepMinutes);
    });

    bookSpread.querySelectorAll('.ingredient-checkbox').forEach((box) => {
      box.addEventListener('change', (e) => {
        const key = e.target.dataset.ingKey;
        if (!checkedMap[recipe.id]) checkedMap[recipe.id] = {};
        checkedMap[recipe.id][key] = e.target.checked;
        saveJson(CHECKS_KEY, checkedMap);
      });
    });

    bookSpread.querySelectorAll('.step-item').forEach((item) => {
      item.addEventListener('click', () => {
        const idx = Number(item.dataset.stepIdx);
        activeStepIndex = activeStepIndex === idx ? null : idx;
        renderCurrentPage();
      });
    });
  }

  // Multi-Recipe Print & Preview
  function buildPrintableHtml(recipeList) {
    return recipeList
      .map((r) => {
        const ch = chapters.find((c) => c.id === r.category);
        const dry = (r.dryIngredients || r.ingredients || [])
          .map((i) => `<li><strong>${i.amount ? formatAmount(i.amount) : ''} ${escapeHtml(i.unit || '')}</strong> ${escapeHtml(i.name)}</li>`)
          .join('');
        const liq = (r.liquidIngredients || [])
          .map((i) => `<li><strong>${i.amount ? formatAmount(i.amount) : ''} ${escapeHtml(i.unit || '')}</strong> ${escapeHtml(i.name)}</li>`)
          .join('');
        const steps = (lang === 'en' && Array.isArray(r.steps_en) ? r.steps_en : r.steps)
          .map((s) => `<li>${escapeHtml(s)}</li>`)
          .join('');
        const img = r.mediaType !== 'video' ? `<img class="print-recipe-img" src="${escapeHtml(r.image || ch?.image || 'assets/cover-bow.jpg')}" alt="">` : '';

        return `
          <article class="print-recipe-page">
            <div style="font-size:0.8rem; color:#6b4c54;">Manu’s Kitchen en casa · ${escapeHtml(ch ? getChapterText(ch, 'title') : '')}</div>
            <h2 style="font-family:Fraunces,Georgia,serif; margin:0.2rem 0 0.35rem; font-size:1.65rem;">${escapeHtml(getRecipeText(r, 'title'))}</h2>
            <p style="margin:0 0 0.65rem; color:#6b4c54;">${escapeHtml(getRecipeText(r, 'subtitle'))}</p>
            <div style="font-size:0.82rem; margin-bottom:0.5rem;">${r.prepMinutes} min · ${r.servings} ${t('servings').toLowerCase()} · ${r.nutrition?.kcal || 0} kcal (${t('nutritionTitle')})</div>
            <div class="print-recipe-grid">
              <div>
                ${img}
                ${dry ? `<h4 style="margin:0.4rem 0 0.2rem;">${t('dryGroup')}</h4><ul style="padding-left:1.1rem; margin:0 0 0.5rem;">${dry}</ul>` : ''}
                ${liq ? `<h4 style="margin:0.4rem 0 0.2rem;">${t('liquidGroup')}</h4><ul style="padding-left:1.1rem; margin:0;">${liq}</ul>` : ''}
              </div>
              <div>
                <h4 style="margin:0 0 0.3rem;">${t('stepsTitle')}</h4>
                <ol style="padding-left:1.15rem; margin:0 0 0.6rem;">${steps}</ol>
                ${getRecipeText(r, 'note') ? `<p style="font-style:italic; color:#a61c3c;">${t('noteLabel')}: ${escapeHtml(getRecipeText(r, 'note'))}</p>` : ''}
              </div>
            </div>
          </article>
        `;
      })
      .join('');
  }

  function renderPrintSelector() {
    const q = printSearchInput.value.trim().toLowerCase();
    const list = recipes.filter((r) => !q || getRecipeText(r, 'title').toLowerCase().includes(q));
    printSelectList.innerHTML = list
      .map((r) => {
        const picked = selectedPrintIds.has(r.id);
        return `
          <div class="print-select-item ${picked ? 'is-picked' : ''}" data-print-id="${escapeHtml(r.id)}">
            <span>${escapeHtml(getRecipeText(r, 'title'))}</span>
            <span style="font-size:0.8rem; font-weight:600;">${picked ? 'Seleccionada' : '+ Incluir'}</span>
          </div>
        `;
      })
      .join('');

    printSelectList.querySelectorAll('[data-print-id]').forEach((row) => {
      row.addEventListener('click', () => {
        const id = row.dataset.printId;
        if (selectedPrintIds.has(id)) selectedPrintIds.delete(id);
        else selectedPrintIds.add(id);
        renderPrintSelector();
        if (!printPreviewBox.hidden) {
          const pickedRecipes = recipes.filter((r) => selectedPrintIds.has(r.id));
          printPreviewBox.innerHTML = buildPrintableHtml(pickedRecipes);
        }
      });
    });
  }

  printBtn.addEventListener('click', () => {
    const pages = buildBookPages();
    const curr = pages[currentPageIndex];
    selectedPrintIds = new Set();
    if (curr && curr.type === 'recipe') selectedPrintIds.add(curr.recipe.id);
    else if (recipes[0]) selectedPrintIds.add(recipes[0].id);

    printSearchInput.value = '';
    printPreviewBox.hidden = true;
    togglePrintPreviewBtn.textContent = t('previewBtn');
    renderPrintSelector();
    printModal.showModal();
  });

  printSearchInput.addEventListener('input', renderPrintSelector);
  closePrintBtn.addEventListener('click', () => printModal.close());

  togglePrintPreviewBtn.addEventListener('click', () => {
    const picked = recipes.filter((r) => selectedPrintIds.has(r.id));
    printPreviewBox.hidden = !printPreviewBox.hidden;
    if (!printPreviewBox.hidden) {
      printPreviewBox.innerHTML = picked.length ? buildPrintableHtml(picked) : '<p>Selecciona al menos una receta.</p>';
      togglePrintPreviewBtn.textContent = t('hidePreviewBtn');
    } else {
      togglePrintPreviewBtn.textContent = t('previewBtn');
    }
  });

  confirmPrintBtn.addEventListener('click', () => {
    const picked = recipes.filter((r) => selectedPrintIds.has(r.id));
    if (!picked.length) return;
    printSheet.innerHTML = buildPrintableHtml(picked);
    printModal.close();
    setTimeout(() => {
      window.focus();
      window.print();
    }, 120);
  });

  // Kitchen Timer
  function formatTimer(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function startKitchenTimer(label, minutes) {
    clearInterval(timerInterval);
    timerTotalSeconds = minutes * 60;
    timerRemainingSeconds = timerTotalSeconds;
    timerRunning = true;
    timerRecipeLabel.textContent = label;
    timerDisplay.textContent = formatTimer(timerRemainingSeconds);
    timerToggleBtn.textContent = 'Pausar';
    floatingTimer.hidden = false;

    timerInterval = setInterval(() => {
      if (!timerRunning) return;
      if (timerRemainingSeconds > 0) {
        timerRemainingSeconds -= 1;
        timerDisplay.textContent = formatTimer(timerRemainingSeconds);
      } else {
        clearInterval(timerInterval);
        timerRunning = false;
        timerToggleBtn.textContent = 'Listo';
      }
    }, 1000);
  }

  timerToggleBtn.addEventListener('click', () => {
    timerRunning = !timerRunning;
    timerToggleBtn.textContent = timerRunning ? 'Pausar' : 'Reanudar';
  });

  timerResetBtn.addEventListener('click', () => {
    timerRemainingSeconds = timerTotalSeconds;
    timerRunning = false;
    timerToggleBtn.textContent = 'Iniciar';
    timerDisplay.textContent = formatTimer(timerRemainingSeconds);
  });

  timerCloseBtn.addEventListener('click', () => {
    clearInterval(timerInterval);
    timerRunning = false;
    floatingTimer.hidden = true;
  });

  // Crop & Frame Studio helpers
  let currentPhotoShape = 'rounded';

  function getPhotoInlineStyle(recipe) {
    const ps = recipe?.photoStyle || { zoom: 1, x: 50, y: 50 };
    const z = Number(ps.zoom) || 1;
    const x = Number(ps.x ?? 50);
    const y = Number(ps.y ?? 50);
    return `object-position: ${x}% ${y}%; transform: scale(${z}); transform-origin: ${x}% ${y}%;`;
  }

  function updateCropPreview() {
    const frame = document.getElementById('cropPreviewFrame');
    const img = document.getElementById('cropPreviewImg');
    const zoom = Number(document.getElementById('cropZoomInput').value) || 1;
    const x = Number(document.getElementById('cropXInput').value);
    const y = Number(document.getElementById('cropYInput').value);

    document.getElementById('cropZoomVal').textContent = `${zoom.toFixed(2).replace(/\.00$/, '.0')}x`;
    document.getElementById('cropXVal').textContent = `${x}%`;
    document.getElementById('cropYVal').textContent = `${y}%`;

    frame.className = `crop-preview-frame crop-shape--${currentPhotoShape}`;
    img.style.objectPosition = `${x}% ${y}%`;
    img.style.transform = `scale(${zoom})`;
    img.style.transformOrigin = `${x}% ${y}%`;
  }

  document.querySelectorAll('#photoShapeChips [data-shape]').forEach((btn) => {
    btn.addEventListener('click', () => {
      currentPhotoShape = btn.dataset.shape;
      document.querySelectorAll('#photoShapeChips [data-shape]').forEach((b) => {
        b.classList.toggle('is-selected', b === btn);
      });
      updateCropPreview();
    });
  });

  ['cropZoomInput', 'cropXInput', 'cropYInput'].forEach((id) => {
    document.getElementById(id).addEventListener('input', updateCropPreview);
  });

  document.getElementById('resetCropBtn').addEventListener('click', () => {
    document.getElementById('cropZoomInput').value = '1';
    document.getElementById('cropXInput').value = '50';
    document.getElementById('cropYInput').value = '50';
    updateCropPreview();
  });

  // Drag inside crop preview stage
  const cropStage = document.getElementById('cropPreviewStage');
  let cropDragging = false;
  let cropStartX = 0;
  let cropStartY = 0;
  let cropStartValX = 50;
  let cropStartValY = 50;

  cropStage.addEventListener('pointerdown', (e) => {
    cropDragging = true;
    cropStartX = e.clientX;
    cropStartY = e.clientY;
    cropStartValX = Number(document.getElementById('cropXInput').value);
    cropStartValY = Number(document.getElementById('cropYInput').value);
    cropStage.setPointerCapture(e.pointerId);
  });

  cropStage.addEventListener('pointermove', (e) => {
    if (!cropDragging) return;
    const dx = e.clientX - cropStartX;
    const dy = e.clientY - cropStartY;
    const nextX = Math.max(0, Math.min(100, Math.round(cropStartValX - dx * 0.45)));
    const nextY = Math.max(0, Math.min(100, Math.round(cropStartValY - dy * 0.45)));
    document.getElementById('cropXInput').value = String(nextX);
    document.getElementById('cropYInput').value = String(nextY);
    updateCropPreview();
  });

  cropStage.addEventListener('pointerup', () => {
    cropDragging = false;
  });

  // Add / Edit Recipe Modal (Editor Only)
  recipeMediaFileInput.addEventListener('change', (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    const queueInfo = document.getElementById('mediaQueueInfo');
    files.forEach((file) => {
      const mType = file.type.startsWith('video/') ? 'video' : 'image';
      const reader = new FileReader();
      reader.onload = () => {
        const dataUrl = String(reader.result || '');
        uploadedMediaItems.push({ type: mType, src: dataUrl });
        if (mType === 'image' && uploadedMediaItems.length === 1) {
          document.getElementById('cropPreviewImg').src = dataUrl;
        }
        if (queueInfo) {
          queueInfo.textContent = `${uploadedMediaItems.length} archivo(s) listos para el carrusel.`;
        }
      };
      reader.readAsDataURL(file);
    });
  });

  function parseIngLines(text) {
    return text
      .split('\n')
      .filter((l) => l.trim())
      .map((line) => {
        const parts = line.split('|').map((p) => p.trim());
        if (parts.length >= 3) {
          return { amount: parseFloat(parts[0]) || 0, unit: parts[1], name: parts.slice(2).join(' ') };
        }
        return { amount: 0, unit: '', name: line.trim() };
      });
  }

  function openRecipeModal(existing = null) {
    uploadedMediaItems = [];
    recipeMediaFileInput.value = '';
    const queueInfo = document.getElementById('mediaQueueInfo');
    if (queueInfo) queueInfo.textContent = '';
    document.getElementById('recipeIdInput').value = existing ? existing.id : '';
    document.getElementById('recipeTitleInput').value = existing ? existing.title : '';
    document.getElementById('recipeCategoryInput').value = existing ? existing.category : 'postres';
    document.getElementById('recipeSubtitleInput').value = existing ? existing.subtitle : '';
    document.getElementById('recipePrepInput').value = existing ? existing.prepMinutes : 35;
    document.getElementById('recipeServingsInput').value = existing ? existing.servings : 6;
    document.getElementById('recipeDifficultyInput').value = existing ? existing.difficulty : 'Media';
    document.getElementById('recipeTempInput').value = existing ? existing.ovenTemp || '' : '';
    document.getElementById('recipeTagsInput').value = existing && Array.isArray(existing.tags) ? existing.tags.join(', ') : '';
    document.getElementById('recipeSourceInput').value = existing ? existing.source || '' : 'Manu’s Kitchen en casa';
    document.getElementById('recipeKcalInput').value = existing?.nutrition?.kcal ?? 320;
    document.getElementById('recipeProteinInput').value = existing?.nutrition?.protein ?? 6;
    document.getElementById('recipeCarbsInput').value = existing?.nutrition?.carbs ?? 38;
    document.getElementById('recipeFatInput').value = existing?.nutrition?.fat ?? 15;
    const existingUrls = existing && Array.isArray(existing.media)
      ? existing.media.map((m) => m.src).filter((s) => s.startsWith('http'))
      : [];
    document.getElementById('recipeMediaUrlsInput').value = existingUrls.join('\n');
    document.getElementById('recipeNoteInput').value = existing ? existing.note || '' : '';

    // Load Crop & Shape
    const ps = existing?.photoStyle || { shape: 'rounded', zoom: 1, x: 50, y: 50 };
    currentPhotoShape = ps.shape || 'rounded';
    document.querySelectorAll('#photoShapeChips [data-shape]').forEach((b) => {
      b.classList.toggle('is-selected', b.dataset.shape === currentPhotoShape);
    });
    document.getElementById('cropZoomInput').value = String(ps.zoom ?? 1);
    document.getElementById('cropXInput').value = String(ps.x ?? 50);
    document.getElementById('cropYInput').value = String(ps.y ?? 50);
    document.getElementById('cropPreviewImg').src = existing?.image || 'assets/real-torta-1.jpg';
    updateCropPreview();

    const dryArr = existing ? existing.dryIngredients || existing.ingredients || [] : [];
    const liqArr = existing ? existing.liquidIngredients || [] : [];
    document.getElementById('recipeDryIngredientsInput').value = dryArr
      .map((i) => `${i.amount || ''} | ${i.unit || ''} | ${i.name}`)
      .join('\n');
    document.getElementById('recipeLiquidIngredientsInput').value = liqArr
      .map((i) => `${i.amount || ''} | ${i.unit || ''} | ${i.name}`)
      .join('\n');
    document.getElementById('recipeStepsInput').value = existing ? existing.steps.join('\n') : '';

    modalTitle.textContent = existing ? 'Editar receta' : 'Agregar nueva receta';
    recipeModal.showModal();
  }

  recipeForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const id = document.getElementById('recipeIdInput').value.trim();
    const category = document.getElementById('recipeCategoryInput').value;
    const chapter = chapters.find((c) => c.id === category);
    const existing = id ? recipes.find((r) => r.id === id) : null;

    const urlItems = document
      .getElementById('recipeMediaUrlsInput')
      .value.split('\n')
      .map((u) => u.trim())
      .filter(Boolean)
      .map((u) => ({ type: /\.(mp4|webm)$/i.test(u) ? 'video' : 'image', src: u }));

    const combinedMedia = [...uploadedMediaItems, ...urlItems];
    const finalMediaList = combinedMedia.length
      ? combinedMedia
      : existing?.media && existing.media.length
      ? existing.media
      : [{ type: 'image', src: existing?.image || (chapter ? chapter.image : 'assets/real-torta-1.jpg') }];

    const primaryMedia = finalMediaList[0];

    const payload = {
      id: id || `rec-${Date.now()}`,
      category,
      title: document.getElementById('recipeTitleInput').value.trim(),
      subtitle: document.getElementById('recipeSubtitleInput').value.trim(),
      prepMinutes: Number(document.getElementById('recipePrepInput').value) || 30,
      servings: Number(document.getElementById('recipeServingsInput').value) || 4,
      difficulty: document.getElementById('recipeDifficultyInput').value,
      ovenTemp: document.getElementById('recipeTempInput').value.trim(),
      tags: document
        .getElementById('recipeTagsInput')
        .value.split(',')
        .map((x) => x.trim())
        .filter(Boolean),
      source: document.getElementById('recipeSourceInput').value.trim(),
      nutrition: {
        kcal: Number(document.getElementById('recipeKcalInput').value) || 0,
        protein: Number(document.getElementById('recipeProteinInput').value) || 0,
        carbs: Number(document.getElementById('recipeCarbsInput').value) || 0,
        fat: Number(document.getElementById('recipeFatInput').value) || 0
      },
      mediaType: primaryMedia.type,
      image: primaryMedia.src,
      media: finalMediaList,
      photoStyle: {
        shape: currentPhotoShape,
        zoom: Number(document.getElementById('cropZoomInput').value) || 1,
        x: Number(document.getElementById('cropXInput').value),
        y: Number(document.getElementById('cropYInput').value)
      },
      favorite: existing ? existing.favorite : false,
      dryIngredients: parseIngLines(document.getElementById('recipeDryIngredientsInput').value),
      liquidIngredients: parseIngLines(document.getElementById('recipeLiquidIngredientsInput').value),
      steps: document
        .getElementById('recipeStepsInput')
        .value.split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      note: document.getElementById('recipeNoteInput').value.trim()
    };

    if (id) recipes = recipes.map((r) => (r.id === id ? payload : r));
    else recipes.push(payload);

    saveJson(STORAGE_KEY, recipes);
    recipeModal.close();
    navigateToRecipeId(payload.id);
  });

  openAddModalBtn.addEventListener('click', () => openRecipeModal(null));
  closeModalBtn.addEventListener('click', () => recipeModal.close());
  cancelModalBtn.addEventListener('click', () => recipeModal.close());

  // Search
  searchInput.addEventListener('input', () => {
    const q = searchInput.value.trim().toLowerCase();
    if (!q) {
      searchResults.hidden = true;
      return;
    }
    const matches = recipes.filter(
      (r) =>
        getRecipeText(r, 'title').toLowerCase().includes(q) ||
        getRecipeText(r, 'subtitle').toLowerCase().includes(q) ||
        (r.dryIngredients || []).some((i) => i.name.toLowerCase().includes(q)) ||
        (r.liquidIngredients || []).some((i) => i.name.toLowerCase().includes(q))
    );

    searchResults.innerHTML = matches.length
      ? matches
          .map((r) => {
            const ch = chapters.find((c) => c.id === r.category);
            return `
              <button type="button" class="search-result-item" data-recipe-id="${escapeHtml(r.id)}">
                <span class="search-result-title">${escapeHtml(getRecipeText(r, 'title'))}</span>
                <span class="search-result-meta">${ch ? escapeHtml(getChapterText(ch, 'title')) : ''} · ${r.prepMinutes} min</span>
              </button>
            `;
          })
          .join('')
      : `<div class="search-result-item"><span class="search-result-meta">—</span></div>`;
    searchResults.hidden = false;

    searchResults.querySelectorAll('[data-recipe-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        searchResults.hidden = true;
        searchInput.value = '';
        navigateToRecipeId(btn.dataset.recipeId);
      });
    });
  });

  document.addEventListener('click', (e) => {
    if (!searchResults.contains(e.target) && e.target !== searchInput) {
      searchResults.hidden = true;
    }
  });

  // Navigation events
  ribbonTabs.forEach((tab) => tab.addEventListener('click', () => navigateToNavKey(tab.dataset.nav)));
  prevPageBtn.addEventListener('click', () => navigateTo(currentPageIndex - 1));
  nextPageBtn.addEventListener('click', () => navigateTo(currentPageIndex + 1));
  goCoverBtn.addEventListener('click', () => navigateTo(0));

  favFilterBtn.addEventListener('click', () => {
    onlyFavorites = !onlyFavorites;
    favFilterBtn.setAttribute('aria-pressed', String(onlyFavorites));
    navigateTo(1);
  });

  document.addEventListener('keydown', (e) => {
    if (recipeModal.open || printModal.open || notifyModal.open || editorModal.open || paletteModal.open) return;
    if (document.activeElement === searchInput) return;
    if (e.key === 'ArrowRight') navigateTo(currentPageIndex + 1);
    if (e.key === 'ArrowLeft') navigateTo(currentPageIndex - 1);
  });

  // Initial sync
  syncEditorUI();
  applyLanguage();
})();
