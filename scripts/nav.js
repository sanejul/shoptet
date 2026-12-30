/* =================================================================
   NAV.JS — horní řada dle Figmy + mobilní accordion.
   Shoptet má logo a košík v #header; design je chce v .top-navigation-bar.
   Mobil (<1024): hamburger vlevo; šipka rozbalí podmenu, text odkazuje.
   Na /kosik/ a ordering-process Shoptet často vynechá cart v tools —
   doplníme odkaz; search/login drží CSS.
   Mobil (<1024): klik na košík jde rovnou na /kosik/, bez overlay náhledu.
   Desktop náhled na hover zůstává.
   Výpis kategorie: filtry přesune pod popis / rozbalovací sekce.
   ================================================================= */
(function () {
    var MQ_DESKTOP = window.matchMedia('(min-width: 1024px)');

    /* Homepage = / or index. Subpages get html.hn-subpage so desktop CSS
       can draw the hairline under the bottom nav row. */
    function isHomepage() {
        var path = (window.location.pathname || '/').replace(/\/+$/, '') || '/';
        if (path === '/' || path === '/index' || path === '/index.php' || path === '/index.html') {
            return true;
        }
        return !!(document.body && document.body.classList.contains('in-index'));
    }

    function markPageKind() {
        var root = document.documentElement;
        if (isHomepage()) {
            root.classList.remove('hn-subpage');
            root.classList.add('hn-homepage');
        } else {
            root.classList.add('hn-subpage');
            root.classList.remove('hn-homepage');
        }
    }

    function build() {
        markPageKind();
        var topContainer = document.querySelector('.top-navigation-bar .container');
        if (!topContainer) return;

        var tools = topContainer.querySelector('.top-navigation-tools');
        var logo = document.querySelector('.site-name-wrapper');
        var cart = document.querySelector('.navigation-buttons');
        var hamburger = document.querySelector(
            '.top-navigation-bar a[data-target="navigation"]'
        );

        if (logo && logo.parentElement !== topContainer) {
            topContainer.appendChild(logo);
        }
        if (tools) {
            ensureTools(tools, cart);
        }
        if (hamburger && hamburger.parentElement !== topContainer) {
            topContainer.insertBefore(hamburger, topContainer.firstChild);
        }

        document.documentElement.classList.add('hn-nav-ready');
        neutralizeMenuHelper();
        setupMobileAccordion();
        setupMobileCartRedirect();
        setupLoginLink();
    }

    /* Ikona účtu vede na stránku přihlášení jako odkaz v kroku 2, na desktopu i mobilu.
       Přihlášený účet (bez data-target) neměníme. */
    function setupLoginLink() {
        var btn = document.querySelector('.top-navigation-tools .top-nav-button-login[data-target="login"]');
        if (btn) {
            btn.removeAttribute('aria-haspopup');
            btn.removeAttribute('aria-controls');
            btn.removeAttribute('aria-expanded');
        }
        if (document.documentElement.dataset.hnLoginLink === '1') return;
        document.documentElement.dataset.hnLoginLink = '1';

        function goToLogin(e) {
            var target = e.target && e.target.closest
                ? e.target.closest('.top-navigation-tools [data-target="login"]')
                : null;
            if (!target) return;
            e.preventDefault();
            e.stopPropagation();
            if (e.stopImmediatePropagation) e.stopImmediatePropagation();
            var loc = window.location;
            if (loc.pathname.replace(/\/+$/, '') === '/login') return;
            var checkoutLink = document.querySelector('#content a.login-button[href*="/login"]');
            window.location.href = checkoutLink
                ? checkoutLink.getAttribute('href')
                : '/login/?backTo=' + encodeURIComponent(loc.pathname + loc.search);
        }

        window.addEventListener('click', goToLogin, true);

        /* Na dotykových zařízeních Shoptet otevírá modal už při touchend. */
        var touchStart = null;
        window.addEventListener('touchstart', function (e) {
            var t = e.touches[0];
            touchStart = t ? [t.clientX, t.clientY] : null;
        }, { capture: true, passive: true });
        window.addEventListener('touchend', function (e) {
            var t = e.changedTouches[0];
            if (!touchStart || !t) return;
            var moved = Math.abs(t.clientX - touchStart[0]) + Math.abs(t.clientY - touchStart[1]);
            touchStart = null;
            if (moved > 10) return;
            goToLogin(e);
        }, true);
        window.addEventListener('keydown', function (e) {
            if (e.key === 'Enter' || e.key === ' ') goToLogin(e);
        }, true);
    }

    /* Shoptet na touch zařízení vždy preventDefault + overlay.
       Pod 1024 přeskočíme náhled a jdeme na stránku košíku. */
    function setupMobileCartRedirect() {
        if (document.documentElement.dataset.hnCartRedirect === '1') return;
        document.documentElement.dataset.hnCartRedirect = '1';

        function goToCart(e) {
            if (MQ_DESKTOP.matches) return;
            var link = e.target && e.target.closest
                ? e.target.closest('a[data-target="cart"], a.hn-cart-link')
                : null;
            if (!link) return;
            var href = link.getAttribute('href');
            if (!href || href === '#') href = '/kosik/';
            e.preventDefault();
            e.stopPropagation();
            if (e.stopImmediatePropagation) e.stopImmediatePropagation();
            if (window.location.pathname.replace(/\/+$/, '') === '/kosik') return;
            window.location.href = href;
        }

        document.addEventListener('click', goToCart, true);
        document.addEventListener('touchend', goToCart, true);
    }

    /* Search + login zůstávají v DOM; cart na košíku často chybí / je prázdný. */
    function ensureTools(tools, cartFromPage) {
        var navButtons = tools.querySelector('.navigation-buttons');
        if (!navButtons && cartFromPage) {
            navButtons = cartFromPage;
        }
        if (!navButtons) {
            navButtons = document.createElement('div');
            navButtons.className = 'navigation-buttons';
        }
        if (navButtons.parentElement !== tools) {
            tools.appendChild(navButtons);
        }

        var cartLink =
            navButtons.querySelector('a[data-target="cart"]') ||
            tools.querySelector('a[data-target="cart"]');
        if (!cartLink) {
            cartLink = document.createElement('a');
            cartLink.href = '/kosik/';
            cartLink.className = 'btn btn-icon cart-count hn-cart-link';
            cartLink.setAttribute('data-target', 'cart');
            cartLink.setAttribute('aria-label', 'Košík');
            cartLink.setAttribute('data-testid', 'cartWidget');
            navButtons.appendChild(cartLink);
        }

        // Pořadí ve flexu řídí CSS order; držme cart ve .navigation-buttons
        if (cartLink.parentElement !== navButtons) {
            navButtons.appendChild(cartLink);
        }
    }

    function neutralizeMenuHelper() {
        var helper = document.querySelector('#header .menu-helper');
        if (helper) {
            helper.setAttribute('hidden', '');
            helper.style.setProperty('display', 'none', 'important');
        }
        var items = document.querySelectorAll('#navigation .menu-level-1 > li.splitted');
        for (var i = 0; i < items.length; i++) {
            items[i].classList.remove('splitted');
            items[i].style.removeProperty('visibility');
        }
    }

    /* Šipka zůstává v <a> (desktop layout). Mobil:
       klik na .submenu-arrow → toggle; klik na text → navigace. */
    function setupMobileAccordion() {
        var list = document.querySelector('#navigation .menu-level-1');
        if (!list) return;

        var items = list.querySelectorAll(':scope > li');
        for (var i = 0; i < items.length; i++) {
            wireAccordionItem(items[i]);
        }
    }

    function wireAccordionItem(li) {
        if (li.dataset.hnAccWired === '1') return;
        var link = li.querySelector(':scope > a');
        var sub = li.querySelector(':scope > ul.menu-level-2');
        if (!link || !sub) return;
        li.dataset.hnAccWired = '1';

        var arrow = link.querySelector('.submenu-arrow');
        if (!arrow) {
            arrow = document.createElement('span');
            arrow.className = 'submenu-arrow';
            link.appendChild(arrow);
        }
        arrow.classList.add('hn-submenu-toggle');
        arrow.setAttribute('role', 'button');
        arrow.setAttribute('tabindex', '0');
        arrow.setAttribute('aria-label', 'Rozbalit podmenu');

        function setOpen(open) {
            if (open) li.classList.add('exp');
            else li.classList.remove('exp');
            link.setAttribute('aria-expanded', open ? 'true' : 'false');
            arrow.setAttribute('aria-expanded', open ? 'true' : 'false');
        }

        function toggle(e) {
            if (MQ_DESKTOP.matches) return;
            if (e) {
                e.preventDefault();
                e.stopPropagation();
                if (e.stopImmediatePropagation) e.stopImmediatePropagation();
            }
            var willOpen = !li.classList.contains('exp');
            var siblings = li.parentElement
                ? li.parentElement.querySelectorAll(':scope > li.exp')
                : [];
            for (var s = 0; s < siblings.length; s++) {
                if (siblings[s] !== li) {
                    siblings[s].classList.remove('exp');
                    var sa = siblings[s].querySelector(':scope > a');
                    if (sa) sa.setAttribute('aria-expanded', 'false');
                }
            }
            setOpen(willOpen);
        }

        arrow.addEventListener('click', toggle);
        arrow.addEventListener('keydown', function (e) {
            if (e.key === 'Enter' || e.key === ' ') toggle(e);
        });

        // Capture: šipka = accordion; text = navigace (zastav Shoptet toggle)
        link.addEventListener(
            'click',
            function (e) {
                if (MQ_DESKTOP.matches) return;
                if (e.target.closest('.submenu-arrow, .hn-submenu-toggle')) {
                    toggle(e);
                    return;
                }
                e.stopPropagation();
            },
            true
        );
    }

    var helperTimer;
    function scheduleNeutralize() {
        clearTimeout(helperTimer);
        helperTimer = setTimeout(function () {
            neutralizeMenuHelper();
            setupMobileAccordion();
            build();
        }, 50);
    }

    /* Košík a rekapitulace: druhý řádek varianty je jeden text „popisek: hodnota“.
       Hodnotu obalíme <strong>, aby šla ztučnit jen ona. */
    function markCartVariantValues() {
        if (!isCheckoutPage()) return;
        markVariantValues('.cart-table .main-link-variant, .order-summary .cart-item-name .main-link-variant');
    }

    function markVariantValues(selector) {
        var nodes = document.querySelectorAll(selector);
        for (var i = 0; i < nodes.length; i++) {
            var el = nodes[i];
            if (el.querySelector('strong')) continue;
            var text = (el.textContent || '').replace(/\s+/g, ' ').trim();
            var cut = text.indexOf(':');
            if (cut < 0) continue;
            var label = text.slice(0, cut + 1);
            var value = text.slice(cut + 1).trim();
            if (!value) continue;
            el.textContent = '';
            el.appendChild(document.createTextNode(label + ' '));
            var strong = document.createElement('strong');
            strong.textContent = value;
            el.appendChild(strong);
        }
    }

    function isCheckoutPage() {
        var body = document.body;
        return !!body && (body.classList.contains('in-kosik') ||
            body.classList.contains('in-krok-1') ||
            body.classList.contains('in-krok-2'));
    }

    /* Košík a objednávka: tlačítka dostanou markup odkazu se šipkou z titulky. */
    var ARROW_BUTTONS = [
        ['.next-step .next-step-forward, .next-step .next-step-finish', 'hn-btn--next'],
        ['.next-step .next-step-back', 'hn-btn--back'],
        ['.discount-coupon button[type="submit"]', 'hn-btn--add'],
        ['.site-msg-custom a[href*="/registrace"]', 'hn-btn--link', 'registrovat se'],
        ['a.login-button', 'hn-btn--link', 'přihlásit se']
    ];

    /* Detail produktu: čtvercová tlačítka dostanou stejný odkaz se šipkou. */
    var PAGE_ARROW_BUTTONS = [
        ['.add-to-cart-button', 'hn-btn--next'],
        ['body.type-detail p[data-testid="productCardDescr"] a[href="#description"]', 'hn-btn--down'],
        ['.prw-button', 'hn-btn--add'],
        ['[data-testid="buttonAddRating"]', 'hn-btn--add'],
        ['[data-testid="buttonSendRating"]', 'hn-btn--next'],
        ['.loadMore__button--ratings', 'hn-btn--add'],
        ['[data-testid="buttonAddComment"]', 'hn-btn--add'],
        ['[data-testid="buttonSendComment"]', 'hn-btn--next'],
        ['body.type-detail a.btn.btn-conversion:not(#continue-order-button)', 'hn-btn--add'],
        ['#formNewsletterWidget button[type="submit"]', 'hn-btn--next'],
        ['.loadMore__button', 'hn-btn--add'],
        ['.goToTop__button', 'hn-btn--up'],
        ['#return-to-top', 'hn-btn--up'],
        ['#formLogin button[type="submit"]', 'hn-btn--next'],
        ['#formLoginIncluded button[type="submit"]', 'hn-btn--next'],
        ['.registration-form button[type="submit"]', 'hn-btn--next'],
        ['#formForgottenPassword button[type="submit"]', 'hn-btn--next'],
        ['.cart-empty .empty-cart-boxes a', 'hn-btn--link'],
        ['a.btn.btn-conversion[href*="hodnoceni-obchodu"]', 'hn-btn--add']
    ];

    function markCheckoutButtons() {
        if (!isCheckoutPage()) return;
        for (var i = 0; i < ARROW_BUTTONS.length; i++) {
            var nodes = document.querySelectorAll('#content ' + ARROW_BUTTONS[i][0].replace(/, /g, ', #content '));
            for (var j = 0; j < nodes.length; j++) {
                markArrowButton(nodes[j], ARROW_BUTTONS[i][1], ARROW_BUTTONS[i][2]);
            }
        }
    }

    function markArrowButton(btn, modifier, text) {
        if (btn.querySelector(':scope > .hn-btn__line')) return;
        var label = document.createElement('span');
        label.className = 'hn-btn__label';
        if (text) {
            btn.textContent = '';
            label.textContent = text;
        }
        while (btn.firstChild) label.appendChild(btn.firstChild);
        var line = document.createElement('span');
        line.className = 'hn-btn__line';
        line.setAttribute('aria-hidden', 'true');
        btn.appendChild(label);
        btn.appendChild(line);
        btn.classList.add('hn-btn', modifier);
    }

    function markPageButtons() {
        for (var i = 0; i < PAGE_ARROW_BUTTONS.length; i++) {
            var nodes = document.querySelectorAll(PAGE_ARROW_BUTTONS[i][0]);
            for (var j = 0; j < nodes.length; j++) {
                markArrowButton(nodes[j], PAGE_ARROW_BUTTONS[i][1], PAGE_ARROW_BUTTONS[i][2]);
                if (nodes[j].id === 'return-to-top' && !nodes[j].getAttribute('aria-label')) {
                    nodes[j].setAttribute('aria-label', 'Nahoru');
                }
            }
        }
        placeReturnTop();
    }

    /* Na úzkém displeji karty hodnocení sahají k pravému okraji. Šipka se
       proto přesune doleva, jen dokud by jinak kartu nebo text protínala. */
    function placeReturnTop() {
        var btn = document.getElementById('return-to-top');
        if (!btn) return;
        if (window.innerWidth >= 1024) {
            btn.classList.remove('hn-return-beside-reviews');
            return;
        }
        var cards = document.querySelectorAll('#hodnoceniobchodu .vote-wrap');
        var bandTop = window.innerHeight - 230;
        var bandBottom = window.innerHeight - 8;
        var hit = false;
        for (var i = 0; i < cards.length; i++) {
            var rect = cards[i].getBoundingClientRect();
            if (rect.width < 2 || rect.height < 2) continue;
            if (rect.bottom > bandTop && rect.top < bandBottom && rect.right > window.innerWidth - 48) {
                hit = true;
                break;
            }
        }
        btn.classList.toggle('hn-return-beside-reviews', hit);
    }

    function watchReturnTop() {
        if (document.documentElement.dataset.hnReturnTop === '1') return;
        document.documentElement.dataset.hnReturnTop = '1';
        var pending = false;
        function schedule() {
            if (pending) return;
            pending = true;
            window.requestAnimationFrame(function () {
                pending = false;
                placeReturnTop();
            });
        }
        window.addEventListener('scroll', schedule, { passive: true });
        window.addEventListener('resize', schedule);
        if (window.MutationObserver) {
            new MutationObserver(schedule).observe(document.body, { childList: true, subtree: true });
        }
    }

    /* Widgety hodnocení a diskuze se dokreslí později, tlačítka označíme znovu. */
    function watchPageButtons() {
        if (!window.MutationObserver) return;
        if (document.documentElement.dataset.hnPageButtons === '1') return;
        document.documentElement.dataset.hnPageButtons = '1';
        var pending = false;
        new MutationObserver(function () {
            if (pending) return;
            pending = true;
            window.requestAnimationFrame(function () {
                pending = false;
                markPageButtons();
            });
        }).observe(document.body, { childList: true, subtree: true });
    }

    /* Náhled košíku se načítá až při najetí a po změně množství se překreslí. */
    function markCartPreview() {
        var btn = document.querySelector('#cart-widget #continue-order-button');
        if (btn) markArrowButton(btn, 'hn-btn--next');
        markVariantValues('#cart-widget .cart-widget-product-variant');
    }

    function watchCartPreview() {
        markCartPreview();
        var host = document.querySelector('.user-action');
        if (!host || !window.MutationObserver) return;
        new MutationObserver(markCartPreview).observe(host, { childList: true, subtree: true });
    }

    /* Shoptet po změně košíku překreslí obsah, markup doplníme znovu. */
    function watchCheckout() {
        if (!isCheckoutPage() || !window.MutationObserver) return;
        var pending = false;
        new MutationObserver(function () {
            if (pending) return;
            pending = true;
            window.requestAnimationFrame(function () {
                pending = false;
                markCartVariantValues();
                markCheckoutButtons();
            });
        }).observe(document.getElementById('content') || document.body, { childList: true, subtree: true });
    }

    function isCategoryListing() {
        return !!(document.body && document.body.classList.contains('type-category'));
    }

    /* Bez .pb-faq má popis stejný styl jako hlavičky rozbalovacích sekcí. */
    function markPlainCategoryDescription() {
        if (!isCategoryListing()) return;
        var perex = document.querySelector('#content .category-perex');
        if (!perex) return;
        if (perex.querySelector('.pb-faq')) {
            perex.classList.remove('hn-plain-description');
        } else {
            perex.classList.add('hn-plain-description');
        }
    }

    /* Filtry žijí v sidebaru; na výpisu patří pod perex.
       Po AJAXu Shoptet někdy vrátí jen #filters, bez .filters-wrapper. */
    function relocateCategoryFilters() {
        if (!isCategoryListing()) return;
        var top = document.querySelector('#content .category-top');
        var perex = top && top.querySelector('.category-perex');
        var filters = document.querySelector('.filters-wrapper') || document.getElementById('filters');
        if (!top || !filters) return;
        if (perex) {
            if (filters.previousElementSibling !== perex || filters.parentNode !== top) {
                perex.parentNode.insertBefore(filters, perex.nextSibling);
            }
        } else if (filters.parentNode !== top) {
            top.appendChild(filters);
        }
        filters.classList.add('hn-category-filters');
        document.body.classList.add('hn-filters-moved');
        var panel = document.getElementById('filters');
        if (panel) {
            panel.style.removeProperty('display');
        }
        var hover = document.getElementById('category-filter-hover');
        if (hover) {
            hover.style.removeProperty('display');
        }
    }

    /* Po AJAXu filtru Shoptet překreslí perex a Pobo už sekce znovu nenaváže.
       Jeden capture listener drží rozbalení i po překreslení, bez dvojího togglu. */
    function setupCategoryFaq() {
        if (!isCategoryListing()) return;
        if (document.documentElement.dataset.hnFaqDelegated === '1') return;
        document.documentElement.dataset.hnFaqDelegated = '1';
        document.addEventListener('click', function (e) {
            if (!isCategoryListing()) return;
            var header = e.target && e.target.closest
                ? e.target.closest('.category-perex .pb-faq__header')
                : null;
            if (!header) return;
            e.preventDefault();
            e.stopPropagation();
            var open = !header.classList.contains('active');
            header.classList.toggle('active', open);
            var content = header.nextElementSibling;
            if (content && content.classList.contains('pb-faq__content')) {
                content.style.display = open ? 'block' : 'none';
            }
        }, true);
    }

    function watchCategoryFilters() {
        if (!isCategoryListing() || !window.MutationObserver) return;
        if (document.documentElement.dataset.hnCategoryFilters === '1') return;
        document.documentElement.dataset.hnCategoryFilters = '1';
        var pending = false;
        new MutationObserver(function () {
            if (pending) return;
            pending = true;
            window.requestAnimationFrame(function () {
                pending = false;
                markPlainCategoryDescription();
                relocateCategoryFilters();
                setupCategoryFaq();
            });
        }).observe(document.body, { childList: true, subtree: true });
    }

    if (document.readyState !== 'loading') {
        markPageKind();
        setupMobileCartRedirect();
        markCartVariantValues();
        markCheckoutButtons();
        watchCheckout();
        watchCartPreview();
        markPageButtons();
        watchPageButtons();
        watchReturnTop();
        markPlainCategoryDescription();
        relocateCategoryFilters();
        setupCategoryFaq();
        watchCategoryFilters();
        build();
    } else {
        document.addEventListener('DOMContentLoaded', function () {
            markPageKind();
            setupMobileCartRedirect();
            markCartVariantValues();
            markCheckoutButtons();
            watchCheckout();
            watchCartPreview();
            markPageButtons();
            watchPageButtons();
            watchReturnTop();
            markPlainCategoryDescription();
            relocateCategoryFilters();
            setupCategoryFaq();
            watchCategoryFilters();
            build();
        });
    }
    window.addEventListener('resize', scheduleNeutralize);
    window.addEventListener('load', function () {
        neutralizeMenuHelper();
        setupMobileAccordion();
        markPlainCategoryDescription();
        relocateCategoryFilters();
        setupCategoryFaq();
        setTimeout(build, 300);
        setTimeout(markCartVariantValues, 300);
        setTimeout(neutralizeMenuHelper, 300);
        setTimeout(setupMobileAccordion, 300);
        setTimeout(markPlainCategoryDescription, 300);
        setTimeout(relocateCategoryFilters, 300);
        setTimeout(setupCategoryFaq, 300);
        setTimeout(markPageButtons, 300);
        setTimeout(placeReturnTop, 300);
        setTimeout(neutralizeMenuHelper, 1000);
        setTimeout(markCartVariantValues, 1000);
        setTimeout(markPlainCategoryDescription, 1000);
        setTimeout(relocateCategoryFilters, 1000);
        setTimeout(setupCategoryFaq, 1000);
        setTimeout(markPageButtons, 1000);
        setTimeout(placeReturnTop, 1000);
    });
})();
