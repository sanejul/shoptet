/* =================================================================
   NAV.JS — poskládá horní řadu navigace dle Figmy.
   Shoptet má logo a košík v samostatném #header řádku; design je chce
   v horní liště (.top-navigation-bar) spolu s kontakty a ikonami.
   CSS neumí přesunout prvek do jiného kontejneru → uděláme to zde.

   Mobil (<1024): hamburger vlevo v liště (ne floating / menu-helper).
   Nahrát do správce souborů a připojit přes <script src=...> v hlavičce.
   ================================================================= */
(function () {
    function build() {
        var topContainer = document.querySelector('.top-navigation-bar .container');
        if (!topContainer) return;

        var tools = topContainer.querySelector('.top-navigation-tools');
        var logo = document.querySelector('.site-name-wrapper');
        var cart = document.querySelector('.navigation-buttons');
        var hamburger = document.querySelector(
            '.top-navigation-bar a[data-target="navigation"]'
        );

        // Logo doprostřed horní lišty
        if (logo && logo.parentElement !== topContainer) {
            topContainer.appendChild(logo);
        }
        // Košík mezi pravé ikony (na začátek nástrojů)
        if (cart && tools && cart.parentElement !== tools) {
            tools.insertBefore(cart, tools.firstChild);
        }
        // Hamburger jako přímý potomek lišty (vlevo na mobilu; desktop CSS skryje)
        if (hamburger && hamburger.parentElement !== topContainer) {
            topContainer.insertBefore(hamburger, topContainer.firstChild);
        }

        document.documentElement.classList.add('hn-nav-ready');
        neutralizeMenuHelper();
    }

    /* Shoptet menu-helper při úzkém desktopu „splítne" položky (class splitted
       + visibility:hidden) a ukáže floating „Více" hamburger. My helper
       nepoužíváme — položky vrátíme a helper držíme pryč. */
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

    var helperTimer;
    function scheduleNeutralize() {
        clearTimeout(helperTimer);
        helperTimer = setTimeout(neutralizeMenuHelper, 50);
    }

    if (document.readyState !== 'loading') {
        build();
    } else {
        document.addEventListener('DOMContentLoaded', build);
    }
    window.addEventListener('resize', scheduleNeutralize);
    // Shoptet split běží po loadu / po layoutech
    window.addEventListener('load', function () {
        neutralizeMenuHelper();
        setTimeout(neutralizeMenuHelper, 300);
        setTimeout(neutralizeMenuHelper, 1000);
    });
})();
