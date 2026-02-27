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

    $(function () {
    // ... (기존 헤더/GNB 관련 코드는 유지) ...

    // [추가] 로컬스토리지에서 방금 만든 견적 데이터 가져오기
    const currentCar = JSON.parse(localStorage.getItem('currentCar'));
    
    if(currentCar) {
        // 1. 모델명과 이미지 변경
        $(".car-name").text(currentCar.model);
        // 주의: build.html에서 저장한 이미지 경로가 build2.html에서도 유효해야 함
        $(".car-body img").attr("src", currentCar.img);

        // 2. 옵션 리스트 초기화 후 다시 그리기
        const $estimateList = $(".estimate");
        $estimateList.empty(); // 기존 html의 가짜 데이터 비우기

        // 저장된 옵션 하나씩 추가
        currentCar.options.forEach(opt => {
            $estimateList.append(`<li>+ ${opt}</li>`);
        });

        // 3. 가격 정보 업데이트
        // (간단히 총액만 업데이트하는 예시, 필요시 세부 가격 로직 추가 가능)
        $(".estimate-tit li:last-child strong").text(currentCar.price);
        
        // 상세 가격 부분도 텍스트만 맞춰줌 (데이터가 부족하므로 총액으로 통일 예시)
        // 실제로는 build.js에서 기본가/옵션가/할인가를 따로 저장해서 가져오는 것이 좋음
        $(".estimate-tit li:nth-child(2) strong").text("포함"); 
        $(".estimate-tit li:nth-child(1) strong").text(currentCar.price);
    } else {
        alert("생성된 견적 정보가 없습니다.");
    }
});
});
