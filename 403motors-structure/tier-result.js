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

// ================================= CHAPTER FADE UTILS======================== //
  function fadeOut(el, duration = 400){
      el.style.transition = `opacity ${duration}ms`;
      el.style.opacity = 0;
      
      setTimeout(()=> el.style.display='none', duration);
  }

  function fadeIn(el, duration = 400, display='flex'){
      el.style.display = display;
      el.style.opacity = 0;
      setTimeout(()=>{
          el.style.transition = `opacity ${duration}ms`;
          el.style.opacity = 1;
      },10);
  }

// ================================= CHAPTER ELEMENTS======================== //

  const chapter1 = document.getElementById('chapter-1');
  const chapter2 = document.getElementById('chapter-2');
  const chapter3 = document.getElementById('chapter-3');

  const searchInput = document.querySelector('.search-input');
  const searchBtn = document.querySelector('.search-btn');
  const tierLinks = document.querySelectorAll('#chapter-2 .tier-link');


// ================================= 1 -> 2======================== //

  function goToChapter2(){
      if(!searchInput.value.trim()) return;

      fadeOut(chapter1,400);
      setTimeout(()=> fadeIn(chapter2,400,'flex'),420);
  }

  searchBtn.addEventListener('click', goToChapter2);
  searchInput.addEventListener('keydown', e=>{
      if(e.key === 'Enter') goToChapter2();
  });


// ================================= 2 -> 3======================== //

  tierLinks.forEach(link=>{
    link.addEventListener('click', e=>{
      e.preventDefault();
      if(!link.classList.contains('is-active')) return;

      fadeOut(chapter2,400);

      setTimeout(()=>{
        fadeIn(chapter3,400,'block');

        // 챕터3 들어올 때마다 상태 리셋
        chapter3.classList.remove('is-expand');
        cardSpinStarted = false;

        // 보이게 된 다음 회전 시작
        setTimeout(startCardSpin, 60);

      },420);
    });
  });


// ================================= 카드 회전 애니메이션======================== //

  let cardSpinStarted = false;

  function startCardSpin(){
    if(cardSpinStarted) return;
    cardSpinStarted = true;

    const card = document.querySelector("#chapter-3 .result-card .card-inner");
    if(!card) return;

    function easeInOutQuad(x){
      return x < 0.5 ? 2*x*x : 1 - Math.pow(-2*x+2,2)/2;
    }
    function easeOutQuint(x){
      return 1 - Math.pow(1-x,5);
    }

    const spinMs = 1000;
    const turns  = 2.4;
    const slowMs = 3600;

    let mode = "spin";
    let start = performance.now();
    let settleStart = 0;

    let from = 0;
    let to = 0;

    function loop(now){

      if(mode === "spin"){
        const t = Math.min(1, (now - start) / spinMs);
        const e = easeInOutQuad(t);

        const angle = (turns * 360) * e;
        card.style.transform = `rotateY(${angle}deg)`;

        if(t < 1) requestAnimationFrame(loop);
          else{
            mode = "slowdown";
            settleStart = now;
            from = angle;

            const diff = ((0 - from + 540) % 360) - 180;
            to = from + diff;

            requestAnimationFrame(loop);
          }
        return;
      }

      const t2 = Math.min(1, (now - settleStart) / slowMs);
      const e2 = easeOutQuint(t2);

      const cur = from + (to - from) * e2;
      card.style.transform = `rotateY(${cur}deg)`;

      if(t2 < 1) requestAnimationFrame(loop);
        else{
          card.style.transform = `rotateY(0deg)`;

          // 회전 끝나면 자동으로 CH4 확장 시작
          chapter3.classList.add('is-expand');
        }
      }
    requestAnimationFrame(loop);
  }


// ================================= 처음으로 돌아가기 ======================== //
  // document.addEventListener('click', e=>{
  //   const backStart = e.target.closest('.back-to-start');
  //     if(!backStart) return;

  //     e.preventDefault();

  //     // 확장 상태 해제
  //     chapter3.classList.remove('is-expand');

  //     fadeOut(chapter3, 400);
  //     setTimeout(()=> fadeIn(chapter1, 400, 'flex'), 420);
  // });



  