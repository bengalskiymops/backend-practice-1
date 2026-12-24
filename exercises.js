// 1. Создание массива с 4 любимыми предметами
const favoriteSubjects = ["Математика", "Программирование", "Физика", "Базы данных"];

// 2. Вывод всего массива и его длины
console.log("Массив предметов:", favoriteSubjects);
console.log("Длина массива:", favoriteSubjects.length);

// 3. Вывод первого и последнего элементов (через length - 1)
console.log("Первый предмет:", favoriteSubjects[0]);
console.log("Последний предмет:", favoriteSubjects[favoriteSubjects.length - 1]);

// 4. Изменение второго элемента массива на новое значение и вывод
favoriteSubjects[1] = "Алгоритмы";
console.log("Изменённый массив:", favoriteSubjects);

// 5. Добавление пятого предмета в конец с помощью push()
favoriteSubjects.push("Веб-разработка");
console.log("Итоговый массив:", favoriteSubjects);



// Функция для определения категории оценки
function getGradeLetter(score) {
    if (score >= 85) {
        return "Отлично";
    } else if (score >= 70) {
        return "Очень хорошо";
    } else if (score >= 50) {
        return "Удовлетворительно";
    } else {
        return "Не сдано";
    }
}

// Проверка функции на разных значениях
console.log(getGradeLetter(90)); // Отлично
console.log(getGradeLetter(75)); // Очень хорошо
console.log(getGradeLetter(60)); // Удовлетворительно
console.log(getGradeLetter(30)); // Не сдано

// Дополнительно: проверка допуска к зачёту с использованием оператора &&
function checkExamPass(score, attendance) {
    if (score >= 50 && attendance >= 80) {
        return "Допущен к зачёту";
    } else {
        return "Не допущен";
    }
}

console.log(checkExamPass(65, 85)); // Допущен к зачёту
console.log(checkExamPass(45, 90)); // Не допущен (оценка ниже 50)


const scores = [65, 90, 45, 78, 88, 30, 100];

let passedCount = 0;
let totalSum = 0;

// Используем цикл замера for...of с индексом (или классический for)
for (let i = 0; i < scores.length; i++) {
    const studentNum = i + 1;
    const currentScore = scores[i];
    
    // 1. Вывод каждой оценки с номером студента
    console.log(`Студент ${studentNum}: ${currentScore}`);
    
    // 2. Подсчет сдавших (оценка >= 50)
    if (currentScore >= 50) {
        passedCount++;
    }
    
    // 3. Суммирование оценок
    totalSum += currentScore;
}

console.log(`Количество студентов, сдавших экзамен: ${passedCount}`);
console.log(`Сумма всех оценок: ${totalSum}`);


// а) Обычная функция проверки на чётность
function isEven(number) {
    return number % 2 === 0;
}
console.log("Обычная функция (4):", isEven(4)); // true
console.log("Обычная функция (5):", isEven(5)); // false

// б) Стрелочная функция под именем isEvenArrow
const isEvenArrow = (number) => {
    return number % 2 === 0;
};
console.log("Стрелочная функция (4):", isEvenArrow(4)); // true

// в) Стрелочная функция averageOfTwo с неявным возвратом (implicit return)
const averageOfTwo = (a, b) => (a + b) / 2;
console.log("Среднее значение (10 и 20):", averageOfTwo(10, 20)); // 15



const students = [
  { name: "Мария", score: 92 },
  { name: "Иван", score: 58 },
  { name: "Ольга", score: 40 },
  { name: "Пётр", score: 77 },
  { name: "Анна", score: 65 },
];

// 1. map: создаем массив, содержащий только имена студентов
const studentNames = students.map(student => student.name);
console.log("Имена студентов:", studentNames);

// 2. filter: массив только из студентов, сдавших экзамен (score >= 50)
const passedStudents = students.filter(student => student.score >= 50);
console.log("Студенты, сдавшие экзамен:", passedStudents);

// 3. reduce: вычисление среднего балла всех студентов
const totalScore = students.reduce((sum, student) => sum + student.score, 0);
const averageScore = totalScore / students.length;
console.log("Средний балл всех студентов:", averageScore);

// 4. find: поиск первого студента с результатом выше 90
const topStudent = students.find(student => student.score > 90);
console.log("Студент с результатом выше 90:", topStudent ? topStudent.name : "не найден");



// 1. Создание объекта course со свойствами и методом describe()
const course = {
    title: "Современный JavaScript",
    hours: 108,
    instructor: "Иванов И.И.",
    describe: function() {
        console.log(`Курс «${this.title}» вел преподаватель ${this.instructor}, объем: ${this.hours} часов.`);
    }
};

// Вызов метода describe()
course.describe();

// 2. Добавление нового свойства level после создания объекта и вывод объекта
course.level = "Базовый";
console.log("Объект course целиком:", course);


// Используем объект course из предыдущего упражнения с Template Literals
const courseDescription = `Курс «${course.title}» рассчитан на ${course.hours} часов`;
console.log(courseDescription);


// а) Деструктуризация объекта course
const courseData = { title: "JavaScript", hours: 108, instructor: "Иванов И.И." };
const { title, hours } = courseData;
console.log(`Изучаемый предмет: ${title, hours}, продолжительность: ${hours} часов.`);

// б) Spread: объединение массивов и добавление своего имени
const groupA = ["Мария", "Иван"];
const groupB = ["Пётр", "Ольга"];
const allStudents = [...groupA, ...groupB, "Алексей"];
console.log("Объединенный массив студентов:", allStudents);

// в) Rest: функция sumAll, принимающая любое количество чисел
const sumAll = (...nums) => {
    return nums.reduce((total, n) => total + n, 0);
};

console.log("Сумма чисел (1, 2, 3, 4):", sumAll(1, 2, 3, 4)); // 10
console.log("Сумма чисел (10, 20, 30):", sumAll(10, 20, 30)); // 60