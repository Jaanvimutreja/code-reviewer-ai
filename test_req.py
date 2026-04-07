import urllib.request
import json
import time

print("Sending request...")
start_time = time.time()
req = urllib.request.Request(
    'http://127.0.0.1:8000/review', 
    data=json.dumps({"code":"print(1)","language":"python"}).encode('utf-8'),
    headers={'Content-Type': 'application/json'}
)

try:
    with urllib.request.urlopen(req, timeout=10) as response:
        print("Response:", response.read().decode('utf-8'))
except Exception as e:
    print("Error:", e)
print("Time taken:", time.time() - start_time)
