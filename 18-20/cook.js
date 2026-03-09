document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById('userForm');
    const result = document.getElementById('result');
    if (!form) return;

    // --- ФУНКЦИИ COOKIE ---
    function setCookie(name, value, days) {
        const date = new Date();
        date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
        document.cookie = `${name}=${encodeURIComponent(value)}; expires=${date.toUTCString()}; path=/`;
    }

    function getCookie(name) {
        const matches = document.cookie.match(new RegExp("(?:^|; )" + name.replace(/([\.$?*|{}\(\)\[\]\\\/\+^])/g, '\\$1') + "=([^;]*)"));
        return matches ? decodeURIComponent(matches[1]) : undefined;
    }

    // --- АВТОЗАПОЛНЕНИЕ ПРИ ЗАГРУЗКЕ ---
    if (getCookie("fullname")) form.elements["fullname"].value = getCookie("fullname");
    if (getCookie("email")) form.elements["email"].value = getCookie("email");

    // --- ОБРАБОТКА ФОРМЫ ---
    form.addEventListener('submit', function(e) {
        e.preventDefault();

        // Берем данные из формы
        const nameVal = form.elements["fullname"].value;
        const emailVal = form.elements["email"].value;
        const hobbiesVal = form.elements["hobbies"].value;

        // СОХРАНЯЕМ В COOKIE (Задание №2)
        setCookie("fullname", nameVal, 7);
        setCookie("email", emailVal, 7);

        // СОХРАНЯЕМ В LOCAL STORAGE (Задание №3)
        localStorage.setItem('user_hobbies', hobbiesVal);

        // ВЫВОДИМ РЕЗУЛЬТАТ НА ЭКРАН
        result.innerHTML = `
            <div style="color: green; padding: 10px; border: 1px solid green; border-radius: 5px;">
                <b>Данные успешно сохранены!</b><br>
                Имя из Cookie: ${getCookie("fullname")}<br>
                Хобби из Storage: ${localStorage.getItem('user_hobbies')}
            </div>
        `;
    });
});