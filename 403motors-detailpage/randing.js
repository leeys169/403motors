document.addEventListener('DOMContentLoaded', () => {
    // ==============================
    // 섹션 수집
    // ==============================

    // 실제 섹션들 (clone 제외)
    const realSections = document.querySelectorAll('.car:not(.clone)');

    // 맨 아래에 있는 가짜 첫 섹션
    const cloneFirst = document.querySelector('.clone-first');

    // 맨 위에 있는 가짜 마지막 섹션
    const cloneLast = document.querySelector('.clone-last');

    // clone 포함 전체 섹션
    const sections = document.querySelectorAll('.car');

    // 각 섹션의 스크롤 UI
    const scrollUIs = document.querySelectorAll('.car .scroll');

    // 섹션이 하나도 없으면 실행 중단
    if (!realSections.length) return;

    // 스크롤 애니메이션 시간 (ms)
    const duration = 1200;

    /*
        ⭐ clone 포함 index 구조
        [0] clone-last
        [1] real 1
        [2] real 2
        ...
        [n] real last
        [n+1] clone-first
    */
    let currentIndex = 1; // 시작은 진짜 첫 섹션

    let isScrolling = false; // 스크롤 중복 방지용
    let wheelTimeout = null; // 휠 연속 입력 제어용

    // ==============================
    // clone 내용 채우기
    // ==============================

    // 가짜 첫 페이지 ← 진짜 첫 섹션 복사
    cloneFirst.innerHTML = realSections[0].innerHTML;

    // 가짜 마지막 페이지 ← 진짜 마지막 섹션 복사
    cloneLast.innerHTML = realSections[realSections.length - 1].innerHTML;

    // 처음 로딩 시 진짜 첫 섹션 위치로 이동
    window.scrollTo(0, sections[currentIndex].offsetTop);

    // ==============================
    // easing 함수 (부드러운 가속/감속)
    // ==============================
    function easeInOutCubic(t) {
        return t < 0.5
            ? 4 * t * t * t
            : 1 - Math.pow(-2 * t + 2, 3) / 2;
    }

    // ==============================
    // scroll UI 제어
    // ==============================

    // 스크롤 UI 숨기기
    function hideScrollUI() {
        scrollUIs.forEach(ui => ui.classList.add('hide'));
    }

    // 스크롤 UI 다시 보이기
    function showScrollUI() {
        scrollUIs.forEach(ui => ui.classList.remove('hide'));
    }

    // ==============================
    // 부드러운 스크롤 애니메이션
    // ==============================
    function smoothScrollTo(targetY, onComplete) {
        const startY = window.scrollY;        // 시작 위치
        const distance = targetY - startY;   // 이동 거리
        let startTime = null;

        function animation(time) {
            if (!startTime) startTime = time;

            // 진행률 (0 ~ 1)
            const progress = Math.min((time - startTime) / duration, 1);

            // easing 적용
            const eased = easeInOutCubic(progress);

            // 스크롤 이동
            window.scrollTo(0, startY + distance * eased);

            if (progress < 1) {
                requestAnimationFrame(animation);
            } else {
                // 스크롤 종료
                isScrolling = false;
                showScrollUI();
                if (onComplete) onComplete();
            }
        }

        requestAnimationFrame(animation);
    }

    // ==============================
    // 섹션 이동 로직 (핵심)
    // ==============================
    function move(direction) {
        if (isScrolling) return;

        isScrolling = true;
        hideScrollUI();

        // 방향에 따라 인덱스 변경
        currentIndex += direction === 'down' ? 1 : -1;

        smoothScrollTo(sections[currentIndex].offsetTop, () => {

            // 🔁 가짜 첫 → 진짜 첫로 순간 이동
            if (sections[currentIndex] === cloneFirst) {
                document.body.classList.add('is-jumping'); // 화면 숨김
                currentIndex = 1;

                requestAnimationFrame(() => {
                    window.scrollTo(0, sections[currentIndex].offsetTop);
                    document.body.classList.remove('is-jumping');
                });
            }

            // 🔁 가짜 마지막 → 진짜 마지막으로 순간 이동
            if (sections[currentIndex] === cloneLast) {
                document.body.classList.add('is-jumping');
                currentIndex = realSections.length;

                requestAnimationFrame(() => {
                    window.scrollTo(0, sections[currentIndex].offsetTop);
                    document.body.classList.remove('is-jumping');
                });
            }
        });
    }

    // ==============================
    // 마우스 휠 이벤트
    // ==============================
    window.addEventListener('wheel', e => {
        e.preventDefault(); // 기본 스크롤 막기

        // 휠 연속 입력 제한
        if (wheelTimeout) return;

        wheelTimeout = setTimeout(() => wheelTimeout = null, 120);

        // 아래로 스크롤
        if (e.deltaY > 0) move('down');

        // 위로 스크롤
        else if (e.deltaY < 0) move('up');

    }, { passive: false });

    // ==============================
    // 키보드 이벤트
    // ==============================
    window.addEventListener('keydown', e => {
        if (isScrolling) return;

        if (e.key === 'ArrowDown') move('down');
        if (e.key === 'ArrowUp') move('up');
    });
});