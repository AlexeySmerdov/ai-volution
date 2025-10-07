#!/bin/bash

# Скрипт быстрого запуска LMS для разработки

echo "🚀 Запускаю LMS проект..."

# Проверка наличия Docker
if ! command -v docker &> /dev/null; then
    echo "❌ Docker не установлен. Установите Docker и попробуйте снова."
    exit 1
fi

# Проверка наличия Docker Compose
if ! command -v docker-compose &> /dev/null && ! docker compose version &> /dev/null; then
    echo "❌ Docker Compose не установлен. Установите Docker Compose и попробуйте снова."
    exit 1
fi

# Создание .env.local если не существует
if [ ! -f .env.local ]; then
    echo "📝 Создаю .env.local файл..."
    cp env.example .env.local
    echo "✅ Файл .env.local создан. Отредактируйте его при необходимости."
fi

# Запуск базы данных
echo "🗄️ Запускаю PocketBase..."
docker-compose up pocketbase -d

# Ожидание запуска базы данных
echo "⏳ Жду запуска базы данных..."
sleep 10

# Запуск приложения
echo "🌐 Запускаю Next.js приложение..."
docker-compose up app -d

echo "✅ LMS запущен!"
echo "📖 Главная страница: http://localhost:3000"
echo "🔧 Админ панель PocketBase: http://localhost:8090/_/"
echo "🌐 Caddy сервер настроен для продакшена"
echo ""
echo "Для инициализации базы данных откройте браузер и перейдите в админ панель,"
echo "затем откройте консоль разработчика и выполните содержимое файла init-pocketbase.js"
