// ========헤더=======================================================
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






    $(function(){

        // 처음 상태
        $(".on-event").show();
        $(".end-event").hide();

        // 진행중 이벤트 클릭
        $(".topBtn p").eq(0).click(function(){
            $(".on-event").show();
            $(".end-event").hide();

            $(this).css("color","#FF6D00");
            $(".topBtn p").eq(1).css("color","#fff");
        });

        // 종료된 이벤트 클릭
        $(".topBtn p").eq(1).click(function(){
            $(".on-event").hide();
            $(".end-event").show();

            $(this).css("color","#FF6D00");
            $(".topBtn p").eq(0).css("color","#fff");
        });

    });