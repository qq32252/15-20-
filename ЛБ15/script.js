const output = document.getElementById("output");

// функция для удобного вывода
function print(title, text) {
    output.innerHTML += `
        <div class="block">
            <h3>${title}</h3>
            <p>${text}</p>
        </div>
    `;
}

// 1. Создание пользовательского объекта
let student = {
    name: "вЛАД",
    age: 19,
    group: "ИС-21",

    study: function () {
        return "Студент учится";
    }
};

print("Пользовательский объект student", JSON.stringify(student));

// 2. Доступ к свойствам объекта
print("Имя студента", student.name);
print("Возраст студента", student.age);

// 3. Вызов метода объекта
print("Метод study()", student.study());

// 4. Проверка существования свойства
print("Свойство 'group' существует", "group" in student);
print("Свойство 'course' существует", "course" in student);

// 5. Добавление нового свойства
student.course = 2;
print("Добавлено свойство course", JSON.stringify(student));

// 6. Удаление свойства
delete student.age;
print("После удаления свойства age", JSON.stringify(student));

// 7. Перебор свойств объекта
let props = "";
for (let key in student) {
    props += `${key} : ${student[key]}<br>`;
}
print("Перебор свойств объекта student", props);


// ===== ПРАКТИЧЕСКАЯ ЧАСТЬ (ООП) =====

// Создание класса
class Car {
    constructor(brand, year) {
        this.brand = brand;
        this.year = year;
    }

    showInfo() {
        return `Марка автомобиля: ${this.brand}<br>Год выпуска: ${this.year}`;
    }
}

// Создание объекта класса
let car1 = new Car("Toyota", 2020);

// Вызов метода класса
print("Объект класса Car", car1.showInfo());
