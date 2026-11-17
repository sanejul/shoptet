/* =================================================================
   NAV.JS — horní řada dle Figmy + mobilní accordion.
   Shoptet má logo a košík v #header; design je chce v .top-navigation-bar.
   Mobil (<1024): hamburger vlevo; šipka rozbalí podmenu, text odkazuje.
   ================================================================= */
(function () {
    var MQ_DESKTOP = window.matchMedia('(min-width: 1024px)');

    function build() {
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
        if (cart && tools && cart.parentElement !== tools) {
            tools.insertBefore(cart, tools.firstChild);
        }
        if (hamburger && hamburger.parentElement !== topContainer) {
            topContainer.insertBefore(hamburger, topContainer.firstChild);
        }

        document.documentElement.classList.add('hn-nav-ready');
        neutralizeMenuHelper();
        setupMobileAccordion();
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
                // Text / zbytek odkazu → jdi na URL, nenech Shoptet rozbalit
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
        }, 50);
    }

    if (document.readyState !== 'loading') {
        build();
    } else {
        document.addEventListener('DOMContentLoaded', build);
    }
    window.addEventListener('resize', scheduleNeutralize);
    window.addEventListener('load', function () {
        neutralizeMenuHelper();
        setupMobileAccordion();
        setTimeout(neutralizeMenuHelper, 300);
        setTimeout(setupMobileAccordion, 300);
        setTimeout(neutralizeMenuHelper, 1000);
    });
})();
