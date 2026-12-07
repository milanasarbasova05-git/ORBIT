
# ORBIT

Веб-приложение, разработанное на React в рамках учебного задания.

## О проекте

ORBIT — веб-интерфейс с единой навигационной панелью и несколькими разделами. Проект демонстрирует работу компонентов React, маршрутизацию между страницами и адаптивную вёрстку.

## Используемые технологии

- React
- JavaScript
- Vite
- React Router DOM
- CSS

## Структура проекта

```text
ORBIT/
├── public/
├── src/
│   ├── components/
│   │   ├── Header/
│   │   ├── Home/
│   │   ├── Process/
│   │   ├── Sections/
│   │   └── Booking/
│   ├── constants/
│   └── styles/
├── index.html
├── package.json
└── vite.config.js
```

## Установка и запуск

1. Склонировать репозиторий:

   ```bash
   git clone https://github.com/milanasarbasova05-git/ORBIT.git
   ```

2. Перейти в папку проекта:

   ```bash
   cd ORBIT
   ```

3. Установить зависимости:

   ```bash
   npm install
   ```

4. Запустить проект:

   ```bash
   npm run dev
   ```

5. Открыть адрес, указанный в терминале, в браузере.

## Сборка проекта

Для создания production-сборки выполнить:

```bash
npm run build
```

Готовые файлы будут находиться в папке `dist`.
