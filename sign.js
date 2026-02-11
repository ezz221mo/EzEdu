document.addEventListener('DOMContentLoaded', () => {
    // التحقق من وجود Firebase
    const auth = typeof firebase !== 'undefined' ? firebase.auth() : null;
    const googleProvider = auth ? new firebase.auth.GoogleAuthProvider() : null;

    const loginForm = document.getElementById('loginForm');

    // --- 1. نظام التنبيهات الاحترافي (Toast) ---
    const showToast = (message, type = 'error') => {
        let container = document.getElementById('toast-container');
        if (!container) {
            container = document.createElement('div');
            container.id = 'toast-container';
            document.body.appendChild(container);
        }
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.innerHTML = `
            <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}"></i>
            <span>${message}</span>
        `;
        container.appendChild(toast);
        
        setTimeout(() => {
            toast.classList.add('toast-fade-out');
            setTimeout(() => toast.remove(), 500);
        }, 4000);
    };

    // --- 2. تسجيل الدخول العادي عبر الـ API ---
    if (loginForm) {
        loginForm.addEventListener('submit', async (e) => {
            e.preventDefault(); 

            const emailValue = document.getElementById('email').value;
            const passwordValue = document.getElementById('password').value;
            const submitBtn = loginForm.querySelector('.btn-submit');
            const originalText = submitBtn.innerHTML;

            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Loading...';
            submitBtn.disabled = true;

            const loginPrams = new URLSearchParams();
            loginPrams.append('username', emailValue);
            loginPrams.append('password', passwordValue);

            try {
                const response = await fetch('https://evolve.atharbackroom.site/api/v1/auth/login', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                        'Accept': 'application/json'
                    },
                    body: loginPrams.toString()
                });

                const data = await response.json(); 

                if (response.ok) {
                    localStorage.setItem('accessToken', data.access_token);
                    if (data.refresh_token) localStorage.setItem('refreshToken', data.refresh_token);

                    showToast('Login successful! Redirecting...', 'success');

                    // التحقق من نوع المستخدم للتوجيه
                    const userResponse = await fetch('https://evolve.atharbackroom.site/api/v1/users/me', {
                        method: 'GET',
                        headers: { 'Authorization': `Bearer ${data.access_token}` }
                    });

                    if (userResponse.ok) {
                        const userData = await userResponse.json();
                        setTimeout(() => {
                            window.location.href = userData.role === 'Parent' ? 'parent.html' : 'Dashboard.html';
                        }, 1500);
                    } else {
                        window.location.href = 'Dashboard.html';
                    }
                } else {
                    showToast('Invalid email or password', 'error');
                }
            } catch (error) {
                showToast('Server connection error!', 'error');
            } finally {
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
            }
        });
    }

    // --- 3. تسجيل الدخول عبر Google ---
    const googleBtn = document.querySelector('.social-btn.google');
    if (googleBtn && auth) {
        googleBtn.addEventListener('click', async () => {
            try {
                const result = await auth.signInWithPopup(googleProvider);
                const user = result.user;
                
                showToast(`Welcome ${user.displayName}!`, 'success');
                
                localStorage.setItem('userEmail', user.email);
                localStorage.setItem('userName', user.displayName);

                setTimeout(() => { window.location.href = "Dashboard.html"; }, 1500);
            } catch (error) {
                showToast(error.message, 'error');
            }
        });
    }

    // --- 4. إظهار/إخفاء الباسورد ---
    const toggleBtn = document.querySelector('.toggle-password');
    if (toggleBtn) {
        toggleBtn.addEventListener('click', function() {
            const passInput = document.getElementById('password');
            const icon = this.querySelector('i');
            passInput.type = passInput.type === 'password' ? 'text' : 'password';
            icon.classList.toggle('fa-eye-slash');
        });
    }
});