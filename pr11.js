// тут у нас жёстко хранятся исходные данные
const users = [
  { id: 1, name: "Anna", age: 22, city: "Moscow", isActive: true },
  { id: 2, name: "Oleg", age: 17, city: "Kazan", isActive: false },
  { id: 3, name: "Ivan", age: 30, city: "Moscow", isActive: true },
  { id: 4, name: "Maria", age: 25, city: "Sochi", isActive: false }
];

// зд1 функция которая отвечает за то чтобы показать сколько есть актимвных пользователей (аня и иван)
function getActiveUsers(users) {
  return users.filter(user => user.isActive);
}

// зд2 получаем имена пользователей в консольке
const getUserNames = users => users.map(user => user.name);

// зд3 получаем пользователя по айди
function findUserById(users, id) {
  return users.find(user => user.id === id) || null;
}

// Зд4 стата пользователей
function getUsersStatistics(users) {
  return users.reduce((acc, user) => {
    acc.total++;
    if (user.isActive) {
      acc.active++;
    } else {
      acc.inactive++;
    }
    return acc;
  }, { total: 0, active: 0, inactive: 0 });
}

// Зд5 средний возраст наших пенсионеров
function getAverageAge(users) {
  if (users.length === 0) return 0;
  const totalAge = users.reduce((sum, user) => sum + user.age, 0);
  return totalAge / users.length;
}

// Зд6 где живут эти хоуми
function groupUsersByCity(users) {
  return users.reduce((acc, user) => {
    if (!acc[user.city]) {
      acc[user.city] = [];
    }
    acc[user.city].push(user);
    return acc;
  }, {});
}

//пример

console.log("Активные пользователи:", getActiveUsers(users));
console.log("Имена пользователей:", getUserNames(users));
console.log("Пользователь с id=3:", findUserById(users, 3));
console.log("Статистика пользователей:", getUsersStatistics(users));
console.log("Средний возраст:", getAverageAge(users));
console.log("Пользователи по городам:", groupUsersByCity(users));