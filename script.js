// الحصول على عنصر الشاشة لتبسيط التعامل معه
const screen = document.getElementById('screen');

// دالة تفاعلية مخصصة لتشغيل صوت النقرة
function playClick() {
    const sound = document.getElementById('click-sound');
    if (sound) {
        sound.currentTime = 0; // لإعادة الصوت من البداية لو نقر الطفل بسرعة
        sound.play().catch(err => console.log("الصوت ينتظر تفاعل المستخدم"));
    }
}

// 1. دالة لإضافة الأرقام أو العمليات إلى الشاشة عند الضغط عليها
function appendValue(value) {
    playClick(); // تشغيل الصوت مع كل رقم أو عملية تفاعلياً
    if (screen.value === '0' && value !== '.') {
        screen.value = value; // استبدال الصفر الأول
    } else {
        screen.value += value; // إضافة القيمة بجانب القيم السابقة
    }
}

// 2. دالة لمسح الشاشة بالكامل (زر C)
function clearScreen() {
    playClick(); // تشغيل الصوت
    screen.value = '';
}

// 3. دالة لحذف آخر رقم تم إدخاله (زر الحذف ⌫)
function deleteLast() {
    playClick(); // تشغيل الصوت
    screen.value = screen.value.slice(0, -1);
}

// 4. دالة حساب الناتج عند الضغط على (=)
function calculate() {
    playClick(); // تشغيل الصوت
    try {
        if (screen.value !== '') {
            screen.value = eval(screen.value);
        }
    } catch (error) {
        // رسالة لطيفة للأطفال في حال وجود خطأ رياضي
        screen.value = 'خطأ رائع! 🖐️'; 
        setTimeout(clearScreen, 1500); // مسح الخطأ بعد ثانية ونصف تلقائياً
    }
}

// 5. دالة سحرية لتبديل لون خلفية الآلة الحاسبة
function changeTheme() {
    playClick(); // تشغيل الصوت
    const calculator = document.querySelector('.calculator');
    calculator.classList.toggle('magic-theme'); // إضافة أو إزالة التصميم الأزرق
}