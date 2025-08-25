


document.addEventListener('DOMContentLoaded', function () {
            // ===== جعل شريط التنقل ثابتًا ولا يختفي =====
            const navbar = document.querySelector('.navbar');
            
            // إزالة أي كود سابق كان يخفي الشريط
            window.addEventListener('scroll', function() {
                // إبقاء الشريط ثابتًا دائمًا في الأعلى
                navbar.style.top = '0';
            });

            // ===== تأثير الضغط على الروابط =====
            const navLinks = document.querySelectorAll('.nav-link');
            navLinks.forEach(link => {
                link.addEventListener('click', function (e) {
                    e.preventDefault();
                    this.classList.add('active');
                    setTimeout(() => {
                        this.classList.remove('active');
                    }, 350);
                });
            });

            // ===== حركة الشعار =====
            const logo = document.querySelector('.logo');
            logo.addEventListener('mouseenter', () => {
                logo.style.transform = 'translateY(-4px)';
                logo.style.textShadow = '0 4px 15px rgba(249,245,235,0.5)';
            });
            logo.addEventListener('mouseleave', () => {
                logo.style.transform = 'translateY(0)';
                logo.style.textShadow = 'none';
            });

            // ===== حركة الأرقام المعدلة =====
            // ===== حركة الأرقام المعدلة =====
const statsSection = document.querySelector('.stats');
const stats = document.querySelectorAll('.stat h3');
let statsAnimated = false;

function isInViewport(element) {
    const rect = element.getBoundingClientRect();
    return rect.top < window.innerHeight && rect.bottom >= 0;
}

function animateStats() {
    stats.forEach(stat => {
        const target = parseInt(stat.getAttribute('data-target'));
        let counter = 0;
        const duration = 2000; // مدة الحركة بالميلي ثانية
        const increment = target / (duration / 20); // حساب قيمة الزيادة لكل خطوة
        
        const timer = setInterval(() => {
            counter += increment;
            if (counter >= target) {
                counter = target;
                clearInterval(timer);
            }
            stat.textContent = Math.floor(counter) + (stat.textContent.includes('+') ? '+' : '');
        }, 20);
    });
}

            // تحقق من ظهور الأرقام عند التمرير
            window.addEventListener('scroll', function () {
                if (!statsAnimated && isInViewport(statsSection)) {
                    animateStats();
                    statsAnimated = true;
                }
            });

            // تحقق من ظهور الأرقام عند تحميل الصفحة
            if (isInViewport(statsSection)) {
                animateStats();
                statsAnimated = true;
            }

            // ===== تحسين تجربة النقر على الأزرار =====
            const buttons = document.querySelectorAll('.btn, .btn-explore');
            buttons.forEach(button => {
                button.addEventListener('click', function(e) {
                    e.preventDefault();
                    
                    // تأثير النقر
                    this.style.transform = 'scale(0.95)';
                    
                    // إعادة الحجم الأصلي بعد فترة قصيرة
                    setTimeout(() => {
                        this.style.transform = '';
                    }, 200);
                    
                    // هنا يمكنك إضافة أي وظيفة إضافية للنقر
                    console.log('تم النقر على: ' + this.textContent);
                });
            });
        });
