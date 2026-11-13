import os
from flask import Flask, request
import redis

app = Flask(__name__)
r = redis.Redis(host=os.getenv('REDIS_HOST', 'localhost'), port=6379, db=0)

@app.route('/write', methods=['POST'])
def write_data():
    data = request.get_data(as_text=True)
    if not data: return "No data", 400
    r.set('last_message', data)
    return "Written", 201

@app.route('/health')
def health(): return "Writer is up"

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=8083)
