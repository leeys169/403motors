$(function () {

    // ======== 헤더 =======================================================
    const $header = $(".site-header");
    const $allSub = $(".sub-menu");
    const $dropBg = $(".header-drop-bg");

    // 헤더 클릭 시 전체 서브메뉴 토글
    $header.on("click", function (e) {
        // gnb 영역이 아닌 곳을 클릭했으면 무시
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


    $('.filter-head').on('click', function () {
        $(this).toggleClass('closed');
        $(this).next('.filter-body').slideToggle(300);
    });


    const itemsPerPage = 9;
    const $cards = $('.car-wrap .car-card');
    const $pageBtns = $('.page-btn');

    $cards.hide();
    $cards.slice(0, itemsPerPage).show();

    $pageBtns.on('click', function () {
        $pageBtns.removeClass('active');
        $(this).addClass('active');

        const pageNum = $(this).data('page');
        const start = (pageNum - 1) * itemsPerPage;
        const end = start + itemsPerPage;

        $cards.hide();
        $cards.slice(start, end).fadeIn(300);
    });

});
