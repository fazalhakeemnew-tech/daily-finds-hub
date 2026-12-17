# Security Specification — Daily Finds Hub Firestore Rules

## 1. Data Invariants
1. Only the verified owner account (`request.auth.token.email == 'fazalhakeemnew@gmail.com' && request.auth.token.email_verified == true`) can create, update, or delete `categories`, `products`, `posts`, and `site_settings`.
2. Public storefront visitors can read (`get` and `list`) `categories`, `products`, `posts`, and `site_settings`.
3. `newsletter_subscribers` and `contact_messages` contain PII (`email`, `name`, `message`): visitors may only `create` valid documents with strict field allowlists and `request.time` timestamps; only the verified admin can `get`, `list`, or `delete` them.
4. All document IDs (`categoryId`, `productId`, `postId`, `settingId`, `subscriberId`, `messageId`) must satisfy `isValidId(id)` (`^[a-zA-Z0-9_-]+$`, `<= 128` chars) on single-document operations.
5. Every `create` and `update` passes a strict `isValid[Entity]()` blueprint validation helper enforcing exact key allowlists, types, string `.size()` bounds, regex patterns, bounded arrays, and server-time `createdAt`/`updatedAt` checks.
6. `createdAt` and `authorUid` are immutable on updates (`incoming().createdAt == existing().createdAt`, `incoming().authorUid == existing().authorUid`).

## 2. Dirty Dozen Attack Payloads (Expected: PERMISSION_DENIED)
1. Unauthenticated product creation (`request.auth == null`).
2. Signed-in non-admin user (`other@gmail.com`) trying to create/update/delete a product.
3. Unverified email spoofing (`email == 'fazalhakeemnew@gmail.com'`, `email_verified: false`).
4. Shadow field injection on product create (`extraAdminOverride: true` rejected by `hasOnly`).
5. Oversized document ID injection (`productId` > 128 chars or containing invalid symbols).
6. Affiliate URL protocol injection (`javascript:alert(1)` rejected by `^https?://.+`).
7. Timestamp spoofing on create (`createdAt` != `request.time`).
8. Immutable field tampering on update (changing `createdAt` or `authorUid`).
9. Unbounded array injection (`highlights` with > 10 items).
10. Non-admin reading PII from `newsletter_subscribers` (`get` or `list`).
11. Non-admin reading PII from `contact_messages` (`get` or `list`).
12. Ghost field or oversized message injection on `contact_messages` (`message.size() > 2000` or extra `isAdmin: true` key).
