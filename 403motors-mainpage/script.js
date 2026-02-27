// ========헤더=======================================================

//※※※ 클릭 했을 때 ※※※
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


// ※※※ 호버했을 때 ※※※
// $(function () {
//     const $header = $(".site-header");
//     const $allSub = $(".sub-menu");
//     const $dropBg = $(".header-drop-bg");

//     $header.on("mouseenter", function () {
//         $allSub.stop(true, true).slideDown(300);
//         $dropBg.stop(true, true).slideDown(300);
//     });

//     $header.on("mouseleave", function () {
//         $allSub.stop(true, true).slideUp(200);
//         $dropBg.stop(true, true).slideUp(200);
//     });
// });

// ===============메인배너=======================================================
document.addEventListener("DOMContentLoaded", () => {

    // 슬라이드 데이터
    const slides = document.querySelectorAll("#mainVisual .bg-slide");
    // 실제 화면에 보여지는 레이어 2개
    const current = document.querySelector("#mainVisual .current");
    const next = document.querySelector("#mainVisual .next");
    // 텍스트
    const heroSub = document.querySelector("#mainVisual .hero-sub");
    const heroTitle = document.querySelector("#mainVisual .hero-title");
    // 메인배너 전체
    const mainVisual = document.querySelector("#mainVisual");

    // 슬라이드가 없으면 실행 중단 (에러x)
    if (!slides.length) return;

    let index = 0;
    // 애니메이션 중인지 여부
    // → 중복 실행 방지용
    let isAnimating = false;
    // 자동슬라이드 타이머
    let autoTimer = null;

    // 기본 노출 시간 (이미지)
    const IMAGE_DELAY = 5000;
    // 영상 노출 시간
    const VIDEO_DELAY = 5500;

    // 텍스트 애니메이션 
    function hideText() {
        heroSub.style.opacity = 0;
        heroTitle.style.opacity = 0;
        heroSub.style.transform = "translateY(-30px)";
        heroTitle.style.transform = "translateY(30px)";
    }

    function showText(isVideo = false) {
        requestAnimationFrame(() => {
            heroSub.style.opacity = 1;
            heroTitle.style.opacity = 1;

            // 영상일 때는 더 부드럽고 느리게
            if (isVideo) {
                heroSub.style.transition = "opacity 1.2s ease, transform 1.2s ease";
                heroTitle.style.transition = "opacity 1.4s ease, transform 1.4s ease";
                heroSub.style.transform = "translateY(10px)";
                heroTitle.style.transform = "translateY(0)";
            } else {
                heroSub.style.transition = "opacity 0.8s ease, transform 0.8s ease";
                heroTitle.style.transition = "opacity 0.8s ease, transform 0.8s ease";
                heroSub.style.transform = "translateY(0)";
                heroTitle.style.transform = "translateY(0)";
            }
        });
    }

    // 배경 세팅 (이미지 or 영상)
    function setBackground(layer, slide) {
        layer.innerHTML = "";               // 기존 내용 제거
        layer.style.backgroundImage = "";   // 이미지 초기화

        if (slide.dataset.video) {
            const video = document.createElement("video");
            video.src = slide.dataset.video;
            video.autoplay = true;
            video.muted = true;
            video.loop = true;
            video.playsInline = true;

            video.style.width = "100%";
            video.style.height = "100%";
            video.style.objectFit = "cover";

            layer.appendChild(video);
        } else {
            layer.style.backgroundImage = `url(${slide.dataset.bg})`;
        }
    }

    // 초기 세팅
    setBackground(current, slides[0]);
    heroSub.textContent = slides[0].dataset.sub;
    heroTitle.textContent = slides[0].dataset.title;
    showText(!!slides[0].dataset.video);

    // 슬라이드 이동 함수
    function moveSlide(direction = "next", isDragged = false) {
        if (isAnimating) return;
        isAnimating = true;

        if (direction === "next") {
            index = (index + 1) % slides.length;
        } else {
            index = (index - 1 + slides.length) % slides.length;
        }

        hideText();

        // 드래그가 아닐 때만 다음 레이어 준비
        if (!isDragged) {
            next.style.transition = "none";
            setBackground(next, slides[index]);
            next.style.transform = direction === "next"
                ? "translateX(100%)"
                : "translateX(-100%)";
            next.offsetHeight;
        }

        requestAnimationFrame(() => {
            next.style.transition = "transform 1.2s ease";
            current.style.transition = "transform 1.2s ease";

            current.style.transform = direction === "next"
                ? "translateX(-100%)"
                : "translateX(100%)";

            next.style.transform = "translateX(0)";
        });

        setTimeout(() => {
            setBackground(current, slides[index]);

            current.style.transition = "none";
            next.style.transition = "none";
            current.style.transform = "translateX(0)";
            next.style.transform = direction === "next"
                ? "translateX(100%)"
                : "translateX(-100%)";

            heroSub.textContent = slides[index].dataset.sub;
            heroTitle.textContent = slides[index].dataset.title;
            showText(!!slides[index].dataset.video);

            isAnimating = false;
        }, 1200);
    }

    // 자동 슬라이드
    function startAuto() {
        if (autoTimer) clearInterval(autoTimer);

        const isVideo = !!slides[index].dataset.video;
        const delay = isVideo ? VIDEO_DELAY : IMAGE_DELAY;

        autoTimer = setInterval(() => {
            moveSlide("next");
        }, delay);
    }

    startAuto();

    // 드래그
    let startX = 0; // 드래그를 어디서 시작했는지 기억
    let isDragging = false; // 드래그 중인지 아닌지

    // 드래그 시작
    mainVisual.addEventListener("mousedown", e => {
        // transform 충돌 막음
        if (isAnimating) return;

        // 드래그 시 자동재생 멈춤
        clearInterval(autoTimer);
        // 마우스 x좌표 저장
        startX = e.clientX;
        isDragging = true;
        mainVisual.classList.add("is-dragging");
    });

    // 마우스와 같이 움직임
    window.addEventListener("mousemove", e => {
        // 드래그 중일 때만 움직여
        if (!isDragging || isAnimating) return;

        // diff가 음수면 왼쪽 / 양수면 오른쪽
        const diff = e.clientX - startX;
        // 끌리는 만틈 이동 -> 현재 배너 폭 필요
        const width = mainVisual.offsetWidth;

        // 자여연스럽게 하기위해 지움
        current.style.transition = "none";
        current.style.transform = `translateX(${diff}px)`;

        next.style.transition = "none";

        // 왼쪽으로 끌 때
        // diff = -100이면 → width - 100 : 100px 만큼
        if (diff < 0) {
            setBackground(next, slides[(index + 1) % slides.length]);
            next.style.transform = `translateX(${width + diff}px)`;
        } else {
            // 오른쪽으로 끌 때
            // diff = 100이면 → -width + 100 : 100px 만큼
            setBackground(next, slides[(index - 1 + slides.length) % slides.length]);
            next.style.transform = `translateX(${-width + diff}px)`;
        }
    });

    window.addEventListener("mouseup", e => {
        // 드래그x 마우스 오면 무시
        if (!isDragging) return;
        isDragging = false;
        mainVisual.classList.remove("is-dragging");

        const diff = e.clientX - startX;

        // 너무 조금 움직였으면 → 실수로 건드린 것
        // 그냥 원래 자리로 되돌리기
        // diff = 마우스를 끌어온 거리
        // Math.abs(diff) = 왼쪽이든 오른쪽이든 절대값으로 거리만 비교
        // 60 = “이 정도는 움직여야 진짜로 넘기려는 거로 봄
        if (Math.abs(diff) < 60) {
            current.style.transition = "transform 0.3s ease";
            current.style.transform = "translateX(0)";
            next.style.transition = "transform 0.3s ease";
            next.style.transform = diff < 0 ? "translateX(100%)" : "translateX(-100%)";
            startAuto();
            return;
        }

        if (diff < 0) moveSlide("next", true);
        else moveSlide("prev", true);

        startAuto();
    });

});

