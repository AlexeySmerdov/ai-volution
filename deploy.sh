#!/bin/bash

# Скрипт деплоя LMS на Beget VPS с Caddy
# Использование: ./deploy.sh your-domain.com

DOMAIN=$1
SSH_USER="your-ssh-user"
SSH_HOST="your-ssh-host"

if [ -z "$DOMAIN" ]; then
    echo "Использование: $0 your-domain.com"
    exit 1
fi

echo "🚀 Начинаю деплой LMS с Caddy на $DOMAIN..."

# Генерация секретного ключа для PocketBase
PB_ENCRYPTION_KEY=$(openssl rand -hex 32)

# Создание директории на сервере
ssh $SSH_USER@$SSH_HOST "mkdir -p /home/$SSH_USER/lms"

# Копирование файлов на сервер
echo "📁 Копирую файлы проекта..."
scp -r . $SSH_USER@$SSH_HOST:/home/$SSH_USER/lms/

# Обновление Caddyfile с доменом
ssh $SSH_USER@$SSH_HOST "cd /home/$SSH_USER/lms && sed -i 's/your-domain.com/$DOMAIN/g' Caddyfile"

# Создание .env файла на сервере
ssh $SSH_USER@$SSH_HOST "cd /home/$SSH_USER/lms && cat > .env << EOF
PB_ENCRYPTION_KEY=$PB_ENCRYPTION_KEY
DOMAIN=$DOMAIN
NEXT_PUBLIC_POCKETBASE_URL=http://localhost:8090
NEXT_PUBLIC_API_URL=https://$DOMAIN
EOF"

# Установка Caddy на сервер (если не установлен)
ssh $SSH_USER@$SSH_HOST "curl -1sLf 'https://dl.cloudsmith.io/public/caddy/stable/gpg.key' | sudo apt-key add - && curl -1sLf 'https://dl.cloudsmith.io/public/caddy/stable/debian.deb.txt' | sudo tee /etc/apt/sources.list.d/caddy.list && sudo apt update && sudo apt install caddy -y"

# Создание директории для логов Caddy
ssh $SSH_USER@$SSH_HOST "sudo mkdir -p /var/log/caddy && sudo chown $SSH_USER:$SSH_USER /var/log/caddy"

# Остановка предыдущих контейнеров
ssh $SSH_USER@$SSH_HOST "cd /home/$SSH_USER/lms && docker-compose -f docker-compose.prod.yml down"

# Сборка и запуск новых контейнеров
ssh $SSH_USER@$SSH_HOST "cd /home/$SSH_USER/lms && docker-compose -f docker-compose.prod.yml up -d --build"

# Проверка статуса
echo "🔍 Проверяю статус контейнеров..."
ssh $SSH_USER@$SSH_HOST "docker-compose -f /home/$SSH_USER/lms/docker-compose.prod.yml ps"

echo "✅ Деплой завершен!"
echo "🌐 Приложение доступно по адресу: https://$DOMAIN"
echo "🔧 Админ панель PocketBase: https://pocketbase.$DOMAIN"
echo "📊 Caddy логи: sudo tail -f /var/log/caddy/access.log"
