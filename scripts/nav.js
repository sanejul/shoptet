/* =================================================================
   NAV.JS — horní řada dle Figmy + mobilní accordion.
   Shoptet má logo a košík v #header; design je chce v .top-navigation-bar.
   Mobil (<1024): hamburger vlevo; šipka rozbalí podmenu, text odkazuje.
   Na /kosik/ a ordering-process Shoptet často vynechá cart v tools —
   doplníme odkaz; search/login drží CSS.
   Mobil (<1024): klik na košík jde rovnou na /kosik/, bez overlay náhledu.
   Desktop náhled na hover zůstává.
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

    /* Košík: druhý řádek varianty je jeden text „popisek: hodnota“.
       Hodnotu obalíme <strong>, aby šla ztučnit jen ona. */
    function markCartVariantValues() {
        if (!document.body || !document.body.classList.contains('in-kosik')) return;
        var nodes = document.querySelectorAll('.cart-table .main-link-variant');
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

    if (document.readyState !== 'loading') {
        markPageKind();
        setupMobileCartRedirect();
        markCartVariantValues();
        build();
    } else {
        document.addEventListener('DOMContentLoaded', function () {
            markPageKind();
            setupMobileCartRedirect();
            markCartVariantValues();
            build();
        });
    }
    window.addEventListener('resize', scheduleNeutralize);
    window.addEventListener('load', function () {
        neutralizeMenuHelper();
        setupMobileAccordion();
        setTimeout(build, 300);
        setTimeout(markCartVariantValues, 300);
        setTimeout(neutralizeMenuHelper, 300);
        setTimeout(setupMobileAccordion, 300);
        setTimeout(neutralizeMenuHelper, 1000);
        setTimeout(markCartVariantValues, 1000);
    });
})();
