// Валидация формы
const usernameInput = document.getElementById('username');
const passwordInput = document.getElementById('password');
const usernameError = document.getElementById('usernameError');
const passwordError = document.getElementById('passwordError');

if (usernameInput) {
    usernameInput.addEventListener('input', () => {
        if (usernameInput.value.length < 3 && usernameInput.value.length > 0) {
            usernameError.textContent = 'Логин должен быть не менее 3 символов';
        } else {
            usernameError.textContent = '';
        }
    });
}

if (passwordInput) {
    passwordInput.addEventListener('input', () => {
        if (passwordInput.value.length < 5 && passwordInput.value.length > 0) {
            passwordError.textContent = 'Пароль должен быть не менее 5 символов';
        } else {
            passwordError.textContent = '';
        }
    });
}

// Класс для вывода данных формы в консоль (ООП)
class FormDataLogger {
    constructor(login, password, isConsentGiven) {
        this.login = login;
        this.password = password;
        this.isConsentGiven = isConsentGiven;
        this.timestamp = new Date().toLocaleString('ru-RU');
    }

    logToConsole() {
        console.log('--- ДАННЫЕ ФОРМЫ АВТОРИЗАЦИИ ---');
        console.log('Логин:', this.login);
        console.log('Пароль:', '*'.repeat(this.password.length));
        console.log('Согласие на обработку:', this.isConsentGiven ? 'ДА' : 'НЕТ');
        console.log('Время отправки:', this.timestamp);
        console.log('--------------------------------');
    }
}

// Отправка формы (POST-запрос)
const form = document.getElementById('loginForm');
if (form) {
    form.addEventListener('submit', async (event) => {
        event.preventDefault();

        const login = usernameInput.value.trim();
        const password = passwordInput.value;
        const consent = document.getElementById('consent').checked;

        if (login.length < 3 || password.length < 5) {
            alert('Исправьте ошибки в форме перед отправкой.');
            return;
        }

        const logger = new FormDataLogger(login, password, consent);
        logger.logToConsole();

        try {
            const response = await fetch('http://127.0.0.1:3000/users', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ login, password, consent })
            });
            
            if (!response.ok) throw new Error('Ошибка сервера');
            
            alert('Данные успешно отправлены на сервер!');
            form.reset();
            usernameError.textContent = '';
            passwordError.textContent = '';
        } catch (error) {
            console.error('Ошибка отправки:', error);
            alert('Не удалось отправить данные. Проверьте, запущен ли сервер.');
        }
    });
}

// Асинхронная загрузка новостей (GET-запрос)
async function loadNews() {
    const newsList = document.getElementById('newsList');
    if (!newsList) return;

    try {
        const response = await fetch('http://127.0.0.1:3000/news');
        if (!response.ok) throw new Error('Ошибка при загрузке новостей');
        
        const news = (await response.json()).data;
        newsList.innerHTML = '';
        
        news.forEach(item => {
            const article = document.createElement('article');
            article.className = 'news-card';
            article.innerHTML = `
                <p class="news-card__date">${item.date}</p>
                <h2 class="news-card__title">${item.title}</h2>
                <p class="news-card__text">${item.text}</p>
            `;
            newsList.appendChild(article);
        });
    } catch (error) {
        console.error('Ошибка загрузки новостей:', error);
        newsList.innerHTML = '<p style="color: #E08592; text-align: center; width: 100%;">Не удалось загрузить новости. Сервер недоступен.</p>';
    }
}

document.addEventListener('DOMContentLoaded', loadNews);

// Периодическое обновление раз в 5 минут (300 000 мс)
setInterval(loadNews, 300000);