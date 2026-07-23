# Verification Guide — Request Validation Phase

## 1. How to Test This Phase Manually

This phase implements **request body validation only**. No authentication, no database, no JWT — just validation rules that run on incoming request bodies before they reach the controllers.

You test this by starting the Express server and sending HTTP requests to the auth endpoints with valid/invalid payloads. The server will respond with 400 errors for invalid data or pass the request through to the controller (which may return a 404 or error since auth logic isn't implemented yet — that's expected).

## 2. Every Command You Need to Run

### Step A: Verify TypeScript Compilation

```bash
# From the server/ directory
cd c:/Users/ishwa/OneDrive/Attachments/Documents/Pictures/Desktop/INTERVIEW IQ/server

npx tsc --noEmit
```

**Expected output:** No output (clean exit). If there are errors, they will be printed to the console.

### Step B: Start the Development Server

```bash
# From the server/ directory
cd c:/Users/ishwa/OneDrive/Attachments/Documents/Pictures/Desktop/INTERVIEW IQ/server

npx ts-node-dev --respawn --transpile-only src/server.ts
```

**Expected output:**

```
[INFO] 15:30:00 ts-node-dev ver. X.X.X
Listening on port 5000
```

The server will be running at `http://localhost:5000`.

> **Note:** Keep this terminal window open. Open a **second terminal** for the curl commands below.

### Step C: Run Test Requests

