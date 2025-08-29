document.addEventListener('DOMContentLoaded', function() {
    let attempts = 0;
    let successes = 0;
    let gameState = 'ready';
    
    const buildBridgeBtn = document.getElementById('buildBridge');
    const resetGameBtn = document.getElementById('resetGame');
    const bridge = document.getElementById('bridge');
    const river = document.querySelector('.river');
    const messagesDiv = document.getElementById('messages');
    const attemptsSpan = document.getElementById('attempts');
    const successSpan = document.getElementById('success');
    const newWishBtn = document.getElementById('newWish');
    const blessingText = document.getElementById('blessing');
    const heartsContainer = document.getElementById('heartsContainer');

    const loveMessages = [
        "💕 鹊桥搭建中... 牛郎织女即将相会！",
        "✨ 银河阻挡不了真爱的力量",
        "🌟 有情人终成眷属，七夕快乐！",
        "💖 爱情如星辰，永恒闪烁",
        "🦋 比翼双飞，情深如海",
        "🌙 月老牵线，缘定三生",
        "💫 此刻星空见证着永恒的爱情",
        "🌹 愿所有相爱的人都能跨越千山万水"
    ];

    const wishes = [
        "银河之上，星光璀璨，愿所有相爱的人都能跨越时空的阻隔，永远幸福美满！",
        "七夕今宵看碧霄，牵牛织女渡河桥。愿天下有情人终成眷属，白首不相离！",
        "鹊桥相会，情深似海。愿你们的爱情如银河般浩瀚，如星辰般永恒！",
        "一年一度的七夕节，愿所有恋人都能像牛郎织女一样，纵然相隔千里也心心相印！",
        "星河滚烫，你是人间理想。愿每对恋人都能在茫茫人海中找到彼此，相知相守！",
        "七夕之夜，繁星点点，愿你的爱情如夜空中最亮的星，指引你们走过每一个春秋冬夏！",
        "牛郎织女鹊桥相会，千古佳话传人间。愿天下有情人都能珍惜当下，执子之手与子偕老！"
    ];

    function updateScore() {
        attemptsSpan.textContent = `尝试次数: ${attempts}`;
        successSpan.textContent = `成功次数: ${successes}`;
    }

    function showMessage(message) {
        messagesDiv.innerHTML = `<div class="message-item">${message}</div>`;
    }

    function createHeart(x, y) {
        const heart = document.createElement('div');
        heart.className = 'heart';
        heart.innerHTML = '💖';
        heart.style.left = x + 'px';
        heart.style.top = y + 'px';
        heartsContainer.appendChild(heart);
        
        setTimeout(() => {
            if (heart.parentNode) {
                heart.parentNode.removeChild(heart);
            }
        }, 3000);
    }

    function buildBridge() {
        console.log('buildBridge called, gameState:', gameState);
        if (gameState !== 'ready') return;
        
        gameState = 'building';
        attempts++;
        updateScore();
        console.log('Starting bridge building, attempts:', attempts);
        
        const messages = [
            "🦆 喜鹊们正在集合...",
            "🌉 鹊桥开始搭建...",
            "✨ 银河上出现了彩虹桥！"
        ];
        
        let messageIndex = 0;
        showMessage(messages[messageIndex]);
        
        const messageInterval = setInterval(() => {
            messageIndex++;
            if (messageIndex < messages.length) {
                showMessage(messages[messageIndex]);
            } else {
                clearInterval(messageInterval);
                completeBridge();
            }
        }, 1000);
    }

    function completeBridge() {
        console.log('completeBridge called');
        bridge.classList.add('bridge-active');
        console.log('Bridge class added:', bridge.className);
        
        setTimeout(() => {
            river.classList.add('bridge-complete');
            console.log('Bridge complete class added');
            showMessage(loveMessages[Math.floor(Math.random() * loveMessages.length)]);
            successes++;
            updateScore();
            gameState = 'completed';
            
            // 创建庆祝爱心动画
            for (let i = 0; i < 10; i++) {
                setTimeout(() => {
                    createHeart(
                        Math.random() * window.innerWidth,
                        Math.random() * window.innerHeight
                    );
                }, i * 200);
            }
            
            // 3秒后自动重置，准备下一轮
            setTimeout(() => {
                resetGame();
            }, 3000);
        }, 1500);
    }

    function resetGame() {
        gameState = 'ready';
        bridge.classList.remove('bridge-active');
        river.classList.remove('bridge-complete');
        showMessage('点击"搭建鹊桥"开始新的相会！');
    }

    function getRandomWish() {
        const randomIndex = Math.floor(Math.random() * wishes.length);
        blessingText.textContent = wishes[randomIndex];
        
        // 添加一些闪烁效果
        blessingText.style.animation = 'none';
        setTimeout(() => {
            blessingText.style.animation = 'pulse 2s ease-in-out infinite';
        }, 50);
    }

    // 事件监听器
    buildBridgeBtn.addEventListener('click', buildBridge);
    resetGameBtn.addEventListener('click', resetGame);
    newWishBtn.addEventListener('click', getRandomWish);

    // 点击页面任意位置创建爱心
    document.addEventListener('click', function(e) {
        // 避免在按钮点击时创建爱心
        if (!e.target.classList.contains('game-btn') && !e.target.classList.contains('wish-btn')) {
            createHeart(e.clientX, e.clientY);
        }
    });

    // 键盘事件 - 空格键搭建桥梁
    document.addEventListener('keypress', function(e) {
        if (e.code === 'Space') {
            e.preventDefault();
            if (gameState === 'ready') {
                buildBridge();
            }
        }
    });

    // 自动星空效果
    function createRandomStars() {
        const starsElement = document.querySelector('.stars');
        setInterval(() => {
            const star = document.createElement('div');
            star.style.position = 'absolute';
            star.style.width = '2px';
            star.style.height = '2px';
            star.style.backgroundColor = 'white';
            star.style.borderRadius = '50%';
            star.style.left = Math.random() * 100 + '%';
            star.style.top = Math.random() * 100 + '%';
            star.style.opacity = '0';
            star.style.animation = 'twinkle 2s ease-in-out infinite';
            
            starsElement.appendChild(star);
            
            // 5秒后移除星星
            setTimeout(() => {
                if (star.parentNode) {
                    star.parentNode.removeChild(star);
                }
            }, 5000);
        }, 2000);
    }

    // 随机祝福语轮换
    function autoRotateWishes() {
        setInterval(() => {
            if (Math.random() < 0.3) { // 30% 概率更换祝福语
                getRandomWish();
            }
        }, 8000);
    }

    // 游戏提示
    function showGameTips() {
        const tips = [
            "💡 提示：可以按空格键快速搭建鹊桥哦！",
            "🎮 小贴士：点击页面任意位置可以产生爱心效果！",
            "⭐ 试试多次搭建鹊桥，每次都会有不同的祝福消息！",
            "🌟 每次成功搭桥后会自动重新开始，快来挑战更高的成功次数吧！"
        ];
        
        let tipIndex = 0;
        setInterval(() => {
            if (gameState === 'ready' && Math.random() < 0.4) {
                showMessage(tips[tipIndex % tips.length]);
                tipIndex++;
            }
        }, 10000);
    }

    // 初始化
    updateScore();
    createRandomStars();
    autoRotateWishes();
    showGameTips();
    
    // 欢迎消息
    setTimeout(() => {
        showMessage("🌙 七夕之夜，让我们一起见证牛郎织女的浪漫相会吧！");
    }, 1000);

    console.log("🎉 七夕节快乐！游戏已加载完成！");
    console.log("🎮 游戏说明：");
    console.log("   - 点击'搭建鹊桥'按钮开始游戏");
    console.log("   - 按空格键也可以搭建鹊桥");
    console.log("   - 点击页面任意位置产生爱心效果");
    console.log("   - 点击'获取新祝福'获得随机祝福语");
});