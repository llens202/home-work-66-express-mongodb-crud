# Express — MongoDB Atlas CRUD

## Опис проєкту

Навчальний сервер на Node.js та Express.js для роботи з MongoDB Atlas.

У межах домашнього завдання реалізовано CRUD-операції для колекції `products` за допомогою офіційного MongoDB Node.js Driver.

Проєкт демонструє:

- створення одного або кількох документів;
- отримання документів із використанням projection;
- оновлення одного або кількох документів;
- повну заміну документа;
- видалення одного або кількох документів;
- обробку помилок та повернення HTTP-статусів.

Також сервер містить попередній навчальний функціонал: авторизацію через Passport Local Strategy, сесії, роботу з користувачами через Mongoose, маршрути статей, middleware та шаблонізатори Pug і EJS.

## Технології

- Node.js
- Express.js
- MongoDB Atlas
- MongoDB Node.js Driver
- Mongoose
- Passport.js
- passport-local
- express-session
- bcryptjs
- cookie-parser
- Pug
- EJS
- dotenv
- JavaScript (ES Modules)

## Підключення до MongoDB Atlas

Проєкт використовує два способи роботи з MongoDB:

- **MongoDB Driver** — для CRUD-операцій із колекцією `products`.
- **Mongoose** — для роботи з користувачами та попереднього функціоналу.

Для роботи з товарами використовується база даних `homework65` та колекція `products`.

Рядок підключення зберігається у змінній середовища `MONGODB_URI`.

## Встановлення та запуск

### 1. Клонування репозиторію

Склонуй репозиторій домашнього завдання з GitHub і перейди до його папки:

```bash
git clone https://github.com/llens202/home-work-66-express-mongodb-crud
cd home-work-66-express-mongodb-crud
```

Заміни `<URL-репозиторію>` на фактичну адресу репозиторію на GitHub.

### 2. Встановлення залежностей

```bash
npm install
```

### 3. Налаштування змінних середовища

Створи файл `.env` у корені проєкту:

```env
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster-url>/homework65?retryWrites=true&w=majority
SESSION_SECRET=your_session_secret
NODE_ENV=development
```

Заміни заповнювачі на власні дані MongoDB Atlas. Якщо пароль містить спеціальні символи, їх потрібно належним чином закодувати для URL.

`SESSION_SECRET` використовується для підпису сесій.

Переконайся, що `.env` додано до `.gitignore`. Не публікуй справжні паролі та секрети у відкритому репозиторії.

Для підключення до MongoDB Atlas необхідно налаштувати доступ до кластера та дозволити підключення з відповідної IP-адреси.

### 4. Запуск сервера

```bash
npm start
```

Після успішного запуску в терміналі з'являться повідомлення про підключення до MongoDB та запуск сервера.

Сервер працює за адресою:

`http://localhost:3000`

## CRUD-операції для товарів

Усі маршрути для роботи з товарами мають префікс `/products`.

У прикладах використовується Postman. Для запитів із тілом потрібно вибрати **Body → raw → JSON**.

### 1. Створення одного товару — `insertOne`

**Метод:** `POST`

**URL:** `http://localhost:3000/products`

Тіло запиту:

```json
{
  "name": "Keyboard",
  "price": 1200,
  "quantity": 5
}
```

Приклад успішної відповіді — `201 Created`:

```json
{
  "message": "Product created successfully",
  "productId": "ID_CREATED_BY_MONGODB"
}
```

`productId` — ідентифікатор документа, створений MongoDB.

Якщо не передати обов'язкові поля `name`, `price` або `quantity`, сервер поверне `400 Bad Request`.

### 2. Отримання товарів із projection — `find`

**Метод:** `GET`

**URL:** `http://localhost:3000/products`

Приклад відповіді — `200 OK`:

```json
[
  {
    "_id": "OBJECT_ID",
    "name": "Keyboard",
    "price": 1200,
    "quantity": 5
  },
  {
    "_id": "OBJECT_ID",
    "name": "Monitor",
    "price": 6000,
    "quantity": 3
  }
]
```

Приклад наведено для ілюстрації структури відповіді. Фактичні дані залежать від документів у базі.

Для отримання документів використовується `find()`, а параметр `projection` визначає, які поля повертаються: `name`, `price` і `quantity`. Поле `_id` також повертається, оскільки воно не виключене з projection.

### 3. Створення кількох товарів — `insertMany`

**Метод:** `POST`

**URL:** `http://localhost:3000/products/bulk`

Тіло запиту:

```json
[
  {
    "name": "Mouse",
    "price": 800,
    "quantity": 10
  },
  {
    "name": "Webcam",
    "price": 1500,
    "quantity": 4
  }
]
```

Приклад відповіді — `201 Created`:

```json
{
  "message": "Products created successfully",
  "insertedCount": 2
}
```

`insertedCount` показує кількість створених документів.

Якщо тіло запиту не є непорожнім масивом, сервер повертає `400 Bad Request`.

### 4. Оновлення одного товару — `updateOne`

**Метод:** `PATCH`

