# পুলিশ সেবা • 3D

[লাইভ ওয়েবসাইট](https://police-sheba.vercel.app/) · [অনলাইন জিডি](https://police-sheba.vercel.app/#gd) · [সকল সেবা](https://police-sheba.vercel.app/#services)

[সম্পাদনাযোগ্য Figma](design/Police_Sheba_3D.fig) · [আলাদা চারটি ফ্রেম](design/individual/) · [চার পৃষ্ঠার PDF](design/Police_Sheba_3D.pdf) · [Blender সোর্স](blender/Police_Sheba_Studio.blend) · [সিস্টেম ডিজাইন](docs/System_Design.pdf)

![হোমপেজে স্মৃতিসৌধের প্রতীকসহ ঘূর্ণনযোগ্য সবুজ ঢাল](design/Police_Sheba_3D.gif)

অফলাইনে চালাতে [Police_Sheba_3D.html](Police_Sheba_3D.html) ডাউনলোড করে Chrome বা Edge-এ খুলুন। হোমপেজে ঢালের উপর দিয়ে মাউস সরান অথবা মোবাইলে ঢালে ট্যাপ করুন। প্রথম স্লাইডে ফিরতে নিচের প্রথম সূচকটি চাপুন। নমুনা জিডি দেখতে অনলাইন জিডি বেছে নিন। বাস্তব তথ্য দেবেন না। এটি সরকারি সাইট নয় এবং পুলিশে কোনো আবেদন পাঠায় না।

## Figma

১. public/assets/ থেকে Noto Sans Bengali Regular ও Bold ইনস্টল করুন। Figma-র ফাইল ব্রাউজারে Import দিয়ে design/Police_Sheba_3D.fig খুলুন। চারটি স্ক্রিন এক ক্যানভাসে আছে। আলাদা চারটি ফাইল design/individual/ ফোল্ডারে পাবেন।

২. হোম ও অনলাইন জিডির ডেস্কটপ প্রস্থ ১৪৪০ এবং মোবাইল প্রস্থ ৩৯০ পিক্সেল। টেক্সট, কার্ড, আইকন, বোতাম ও চিত্রের লেয়ার আলাদাভাবে সম্পাদনা করা যায়। থ্রিডি মডেলের রেন্ডারগুলো ছবি হিসেবে বসানো। জ্যামিতি বা আলো বদলাতে Blender ফাইলটি ব্যবহার করুন।

৩. .fig ফাইলগুলো OpenPencil দিয়ে তৈরি এবং স্থানীয়ভাবে পুনরায় খুলে পরীক্ষা করা হয়েছে। সম্মিলিত ফাইলে ৩১৩টি টেক্সট লেয়ার, ৩৯২টি ভেক্টর ও ১৪টি স্বতন্ত্র চিত্র আছে। Figma Starter-এর কলসীমার কারণে Figma ক্লাউডে সম্পূর্ণ আমদানি যাচাই করা যায়নি। design/screens-এর ছবির সঙ্গে যুক্তাক্ষর, লাইন ভাঙা ও ক্রপ মিলিয়ে নিন।

৪. design/Police_Sheba_3D.pdf-এ চার পৃষ্ঠায় ব্রাউজারে রেন্ডার করা নকশা আছে। প্রতিযোগিতায় জমার আগে নিজেদের নকশা সংশোধন এবং মৌলিকতা ও AI ব্যবহারের শর্ত মিলিয়ে নিন। কোনো আবেদন জমা দেওয়া হয়নি।

## Blender

blender/Police_Sheba_Studio.blend Blender 4.3.2-এ তৈরি। ক্যামেরা ভিউতে যেতে নমপ্যাড 0 চাপুন। ঢাল দেখতে 01 • Guardian এবং Studio • lighting চালু রাখুন। টাইমলাইনের ১ থেকে ১২০ ফ্রেমে ২৪ fps-এ ঢালটি ঘুরে ফিরে আসে। ফ্রেম ১ এবং ৬১-এ দুই প্রান্তের কোণ দেখা যায়।

অন্যান্য মডেল Outliner-এর 02 থেকে 06 পর্যন্ত আলাদা collection-এ আছে। কাঙ্ক্ষিত collection-এর মনিটর ও ক্যামেরা দুটোই চালু করে 01 বন্ধ করুন। প্রতিটি আইকনের সঠিক framing-এ পুনরায় রেন্ডার করতে blender/source থেকে নিচের কমান্ড চালান। ফলাফল সেই ফোল্ডারের build/ ডিরেক্টরিতে তৈরি হবে।

```sh
blender -b -P run.py
blender -b -P all.py
blender -b -P turn.py
```

blender/renders/ ফোল্ডারে স্বচ্ছ PNG ফাইলগুলো রয়েছে। ওয়েবসাইটে ওজন কমাতে WebP ব্যবহার করা হয়েছে। ঢাল ঘোরানোর সময় ৩০টি অতিরিক্ত কোণ পর্যায়ক্রমে দেখানো হয়। Reduced motion সক্রিয় থাকলে ক্লিকেই কোণ বদলায়।

## ওয়েব কোড

সম্পাদনাযোগ্য সোর্স public/ ফোল্ডারে। মূল HTML, app.js, studio.css, style.css ও assets/ একই কাঠামোয় রাখুন। রুটের একক HTML-টি অফলাইন প্রিভিউ কপি। সোর্স বদলালে সেই প্রিভিউ নিজে থেকে বদলাবে না।

```sh
python -m http.server 8000 --directory public
```

[হোম](http://localhost:8000/) এবং [অনলাইন জিডি](http://localhost:8000/#gd) দেখুন। Vercel-এর জন্য vercel.json-এ public/ নির্ধারিত। নমুনা ফর্ম আর ট্র্যাকিংয়ের জন্য ব্যাকএন্ড লাগে না। main শাখায় পরিবর্তন পুশ করলে Vercel স্বয়ংক্রিয়ভাবে ডিপ্লয় করে। ডিজাইন, নথি ও Blender ফাইলগুলো GitHub-এ আলাদাভাবে পাওয়া যাবে।

## আগের সংস্করণ

প্রথম সংস্করণের [চারটি নকশা](design/Police_Sheba_4_Designs.pdf), [Figma ফ্রেম](design/figma/), [মাস্টার প্ল্যান](docs/02_Bangladesh_Master_Plan.pdf) ও [নির্মাণ নির্দেশনা](docs/Master_Prompt.txt) তুলনার জন্য রাখা হয়েছে। বর্তমান নকশার স্ক্রিনশট design/screens/ui1.jpg থেকে ui4.jpg পর্যন্ত। qa/layers.txt-এ নতুন ফ্রেমের লেয়ার সংখ্যা আছে।

## পরীক্ষা ও স্বীকৃতি

qa/ ফোল্ডারে পরীক্ষার ফল ও স্ক্রিপ্ট আছে। ৫টি প্রস্থে ২টি ভাষা, ৪৭টি রুট ও অন্যান্য নিয়ন্ত্রণের ৫২৮টি পরীক্ষা এবং ৩৩টি মোবাইল কার্ড যাচাই করা হয়েছে।

```sh
python -m pip install -r qa/requirements.txt
python -m playwright install chromium
python qa/check.py
```

বাংলাদেশের ছবিগুলোর উৎস docs/03_Bangladesh_Photo_Guide.pdf ও public/CREDITS.md-তে আছে। ফন্ট ও আইকনের স্বীকৃতি public/assets/ ফোল্ডারে সংরক্ষিত। ঢালটি প্রকল্পটির জন্য নির্মিত কল্পিত প্রতীক। এটি কোনো সরকারি সিল নয়।
