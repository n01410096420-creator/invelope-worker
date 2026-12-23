# ইনভেলাপস শ্রমিক লেজার

GitHub Pages-এ প্রকাশের জন্য বিদ্যমান অ্যাপের ফাইলসমূহ।

## প্রকাশ
1. ZIP extract করুন।
2. GitHub repository-র root-এ `index.html`, `app-logo.png`, `watermark-logo.png`, `.nojekyll` এবং সহায়ক নথিগুলো রাখুন।
3. Repository Settings → Pages থেকে branch/root প্রকাশ করুন।

## অ্যাক্সেস মডেল
চূড়ান্ত Super Admin/Worker লগইন ও অনুমতির নকশা `FINAL_ACCESS_MODEL_BN.md`-এ লেখা আছে। বর্তমান HTML এখনও আগের Local Storage-ভিত্তিক সংস্করণ; নিরাপদ Firebase PIN login ও দুই ধরনের role enforcement এখনও সংযুক্ত নয়। `firestore.rules` ইচ্ছাকৃতভাবে deny-all রাখা হয়েছে।

**নিরাপত্তা:** Rules পরীক্ষা না করে কখনো `allow read, write: if true` ব্যবহার করবেন না।


**মনে রাখবেন:** চূড়ান্ত নকশার নথি যুক্ত হয়েছে; HTML-এ প্রকৃত Firebase লগইন ও Security Rules এখনো বাস্তবায়িত হয়নি।


সর্বশেষ UI পরিবর্তনের বিবরণ: `CHANGELOG_BN.md` দেখুন।


## HTML Phase 1: Google login gate
- `index.html`-এ Firebase Google Authentication login gate যোগ করা হয়েছে।
- `browserLocalPersistence` ব্যবহার করা হয়েছে; একই ব্রাউজারে লগইন সেশন মনে থাকবে।
- Google provider ও GitHub Pages domain Firebase Console-এ enable/authorize করতে হবে।
- এই ধাপে Firestore data isolation, worker/admin role validation বা cloud sync এখনো যুক্ত হয়নি। তাই এটিকে production multi-worker security হিসেবে ব্যবহার করবেন না; পরের Firebase Rules ও data migration ধাপ সম্পন্ন করতে হবে।
- পুরোনো Local Storage ডেটা মুছে ফেলা বা পরিবর্তন করা হয়নি।


## Firebase identity/reference integration status (2026-12-24)
- Google Authentication and Firestore-backed role/reference handling are integrated in `index.html`.
- Super Admin is authorized by the configured UID and the pre-created `users/{uid}` document.
- Worker first registration atomically claims an active, unused `references/{code}` document and creates `users/{uid}`.
- Reference ID creation/edit/activate/deactivate/list/copy is in the integrated Super Admin panel.
- `firestore.rules` allows only the identity/reference operations above. Other ledger collections remain deny-all intentionally.
- **Not production-complete:** the legacy Local Storage ledger (workers, work entries, payments, rates, locks and related records) has not yet been migrated to per-UID Firestore documents or synchronized. The UI displays a warning for worker accounts. Do not treat this package as the completed multi-device worker ledger until the data migration, rules, and Emulator/real-account tests are completed.
