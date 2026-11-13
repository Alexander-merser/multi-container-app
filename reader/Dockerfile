FROM golang:1.21-alpine AS builder
WORKDIR /app
COPY go.mod ./
RUN go mod download
COPY . .
RUN go build -o reader .

FROM alpine:latest
WORKDIR /app
COPY --from=builder /app/reader .
EXPOSE 8082
CMD ["./reader"]
