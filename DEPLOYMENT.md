# প্রকাশের নির্দেশনা

1. ZIP extract করুন। `index.html`, `app-logo.png`, `watermark-logo.png`, `.nojekyll` এবং `firestore.rules`-সহ প্রয়োজনীয় ফাইল repository root-এ রাখুন।
2. GitHub Pages branch/root থেকে publish করুন।
3. Firebase Authentication-এ Google provider enable এবং GitHub Pages domain authorize থাকতে হবে।
4. Firestore Rules-এ এই প্যাকেজের `firestore.rules` প্রকাশ করতে হবে।
5. `users/nFxtjaUuslZazs7S67GRBSARiN83` নথিতে `role: "superAdmin"`, `status: "active"`, `email: "nahidsheck@gmail.com"` থাকতে হবে।
6. Admin account দিয়ে লগইন করে একটি test Reference ID তৈরি করুন। আলাদা Google account দিয়ে claim flow পরীক্ষা করুন।

## সতর্কতা
এই build-এ Reference ID এবং Firebase identity সংযোগ আছে; পুরোনো ledger data Firestore-এ sync/migrate হয়নি। তাই এটি সম্পূর্ণ production multi-worker release নয়। Spark plan-এর বাইরে কোনো service চালু করবেন না।
