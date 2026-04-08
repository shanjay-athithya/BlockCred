# BlockCred — Backend

Go HTTP API for BlockCred. **Documentation:** [../docs/README.md](../docs/README.md)

## Run

```bash
go mod tidy
go run .
# or: air
```

- **Health:** `GET http://localhost:8080/health`  
- **API base:** `http://localhost:8080/api`

## Configuration

See [../docs/SETUP.md](../docs/SETUP.md) for environment variables (`MONGO_URI`, `JWT_SECRET`, Pinata, etc.).

## API

Full reference: [../docs/API.md](../docs/API.md).
