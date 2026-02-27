// ======== 비디오 섹션 =======================================================
// 동영상 섹션에서
// 1) 썸네일 리스트 스크롤
// 2) 커스텀 슬라이드바 드래그
// 3) 썸네일 클릭 시 메인 비디오 변경
// 을 담당하는 코드

$(document).ready(function () {

    const $section = $('.section-video');      // video 전체 섹션
    const $ssum = $section.find('.ssum');         // 썸네일 목록(스크롤되는 영역)
    const $bar = $section.find('.slideBar .bar'); // 커스텀 스크롤바 막대
    const $slideBar = $section.find('.slideBar'); // 스크롤바 전체 영역
    const $mainVideo = $('#mainVideo');            // 메인 비디오 요소

    /* =========================
    드래그 상태 관련 변수
    =========================
    */

    let isDragging = false; // 현재 슬라이드바를 드래그 중인지 여부
    let startY = 0;         // 드래그 시작 시 마우스 Y 좌표
    let startTop = 0;       // 드래그 시작 시 bar의 top 위치


    /* =========================
    초기 로드시 첫 썸네일 상태 설정
    =========================
    - HTML에서 active가 붙어있는 li를 찾아서
    - "지금 재생 중"이라는 표시용 클래스(is-playing) 추가
    */

    $ssum.find('li.active').addClass('is-playing');


    /* =========================
    썸네일 스크롤 → 바 위치 동기화
    =========================
    - 마우스 휠 / 트랙패드로
        썸네일을 스크롤했을 때
    - 슬라이드바(bar)도 같이 움직이게 함
    */

    $ssum.on('scroll', function () {

        // bar를 직접 드래그 중일 때는
        // 이 이벤트가 작동하면 서로 꼬이므로 중단
        if (isDragging) return;

        // 현재 썸네일이 얼마나 스크롤됐는지
        const scrollTop = $ssum.scrollTop();

        // 썸네일이 스크롤될 수 있는 최대 값
        const maxScroll = $ssum.prop('scrollHeight') - $ssum.innerHeight();

        // bar가 움직일 수 있는 최대 top 값
        const maxBarTop = $slideBar.height() - $bar.height();

        // 스크롤 자체가 불가능한 경우(콘텐츠 적을 때) 중단
        if (maxScroll <= 0) return;

        // 썸네일 스크롤 비율 (0 ~ 1)
        const ratio = scrollTop / maxScroll;

        // 비율에 맞게 bar 위치 이동
        $bar.css('top', ratio * maxBarTop + 'px');
    });


    /* =========================
    썸네일 클릭 → 메인 비디오 변경
    =========================
    */

    $ssum.find('li').on('click', function () {

        // 클릭한 썸네일에 연결된 비디오 경로
        const videoPath = $(this).data('video');

        // 실제 video DOM 객체
        const video = $mainVideo[0];

        // video 경로가 있으면
        if (videoPath) {
            // source 태그의 src 변경
            $mainVideo.find('source').attr('src', videoPath);

            // 변경된 영상 다시 로드
            video.load();

            // 자동 재생
            video.play();
        }

        // 모든 썸네일 상태 초기화
        $ssum.find('li')
            .removeClass('active is-playing');

        // 클릭한 썸네일만 활성화 + 재생 표시
        $(this)
            .addClass('active is-playing');
    });


    /* =========================
    슬라이드바 드래그 시작
    =========================
    */

    $bar.on('mousedown', function (e) {

        // 드래그 시작 상태 ON
        isDragging = true;

        // 드래그 시작 시 마우스 Y 좌표 저장
        startY = e.pageY;

        // bar의 현재 top 위치 저장
        startTop = $(this).position().top;

        // 드래그 중 텍스트 선택 방지용 클래스
        $('body').addClass('no-select');

        // 기본 드래그 동작 방지
        e.preventDefault();
    });


    /* =========================
    드래그 중 (마우스 이동)
    =========================
    */

    $(document).on('mousemove', function (e) {

        // 드래그 중이 아니면 아무것도 안 함
        if (!isDragging) return;

        // 드래그한 거리 계산
        const dy = e.pageY - startY;

        // bar가 움직일 수 있는 최대 범위
        const maxBarTop = $slideBar.height() - $bar.height();

        // 새로운 bar 위치 계산
        let newTop = startTop + dy;

        // bar가 영역 밖으로 나가지 않도록 제한
        newTop = Math.max(0, Math.min(newTop, maxBarTop));

        // bar 위치 적용
        $bar.css('top', newTop + 'px');

        // bar 위치 비율 계산 (0 ~ 1)
        const ratio = newTop / maxBarTop;

        // 썸네일 스크롤 최대값
        const maxScroll = $ssum.prop('scrollHeight') - $ssum.innerHeight();

        // bar 이동 비율에 맞춰 썸네일 스크롤
        $ssum.scrollTop(ratio * maxScroll);
    });


    /* =========================
    드래그 종료
    =========================
    */

    $(document).on('mouseup', function () {

        // 드래그 상태 해제
        isDragging = false;

        // 텍스트 선택 방지 클래스 제거
        $('body').removeClass('no-select');
    });
});





