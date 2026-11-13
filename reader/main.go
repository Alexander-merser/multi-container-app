package main

import (
	"context"
	"fmt"
	"log"
	"net/http"
	"os"
	"github.com/redis/go-redis/v9"
)

var ctx = context.Background()
var rdb *redis.Client

func main() {
	redisHost := os.Getenv("REDIS_HOST")
	if redisHost == "" { redisHost = "localhost" }
	rdb = redis.NewClient(&redis.Options{Addr: redisHost + ":6379"})

	http.HandleFunc("/data", func(w http.ResponseWriter, r *http.Request) {
		val, err := rdb.Get(ctx, "last_message").Result()
		if err == redis.Nil {
			fmt.Fprintf(w, "No data yet")
		} else if err != nil {
			http.Error(w, "Error", 500)
		} else {
			fmt.Fprintf(w, "Read: %s", val)
		}
	})
	http.HandleFunc("/health", func(w http.ResponseWriter, r *http.Request) { fmt.Fprintf(w, "Reader is up") })
	log.Fatal(http.ListenAndServe(":8082", nil))
}
