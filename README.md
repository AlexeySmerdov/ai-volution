# LMS (Learning Management System)

Современная система управления обучением на Next.js с базой данных PocketBase.

## 🚀 Быстрый старт

### Локальная разработка

1. **Клонируйте репозиторий:**
   ```bash
   git clone <repository-url>
   cd ai-volition
   ```

2. **Установите зависимости:**
   ```bash
   npm install
   ```

3. **Запустите базу данных PocketBase:**
   ```bash
   docker-compose up pocketbase -d
   ```

4. **Запустите приложение:**
   ```bash
   npm run dev
   ```

5. **Откройте браузер:** [http://localhost:3000](http://localhost:3000)

## 🐳 Docker

### Локальный запуск с Docker

```bash
# Сборка и запуск всех сервисов
docker-compose up --build

# Запуск в фоновом режиме
docker-compose up -d --build
```

### Остановка сервисов

```bash
docker-compose down
```

## 🚀 Деплой на Beget VPS с Caddy

### Предварительная настройка сервера

1. **Подключитесь к серверу по SSH:**
   ```bash
   ssh your-username@your-server.beget.com
   ```

2. **Установите Docker и Docker Compose:**
   ```bash
   # Обновите пакеты
   sudo apt update

   # Установите необходимые пакеты
   sudo apt install apt-transport-https ca-certificates curl gnupg lsb-release

   # Добавьте Docker GPG ключ
   curl -fsSL https://download.docker.com/linux/ubuntu/gpg | sudo gpg --dearmor -o /usr/share/keyrings/docker-archive-keyring.gpg

   # Добавьте репозиторий Docker
   echo "deb [arch=amd64 signed-by=/usr/share/keyrings/docker-archive-keyring.gpg] https://download.docker.com/linux/ubuntu $(lsb_release -cs) stable" | sudo tee /etc/apt/sources.list.d/docker.list > /dev/null

   # Установите Docker
   sudo apt install docker-ce docker-ce-cli containerd.io docker-compose-plugin

   # Добавьте пользователя в группу docker
   sudo usermod -aG docker $USER
   ```

3. **Настройте firewall:**
   ```bash
   sudo ufw allow 80
   sudo ufw allow 443
   sudo ufw allow 22
   ```

### Деплой приложения

1. **Выполните деплой:**
   ```bash
   ./deploy.sh your-domain.com
   ```

   Скрипт автоматически:
   - Установит Caddy сервер
   - Скопирует файлы проекта
   - Настроит SSL сертификаты автоматически
   - Запустит все контейнеры

2. **Проверьте статус:**
   ```bash
   ssh your-username@your-server.beget.com
   cd /home/your-username/lms
   docker-compose -f docker-compose.prod.yml ps
   ```

3. **Просмотр логов:**
   ```bash
   # Логи Caddy
   sudo tail -f /var/log/caddy/access.log

   # Логи приложения
   docker-compose -f docker-compose.prod.yml logs app
   ```

## 📊 PocketBase

- **Админ панель (локально):** [http://localhost:8090/_/](http://localhost:8090/_/)
- **Админ панель (продакшен):** [https://pocketbase.your-domain.com](https://pocketbase.your-domain.com)
- **API документация:** [http://localhost:8090/docs/](http://localhost:8090/docs/)

### Создание коллекций

После первого запуска PocketBase создайте следующие коллекции:

1. **users** - пользователи системы
2. **courses** - курсы обучения
3. **lessons** - уроки курсов
4. **enrollments** - записи на курсы

## 🏗 Структура проекта

```
├── Caddyfile           # Конфигурация веб-сервера Caddy
├── docker-compose.prod.yml # Продакшен конфигурация с Caddy
├── src/
│   ├── app/            # Next.js App Router
│   │   ├── api/        # API маршруты
│   │   └── page.tsx    # Главная страница
│   ├── components/     # React компоненты
│   └── lib/           # Утилиты и типы
│       ├── pocketbase.ts # PocketBase клиент
│       └── types.ts    # TypeScript типы
└── ...
```

## 🔧 Переменные окружения

Создайте файл `.env.local`:

```env
NEXT_PUBLIC_POCKETBASE_URL=http://localhost:8090
NEXT_PUBLIC_API_URL=http://localhost:3000
```

Для продакшена:

```env
PB_ENCRYPTION_KEY=your-secret-key
DOMAIN=your-domain.com
NEXT_PUBLIC_POCKETBASE_URL=https://your-domain.com
NEXT_PUBLIC_API_URL=https://your-domain.com
```

## 📚 API маршруты

- `GET /api/courses` - получить все курсы
- `POST /api/courses` - создать курс
- `GET /api/courses/[id]` - получить курс по ID
- `PUT /api/courses/[id]` - обновить курс
- `DELETE /api/courses/[id]` - удалить курс

## 🔒 Безопасность

- Все пароли хэшируются в PocketBase
- API ключи должны храниться в переменных окружения
- Caddy автоматически настраивает HTTPS с Let's Encrypt
- Настройте CORS для защиты от CSRF атак

## 🛠 Команды разработки

```bash
# Запуск разработки
npm run dev

# Сборка продакшена
npm run build

# Предварительный просмотр продакшена
npm run start

# Линтинг
npm run lint
```

## 📄 Лицензия

MIT License - см. файл LICENSE