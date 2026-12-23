# ইনভেলাপস শ্রমিক লেজার — বর্তমান বাস্তবায়ন ও অবশিষ্ট কাজ

## কার্যকর করা হয়েছে
- Google Authentication দিয়ে লগইন।
- Super Admin কেবল নির্দিষ্ট Firebase UID `nFxtjaUuslZazs7S67GRBSARiN83` দিয়ে নির্ধারিত।
- `users/{uid}`-এ সক্রিয় `superAdmin` নথি না থাকলে অ্যাডমিন প্যানেল খোলে না।
- প্রথমবার শ্রমিক লগইনে সক্রিয় ও অব্যবহৃত `IW-######` Reference ID claim করতে হয়। Firestore transaction-এ Reference ID bind এবং Worker user document একসঙ্গে লেখা হয়।
- Reference ID তৈরি, নাম/মোবাইল সম্পাদনা, চালু/বন্ধ, তালিকা ও কপি সুপার অ্যাডমিন প্যানেলে আছে।
- `firestore.rules`-এ পরিচয় ও Reference ID-র read/write সীমাবদ্ধ।

## এখনো অসম্পূর্ণ — production-এ ব্যবহারের আগে আবশ্যক
- পুরোনো Local Storage ledger-এর workers, entries, payments, rates, rateHistory, dayLocks এবং অন্যান্য রেকর্ড Firestore-এ per-UID কাঠামোয় migrate করা হয়নি।
- Worker-এর হিসাব একাধিক ডিভাইসে sync হয় না।
- পুরোনো Local Storage-এর owner/worker data mapping ও backup-restore migration পরীক্ষা হয়নি।
- সব Firestore read/write, offline sync, duplicate prevention এবং rules-এর Emulator/real account test করা হয়নি।
- এজন্য ledger collections-এর Firestore Rules ইচ্ছাকৃতভাবে deny-all রাখা হয়েছে।

## গুরুত্বপূর্ণ
এই প্যাকেজটি পরিচয় ও Reference ID integration-এর পরীক্ষামূলক ধাপ; সম্পূর্ণ নিরাপদ multi-worker production ledger নয়। পুরোনো অ্যাপের হিসাব Local Storage-এ রয়ে গেছে। পূর্ণ ledger migration ও security testing শেষ না হওয়া পর্যন্ত এটিকে চূড়ান্ত প্রকাশিত সংস্করণ হিসেবে ব্যবহার করবেন না।
