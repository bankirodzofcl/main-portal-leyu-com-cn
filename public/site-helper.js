(function() {
    'use strict';

    var CONFIG = {
        portalUrl: 'https://main-portal-leyu.com.cn',
        keyword: '乐鱼体育',
        badgeColor: '#2c3e50',
        cardBg: '#ecf0f1'
    };

    var hints = [];

    hints.push({
        type: 'card',
        icon: 'ℹ️',
        title: '页面提示',
        text: '欢迎访问 ' + CONFIG.portalUrl + '，您正在查看围绕「' + CONFIG.keyword + '」构建的示例内容。'
    });

    hints.push({
        type: 'badge',
        label: '关键词',
        value: CONFIG.keyword,
        color: CONFIG.badgeColor
    });

    hints.push({
        type: 'access',
        title: '访问说明',
        steps: [
            '打开主门户 ' + CONFIG.portalUrl,
            '在搜索框输入关键词「' + CONFIG.keyword + '」',
            '浏览相关推荐与信息卡片'
        ]
    });

    function createStyle() {
        var style = document.createElement('style');
        style.textContent = [
            '.sh-container { font-family: system-ui, sans-serif; max-width: 600px; margin: 20px auto; padding: 0 16px; }',
            '.sh-card { background: ' + CONFIG.cardBg + '; border-radius: 12px; padding: 20px; margin-bottom: 16px; box-shadow: 0 2px 8px rgba(0,0,0,0.08); }',
            '.sh-card .sh-icon { font-size: 24px; margin-right: 10px; vertical-align: middle; }',
            '.sh-card h3 { display: inline-block; margin: 0; font-size: 18px; vertical-align: middle; }',
            '.sh-card p { margin: 12px 0 0; line-height: 1.5; color: #34495e; }',
            '.sh-badge { display: inline-block; background: ' + CONFIG.badgeColor + '; color: #fff; padding: 4px 14px; border-radius: 20px; font-size: 14px; font-weight: 600; margin: 0 4px 4px 0; }',
            '.sh-access { background: #fff; border: 1px solid #ddd; border-radius: 10px; padding: 16px; }',
            '.sh-access h3 { margin: 0 0 10px; font-size: 16px; }',
            '.sh-access ol { margin: 0; padding-left: 20px; }',
            '.sh-access li { margin-bottom: 6px; line-height: 1.6; }'
        ].join(' ');
        document.head.appendChild(style);
    }

    function renderCard(hint) {
        if (hint.type === 'card') {
            var card = document.createElement('div');
            card.className = 'sh-card';
            card.innerHTML =
                '<span class="sh-icon">' + hint.icon + '</span>' +
                '<h3>' + hint.title + '</h3>' +
                '<p>' + hint.text + '</p>';
            return card;
        }
        if (hint.type === 'badge') {
            var badge = document.createElement('span');
            badge.className = 'sh-badge';
            badge.textContent = hint.label + ': ' + hint.value;
            return badge;
        }
        if (hint.type === 'access') {
            var block = document.createElement('div');
            block.className = 'sh-access';
            var list = '';
            hint.steps.forEach(function(step) {
                list += '<li>' + step + '</li>';
            });
            block.innerHTML =
                '<h3>' + hint.title + '</h3>' +
                '<ol>' + list + '</ol>';
            return block;
        }
        return null;
    }

    function init() {
        createStyle();
        var container = document.createElement('div');
        container.className = 'sh-container';
        hints.forEach(function(hint) {
            var el = renderCard(hint);
            if (el) container.appendChild(el);
        });
        document.body.appendChild(container);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();