# ⛳ Міні-гольф (lite, навчальний)

**Мета:** дуже простий проєкт, який виглядає як робота новачка, але при цьому торкається більшості тем курсу.

## Запуск
Просто відкрий `index.html` у браузері (можна через VS Code Live Server). Ніяких серверів чи `npm` не потрібно.

## Покриття тем (коротко)
- **1.1 База JS** — вирази/оператори/приведення типів (`utils.js`, `main.js`).
- **2 Масиви/цикли/функції** — обхід масивів рівнів, цикли в `utils.js`/`game.js`.
- **3 Debug/Exceptions/Memory** — `console.log`, прості `try/catch` в `storage.js` (JSON.parse).
- **4 OOP/Об'єкти/Класи** — невеликий клас `BestStore` та об'єкти м'яча/рівнів.
- **5 DOM** — робота з елементами, canvas-малювання (`main.js`, `game.js`).
- **6 BOM/Events** — `window.addEventListener('resize')`, `alert`.
- **7 RegExp + бібліотеки** — валідація імені (`isValidName`), використано **lodash** (throttle) і **jQuery** (toggle help).
- **8 Spread/Destructuring/Symbol/Set/Map/ES Modules** — деструктуризація координат, `Set`/`Map`, `Symbol PRIVATE`, модулі `import/export`.
- **9 Async JS** — `async/await` у `storage.js` і `startBtn` (імітація бекенда).
- **12–14 TypeScript** — файл `ts/types-demo.ts` з базовими типами/об'єктом/функцією (не впливає на гру).

> Теми 10–11 (Node.js / Fullstack) тут **спеціально пропущено**, щоб лишити проєкт простим.

## Файли
- `index.html` — підключає jQuery та lodash через CDN; головний модуль `js/main.js`
- `styles.css` — мінімальні стилі
- `js/utils.js` — утиліти (regex, Symbol, Set/Map, середнє тощо)
- `js/game.js` — рівні, фізика м'яча, малювання
- `js/storage.js` — "мок" збереження через `localStorage` (async/await)
- `js/main.js` — склейка всього разом (DOM/BOM/події)
- `ts/types-demo.ts` — дуже короткий приклад на TypeScript

## Ігролад
- Клік по м’ячу → потягни → відпусти, щоб вдарити.
- Кнопка **Старт** зберігає ім'я (перевіряється регуляркою).
- **Перезапустити** — повертає м’яч на старт.
- **Рівень** — обирай один із 3.
- **?** — показати/сховати підказку (jQuery).
