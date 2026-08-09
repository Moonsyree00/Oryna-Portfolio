(() => {
  "use strict";

  const LIFE_CARDS = [
    {
      id: "running",
      label: "RUNNING",
      title: "跑步时的思考时间",
      description: "跑步的时候，好像可以思考很多东西。",
      image: "assets/life-running.jpg",
      alt: "户外跑步记录显示完成 6.52 公里",
      accent: "#e9653f",
    },
    {
      id: "cube-class",
      label: "CUBE CLASS",
      title: "小小魔方课堂",
      description: "教小学生学魔方，把复杂步骤一点点讲简单。",
      image: "assets/life-cube-class.jpg",
      alt: "赵霖琳在教室里给小学生上魔方课",
      accent: "#b97813",
    },
    {
      id: "game-1900",
      label: "GAME",
      title: "第一次巅峰赛 1900",
      description: "最爱打王者的那年，第一次巅峰赛打上 1900。",
      image: "assets/life-game-1900.jpg",
      alt: "王者荣耀巅峰赛分数记录截图",
      accent: "#6676c7",
    },
    {
      id: "chongqing",
      label: "TRAVEL",
      title: "重庆的冬天像秋天",
      description: "喜欢寒假去重庆玩，那里的冬天像秋天一样。",
      image: "assets/life-chongqing.jpg",
      alt: "赵霖琳在重庆夜景与灯光前留影",
      accent: "#d9574b",
    },
    {
      id: "six-bowls",
      label: "FOOD",
      title: "六碗米饭的快乐",
      description: "最爱吃米饭的那年，和朋友在潇湘阁干了六碗。",
      image: "assets/life-six-bowls.jpg",
      alt: "六个吃完的米饭碗叠放在餐桌上",
      accent: "#b96825",
    },
    {
      id: "family",
      label: "FAMILY",
      title: "带娃日常",
      description: "生活里可爱、热闹又忙碌的一页。",
      image: "assets/life-family.jpg",
      alt: "赵霖琳抱着孩子记录带娃日常",
      accent: "#3e8177",
    },
    {
      id: "seoul-tower",
      label: "SEOUL",
      title: "首尔塔下的巨人",
      description: "和导师去韩国开会，顺便化身巨人和首尔塔合影。",
      image: "assets/life-seoul-tower.jpg",
      alt: "赵霖琳在首尔塔远景前拍摄错位合影",
      accent: "#3d79a6",
    },
  ];

  const drawButton = document.querySelector("#life-draw-button");
  const resultPanel = document.querySelector(".life-result-panel");
  const resultCard = document.querySelector("#life-result-card");
  const resultImage = document.querySelector("#life-result-image");
  const resultLabel = document.querySelector("#life-result-label");
  const resultTitle = document.querySelector("#life-result-title");
  const resultDescription = document.querySelector("#life-result-description");
  const resultCopy = document.querySelector(".life-result-copy");
  const placeholder = document.querySelector(".life-placeholder");
  const progress = document.querySelector("#life-progress");
  const remainingCount = document.querySelector("#life-remaining-count");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  if (
    !drawButton ||
    !resultPanel ||
    !resultCard ||
    !resultImage ||
    !resultLabel ||
    !resultTitle ||
    !resultDescription ||
    !resultCopy ||
    !placeholder ||
    !progress ||
    !remainingCount
  ) {
    return;
  }

  const announcement = document.createElement("p");
  announcement.id = "life-announcement";
  announcement.className = "life-announcement";
  announcement.setAttribute("role", "status");
  announcement.setAttribute("aria-live", "polite");
  announcement.setAttribute("aria-atomic", "true");
  resultPanel.append(announcement);

  let lifeQueue = [];
  let unlockedCount = 0;

  function shuffleCards(cards) {
    const shuffled = [...cards];
    for (let index = shuffled.length - 1; index > 0; index -= 1) {
      const swapIndex = Math.floor(Math.random() * (index + 1));
      [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
    }
    return shuffled;
  }

  function updateLifeImageOrientation() {
    const isPortrait = resultImage.naturalHeight > resultImage.naturalWidth;
    resultCard.classList.toggle("is-portrait", isPortrait);
  }

  function renderLifeCard(card) {
    resultCard.classList.remove("is-empty", "has-image-error", "is-revealing", "is-portrait");
    resultCard.style.setProperty("--life-accent", card.accent);
    resultImage.src = card.image;
    resultImage.alt = card.alt;
    resultImage.hidden = false;
    resultLabel.textContent = card.label;
    resultTitle.textContent = card.title;
    resultDescription.textContent = card.description;
    resultCopy.hidden = false;
    placeholder.hidden = true;

    if (!reducedMotion.matches) {
      void resultCard.offsetWidth;
      resultCard.classList.add("is-revealing");
    }
  }

  function resetLifeDeck() {
    lifeQueue = shuffleCards(LIFE_CARDS);
    unlockedCount = 0;
    remainingCount.textContent = String(LIFE_CARDS.length);
    progress.textContent = `已解锁 0 / ${LIFE_CARDS.length}`;
    announcement.textContent = "";
    drawButton.textContent = "抽一张";
    resultCard.className = "life-result-card is-empty";
    resultCard.style.removeProperty("--life-accent");
    resultImage.hidden = true;
    resultImage.alt = "";
    resultCopy.hidden = true;
    placeholder.hidden = false;
  }

  function drawLifeCard() {
    if (lifeQueue.length === 0) {
      resetLifeDeck();
      return;
    }

    const card = lifeQueue.shift();
    renderLifeCard(card);
    unlockedCount += 1;
    remainingCount.textContent = String(lifeQueue.length);
    progress.textContent = `已解锁 ${unlockedCount} / ${LIFE_CARDS.length}`;
    announcement.textContent = `抽中：${card.title}；已解锁 ${unlockedCount} / ${LIFE_CARDS.length}`;
    drawButton.textContent = lifeQueue.length === 0 ? "重新洗牌" : "再抽一张";
  }

  resultImage.addEventListener("load", updateLifeImageOrientation);
  resultImage.addEventListener("error", () => {
    resultImage.hidden = true;
    resultCard.classList.remove("is-portrait");
    resultCard.classList.add("has-image-error");
  });
  drawButton.addEventListener("click", drawLifeCard);
  resetLifeDeck();
})();
