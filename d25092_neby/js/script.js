const neby = document.querySelector(".neby-character");
const tailButton = document.querySelector(".tail-button");

// まばたき
function blink() {

  // 半目
  neby.classList.add("is-half");

  // 閉じ目
  setTimeout(() => {
    neby.classList.remove("is-half");
    neby.classList.add("is-blink");
  }, 50);

  // 再び半目
  setTimeout(() => {
    neby.classList.remove("is-blink");
    neby.classList.add("is-half");
  }, 120);

  // 開き目に戻る
  setTimeout(() => {
    neby.classList.remove("is-half");
  }, 170);

  // 次のまばたき
  setTimeout(blink, 3000 + Math.random() * 3000);
}

setTimeout(blink, 3000);

// スターブースト
tailButton.addEventListener("click", () => {
  const active = neby.classList.toggle("is-boost");
  tailButton.setAttribute("aria-pressed", active);
});
/* =========================
   STAR BOOST モニター連動
========================= */

{
  const character =
    document.querySelector(".neby-character");

  const firstView =
    document.querySelector(".first-view");

  const boostStatus =
    document.querySelector(".boost-status");

  const energyText =
    document.querySelector(".energy-text");

  const boostGuide =
    document.querySelector(".boost-guide");


  function updateBoostMonitor() {

  const isBoost =
    character.classList.contains("is-boost");

  firstView.classList.toggle(
    "boost-active",
    isBoost
  );

  if (isBoost) {

    boostStatus.textContent =
      "STAR BOOST ACTIVATED";

    energyText.textContent =
      "ENERGY : FULL CHARGE";

    if (boostGuide) {
      boostGuide.textContent =
        "CLICK AGAIN TO DEACTIVATE";
    }

  } else {

    boostStatus.textContent =
      "STANDBY MODE";

    energyText.textContent =
      "ENERGY : STANDBY";

    if (boostGuide) {
      boostGuide.textContent =
        "CLICK THE TAIL TO ACTIVATE";
    }

  }
}


  /* クラスの変化を監視 */

  const boostObserver = new MutationObserver(
    updateBoostMonitor
  );

  boostObserver.observe(character, {
    attributes: true,
    attributeFilter: ["class"]
  });

  updateBoostMonitor();
}
/* ========================================
   BODY ANALYSIS
======================================== */

{
  const analysis = document.querySelector(".body-analysis");

  if (analysis) {

    const buttons = analysis.querySelectorAll(".analysis-button");
    const target = analysis.querySelector(".analysis-target");
    const zoom = analysis.querySelector(".analysis-zoom");
    const number = analysis.querySelector(".analysis-number");
    const title = analysis.querySelector(".analysis-title");
    const description = analysis.querySelector(".analysis-description");


    /* 観測データ */

    const analysisData = {

      tail: {
        number: "001",
        zoom: "1.8X",
        title: "創造力の貯蔵器官",
        description: "主人(あるじ)の創作意欲を吸収し、創造力として蓄える器官。"
      },

      feet: {
        number: "002",
        zoom: "2.0X",
        title: "マウス型のあし",
        description: "ネビィの足は、コンピューターのマウスの形をしている。"
      },

      boost: {
        number: "003",
        zoom: "0.9X",
        title: "スターブースト",
        description: "しっぽに蓄えた創造力を解放する特殊能力。主人(あるじ)に新たなひらめきを与える。"
      }

    };


    /* ボタンを押したときの処理 */

    buttons.forEach(button => {

      button.addEventListener("click", () => {

        const part = button.dataset.part;
        const data = analysisData[part];

        /* 観測対象の変更 */

        analysis.dataset.target = part;

        /* ボタンの選択状態 */

        buttons.forEach(btn => {
          btn.classList.remove("is-active");
          btn.setAttribute("aria-pressed", "false");
        });

        button.classList.add("is-active");
        button.setAttribute("aria-pressed", "true");

        /* 観測情報の更新 */

        target.textContent = "TARGET : " + data.number;
        zoom.textContent = "ZOOM : " + data.zoom;
        number.textContent = "OBSERVATION DATA / " + data.number;

        title.textContent = data.title;
        description.textContent = data.description;

      });

    });

  }
}