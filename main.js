const students = [
  { 
    id: 1,
    name: "Tom", 
    age: 18, 
    city: "Bishkek",
    grades: [5, 4, 3, 5],
    hobbies: ["football", "gaming"],
    isGraduated: false
  },
  { 
    id: 2,
    name: "Anna", 
    age: 20, 
    city: "Osh",
    grades: [3, 2, 4, 3],
    hobbies: ["reading", "painting", "yoga"],
    isGraduated: true
  },
  { 
    id: 3,
    name: "Bob", 
    age: 19, 
    city: "Karakol",
    grades: [5, 5, 5, 4],
    hobbies: [],
    isGraduated: false
  },
  { 
    id: 4,
    name: "Lisa", 
    age: 22, 
    city: "Bishkek",
    grades: [4, 5, 5, 5],
    hobbies: ["volleyball", "travel"],
    isGraduated: true
  },
  { 
    id: 5,
    name: "John", 
    age: 21, 
    city: "Talas",
    grades: [2, 3, 2, 4],
    hobbies: ["movies", "football"],
    isGraduated: false
  },
  { 
    id: 6,
    name: "Mila", 
    age: 23, 
    city: "Osh",
    grades: [5, 4, 4, 5],
    hobbies: ["reading", "cooking"],
    isGraduated: true
  },
  { 
    id: 7,
    name: "Alex", 
    age: 19, 
    city: "Naryn",
    grades: [3, 3, 4, 3],
    hobbies: ["music", "football"],
    isGraduated: false
  },
  { 
    id: 8,
    name: "Kate", 
    age: 20, 
    city: "Bishkek",
    grades: [4, 4, 5, 5],
    hobbies: ["dance", "photography"],
    isGraduated: true
  },
  { 
    id: 9,
    name: "Nick", 
    age: 18, 
    city: "Talas",
    grades: [5, 5, 4, 5],
    hobbies: ["gaming", "reading"],
    isGraduated: false
  },
  { 
    id: 10,
    name: "Sara", 
    age: 21, 
    city: "Osh",
    grades: [4, 5, 3, 4],
    hobbies: ["travel", "yoga"],
    isGraduated: true
  }
];

students.push = [
    { id: 7, name: "Alex", age: 19, city: "Naryn", grades: [3, 3, 4, 3], hobbies: ["music", "football"], isGraduated: false },
    { id: 8, name: "Kate", age: 20, city: "Bishkek", grades: [4, 4, 5, 5], hobbies: ["dance", "photography"], isGraduated: true },
    { id: 9, name: "Nick", age: 18, city: "Talas", grades: [5, 5, 4, 5], hobbies: ["gaming", "reading"], isGraduated: false },
    { id: 10, name: "Sara", age: 21, city: "Osh", grades: [4, 5, 3, 4], hobbies: ["travel", "yoga"], isGraduated: true }
];

const listContainer = document.getElementById('students-list');

function renderCards(data) {
    listContainer.innerHTML = ''; 
    data.forEach(student => {
        const card = document.createElement('div');
        card.className = 'card';
const statusColor = student.isGraduated ? 'green' : 'red';
        card.innerHTML = `
            <div class="status-dot ${statusColor}"></div>
            <h3>${student.name}</h3>
            <p><b>Возраст:</b> ${student.age}</p>
            <p><b>Город:</b> ${student.city}</p>
            <p><b>Оценки:</b> ${student.grades.join(', ')}</p>
            <p class="hobbies"><b>Хобби:</b> ${student.hobbies.join(', ')}</p>
        `;
        listContainer.appendChild(card);
    });
}

const input = document.getElementById('searchInput');
const btn = document.getElementById('searchBtn');

function handleSearch() {
    const value = input.value.trim().toLowerCase(); 
    const index = students.findIndex(s => s.name.toLowerCase() === value);
    
    if (index !== -1) {
        alert("Индекс: " + index);
    } else {
        alert("Не найден");
    }
}

btn.addEventListener('click', handleSearch);

input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        handleSearch();
    }
});

renderCards(students);

const allNames = students.map(s => s.name); 
console.log(allNames);
console.log(" Студенты (<=19):", students.filter(s => s.age <= 19));

const studentsWithGPA = students.map(s => ({
    id: s.id,
    name: s.name,
    grade: s.grades.reduce((a, b) => a + b, 0) / s.grades.length
}));

console.log(" Средний балл:", studentsWithGPA);
console.log(" Выпускников:", students.filter(s => s.isGraduated).length);
const reversed = [...students].reverse(); 
console.log(" Перевернутый массив (копия):", reversed);

