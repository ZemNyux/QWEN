# 🏥 QWEN — City Morgue: SPA-магазин мерча (React 18)

<div align="center">

![React](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?style=flat-square&logo=vite&logoColor=white)
![Redux](https://img.shields.io/badge/Redux%20Toolkit-2-764ABC?style=flat-square&logo=redux&logoColor=white)
![React Query](https://img.shields.io/badge/TanStack%20Query-5-FF4154?style=flat-square)
![Tailwind](https://img.shields.io/badge/TailwindCSS-3-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Jest](https://img.shields.io/badge/tests-Jest%20%2B%20RTL-C21325?style=flat-square&logo=jest&logoColor=white)

</div>

Самая полная итерация сайта **City Morgue** — интернет-магазин мерча группы: каталог, музыка, концерты, корзина, чекаут и админка. Одностраничное приложение на React 18 с полноценным стеком управления состоянием: Redux Toolkit + TanStack Query + Context API.

## ✨ Функционал

- **8 страниц через react-router**: `Home`, `Biography`, `Music`, `Merch`, `Concerts`, `Cart`, `Checkout`, `Admin` + страница 404
- **Корзина** на `CartContext` — состав живёт в провайдере, доступен всем страницам
- **Серверное состояние** на TanStack Query: `staleTime` 5 минут, `retry: 1`, без рефетча при возврате на вкладку
- **Redux Toolkit** (`store.js`) под глобальное состояние
- **Админка** (`/admin/*`) — управление контентом магазина
- **Framer Motion** для анимаций, **styled-components + Tailwind** для стилей
- **i18next** — мультиязычность
- **react-hook-form** — формы чекаута и админки
- Тесты: **Jest + React Testing Library** + enzyme (папка `tests/`)

## 📂 Структура

```
src/
├── App.jsx            # роуты + провайдеры (QueryClient, Redux, Contexts, Router)
├── store.js           # Redux Toolkit store
├── components/        # Layout и переиспользуемые компоненты
├── context/           # CartContext (корзина), AppContext (глобальное UI-состояние)
├── hooks/             # кастомные хуки
├── pages/             # Home, Biography, Music, Merch, Concerts, Cart, Checkout, Admin
├── services/          # API-слой (axios)
├── styles/            # globals.css и тема
└── utils/             # хелперы
```

## 🚀 Запуск

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # прод-сборка в dist/
npm run test       # Jest
npm run lint       # ESLint, 0 предупреждений
```

## 💡 Заметки из практики

- Три источника состояния осознанно разделены: **Redux** — глобальные данные, **Query** — серверный кэш, **Context** — корзина и UI; так проект стал упражнением «когда что использовать»
- ⚠️ В `App.jsx` импорт `Provider as ReduxProvider` из `react-redux` закомментирован, но компонент ещё используется в JSX — при сборке нужно раскомментировать импорт
- В `package.json` проект называется `city-morgue-site` — это не ошибка: репозиторий хранит именно эту итерацию того же проекта

## 🔗 Эволюция City Morgue

| Репозиторий | Версия |
|---|---|
| [CityMorgue](https://github.com/ZemNyux/CityMorgue) | первая |
| [citymorgue2](https://github.com/ZemNyux/citymorgue2) | вторая |
| [city-morgue-react](https://github.com/ZemNyux/city-morgue-react) | React-ветка |
| [city-morgue-site](https://github.com/ZemNyux/city-morgue-site) | сайт-каталог |
| [city-morgue-z.ai](https://github.com/ZemNyux/city-morgue-z.ai) | эксперимент с другим AI |
| **QWEN** | **полное SPA с магазином** |
| [ReactProject](https://github.com/ZemNyux/ReactProject) | + Dexie, JWT, Tailwind 4 |

---

<div align="center">
<i>IT STEP Academy · София · Backend направление</i>
</div>
