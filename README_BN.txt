ইনভেলাপস শ্রমিক লেজার — Account Isolation Update

এই প্যাকেজে আছে:
1) index.html — মূল অ্যাপ, Google account UID অনুযায়ী আলাদা Local Storage namespace, Gmail/UID/Reference ID পুনরায় যাচাই, অন্য Gmail নির্বাচন করার বোতাম এবং worker registration-এর users + workers + references atomic write।
2) firestore.rules — বর্তমান অ্যাপের Reference ID registration ও role access-এর জন্য Rules খসড়া। Firebase Console-এ আলাদাভাবে বসাতে হয়; GitHub-এ রাখলেই Rules publish হয় না।
3) app-logo.png ও watermark-logo.png — মূল ব্র্যান্ডিং সম্পদ।

গুরুত্বপূর্ণ:
- প্রথমবার কোনো Gmail লগইন করলে Reference ID দিতে হবে। একই Gmail-এর নিবন্ধন ঠিক থাকলে পরেরবার আর Reference ID চাইবে না। অন্য Gmail বেছে নিতে অ্যাপের “অন্য Gmail দিয়ে প্রবেশ” বোতাম ব্যবহার করুন।
- পুরোনো unscoped Local Storage ডেটা মুছে ফেলা হয়নি। প্রথমবার নির্দিষ্ট Super Admin UID দিয়ে লগইন করলে পুরোনো চারটি পরিচিত ডেটা কী Super Admin-এর আলাদা namespace-এ কপি হবে। শ্রমিক অ্যাকাউন্টে পুরোনো shared data কপি হবে না।
- প্রত্যেক UID-এর local data আলাদা। তবে দৈনিক কাজ/পেমেন্ট/রেট Firestore-এ পূর্ণ cloud sync এই প্যাকেজে সম্পন্ন হয়নি; তাই একই Gmail অন্য ডিভাইসে খুললে local হিসাব স্বয়ংক্রিয়ভাবে আসবে না।
- Firestore Rules ও বাস্তব Firebase login/permission test এই পরিবেশে চালানো যায়নি। Rules publish করার আগে Firebase Emulator বা আলাদা test project-এ পরীক্ষা করুন।
- Firebase Spark plan অপরিবর্তিত; কোনো paid service চালু করার কোড যোগ করা হয়নি।

GitHub Pages আপডেট:
1) ZIP extract করুন।
2) GitHub repository-তে আগের index.html-এর বদলে এই index.html upload/replace করুন।
3) app-logo.png এবং watermark-logo.png repository-তে রাখুন।
4) firestore.rules ফাইল GitHub-এ রাখলেই কার্যকর হবে না; Firebase Console > Firestore Database > Rules-এ আলাদাভাবে paste ও Publish করতে হবে — পরীক্ষার আগে Publish করবেন না।
