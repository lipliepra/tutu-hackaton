# Документация проекта «Туту. Ближе к событиям»

| Для кого | Читать на GitHub | Открыть PDF |
| --- | --- | --- |
| Зрители | [Как съездить на событие](user-guide.md) | [Памятка с экранами](user-guide.pdf) |
| Разработка и QA | [Единая спецификация](technical-specification.md) | [Версия со схемами](technical-specification.pdf) |

## Быстрые ссылки

- [Запуск и проверка](technical-specification.md#запуск-и-проверка) · [Приёмка](technical-specification.md#приёмка-и-границы-проверки)
- [Требования](technical-specification.md#уровни-требований) · [Сценарии](technical-specification.md#сценарии-использования) · [Правила расчёта](technical-specification.md#выбор-плана)
- [Архитектура](technical-specification.md#компоненты-системы) · [Данные](technical-specification.md#модель-данных) · [API](technical-specification.md#контракты-api)
- [Фронтенд](../README_FRONTEND.md) · [Бэкенд](https://github.com/korundKrona/tutu-hackaton-backend) · [Swagger](http://45.67.58.100:18000/api/doc)

## Исходники схем

Схемы встроены в спецификацию в формате Mermaid. Для редактирования по отдельности доступны те же исходники в [diagrams](diagrams/).

| Тема | Диаграммы |
| --- | --- |
| Продукт | [Контекст](diagrams/context.mmd) · [Путь зрителя](diagrams/journey.mmd) · [Роли](diagrams/roles.mmd) |
| Расчёт | [Выбор плана](diagrams/decision.mmd) · [Время](diagrams/timeline.mmd) · [Состояния](diagrams/states.mmd) |
| Реализация | [Компоненты](diagrams/system.mmd) · [Данные](diagrams/data.mmd) · [Бронирование](diagrams/booking.mmd) · [Трансфер](diagrams/transfer.mmd) |

При изменении правил обновляйте Markdown, соответствующие схемы и PDF вместе. Перед демонстрацией проверьте цены и расписания на выбранном стенде.
