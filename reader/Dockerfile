# reader/Dockerfile
FROM golang:1.26-alpine AS builder
WORKDIR /app
COPY go.mod go.sum ./
RUN go mod download
COPY . .
RUN go build -o reader .

FROM alpine:latest
WORKDIR /app
COPY --from=builder /app/reader .
EXPOSE 8082
CMD ["./reader"]
