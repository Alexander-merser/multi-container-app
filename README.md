<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=gradient&customColorList=6,11,20&height=200&section=header&text=Multi-Container%20Application%20Stack&fontSize=42&fontAlignY=35&desc=A%20DevOps%20pet-project%20built%20with%20Docker%20Compose&descAlignY=55&descSize=18" width="100%" />

**A complete DevOps pet-project demonstrating microservice orchestration with Docker Compose.**

[![Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white)](https://www.docker.com/)
[![Docker Compose](https://img.shields.io/badge/Docker%20Compose-2496ED?style=for-the-badge&logo=docker&logoColor=white)](https://docs.docker.com/compose/)
[![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![Python](https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white)](https://www.python.org/)
[![Go](https://img.shields.io/badge/Go-00ADD8?style=for-the-badge&logo=go&logoColor=white)](https://go.dev/)
[![Redis](https://img.shields.io/badge/Redis-DC382D?style=for-the-badge&logo=redis&logoColor=white)](https://redis.io/)

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](https://opensource.org/licenses/MIT)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg?style=for-the-badge)](http://makeapullrequest.com)
[![Maintained](https://img.shields.io/badge/Maintained%3F-yes-green.svg?style=for-the-badge)](https://github.com/Alexander-merser/multi-container-app/graphs/commit-activity)

</div>

---

## 📑 Содержание

- [📖 О проекте](#-о-проекте)
- [🏗 Архитектура системы](#-архитектура-системы)
- [✨ Ключевые особенности](#-ключевые-особенности)
- [🛠 Технологический стек](#-технологический-стек)
- [📁 Структура проекта](#-структура-проекта)
- [⚙️ Требования](#️-требования)
- [🚀 Быстрый старт](#-быстрый-старт)
- [🔧 Конфигурация](#-конфигурация)
- [📡 API Reference](#-api-reference)
- [🧪 Тестирование и проверка](#-тестирование-и-проверка)
- [🐛 Устранение неполадок](#-устранение-неполадок)
- [🗺 Дорожная карта](#-дорожная-карта)
- [🎯 Чему я научился](#-чему-я-научился-в-этом-проекте)
- [🤝 Как внести вклад](#-как-внести-вклад)
- [📄 Лицензия](#-лицензия)
- [📬 Контакты](#-контакты)
- [🙏 Благодарности](#-благодарности)

---

## 📖 О проекте

Этот проект создан как наглядная демонстрация навыков, критически важных для **Junior DevOps Engineer**. Вместо простого приложения здесь реализована полноценная **микросервисная архитектура**, где каждый сервис написан на своем языке программирования и выполняет строго определенную роль.

> 💡 **Главная цель:** Показать умение проектировать, связывать и запускать мульти-контейнерные приложения одной командой, используя лучшие практики контейнеризации.

Проект вдохновлен классическим тестовым заданием для DevOps-инженеров (по мотивам *PicPay Challenge*) и служит отличным примером портфолио для начинающего специалиста.

### 🎓 Что демонстрирует проект

- ✅ Проектирование инфраструктуры через декларативный `docker-compose.yaml`
- ✅ Написание оптимизированных `Dockerfile` (multi-stage builds)
- ✅ Организация сетевого взаимодействия между контейнерами
- ✅ Управление конфигурацией через переменные окружения
- ✅ Понимание принципов микросервисной архитектуры
- ✅ Работа с разнородным стеком технологий в одном проекте

---

## 🏗 Архитектура системы

Система состоит из **четырех изолированных контейнеров**, объединенных в единую bridge-сеть `app-network`:

```mermaid
graph LR
    User([👤 Пользователь]) -->|HTTP :5000| Web[🌐 Web Service<br/>Node.js]
    Web -->|POST /write| Writer[✍️ Writer Service<br/>Python]
    Web -->|GET /data| Reader[📖 Reader Service<br/>Go]
    Writer -->|SET last_message| Redis[(🗄️ Redis<br/>:6379)]
    Reader -->|GET last_message| Redis

    style User fill:#1f2937,stroke:#374151,color:#fff
    style Web fill:#339933,stroke:#256329,color:#fff
    style Writer fill:#3776AB,stroke:#255a85,color:#fff
    style Reader fill:#00ADD8,stroke:#0088a8,color:#fff
    style Redis fill:#DC382D,stroke:#a62820,color:#fff
```

### 📊 Поток данных

| Шаг | Действие | Компонент |
|:---:|:---|:---|
| 1 | Пользователь отправляет `POST` запрос на `/write` | 👤 → 🌐 Web Service |
| 2 | Web Service перенаправляет запрос на Writer | 🌐 → ✍️ Writer Service |
| 3 | Writer Service сохраняет данные в Redis | ✍️ → 🗄️ Redis |
| 4 | Пользователь отправляет `GET` запрос на `/read` | 👤 → 🌐 Web Service |
| 5 | Web Service запрашивает данные у Reader | 🌐 → 📖 Reader Service |
| 6 | Reader Service извлекает данные из Redis | 📖 → 🗄️ Redis |
| 7 | Пользователь получает ответ | 🌐 → 👤 |

### 🧩 Описание сервисов

| Сервис | Язык | Порт | Роль |
|:---|:---|:---:|:---|
| **🌐 Web** | Node.js (Express) | `5000` | API Gateway, маршрутизация запросов |
| **✍️ Writer** | Python (Flask) | `8083` | Запись данных в Redis |
| **📖 Reader** | Go | `8082` | Высокопроизводительное чтение из Redis |
| **🗄️ Redis** | Redis 7 Alpine | `6379` | Хранилище данных «ключ-значение» |

---

## ✨ Ключевые особенности

- 🐳 **Одна команда для запуска** — весь стек поднимается через `docker compose up`
- 🔒 **Изолированная сеть** — сервисы общаются по именам внутри bridge-сети
- 🌍 **Полиглотная архитектура** — три разных языка в одном проекте
- 📦 **Multi-stage builds** — минимальные размеры Go-образа (используется `alpine`)
- 🔧 **Конфигурируемость** — все параметры передаются через `environment`
- 💾 **Персистентность** — данные Redis сохраняются в именованном volume
- 🩺 **Healthcheck-эндпоинты** — у каждого сервиса есть `/health`
- 📚 **Полная документация** — этот README покрывает все аспекты

---

## 🛠 Технологический стек

<table>
  <tr>
    <td align="center" width="120">
      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg" width="60" /><br />
      <b>Docker</b>
    </td>
    <td align="center" width="120">
      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" width="60" /><br />
      <b>Node.js</b>
    </td>
    <td align="center" width="120">
      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" width="60" /><br />
      <b>Python</b>
    </td>
    <td align="center" width="120">
      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/go/go-original-wordmark.svg" width="60" /><br />
      <b>Go</b>
    </td>
    <td align="center" width="120">
      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redis/redis-original.svg" width="60" /><br />
      <b>Redis</b>
    </td>
  </tr>
</table>

---

## 📁 Структура проекта

```text
multi-container-app/
│
├── 🐳 docker-compose.yaml      # Оркестрация всех сервисов
├── 📄 README.md                # Документация (этот файл)
├── 🙈 .gitignore
├── 🙈 .dockerignore
│
├── 🌐 web/                     # Node.js сервис (frontend / BFF)
│   ├── Dockerfile
│   ├── package.json
│   ├── package-lock.json
│   └── server.js
│
├── ✍️ writer/                  # Python сервис записи
│   ├── Dockerfile
│   ├── requirements.txt
│   └── app.py
│
└── 📖 reader/                  # Go сервис чтения
    ├── Dockerfile
    ├── go.mod
    ├── go.sum
    └── main.go
```

---

## ⚙️ Требования

Перед запуском убедитесь, что у вас установлено:

| Инструмент | Минимальная версия | Проверка |
|:---|:---:|:---|
| 🐳 Docker Engine | `20.10+` | `docker --version` |
| 🐳 Docker Compose | `v2.0+` | `docker compose version` |
| 🌐 Git | `2.30+` | `git --version` |
| 🔌 curl (для тестов) | любая | `curl --version` |

> 💡 **Совет:** Если у вас Windows или macOS — просто установите [Docker Desktop](https://www.docker.com/products/docker-desktop/) — он содержит Docker Engine и Compose в комплекте.

---

## 🚀 Быстрый старт

### 1️⃣ Клонирование репозитория

```bash
git clone https://github.com/Alexander-merser/multi-container-app.git
cd multi-container-app
```

### 2️⃣ Запуск стека

```bash
# Собрать образы и запустить контейнеры в фоне
docker compose up --build -d
```

### 3️⃣ Проверка статуса

```bash
# Все контейнеры должны быть в статусе "Up"
docker compose ps
```

Ожидаемый вывод:

```text
NAME          IMAGE                    STATUS         PORTS
app-web       multi-container-app-web  Up 10 seconds  0.0.0.0:5000->5000/tcp
app-writer    multi-container-app-...  Up 10 seconds  0.0.0.0:8083->8083/tcp
app-reader    multi-container-app-...  Up 10 seconds  0.0.0.0:8082->8082/tcp
app-redis     redis:7-alpine           Up 10 seconds  0.0.0.0:6379->6379/tcp
```

### 4️⃣ Проверка работоспособности

```bash
curl http://localhost:5000/health
# → Web is up
```

### 5️⃣ Остановка

```bash
# Остановить контейнеры
docker compose down

# Остановить и удалить volumes (очистить данные Redis)
docker compose down -v
```

---

## 🔧 Конфигурация

Все параметры сервисов передаются через переменные окружения в `docker-compose.yaml`:

| Переменная | Сервис | Значение по умолчанию | Описание |
|:---|:---|:---|:---|
| `WRITER_URL` | Web | `http://writer:8083` | URL сервиса записи |
| `READER_URL` | Web | `http://reader:8082` | URL сервиса чтения |
| `REDIS_HOST` | Writer, Reader | `redis` | Хост Redis в сети Docker |
| `REDIS_PORT` | Writer, Reader | `6379` | Порт Redis |

### 🎨 Кастомизация

Чтобы изменить порты на хосте, отредактируйте секцию `ports` в `docker-compose.yaml`:

```yaml
services:
  web:
    ports:
      - "8000:5000"   # ← теперь веб-сервис доступен на localhost:8000
```

---

## 📡 API Reference

### 🌐 Web Service (`http://localhost:5000`)

| Метод | Endpoint | Тело запроса | Ответ | Описание |
|:---:|:---|:---|:---|:---|
| `GET` | `/health` | — | `Web is up` | Проверка живости |
| `POST` | `/write` | Любой текст | `Written` | Записать данные |
| `GET` | `/read` | — | `Read: <данные>` | Прочитать последние данные |

### ✍️ Writer Service (`http://localhost:8083`)

| Метод | Endpoint | Ответ | Описание |
|:---:|:---|:---|:---|
| `GET` | `/health` | `Writer is up` | Проверка живости |
| `POST` | `/write` | `Written` / `No data` | Записать данные в Redis |

### 📖 Reader Service (`http://localhost:8082`)

| Метод | Endpoint | Ответ | Описание |
|:---:|:---|:---|:---|
| `GET` | `/health` | `Reader is up` | Проверка живости |
| `GET` | `/data` | `Read: <данные>` / `No data yet` | Прочитать из Redis |

### 📋 Примеры запросов

**Запись данных:**

```bash
curl -X POST http://localhost:5000/write \
  -H "Content-Type: text/plain" \
  -d "Hello, DevOps!"
# → Written
```

**Чтение данных:**

```bash
curl http://localhost:5000/read
# → Read: Hello, DevOps!
```

**Проверка всех сервисов напрямую:**

```bash
curl http://localhost:5000/health   # → Web is up
curl http://localhost:8083/health   # → Writer is up
curl http://localhost:8082/health   # → Reader is up
```

---

## 🧪 Тестирование и проверка

### 🎯 Полный end-to-end сценарий

```bash
# 1. Записать данные
curl -X POST http://localhost:5000/write -d "First message"
# → Written

# 2. Прочитать их обратно
curl http://localhost:5000/read
# → Read: First message

# 3. Перезаписать данные
curl -X POST http://localhost:5000/write -d "Second message"
# → Written

# 4. Убедиться, что прочитались новые
curl http://localhost:5000/read
# → Read: Second message
```

### 🔍 Проверка логов

```bash
# Логи конкретного сервиса
docker compose logs -f web
docker compose logs -f writer
docker compose logs -f reader
docker compose logs -f redis

# Логи всех сервисов
docker compose logs -f
```

### 🐚 Вход в контейнер (для отладки)

```bash
# Войти в контейнер Redis CLI
docker compose exec redis redis-cli

# Внутри Redis:
127.0.0.1:6379> GET last_message
"Second message"
127.0.0.1:6379> KEYS *
1) "last_message"
```

### 📊 Проверка сети

```bash
# Посмотреть, какие контейнеры в сети app-network
docker network inspect multi-container-app_app-network
```

---

## 🐛 Устранение неполадок

<details>
<summary><b>❌ Порт уже занят (port is already allocated)</b></summary>

**Причина:** На хосте уже запущен процесс на этом порту.

**Решение:** Измените порт в `docker-compose.yaml` или остановите конфликтующий процесс.

```bash
# Найти процесс на порту 5000 (Linux/macOS)
lsof -i :5000

# Windows
netstat -ano | findstr :5000
```

</details>

<details>
<summary><b>❌ Сервис не может достучаться до Redis</b></summary>

**Причина:** Неверное имя хоста или сеть не настроена.

**Решение:** Убедитесь, что сервисы в одной сети `app-network` и используют `REDIS_HOST=redis`.

```bash
# Проверить связь из writer-контейнера
docker compose exec writer ping redis
```

</details>

<details>
<summary><b>❌ Go-сервис не собирается (missing go.sum)</b></summary>

**Причина:** Отсутствует файл `go.sum`.

**Решение:** Пересоберите образ с флагом `--no-cache` или сгенерируйте `go.sum` локально.

```bash
cd reader
go mod init reader
go mod tidy
cd ..
docker compose build --no-cache reader
```

</details>

<details>
<summary><b>❌ Ошибка "permission denied" при работе с Docker</b></summary>

**Причина:** Пользователь не в группе `docker`.

**Решение (Linux):**

```bash
sudo usermod -aG docker $USER
newgrp docker
```

</details>

<details>
<summary><b>🧹 Полная очистка окружения</b></summary>

Если что-то пошло не так — начните с чистого листа:

```bash
docker compose down -v --remove-orphans
docker system prune -af --volumes
docker compose up --build -d
```

</details>

---

## 🗺 Дорожная карта

Планы по развитию проекта:

- [x] ✅ Базовая микросервисная архитектура
- [x] ✅ Docker Compose оркестрация
- [x] ✅ Healthcheck-эндпоинты
- [ ] 🔄 Добавить CI/CD пайплайн (GitHub Actions)
- [ ] 🔄 Добавить unit-тесты для каждого сервиса
- [ ] 🔄 Настроить мониторинг (Prometheus + Grafana)
- [ ] 🔄 Добавить логирование (ELK Stack или Loki)
- [ ] 🔄 Перейти на Kubernetes (Helm charts)
- [ ] 🔄 Добавить Traefik как reverse proxy
- [ ] 🔄 Настроить HTTPS через Let's Encrypt

---

## 🎯 Чему я научился в этом проекте

- **🏗 Проектирование инфраструктуры** — написал декларативный `docker-compose.yaml` для управления несколькими сервисами.
- **🌐 Сетевое взаимодействие** — настроил изолированную bridge-сеть, где контейнеры обращаются друг к другу по именам сервисов.
- **🔧 Управление конфигурацией** — использовал переменные окружения (`environment`) для передачи параметров подключения.
- **📦 Работа с Dockerfile** — создал эффективные образы для трех языков, включая multi-stage build для Go.
- **🧩 Микросервисный подход** — на практике реализовал разделение ответственности между сервисами.
- **💾 Персистентность данных** — настроил именованный volume для сохранения данных Redis между перезапусками.
- **🐛 Отладка** — научился диагностировать проблемы через `docker compose logs` и `docker compose exec`.

---

## 🤝 Как внести вклад

Вклад приветствуется! Если у вас есть идеи по улучшению проекта:

1. 🍴 Форкните репозиторий
2. 🌿 Создайте ветку для фичи: `git checkout -b feature/amazing-feature`
3. 💾 Закоммитьте изменения: `git commit -m 'feat: add amazing feature'`
4. 🚀 Запушьте ветку: `git push origin feature/amazing-feature`
5. 📬 Откройте Pull Request

### 📐 Соглашение о коммитах

Проект следует [Conventional Commits](https://www.conventionalcommits.org/):

| Префикс | Назначение |
|:---|:---|
| `feat:` | Новая функциональность |
| `fix:` | Исправление бага |
| `docs:` | Изменения в документации |
| `refactor:` | Рефакторинг кода |
| `chore:` | Обслуживание проекта |

---

## 📄 Лицензия

Распространяется под лицензией **MIT**. Смотрите файл [`LICENSE`](LICENSE) для подробностей.

```text
MIT License

Copyright (c) 2025 Your Name

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software...
```

---

## 📬 Контакты

<div align="center">

**Автор проекта:** Александр Мельников

[![GitHub](https://img.shields.io/badge/GitHub-100000?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Alexander-merser)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white)](https://linkedin.com/in/your-profile)
[![Email](https://img.shields.io/badge/Email-D14836?style=for-the-badge&logo=gmail&logoColor=white)](mailto:alexgun355@gmail.com)
[![Telegram](https://img.shields.io/badge/Telegram-2CA5E0?style=for-the-badge&logo=telegram&logoColor=white)](https://t.me/@Mlnk_alex)

💬 Есть вопросы или предложения? Откройте [Issue](https://github.com/Alexander-merser/multi-container-app/issues) или напишите напрямую!

</div>

---

## 🙏 Благодарности

- 💡 Вдохновлено тестовым заданием [PicPay Backend Challenge](https://github.com/PicPay/picpay-desafio-backend)
- 🐳 [Docker Documentation](https://docs.docker.com/) — за превосходные гайды
- 🎨 [Shields.io](https://shields.io/) — за красивые бейджи
- 🌊 [Capsule Render](https://github.com/kyechan99/capsule-render) — за header-волну
- 📊 [Mermaid](https://mermaid-js.github.io/mermaid/) — за диаграммы в Markdown

---

<div align="center">

### ⭐ Понравился проект?

Поставьте звезду — это лучшая мотивация для дальнейшего развития! 🌟

<img src="https://capsule-render.vercel.app/api?type=waving&color=gradient&customColorList=6,11,20&height=120&section=footer" width="100%" />

**Сделано с ❤️ и Docker**

</div>
