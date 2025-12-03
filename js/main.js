// Alchemy Stars - メインJavaScriptファイル

// DOMContentLoaded イベント
document.addEventListener('DOMContentLoaded', function() {
    initializeNavigation();
    initializeFAQ();
    initializeScrollAnimations(); // 名前変更: initializeAnimations -> initializeScrollAnimations
    initializeScrollEffects();
    initializeMobileMenu();
    initializeFloatingCampaignButton();
    initializeSideNavigation(); // 追加
    initializeSectionScroll(); // セクション内スクロール制御
});

// サイドナビゲーションの制御
function initializeSideNavigation() {
    const dots = document.querySelectorAll('.side-nav-dot');
    const sections = document.querySelectorAll('section[id]');
    
    // クリックイベント
    dots.forEach(dot => {
        dot.addEventListener('click', () => {
            const targetId = dot.getAttribute('data-target');
            const targetSection = document.getElementById(targetId);
            if (targetSection) {
                // スクロール可能セクションの場合は、セクションの上辺にスナップ
                if (targetSection.classList.contains('section-scrollable')) {
                    // 先にセクション内のスクロール位置をリセット（パフォーマンス向上）
                    targetSection.scrollTop = 0;
                    // スクロールアニメーション完了フラグをリセット
                    if (window.AlchemyStars && window.AlchemyStars.setScrollAnimationComplete) {
                        window.AlchemyStars.setScrollAnimationComplete(false);
                    }
                    targetSection.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start',
                        inline: 'nearest'
                    });
                } else {
                    targetSection.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });

    // Intersection Observerで現在地を監視
    const observerOptions = {
        root: null,
        rootMargin: '-50% 0px -50% 0px', // 画面中央で判定
        threshold: 0
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.id;
                // アクティブなドットを更新
                dots.forEach(dot => {
                    if (dot.getAttribute('data-target') === id) {
                        dot.classList.add('active');
                    } else {
                        dot.classList.remove('active');
                    }
                });
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        observer.observe(section);
    });
}

// フローティングキャンペーンボタンの制御
function initializeFloatingCampaignButton() {
    const floatingBtn = document.querySelector('.floating-campaign-btn');
    const campaignSection = document.getElementById('campaign');
    
    if (!floatingBtn) return;
    
    // 初期状態で表示
    floatingBtn.classList.remove('hidden');
    
    // Intersection Observerを使用してキャンペーンエリアの検出をより正確に
    if (campaignSection) {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach(entry => {
                    // キャンペーンエリアがビューポート内にある場合のみ非表示
                    if (entry.isIntersecting) {
            floatingBtn.classList.add('hidden');
        } else {
                        // キャンペーンエリア以外では常に表示
            floatingBtn.classList.remove('hidden');
        }
                });
            },
            {
                threshold: 0.1, // 10%以上表示されたら検出
                rootMargin: '-20% 0px -20% 0px' // 上下20%のマージンで検出範囲を調整
            }
        );
        
        observer.observe(campaignSection);
    } else {
        // キャンペーンセクションが存在しない場合は常に表示
            floatingBtn.classList.remove('hidden');
        }
        
    floatingBtn.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            const offsetTop = targetSection.offsetTop - 100;
        window.scrollTo({
                top: offsetTop,
            behavior: 'smooth'
        });
        
        floatingBtn.classList.add('hidden');
        setTimeout(() => {
            floatingBtn.classList.remove('hidden');
        }, 2000);
        }
    });
    
    setTimeout(() => {
        floatingBtn.classList.remove('hidden');
    }, 1000);
}

// ナビゲーション制御
function initializeNavigation() {
    // PCナビゲーションは削除済み
}