// ====================베스트카==================

    const cards = document.querySelectorAll("#bestCar .bestcar-card");
    let hasInteracted = false;

    cards.forEach(card => {
        card.addEventListener("mouseenter", () => {

            // 모든 카드의 is-active 제거
            cards.forEach(c => c.classList.remove("is-active"));

            // 현재 카드에 is-active 부여
            card.classList.add("is-active");

            // 첫 인터랙션 이후 모드 전환
            hasInteracted = true;
        });
});


//===============이벤트배너============================================

    document.addEventListener("DOMContentLoaded", () => {
        const viewport = document.querySelector(".eventbanner-viewport");
        const slides = document.querySelectorAll(".eventbanner-slide");
        const dots = document.querySelectorAll(".eventbanner-pagination .dot");

        const titleEl = document.querySelector(".eventbanner-title");
        const descEl = document.querySelector(".eventbanner-desc");
        const ctaEl = document.querySelector(".eventbanner-cta");

        let current = 0;
        let timer = null;
        const interval = 2500;

    // 초기 세팅
        function init() {
            slides.forEach((slide, i) => {
                // 각 li에 data-bg에 있는 이미지를 실제 background로 세팅
                slide.style.backgroundImage = `url(${slide.dataset.bg})`;
                // 첫 번째만 보이고, 나머지는 숨김
                slide.style.opacity = i === 0 ? "1" : "0";
            });

            updateContent(0);
            updateDots(0);
            startAuto();
        }

        // 텍스트/링크 갱신
        function updateContent(index) {
            const slide = slides[index];
            titleEl.textContent = slide.dataset.title;
            descEl.textContent = slide.dataset.desc;
            ctaEl.setAttribute("href", slide.dataset.link);

            // 3번째 배너만 우측 정렬 / 이미지에 차가 왼쪽으로 치우쳐져 있어서 따로 설정
            const content = document.querySelector(".eventbanner-content");
            content.classList.toggle("is-right", index === 2);
        }

        // dot 활성화
        function updateDots(index) {
            dots.forEach((dot, i) => {
                dot.classList.toggle("is-active", i === index);
            });
        }

        // 슬라이드 전환 (페이드)
        function goTo(index) {
            if (index === current) return;

            // 이전 슬라이드 숨기고
            slides[current].style.opacity = "0";
            // 새 슬라이드 보이고
            slides[index].style.opacity = "1";

            current = index;
            updateContent(index);
            updateDots(index);
        }

        // 자동 슬라이드
        function startAuto() {
            stopAuto();
            timer = setInterval(() => {
                const next = (current + 1) % slides.length;
                goTo(next);
            }, interval);
        }

        function stopAuto() {
            if (timer) clearInterval(timer);
        }

        // pagination 클릭
        dots.forEach((dot, i) => {
            dot.addEventListener("click", () => {
                goTo(i);
                startAuto(); // 클릭 후 다시 자동 재시작
            });
        });

        // 마우스 올리면 멈춤 / 벗어나면 재개
        viewport.addEventListener("mouseenter", stopAuto);
        viewport.addEventListener("mouseleave", startAuto);

        init();
    });

