// Everything in this file is editorial prototype content. No public authority is represented.
const groups=[
['file-pen-line','জিডি ও অভিযোগ','Reports & complaints','জিডি বা অভিযোগের পথ বেছে নিন','Choose a reporting channel'],
['file-badge','সনদ ও অনুমতি','Certificates & permits','সনদের প্রস্তুতি ও যাচাই','Prepare and check documents'],
['scan-search','অনুসন্ধান ও অবস্থা','Inquiries & status','আবেদনের অগ্রগতি দেখুন','Follow a request'],
['traffic-cone','ট্রাফিক ও সড়ক','Roads & traffic','নিরাপদ চলাচল ও যানবাহন','Road and vehicle services'],
['building-2','প্রতিষ্ঠান ও ব্যবসা','Organisations','ব্যবসা ও আয়োজনের নিরাপত্তা','Business and event safety'],
['users-round','জনসম্পৃক্ততা','Community','নাগরিক অংশগ্রহণ ও সচেতনতা','Participate in local initiatives'],
['life-buoy','সহায়তা ও সুরক্ষা','Help & safety','জরুরি নম্বর ও বিশেষ সহায়তা','Helplines and support']
];
const audiences=[['সবার জন্য','All'],['নাগরিক','Residents'],['শিক্ষার্থী','Students'],['পর্যটক','Visitors'],['প্রতিষ্ঠান','Organisations']];
const services=[
['gd',0,'file-pen-line','অনলাইন জিডি','Online GD','হারানো বা পাওয়া জিনিসসহ ঘটনার তথ্য সাজান।','Prepare a lost, found or other incident report.','1234','gd'],
['pcc',1,'file-badge','পুলিশ ক্লিয়ারেন্স','Police clearance','সনদের জন্য পাসপোর্ট ও ঠিকানার তথ্য প্রস্তুত রাখুন।','Prepare passport and address details for a certificate.','12','pcc'],
['station',2,'map-pin','থানা খুঁজুন','Find a station','বিভাগ অনুযায়ী থানার তালিকা ও মানচিত্র দেখুন।','Browse station names and open a map by division.','1234','station'],
['cyber',0,'shield-alert','সাইবার অভিযোগ','Cyber complaints','প্রতারণা বা হয়রানির লিংক ও সময় লিখে রাখুন।','Keep links and times relating to fraud or harassment.','1234','contact'],
['track',2,'scan-search','আবেদনের অবস্থা','Track application','নমুনা রেফারেন্স দিয়ে অগ্রগতি দেখুন।','Try the progress tracker with a sample code.','1234','track'],
['traffic',3,'traffic-cone','ট্রাফিক সেবা','Traffic services','ট্রাফিক নোটিশ ও যানবাহনের তথ্য বুঝে নিন।','Understand a traffic notice and vehicle details.','134','contact'],
['lost',0,'smartphone','হারানো মোবাইল','Lost phone','ফোনের মডেল ও হারানোর সময় মনে করে রাখুন।','Note the phone model and when it went missing.','123','gd'],
['found',0,'package-check','কিছু পেয়েছি','Found property','কী পেয়েছেন এবং কোথায় পেয়েছেন তা গুছিয়ে নিন।','Organise details of the item and where you found it.','1234','gd'],
['report',0,'notebook-pen','সাধারণ অভিযোগ','General complaint','ঘটনার সময়, স্থান ও সংক্ষিপ্ত বিবরণ প্রস্তুত করুন।','Prepare the time, place and a brief account.','1234','contact'],
['fraud',0,'banknote','আর্থিক প্রতারণা','Financial fraud','লেনদেনের রেফারেন্স রাখুন। পিন বা ওটিপি দেবেন না।','Keep a transaction reference. Never share PINs or OTPs.','14','contact'],
['verify',1,'badge-check','সনদ যাচাই','Check a certificate','সনদে থাকা রেফারেন্সটি ইস্যুকারীর পোর্টালে মিলিয়ে নিন।','Check the reference with the issuing authority.','14','pcc'],
['event',1,'calendar-check','অনুষ্ঠানের অনুমতি','Event permissions','অনুষ্ঠানের তারিখ, স্থান ও আয়োজকের তথ্য গুছিয়ে নিন।','Prepare event dates, venue and organiser details.','24','contact'],
['visit',1,'building','দপ্তরে সাক্ষাৎ','Office visit','সাক্ষাতের কারণ ও সংশ্লিষ্ট দপ্তর নির্বাচন করুন।','Identify the purpose of your visit and relevant office.','14','contact'],
['inquiry',2,'message-square-text','তথ্য জানতে চাই','General inquiry','দপ্তরের যোগাযোগ ও সরকারি তথ্যসেবার পথ দেখুন।','Find public information and official contacts.','1234','contact'],
['directory',2,'contact','যোগাযোগের তালিকা','Contact directory','সদর দপ্তর ও জরুরি যোগাযোগের উপায় দেখুন।','Find headquarters and emergency contacts.','1234','contact'],
['clearstat',2,'file-search','ক্লিয়ারেন্সের অগ্রগতি','Clearance status','আসল আবেদনের অগ্রগতি ক্লিয়ারেন্স পোর্টালে দেখুন।','Check a real request on the clearance portal.','12','pcc'],
['road',3,'car-front','সড়ক দুর্ঘটনা','Road accident','জরুরি সহায়তার জন্য ৯৯৯। নিরাপদে থাকলে স্থান জানান।','For emergencies call 999 and give your location if safe.','1234','urgent'],
['block',3,'triangle-alert','সড়কে প্রতিবন্ধকতা','Road obstruction','রাস্তার নাম, চলাচলের দিক ও সময় প্রস্তুত রাখুন।','Note the road, direction and time of obstruction.','134','contact'],
['driver',3,'car','ঝুঁকিপূর্ণ চালনা','Unsafe driving','নিরাপদ জায়গা থেকে দেখা সময় ও স্থান জানান।','Describe when and where from a safe location.','123','contact'],
['fine',3,'receipt-text','ট্রাফিক জরিমানা','Traffic fines','নোটিশে উল্লিখিত অফিস থেকে পরিশোধের পথ যাচাই করুন।','Confirm payment instructions with the issuing office.','14','contact'],
['security',4,'shield-check','অনুষ্ঠান নিরাপত্তা','Event security','অতিথি সংখ্যা, প্রবেশপথ ও সময়ের তালিকা প্রস্তুত করুন।','Prepare guest counts, access points and timings.','4','contact'],
['worker',4,'briefcase-business','কর্মস্থলের সমস্যা','Workplace concerns','সংশ্লিষ্ট দপ্তর খুঁজতে ঘটনার ধরন ও স্থান গুছিয়ে নিন।','Identify the incident type and workplace location.','14','contact'],
['shop',4,'store','ব্যবসাপ্রতিষ্ঠানের নিরাপত্তা','Shop safety','ব্যবসার এলাকা ও নিরাপত্তা সহায়তার ধরন নির্ধারণ করুন।','Identify the business area and type of support.','4','contact'],
['volunteer',5,'hand-heart','স্বেচ্ছাসেবা','Volunteering','স্থানীয়ভাবে স্বেচ্ছাসেবার সুযোগ সম্পর্কে জানুন।','Ask about local volunteer opportunities.','12','contact'],
['campus',5,'graduation-cap','শিক্ষার্থী সচেতনতা','Student awareness','ক্যাম্পাসে নিরাপত্তা আলোচনার প্রস্তাব সাজান।','Prepare a campus safety session proposal.','24','contact'],
['community',5,'users-round','কমিউনিটি পুলিশিং','Community policing','এলাকার নিরাপত্তা নিয়ে স্থানীয় থানায় মতামত জানান।','Share neighbourhood safety concerns with the local station.','124','station'],
['feedback',5,'messages-square','মতামত দিন','Feedback','এই নকশার ব্যবহারযোগ্যতা মূল্যায়ন করুন।','Rate the usability of this design.','1234','feedback'],
['hotline',6,'phone-call','জরুরি নম্বর','Emergency numbers','জরুরি সেবা, ফায়ার সার্ভিস ও বিশেষ হেল্পলাইন।','Emergency, fire and specialist helplines.','1234','urgent'],
['child',6,'heart-handshake','শিশু সহায়তা','Child helpline','শিশু সহায়তার জন্য ১০৯৮ নম্বর দেখুন।','Find child assistance on 1098.','12','urgent'],
['women',6,'shield-plus','নারী ও শিশু সুরক্ষা','Women & child safety','নারী ও শিশু নির্যাতন সংক্রান্ত সহায়তা নিন।','Find the violence support helpline.','123','urgent'],
['tourist',6,'luggage','পর্যটক সহায়তা','Visitor support','ভ্রমণের সময় স্থানীয় থানা ও সহায়তা খুঁজুন।','Locate a station and find help while travelling.','3','station'],
['accessible',6,'accessibility','প্রবেশগম্যতা','Accessibility','লেখার আকার, কনট্রাস্ট ও গতি বদলান।','Change text size, contrast and motion.','1234','access'],
['disaster',6,'cloud-rain','দুর্যোগের আগাম বার্তা','Disaster alerts','দুর্যোগের তথ্য পেতে ১০৯০ নম্বরটি দেখুন।','Find the early warning number 1090.','1234','urgent']
].map(([id,cat,icon,bn,en,hint,help,who,target])=>({id,cat,icon,bn,en,hint,help,who,target}));
const numbers=[['999','জাতীয় জরুরি সেবা','National emergency'],['102','ফায়ার সার্ভিস','Fire service'],['1098','শিশু সহায়তা','Child assistance'],['109','নারী ও শিশু নির্যাতন','Violence against women and children'],['1090','দুর্যোগের আগাম বার্তা','Disaster warnings'],['333','সরকারি তথ্য সেবা','Public information']];
const places=[['ঢাকা','Dhaka','ধানমন্ডি','Dhanmondi','মিরপুর মডেল','Mirpur Model'],['চট্টগ্রাম','Chattogram','কোতোয়ালি, চট্টগ্রাম','Kotwali Chattogram','কোতোয়ালি মডেল, কুমিল্লা','Kotwali Model Cumilla'],['রাজশাহী','Rajshahi','বোয়ালিয়া','Boalia','রাজপাড়া','Rajpara'],['খুলনা','Khulna','খুলনা সদর','Khulna Sadar','সোনাডাঙ্গা','Sonadanga'],['বরিশাল','Barishal','কোতোয়ালি মডেল, বরিশাল','Kotwali Model Barishal','কাউনিয়া, বরিশাল','Kaunia Barishal'],['সিলেট','Sylhet','কোতোয়ালি, সিলেট','Kotwali Sylhet','শাহপরাণ','Shah Paran'],['রংপুর','Rangpur','কোতোয়ালি, রংপুর','Kotwali Rangpur','তাজহাট','Tajhat'],['ময়মনসিংহ','Mymensingh','কোতোয়ালি মডেল, ময়মনসিংহ','Kotwali Model Mymensingh','ত্রিশাল','Trishal']];
const links={gd:'https://gd.police.gov.bd/',pcc:'https://pcc.police.gov.bd/',contact:'https://www.police.gov.bd/en/contact_us',hotline:'https://www.police.gov.bd/en/hot_line_number',police:'https://www.police.gov.bd/',laws:'https://bdlaws.minlaw.gov.bd/',data:'https://data.gov.bd/',gov:'https://bangladesh.gov.bd/'};