// モバイルメニュー制御
function initializeMobileMenu() {
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const body = document.body;
    
    const mobileMenuHTML = `
        <div class="mobile-menu">
            <button class="mobile-menu-close" aria-label="メニューを閉じる">
                <i class="fas fa-times"></i>
            </button>
            <nav class="mobile-menu-nav">
                <ul class="mobile-menu-list">
                    <li><a href="#about" class="mobile-menu-link">サービス概要</a></li>
                    <li><a href="#benefits" class="mobile-menu-link">メリット</a></li>
                    <li><a href="#comparison" class="mobile-menu-link">違い</a></li>
                    <li><a href="#team" class="mobile-menu-link">開発責任者</a></li>
                    <li><a href="#cases" class="mobile-menu-link">事例</a></li>
                    <li><a href="#plans" class="mobile-menu-link">選べるプラン</a></li>
                    <li><a href="#post-scale" class="mobile-menu-link">スケール後の方針</a></li>
                    <li><a href="#flow" class="mobile-menu-link">利用の流れ</a></li>
                    <li><a href="#faq" class="mobile-menu-link">よくある質問</a></li>
                    <li><a href="#contact" class="mobile-menu-link">お問い合わせ</a></li>
                </ul>
            </nav>
        </div>
    `;
    
    const existingMenu = document.querySelector('.mobile-menu');
    if (existingMenu) {
        existingMenu.remove();
    }
    
    body.insertAdjacentHTML('beforeend', mobileMenuHTML);
    
    const mobileMenu = document.querySelector('.mobile-menu');
    const mobileMenuClose = document.querySelector('.mobile-menu-close');
    const mobileMenuLinks = document.querySelectorAll('.mobile-menu-link');
    
    function toggleMobileMenu() {
        mobileMenu.classList.toggle('active');
        body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
        mobileMenuToggle.classList.toggle('active');
    }
    
    if (mobileMenuToggle) {
    mobileMenuToggle.addEventListener('click', toggleMobileMenu);
    }
    
    if (mobileMenuClose) {
    mobileMenuClose.addEventListener('click', toggleMobileMenu);
    }
    
    mobileMenuLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
            
            mobileMenu.classList.remove('active');
            if (mobileMenuToggle) mobileMenuToggle.classList.remove('active');
            body.style.overflow = '';
        });
    });
    
    mobileMenu.addEventListener('click', function(e) {
        if (e.target === mobileMenu) {
            toggleMobileMenu();
        }
    });
}

// FAQの開閉制御
function initializeFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        if (question) {
        question.addEventListener('click', function() {
            const isActive = item.classList.contains('active');
            
            faqItems.forEach(faqItem => {
                faqItem.classList.remove('active');
            });
            
            if (!isActive) {
                item.classList.add('active');
            }
        });
        }
    });
}

// スクロールアニメーション制御 (新実装)
function initializeScrollAnimations() {
    const observerOptions = {
        threshold: 0.15, // 15%見えたら発火
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // 遅延を追加して自然な感じに
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, 100);
                observer.unobserve(entry.target); // 一度再生したら監視終了
            }
        });
    }, observerOptions);
    
    // 監視対象の要素を選択
    // エリア単位（セクション全体や大きなブロック）でアニメーションさせる
    const animatedElements = document.querySelectorAll(
        '.section-title, ' +
        '.section-subtitle, ' + 
        '.kv-text, ' + 
        '.kv-visual, ' +
        '.glass-card, ' + // 主なカード要素
        '.feature-card, ' +
        '.benefit-card, ' +
        '.case-card, ' +
        '.example-card, ' +
        '.plan-card, ' +
        '.scale-option, ' +
        '.step-content, ' +
        '.faq-item'
    );
    
    animatedElements.forEach(element => {
        // アニメーション用クラスを追加
        element.classList.add('blur-fade-in');
        observer.observe(element);
    });
}

// スクロールエフェクト
function initializeScrollEffects() {
    let lastScrollTop = 0;
    const header = document.querySelector('.header');
    
    if (!header) return;
    
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > lastScrollTop && scrollTop > 100) {
            header.classList.add('hide'); // CSSで制御するように変更
        } else {
            header.classList.remove('hide');
        }
        
        lastScrollTop = scrollTop;
    });
}

// カウントアップアニメーション
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    
    function updateCounter() {
        start += increment;
        if (start < target) {
            element.textContent = Math.floor(start);
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target;
        }
    }
    
    updateCounter();
}

// 数字のアニメーション
function initializeCounters() {
    const counters = document.querySelectorAll('.stat-value, .price-number');
    
    counters.forEach(counter => {
        const text = counter.textContent.replace(/[^0-9]/g, '');
        if (!text) return;
        
        const target = parseInt(text);
        
        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateCounter(counter, target);
                    observer.unobserve(counter);
                }
            });
        });
        
        observer.observe(counter);
    });
}