**URL:** `http://localhost:3000/products/Keyboard`

Тіло запиту:

```json
{
  "price": 1300
}
```

Приклад відповіді — `200 OK`:

```json
{
  "message": "Product updated successfully",
  "matchedCount": 1,
  "modifiedCount": 1
}
```

Операція `updateOne()` знаходить один документ за полем `name` і змінює передані поля за допомогою `$set`. Інші поля документа залишаються без змін.

- `matchedCount` — кількість документів, що відповідають умові пошуку.
- `modifiedCount` — кількість документів, які фактично змінилися.

Якщо товар не знайдено, сервер повертає `404 Not Found`.

### 5. Оновлення кількох товарів — `updateMany`

**Метод:** `PATCH`

**URL:** `http://localhost:3000/products/update-many`

Тіло запиту не потрібне.

Операція знаходить усі товари, у яких `quantity > 0`, і встановлює для них `inStock: true`.

Приклад відповіді — `200 OK`:

```json
{
  "message": "Products updated successfully",
  "matchedCount": 4,
  "modifiedCount": 4
}
```

Числа у прикладі умовні та залежать від поточного вмісту колекції.

У цьому проєкті фільтр та поля для оновлення задані безпосередньо в контролері. Тому маршрут демонструє роботу `updateMany()`, але не є універсальним маршрутом для довільного масового оновлення.

### 6. Повна заміна товару — `replaceOne`

**Метод:** `PUT`

**URL:** `http://localhost:3000/products/Mouse`

Тіло запиту:

```json
{
  "name": "Gaming Mouse",
  "price": 1800,
  "quantity": 8
}
```

Приклад відповіді — `200 OK`:

```json
{
  "message": "Product replaced successfully",
  "matchedCount": 1,
  "modifiedCount": 1
}
```

Операція `replaceOne()` знаходить документ за початковим значенням `name` у URL і замінює його новим документом.

На відміну від `updateOne()`, повна заміна не зберігає інші звичайні поля старого документа, яких немає в новому документі. MongoDB зберігає ідентифікатор `_id` замінюваного документа.

Якщо товар не знайдено, сервер повертає `404 Not Found`.

### 7. Видалення одного товару — `deleteOne`

**Метод:** `DELETE`

**URL:** `http://localhost:3000/products/Gaming%20Mouse`

Пробіли в назві товару потрібно кодувати в URL. Наприклад, пробіл замінюється на `%20`.

Приклад відповіді — `200 OK`:

```json
{
  "message": "Product deleted successfully",
  "deletedCount": 1
}
```

Операція `deleteOne()` видаляє один документ, що відповідає умові пошуку за `name`.

Якщо товар не знайдено, сервер повертає `404 Not Found`.

### 8. Видалення кількох товарів — `deleteMany`

**Метод:** `DELETE`

**URL:** `http://localhost:3000/products/bulk`

Тіло запиту не потрібне.

Операція видаляє всі товари, у яких `quantity` дорівнює `0`.

Приклад відповіді — `200 OK`:

```json
{
  "message": "Products deleted successfully",
  "deletedCount": 1
}
```

`deletedCount` показує кількість видалених документів. Якщо відповідних документів немає, операція успішно завершується з `deletedCount: 0`.

Як і `updateMany`, цей маршрут використовує фіксовану умову, задану в контролері.

## Зведена таблиця маршрутів

| Метод | Маршрут | Операція MongoDB | Призначення |
|---|---|---|---|
| POST | `/products` | `insertOne()` | Створення одного товару |
| GET | `/products` | `find()` | Отримання товарів із projection |
| POST | `/products/bulk` | `insertMany()` | Створення кількох товарів |
| PATCH | `/products/:name` | `updateOne()` | Часткове оновлення одного товару |
| PATCH | `/products/update-many` | `updateMany()` | Встановлення `inStock: true` для товарів із `quantity > 0` |
| PUT | `/products/:name` | `replaceOne()` | Повна заміна товару |
| DELETE | `/products/:name` | `deleteOne()` | Видалення одного товару |
| DELETE | `/products/bulk` | `deleteMany()` | Видалення товарів із `quantity: 0` |

## Додатковий функціонал сервера

Окрім роботи з товарами, у проєкті збережено попередній функціонал:

- реєстрація, авторизація та вихід із системи через Passport Local Strategy;
- керування сесіями за допомогою `express-session`;
- CRUD-операції для користувачів через Mongoose;
- маршрути для роботи зі статтями;
- захищений маршрут `/protected`;
- маршрути для отримання та зміни теми;
- middleware для логування запитів, перевірки даних та обробки помилок;
- рендеринг сторінок за допомогою Pug та EJS;
- обслуговування статичних файлів із папки `public`.

## Примітки

- Для перевірки CRUD-операцій використовуй Postman або інший HTTP-клієнт.
- Для роботи з MongoDB Atlas необхідні правильні облікові дані та доступ до кластера.
- Приклади відповідей у README демонструють формат даних; ідентифікатори та кількість документів можуть відрізнятися.
- Файл `.env` не повинен потрапляти до репозиторію.
