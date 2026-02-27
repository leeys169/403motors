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

document.addEventListener("DOMContentLoaded", () => {
        const wrap = document.querySelector(".question-4 .range-wrap");
        if (!wrap) return;

        const range = wrap.querySelector('input[type="range"]');
        const ticks = wrap.querySelectorAll(".tick[data-value]");
        const labels = wrap.querySelectorAll(
            ".range-labels span[data-value], .range-ticks span[data-value]"
        );

        const THUMB_SIZE = 20;

        const place = () => {
            const w = range.clientWidth;
            const min = Number(range.min);
            const max = Number(range.max);
            const usable = w - THUMB_SIZE;

            const calcX = (value) => {
            const ratio = (value - min) / (max - min);
            return (THUMB_SIZE / 2) + usable * ratio;
            };

            ticks.forEach(t => {
            const v = Number(t.dataset.value);
            t.style.left = `${calcX(v)}px`;
            t.style.transform = "translateX(-0.5px)";
            });

            labels.forEach(el => {
            const v = Number(el.dataset.value);
            el.style.left = `${calcX(v)}px`;
            el.style.transform = "translateX(-50%)";

            const elRect = el.getBoundingClientRect();
            const wrapRect = wrap.getBoundingClientRect();
            if (elRect.left < wrapRect.left) el.style.transform = "translateX(0)";
            if (elRect.right > wrapRect.right) el.style.transform = "translateX(-100%)";
            });
        };

        place();
        window.addEventListener("resize", place);
        });

        document.addEventListener("DOMContentLoaded", () => {
            const evCheck = document.getElementById("evCheck");
            const q51 = document.querySelector(".question-51");
            if (!evCheck || !q51) return;

            const evRadios = q51.querySelectorAll('input[name="ev_charge"]');

            function closeQ51() {
                q51.classList.remove("is-open");
                evRadios.forEach(r => (r.checked = false)); // 닫을 때 5-1 답도 초기화
            }

            function openQ51() {
                q51.classList.add("is-open");
            }

            // 처음 로드 시 상태 반영
            evCheck.checked ? openQ51() : closeQ51();

            // 체크 변화 감지
            evCheck.addEventListener("change", () => {
                evCheck.checked ? openQ51() : closeQ51();
            });
            });
