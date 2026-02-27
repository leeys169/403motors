let compareSwiper = null;

// ======== Swiper 초기화 ==========================================
    function initCompareSwiper() {
    const sw = new Swiper(".compare-slider .swiper", {
        slidesPerView: "auto",
        centeredSlides: true,
        speed: 600,

        // ⭐ loop은 3장+creative에서 꼬일 때가 많아서 rewind로 안정화
        loop: false,
        rewind: true,

        effect: "creative",
        creativeEffect: {
        prev: {
            translate: [-120, 40, -200],
            rotate: [0, 0, -12],
            opacity: 0.3,
            scale: 0.9,
        },
        next: {
            translate: [120, -40, -200],
            rotate: [0, 0, 12],
            opacity: 0.3,
            scale: 0.9,
        },
        limitProgress: 3,
        },

        // 클릭/드래그 관련 안정화
        watchSlidesProgress: true,
        simulateTouch: true,
        allowTouchMove: true,
        preventClicks: false,
        preventClicksPropagation: false,
    });

    return sw;
    }

    $(function () {
    const $panel = $(".price-compare-modal");
    const $searchBtn = $(".search-icon");
    const $searchInput = $(".compare-search input");

    function openPanel() {
        $panel.addClass("is-open");

        if (!compareSwiper) {
        compareSwiper = initCompareSwiper();
        }

        // 레이아웃 한번 더 반영
        requestAnimationFrame(() => compareSwiper.update());
    }

    // 검색 아이콘 클릭
    $searchBtn.on("click", function () {
        openPanel();
    });

    // Enter 입력
    $searchInput.on("keydown", function (e) {
        if (e.key === "Enter") {
        e.preventDefault();
        openPanel();
        }
    });

    // ⭐⭐ 핵심: 버튼 클릭을 Swiper에 직접 연결 (navigation 안 믿고 강제)
    $(document).on("click", ".compare-slider .slider-next", function (e) {
        e.preventDefault();
        e.stopPropagation();
        if (compareSwiper) compareSwiper.slideNext();
    });

    $(document).on("click", ".compare-slider .slider-prev", function (e) {
        e.preventDefault();
        e.stopPropagation();
        if (compareSwiper) compareSwiper.slidePrev();
    });
});


$(function () {
    const $header = $(".site-header");
    const $allSub = $(".sub-menu");
    const $dropBg = $(".header-drop-bg");

    // 헤더 클릭 시 전체 서브메뉴 토글
    $header.on("click", function (e) {
        // 링크 클릭은 막지 않으려면 gnb 영역만 제한
        if (!$(e.target).closest(".gnb").length) return;

        if ($allSub.is(":visible")) {
            $allSub.stop().slideUp(350);
            $dropBg.stop().slideUp(350);
        } else {
            $allSub.stop().slideDown(350);
            $dropBg.stop().slideDown(350);
        }
    });

    // 바깥 클릭하면 닫기
    $(document).on("click", function (e) {
        if (!$(e.target).closest(".site-header").length) {
            $allSub.stop().slideUp(200);
            $dropBg.stop().slideUp(200);
        }
    });
});