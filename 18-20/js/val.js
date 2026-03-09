document.addEventListener("DOMContentLoaded", () => {
    // 1. Элементы модального окна
    const modal = document.getElementById('registrationModal');
    const btnMain = document.getElementById('openModalMain');
    const closeBtn = document.getElementById('closeModal');
    const form = document.getElementById('userForm');
    const result = document.getElementById('result');

    // Логика открытия (ДОБАВЛЯЕМ К СТАРЫМ СОБЫТИЯМ)
    if(btnMain) {
        btnMain.onclick = (e) => {
            e.preventDefault();
            modal.style.display = 'flex';
        };
    }

    if(closeBtn) {
        closeBtn.onclick = () => modal.style.display = 'none';
    }

    // Закрытие при клике по фону
    window.addEventListener('click', (e) => {
        if(e.target == modal) modal.style.display = 'none';
    });

    // 2. Валидация (Задания 1, 2, 3)
    if(form) {
        form.addEventListener('submit', function(event) {
            event.preventDefault();

            // ПОЛУЧЕНИЕ ДАННЫХ (Задание 1)
            const nameValue = form.name.value.trim();
            const emailValue = form.email.value.trim();
            const cityValue = form.city.value;
            const genderNode = form.querySelector('input[name="gender"]:checked');
            const genderValue = genderNode ? genderNode.value : "";

            // ВАЛИДАЦИЯ RegExp (Задания 2 и 3)
            const nameRegex = /^[А-Яа-яЁёA-Za-z\s]+$/; // Регулярка
            
            if (nameValue.length < 2 || !nameRegex.test(nameValue)) {
                alert("Введите корректное имя (только буквы)!");
                return;
            }

            // Использование методов String и RegExp (Задание 3.2)
            const emailParts = emailValue.split("@"); // split
            const hasAt = /@/.test(emailValue); // test
            
            // Если всё ок - выводим данные (Задание 1.2)
            result.innerHTML = `
                <div style="background: #e7f3ef; padding: 10px; border-radius: 5px;">
                    <h4>Успех!</h4>
                    <p>Имя: ${nameValue.toUpperCase()}</p>
                    <p>Email: ${emailValue}</p>
                    <p>Домен: ${emailParts[1] || 'нет'}</p>
                </div>
            `;
            
            console.log("Регистрация прошла. Exec:", nameRegex.exec(nameValue));
        });
    }
});