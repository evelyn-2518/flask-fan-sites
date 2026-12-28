// 櫻花特效的腳本
const sakuraContainer = document.getElementById("sakura-container");

// 創建單片櫻花
function createSakura() {
    const sakura = document.createElement("div");
    sakura.classList.add("sakura");
    const size = Math.random() * 15 + 15; // 隨機寬度與高度，範圍為 10px 到 20px
    sakura.style.width = size + "px";
    sakura.style.height = size + "px";
    // 設置隨機位置和尺寸
    sakura.style.left = Math.random() * 100 + "vw";
    sakura.style.animationDuration = Math.random() * 3 + 5 + "s"; // 5-8秒的掉落時間
    sakura.style.opacity = Math.random();
    // 設置 z-index，確保櫻花顯示在底層
    sakura.style.zIndex = -1;
    // 將櫻花添加到容器中
    sakuraContainer.appendChild(sakura);

    // 清除掉落的櫻花
    setTimeout(() => {
        sakura.remove();
    }, 8000); // 8秒後移除
}

// 每隔 300ms 創建一片櫻花
setInterval(createSakura, 200);