Open a **new terminal** (or use the VS Code integrated terminal's "+" button).

#### Test 1: Login — Invalid email + short password

```bash
curl -X POST http://localhost:5000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d "{\"email\": \"not-an-email\", \"password\": \"short\"}"
```

**Expected response (HTTP 400):**

```json
{
  "success": false,
  "message": "Validation failed",
  "errors": [
    { "field": "email", "message": "Invalid email address" },
    { "field": "password", "message": "Must be at least 8 characters" }
  ]
}
```

---

#### Test 2: Login — Missing fields

```bash
curl -X POST http://localhost:5000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d "{}"
```

**Expected response (HTTP 400):**

```json
{
  "success": false,
  "message": "Validation failed",
  "errors": [
    { "field": "email", "message": "Invalid email address" },
    { "field": "password", "message": "Password is required" }
  ]
}
```

---

#### Test 3: Login — Valid payload (passes validation, may hit unimplemented controller)

```bash
curl -X POST http://localhost:5000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d "{\"email\": \"user@example.com\", \"password\": \"MyPass123!\"}"
```

**Expected response:** NOT 400. Since validation passes, the request reaches the controller. You may see a 404, 500, or other error — that's expected because authentication logic is not implemented yet. The key is: **you should NOT see "Validation failed"**.

---

#### Test 4: Register — Completely invalid payload

```bash
curl -X POST http://localhost:5000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d "{\"name\": \"\", \"email\": \"bad\", \"password\": \"weak\", \"confirmPassword\": \"nomatch\"}"
```

**Expected response (HTTP 400):**

```json
{
  "success": false,
  "message": "Validation failed",
  "errors": [
    { "field": "name", "message": "Name is required" },
    { "field": "email", "message": "Invalid email address" },
    { "field": "password", "message": "Must be at least 8 characters" },
    {
      "field": "password",
      "message": "Password must contain at least one uppercase letter"
    },
    {
      "field": "password",
      "message": "Password must contain at least one lowercase letter"
    },
    {
      "field": "password",
      "message": "Password must contain at least one number"
    },
    {
      "field": "password",
      "message": "Password must contain at least one special character"
    },
    { "field": "confirmPassword", "message": "Must match password" }
  ]
}
```

---

#### Test 5: Register — Valid payload

```bash
curl -X POST http://localhost:5000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d "{\"name\": \"John Doe\", \"email\": \"john@example.com\", \"password\": \"StrongP@ss1\", \"confirmPassword\": \"StrongP@ss1\"}"
```

**Expected response:** NOT 400 (passes validation to controller).

---

#### Test 6: Forgot Password — Missing email

```bash
curl -X POST http://localhost:5000/api/v1/auth/forgot-password \
  -H "Content-Type: application/json" \
  -d "{}"
```

**Expected response (HTTP 400):**

```json
{
  "success": false,
  "message": "Validation failed",
  "errors": [{ "field": "email", "message": "Invalid email address" }]
}
```

---

#### Test 7: Forgot Password — Valid email

```bash
curl -X POST http://localhost:5000/api/v1/auth/forgot-password \
  -H "Content-Type: application/json" \
  -d "{\"email\": \"user@example.com\"}"
```

**Expected response:** NOT 400 (passes validation to controller).

---

#### Test 8: Reset Password — Missing token + bad passwords

```bash
curl -X POST http://localhost:5000/api/v1/auth/reset-password \
  -H "Content-Type: application/json" \
  -d "{\"token\": \"\", \"password\": \"weak\", \"confirmPassword\": \"mismatch\"}"
```

**Expected response (HTTP 400):** Multiple errors including token required, password too short, missing complexity requirements, and confirmPassword mismatch.

---

#### Test 9: Reset Password — Valid payload

```bash
curl -X POST http://localhost:5000/api/v1/auth/reset-password \
  -H "Content-Type: application/json" \
  -d "{\"token\": \"valid-token-123\", \"password\": \"NewStr@ng1\", \"confirmPassword\": \"NewStr@ng1\"}"
```

**Expected response:** NOT 400 (passes validation to controller).

---

## 3. Expected Output Summary

| Test | Endpoint              | Payload                     | Expected Status | Expected Body Contains                                                              |
| ---- | --------------------- | --------------------------- | --------------- | ----------------------------------------------------------------------------------- |
| 1    | POST /login           | Bad email + short password  | 400             | `"Validation failed"`, `"Invalid email address"`, `"Must be at least 8 characters"` |
| 2    | POST /login           | Empty body                  | 400             | `"Validation failed"` with 2 errors                                                 |
| 3    | POST /login           | Valid email + password      | NOT 400         | Anything except "Validation failed"                                                 |
| 4    | POST /register        | All fields invalid          | 400             | 8 validation errors                                                                 |
| 5    | POST /register        | All fields valid            | NOT 400         | Anything except "Validation failed"                                                 |
| 6    | POST /forgot-password | Empty body                  | 400             | `"Invalid email address"`                                                           |
| 7    | POST /forgot-password | Valid email                 | NOT 400         | Anything except "Validation failed"                                                 |
| 8    | POST /reset-password  | Empty token + bad passwords | 400             | Multiple errors                                                                     |
| 9    | POST /reset-password  | All fields valid            | NOT 400         | Anything except "Validation failed"                                                 |

## 4. Common Errors You May Encounter

| Error                                    | Likely Cause                    | Solution                                                              |
| ---------------------------------------- | ------------------------------- | --------------------------------------------------------------------- |
| `curl is not recognized`                 | curl not installed on Windows   | Use PowerShell's `Invoke-RestMethod` instead, or install curl         |
| Port 5000 already in use                 | Previous server still running   | Kill the process: `npx kill-port 5000` or manually close the terminal |
| `Cannot find module` / TypeScript errors | `npm install` not run           | Run `npm install` in the server/ directory                            |
| Server crashes on startup                | Compilation errors              | Run `npx tsc --noEmit` and fix any errors                             |
| Route returns 404                        | Wrong URL prefix                | Use `/api/v1/auth/login` not just `/auth/login`                       |
| Response shows HTML instead of JSON      | Server not running or wrong URL | Verify server is running and URL is correct                           |

## 5. How to Know the Implementation Is Working Correctly

- ✅ **`npx tsc --noEmit`** completes with zero errors (no output)
- ✅ Server starts without crashing
- ✅ All 4 endpoints return HTTP 400 with the consistent JSON error format when given invalid data
- ✅ Validation collects **ALL** errors — you see multiple errors in a single response
- ✅ Valid payloads pass through to the controller (you see something other than "Validation failed")
- ✅ Password complexity is individually reported (uppercase, lowercase, digit, special each get their own message)
- ✅ Confirm password mismatch is detected
- ✅ Empty required fields are rejected
- ✅ Invalid email formats are rejected
- ✅ Name length (2-50) is enforced
- ✅ Whitespace trimming works (e.g. `"  "` triggers "required" error)