// ================= TOP BUTTON ===========================
    document.addEventListener("DOMContentLoaded", () => {
        const topBtn = document.querySelector("#topBtn");
        const mainVisual = document.querySelector(".section-hero");
        // 둘 중 하나라도 없으면 실행 중단 (에러 방지용 안전장치)
        if (!topBtn || !mainVisual) return;
        // 메인 배너 높이의 70% 지점을 기준으로 삼음
        // → 메인 배너가 끝나기 직전 / 두 번째 섹션이 보이기 시작할 때
        const triggerY = mainVisual.offsetHeight * 0.7;

        // 스크롤 할 때마다 실행
        window.addEventListener("scroll", () => {
            // 현재 스크롤 위치가 기준값보다 크면
            if (window.scrollY > triggerY) {
                // TOP 버튼 보이게
                topBtn.classList.add("is-show");
            } else {
                // 다시 메인 영역 근처로 올라가면 숨김
                topBtn.classList.remove("is-show");
            }
        });

        // TOP 버튼 클릭 시
        topBtn.addEventListener("click", () => {
            // 페이지 최상단으로 부드럽게 이동
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    });





// ==================================================
// GSAP & ScrollTrigger 기본 설정
// ==================================================

// GSAP에 스크롤 기반 애니메이션을 가능하게 해주는
// ScrollTrigger 플러그인을 등록
// ⚠️ 이거 안 하면 scrollTrigger 옵션이 전부 무시됨
gsap.registerPlugin(ScrollTrigger);





// ==================================================
// HERO 섹션 : 타이틀을 한 글자씩 등장시키는 효과
// ==================================================

// HERO 섹션의 h1 요소 가져오기
const heroTitle = document.querySelector(".section-hero h1");

// h1이 실제로 존재할 때만 실행 (에러 방지용)
if (heroTitle) {

    // ----------------------------------------------
    // 1️⃣ 텍스트를 한 글자씩 <span>으로 쪼개기
    // ----------------------------------------------

    // h1의 순수 텍스트를 가져와서
    // 한 글자씩 배열로 쪼갠 뒤
    // 각 글자를 <span>으로 감싸서 다시 합침
    const splitText = heroTitle.innerText
        .split("")                       // 문자열 → 글자 배열
        .map(char => 
            `<span>${char === " " ? "&nbsp;" : char}</span>`
            // 공백은 사라지지 않도록 &nbsp; 처리
        )
        .join("");                       // 다시 하나의 문자열로 합침

    // 기존 텍스트를 span 구조로 교체
    heroTitle.innerHTML = splitText;

    // ----------------------------------------------
    // 2️⃣ GSAP 애니메이션
    // ----------------------------------------------

    // 각 span(글자)이
    // 아래에서 위로 올라오면서
    // 순서대로(stagger) 나타남
    gsap.from(".section-hero h1 span", {
        y: 28,                // 아래에서 시작
        opacity: 0,           // 처음엔 안 보이게
        stagger: 0.08,        // 글자 사이 간격
        duration: 0.9,        // 각 글자 애니메이션 시간
        ease: "power3.out"    // 자연스러운 감속
    });
}





// ==================================================
// section-intro : 텍스트 + 자동차 이미지 애니메이션
// ==================================================

// DOM이 완전히 로드된 뒤 실행
document.addEventListener("DOMContentLoaded", () => {

    // ScrollTrigger 다시 한번 등록 (안전용)
    gsap.registerPlugin(ScrollTrigger);

    // intro 섹션 가져오기
    const intro = document.querySelector(".section-intro");

    // intro가 없으면 이 블록 전체 종료
    if (!intro) return;

    // ----------------------------------------------
    // 자동차 이미지 초기 위치 설정
    // ----------------------------------------------

    // 화면에 보이기 전,
    // 살짝 왼쪽에 위치시켜 둠
    gsap.set(".section-intro img", {
        x: -100
    });

    /* ==================================================
    1️⃣ 텍스트 + info 등장 타임라인
    ================================================== */

    // intro 섹션이 화면에 들어올 때 실행될 타임라인
    const tl = gsap.timeline({
        scrollTrigger: {
            trigger: intro,      // 기준 요소
            start: "top 78%",    // 섹션 상단이 화면 78% 지점에 올 때
            once: true           // 한 번만 실행
        }
    });

    // 제목 등장
    tl.from(".section-intro h2", {
        y: 26,
        opacity: 0,
        duration: 0.7,
        ease: "power2.out"
    })

    // 설명 문단 등장 (살짝 겹쳐서)
    .from(".section-intro > .wrap > p", {
        y: 22,
        opacity: 0,
        duration: 0.6,
        ease: "power2.out"
    }, "-=0.2")  // 이전 애니메이션 끝나기 0.2초 전에 시작

    // info 영역 등장
    .from(".section-intro .info", {
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out"
    }, "-=0.2");



    /* ==================================================
    2️⃣ 자동차 이미지 애니메이션
    ================================================== */

    // ----------------------------------------------
    // ① 첫 등장 : "슝" 하고 나타나는 효과 (1회)
    // ----------------------------------------------
    gsap.from(".section-intro img", {
        x: -50,
        opacity: 0,
        duration: 0.9,
        ease: "back.out(1.2)",  // 살짝 튕기는 느낌
        scrollTrigger: {
            trigger: intro,
            start: "top 40%",
            once: true          // 다시 안 반복
        }
    });

    // ----------------------------------------------
    // ② 스크롤에 따라 주행하는 효과 (scrub)
    // ----------------------------------------------
    gsap.to(".section-intro img", {
        x: -1040,               // 오른쪽 → 왼쪽으로 크게 이동
        ease: "none",           // 스크롤이 곧 애니메이션
        scrollTrigger: {
            trigger: intro,
            start: "top 41%",
            end: "bottom 55%",
            scrub: 0.35         // 스크롤과 애니메이션의 부드러운 연결
        }
    });

});





// ==================================================
// section-design : 텍스트 타이핑 + 배경 이미지 줌인
// ==================================================
document.addEventListener("DOMContentLoaded", () => {

    gsap.registerPlugin(ScrollTrigger);

    /* ==================================================
        DESIGN 텍스트 타이핑 효과
    ================================================== */

    // 타이핑될 각 문장 요소들 수집
    const lines = document.querySelectorAll(".section-design .typing .txt");

    // 하나도 없으면 실행 중단
    if (!lines.length) return;

    // ----------------------------------------------
    // 초기 상태 (안 보이게)
    // ----------------------------------------------
    gsap.set(lines, {
        clipPath: "inset(0 100% 0 0)", // 오른쪽에서 가려진 상태
        y: 10,
        opacity: 0
    });

    // DESIGN 섹션 기준 타임라인
    const tl = gsap.timeline({
        scrollTrigger: {
            trigger: ".section-design",
            start: "top 40%",
            once: true
        }
    });

    // 각 줄을 순서대로 애니메이션
    lines.forEach((line, index) => {
        tl.to(line, {
            clipPath: "inset(0 0% 0 0)", // 가림 해제 → 타이핑 느낌
            y: 0,
            opacity: 1,
            duration: 1.3,
            ease: "power3.out"
        }, index === 0 ? 0 : "-=0.35");
        // 첫 줄은 바로 시작
        // 이후 줄들은 살짝 겹쳐서 실행
    });



    /* ==================================================
    DESIGN 배경 이미지 줌인 효과
    ================================================== */

    // 배경 이미지가
    // 살짝 확대된 상태에서
    // 자연스럽게 원래 크기로
    gsap.from(".section-design", {
        backgroundSize: "115%",   // 시작 시 확대
        opacity: 0.85,
        duration: 1.6,
        ease: "power3.out",
        scrollTrigger: {
            trigger: ".section-design",
            start: "top 60%",
            once: true
        }
    });

});





// ==================================================
// section-outro : 마지막 여운 연출
// ==================================================
document.addEventListener("DOMContentLoaded", () => {

    // 아웃트로 전용 타임라인
    const tl = gsap.timeline({
        scrollTrigger: {
            trigger: ".section-outro",
            start: "top 80%",
            once: true
        }
    });

    // 섹션 전체가 위로 올라오며 등장
    tl.from(".section-outro", {
        y: 100,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
    })

    // 제목
    .from(".section-outro h2", {
        y: 20,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
    })

    // 가운데 라인 확장
    .from(".section-outro .line", {
        scaleX: 0,
        transformOrigin: "center",
        duration: 0.5,
        ease: "power2.out"
    }, "-=0.6")

    // 설명 문구
    .from(".section-outro p", {
        y: 14,
        opacity: 0,
        duration: 0.9,
        ease: "power2.out"
    }, "-=0.4");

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