//================브랜드 별 인기============================================

    document.addEventListener("DOMContentLoaded", () => {
    const tabs = document.querySelectorAll("#brandPopular .tab");
    const tracks = document.querySelectorAll("#brandPopular .cars-track");

    const brandName = document.querySelector("#brandPopular .brand-name");
    const brandSub = document.querySelector("#brandPopular .brand-sub");

    const prevBtn = document.querySelector("#brandPopular .prev");
    const nextBtn = document.querySelector("#brandPopular .next");
    
    // 활성화 된 트랙
    let activeTrack = document.querySelector(
        "#brandPopular .cars-track.is-active"
    );

    /* 탭 전환 */
    tabs.forEach(tab => {
        tab.addEventListener("click", () => {
        // 탭 활성화
        tabs.forEach(t => t.classList.remove("is-active"));
        tab.classList.add("is-active");

        // 좌측 텍스트 변경
        brandName.textContent = tab.dataset.name;
        brandSub.textContent = tab.dataset.sub;

        // 트랙 전환
        const brand = tab.textContent.trim();

            tracks.forEach(track => {
                track.classList.remove("is-active");
                if (track.dataset.brand === brand) {
                track.classList.add("is-active");
                activeTrack = track;
                updateBig();
                }
            });
        });
    });

    /* 캐러셀 이동 */
    function rotateNext() {
        if (!activeTrack) return;

        const items = Array.from(activeTrack.children);
        // 첫 번째를 뒤로 보냄
        activeTrack.appendChild(items[0]);
        updateBig();
    }

    function rotatePrev() {
        if (!activeTrack) return;

        const items = Array.from(activeTrack.children);

        // 마지막을 앞으로 보냄
        activeTrack.insertBefore(items[items.length - 1], items[0]);

        updateBig();
    }

    // 항상 첫 번째 아이템만 크게
    function updateBig() {
        const items = activeTrack.querySelectorAll(".car-item");
        items.forEach(item => item.classList.remove("is-big"));
        if (items[0]) items[0].classList.add("is-big");
    }

    prevBtn.addEventListener("click", rotatePrev);
    nextBtn.addEventListener("click", rotateNext);
});

