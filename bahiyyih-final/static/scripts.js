// 點擊事件，切換卡片翻轉
document.getElementById('flipCard').addEventListener('click', function () {
    this.classList.toggle('is-flipped'); // 當卡片被點擊時，切換 "is-flipped" 類，實現卡片翻轉效果
});

// 櫻花特效的腳本
const sakuraContainer = document.getElementById("sakura-container"); // 獲取櫻花容器的 DOM 元素
// 創建單片櫻花
function createSakura() {
    const sakura = document.createElement("div"); // 創建一個新的 <div> 元素，代表一片櫻花
    sakura.classList.add("sakura"); // 為櫻花元素添加 "sakura" 類，這樣它會擁有 CSS 相關的樣式
    const size = Math.random() * 15 + 15; // 隨機計算櫻花的寬度和高度，範圍在 15px 到 30px 之間
    sakura.style.width = size + "px"; // 設置櫻花的寬度
    sakura.style.height = size + "px"; // 設置櫻花的高度
    sakura.style.left = Math.random() * 100 + "vw"; // 隨機設置櫻花的左側位置，範圍在視口寬度 (100vw) 內
    sakura.style.animationDuration = Math.random() * 3 + 5 + "s"; // 隨機設置掉落動畫的持續時間，範圍在 5 到 8 秒之間
    sakura.style.opacity = Math.random(); // 隨機設置櫻花的透明度，範圍在 0 到 1 之間
    // 將櫻花添加到容器中
    sakuraContainer.appendChild(sakura);
    // 清除掉落的櫻花
    setTimeout(() => {
        sakura.remove(); // 8 秒後將該櫻花元素從 DOM 中移除
    }, 8000); // 8秒後移除該櫻花
}
// 每隔 200ms 創建一片櫻花
setInterval(createSakura, 200); // 每 200 毫秒呼叫一次 createSakura 函數，創建新的櫻花
// 跳轉至指定的頁面
function navigateTo(url) {
    window.location.href = url; // 使瀏覽器跳轉到指定的 URL
}
