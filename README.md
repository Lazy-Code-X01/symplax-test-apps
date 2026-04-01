# Symplax Health Check Test Suite

This directory contains a set of small Node.js applications, each designed to test a specific health check scenario in Symplax.

## Test Scenarios

| Directory | Scenario | App Behavior | Expected Deployment Outcome |
| :--- | :--- | :--- | :--- |
| `healthy-app` | **Baseline Success** | `/health` → 200, `/` → 200 | **Pass** (Auto-Detects /health) |
| `no-health` | **Fallback to Root** | No `/health`, `/` → 200 | **Pass** (Falls back to /) |
| `health-500` | **Fallback Override** | `/health` → 500, `/` → 200 | **Pass** (Skips broken /health) |
| `redirect-root` | **302 Acceptance** | `/` → 302 Redirect | **Pass** (Accepts root redirect) |
| `broken-redirect` | **Fail Case** | `/` & `/health` → 404/500 | **Fail** (Rightfully rejected) |
| `slow-start` | **Wait Case** | 15s delay before server start | **Pass** (Polls until ready) |
| `flaky-health` | **Stability Case** | Alternates 200/500 | **Fail** (Fails 3-success rule) |
| `tcp-failure` | **Port Case** | No `listen()` call | **Fail** (TCP Refused) |
| `timeout-health` | **Hanging Case** | 10s delay on `/health` | **Fail** (HTTP Timeout) |

## How to Test Locally

1. Enter an app directory: `cd symplax-test-apps/healthy-app`
2. Install dependencies: `npm install`
3. Start the app: `npm start`
4. Verify HTTP behavior with `curl -i http://localhost:5000/health`
