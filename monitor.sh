#!/bin/bash

# Скрипт мониторинга LMS сервисов
# Использование: ./monitor.sh [локально|удаленно]

MODE=${1:-локально}
SSH_USER="your-ssh-user"
SSH_HOST="your-ssh-host"

echo "🔍 Мониторинг LMS сервисов ($MODE)..."
echo "================================="

if [ "$MODE" = "удаленно" ]; then
    # Проверка удаленного сервера
    echo "🌐 Проверка сервера $SSH_HOST..."

    # Проверка доступности портов
    ssh $SSH_USER@$SSH_HOST "echo 'Проверка портов:' && netstat -tuln | grep -E ':(80|443|3000|8090)' || echo 'Порты не слушаются'"

    # Проверка контейнеров
    echo ""
    echo "🐳 Статус контейнеров:"
    ssh $SSH_USER@$SSH_HOST "cd /home/$SSH_USER/lms && docker-compose -f docker-compose.prod.yml ps"

    # Проверка логов Caddy
    echo ""
    echo "📊 Последние логи Caddy:"
    ssh $SSH_USER@$SSH_HOST "sudo tail -n 10 /var/log/caddy/access.log 2>/dev/null || echo 'Логи недоступны'"

    # Проверка доступности сервисов
    echo ""
    echo "🔗 Проверка доступности:"
    ssh $SSH_USER@$SSH_HOST "curl -s -o /dev/null -w 'HTTP %{http_code} - ' http://localhost:80 && curl -s -o /dev/null -w 'HTTPS %{http_code}\n' https://localhost:443"

else
    # Локальная проверка
    echo "🏠 Локальная проверка..."

    # Проверка контейнеров
    echo "🐳 Статус контейнеров:"
    docker-compose ps

    # Проверка портов
    echo ""
    echo "🔌 Проверка портов:"
    netstat -tuln 2>/dev/null | grep -E ':(3000|8090)' || echo "Порты 3000 и 8090 не слушаются"

    # Проверка логов
    echo ""
    echo "📋 Последние логи приложения:"
    docker-compose logs --tail=5 app 2>/dev/null || echo "Логи приложения недоступны"

    echo ""
    echo "📋 Последние логи базы данных:"
    docker-compose logs --tail=5 pocketbase 2>/dev/null || echo "Логи базы данных недоступны"
fi

echo ""
echo "✅ Мониторинг завершен"
