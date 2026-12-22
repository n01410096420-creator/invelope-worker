# ইনভেলাপস শ্রমিক লেজার — নতুন অ্যাক্সেস মডেল

## নির্ধারিত আচরণ

### সুপার অ্যাডমিন
- বর্তমান অ্যাপের সব ফিচার ও পূর্ণ ড্যাশবোর্ড থাকবে।
- সব শ্রমিক ও তাদের হিসাব দেখতে/পরিচালনা করতে পারবেন।
- রেট তৈরি ও পরিবর্তন, PIN নিয়ন্ত্রণ এবং প্রয়োজনীয় অ্যাডমিন নিয়ন্ত্রণ থাকবে।

### শ্রমিক
- আলাদা শ্রমিক কোড ও PIN দিয়ে প্রবেশ করবে।
- শুধু নিজের দৈনিক ও সাপ্তাহিক হিসাব দেখতে পারবে।
- নিজের দৈনিক কাজের হিসাব যোগ ও সম্পাদনা করতে পারবে।
- বর্তমান রেট দেখতে পারবে; রেট তৈরি/পরিবর্তন করতে পারবে না।
- অন্য শ্রমিকের তথ্য বা সুপার অ্যাডমিন ড্যাশবোর্ড দেখতে পারবে না।

## গুরুত্বপূর্ণ নিরাপত্তা সীমা

বর্তমান `index.html`-এ কোনো Firebase SDK/config বা প্রকৃত সার্ভার-ভিত্তিক লগইন নেই; হিসাব Local Storage-এ সংরক্ষিত হয় এবং পুরোনো role selector কেবল browser-side UI নির্বাচন। তাই এই ফাইল একা দিয়ে নিরাপদ শ্রমিক কোড/PIN authentication চালু করা যায় না। শুধু HTML-এ PIN বসানো বা dashboard লুকানো নিরাপত্তা নয়।

Firebase Authentication-এ শ্রমিকের পৃথক পরিচয় এবং Firestore Security Rules-এ UID-ভিত্তিক অনুমতি লাগবে। সাধারণ Firebase client থেকে অন্য ব্যবহারকারীর পাসওয়ার্ড তৈরি/পরিবর্তনের নিরাপদ ব্যবস্থা না থাকায় শ্রমিক কোড/PIN provision করার জন্য trusted admin backend (যেমন Cloud Functions/নিজস্ব server) বা Firebase Console-ভিত্তিক নিরাপদ account provisioning প্রয়োজন। Spark plan-এ Cloud Functions ব্যবহারে billing/Blaze প্রয়োজন হতে পারে; ব্যবহারকারীর অনুমতি ছাড়া তা চালু করা যাবে না।

## Firestore Rules

`firestore.rules` আপাতত deny-all রাখা হয়েছে। পূর্ণ schema, authentication flow, admin bootstrap এবং Emulator Suite test সম্পন্ন না হওয়া পর্যন্ত এই নিয়ম পরিবর্তন বা deploy করবেন না।

## পরবর্তী সংযোগের জন্য প্রয়োজন

1. Firebase Web App config (apiKey, authDomain, projectId, appId ইত্যাদি; কোনো service-account/private key নয়)।
2. শ্রমিকের PIN তৈরি ও যাচাইয়ের জন্য অনুমোদিত backend পদ্ধতি নির্বাচন।
3. Super Admin-এর Firebase Auth UID যাচাই করে trusted bootstrap।
4. Firestore schema ও Rules Emulator-এ পরীক্ষা করে তবেই deploy।

## বিদ্যমান ডেটা

বর্তমান Local Storage ডেটা স্বয়ংক্রিয়ভাবে Firebase-এ যায় না। প্রত্যেক ব্যবহারকারীর পুরোনো ডেটা তার নিজের browser/device থেকে backup ও যাচাই করে migrate করতে হবে।
