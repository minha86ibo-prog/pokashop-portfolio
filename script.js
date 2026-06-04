/**
 * Poka Friends Responsive Interaction Logic
 * 포카프렌즈 반응형 인터랙션 로직 공통 구성
 */
document.addEventListener('DOMContentLoaded', () => {

    // 1. Desktop Smooth Scroll / 데스크톱 내비게이션 클릭 시 해당 섹션 부드러운 이동 기능
    const menuLinks = document.querySelectorAll('.desktop-menu a');
    
    menuLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault(); // 기본 링크 이동 동작 방지
            
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                // 상단 고정 헤더의 높이(약 70px~80px)만큼 여백을 두어 콘텐츠가 헤더에 가려지지 않도록 계산
                const headerHeight = document.querySelector('.header').offsetHeight || 80;
                const targetPosition = targetSection.offsetTop - headerHeight;
                
                // 해당 위치로 부드럽게 스크롤 이동
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // 2. Mobile Tabbar Dynamic Activation / 모바일 고정 하단바 활성화 토글 로직
    const mobileNavItems = document.querySelectorAll('.mobile-bottom-nav .nav-item');

    mobileNavItems.forEach(item => {
        item.addEventListener('click', function (e) {
            e.preventDefault();
            mobileNavItems.forEach(nav => nav.classList.remove('active'));
            this.classList.add('active');
        });
    });

    // 3. Scroll Reveal Animation for Dashboard Quality / 프리미엄 감성을 위한 스크롤 등장 애니메이션 효과
    const animatedElements = document.querySelectorAll('.principle-card, .process-step, .tech-grid');

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const revealOnScroll = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target); // Trigger only once / 한 번 연출 후 관찰 해제
            }
        });
    }, observerOptions);

    animatedElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(24px)';
        element.style.transition = 'all 0.65s cubic-bezier(0.25, 1, 0.5, 1)';
        revealOnScroll.observe(element);
    });

    // Active observer to add .active class to reveal sections on scroll
    const activeObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.project-overview, .content-section, .reveal-element').forEach(el => {
        activeObserver.observe(el);
    });

    // 4. Inquiry Modal Logic / 1:1 문의 모달창 제어 로직
    const openModalBtn = document.getElementById('openInquiryModalBtn');
    const closeModalBtn = document.getElementById('closeInquiryModalBtn');
    const inquiryModal = document.getElementById('inquiryModal');
    const inquiryForm = document.getElementById('inquiryForm');

    if (openModalBtn && inquiryModal) {
        openModalBtn.addEventListener('click', (e) => {
            e.preventDefault();
            inquiryModal.classList.add('active');
            document.body.style.overflow = 'hidden'; // 배경 스크롤 방지
        });
    }

    const closeModal = () => {
        if(inquiryModal) {
            inquiryModal.classList.remove('active');
            document.body.style.overflow = '';
        }
    };

    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', closeModal);
    }

    if (inquiryModal) {
        // 배경(overlay) 클릭 시 닫기
        inquiryModal.addEventListener('click', (e) => {
            if (e.target === inquiryModal) {
                closeModal();
            }
        });
    }

    // 폼 제출 
    if (inquiryForm) {
        inquiryForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('문의가 성공적으로 접수되었습니다. (UI 데모)');
            closeModal();
            inquiryForm.reset();
        });
    }
});