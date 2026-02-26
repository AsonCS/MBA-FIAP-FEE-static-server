## Build the Image

```bash
docker build -t mba-fiap-fee-static-server:v1.0 .
```

```bash
docker run -d -p 80:80 --name mba-fiap-fee-static-server mba-fiap-fee-static-server:v1.0
```
