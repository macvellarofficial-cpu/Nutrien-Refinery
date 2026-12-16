# Nutrien Refinery — Firestore Security Specification (Phase 0)

## 1. Data Invariants
1. **Identity Integrity**: A `UserProfile` at `/users/{userId}` can only be created with `uid == userId == request.auth.uid` and `role == 'client'` (admins cannot be self-assigned).
2. **KYC Ownership & Approval Lock**: `/kycSubmissions/{userId}` must belong to `userId == request.auth.uid`; once `status == 'approved'`, only a verified Admin (`info@nutrienrefinery.com` or designated owner) can modify status or reviewer notes.
3. **Transaction Stage Governance**: Only verified Admins can advance `currentStage` (`1..13`) or attach `assayReportRef` / `exportDocRef`; clients can read/list only their own transactions (`resource.data.ownerUid == request.auth.uid`).
4. **Master Gate on Subcollections**: `/transactions/{txId}/messages/{messageId}` requires checking the parent `/transactions/{txId}` document via `get()` so access tracks parent ownership synchronously.
5. **PII Isolation on Bookings & Inquiries**: `/slotAvailability/{slotKey}` holds zero PII (date, time, category only), while `/slotBookings/{bookingId}` and `/inquiries/{inquiryId}` restrict `get` and `list` strictly to the verified Admin or the owning authenticated user (`resource.data.ownerUid == request.auth.uid`), with `routedToEmail == 'info@nutrienrefinery.com'` enforced on creation.
6. **Temporal Integrity**: All `createdAt` and `updatedAt` timestamps must match `request.time`.

## 2. Dirty Dozen Adversarial Payloads
1. **Self-Privilege Escalation**: Creating `/users/{uid}` with `role: "admin"` as a standard user -> `PERMISSION_DENIED`.
2. **Shadow Field Injection**: Updating `/kycSubmissions/{uid}` with an undeclared field `isVerified: true` -> `PERMISSION_DENIED`.
3. **Unverified Email Spoofing**: Admin-only read/write with `email: "info@nutrienrefinery.com"` and `email_verified: false` -> `PERMISSION_DENIED`.
4. **Cross-Tenant KYC Read**: Authenticated User B attempting `get` on `/kycSubmissions/{userA}` -> `PERMISSION_DENIED`.
5. **Blanket Collection Scrape**: Non-admin attempting `list` on `/inquiries` or `/slotBookings` without `ownerUid == request.auth.uid` -> `PERMISSION_DENIED`.
6. **ID Poisoning**: Creating document with 500-char ID or invalid characters `../admin` -> `PERMISSION_DENIED`.
7. **Stage Jumping**: Client attempting `update` on `/transactions/{txId}` to set `currentStage: 13` -> `PERMISSION_DENIED`.
8. **Timestamp Forgery**: Creating a booking or message with backdated `createdAt` (`!= request.time`) -> `PERMISSION_DENIED`.
9. **Wrong Email Routing**: Submitting an inquiry or booking with `routedToEmail: "attacker@example.com"` -> `PERMISSION_DENIED`.
10. **Payload Exhaustion**: Uploading a `idDocumentData` string > 220,000 chars -> `PERMISSION_DENIED`.
11. **Approved KYC Tampering**: Client modifying `idNumber` after `status == 'approved'` -> `PERMISSION_DENIED`.
12. **Subcollection Orphan Bypass**: Writing to `/transactions/{otherTxId}/messages/{msgId}` for another user's transaction -> `PERMISSION_DENIED`.
