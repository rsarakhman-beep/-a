document.getElementById('loginForm').addEventListener('submit', function(event) {
    // Зупиняємо стандартне перезавантаження сторінки при натисканні кнопки
    event.preventDefault(); 

    // Отримуємо значення, які користувач ввів у поля
    const loginValue = document.getElementById('login').value.trim();
    const passwordValue = document.getElementById('password').value.trim();
    const errorMessage = document.getElementById('errorMessage');

    // Очищаємо повідомлення про помилку на випадок, якщо воно там було
    errorMessage.textContent = "";

    // Перевіряємо логін та пароль (тут встановлено admin та 12345)
    if (loginValue === "admin" && passwordValue === "12345") {
        
        // ПРАВИЛЬНИЙ ВХІД: Переадресація на інший сайт
        // Вставте своє посилання між лапками замість "https://ВАШЕ_ПОСИЛАННЯ_ТУТ"
        window.location.href = "https://surl.lt/fzrfdf"; 

    } else {
        // НЕПРАВИЛЬНИЙ ВХІД: Виводимо повідомлення про помилку
        errorMessage.textContent = "Невірний логін або пароль!";
    }
});