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


    // 2. 검색 기능 UI (기능은 데모)
    $(".search-wrap").on("submit", function(e){
        e.preventDefault();
        const keyword = $(".search-input").val();
        if(keyword.trim() === ""){
            alert("검색어를 입력해주세요.");
        } else {
            alert("'" + keyword + "' 검색 결과입니다.");
        }
    });

    // 3. 로컬스토리지 리스트 불러오기
    const myCarList = JSON.parse(localStorage.getItem('myCarList')) || [];
    const $container = $(".quote-list-wrap");
    
    // Total 개수 업데이트
    $(".total-badge b").text(myCarList.length);

    // 기존 샘플 비우기
    $container.empty();

    if(myCarList.length === 0) {
        $container.html('<p style="text-align:center; padding:50px; color:#777;">저장된 견적이 없습니다.</p>');
    } else {
        myCarList.forEach(car => {
            const optionSummary = car.options.join(', ');

            // HTML 생성
            // [수정됨] style="..." 부분을 모두 지웠습니다. 이제 CSS 파일이 디자인을 결정합니다.
            let html = `
                <div class="quote-card">
                    <div class="card-left">
                        <div class="thumb-box">
                            <img src="${car.img}" alt="${car.model}"> 
                        </div>
                        <div class="info-box">
                            <span class="info-date">${car.date} 저장됨</span>
                            <h2 class="info-model">${car.model}</h2>
                            <p class="info-trim">
                                옵션 ${car.options.length}개 선택됨
                            </p>
                            <p class="info-options">${optionSummary}</p>
                        </div>
                    </div>
                    <div class="card-right">
                        <div class="price-display">${car.price}</div>
                        <div class="action-btns">
                            <button type="button" class="btn-text" onclick="alert('상세보기 기능 준비중')">상세보기</button>
                            <span style="color:#333">|</span>
                            <button type="button" class="btn-text delete" data-id="${car.id}">삭제</button>
                        </div>
                    </div>
                </div>
            `;
            $container.append(html);
        });
    }

    // 4. 삭제 버튼 기능
    $(document).on("click", ".delete", function(e){
        e.stopPropagation(); 
        if(confirm("정말 삭제하시겠습니까?")){
            const idToDelete = $(this).data("id");
            // 해당 ID만 빼고 다시 저장
            const updatedList = myCarList.filter(car => car.id !== idToDelete);
            localStorage.setItem('myCarList', JSON.stringify(updatedList));
            
            alert("삭제되었습니다.");
            location.reload(); // 새로고침
        }
    });
});