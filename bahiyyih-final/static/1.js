let player;// 定義一個變數 player，將用於儲存 YouTube 播放器的實例
// YouTube API 需要在全域中定義這個方法
function onYouTubeIframeAPIReady() {
    // 創建 YouTube 播放器
    player = new YT.Player('player', {
        height: '100%',
        width: '100%',
        videoId: 'JE-WamOXoPI', // 替換為您的影片 ID
        playerVars: {
            autoplay: 1, // 自動播放
            controls: 0, // 隱藏控制介面
            rel: 0, // 不顯示相關影片
            modestbranding: 1, // 隱藏 YouTube logo
            mute: 1, // 開啟音量
        },
        events: {
            onReady: onPlayerReady,// 設定播放器事件處理器，當播放器準備好時觸發 onPlayerReady 函數
        },
    });
}
// 當播放器準備好時觸發
function onPlayerReady(event) {
    event.target.playVideo(); // 開始播放影片
    // 設定立即跳轉影片內容
    player.seekTo(9, true); // 跳轉到第 9 秒
}
// 在影片播放 12 秒後跳轉到指定 Flask 路由
setTimeout(() => {
    window.location.href = "/hiyyih"; // 替換為 Flask 路由的 URL
}, 12000); // 12 秒後跳轉
