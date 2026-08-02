# Home Dashboard Backend


## Stack

- Python 3.13
- FastAPI
- Uvicorn
- Poetry
- Shelve
- Apache Parquet


## Installation


```bash
poetry install
````

## Development

```bash
poetry run uvicorn main:app --reload
```

## Production

```bash
poetry run uvicorn main:app \
    --host 0.0.0.0 \
    --port 8000
```

## API

Swagger:

```
http://localhost:8000/docs
```

Health:

```
GET /api/health
```

---

## Poetry Initialisierung

```bash
poetry init
```

oder direkt:

```bash
poetry install
```

---

## Entwicklungsumgebung starten

```bash
poetry shell
```

danach:

```bash
uvicorn main:app --reload
```

oder ohne Shell:

```bash
poetry run uvicorn main:app --reload
```

---

## Qualitätschecks

```bash
poetry run ruff check .

poetry run mypy .

poetry run pytest
```
