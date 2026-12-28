document.addEventListener('DOMContentLoaded', () => { 
    // 等待 DOM 結構加載完成後執行代碼
    const cards = document.querySelectorAll('.card'); 
    // 選擇所有帶有 "card" 類名的元素

    // 定義延遲和切換效果
    setTimeout(() => { 
        // 延遲 1 秒後開始執行卡片翻轉效果
        cards.forEach((card, index) => { 
            // 對每張卡片應用翻轉效果
            setTimeout(() => { 
                // 為每張卡片設置不同的延遲
                card.classList.toggle('is-flipped'); 
                // 切換卡片的 "is-flipped" 類名，用於控制翻轉動畫
            }, index * 500); 
            // 每張卡片延遲 500 毫秒後開始翻轉
        });
    }, 1000); 
    // 整體效果在 1 秒後開始

    // 雙擊時跳轉到對應的 YouTube 影片
    document.querySelectorAll('.card').forEach(card => { 
        // 為每張卡片添加雙擊事件監聽器
        card.addEventListener('dblclick', function() { 
            // 當卡片被雙擊時執行
            const url = this.getAttribute('data-url'); 
            // 獲取卡片上 "data-url" 屬性的值，作為跳轉目標
            if (url) { 
                // 如果 URL 存在
                window.open(url, '_blank');  
                // 在新標籤頁中打開該 URL
            }
        });
    });
});
// 櫻花特效的腳本
const sakuraContainer = document.getElementById("sakura-container"); 
// 獲取裝載櫻花的容器元素

// 創建單片櫻花
function createSakura() { 
    // 定義生成櫻花的函數
    const sakura = document.createElement("div"); 
    // 創建一個新的 div 元素表示櫻花
    sakura.classList.add("sakura"); 
    // 為該元素添加 "sakura" 類名，用於設置樣式
    const size = Math.random() * 15 + 15; 
    // 隨機設置櫻花的大小，範圍為 15 到 30 像素
    sakura.style.width = size + "px"; 
    // 設置寬度
    sakura.style.height = size + "px"; 
    // 設置高度
    sakura.style.left = Math.random() * 100 + "vw"; 
    // 隨機設置櫻花在水平位置的起始點，範圍為 0% 到 100% 的視窗寬度
    sakura.style.animationDuration = Math.random() * 3 + 5 + "s"; 
    // 隨機設置櫻花掉落的時間，範圍為 5 到 8 秒
    sakura.style.opacity = Math.random(); 
    // 隨機設置櫻花的透明度，模擬不同深淺的效果

    sakuraContainer.appendChild(sakura); 
    // 將生成的櫻花添加到容器中

    // 清除掉落的櫻花
    setTimeout(() => { 
        // 設置一個定時器，在櫻花掉落後執行
        sakura.remove(); 
        // 從 DOM 中移除該櫻花元素
    }, 8000); 
    // 8 秒後移除櫻花（與掉落動畫一致）
}

// 每隔 200 毫秒創建一片櫻花
setInterval(createSakura, 200); 
// 重複執行 createSakura 函數，實現連續生成櫻花
