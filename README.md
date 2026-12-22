# MoneyTrack

বাংলা-ভিত্তিক আয়-ব্যয় হিসাবের PWA। Android Chrome-এ Add to Home Screen করে অ্যাপের মতো ব্যবহার করা যাবে।

## চালু করার নিয়ম
1. ZIP ফাইলটি Extract করুন।
2. সব ফাইল HTTPS সমর্থিত static hosting-এ আপলোড করুন (যেমন GitHub Pages, Netlify বা নিজের hosting)।
3. Android Chrome দিয়ে প্রকাশিত HTTPS URL খুলুন।
4. Chrome menu (⋮) → **Add to Home screen** / **Install app** চাপুন।

> Service Worker ও PWA install-এর জন্য localhost অথবা HTTPS প্রয়োজন। শুধু ফোনে index.html ফাইল খুললে অফলাইন ইনস্টলেশন কাজ করবে না।

## ফিচার
- আয় ও ব্যয় যোগ, সম্পাদনা, মুছে ফেলা
- ব্যালেন্স, মোট আয়/ব্যয় এবং চার্ট
- ক্যাটাগরি, তারিখ, নোট, সার্চ ও ফিল্টার
- Dark/Light theme
- LocalStorage-এ ডেটা সংরক্ষণ
- Offline cache

## ডেটা সংক্রান্ত সতর্কতা
ডেটা এই ব্রাউজার/ডিভাইসের LocalStorage-এ থাকে। Browser data clear করলে বা অন্য ফোনে গেলে ডেটা হারাতে পারে। গুরুত্বপূর্ণ হিসাবের আলাদা ব্যাকআপ রাখুন। এটি বর্তমানে single-device, single-user অ্যাপ; ক্লাউড sync বা login নেই।