// ユーティリティ関数
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// ページ読み込み完了後の処理
window.addEventListener('load', function() {
    initializeCounters();
    console.log('Alchemy Stars ウェブサイトが正常に読み込まれました。');
});

// ブラウザバック対応
window.addEventListener('pageshow', function(e) {
    if (e.persisted) {
        // アニメーションをリセットせず、即時表示にするか再実行するか
        // ここではシンプルに再実行
        const animatedElements = document.querySelectorAll('.blur-fade-in');
        animatedElements.forEach(el => el.classList.remove('visible'));
        setTimeout(() => {
            initializeScrollAnimations();
        }, 100);
    }
});

// セクション内スクロール制御
let isScrollAnimationComplete = false; // スクロールアニメーション完了フラグ（グローバルスコープ）

function initializeSectionScroll() {
    const scrollableSections = document.querySelectorAll('.section-scrollable');
    let currentScrollableSection = null;
    let isInScrollableSection = false;
    let scrollAnimationCheckTimeout = null;
    let lastScrollPosition = window.pageYOffset || document.documentElement.scrollTop;

    // ページ全体のスクロールアニメーション完了を検知
    function checkScrollAnimationComplete() {
        const currentScrollPosition = window.pageYOffset || document.documentElement.scrollTop;
        
        // スクロール位置が変化していない場合
        if (Math.abs(currentScrollPosition - lastScrollPosition) < 1) {
            // アニメーション完了と判断
            isScrollAnimationComplete = true;
            if (scrollAnimationCheckTimeout) {
                clearTimeout(scrollAnimationCheckTimeout);
                scrollAnimationCheckTimeout = null;
            }
            
            // セクション内スクロールを有効化
            if (currentScrollableSection && !isInScrollableSection) {
                const section = currentScrollableSection;
                const scrollTop = section.scrollTop;
                const scrollHeight = section.scrollHeight;
                const clientHeight = section.clientHeight;
                const maxScroll = scrollHeight - clientHeight;
                
                // セクション内でスクロール可能な範囲かチェック
                const canScrollUp = scrollTop > 0;
                const canScrollDown = scrollTop < maxScroll - 1;
                
                // セクション内でスクロール可能な場合のみ有効化
                if (canScrollUp || canScrollDown) {
                    isInScrollableSection = true;
                }
            }
        } else {
            // スクロール位置が変化している場合、アニメーション中
            isScrollAnimationComplete = false;
            lastScrollPosition = currentScrollPosition;
            // 再度チェック
            scrollAnimationCheckTimeout = setTimeout(checkScrollAnimationComplete, 50);
        }
    }

    // スクロールイベントでアニメーション完了を検知
    let scrollCheckTimeout = null;
    window.addEventListener('scroll', () => {
        isScrollAnimationComplete = false;
        lastScrollPosition = window.pageYOffset || document.documentElement.scrollTop;
        
        // スクロールが停止したかチェック
        if (scrollCheckTimeout) {
            clearTimeout(scrollCheckTimeout);
        }
        scrollCheckTimeout = setTimeout(() => {
            checkScrollAnimationComplete();
        }, 150); // 150ms後にチェック（smooth scrollの完了を待つ）
    }, { passive: true });

    scrollableSections.forEach(section => {
        // セクションがビューポートに入ったときに、スクロール位置を最上部にリセット
        let hasResetScroll = false;
        let resetTimeout = null;
        
        // セクションがビューポートの中央に来たら、ページ全体のscroll-snapを無効化
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    // セクションが初めてビューポートに入ったとき、スクロール位置を最上部にリセット
                    if (!hasResetScroll) {
                        // リクエストアニメーションフレームで最適化
                        requestAnimationFrame(() => {
                            section.scrollTop = 0;
                            hasResetScroll = true;
                        });
                    }
                    
                    // スクロールアニメーション完了を待つ
                    isScrollAnimationComplete = false;
                    lastScrollPosition = window.pageYOffset || document.documentElement.scrollTop;
                    
                    // アニメーション完了をチェック
                    scrollAnimationCheckTimeout = setTimeout(() => {
                        checkScrollAnimationComplete();
                    }, 100);
                    
                    currentScrollableSection = section;
                    // アニメーション完了までセクション内スクロールは無効化
                    isInScrollableSection = false;
                    document.body.classList.add('scrolling-section');
                } else {
                    // セクションから完全に出たら、フラグを解除
                    if (currentScrollableSection === section) {
                        currentScrollableSection = null;
                        isInScrollableSection = false;
                        isScrollAnimationComplete = false;
                        document.body.classList.remove('scrolling-section');
                        // セクションから出たら、リセットフラグも解除（次回入ったときに再リセット）
                        hasResetScroll = false;
                        if (resetTimeout) {
                            clearTimeout(resetTimeout);
                            resetTimeout = null;
                        }
                        if (scrollAnimationCheckTimeout) {
                            clearTimeout(scrollAnimationCheckTimeout);
                            scrollAnimationCheckTimeout = null;
                        }
                    }
                }
            });
        }, {
            root: null,
            rootMargin: '-20% 0px -20% 0px', // 画面の中央60%に入ったら検知
            threshold: 0
        });

        observer.observe(section);
        
        // 初期状態でセクションがビューポート内にある場合もリセット
        requestAnimationFrame(() => {
            const rect = section.getBoundingClientRect();
            if (rect.top < window.innerHeight && rect.bottom > 0) {
                section.scrollTop = 0;
                hasResetScroll = true;
                // 初期状態ではアニメーション完了とみなす
                isScrollAnimationComplete = true;
            }
        });
    });

    // ホイールイベントでセクション内スクロールを制御（throttleで最適化）
    let wheelTimeout = null;
    document.addEventListener('wheel', (e) => {
        // スクロールアニメーションが完了していない場合は、セクション内スクロールを無効化
        if (!isScrollAnimationComplete || !currentScrollableSection) {
            return;
        }

        // セクション内スクロールが有効化されていない場合、有効化を試みる
        if (!isInScrollableSection && currentScrollableSection) {
            const section = currentScrollableSection;
            const scrollTop = section.scrollTop;
            const scrollHeight = section.scrollHeight;
            const clientHeight = section.clientHeight;
            const maxScroll = scrollHeight - clientHeight;
            
            // セクション内でスクロール可能な範囲かチェック
            const canScrollUp = scrollTop > 0;
            const canScrollDown = scrollTop < maxScroll - 1;
            
            // セクション内でスクロール可能な場合のみ有効化
            if (canScrollUp || canScrollDown) {
                isInScrollableSection = true;
            } else {
                return;
            }
        }

        if (!isInScrollableSection || !currentScrollableSection) {
            return;
        }

        const section = currentScrollableSection;
        const scrollTop = section.scrollTop;
        const scrollHeight = section.scrollHeight;
        const clientHeight = section.clientHeight;
        const maxScroll = scrollHeight - clientHeight;

        // セクション内でスクロール可能な範囲かチェック
        const canScrollUp = scrollTop > 0;
        const canScrollDown = scrollTop < maxScroll - 1;

        // セクション内でスクロール可能な場合、ページ全体のスクロールを防止
        if ((e.deltaY > 0 && canScrollDown) || (e.deltaY < 0 && canScrollUp)) {
            e.preventDefault();
            // requestAnimationFrameで最適化
            requestAnimationFrame(() => {
                section.scrollTop += e.deltaY;
            });
        } else {
            // セクションの端に到達したら、ページ全体のスクロールを許可
            if (wheelTimeout) {
                clearTimeout(wheelTimeout);
            }
            wheelTimeout = setTimeout(() => {
                document.body.classList.remove('scrolling-section');
                isInScrollableSection = false;
            }, 100);
        }
    }, { passive: false });
}

// エクスポート
window.AlchemyStars = {
    initializeNavigation,
    initializeFAQ,
    initializeScrollAnimations,
    initializeScrollEffects,
    initializeMobileMenu,
    initializeSectionScroll,
    setScrollAnimationComplete: (value) => {
        isScrollAnimationComplete = value;
    }
};