// ===========어워즈=================================

    document.addEventListener("DOMContentLoaded", () => {
        const section = document.querySelector("#awards");
        // awards 섹션이 없는 페이지에서는 실행 안 되게 안전장치
        if (!section) return;

        // DOM 캐싱
        // Array.from => 배열처럼 생긴 DOM 묶음(NodeList)을 진짜 배열(Array)로 바꿔서 findIndex, map, forEach 같은 배열 전용 기능을 쓰기 위해 사용
        const track = section.querySelector(".awards-track");
        const cards = Array.from(section.querySelectorAll(".award-card"));
        const bg = section.querySelector(".awards-bg");

        const prevBtn = section.querySelector(".awards-nav.prev");
        const nextBtn = section.querySelector(".awards-nav.next");

        const segs = Array.from(section.querySelectorAll(".awards-progress .seg"));
        const playBtn = section.querySelector(".awards-progress .play");
        const pauseBtn = section.querySelector(".awards-progress .pause");

        // 레이아웃 기준 값
        const GAP = 130;// 카드 사이 간격
        const CARD_WIDTH = 660; // 카드 원래 폭
        const ACTIVE_SCALE = 1.1; // 중앙 카드 확대 비율

        // 현재 활성 카드 인덱스 (is-active 붙어있는 카드 찾기)
        let currentIndex = cards.findIndex(c => c.classList.contains("is-active"));
        if (currentIndex === -1) currentIndex = 0;

        // 자동재생 관련 상태값
        let isPlaying = true;
        let timer = null;
        let progressRAF = null;
        let progressStart = null;

        const DURATION = 4000; // 한 카드당 4초

        // 중앙 카드 이미지 → 섹션 배경으로 반영
        function updateBackground(index) {
            const img = cards[index].querySelector("img");
            if (!img) return;
            bg.style.backgroundImage = `url(${img.src})`;
        }
    
        //하단 progress seg 활성화
        function updateSeg(index) {
            segs.forEach((s, i) => {
            s.classList.toggle("is-active", i === index);
            });
        }

        //카드 active 상태 갱신
        function updateCards(index) {
            cards.forEach((c, i) => {
            c.classList.toggle("is-active", i === index);
            });
        }

        //카드 트랙 이동 (중앙 정렬 핵심 로직)

        function moveTrack(index) {
            const viewport = section.querySelector(".awards-viewport");
            const viewportCenter = viewport.offsetWidth / 2;

            // 중앙 카드가 scale(1.1) 되므로, 실제 보이는 폭 기준으로 계산
            const centerOffset = (CARD_WIDTH * ACTIVE_SCALE) / 2;
            // index에 따라 얼마나 이동해야 하는지
            const base = (CARD_WIDTH + GAP) * index;

            // 시각적 중앙 보정값
            const ADJUST = 60;
            const x = viewportCenter - centerOffset - base + ADJUST;
            track.style.transition = "transform 0.8s ease";
            track.style.transform = `translateX(${x}px)`;
        }


        // progress bar 초기화
        function resetProgress() {
            if (progressRAF) cancelAnimationFrame(progressRAF);
            progressStart = null;

            // 모든 seg를 즉시 회색 상태로 되돌림
            segs.forEach(seg => {
            seg.style.background = "rgba(255,255,255,0.3)";
            });
        }

        // progress bar 애니메이션
        function animateProgress() {
            function step(ts) {
            if (!progressStart) progressStart = ts;
                const elapsed = ts - progressStart;
                const ratio = Math.min(elapsed / DURATION, 1);

                const activeSeg = segs[currentIndex];
                activeSeg.style.background = `
                    linear-gradient(
                    to right,
                    #fff ${ratio * 100}%,
                    rgba(255,255,255,0.3) ${ratio * 100}%
                    )
                `;

                if (ratio < 1 && isPlaying) {
                    progressRAF = requestAnimationFrame(step);
                }
            }

            progressRAF = requestAnimationFrame(step);
        }


        // 카드 이동의 '엔진'
        function moveTo(index) {
            if (index < 0) index = cards.length - 1;
            if (index >= cards.length) index = 0;

            currentIndex = index;

            updateCards(index); // 중앙 카드 교체
            moveTrack(index); // 트랙 이동
            updateBackground(index); // 배경 변경
            updateSeg(index); // 하단 bar 변경

            // 카드 전환 순간에 즉시 리셋
            resetProgress();

            if (isPlaying) {
            animateProgress(); // 다시 채우기 시작
            }
        }

        // 자동재생 시작
        function startAuto() {
            isPlaying = true;

            // 아이콘 토글 (레이아웃 안 흔들리게 visibility 사용)
            playBtn.style.visibility = "hidden";
            playBtn.style.opacity = "0";

            pauseBtn.style.visibility = "visible";
            pauseBtn.style.opacity = "1";

            resetProgress();
            animateProgress();

            timer = setInterval(() => {
                moveTo(currentIndex + 1);
            }, DURATION);
        }

        // 자동 재생 정지
        function stopAuto() {
            isPlaying = false;
            pauseBtn.style.visibility = "hidden";
            pauseBtn.style.opacity = "0";

            playBtn.style.visibility = "visible";
            playBtn.style.opacity = "1";
            clearInterval(timer);
            timer = null;

            if (progressRAF) cancelAnimationFrame(progressRAF);
        }

        // 이벤트 바인딩
        prevBtn.addEventListener("click", () => {
            moveTo(currentIndex - 1);
                if (isPlaying) {
                clearInterval(timer);
                startAuto();
            }
        });

        nextBtn.addEventListener("click", () => {
            moveTo(currentIndex + 1);
                if (isPlaying) {
                clearInterval(timer);
                startAuto();
            }
        });

        playBtn.addEventListener("click", () => {
            if (!isPlaying) startAuto();
        });

        pauseBtn.addEventListener("click", () => {
            stopAuto();
        });

        // display를 JS에서 제어할 수 있도록 초기화
        playBtn.style.display = "inline-block";
        pauseBtn.style.display = "inline-block";

        // 초기 상태: 재생 중 → pause만 보이게
        playBtn.style.visibility = "hidden";
        playBtn.style.opacity = "0";

        pauseBtn.style.visibility = "visible";
        pauseBtn.style.opacity = "1";

        // 초기화
        updateBackground(currentIndex);
        moveTrack(currentIndex);
        updateSeg(currentIndex);
        startAuto();
    });

    // ================= TOP BUTTON ===========================
    document.addEventListener("DOMContentLoaded", () => {
        const topBtn = document.querySelector("#topBtn");
        const mainVisual = document.querySelector("#mainVisual");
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

