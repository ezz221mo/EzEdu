document.addEventListener('DOMContentLoaded', () => {
    const forgotForm = document.getElementById('forgotPasswordForm');
    const formState = document.getElementById('formState');
    const successState = document.getElementById('successState');
    const emailInput = document.getElementById('email');

    // تأكد إن حالة النجاح مخفية في البداية
    if(successState) successState.style.display = 'none';

    if (forgotForm) {
        forgotForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const emailValue = emailInput.value;
            const submitBtn = forgotForm.querySelector('.btn-submit');
            
            // تغيير حالة الزرار
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
            submitBtn.disabled = true;

            try {
                /* ملاحظة للمستقبل: 
                   هنا المفروض يكون فيه fetch لـ API نسيان كلمة السر
                   مثلاً: /api/v1/auth/forgot-password
                */
                
                // هنفترض إن العملية نجحت بعد ثانيتين (تجربة للمستخدم)
                await new Promise(resolve => setTimeout(resolve, 1500));

                // إخفاء الـ Form وإظهار رسالة النجاح
                formState.style.display = 'none';
                successState.style.display = 'block';

            } catch (error) {
                alert('Something went wrong. Please try again later.');
                submitBtn.innerHTML = 'Send Reset Link';
                submitBtn.disabled = false;
            }
        });
    }
});