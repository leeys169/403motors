document.addEventListener('DOMContentLoaded', () => {
// 탭 메뉴 부분
    const tabBtns = document.querySelectorAll('.option-menu li');
    const tabConts = document.querySelectorAll('.taboption > li');

    if(tabBtns.length > 0){
        tabBtns[0].classList.add('on');
        tabConts[0].classList.add('on');
    }

    tabBtns.forEach((btn, index) => {
        btn.addEventListener('click', () => {
            tabBtns.forEach(b => b.classList.remove('on'));
            tabConts.forEach(c => c.classList.remove('on'));
            btn.classList.add('on');
            if (tabConts[index]) tabConts[index].classList.add('on');
        });
    });

    // 총금액 부분
    const form = document.getElementById('estimateForm');
    const totalPriceDisplay = document.getElementById('totalPriceDisplay');

    // 기본가격
    const BASE_PRICE = 69300000;

    function updateTotalPrice(){
        let totalPrice = BASE_PRICE;

        //select
        const selects = form.querySelectorAll('select');
        selects.forEach(select => {
            const selectedOption = select.options[select.selectedIndex];
            const price = parseInt(selectedOption.dataset.price) || 0;
            totalPrice += price;
        });

        //check,radio 버튼
        const inputs = form.querySelectorAll('input[type="checkbox"]:checked, input[type="radio"]:checked');
        inputs.forEach(input => {
            const price = parseInt(input.dataset.price) || 0;
            totalPrice += price;
        });


        totalPriceDisplay.innerHTML = `${totalPrice.toLocaleString()}<span>원</span>`;
    }


    form.addEventListener('change', updateTotalPrice);


    updateTotalPrice();

    // 기존 코드(DOMContentLoaded 안쪽) 마지막 부분에 추가하세요

    // [추가] 견적서 보러가기(Submit) 클릭 시 데이터 저장 및 이동 처리
    form.addEventListener('submit', function(e) {
        e.preventDefault(); // 기본 폼 전송 막기

        // 1. 현재 화면의 데이터 수집
        const modelName = document.querySelector('.cars_model').innerText;
        const modelImg = document.querySelector('.model_img img').getAttribute('src'); // 예: images/gv80.png
        const totalPrice = document.getElementById('totalPriceDisplay').innerText;

        // 선택된 옵션들의 텍스트 수집
        let selectedOptions = [];
        
        // (1) Select 박스 값
        const selects = form.querySelectorAll('select');
        selects.forEach(sel => {
            if(sel.value) {
                // "가솔린 2.5 터보 (+0원)" 형태에서 텍스트만 가져옴
                selectedOptions.push(sel.options[sel.selectedIndex].text);
            }
        });

        // (2) Checkbox/Radio 값
        const inputs = form.querySelectorAll('input:checked');
        inputs.forEach(inp => {
            // 체크된 요소의 라벨 텍스트 찾기 (HTML 구조에 따라 다를 수 있음)
            let labelText = "";
            
            // 패키지 옵션 (h4 태그)
            const parentCard = inp.closest('.card-content');
            if(parentCard) {
                labelText = parentCard.querySelector('h4').innerText;
            } 
            // 상세 옵션 (p 태그)
            else {
                const parentChoice = inp.closest('.choice-header');
                if(parentChoice) {
                    labelText = parentChoice.querySelector('p').innerText;
                }
            }
            
            if(labelText) selectedOptions.push(labelText);
        });

        // 2. 저장할 데이터 객체 생성
        const carData = {
            id: Date.now(), // 고유 ID (현재시간)
            date: new Date().toLocaleDateString(), // 오늘 날짜
            model: modelName,
            img: modelImg,
            options: selectedOptions, // 옵션 배열
            price: totalPrice
        };

        // 3. '내 견적 리스트'에 누적 저장 (customlist용)
        let myCarList = JSON.parse(localStorage.getItem('myCarList')) || [];
        myCarList.unshift(carData); // 최신순으로 맨 앞에 추가
        localStorage.setItem('myCarList', JSON.stringify(myCarList));

        // 4. '방금 만든 견적' 임시 저장 (build2용)
        localStorage.setItem('currentCar', JSON.stringify(carData));

        // 5. 페이지 이동 (같은 폴더 내 build2.html로 이동)
        window.location.href = 'build2.html';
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