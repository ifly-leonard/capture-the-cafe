# Local dev with .test domain

The dev server is set to `capturethecafe.test` so you can use HTTP (no SSL).

1. **Add a hosts entry** (edit with sudo):
   ```bash
   sudo nano /etc/hosts
   ```
   Add this line:
   ```
   127.0.0.1 capturethecafe.test
   ```

2. **Start the app** and open in the browser:
   ```
   http://capturethecafe.test:5173
   ```
