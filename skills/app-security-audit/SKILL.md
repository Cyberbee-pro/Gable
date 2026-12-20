---
name: app-security-audit
description: Defensive checklist of 14 common ways users break a freshly built or AI-generated web app (open /admin, ID tampering, exposed API keys, price and quantity tampering, fake payments, code reuse, admin at signup, guessable login codes, prompt injection, XSS in usernames, unsafe uploads, committed .env, open database access) with how to verify and fix each. Use when auditing, hardening or reviewing an app you own or are authorized to test.
---

# App security audit: 14 checks

Source: a short video by @ryannaghib listing 14 things people will try against a vibe-coded app. The 14 items and their wording come from the video. The "what to check" and "fix" columns are **added** general guidance. The creator offers his own audit prompt by DM; that prompt is not included here.

**Scope rule:** only audit apps the user owns or has written permission to test. Read code and configuration first. Do not run attacks against third-party systems. This skill is for finding and fixing, not exploiting.

## The 14

| ID | Attack (video) | What to check | Fix |
|---|---|---|---|
| SEC-01 | Type `/admin` | Can a logged-out or normal user load admin pages or admin APIs? | Enforce role checks on the server for every admin route and endpoint, not only by hiding links. |
| SEC-02 | Change the ID in the URL | Can user A read or edit user B's record by changing `/orders/123`? | Verify on the server that the record belongs to the caller. Prefer unguessable IDs as an extra layer. |
| SEC-03 | API key in the browser | Search the client bundle, network tab and public repo for secrets. | Keep secret keys on the server. Rotate any key that was exposed. |
| SEC-04 | Edit the price | Does the client send the price or total? | Send only product IDs and quantities. Compute price on the server. |
| SEC-05 | Order -1 items | Are quantities validated? | Enforce integer, minimum and maximum bounds on the server. |
| SEC-06 | Fake a payment | Is "paid" set from the client or a redirect page? | Confirm payment only through server-verified provider events (webhooks) and check the amount. |
| SEC-07 | Redeem it 100 times | Can a coupon, invite or reward be reused or raced? | Make redemption atomic, single-use per user, with a database constraint. |
| SEC-08 | Make myself admin at signup | Does the signup endpoint accept a `role` or `isAdmin` field? | Whitelist accepted fields. Set roles only on the server. |
| SEC-09 | Guess your login code | Are one-time codes short, unlimited in attempts, or non-expiring? | Rate limit, lock out after failures, expire codes, use enough digits. |
| SEC-10 | Tell your AI to ignore instructions | Can user text change the AI's behavior or trigger privileged actions (refunds, data lookups)? | Treat user input as untrusted. Keep secrets out of prompts. Give the AI minimal permissions and enforce authorization on the server, not in the prompt. |
| SEC-11 | Put a script in my username | Is user text rendered as HTML anywhere? | Escape output, avoid raw HTML injection, add a Content Security Policy. |
| SEC-12 | Upload something that isn't a photo | Are file type, size and name validated? Can an uploaded script run? | Allowlist types by content, limit size, rename files, store outside executable paths. |
| SEC-13 | Find your `.env` on GitHub | Is `.env` committed, now or in history? | Add to `.gitignore`, rotate any exposed secrets, purge history if needed. |
| SEC-14 | Type a query into your database | Is the database reachable or readable from the client? Is any SQL built from user text? | Enable row-level access rules, use parameterized queries, never expose database credentials. |

## Audit procedure

1. List entry points: routes, API endpoints, forms, uploads, webhooks, AI features.
2. For each of the 14, state **Pass / Fail / Not applicable** with the file and line as evidence.
3. Fix Fails in this order: secrets (03, 13), authorization (01, 02, 08), money (04, 05, 06, 07), then data and input (09, 10, 11, 12, 14).
4. Rotate anything that may have leaked before you finish.

## Report format

```
SEC-02 FAIL  src/api/orders.ts:41  Order fetched by id only; no owner check.
             Fix: add `where userId = session.user.id`.
SEC-13 PASS  .gitignore contains .env; no .env in git history.
```

## Limits

This list is a starting point from a 30-second video, not a full security review. Authentication flows, dependency vulnerabilities, logging, and infrastructure are not covered. Recommend a professional review before handling real payments or sensitive data.
