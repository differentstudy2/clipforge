/* ClipForge app — 25 browser-only video tools (FFmpeg WebAssembly via CDN).
   Multi-page deploy build: routing uses real URLs, see PAGE_SLUGS. */

(function(){
"use strict";
var $=function(id){return document.getElementById(id)};
var $$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};

/* ---------- languages: বাংলা / English / हिन्दी ---------- */
var LANG="bn";
var STR={
bn:{
  second:"সেকেন্ড", seconds:"সেকেন্ড", minute:"মিনিট", minutes:"মিনিট",
  partOne:"{n}টি অংশ", partMany:"{n}টি অংশ", fileOne:"{n}টি ফাইল", fileMany:"{n}টি ফাইল",
  part:"অংশ {n}", withSound:"শব্দসহ", withoutSound:"শব্দ ছাড়া",
  durationError:"এই ফাইলের ডিউরেশন ব্রাউজার পড়তে পারল না। MP4 বা WebM ফাইল দিয়ে আবার চেষ্টা করুন।",
  videoError:"এই ফাইলটা ভিডিও হিসেবে খোলা গেল না। অন্য একটা ভিডিও ফাইল বেছে নিন।",
  largeFile:"ফাইলটা বড় ({size})। দ্রুত কপি মোডে করুন — নির্ভুল কাটে অনেক সময় লাগতে পারে বা মেমরি ফুরিয়ে যেতে পারে।",
  partsHint:"প্রতিটি অংশ হবে প্রায় {dur} করে।",
  sumMain:"<b>{parts}</b> · প্রতিটি {dur}", sumLast:" · শেষটা {dur}",
  sumTotal:" · মোট <b>{files}</b>", sumBoth:" (শব্দসহ + শব্দ ছাড়া)",
  segList:"সব অংশের তালিকা ({n}টি)", moreParts:"…আরও {n}টি",
  tooMany:"অংশ অনেক বেশি হয়ে যাচ্ছে ({n}টি)। ডিউরেশন বাড়িয়ে দিন।",
  onePartNote:"ডিউরেশন ভিডিওর চেয়ে বড় — একটাই অংশ হবে।",
  exactNote:"নির্ভুল কাটে সময় লাগতে পারে, পেজটা খোলা রাখুন।",
  runFiles:"স্প্লিট শুরু করুন — {files}",
  startSplit:"স্প্লিট শুরু করুন", allParts:"সব অংশের তালিকা",
  preparing:"তৈরি হচ্ছে…", done:"হয়ে গেছে", zipAll:"সব একসঙ্গে ZIP",
  cancelled:"বাতিল করা হয়েছে",
  engineError:"ভিডিও ইঞ্জিন ডাউনলোড করা গেল না। ইন্টারনেট সংযোগ দেখে আবার চেষ্টা করুন — প্রথমবার প্রায় ৩১ MB নামতে হয়।",
  engineDownloading:"ভিডিও ইঞ্জিন ডাউনলোড হচ্ছে…",
  engineFirst:"প্রথমবারই নামে, তারপর ক্যাশে থেকে যায়",
  enginePreparing:"ভিডিও ইঞ্জিন তৈরি হচ্ছে…",
  engineDownloadSize:"প্রথমবার প্রায় ৩১ MB ডাউনলোড হবে",
  engineStarting:"ভিডিও ইঞ্জিন চালু হচ্ছে…",
  fileReadError:"ফাইলটা পড়া গেল না।",
  unknownError:"অজানা সমস্যা হয়েছে। দ্রুত কপি মোডে বা ছোট ফাইল দিয়ে আবার চেষ্টা করুন।",
  readingFile:"ফাইল পড়া হচ্ছে…", cutting:"কাটা হচ্ছে…",
  encodingWait:"এনকোডের সময় পেজ একটু থেমে থাকতে পারে, অপেক্ষা করুন",
  ffmpegStopped:"অংশ {n} কাটতে গিয়ে FFmpeg থেমে গেছে। নির্ভুল কাট মোডে আবার চেষ্টা করে দেখুন।",
  partsReady:"{parts} তৈরি", resSub:"{name} · {files} · মোট {size}",
  download:"ডাউনলোড", zipMaking:"ZIP তৈরি হচ্ছে…",
  zipFailed:"ZIP হলো না — আলাদা করে নামান",
  dlClipKind:"ভিডিও ক্লিপ", dlZipKind:"সব অংশ · ZIP",
  dlWaitClip:"আপনার ক্লিপ প্রস্তুত হচ্ছে", dlWaitZip:"আপনার ZIP প্রস্তুত হচ্ছে",
  dlReadyTitle:"ডাউনলোডের জন্য তৈরি!",
  dlSubWait:"কয়েক সেকেন্ড অপেক্ষা করুন — বাটনটা নিজে থেকেই চালু হয়ে যাবে। এর মধ্যে ক্লিপটা চালিয়ে দেখে নিতে পারেন।",
  dlSubReady:"সব তৈরি। নিচের বাটনে চাপ দিলেই ফাইলটা আপনার ডিভাইসে নামবে।",
  dlCountdown:"আর {n} সেকেন্ড", dlReadyStatus:"তৈরি হয়ে গেছে",
  dlStart:"এখনই ডাউনলোড করুন", dlWaitBtn:"অপেক্ষা করুন… {n}",
  dlNoteWait:"এই সময়ে পেজটা বন্ধ করবেন না।",
  dlNoteReady:"ফাইলটা এই ব্রাউজারেই তৈরি — কোনো সার্ভার থেকে নামছে না।",
  dlStarted:"ডাউনলোড শুরু হয়েছে। না নামলে বাটনে আবার চাপ দিন।",
  dlZipMeta:"{files} · মোট {size}",
  trimHint:"ছাঁটার পর থাকবে {dur} ({range})।",
  trimHintNone:"পুরো ভিডিওটাই ভাগ হবে — {dur}।",
  pointsEmpty:"এখনো কোনো কাট পয়েন্ট নেই — পুরো অংশটাই একটা ফাইল হবে।",
  pointOut:"ছাঁটা অংশের বাইরে, তাই কাজে লাগবে না",
  removePoint:"কাট পয়েন্ট মুছুন",
  pointBad:"সময়টা ছাঁটা অংশের ভেতরে হতে হবে ({range})।",
  pointDup:"এই কাট পয়েন্টটা আগেই আছে।",
  customSum:"<b>{parts}</b> · নিজের কাট পয়েন্টে",
  sumTrim:" · ছাঁটা {range}", sumOverlap:" · {n} সেকেন্ড ওভারল্যাপ",
  sumSpeed:" · {x}× গতি",
  customNoneNote:"কাট পয়েন্ট যোগ করলে ঠিক সেখানেই ভাগ হবে।",
  encodeRunNote:"আবার এনকোড হবে — সময় লাগতে পারে, পেজটা খোলা রাখুন।",
  cutOffEncode:"ক্রপ, গতি, রেজোলিউশন বা ফরম্যাট বদল চালু থাকায় ভিডিও আবার এনকোড হবে — দ্রুত কপি এতে কাজ করে না, কাট ঠিক জায়গাতেই পড়বে।",
  cutOffMp3:"শুধু MP3 বের করায় কাটার ধরন লাগে না।",
  audioOffMp3:"শুধু MP3 বেছে নিয়েছেন — ভিডিওর শব্দের অপশন লাগবে না।",
  kindMp3:"MP3 অডিও", kindThumb:"থাম্বনেইল",
  mp3Error:"MP3 বের করা গেল না। ভিডিওটাতে হয়তো কোনো অডিও নেই।",
  thumbError:"অংশ {n}-এর থাম্বনেইল বের করা গেল না।",
  encodeError:"অংশ {n} তৈরি করতে গিয়ে FFmpeg থেমে গেছে। কম রেজোলিউশনে বা ছোট ফাইল দিয়ে আবার চেষ্টা করুন।",
  dlMp3Kind:"MP3 অডিও", dlThumbKind:"থাম্বনেইল ছবি",
  dlWaitFile:"আপনার ফাইল প্রস্তুত হচ্ছে",
  dlSubWaitFile:"কয়েক সেকেন্ড অপেক্ষা করুন — বাটনটা নিজে থেকেই চালু হয়ে যাবে।"
},
en:{
  second:"second", seconds:"seconds", minute:"minute", minutes:"minutes",
  partOne:"{n} part", partMany:"{n} parts", fileOne:"{n} file", fileMany:"{n} files",
  part:"Part {n}", withSound:"With sound", withoutSound:"Without sound",
  durationError:"The browser could not read this file's duration. Try again with an MP4 or WebM file.",
  videoError:"This file could not be opened as a video. Choose another video file.",
  largeFile:"This is a large file ({size}). Use fast copy mode — an exact cut may take a long time or run out of memory.",
  partsHint:"Each part will be about {dur}.",
  sumMain:"<b>{parts}</b> · {dur} each", sumLast:" · last one {dur}",
  sumTotal:" · <b>{files}</b> in total", sumBoth:" (with + without sound)",
  segList:"All parts ({n})", moreParts:"…and {n} more",
  tooMany:"That makes too many parts ({n}). Increase the duration.",
  onePartNote:"The duration is longer than the video — there will be just one part.",
  exactNote:"An exact cut can take a while, keep this page open.",
  runFiles:"Start splitting — {files}",
  startSplit:"Start splitting", allParts:"All parts",
  preparing:"Preparing…", done:"Done", zipAll:"Download all as ZIP",
  cancelled:"Cancelled",
  engineError:"The video engine could not be downloaded. Check your internet connection and try again — about 31 MB downloads the first time.",
  engineDownloading:"Downloading the video engine…",
  engineFirst:"only the first time, then it stays in cache",
  enginePreparing:"Preparing the video engine…",
  engineDownloadSize:"About 31 MB will download the first time",
  engineStarting:"Starting the video engine…",
  fileReadError:"The file could not be read.",
  unknownError:"Something went wrong. Try fast copy mode or a smaller file.",
  readingFile:"Reading the file…", cutting:"Cutting…",
  encodingWait:"the page may pause while encoding, please wait",
  ffmpegStopped:"FFmpeg stopped while cutting part {n}. Try again in exact cut mode.",
  partsReady:"{parts} ready", resSub:"{name} · {files} · {size} in total",
  download:"Download", zipMaking:"Making the ZIP…",
  zipFailed:"ZIP failed — download them separately",
  dlClipKind:"Video clip", dlZipKind:"All parts · ZIP",
  dlWaitClip:"Your clip is being prepared", dlWaitZip:"Your ZIP is being prepared",
  dlReadyTitle:"Ready to download!",
  dlSubWait:"Wait a few seconds — the button will switch on by itself. Meanwhile, you can play the clip to check it.",
  dlSubReady:"Everything is ready. Press the button below and the file will download to your device.",
  dlCountdown:"{n} seconds to go", dlReadyStatus:"All set",
  dlStart:"Download now", dlWaitBtn:"Please wait… {n}",
  dlNoteWait:"Do not close this page meanwhile.",
  dlNoteReady:"The file was made in this browser — it is not coming from a server.",
  dlStarted:"The download has started. If it did not arrive, press the button again.",
  dlZipMeta:"{files} · {size} in total",
  trimHint:"{dur} will remain after trimming ({range}).",
  trimHintNone:"The whole video will be split — {dur}.",
  pointsEmpty:"No cut points yet — the whole section will be one file.",
  pointOut:"Outside the trimmed section, so it will not be used",
  removePoint:"Remove cut point",
  pointBad:"The time must fall inside the trimmed section ({range}).",
  pointDup:"That cut point is already there.",
  customSum:"<b>{parts}</b> · at your cut points",
  sumTrim:" · trimmed {range}", sumOverlap:" · {n} second overlap",
  sumSpeed:" · {x}× speed",
  customNoneNote:"Add a cut point and it will split exactly there.",
  encodeRunNote:"This re-encodes the video — it can take a while, keep this page open.",
  cutOffEncode:"With crop, speed, resolution or format changed, the video is re-encoded — fast copy cannot do that, and the cut lands exactly where you asked.",
  cutOffMp3:"Extracting MP3 only, so the cut type does not apply.",
  audioOffMp3:"You chose MP3 only — the video sound option does not apply.",
  kindMp3:"MP3 audio", kindThumb:"Thumbnail",
  mp3Error:"The MP3 could not be extracted. The video may have no audio at all.",
  thumbError:"The thumbnail for part {n} could not be extracted.",
  encodeError:"FFmpeg stopped while making part {n}. Try a lower resolution or a smaller file.",
  dlMp3Kind:"MP3 audio", dlThumbKind:"Thumbnail image",
  dlWaitFile:"Your file is being prepared",
  dlSubWaitFile:"Wait a few seconds — the button will switch on by itself."
},
hi:{
  second:"सेकंड", seconds:"सेकंड", minute:"मिनट", minutes:"मिनट",
  partOne:"{n} हिस्सा", partMany:"{n} हिस्से", fileOne:"{n} फ़ाइल", fileMany:"{n} फ़ाइलें",
  part:"हिस्सा {n}", withSound:"आवाज़ के साथ", withoutSound:"आवाज़ के बिना",
  durationError:"ब्राउज़र इस फ़ाइल की अवधि नहीं पढ़ सका। MP4 या WebM फ़ाइल से फिर कोशिश करें।",
  videoError:"यह फ़ाइल वीडियो के रूप में नहीं खुल सकी। कोई दूसरी वीडियो फ़ाइल चुनें।",
  largeFile:"फ़ाइल बड़ी है ({size})। तेज़ कॉपी मोड में करें — सटीक कट में काफ़ी समय लग सकता है या मेमोरी ख़त्म हो सकती है।",
  partsHint:"हर हिस्सा लगभग {dur} का होगा।",
  sumMain:"<b>{parts}</b> · हर हिस्सा {dur}", sumLast:" · आख़िरी {dur}",
  sumTotal:" · कुल <b>{files}</b>", sumBoth:" (आवाज़ के साथ + बिना आवाज़)",
  segList:"सभी हिस्सों की सूची ({n})", moreParts:"…और {n}",
  tooMany:"हिस्से बहुत ज़्यादा हो रहे हैं ({n})। अवधि बढ़ा दें।",
  onePartNote:"अवधि वीडियो से बड़ी है — सिर्फ़ एक हिस्सा बनेगा।",
  exactNote:"सटीक कट में समय लग सकता है, पेज खुला रखें।",
  runFiles:"स्प्लिट शुरू करें — {files}",
  startSplit:"स्प्लिट शुरू करें", allParts:"सभी हिस्सों की सूची",
  preparing:"तैयार हो रहा है…", done:"हो गया", zipAll:"सब एक साथ ZIP",
  cancelled:"रद्द कर दिया गया",
  engineError:"वीडियो इंजन डाउनलोड नहीं हो सका। इंटरनेट कनेक्शन देखकर फिर कोशिश करें — पहली बार लगभग 31 MB उतरता है।",
  engineDownloading:"वीडियो इंजन डाउनलोड हो रहा है…",
  engineFirst:"सिर्फ़ पहली बार उतरता है, फिर कैश में रहता है",
  enginePreparing:"वीडियो इंजन तैयार हो रहा है…",
  engineDownloadSize:"पहली बार लगभग 31 MB डाउनलोड होगा",
  engineStarting:"वीडियो इंजन चालू हो रहा है…",
  fileReadError:"फ़ाइल नहीं पढ़ी जा सकी।",
  unknownError:"कोई अनजानी समस्या हुई। तेज़ कॉपी मोड में या छोटी फ़ाइल से फिर कोशिश करें।",
  readingFile:"फ़ाइल पढ़ी जा रही है…", cutting:"कट रहा है…",
  encodingWait:"एनकोड के समय पेज थोड़ी देर रुक सकता है, इंतज़ार करें",
  ffmpegStopped:"हिस्सा {n} काटते समय FFmpeg रुक गया। सटीक कट मोड में फिर कोशिश करके देखें।",
  partsReady:"{parts} तैयार", resSub:"{name} · {files} · कुल {size}",
  download:"डाउनलोड", zipMaking:"ZIP बन रहा है…",
  zipFailed:"ZIP नहीं बना — अलग-अलग डाउनलोड करें",
  dlClipKind:"वीडियो क्लिप", dlZipKind:"सभी हिस्से · ZIP",
  dlWaitClip:"आपकी क्लिप तैयार हो रही है", dlWaitZip:"आपकी ZIP तैयार हो रही है",
  dlReadyTitle:"डाउनलोड के लिए तैयार!",
  dlSubWait:"कुछ सेकंड इंतज़ार करें — बटन अपने आप चालू हो जाएगा। तब तक क्लिप चलाकर देख सकते हैं।",
  dlSubReady:"सब तैयार है। नीचे का बटन दबाते ही फ़ाइल आपके डिवाइस पर उतरेगी।",
  dlCountdown:"और {n} सेकंड", dlReadyStatus:"तैयार हो गया",
  dlStart:"अभी डाउनलोड करें", dlWaitBtn:"इंतज़ार करें… {n}",
  dlNoteWait:"इस बीच पेज बंद न करें।",
  dlNoteReady:"फ़ाइल इसी ब्राउज़र में बनी है — किसी सर्वर से नहीं आ रही।",
  dlStarted:"डाउनलोड शुरू हो गया। न उतरे तो बटन फिर दबाएँ।",
  dlZipMeta:"{files} · कुल {size}",
  trimHint:"छँटाई के बाद {dur} बचेगा ({range})।",
  trimHintNone:"पूरा वीडियो बँटेगा — {dur}।",
  pointsEmpty:"अभी कोई कट पॉइंट नहीं है — पूरा हिस्सा एक ही फ़ाइल बनेगा।",
  pointOut:"छाँटे हुए हिस्से के बाहर है, इसलिए काम नहीं आएगा",
  removePoint:"कट पॉइंट हटाएँ",
  pointBad:"समय छाँटे हुए हिस्से के अंदर होना चाहिए ({range})।",
  pointDup:"यह कट पॉइंट पहले से है।",
  customSum:"<b>{parts}</b> · आपके कट पॉइंट पर",
  sumTrim:" · छाँटा {range}", sumOverlap:" · {n} सेकंड ओवरलैप",
  sumSpeed:" · {x}× गति",
  customNoneNote:"कट पॉइंट जोड़ें, ठीक वहीं से बँटेगा।",
  encodeRunNote:"वीडियो फिर एनकोड होगा — समय लग सकता है, पेज खुला रखें।",
  cutOffEncode:"क्रॉप, गति, रिज़ॉल्यूशन या फ़ॉर्मैट बदला होने से वीडियो फिर एनकोड होगा — तेज़ कॉपी यह नहीं कर सकती, और कट ठीक उसी जगह पड़ेगा।",
  cutOffMp3:"सिर्फ़ MP3 निकल रहा है, इसलिए कट का तरीका नहीं चाहिए।",
  audioOffMp3:"आपने सिर्फ़ MP3 चुना है — वीडियो की आवाज़ का विकल्प नहीं चाहिए।",
  kindMp3:"MP3 ऑडियो", kindThumb:"थंबनेल",
  mp3Error:"MP3 नहीं निकल सका। वीडियो में शायद कोई ऑडियो ही नहीं है।",
  thumbError:"हिस्सा {n} का थंबनेल नहीं निकल सका।",
  encodeError:"हिस्सा {n} बनाते समय FFmpeg रुक गया। कम रिज़ॉल्यूशन में या छोटी फ़ाइल से फिर कोशिश करें।",
  dlMp3Kind:"MP3 ऑडियो", dlThumbKind:"थंबनेल तस्वीर",
  dlWaitFile:"आपकी फ़ाइल तैयार हो रही है",
  dlSubWaitFile:"कुछ सेकंड इंतज़ार करें — बटन अपने आप चालू हो जाएगा।"
}};
function t(k){ return (STR[LANG] && STR[LANG][k]) || STR.bn[k] || k; }
function tf(k, vals){
  return t(k).replace(/\{(\w+)\}/g, function(m, name){
    return vals && vals[name]!=null ? vals[name] : m;
  });
}
function countText(n, kind){
  return tf(kind + (n===1 ? "One" : "Many"), {n:num(n)});
}

/* Static page copy, keyed by the Bengali source text. */
var TEXT={
en:{
"১":"1","২":"2","৩":"3","৪":"4",
"হোম":"Home","স্প্লিট":"Split","ফলাফল":"Results","গাইড":"Guide","সব টুল":"All tools",
"ভাষা":"Language","পেজ":"Pages","টুল":"Tool","সাইট":"Site","আইনি":"Legal",
"ভিডিও কাটুন":"Cut videos","ঠিক সময় ধরে":"to exact lengths",
"একটা লম্বা ভিডিওকে ১০ সেকেন্ড, ৩০ সেকেন্ড — যেকোনো ডিউরেশনের সমান অংশে ভাগ করুন। শব্দসহ, শব্দ ছাড়া, কিংবা দুটো সংস্করণই একসঙ্গে পাবেন, তারপর একটা একটা করে বা পুরোটা ZIP-এ নামিয়ে নিন।":"Split a long video into equal parts of 10 seconds, 30 seconds — any duration you choose. Get each part with sound, without sound, or both versions together, then download them one by one or all at once as a ZIP.",
"ভিডিও ফাইল এখানে টেনে আনুন":"Drop your video file here",
"অথবা ফোন / কম্পিউটার থেকে বেছে নিন":"or choose one from your phone or computer",
"ফাইল বেছে নিন":"Choose a file","ভিডিও ফাইল":"Video file",
"ডিউরেশন":"Duration","রেজোলিউশন":"Resolution","ফাইলের মাপ":"File size",
"১০ সেকেন্ডে ভাগ করলে":"In 10-second parts",
"স্প্লিট সেটিংসে যান":"Go to split settings","অন্য ফাইল":"Change file",
"সাধারণ কাজ":"Common jobs","এক ক্লিকে সেটিংস তৈরি":"Settings ready in one click",
"১০ সেকেন্ড করে, দুটো সংস্করণ":"10 seconds each, both versions",
"প্রতিটি অংশের শব্দসহ ও শব্দ ছাড়া — Reels, Shorts বা স্ট্যাটাসের জন্য।":"Each part with and without sound — for Reels, Shorts or status videos.",
"৩০ সেকেন্ডের অংশ":"30-second parts",
"শব্দসহ, দ্রুত কপি মোডে — কোয়ালিটি একদম আসলের মতোই থাকে।":"With sound, in fast copy mode — the quality stays exactly like the original.",
"সমান ৪ ভাগ":"4 equal parts",
"ডিউরেশন যাই হোক, ভিডিওটা ঠিক চারটে সমান অংশে ভাগ হয়ে যাবে।":"Whatever the duration, the video is divided into exactly four equal parts.",
"আগে একটা ভিডিও বেছে নিন":"Choose a video first",
"হোম পেজ থেকে ভিডিও ফাইলটা দিলেই এখানে ডিউরেশন, শব্দ আর কাটার ধরন ঠিক করতে পারবেন।":"Add a video file on the Home page, and you can set the duration, sound and cut type here.",
"হোমে যান":"Go to Home","অন্য ফাইল নিন":"Choose another file",
"কীভাবে ভাগ করবেন?":"How should it be split?",
"ডিউরেশন অনুযায়ী":"By duration","অংশের সংখ্যা অনুযায়ী":"By number of parts",
"প্রতিটি অংশের দৈর্ঘ্য":"Length of each part",
"৫ সেকেন্ড":"5 seconds","১০ সেকেন্ড":"10 seconds","১৫ সেকেন্ড":"15 seconds",
"৩০ সেকেন্ড":"30 seconds","১ মিনিট":"1 minute","৩ মিনিট":"3 minutes",
"নিজের মতো:":"Custom:","সেকেন্ড করে":"seconds each",
"প্রতিটি অংশ কত সেকেন্ড":"Seconds per part",
"কয়টি অংশে ভাগ হবে?":"How many parts?",
"এক কম":"One fewer","এক বেশি":"One more","অংশের সংখ্যা":"Number of parts",
"শব্দ":"Sound","শব্দসহ":"With sound",
"আসল অডিও যেমন আছে তেমনই":"The original audio, unchanged",
"শব্দ ছাড়া":"Without sound","শুধু ছবি, কোনো অডিও নেই":"Picture only, no audio",
"দুটোই":"Both","প্রতিটি অংশের দুটো সংস্করণ":"Two versions of every part",
"কাটার ধরন":"Cut type","দ্রুত কপি":"Fast copy",
"কোয়ালিটি একদম একই, কয়েক সেকেন্ডেই শেষ। কাট কাছের কি-ফ্রেমে পড়ায় সামান্য এদিক-ওদিক হতে পারে।":"Exactly the same quality, done in a few seconds. Cuts land on the nearest keyframe, so they can be slightly off.",
"নির্ভুল কাট":"Exact cut",
"ঠিক নির্দিষ্ট সেকেন্ডেই কাটে, MP4 হয়ে বেরোয়। আবার এনকোড হয় বলে সময় অনেক বেশি লাগে।":"Cuts at exactly the second you choose and outputs MP4. Re-encoding makes it take much longer.",
"ফাইলের নাম":"File name","তৈরি হবে:":"Will create:",
"কাটার পরিকল্পনা":"Cut plan","বাতিল করুন":"Cancel",
"স্প্লিট করা গেল না":"Could not split the video","কারিগরি বিবরণ":"Technical details",
"এখনো কোনো অংশ তৈরি হয়নি":"No parts created yet",
"ভিডিও বেছে স্প্লিট চালালেই কাটা অংশগুলো এখানে আসবে — দেখে নিয়ে একটা একটা করে বা সব একসঙ্গে ZIP-এ নামাতে পারবেন।":"Choose a video and run the split, and the cut parts will appear here — preview them, then download them one by one or all together as a ZIP.",
"শুরু করুন":"Get started","আরেকটা ভিডিও":"Another video",
"কীভাবে ব্যবহার করবেন":"How to use it",
"তিনটে সহজ ধাপ: হোমে ভিডিও দিন, স্প্লিট পেজে ডিউরেশন ঠিক করুন, ফলাফল পেজ থেকে অংশগুলো নামিয়ে নিন।":"Three easy steps: add a video on Home, set the duration on the Split page, and download the parts from Results.",
"ধাপগুলো":"The steps","ভিডিও বেছে নিন":"Choose a video",
"হোম পেজে ফাইলটা টেনে আনুন বা \"ফাইল বেছে নিন\" চাপুন। ডিউরেশন, রেজোলিউশন আর মাপ সঙ্গে সঙ্গে দেখা যাবে।":"Drag the file onto the Home page or press \"Choose a file\". The duration, resolution and size appear right away.",
"ডিউরেশন ঠিক করুন":"Set the duration",
"৫, ১০, ১৫, ৩০ সেকেন্ডের তৈরি অপশন আছে, চাইলে নিজের সংখ্যাও বসাতে পারেন। ডিউরেশনের বদলে \"অংশের সংখ্যা\" দিলে ভিডিওটা সমান ভাগে ভাগ হবে। নিচের টাইমলাইনে কাটগুলো কোথায় পড়বে তা আগেই দেখা যায়।":"There are ready-made 5, 10, 15 and 30 second options, or enter your own number. Choose \"number of parts\" instead of a duration and the video is divided equally. The timeline below shows where the cuts will fall before you start.",
"শব্দ আর কাটার ধরন":"Sound and cut type",
"শব্দসহ, শব্দ ছাড়া, বা প্রতিটি অংশের দুটো সংস্করণই নিতে পারেন। তারপর \"স্প্লিট শুরু করুন\" চাপুন — কোন অংশ কাটা হচ্ছে তা প্রোগ্রেস বারে দেখা যাবে।":"Take each part with sound, without sound, or in both versions. Then press \"Start splitting\" — the progress bar shows which part is being cut.",
"নামিয়ে নিন":"Download",
"ফলাফল পেজে প্রতিটি অংশ চালিয়ে দেখা যায়। আলাদা আলাদা ডাউনলোড করুন, অথবা \"সব একসঙ্গে ZIP\" চেপে পুরো সেটটা এক ফাইলে নিন।":"Every part can be played on the Results page. Download them individually, or press \"Download all as ZIP\" to get the whole set in one file.",
"দ্রুত কপি বনাম নির্ভুল কাট":"Fast copy vs exact cut",
"ভিডিও আবার এনকোড হয় না, তাই কোয়ালিটি হুবহু আসলের মতো":"The video is not re-encoded, so quality is identical to the original",
"সাধারণত কয়েক সেকেন্ডেই সব অংশ তৈরি":"Usually all parts are ready in a few seconds",
"কাট সবচেয়ে কাছের কি-ফ্রেমে পড়ে — কোনো অংশ নির্দিষ্ট সময়ের চেয়ে এক-দুই সেকেন্ড লম্বা বা ছোট হতে পারে":"Cuts land on the nearest keyframe — a part can be a second or two longer or shorter than requested",
"ফরম্যাট আসল ফাইলেরটাই থাকে":"The format stays the same as the original file",
"ঠিক যে সেকেন্ড বলবেন, সেখানেই কাটে":"Cuts at exactly the second you ask for",
"প্রতিটি অংশ আবার এনকোড হয়, তাই লম্বা বা হাই-রেজোলিউশন ভিডিওতে অনেক সময় লাগতে পারে":"Every part is re-encoded, so long or high-resolution videos can take a long time",
"আউটপুট সবসময় MP4 (H.264), প্রায় সব জায়গায় চলে":"Output is always MP4 (H.264), which plays almost everywhere",
"সময় একদম নিখুঁত দরকার হলে এটাই বেছে নিন":"Choose this when the timing has to be exact",
"সাধারণ প্রশ্ন":"Common questions",
"শেষ অংশটা ছোট কেন?":"Why is the last part shorter?",
"ডিউরেশন দিয়ে ভাগ করলে শেষে যা বাকি থাকে সেটাই শেষ অংশ। যেমন ৬৭ সেকেন্ডের ভিডিও ১০ সেকেন্ড করে কাটলে ৬টা পূর্ণ অংশ আর শেষে ৭ সেকেন্ডের একটা অংশ হবে। সব অংশ হুবহু সমান চাইলে \"অংশের সংখ্যা অনুযায়ী\" মোডটা ব্যবহার করুন।":"When splitting by duration, whatever is left at the end becomes the last part. For example, cutting a 67-second video every 10 seconds gives 6 full parts and a final 7-second part. If you want every part exactly equal, use the \"By number of parts\" mode.",
"কোন কোন ফরম্যাট চলবে?":"Which formats work?",
"MP4, MOV, WebM, MKV, AVI, M4V সহ বেশিরভাগ সাধারণ ভিডিও ফরম্যাট। ব্রাউজার কোনো ফাইলের প্রিভিউ দেখাতে না পারলেও ডিউরেশন পড়া গেলে স্প্লিট সাধারণত হয়ে যায়; ডিউরেশনই পড়া না গেলে আগে ফাইলটা MP4 করে নিন।":"Most common video formats, including MP4, MOV, WebM, MKV, AVI and M4V. Even if the browser cannot preview a file, splitting usually works as long as the duration can be read; if the duration cannot be read either, convert the file to MP4 first.",
"প্রথমবার শুরু হতে সময় লাগছে কেন?":"Why does the first run take a while to start?",
"প্রথম স্প্লিটের সময় ভিডিও ইঞ্জিনটা (FFmpeg, প্রায় ৩১ MB) একবার ডাউনলোড হয় — কতটা নামল তা প্রোগ্রেস বারেই দেখা যাবে। তারপর ব্রাউজারের ক্যাশে থেকে যায়, পরের বারগুলোতে সঙ্গে সঙ্গে শুরু হবে।":"On the first split, the video engine (FFmpeg, about 31 MB) downloads once — the progress bar shows how much has arrived. After that it stays in the browser cache, so later runs start right away.",
"বড় ফাইলে কী হবে?":"What about large files?",
"পুরো কাজটা আপনার ফোন বা কম্পিউটারের মেমরিতে হয়, তাই খুব বড় ফাইলে (কয়েকশো MB-র বেশি) ধীর হতে পারে বা মেমরি ফুরিয়ে যেতে পারে — বিশেষ করে নির্ভুল কাটে। বড় ফাইলে দ্রুত কপি মোড ব্যবহার করুন, আর সম্ভব হলে কম্পিউটারে করুন।":"All the work happens in your phone's or computer's memory, so very large files (more than a few hundred MB) can be slow or run out of memory — especially with exact cuts. Use fast copy mode for large files, and a computer if you can.",
"শব্দ ছাড়া সংস্করণ কখন লাগে?":"When do you need the version without sound?",
"নিজের গান বা ভয়েসওভার বসাতে চাইলে, কিংবা আসল অডিওর কপিরাইট এড়াতে। \"দুটোই\" বেছে নিলে প্রতিটি অংশের শব্দসহ ও শব্দ ছাড়া — দুটো ফাইলই পাবেন, নামের শেষে":"When you want to add your own music or voiceover, or avoid the original audio's copyright. Choose \"Both\" and you get two files for every part — with and without sound — recognisable by the",
"দেখে চেনা যাবে।":"at the end of the file name.",
"অংশগুলোর নাম কীভাবে হয়?":"How are the parts named?",
"স্প্লিট পেজে দেওয়া নামের সঙ্গে নম্বর যোগ হয়:":"A number is added to the name you give on the Split page:",
"… তাই ফোল্ডারে সাজালে ক্রমটা ঠিক থাকে।":"… so they stay in order when sorted in a folder.",
"ইঞ্জিন: FFmpeg (WebAssembly)":"Engine: FFmpeg (WebAssembly)"
},
hi:{
"১":"1","২":"2","৩":"3","৪":"4",
"হোম":"होम","স্প্লিট":"स्प्लिट","ফলাফল":"परिणाम","গাইড":"गाइड","সব টুল":"सभी टूल",
"ভাষা":"भाषा","পেজ":"पेज","টুল":"टूल","সাইট":"साइट","আইনি":"कानूनी",
"ভিডিও কাটুন":"वीडियो को काटें","ঠিক সময় ধরে":"ठीक समय पर",
"একটা লম্বা ভিডিওকে ১০ সেকেন্ড, ৩০ সেকেন্ড — যেকোনো ডিউরেশনের সমান অংশে ভাগ করুন। শব্দসহ, শব্দ ছাড়া, কিংবা দুটো সংস্করণই একসঙ্গে পাবেন, তারপর একটা একটা করে বা পুরোটা ZIP-এ নামিয়ে নিন।":"किसी लंबे वीडियो को 10 सेकंड, 30 सेकंड — अपनी पसंद की किसी भी अवधि के बराबर हिस्सों में बाँटें। हर हिस्सा आवाज़ के साथ, आवाज़ के बिना, या दोनों वर्शन एक साथ पाएँ, फिर एक-एक करके या पूरा सेट ZIP में डाउनलोड करें।",
"ভিডিও ফাইল এখানে টেনে আনুন":"वीडियो फ़ाइल यहाँ खींचकर लाएँ",
"অথবা ফোন / কম্পিউটার থেকে বেছে নিন":"या फ़ोन / कंप्यूटर से चुनें",
"ফাইল বেছে নিন":"फ़ाइल चुनें","ভিডিও ফাইল":"वीडियो फ़ाइल",
"ডিউরেশন":"अवधि","রেজোলিউশন":"रिज़ॉल्यूशन","ফাইলের মাপ":"फ़ाइल का आकार",
"১০ সেকেন্ডে ভাগ করলে":"10 सेकंड में बाँटने पर",
"স্প্লিট সেটিংসে যান":"स्प्लिट सेटिंग पर जाएँ","অন্য ফাইল":"दूसरी फ़ाइल",
"সাধারণ কাজ":"आम काम","এক ক্লিকে সেটিংস তৈরি":"एक क्लिक में सेटिंग तैयार",
"১০ সেকেন্ড করে, দুটো সংস্করণ":"10-10 सेकंड, दोनों वर्शन",
"প্রতিটি অংশের শব্দসহ ও শব্দ ছাড়া — Reels, Shorts বা স্ট্যাটাসের জন্য।":"हर हिस्से का आवाज़ वाला और बिना आवाज़ वाला वर्शন — Reels, Shorts या स्टेटस के लिए।",
"৩০ সেকেন্ডের অংশ":"30 सेकंड के हिस्से",
"শব্দসহ, দ্রুত কপি মোডে — কোয়ালিটি একদম আসলের মতোই থাকে।":"आवाज़ के साथ, तेज़ कॉपी मोड में — क्वालिटी बिल्कुल ओरिजिनल जैसी रहती है।",
"সমান ৪ ভাগ":"4 बराबर हिस्से",
"ডিউরেশন যাই হোক, ভিডিওটা ঠিক চারটে সমান অংশে ভাগ হয়ে যাবে।":"अवधि जो भी हो, वीडियो ठीक चार बराबर हिस्सों में बँट जाएगा।",
"আগে একটা ভিডিও বেছে নিন":"पहले एक वीडियो चुनें",
"হোম পেজ থেকে ভিডিও ফাইলটা দিলেই এখানে ডিউরেশন, শব্দ আর কাটার ধরন ঠিক করতে পারবেন।":"होम पेज से वीडियो फ़ाइल देने पर यहाँ अवधि, आवाज़ और कट का प्रकार तय कर सकेंगे।",
"হোমে যান":"होम पर जाएँ","অন্য ফাইল নিন":"दूसरी फ़ाइल चुनें",
"কীভাবে ভাগ করবেন?":"कैसे बाँटेंगे?",
"ডিউরেশন অনুযায়ী":"अवधि के अनुसार","অংশের সংখ্যা অনুযায়ী":"हिस्सों की संख्या के अनुसार",
"প্রতিটি অংশের দৈর্ঘ্য":"हर हिस्से की लंबाई",
"৫ সেকেন্ড":"5 सेकंड","১০ সেকেন্ড":"10 सेकंड","১৫ সেকেন্ড":"15 सेकंड",
"৩০ সেকেন্ড":"30 सेकंड","১ মিনিট":"1 मिनट","৩ মিনিট":"3 मिनट",
"নিজের মতো:":"अपनी पसंद:","সেকেন্ড করে":"सेकंड के हिस्से",
"প্রতিটি অংশ কত সেকেন্ড":"हर हिस्सा कितने सेकंड का",
"কয়টি অংশে ভাগ হবে?":"कितने हिस्सों में बँटेगा?",
"এক কম":"एक कम","এক বেশি":"एक ज़्यादा","অংশের সংখ্যা":"हिस्सों की संख्या",
"শব্দ":"आवाज़","শব্দসহ":"आवाज़ के साथ",
"আসল অডিও যেমন আছে তেমনই":"ओरिजिनल ऑडियो जैसा है वैसा ही",
"শব্দ ছাড়া":"आवाज़ के बिना","শুধু ছবি, কোনো অডিও নেই":"सिर्फ़ वीडियो, कोई ऑडियो नहीं",
"দুটোই":"दोनों","প্রতিটি অংশের দুটো সংস্করণ":"हर हिस्से के दो वर्शन",
"কাটার ধরন":"कट का प्रकार","দ্রুত কপি":"तेज़ कॉपी",
"কোয়ালিটি একদম একই, কয়েক সেকেন্ডেই শেষ। কাট কাছের কি-ফ্রেমে পড়ায় সামান্য এদিক-ওদিক হতে পারে।":"क्वालिटी बिल्कुल एक जैसी, कुछ ही सेकंड में पूरा। कट सबसे पास के की-फ़्रेम पर पड़ता है, इसलिए थोड़ा इधर-उधर हो सकता है।",
"নির্ভুল কাট":"सटीक कट",
"ঠিক নির্দিষ্ট সেকেন্ডেই কাটে, MP4 হয়ে বেরোয়। আবার এনকোড হয় বলে সময় অনেক বেশি লাগে।":"ठीक बताए गए सेकंड पर काटता है, MP4 बनकर निकलता है। फिर से एनकोड होता है, इसलिए समय काफ़ी ज़्यादा लगता है।",
"ফাইলের নাম":"फ़ाइल का नाम","তৈরি হবে:":"बनेगा:",
"কাটার পরিকল্পনা":"कट की योजना","বাতিল করুন":"रद्द करें",
"স্প্লিট করা গেল না":"स्प्लिट नहीं हो सका","কারিগরি বিবরণ":"तकनीकी विवरण",
"এখনো কোনো অংশ তৈরি হয়নি":"अभी कोई हिस्सा नहीं बना",
"ভিডিও বেছে স্প্লিট চালালেই কাটা অংশগুলো এখানে আসবে — দেখে নিয়ে একটা একটা করে বা সব একসঙ্গে ZIP-এ নামাতে পারবেন।":"वीडियो चुनकर स्प्लिट चलाने पर कटे हुए हिस्से यहाँ आएँगे — देखकर एक-एक करके या सब एक साथ ZIP में डाउनलोड कर सकेंगे।",
"শুরু করুন":"शुरू करें","আরেকটা ভিডিও":"एक और वीडियो",
"কীভাবে ব্যবহার করবেন":"कैसे इस्तेमाल करें",
"তিনটে সহজ ধাপ: হোমে ভিডিও দিন, স্প্লিট পেজে ডিউরেশন ঠিক করুন, ফলাফল পেজ থেকে অংশগুলো নামিয়ে নিন।":"तीन आसान कदम: होम पर वीडियो दें, स्प्लिट पेज पर अवधि तय करें, परिणाम पेज से हिस्से डाउनलोड करें।",
"ধাপগুলো":"कदम","ভিডিও বেছে নিন":"वीडियो चुनें",
"হোম পেজে ফাইলটা টেনে আনুন বা \"ফাইল বেছে নিন\" চাপুন। ডিউরেশন, রেজোলিউশন আর মাপ সঙ্গে সঙ্গে দেখা যাবে।":"होम पेज पर फ़ाइल खींचकर लाएँ या \"फ़ाइल चुनें\" दबाएँ। अवधि, रिज़ॉल्यूशन और आकार तुरंत दिख जाएगा।",
"ডিউরেশন ঠিক করুন":"अवधि तय करें",
"৫, ১০, ১৫, ৩০ সেকেন্ডের তৈরি অপশন আছে, চাইলে নিজের সংখ্যাও বসাতে পারেন। ডিউরেশনের বদলে \"অংশের সংখ্যা\" দিলে ভিডিওটা সমান ভাগে ভাগ হবে। নিচের টাইমলাইনে কাটগুলো কোথায় পড়বে তা আগেই দেখা যায়।":"5, 10, 15, 30 सेकंड के तैयार विकल्प हैं, चाहें तो अपनी संख्या भी डाल सकते हैं। अवधि की जगह \"हिस्सों की संख्या\" देने पर वीडियो बराबर हिस्सों में बँटेगा। नीचे की टाइमलाइन में पहले से दिखता है कि कट कहाँ पड़ेंगे।",
"শব্দ আর কাটার ধরন":"आवाज़ और कट का प्रकार",
"শব্দসহ, শব্দ ছাড়া, বা প্রতিটি অংশের দুটো সংস্করণই নিতে পারেন। তারপর \"স্প্লিট শুরু করুন\" চাপুন — কোন অংশ কাটা হচ্ছে তা প্রোগ্রেস বারে দেখা যাবে।":"आवाज़ के साथ, आवाज़ के बिना, या हर हिस्से के दोनों वर्शन ले सकते हैं। फिर \"स्प्लिट शुरू करें\" दबाएँ — कौन-सा हिस्सा कट रहा है, यह प्रोग्रेस बार में दिखेगा।",
"নামিয়ে নিন":"डाउनलोड करें",
"ফলাফল পেজে প্রতিটি অংশ চালিয়ে দেখা যায়। আলাদা আলাদা ডাউনলোড করুন, অথবা \"সব একসঙ্গে ZIP\" চেপে পুরো সেটটা এক ফাইলে নিন।":"परिणाम पेज पर हर हिस्सा चलाकर देखा जा सकता है। अलग-अलग डाउनलोड करें, या \"सब एक साथ ZIP\" दबाकर पूरा सेट एक फ़ाइल में लें।",
"দ্রুত কপি বনাম নির্ভুল কাট":"तेज़ कॉपी बनाम सटीक कट",
"ভিডিও আবার এনকোড হয় না, তাই কোয়ালিটি হুবহু আসলের মতো":"वीडियो फिर से एनकोड नहीं होता, इसलिए क्वालिटी हूबहू ओरिजिनल जैसी",
"সাধারণত কয়েক সেকেন্ডেই সব অংশ তৈরি":"आमतौर पर कुछ ही सेकंड में सभी हिस्से तैयार",
"কাট সবচেয়ে কাছের কি-ফ্রেমে পড়ে — কোনো অংশ নির্দিষ্ট সময়ের চেয়ে এক-দুই সেকেন্ড লম্বা বা ছোট হতে পারে":"कट सबसे पास के की-फ़्रेम पर पड़ता है — कोई हिस्सा बताए गए समय से एक-दो सेकंड लंबा या छोटा हो सकता है",
"ফরম্যাট আসল ফাইলেরটাই থাকে":"फ़ॉर्मैट ओरिजिनल फ़ाइल का ही रहता है",
"ঠিক যে সেকেন্ড বলবেন, সেখানেই কাটে":"ठीक जिस सेकंड पर कहेंगे, वहीं काटता है",
"প্রতিটি অংশ আবার এনকোড হয়, তাই লম্বা বা হাই-রেজোলিউশন ভিডিওতে অনেক সময় লাগতে পারে":"हर हिस्सा फिर से एनकोड होता है, इसलिए लंबे या हाई-रिज़ॉल्यूशन वीडियो में काफ़ी समय लग सकता है",
"আউটপুট সবসময় MP4 (H.264), প্রায় সব জায়গায় চলে":"आउटपुट हमेशा MP4 (H.264) होता है, लगभग हर जगह चलता है",
"সময় একদম নিখুঁত দরকার হলে এটাই বেছে নিন":"समय बिल्कुल सटीक चाहिए तो यही चुनें",
"সাধারণ প্রশ্ন":"आम सवाल",
"শেষ অংশটা ছোট কেন?":"आख़िरी हिस्सा छोटा क्यों है?",
"ডিউরেশন দিয়ে ভাগ করলে শেষে যা বাকি থাকে সেটাই শেষ অংশ। যেমন ৬৭ সেকেন্ডের ভিডিও ১০ সেকেন্ড করে কাটলে ৬টা পূর্ণ অংশ আর শেষে ৭ সেকেন্ডের একটা অংশ হবে। সব অংশ হুবহু সমান চাইলে \"অংশের সংখ্যা অনুযায়ী\" মোডটা ব্যবহার করুন।":"अवधि से बाँटने पर अंत में जो बचता है वही आख़िरी हिस्सा होता है। जैसे 67 सेकंड के वीडियो को 10-10 सेकंड में काटने पर 6 पूरे हिस्से और अंत में 7 सेकंड का एक हिस्सा बनेगा। सभी हिस्से हूबहू बराबर चाहिए तो \"हिस्सों की संख्या के अनुसार\" मोड इस्तेमाल करें।",
"কোন কোন ফরম্যাট চলবে?":"कौन-कौन से फ़ॉर्मैट चलेंगे?",
"MP4, MOV, WebM, MKV, AVI, M4V সহ বেশিরভাগ সাধারণ ভিডিও ফরম্যাট। ব্রাউজার কোনো ফাইলের প্রিভিউ দেখাতে না পারলেও ডিউরেশন পড়া গেলে স্প্লিট সাধারণত হয়ে যায়; ডিউরেশনই পড়া না গেলে আগে ফাইলটা MP4 করে নিন।":"MP4, MOV, WebM, MKV, AVI, M4V समेत ज़्यादातर आम वीडियो फ़ॉर्मैट। ब्राउज़र किसी फ़ाइल का प्रीव्यू न दिखा पाए, फिर भी अवधि पढ़ी जा सके तो स्प्लिट आमतौर पर हो जाता है; अवधि ही न पढ़ी जा सके तो पहले फ़ाइल को MP4 बना लें।",
"প্রথমবার শুরু হতে সময় লাগছে কেন?":"पहली बार शुरू होने में समय क्यों लगता है?",
"প্রথম স্প্লিটের সময় ভিডিও ইঞ্জিনটা (FFmpeg, প্রায় ৩১ MB) একবার ডাউনলোড হয় — কতটা নামল তা প্রোগ্রেস বারেই দেখা যাবে। তারপর ব্রাউজারের ক্যাশে থেকে যায়, পরের বারগুলোতে সঙ্গে সঙ্গে শুরু হবে।":"पहले स्प्लिट के समय वीडियो इंजन (FFmpeg, लगभग 31 MB) एक बार डाउनलोड होता है — कितना उतरा, यह प्रोग्रेस बार में दिखेगा। उसके बाद ब्राउज़र के कैश में रहता है, अगली बार तुरंत शुरू होगा।",
"বড় ফাইলে কী হবে?":"बड़ी फ़ाइल पर क्या होगा?",
"পুরো কাজটা আপনার ফোন বা কম্পিউটারের মেমরিতে হয়, তাই খুব বড় ফাইলে (কয়েকশো MB-র বেশি) ধীর হতে পারে বা মেমরি ফুরিয়ে যেতে পারে — বিশেষ করে নির্ভুল কাটে। বড় ফাইলে দ্রুত কপি মোড ব্যবহার করুন, আর সম্ভব হলে কম্পিউটারে করুন।":"पूरा काम आपके फ़ोन या कंप्यूटर की मेमोरी में होता है, इसलिए बहुत बड़ी फ़ाइल (कुछ सौ MB से ज़्यादा) पर धीमा हो सकता है या मेमोरी ख़त्म हो सकती है — ख़ासकर सटीक कट में। बड़ी फ़ाइल पर तेज़ कॉपी मोड इस्तेमाल करें, और हो सके तो कंप्यूटर पर करें।",
"শব্দ ছাড়া সংস্করণ কখন লাগে?":"बिना आवाज़ वाला वर्शन कब चाहिए?",
"নিজের গান বা ভয়েসওভার বসাতে চাইলে, কিংবা আসল অডিওর কপিরাইট এড়াতে। \"দুটোই\" বেছে নিলে প্রতিটি অংশের শব্দসহ ও শব্দ ছাড়া — দুটো ফাইলই পাবেন, নামের শেষে":"अपना गाना या वॉइसओवर लगाना हो, या ओरिजिनल ऑडियो के कॉपीराइट से बचना हो। \"दोनों\" चुनने पर हर हिस्से की आवाज़ वाली और बिना आवाज़ वाली — दोनों फ़ाइलें मिलेंगी, नाम के अंत में",
"দেখে চেনা যাবে।":"देखकर पहचान सकेंगे।",
"অংশগুলোর নাম কীভাবে হয়?":"हिस्सों के नाम कैसे बनते हैं?",
"স্প্লিট পেজে দেওয়া নামের সঙ্গে নম্বর যোগ হয়:":"स्प्लिट पेज पर दिए गए नाम के साथ नंबर जुड़ता है:",
"… তাই ফোল্ডারে সাজালে ক্রমটা ঠিক থাকে।":"… इसलिए फ़ोल्डर में सॉर्ट करने पर क्रम ठीक रहता है।",
"ইঞ্জিন: FFmpeg (WebAssembly)":"इंजन: FFmpeg (WebAssembly)"
}};

/* Landing and document pages, keyed by data-i18n. */
var KEYED={
en:{
appName:"ClipForge",
heroPill:"Completely free · runs in your browser",
heroCta:"Choose a video to start", heroHow:"How it works",
trustLocal:"Never uploaded to a server", trustNoAccount:"No account needed",
trustZip:"All parts in one ZIP",
demoChip1:"10 seconds each", demoChip2:"7 parts ready",
formatLabel:"Supported formats",
howTitle:"Done in three steps",
howSub:"No software to install, no waiting for an upload. Add a video, set the time, download the parts.",
how1T:"Add a video",
how1P:"Choose a file from your phone or computer, or drag it onto the page. The duration and resolution appear right away.",
how2T:"Set the time",
how2P:"Ready-made 5, 10, 15 and 30 second options, your own duration, or a number of equal parts — and see the cut plan on the timeline first.",
how3T:"Download",
how3P:"Play every part to check it, then download them separately or as one ZIP file.",
featTitle:"A small tool with everything you need",
featSub:"Whether it is 10-second clips for Reels or splitting a long class video — built around everyday jobs.",
feat1T:"Your video stays on your device",
feat1P:"All the cutting happens inside the browser with FFmpeg. The file never goes to a server, so even personal videos are safe to work with.",
feat2T:"Fast copy or exact cut",
feat2P:"Fast copy keeps the quality identical to the original and finishes in seconds. When the timing must be perfect, the exact cut lands on the very second you choose.",
feat3T:"With sound, without, or both",
feat3P:"Take the silent version for your own music or voiceover, or both versions at once.",
feat4T:"A ZIP that stays in order",
feat4P:"Part names carry numbers, so sorting them in a folder never scrambles the order. Download everything in one ZIP.",
feat5T:"In three languages",
feat5P:"বাংলা, English and हिन्दी — change the language in the top menu and the whole app follows.",
whyTitle:"When do you need a video splitter?",
whyP1:"Length limits are everywhere — 30 seconds for a status, a minute on short-clip platforms, a size limit when sending a big file. Cutting every part by hand takes time, and the arithmetic is easy to get wrong.",
whyP2:"ClipForge does that arithmetic for you. Give a duration once and the whole video is divided into equal parts, with whatever is left over as a final part. Before cutting, the timeline shows how many parts there will be and where each one starts and ends.",
use1T:"Reels and Shorts",
use1P:"Short clips from a long video, silent version included — ready for your own music.",
use2T:"Status videos",
use2P:"Post the whole video part by part instead of stopping at the 30-second limit.",
use3T:"Classes and lectures",
use3P:"Split a long teaching video into short episodes that are easy for students to download.",
use4T:"Sending large files",
use4P:"Send small parts instead of one huge file, keeping the order intact.",
ctaTitle:"Split your video now",
ctaP:"Free, no account, and your file never leaves your device.",
ctaBtn:"Choose a video",
pageAbout:"About us", pagePrivacy:"Privacy Policy", pageTerms:"Terms of Service",
pageContact:"Contact", pageDisclaimer:"Disclaimer", pageCookies:"Cookie Policy",
updated:"Last updated: 14 December 2026",
footDesc:"25 free online video tools — split, merge, compress, GIF, convert formats, 9:16 blur background and more. Everything runs in your browser; your file is never uploaded to a server.",
footTool:"All tools", footToolsSub:"Arranged in six sections by the job you need done — start straight from the one you want. All free, in your browser, with no upload.",
footSite:"Site", footLegal:"Legal", footRights:"© 2026 ClipForge",
aboutLead:"ClipForge is a free online tool that divides a long video into equal parts of a chosen duration — with no software to install and no account to open.",
about1T:"Why it was made",
about1P:"Videos for Reels, Shorts, status posts and classes need cutting to the same length again and again. Doing every part separately in a big editor takes time, and many online tools make you upload the file to a server. This tool is a simple answer to both problems.",
about2T:"How it works",
about2P:"The video engine (FFmpeg) runs inside your browser. When you choose a file it is read into your phone's or computer's memory, cut there, and the parts download straight to your device. Your video is never uploaded to any server of ours.",
about3T:"What it can do",
about3P:"Split by 5, 10, 15 or 30 seconds, 1 or 3 minutes, a duration of your own, a number of equal parts, or your own cut points. There is also start/end trimming, overlap, a 9:16 crop, speed change, MP4 conversion and lower resolutions, MP3 audio and thumbnail images. Take each part with sound, without sound, or both, and download everything together as a ZIP.",
about4T:"Languages and devices",
about4P:"The app works in বাংলা, English and हिन्दी, on phones and computers alike. You only need an internet connection the first time, to download the video engine.",
about5T:"A simple, honest tool",
about5P:"No hidden charges, no forced account, no watermark on your video. Ads may be shown on the page to keep the tool free; the Privacy Policy explains the details.",
privLead:"This policy explains what information goes where when you use ClipForge — and what never leaves your device at all.",
priv1T:"Your video files",
priv1P:"The video you choose is read and cut only in your browser's memory. It is not uploaded to our server or anyone else's, and we cannot see, keep or share it. Closing the page clears everything from memory.",
priv2T:"Accounts and personal information",
priv2P:"This tool needs no account, name, email or phone number. We do not collect your personal information ourselves, and the tool stores nothing in cookies or local storage to do its work.",
priv3T:"Third-party services",
priv3P:"Page fonts load from Google Fonts and the video engine (FFmpeg) from the jsDelivr or unpkg CDN. Those services and the website's hosting provider may receive technical details such as your IP address and browser type in ordinary server logs, handled under their own privacy policies.",
priv4T:"Advertising and cookies",
priv4P:"This site may show ads from Google AdSense. Third-party vendors, including Google, use cookies to serve ads based on your previous visits to this and other websites. Google's use of advertising cookies enables it and its partners to serve ads based on your visit to this site and other sites on the Internet.",
priv4P2:"To learn more, including how to opt out of personalised advertising, see:",
priv4Link:"Google's advertising cookies",
priv5T:"Your choices",
priv5P:"You can block or delete cookies in your browser settings. Video cutting still works with cookies blocked, because it happens entirely on your device.",
priv6T:"Children's privacy",
priv6P:"The tool is made for general use and does not knowingly collect personal information from children.",
priv7T:"Changes to this policy",
priv7P:"If the service changes, this page will be updated and the date above changed.",
termsLead:"By using ClipForge you accept the terms below. If you do not agree with them, please do not use the tool.",
term1T:"The service",
term1P:"ClipForge is a free browser-based tool that divides a video you choose into parts, on your own device. We do not host, store or publish videos.",
term2T:"Your content and copyright",
term2P:"It is your responsibility to make sure you have the right to use the file you are working with. Do not cut and distribute someone else's copyrighted video without permission. Your content remains yours; we claim no rights over it.",
term3T:"Acceptable use",
term3P:"The tool must not be used for unlawful purposes, to infringe anyone's rights, or to damage or abuse the service.",
term4T:"Availability",
term4P:"The tool is provided \"as is\". Results can vary with the browser, the device's capability and the kind of file; we do not guarantee that every file works on every device. The service may be changed or discontinued at any time.",
term5T:"Limitation of liability",
term5P:"We are not liable for damaged files, lost work or other indirect loss arising from use of the tool. Always keep the original copy of an important video.",
term6T:"Advertising",
term6P:"Third-party ads may be shown on the page to keep the service free. The content of an ad is the responsibility of the advertiser concerned.",
term7T:"Changes to these terms",
term7P:"These terms may be updated from time to time. Continuing to use the tool after a change means you accept the new terms.",
contactLead:"Questions, problems or suggestions — we would be glad to hear them. Below is what to include for each kind of message so we can help quickly.",
contactNote:"Email us with any question or problem:",
contact1T:"Technical problems",
contact1P:"If a video will not cut, tell us the file's format and size, which mode you tried (fast copy or exact cut), your browser and device, and the error message shown on the page. There is no need to send the video file — let it stay on your device.",
contact2T:"Suggestions and new features",
contact2P:"If a duration, format or feature would make your work easier, let us know and it can be considered for a future update.",
contact3T:"Privacy and copyright",
contact3P:"For questions about the Privacy Policy or a copyright complaint, write with the details. Remember that the tool hosts no videos — every file stays on the user's own device.",
contact4T:"Check the guide first",
contact4P:"Most common questions are already answered on the Guide page — fast copy vs exact cut, large files, the first-time download and more.",
contactGuideBtn:"See the Guide page",
discLead:"Please keep the following in mind before using ClipForge.",
disc1T:"General information",
disc1P:"The tool and writing on this site are for general use. We try to keep them accurate and up to date, but we do not guarantee that any information is completely accurate.",
disc2T:"No guarantee of results",
disc2P:"Cutting results depend on the file type, codec, browser and device memory. In fast copy mode cuts land on the nearest keyframe, so a part's length can be slightly off.",
disc3T:"Copyright responsibility",
disc3P:"The legal responsibility for content cut with this tool rests with the user. Using someone else's copyrighted work without permission is not encouraged.",
disc4T:"External links and services",
disc4P:"Third-party services such as fonts, CDNs and advertising are responsible for their own content and policies.",
disc5T:"Not professional advice",
disc5P:"Nothing on this site is legal, financial or professional advice.",
cookLead:"A cookie is a small text file a website can store in your browser. This page explains where cookies are and are not used on ClipForge.",
cook1T:"The tool itself sets no cookies",
cook1P:"We use no cookies or local storage for cutting video, choosing a language or keeping settings. Your language choice lasts only for the current session; reopening the page starts in Bengali again.",
cook2T:"Browser cache",
cook2P:"The video engine downloaded the first time may stay in the browser's ordinary cache so later visits start quickly. That is not a cookie, and it contains none of your videos or personal information.",
cook3T:"Advertising cookies",
cook3P:"If Google AdSense ads are enabled on the site, Google and its partners may use cookies to serve and measure ads, including personalised ads based on your previous visits to this and other sites.",
dlEmptyT:"Nothing is ready to download yet",
dlEmptyP:"Split a video first. Pick any part, or the whole ZIP, on the Results page and the download will be prepared here.",
dlEmptyBtn:"Get started", dlBack:"Back to all parts", dlStepChip:"Final step · Download",
adLabel:"ADVERTISEMENT", adPlaceholder:"AdSense ad space",
demoAd:"Demo ad", demoAdFree:"Completely free", demoAdBrandSub:"Video splitter",
demoAdTopCta:"Start free", demoAdTopProof:"No account needed",
demoAdSideCta:"Make clips", demoAdBottomCta:"Try it now",
demoAdBottomProof:"Made in your browser", dlPreview:"Preview", dlFileLabel:"Your file",
dlTipsSub:"Simple ways to keep your clips organised and ready to use.",
demoAdTopT:"Long video? Split it into 10-second parts",
demoAdTopP:"Free, right in your browser — no upload, no watermark",
demoAdSideT:"Clips ready for Reels and Shorts",
demoAdSideP:"With sound or without — get both versions together",
demoAdBottomT:"Every part in one ZIP",
demoAdBottomP:"Download the whole set in one click — every file numbered in order",
dlKeepOpen:"Keep this page open",
dlStep1:"Checking the clip", dlStep2:"Preparing the file", dlStep3:"Download ready",
dlTipsT:"Tips for working with your clips",
dlTip1T:"Numbered in order",
dlTip1P:"Every file name carries its part number, so posting them one after another to Reels, Shorts or status never scrambles the order.",
dlTip2T:"The silent version for your own music",
dlTip2P:"If you plan to add music or a voiceover later, choose \"Both\" while splitting — you will get the silent clips separately.",
dlTip3T:"Fast copy for large files",
dlTip3P:"In fast copy mode the quality stays exactly like the original and even a large video splits in seconds. Take the exact cut when the timing must be perfect.",
dlPrivacyT:"The file is made on your device",
dlPrivacyP:"Your video was never uploaded to a server — from cutting to downloading, everything happened inside this browser. Closing the page clears the finished parts, so download them first.",
cook4T:"Controlling cookies",
cook4P:"Cookies can be viewed, deleted or blocked in your browser settings, and personalised advertising can be turned off in Google's ad settings. Video cutting works even with cookies blocked.",
modeCustom:"Cut points",
customLab:"Your own cut points",
customHint:"Add every moment where you want a cut — for example 0:30, 1:15. Or play the video and press \"Cut at current time\".",
pointAdd:"Add", pointNow:"Cut at current time", timeLab:"Time",
trimLab:"Trim start and end", trimStartLab:"Start", trimEndLab:"End",
trimNow:"Use current time", trimReset:"Clear trim",
trimHelp:"Drop the unwanted beginning or end before splitting. Type a time as 0:30 or as 90 — both work.",
overlapLab:"Overlap", overlapNone:"None", overlap1:"1 second", overlap2:"2 seconds",
overlapHelp:"Each part repeats the end of the previous one, so the flow never breaks.",
advTitle:"More controls", advSub:"Crop · Speed · Format · MP3 · Thumbnails",
cropLab:"Frame / crop", cropNone:"Original frame", cropNoneSub:"Just as it is",
crop916:"9:16 vertical", crop916Sub:"Reels and Shorts size",
cropPosLab:"Which part stays?", cropLeft:"Left", cropCenter:"Centre", cropRight:"Right",
cropHelp:"This re-encodes the video, so it takes longer; the parts come out as MP4.",
speedLab:"Speed",
speedHelp:"0.5× slow motion, 2× fast. Anything other than 1× re-encodes the video and can take a while.",
formatLab:"Format", formatOrig:"Original",
formatHelp:"Choosing MP4 re-encodes WebM or MKV into MP4 — it plays everywhere, but takes time.",
resLab:"Resolution",
resHelp:"Lowering it makes smaller files, but needs a re-encode. It is never enlarged beyond the original.",
outLab:"What comes out?", outVideo:"Video", outMp3:"MP3 only", outBoth:"Video + MP3",
outHelp:"MP3 gives you each part's song or voice as a separate audio file.",
thumbT:"Thumbnail images", thumbOn:"Include thumbnails",
thumbSub:"The first frame of each part, included as a JPG image.",
guideAdvT:"More controls",
guideAdvP1:"On the split page you can trim away an unwanted beginning or end, place cut points at your own moments instead of equal parts, and keep the last 1–2 seconds of each part as overlap in the next — all of these work in fast copy mode.",
guideAdvP2:"The \"More controls\" section adds a 9:16 crop for Reels and Shorts, speeds from 0.5× to 2×, converting WebM to MP4, lowering the resolution for smaller files, MP3 audio for each part, and a thumbnail image of its first frame. Crop, speed, format and resolution changes re-encode the video, so a large file can take a while — keep the page open."
},
hi:{
appName:"ClipForge",
heroPill:"पूरी तरह फ़्री · ब्राउज़र में ही चलता है",
heroCta:"वीडियो चुनकर शुरू करें", heroHow:"कैसे काम करता है",
trustLocal:"सर्वर पर अपलोड नहीं होता", trustNoAccount:"अकाउंट नहीं चाहिए",
trustZip:"सभी हिस्से एक ZIP में",
demoChip1:"10-10 सेकंड", demoChip2:"7 हिस्से तैयार",
formatLabel:"समर्थित फ़ॉर्मैट",
howTitle:"तीन कदम में काम पूरा",
howSub:"सॉफ़्टवेयर लगाना नहीं, अपलोड का इंतज़ार नहीं। वीडियो दें, समय तय करें, हिस्से डाउनलोड करें।",
how1T:"वीडियो दें",
how1P:"फ़ोन या कंप्यूटर से फ़ाइल चुनें या पेज पर खींचकर लाएँ। अवधि और रिज़ॉल्यूशन तुरंत दिख जाएगा।",
how2T:"समय तय करें",
how2P:"5, 10, 15, 30 सेकंड के तैयार विकल्प, अपनी दी हुई अवधि, या बराबर हिस्सों की संख्या — टाइमलाइन में कट की योजना पहले देख लें।",
how3T:"डाउनलोड करें",
how3P:"हर हिस्सा चलाकर देखें, फिर अलग-अलग या पूरा सेट एक ZIP फ़ाइल में डाउनलोड करें।",
featTitle:"छोटा टूल, ज़रूरी सारी सुविधाएँ",
featSub:"Reels के लिए 10 सेकंड की क्लिप हो या लंबे क्लास वीडियो को बाँटना — रोज़ के काम को ध्यान में रखकर बनाया गया है।",
feat1T:"वीडियो आपके डिवाइस पर ही रहता है",
feat1P:"काटने का पूरा काम ब्राउज़र के अंदर FFmpeg से होता है। फ़ाइल किसी सर्वर पर नहीं जाती, इसलिए निजी वीडियो पर भी बेफ़िक्र काम किया जा सकता है।",
feat2T:"तेज़ कॉपी या सटीक कट",
feat2P:"तेज़ कॉपी में क्वालिटी हूबहू ओरिजिनल जैसी रहती है और काम कुछ सेकंड में पूरा होता है। समय बिल्कुल सटीक चाहिए तो सटीक कट ठीक उसी सेकंड पर काटता है।",
feat3T:"आवाज़ के साथ, बिना आवाज़, दोनों",
feat3P:"अपना गाना या वॉइसओवर लगाने के लिए बिना आवाज़ वाला वर्शन, या एक साथ दोनों वर्शन लें।",
feat4T:"क्रम ठीक रखकर ZIP",
feat4P:"हिस्सों के नाम में नंबर रहता है, इसलिए फ़ोल्डर में सॉर्ट करने पर भी क्रम नहीं बिगड़ता। सब एक साथ एक ZIP में डाउनलोड किया जा सकता है।",
feat5T:"तीन भाषाओं में",
feat5P:"বাংলা, English और हिन्दी — ऊपर के मेनू से भाषा बदलते ही पूरा ऐप उसी भाषा में हो जाएगा।",
whyTitle:"वीडियो स्प्लिटर कब चाहिए?",
whyP1:"कई जगह वीडियो की लंबाई की सीमा होती है — स्टेटस में 30 सेकंड, छोटी क्लिप के प्लेटफ़ॉर्म पर एक मिनट, और बड़ी फ़ाइल भेजते समय आकार की सीमा। हर हिस्सा हाथ से अलग काटने में समय भी लगता है और हिसाब में ग़लती भी होती है।",
whyP2:"ClipForge वही हिसाब खुद कर देता है। एक बार अवधि बता दीजिए, पूरा वीडियो बराबर हिस्सों में बँट जाएगा और अंत में जो बचेगा वह भी अलग हिस्सा मिलेगा। काटने से पहले टाइमलाइन में देखा जा सकता है कि कितने हिस्से बनेंगे और कौन-सा कहाँ से कहाँ तक है।",
use1T:"Reels और Shorts",
use1P:"लंबे वीडियो से छोटी-छोटी क्लिप, बिना आवाज़ वाले वर्शन के साथ — अपना गाना लगाने के लिए तैयार।",
use2T:"स्टेटस",
use2P:"30 सेकंड की सीमा पर अटके बिना पूरा वीडियो हिस्सों में दें।",
use3T:"क्लास और लेक्चर",
use3P:"लंबे पढ़ाने के वीडियो को छोटे एपिसोड में बाँटें, छात्रों के लिए डाउनलोड भी आसान होगा।",
use4T:"बड़ी फ़ाइल भेजना",
use4P:"एक विशाल फ़ाइल की जगह छोटे-छोटे हिस्से भेजें, क्रम ठीक रखकर।",
ctaTitle:"अभी अपना वीडियो बाँटें",
ctaP:"फ़्री, अकाउंट के बिना, और फ़ाइल आपके डिवाइस को छोड़कर कहीं नहीं जाएगी।",
ctaBtn:"वीडियो चुनें",
pageAbout:"हमारे बारे में", pagePrivacy:"गोपनीयता नीति", pageTerms:"उपयोग की शर्तें",
pageContact:"संपर्क", pageDisclaimer:"अस्वीकरण", pageCookies:"कुकी नीति",
updated:"अंतिम अपडेट: 14 दिसंबर 2026",
footDesc:"25 फ़्री ऑनलाइन वीडियो टूल — काटना, जोड़ना, कंप्रेस, GIF, फ़ॉर्मैट बदलना, 9:16 ब्लर बैकग्राउंड और बहुत कुछ। सब काम आपके ब्राउज़र में होता है, फ़ाइल सर्वर पर अपलोड नहीं होती।",
footTool:"सभी टूल", footToolsSub:"काम के हिसाब से छह सेक्शन में सजाए गए — जो चाहिए, वहीं से सीधे शुरू करें। सब फ़्री, ब्राउज़र में ही, बिना अपलोड।",
footSite:"साइट", footLegal:"कानूनी", footRights:"© 2026 ClipForge",
aboutLead:"ClipForge एक फ़्री ऑनलाइन टूल है, जिससे लंबे वीडियो को तय अवधि के बराबर हिस्सों में बाँटा जा सकता है — कोई सॉफ़्टवेयर लगाए या अकाउंट खोले बिना।",
about1T:"क्यों बनाया गया",
about1P:"Reels, Shorts, स्टेटस या क्लास के वीडियो के लिए बार-बार एक ही माप में वीडियो काटना पड़ता है। बड़े एडिटिंग सॉफ़्टवेयर में हर हिस्सा अलग काटना समय लेता है, और कई ऑनलाइन टूल में फ़ाइल सर्वर पर अपलोड करनी पड़ती है। इन्हीं दो समस्याओं के आसान हल के रूप में यह टूल बना है।",
about2T:"कैसे काम करता है",
about2P:"वीडियो काटने का इंजन (FFmpeg) ब्राउज़र के अंदर ही चलता है। आप फ़ाइल चुनते हैं तो वह आपके फ़ोन या कंप्यूटर की मेमोरी में पढ़ी जाती है, वहीं कटती है, और हिस्से सीधे आपके डिवाइस पर डाउनलोड होते हैं। हमारा कोई सर्वर आपका वीडियो नहीं लेता।",
about3T:"क्या-क्या किया जा सकता है",
about3P:"5, 10, 15, 30 सेकंड, 1 या 3 मिनट, अपनी दी हुई अवधि, बराबर हिस्सों की संख्या, या अपने कट पॉइंट के अनुसार बाँटा जा सकता है। साथ में शुरू-आख़िर छँटाई, ओवरलैप, 9:16 क्रॉप, गति बदलना, MP4 बनाना और रिज़ॉल्यूशन कम करना, MP3 ऑडियो और थंबनेल तस्वीरें भी हैं। आवाज़ के साथ, बिना आवाज़ या दोनों वर्शन मिलते हैं, और सभी फ़ाइलें एक साथ ZIP में डाउनलोड की जा सकती हैं।",
about4T:"भाषा और उपयोग",
about4P:"ऐप বাংলা, English और हिन्दी — तीनों भाषाओं में इस्तेमाल किया जा सकता है। फ़ोन और कंप्यूटर, दोनों पर चलता है; सिर्फ़ पहली बार वीडियो इंजन डाउनलोड करने के लिए इंटरनेट चाहिए।",
about5T:"सरल और ईमानदार टूल",
about5P:"छिपा चार्ज, ज़बरदस्ती अकाउंट, या वीडियो पर वॉटरमार्क — इनमें से कुछ नहीं है। टूल फ़्री रखने के लिए पेज पर विज्ञापन दिखाए जा सकते हैं; इसका विवरण गोपनीयता नीति में दिया है।",
privLead:"इस नीति में बताया गया है कि ClipForge इस्तेमाल करते समय कौन-सी जानकारी कहाँ जाती है, और कौन-सी बिल्कुल नहीं जाती।",
priv1T:"आपकी वीडियो फ़ाइल",
priv1P:"आप जो वीडियो चुनते हैं वह सिर्फ़ आपके ब्राउज़र की मेमोरी में पढ़ा और काटा जाता है। फ़ाइल हमारे या किसी और के सर्वर पर अपलोड नहीं होती, हम उसे देख, रख या बाँट नहीं सकते। पेज बंद करते ही मेमोरी से सब मिट जाता है।",
priv2T:"अकाउंट और निजी जानकारी",
priv2P:"इस टूल के लिए अकाउंट, नाम, ईमेल या फ़ोन नंबर नहीं चाहिए। हम खुद आपकी निजी जानकारी इकट्ठा नहीं करते और टूल के काम के लिए किसी कुकी या लोकल स्टोरेज में जानकारी नहीं रखते।",
priv3T:"तीसरे पक्ष की सेवाएँ",
priv3P:"पेज के फ़ॉन्ट Google Fonts से और वीडियो इंजन (FFmpeg) jsDelivr या unpkg CDN से लोड होता है। ये सेवाएँ और वेबसाइट का होस्टिंग प्रदाता सामान्य सर्वर लॉग में आपका IP पता और ब्राउज़र के प्रकार जैसी तकनीकी जानकारी पा सकते हैं, जो उनकी अपनी गोपनीयता नीति के अनुसार संभाली जाती है।",
priv4T:"विज्ञापन और कुकी",
priv4P:"इस साइट पर Google AdSense के विज्ञापन दिखाए जा सकते हैं। Google समेत तीसरे पक्ष के विज्ञापनदाता इस और अन्य वेबसाइटों पर आपकी पिछली विज़िट के आधार पर विज्ञापन दिखाने के लिए कुकी का इस्तेमाल करते हैं। Google की विज्ञापन कुकी के इस्तेमाल से Google और उसके साझेदार इस साइट और इंटरनेट की अन्य साइटों पर आपकी विज़िट के आधार पर विज्ञापन दिखा सकते हैं।",
priv4P2:"व्यक्तिगत विज्ञापन बंद करने के तरीके समेत विस्तार से जानने के लिए देखें:",
priv4Link:"Google की विज्ञापन कुकी के बारे में",
priv5T:"आपकी पसंद",
priv5P:"ब्राउज़र की सेटिंग से कुकी बंद या मिटाई जा सकती है। कुकी बंद रहने पर भी वीडियो काटने का मुख्य काम चलेगा, क्योंकि वह पूरी तरह आपके डिवाइस पर होता है।",
priv6T:"बच्चों की गोपनीयता",
priv6P:"टूल सामान्य उपयोग के लिए बना है और जानबूझकर बच्चों की निजी जानकारी इकट्ठा नहीं करता।",
priv7T:"नीति में बदलाव",
priv7P:"सेवा में बदलाव होने पर यह पेज अपडेट किया जाएगा और ऊपर की तारीख़ बदल दी जाएगी।",
termsLead:"ClipForge इस्तेमाल करने पर आप नीचे की शर्तें मान लेते हैं। शर्तों से सहमत न हों तो टूल इस्तेमाल न करें।",
term1T:"सेवा का विवरण",
term1P:"ClipForge एक फ़्री ब्राउज़र-आधारित टूल है, जो आपके चुने हुए वीडियो को आपके डिवाइस पर ही हिस्सों में बाँटता है। हम वीडियो होस्ट, संग्रह या प्रकाशित नहीं करते।",
term2T:"आपकी सामग्री और कॉपीराइट",
term2P:"आप जिस फ़ाइल से काम कर रहे हैं उसे इस्तेमाल करने का अधिकार आपके पास है या नहीं, यह सुनिश्चित करना आपकी ज़िम्मेदारी है। किसी और का कॉपीराइट किया वीडियो अनुमति के बिना काटकर बाँटा नहीं जा सकता। आपकी सामग्री का स्वामित्व आपका ही रहता है; हम उस पर कोई अधिकार नहीं जताते।",
term3T:"स्वीकार्य उपयोग",
term3P:"ग़ैर-कानूनी काम में, किसी के अधिकार के उल्लंघन में, या सेवा को नुक़सान पहुँचाने या उसके दुरुपयोग के उद्देश्य से टूल इस्तेमाल नहीं किया जा सकता।",
term4T:"सेवा की उपलब्धता",
term4P:"टूल \"जैसा है वैसा\" आधार पर दिया जाता है। ब्राउज़र, डिवाइस की क्षमता और फ़ाइल के प्रकार के अनुसार परिणाम अलग हो सकता है; हर फ़ाइल हर डिवाइस पर चलेगी ही, ऐसी गारंटी नहीं दी जाती। सेवा कभी भी बदली या बंद की जा सकती है।",
term5T:"दायित्व की सीमा",
term5P:"टूल के इस्तेमाल से फ़ाइल ख़राब होने, काम के नुक़सान या अन्य किसी अप्रत्यक्ष नुक़सान के लिए हम ज़िम्मेदार नहीं होंगे। ज़रूरी वीडियो की ओरिजिनल कॉपी हमेशा अपने पास रखें।",
term6T:"विज्ञापन",
term6P:"सेवा फ़्री रखने के लिए पेज पर तीसरे पक्ष के विज्ञापन दिखाए जा सकते हैं। विज्ञापन की सामग्री की ज़िम्मेदारी संबंधित विज्ञापनदाता की है।",
term7T:"शर्तों में बदलाव",
term7P:"ये शर्तें समय-समय पर अपडेट हो सकती हैं। बदलाव के बाद टूल इस्तेमाल करते रहने पर नई शर्तें मानी हुई समझी जाएँगी।",
contactLead:"सवाल, समस्या या सुझाव — सुनकर अच्छा लगेगा। नीचे दिया है कि किस विषय पर क्या जानकारी के साथ संपर्क करने से जल्दी मदद की जा सकेगी।",
contactNote:"किसी भी सवाल या समस्या के लिए ईमेल करें:",
contact1T:"तकनीकी समस्या",
contact1P:"कोई वीडियो न कटे तो बताएँ: फ़ाइल का फ़ॉर्मैट और आकार, किस मोड में कोशिश की (तेज़ कॉपी या सटीक कट), आपका ब्राउज़र और डिवाइस, और पेज पर दिखा error संदेश। वीडियो फ़ाइल भेजने की ज़रूरत नहीं — वह आपके डिवाइस पर ही रहे।",
contact2T:"सुझाव और नई सुविधाएँ",
contact2P:"कौन-सी अवधि, फ़ॉर्मैट या सुविधा जुड़ने से आपका काम आसान होगा, यह बताने पर अगले अपडेट में सोचा जा सकेगा।",
contact3T:"गोपनीयता और कॉपीराइट",
contact3P:"गोपनीयता नीति पर सवाल या कॉपीराइट से जुड़ी शिकायत हो तो विस्तार से लिखकर बताएँ। याद रखें, टूल कोई वीडियो होस्ट नहीं करता — सभी फ़ाइलें उपयोगकर्ता के अपने डिवाइस पर रहती हैं।",
contact4T:"पहले गाइड देख लें",
contact4P:"ज़्यादातर आम सवालों के जवाब गाइड पेज पर ही हैं — तेज़ कॉपी बनाम सटीक कट, बड़ी फ़ाइल, पहली बार का डाउनलोड वग़ैरह।",
contactGuideBtn:"गाइड पेज देखें",
discLead:"ClipForge इस्तेमाल करने से पहले नीचे की बातें जान लें।",
disc1T:"सामान्य जानकारी",
disc1P:"इस साइट का टूल और लेख सामान्य उपयोग के लिए हैं। हम सही और अपडेट रखने की कोशिश करते हैं, फिर भी किसी जानकारी के पूरी तरह सटीक होने की गारंटी नहीं देते।",
disc2T:"परिणाम की गारंटी नहीं",
disc2P:"वीडियो काटने का परिणाम फ़ाइल के प्रकार, कोडेक, ब्राउज़र और डिवाइस की मेमोरी पर निर्भर करता है। तेज़ कॉपी मोड में कट सबसे पास के की-फ़्रेम पर पड़ता है, इसलिए हिस्से की लंबाई थोड़ी इधर-उधर हो सकती है।",
disc3T:"कॉपीराइट की ज़िम्मेदारी",
disc3P:"टूल से काटी गई सामग्री की कानूनी ज़िम्मेदारी उपयोगकर्ता की अपनी है। किसी और के कॉपीराइट किए काम को अनुमति के बिना इस्तेमाल करने को बढ़ावा नहीं दिया जाता।",
disc4T:"बाहरी लिंक और सेवाएँ",
disc4P:"फ़ॉन्ट, CDN और विज्ञापन जैसी तीसरे पक्ष की सेवाओं की सामग्री और नीति के लिए संबंधित संस्था ही ज़िम्मेदार है।",
disc5T:"पेशेवर सलाह नहीं",
disc5P:"इस साइट का कोई भी लेख कानूनी, वित्तीय या पेशेवर सलाह नहीं है।",
cookLead:"कुकी एक छोटी टेक्स्ट फ़ाइल है, जो वेबसाइट ब्राउज़र में रख सकती है। इस पेज पर बताया गया है कि ClipForge पर कुकी कहाँ इस्तेमाल होती है और कहाँ नहीं।",
cook1T:"टूल खुद कुकी नहीं रखता",
cook1P:"वीडियो काटने, भाषा चुनने या सेटिंग के लिए हम कुकी या लोकल स्टोरेज इस्तेमाल नहीं करते। भाषा की पसंद सिर्फ़ मौजूदा सेशन में रहती है; पेज फिर खोलने पर बांग्ला से शुरुआत होती है।",
cook2T:"ब्राउज़र का कैश",
cook2P:"पहली बार डाउनलोड हुआ वीडियो इंजन ब्राउज़र के सामान्य कैश में रह सकता है, ताकि अगली बार जल्दी शुरू हो। यह कुकी नहीं है और इसमें आपका वीडियो या निजी जानकारी नहीं रहती।",
cook3T:"विज्ञापन की कुकी",
cook3P:"साइट पर Google AdSense के विज्ञापन चालू होने पर Google और उसके साझेदार विज्ञापन दिखाने और मापने के लिए कुकी इस्तेमाल कर सकते हैं, जिसमें इस और अन्य साइटों पर आपकी पिछली विज़िट के आधार पर व्यक्तिगत विज्ञापन भी हैं।",
dlEmptyT:"डाउनलोड के लिए अभी कुछ तैयार नहीं है",
dlEmptyP:"पहले एक वीडियो स्प्लिट करें। परिणाम पेज से कोई हिस्सा या पूरी ZIP चुनते ही डाउनलोड यहाँ तैयार होगा।",
dlEmptyBtn:"शुरू करें", dlBack:"सभी हिस्सों पर लौटें", dlStepChip:"आख़िरी कदम · डाउनलोड",
adLabel:"विज्ञापन", adPlaceholder:"AdSense विज्ञापन की जगह",
demoAd:"डेमो विज्ञापन", demoAdFree:"पूरी तरह फ़्री", demoAdBrandSub:"वीडियो स्प्लिटर",
demoAdTopCta:"फ़्री शुरू करें", demoAdTopProof:"अकाउंट के बिना",
demoAdSideCta:"क्लिप बनाएँ", demoAdBottomCta:"अभी आज़माएँ",
demoAdBottomProof:"ब्राउज़र में ही तैयार", dlPreview:"प्रीव्यू", dlFileLabel:"आपकी फ़ाइल",
dlTipsSub:"डाउनलोड के बाद क्लिप को सजा कर इस्तेमाल करने के आसान तरीके।",
demoAdTopT:"लंबा वीडियो? 10-10 सेकंड में बाँटें",
demoAdTopP:"फ़्री, ब्राउज़र में ही — अपलोड के बिना, वॉटरमार्क के बिना",
demoAdSideT:"Reels और Shorts के लिए तैयार क्लिप",
demoAdSideP:"आवाज़ के साथ या बिना — दोनों वर्शन एक साथ पाएँ",
demoAdBottomT:"सभी हिस्से एक ZIP में",
demoAdBottomP:"एक क्लिक में पूरा सेट डाउनलोड करें — हर फ़ाइल पर क्रम नंबर",
dlKeepOpen:"पेज खुला रखें",
dlStep1:"क्लिप जाँची जा रही है", dlStep2:"फ़ाइल तैयार हो रही है", dlStep3:"डाउनलोड तैयार",
dlTipsT:"क्लिप के काम के टिप्स",
dlTip1T:"क्रम नंबर से सजा हुआ",
dlTip1P:"हर फ़ाइल के नाम में हिस्से का नंबर है, इसलिए Reels, Shorts या स्टेटस में एक के बाद एक लगाते समय क्रम नहीं बिगड़ेगा।",
dlTip2T:"अपने गाने के लिए बिना आवाज़ वाला वर्शन",
dlTip2P:"बाद में गाना या वॉयसओवर लगाने की योजना हो तो स्प्लिट के समय \"दोनों\" चुनें — बिना आवाज़ की क्लिप अलग से मिल जाएगी।",
dlTip3T:"बड़ी फ़ाइल में तेज़ कॉपी",
dlTip3P:"तेज़ कॉपी मोड में क्वालिटी हूबहू असली जैसी रहती है और बड़ा वीडियो भी कुछ सेकंड में बँट जाता है। समय एकदम सटीक चाहिए तो सटीक कट लें।",
dlPrivacyT:"फ़ाइल आपके डिवाइस पर ही बनी है",
dlPrivacyP:"वीडियो किसी सर्वर पर अपलोड नहीं हुआ — काटने से डाउनलोड तक, सब इसी ब्राउज़र के अंदर हुआ। पेज बंद करने पर तैयार हिस्से नहीं रहेंगे, इसलिए पहले डाउनलोड कर लें।",
cook4T:"कुकी नियंत्रण",
cook4P:"ब्राउज़र की सेटिंग से कुकी देखी, मिटाई या बंद की जा सकती है। Google की विज्ञापन सेटिंग से व्यक्तिगत विज्ञापन भी बंद किया जा सकता है। कुकी बंद रहने पर भी वीडियो काटने का काम चलेगा।",
modeCustom:"कट पॉइंट",
customLab:"अपने कट पॉइंट",
customHint:"जहाँ-जहाँ कट चाहते हैं वह समय जोड़ें — जैसे 0:30, 1:15। वीडियो चलाकर \"अभी के समय पर काटें\" दबाने से भी होगा।",
pointAdd:"जोड़ें", pointNow:"अभी के समय पर काटें", timeLab:"समय",
trimLab:"शुरू-आख़िर छाँटें", trimStartLab:"शुरू", trimEndLab:"आख़िर",
trimNow:"अभी का समय", trimReset:"छँटाई हटाएँ",
trimHelp:"बाँटने से पहले शुरू या आख़िर का बेकार हिस्सा हटा दें। समय 0:30 या 90 — दोनों तरह चलेगा।",
overlapLab:"ओवरलैप", overlapNone:"नहीं", overlap1:"1 सेकंड", overlap2:"2 सेकंड",
overlapHelp:"हर हिस्से में पिछले हिस्से का आख़िरी टुकड़ा फिर रहेगा, ताकि सिलसिला न टूटे।",
advTitle:"और नियंत्रण", advSub:"क्रॉप · गति · फ़ॉर्मैट · MP3 · थंबनेल",
cropLab:"फ़्रेम / क्रॉप", cropNone:"असली फ़्रेम", cropNoneSub:"जैसा है वैसा ही",
crop916:"9:16 खड़ा", crop916Sub:"Reels और Shorts का आकार",
cropPosLab:"कौन-सा हिस्सा रहे?", cropLeft:"बायाँ", cropCenter:"बीच", cropRight:"दायाँ",
cropHelp:"इसमें वीडियो फिर एनकोड होता है, इसलिए समय ज़्यादा लगता है; हिस्से MP4 में निकलते हैं।",
speedLab:"गति",
speedHelp:"0.5× स्लो-मोशन, 2× तेज़। 1× के अलावा बाकी सबमें फिर एनकोड लगता है, समय ज़्यादा लग सकता है।",
formatLab:"फ़ॉर्मैट", formatOrig:"असली",
formatHelp:"MP4 चुनने पर WebM या MKV फिर एनकोड होकर MP4 बनेगा — हर जगह चलता है, पर समय लगता है।",
resLab:"रिज़ॉल्यूशन",
resHelp:"कम करने से फ़ाइल छोटी होती है, पर फिर एनकोड लगता है। असली से बड़ा नहीं किया जाता।",
outLab:"क्या निकलेगा?", outVideo:"वीडियो", outMp3:"सिर्फ़ MP3", outBoth:"वीडियो + MP3",
outHelp:"MP3 में हर हिस्से का गाना या आवाज़ अलग ऑडियो फ़ाइल के रूप में मिलेगी।",
thumbT:"थंबनेल तस्वीरें", thumbOn:"थंबनेल साथ लें",
thumbSub:"हर हिस्से का पहला फ़्रेम JPG तस्वीर के रूप में साथ जाएगा।",
guideAdvT:"और नियंत्रण",
guideAdvP1:"स्प्लिट पेज पर शुरू-आख़िर छाँटकर बेकार हिस्सा हटाया जा सकता है, बराबर हिस्सों की जगह अपने समय पर कट पॉइंट लगाए जा सकते हैं, और हर हिस्से में पिछले हिस्से के आख़िरी 1–2 सेकंड ओवरलैप रखे जा सकते हैं — ये सब तेज़ कॉपी मोड में चलते हैं।",
guideAdvP2:"\"और नियंत्रण\" हिस्से में Reels और Shorts के लिए 9:16 क्रॉप, 0.5× से 2× गति, WebM से MP4 बनाना, रिज़ॉल्यूशन कम करके फ़ाइल छोटी करना, हर हिस्से का MP3 ऑडियो और पहले फ़्रेम की थंबनेल तस्वीर है। क्रॉप, गति, फ़ॉर्मैट और रिज़ॉल्यूशन बदलने में वीडियो फिर एनकोड होता है, इसलिए बड़ी फ़ाइल में समय ज़्यादा लग सकता है — पेज खुला रखें।"
}};

var DYNAMIC_IDS={ "filechip-name":1,"filechip-dur":1,"m-name":1,"m-dur":1,"m-res":1,
  "m-size":1,"m-parts":1,"m-warn":1,"s-name":1,"s-dur":1,"s-res":1,"s-size":1,
  "parts-hint":1,"name-preview":1,"tl-sum":1,"seg-summary":1,"run-label":1,
  "run-note":1,"p-title":1,"p-status":1,"p-pct":1,"err-msg":1,"err-log":1,
  "res-title":1,"res-sub":1,"zip-label":1,
  "dl-kind":1,"dl-title":1,"dl-sub":1,"dl-name":1,"dl-meta":1,"dl-count":1,
  "dl-status":1,"dl-btn-label":1,"dl-note":1,
  "trim-hint":1,"cut-hint":1,"audio-hint":1,"point-msg":1,"points-list":1 };
var staticNodes=null, staticAttrs=null, keyedEls=null;
function trText(key){
  if(LANG==="bn") return key;
  return (TEXT[LANG] && TEXT[LANG][key]) || key;
}
function collectI18n(){
  staticNodes=[];
  var walker=document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), n;
  while((n=walker.nextNode())){
    var key=n.nodeValue.trim();
    if(!key) continue;
    var p=n.parentElement;
    if(!p || p.closest("script,style,select,[data-i18n],.tool-page,.tools-menu,#tools-land,#foot-tool-links,#foot-tools-grid,#foot-badges,#split-head,#split-seo,#page-all-tools")) continue;
    if(p.id && DYNAMIC_IDS[p.id]) continue;
    var m=/^(\s*)([\s\S]*?)(\s*)$/.exec(n.nodeValue);
    staticNodes.push({node:n, key:key, lead:m[1], trail:m[3]});
  }
  staticAttrs=$$("[aria-label]").map(function(el){
    return {el:el, key:el.getAttribute("aria-label")};
  });
  keyedEls=$$("[data-i18n]").map(function(el){
    return {el:el, key:el.dataset.i18n, bn:el.textContent.trim()};
  });
}
var TITLES={
  bn:"ClipForge — ভিডিও স্প্লিটার, কমপ্রেসর, GIF মেকার ও আরও",
  en:"ClipForge — Video Splitter, Compressor, GIF Maker and More",
  hi:"ClipForge — वीडियो स्प्लिटर, कंप्रेसर, GIF मेकर और बहुत कुछ"
};
function applyLanguage(lang){
  LANG = STR[lang] ? lang : "bn";
  document.documentElement.lang=LANG;
  document.title=TITLES[LANG];
  if(!staticNodes) collectI18n();
  staticNodes.forEach(function(x){ x.node.nodeValue=x.lead+trText(x.key)+x.trail; });
  staticAttrs.forEach(function(x){ x.el.setAttribute("aria-label", trText(x.key)); });
  keyedEls.forEach(function(x){
    x.el.textContent = LANG==="bn" ? x.bn : ((KEYED[LANG] && KEYED[LANG][x.key]) || x.bn);
  });
  var sel=$("lang");
  if(sel && sel.value!==LANG) sel.value=LANG;
  if(state && state.file){ renderSource(); plan(); }
  else{
    $("run-label").textContent=t("startSplit");
    $("seg-summary").textContent=t("allParts");
  }
  if(state && state.results && state.results.length) renderResults();
  else $("res-title").textContent=t("done");
  if(!state || !state.running) $("p-title").textContent=t("preparing");
  if(!state || !state.zipping) $("zip-label").textContent=t("zipAll");
  if(typeof TT!=="undefined" && TT) applyToolLanguage();
  if(typeof pendingDl!=="undefined" && pendingDl) renderDownload();
  if(typeof updateSeo==="function") updateSeo(typeof currentPage!=="undefined"?currentPage:"home");
  if(typeof syncTheme==="function") syncTheme();
}


/* ---------- formatting ---------- */
var BN="০১২৩৪৫৬৭৮৯";
function num(n){
  if(LANG!=="bn") return String(n);
  return String(n).replace(/[0-9]/g,function(d){return BN[d]});
}
function pad(n){ return (n<10?"0":"")+n; }
function tc(s){ /* editor timecode, latin mono */
  s=Math.max(0,s);
  var h=Math.floor(s/3600), m=Math.floor(s%3600/60), x=Math.floor(s%60);
  return (h?pad(h)+":":"")+pad(m)+":"+pad(x);
}
function tcDec(s){
  var base=tc(s), d=Math.round((s-Math.floor(s))*10);
  if(d===10){ return tc(Math.floor(s)+1); }
  return d? base+"."+d : base;
}
function durText(s){
  if(s<60){
    var v=Math.round(s*10)/10;
    return num(v%1? v.toFixed(1):v)+" "+t(v===1?"second":"seconds");
  }
  var m=Math.floor(s/60), x=Math.round(s%60);
  if(x===60){m++;x=0;}
  return num(m)+" "+t(m===1?"minute":"minutes")+
    (x? " "+num(x)+" "+t(x===1?"second":"seconds"):"");
}
function shortDur(s){
  if(s<60){ var v=Math.round(s*10)/10; return num(v%1? v.toFixed(1):v)+"s"; }
  var m=Math.floor(s/60), x=Math.round(s%60);
  if(x===60){m++;x=0;}
  return num(m)+"m"+(x? " "+num(x)+"s":"");
}
function sizeText(b){
  if(b<1024) return num(b)+" B";
  if(b<1024*1024) return num((b/1024).toFixed(0))+" KB";
  if(b<1024*1024*1024) return num((b/1048576).toFixed(1))+" MB";
  return num((b/1073741824).toFixed(2))+" GB";
}
function esc(s){ return String(s).replace(/[&<>"']/g,function(c){
  return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]; }); }

/* ---------- state ---------- */
var state={
  file:null, url:null, duration:0, width:0, height:0, ext:"mp4",
  mode:"duration", seconds:10, parts:4, audio:"with", cut:"copy",
  /* trimEnd null = end of the video; points are absolute seconds */
  trimStart:0, trimEnd:null, points:[], overlap:0,
  crop:"none", cropPos:"center", speed:1, format:"original", res:0,
  output:"video", thumbs:false,
  results:[], running:false, cancelled:false
};
var ffmpeg=null, ffmpegReady=false, ffLogs=[];

/* ---------- routing ---------- */
var PAGES=["home","split","compress","gif","audio","convert","merge","vertical","soundtrack","watermark","rotate","volume","loop","reverse","fade","frames","trim","crop","resize","mute","text","thumbnail","slideshow","screen","webcam","voice","all-tools","results","download","guide","about","privacy","terms","contact","disclaimer","cookies"];
var PAGE_SLUGS={"home":"","split":"video-splitter","compress":"video-compressor","gif":"gif-maker","audio":"audio-cutter","convert":"format-converter","merge":"video-merge","vertical":"blur-background","soundtrack":"replace-audio","watermark":"watermark","rotate":"rotate-flip","volume":"volume-adjust","loop":"video-loop","reverse":"reverse-video","fade":"fade-in-out","frames":"frame-extractor","trim":"video-trimmer","crop":"crop-video","resize":"resize-video","mute":"mute-video","text":"add-text","thumbnail":"thumbnail-maker","slideshow":"slideshow-maker","screen":"screen-recorder","webcam":"webcam-recorder","voice":"voice-changer","all-tools":"all-tools","guide":"guide","about":"about","privacy":"privacy-policy","terms":"terms-of-service","contact":"contact","disclaimer":"disclaimer","cookies":"cookie-policy"};
function siteRoot(){var p=location.pathname.replace(/index\.html$/,"");for(var k in PAGE_SLUGS){var slug=PAGE_SLUGS[k];if(!slug)continue;var suf="/"+slug+"/";if(p.slice(-suf.length)===suf)return p.slice(0,p.length-suf.length+1);var suf2="/"+slug;if(p.slice(-suf2.length)===suf2)return p.slice(0,p.length-suf2.length+1);}return p.charAt(p.length-1)==="/"?p:p.replace(/[^/]*$/,"");}
function pageUrl(page){if(!(page in PAGE_SLUGS))return location.pathname+"#"+page;var slug=PAGE_SLUGS[page];return siteRoot()+(slug?slug+"/":"");}
function pageFromPath(){var p=location.pathname.replace(/index\.html$/,"");for(var k in PAGE_SLUGS){var slug=PAGE_SLUGS[k];if(slug&&(p.slice(-slug.length-2)==="/"+slug+"/"||p.slice(-slug.length-1)==="/"+slug))return k;}return "home";}
function go(page, push){
  if(PAGES.indexOf(page)<0) page="home";
  PAGES.forEach(function(p){ $("page-"+p).classList.toggle("on", p===page); });
  var tabPage = page==="download" ? "results" : page;
  $$(".tab").forEach(function(t){
    if(t.dataset.page===tabPage) t.setAttribute("aria-current","page");
    else t.removeAttribute("aria-current");
  });
  var tb=$("tools-btn");
  if(tb) tb.classList.toggle("on",
    typeof TOOL_IDS!=="undefined" && !!TOOL_IDS && TOOL_IDS.indexOf(page)>=0);
  closeToolsMenu();
  if(push!==false){
    var url=pageUrl(page);
    if(location.pathname+location.hash!==url){
      try{ history.pushState(null,"",url); }catch(e){}
    }
  }
  if(typeof updateSeo==="function" && typeof TT!=="undefined" && TT) updateSeo(page);
  window.scrollTo({top:0,left:0,behavior:"instant"});
}
$$(".tab").forEach(function(t){ t.addEventListener("click",function(){ go(t.dataset.page); }); });
$$("[data-go]").forEach(function(b){ b.addEventListener("click",function(){ go(b.dataset.go); }); });
window.addEventListener("hashchange",function(){
  var h=location.hash.replace("#","");
  if(PAGES.indexOf(h)>=0) go(h, false);
});
window.addEventListener("popstate",function(){
  var h=location.hash.replace("#","");
  go(PAGES.indexOf(h)>=0 ? h : pageFromPath(), false);
});
/* Internal links carry real URLs (for SEO / no-JS); with JS they navigate in-app. */
document.addEventListener("click",function(ev){
  if(ev.metaKey||ev.ctrlKey||ev.shiftKey||ev.altKey) return;
  var a=ev.target && ev.target.closest ? ev.target.closest("a[href]") : null;
  if(!a) return;
  var href=a.getAttribute("href")||"", page=null;
  if(href.charAt(0)==="#"){ page=href.slice(1); }
  else{
    var path;
    try{ path=new URL(a.href).pathname; }catch(e){ return; }
    if(new URL(a.href).origin!==location.origin) return;
    for(var k in PAGE_SLUGS){
      if(path===pageUrl(k) || path==="/"+(PAGE_SLUGS[k]?PAGE_SLUGS[k]+"/":"")){ page=k; break; }
    }
  }
  if(page && PAGES.indexOf(page)>=0){ ev.preventDefault(); go(page); }
});

/* ---------- file intake ---------- */
var fileInput=$("file"), drop=$("drop");
$("pick").addEventListener("click",function(){ fileInput.click(); });
$("hero-pick").addEventListener("click",function(){ fileInput.click(); });
$("cta-pick").addEventListener("click",function(){ fileInput.click(); });
$("hero-how").addEventListener("click",function(){
  $("how-it-works").scrollIntoView({behavior:"smooth",block:"start"});
});
$("change").addEventListener("click",function(){ fileInput.click(); });
$("change2").addEventListener("click",function(){ fileInput.click(); });
fileInput.addEventListener("change",function(){
  if(fileInput.files && fileInput.files[0]) loadFile(fileInput.files[0]);
  fileInput.value="";
});
["dragenter","dragover"].forEach(function(e){
  drop.addEventListener(e,function(ev){ ev.preventDefault(); drop.classList.add("over"); });
});
["dragleave","drop"].forEach(function(e){
  drop.addEventListener(e,function(ev){ ev.preventDefault(); drop.classList.remove("over"); });
});
drop.addEventListener("drop",function(ev){
  var f=ev.dataTransfer && ev.dataTransfer.files && ev.dataTransfer.files[0];
  if(f) loadFile(f);
});
document.addEventListener("dragover",function(ev){ ev.preventDefault(); });
document.addEventListener("drop",function(ev){ ev.preventDefault(); });

function loadFile(file){
  if(state.running) return;
  var probe=document.createElement("video");
  probe.preload="metadata"; probe.muted=true; probe.playsInline=true;
  var url=URL.createObjectURL(file);
  var done=false;
  function finish(){
    if(done) return; done=true;
    var d=probe.duration;
    if(!isFinite(d) || d<=0){
      URL.revokeObjectURL(url);
      alertInPage(t("durationError"));
      return;
    }
    if(state.url) URL.revokeObjectURL(state.url);
    clearPendingDownload();
    state.results.forEach(function(r){ URL.revokeObjectURL(r.url); });
    state.results=[];
    state.file=file; state.url=url; state.duration=d;
    state.width=probe.videoWidth||0; state.height=probe.videoHeight||0;
    var m=/\.([a-z0-9]+)$/i.exec(file.name);
    state.ext=m? m[1].toLowerCase() : "mp4";
    $("prefix").value=file.name.replace(/\.[^.]+$/,"").replace(/[\\/:*?"<>|]+/g,"-").trim()||"video";
    /* trim and cut points belong to the old video; the rest can stay */
    state.trimStart=0; state.trimEnd=null; state.points=[];
    if(state.height && state.res>=state.height) setRes(0);
    syncTrimInputs(); $("point-msg").textContent="";
    renderSource(); renderResults(); plan();
    go("home");
  }
  probe.addEventListener("loadedmetadata",function(){
    if(probe.duration===Infinity){ /* some WebM files */
      probe.currentTime=1e101;
      probe.addEventListener("timeupdate",function h(){
        probe.removeEventListener("timeupdate",h); probe.currentTime=0; finish();
      });
      setTimeout(finish,4000);
    } else finish();
  });
  probe.addEventListener("error",function(){
    if(done) return; done=true; URL.revokeObjectURL(url);
    alertInPage(t("videoError"));
  });
  probe.src=url;
}
function alertInPage(msg){
  var w=$("m-warn");
  drop.scrollIntoView({behavior:"smooth",block:"center"});
  drop.querySelector("p").textContent=msg;
  drop.style.borderColor="var(--bad)";
  setTimeout(function(){
    drop.querySelector("p").textContent=trText("অথবা ফোন / কম্পিউটার থেকে বেছে নিন");
    drop.style.borderColor="";
  },5000);
  void w;
}

function renderSource(){
  var f=state.file; if(!f) return;
  drop.style.display="none";
  $("loaded").classList.add("on");
  if($("preview").src!==state.url) $("preview").src=state.url;
  if($("src-video").src!==state.url) $("src-video").src=state.url;
  $("m-name").textContent=f.name;
  $("s-name").textContent=f.name;
  $("m-dur").textContent=tcDec(state.duration);
  $("s-dur").textContent=tcDec(state.duration);
  var res=state.width? state.width+"×"+state.height : "—";
  $("m-res").textContent=res; $("s-res").textContent=res;
  $("m-size").textContent=sizeText(f.size); $("s-size").textContent=sizeText(f.size);
  $("m-parts").textContent=countText(Math.max(1,Math.ceil(state.duration/10-0.03)),"part");
  var w=$("m-warn");
  if(f.size>400*1048576){
    w.textContent=tf("largeFile",{size:sizeText(f.size)});
    w.classList.add("on");
  } else w.classList.remove("on");
  $("split-empty").hidden=true;
  $("split-main").hidden=false;
  $("tab-split").classList.add("has");
  $("filechip").classList.add("on");
  $("filechip-name").textContent=f.name;
  $("filechip-dur").textContent=tc(state.duration);
}
$("to-split").addEventListener("click",function(){ go("split"); });

/* ---------- presets ---------- */
$$(".preset").forEach(function(b){
  b.addEventListener("click",function(){
    var p=b.dataset.preset;
    if(p==="ten-both"){ setMode("duration"); setSeconds(10); setAudio("both"); setCut("copy"); }
    if(p==="thirty"){ setMode("duration"); setSeconds(30); setAudio("with"); setCut("copy"); }
    if(p==="four"){ setMode("parts"); state.parts=4; $("parts-n").value=4; setAudio("with"); setCut("copy"); }
    plan();
    if(state.file) go("split"); else fileInput.click();
  });
});

/* ---------- controls ---------- */
function press(ctl, attr, val){
  $$("button", $(ctl)).forEach(function(b){
    b.setAttribute("aria-pressed", b.dataset[attr]===String(val) ? "true":"false");
  });
}
function setMode(m){
  state.mode=m; press("mode-ctl","mode",m);
  $("fld-duration").hidden = m!=="duration";
  $("fld-parts").hidden = m!=="parts";
  $("fld-custom").hidden = m!=="custom";
}
function setSeconds(s){
  state.seconds=Math.max(1, Math.round(s)||10);
  $("custom-sec").value=state.seconds;
  press("chips","sec",state.seconds);
}
function setAudio(a){ state.audio=a; press("audio-ctl","audio",a); }
function setCut(c){ state.cut=c; press("cut-ctl","cut",c); }

$$("button",$("mode-ctl")).forEach(function(b){
  b.addEventListener("click",function(){ setMode(b.dataset.mode); plan(); });
});
$$(".chip",$("chips")).forEach(function(b){
  b.addEventListener("click",function(){ setSeconds(+b.dataset.sec); plan(); });
});
$("custom-sec").addEventListener("input",function(){
  var v=parseFloat(this.value);
  if(v>0){ state.seconds=Math.max(1,v); press("chips","sec",Math.round(v)); plan(); }
});
$("custom-sec").addEventListener("change",function(){ setSeconds(parseFloat(this.value)||10); plan(); });
function setParts(n){
  state.parts=Math.min(100, Math.max(2, Math.round(n)||4));
  $("parts-n").value=state.parts; plan();
}
$("parts-minus").addEventListener("click",function(){ setParts(state.parts-1); });
$("parts-plus").addEventListener("click",function(){ setParts(state.parts+1); });
$("parts-n").addEventListener("change",function(){ setParts(parseFloat(this.value)); });
$$("button",$("audio-ctl")).forEach(function(b){
  b.addEventListener("click",function(){ setAudio(b.dataset.audio); plan(); });
});
$$("button",$("cut-ctl")).forEach(function(b){
  b.addEventListener("click",function(){ setCut(b.dataset.cut); plan(); });
});
$("prefix").addEventListener("input",plan);

/* ---------- extra controls ---------- */
/* A typed time: "90", "1:30", "1:02:03.5" — Bengali and Hindi digits too. */
function parseTime(v){
  if(v==null) return null;
  var s=String(v).trim()
    .replace(/[০-৯]/g,function(d){ return "০১২৩৪৫৬৭৮৯".indexOf(d); })
    .replace(/[०-९]/g,function(d){ return "०१२३४५६७८९".indexOf(d); })
    .replace(/,/g,".");
  if(!/^\d+(\.\d+)?(:\d{1,2}(\.\d+)?){0,2}$/.test(s)) return null;
  var sec=0;
  s.split(":").forEach(function(p){ sec=sec*60+parseFloat(p); });
  return isFinite(sec) ? sec : null;
}
function trimRange(){
  var d=state.duration;
  var start=Math.min(Math.max(0,state.trimStart||0), Math.max(0,d-0.2));
  var end=state.trimEnd==null ? d : Math.min(d,state.trimEnd);
  if(end<=start) end=d;
  return {start:start, end:end};
}
function isTrimmed(){
  var r=trimRange();
  return r.start>0.01 || r.end<state.duration-0.01;
}
function syncTrimInputs(){
  var r=trimRange();
  $("trim-start").value=tcDec(r.start);
  $("trim-end").value=state.duration ? tcDec(r.end) : "";
}
function applyTrimStart(v){
  if(v==null || !state.duration){ syncTrimInputs(); return; }
  state.trimStart=Math.min(Math.max(0,v), Math.max(0,state.duration-0.2));
  if(state.trimEnd!=null && state.trimEnd<=state.trimStart+0.1) state.trimEnd=null;
  syncTrimInputs(); plan();
}
function applyTrimEnd(v){
  if(v==null || !state.duration){ syncTrimInputs(); return; }
  v=Math.min(state.duration, Math.max(0.2,v));
  state.trimEnd = v>=state.duration-0.01 ? null : v;
  if(trimRange().end<=state.trimStart+0.1) state.trimStart=0;
  syncTrimInputs(); plan();
}
function videoNow(){ var v=$("src-video"); return v ? v.currentTime : 0; }
$("trim-start").addEventListener("change",function(){ applyTrimStart(parseTime(this.value)); });
$("trim-end").addEventListener("change",function(){ applyTrimEnd(parseTime(this.value)); });
$("trim-start-now").addEventListener("click",function(){ applyTrimStart(videoNow()); });
$("trim-end-now").addEventListener("click",function(){ applyTrimEnd(videoNow()); });
$("trim-reset").addEventListener("click",function(){
  state.trimStart=0; state.trimEnd=null; syncTrimInputs(); plan();
});

function addPoint(v){
  var r=trimRange(), msg=$("point-msg");
  msg.textContent="";
  if(v==null || v<=r.start+0.05 || v>=r.end-0.05){
    msg.textContent=tf("pointBad",{range:tcDec(r.start)+" – "+tcDec(r.end)});
    return;
  }
  v=Math.round(v*10)/10;
  if(state.points.some(function(p){ return Math.abs(p-v)<0.05; })){
    msg.textContent=t("pointDup"); return;
  }
  state.points.push(v);
  state.points.sort(function(a,b){ return a-b; });
  $("point-time").value="";
  plan();
}
$("point-add").addEventListener("click",function(){ addPoint(parseTime($("point-time").value)); });
$("point-now").addEventListener("click",function(){ addPoint(videoNow()); });
$("point-time").addEventListener("keydown",function(ev){
  if(ev.key==="Enter"){ ev.preventDefault(); addPoint(parseTime(this.value)); }
});
$("points-list").addEventListener("click",function(ev){
  var b=ev.target.closest ? ev.target.closest("[data-point]") : null;
  if(!b) return;
  state.points.splice(+b.dataset.point,1);
  $("point-msg").textContent="";
  plan();
});
function renderPoints(){
  var r=trimRange(), box=$("points-list");
  if(!state.points.length){
    box.innerHTML='<span style="color:var(--muted);font-size:14px">'+esc(t("pointsEmpty"))+"</span>";
    return;
  }
  box.innerHTML=state.points.map(function(p,i){
    var out = p<=r.start+0.05 || p>=r.end-0.05;
    return '<span class="point'+(out?" out":"")+'"'+(out?' title="'+esc(t("pointOut"))+'"':"")+">"+
      tcDec(p)+'<button data-point="'+i+'" aria-label="'+esc(t("removePoint"))+" "+tcDec(p)+'">×</button></span>';
  }).join("");
}

function setOverlap(v){ state.overlap=v; press("overlap-ctl","overlap",v); }
function setCrop(v){
  state.crop=v; press("crop-ctl","crop",v);
  $("crop-pos").hidden = v!=="916";
}
function setCropPos(v){ state.cropPos=v; press("crop-pos-ctl","pos",v); }
function setSpeed(v){ state.speed=v; press("speed-ctl","speed",v); }
function setFormat(v){ state.format=v; press("format-ctl","format",v); }
function setRes(v){ state.res=v; press("res-ctl","res",v); }
function setOutput(v){ state.output=v; press("output-ctl","output",v); }
function bindCtl(id, attr, fn){
  $$("button",$(id)).forEach(function(b){
    b.addEventListener("click",function(){ fn(b.dataset[attr]); plan(); });
  });
}
bindCtl("overlap-ctl","overlap",function(v){ setOverlap(+v); });
bindCtl("crop-ctl","crop",setCrop);
bindCtl("crop-pos-ctl","pos",setCropPos);
bindCtl("speed-ctl","speed",function(v){ setSpeed(+v); });
bindCtl("format-ctl","format",setFormat);
bindCtl("res-ctl","res",function(v){ setRes(+v); });
bindCtl("output-ctl","output",setOutput);
$("thumb-ctl").addEventListener("click",function(){
  state.thumbs=!state.thumbs;
  this.setAttribute("aria-pressed", state.thumbs ? "true" : "false");
  plan();
});

/* The frame after the 9:16 crop, in real pixels — the probe video gave us
   the source size, so no filter expressions are needed in the normal case. */
function frameDims(){
  var W=state.width, H=state.height;
  if(state.crop!=="916") return {w:W, h:H, x:0, y:0, crop:null};
  if(!W || !H)
    return {w:0, h:0, x:0, y:0, crop:"crop='trunc(min(iw,ih*9/16)/2)*2':'trunc(min(ih,iw*16/9)/2)*2'"};
  var cw, ch;
  if(W/H > 9/16){ ch=H-H%2; cw=Math.max(2,Math.floor(ch*9/16/2)*2); }
  else{
    cw=W-W%2; ch=Math.max(2,Math.floor(cw*16/9/2)*2);
    if(ch>H-H%2) ch=H-H%2;
  }
  if(cw>=W && ch>=H) return {w:W, h:H, x:0, y:0, crop:null};   /* already 9:16 */
  var x = state.cropPos==="left" ? 0
        : state.cropPos==="right" ? W-cw : Math.floor((W-cw)/2);
  var y = Math.floor((H-ch)/2);
  return {w:cw, h:ch, x:x, y:y, crop:"crop="+cw+":"+ch+":"+x+":"+y};
}
function videoFilters(withSpeed){
  var f=frameDims(), out=[];
  if(f.crop) out.push(f.crop);
  if(state.res && (!f.h || state.res<f.h)){
    out.push(f.w
      ? "scale="+Math.max(2,Math.round(f.w*state.res/f.h/2)*2)+":"+state.res
      : "scale=-2:"+state.res);
  }
  if(withSpeed && state.speed!==1) out.push("setpts=PTS/"+state.speed);
  return out;
}
/* Crop, speed, a smaller resolution or a real format change cannot be a
   stream copy — those parts are encoded again and come out as MP4. */
function needsEncode(){
  return videoFilters(true).length>0 ||
    (state.format==="mp4" && ["mp4","m4v"].indexOf(state.ext)<0);
}
function wantsVideo(){ return state.output!=="mp3"; }
function wantsMp3(){ return state.output!=="video"; }
function filesPerPart(){
  return (wantsVideo() ? (state.audio==="both"?2:1) : 0) +
         (wantsMp3()?1:0) + (state.thumbs?1:0);
}
function renderControlState(){
  var r=trimRange();
  $("trim-hint").textContent = isTrimmed()
    ? tf("trimHint",{dur:durText(r.end-r.start), range:tcDec(r.start)+" – "+tcDec(r.end)})
    : tf("trimHintNone",{dur:durText(state.duration)});
  $("trim-reset").hidden=!isTrimmed();
  renderPoints();
  $$("button",$("res-ctl")).forEach(function(b){
    b.disabled = !!(state.height && +b.dataset.res && +b.dataset.res>=state.height);
  });
  var mp3Only=!wantsVideo(), encode=wantsVideo() && needsEncode();
  $("fld-audio").classList.toggle("off", mp3Only);
  $$("button",$("audio-ctl")).forEach(function(b){ b.disabled=mp3Only; });
  $("audio-hint").textContent = mp3Only ? t("audioOffMp3") : "";
  $("fld-cut").classList.toggle("off", mp3Only || encode);
  $$("button",$("cut-ctl")).forEach(function(b){ b.disabled=mp3Only || encode; });
  $("cut-hint").textContent = mp3Only ? t("cutOffMp3") : (encode ? t("cutOffEncode") : "");
}

/* ---------- plan / timeline ---------- */
function segments(){
  var r=trimRange();
  if(!state.duration || r.end<=r.start) return [];
  var bounds;
  if(state.mode==="custom"){
    bounds=[r.start].concat(
      state.points.filter(function(p){ return p>r.start+0.05 && p<r.end-0.05; }),
      [r.end]);
  }else{
    var chunk = state.mode==="parts" ? (r.end-r.start)/state.parts : state.seconds;
    bounds=[r.start];
    var t=r.start;
    while(t < r.end-0.001 && bounds.length<501){
      var end=Math.min(r.end, t+chunk);
      if(r.end-end>0 && r.end-end<0.3) end=r.end;   /* absorb a sliver */
      bounds.push(end);
      t=end;
    }
  }
  var out=[];
  for(var i=0;i<bounds.length-1;i++){
    /* overlap: every part after the first starts a little earlier, so it
       repeats the tail of the previous one */
    var start = i ? Math.max(r.start, bounds[i]-state.overlap) : bounds[i];
    out.push({start:start, end:bounds[i+1], dur:bounds[i+1]-start,
              base:bounds[i], baseDur:bounds[i+1]-bounds[i]});
  }
  return out;
}
function outExt(){
  if(state.cut==="exact" || needsEncode() || state.format==="mp4") return "mp4";
  return ["mp4","mov","webm","mkv","m4v","avi"].indexOf(state.ext)>=0 ? state.ext : "mp4";
}
function cleanPrefix(){
  var p=$("prefix").value.replace(/[\\/:*?"<>|]+/g,"-").trim();
  return p||"video";
}
function plan(){
  if(!state.file) return;
  renderControlState();
  var segs=segments(), r=trimRange(), len=r.end-r.start;
  var files=segs.length*filesPerPart();
  var chunk=segs.length? segs[0].baseDur:0;
  var last=segs.length? segs[segs.length-1].baseDur:0;
  var shortLast = state.mode!=="custom" && segs.length>1 && last < chunk-0.05;

  $("parts-hint").textContent=tf("partsHint",{dur:durText(len/state.parts)});
  $("name-preview").textContent=cleanPrefix()+"_part-01"+
    (wantsVideo() ? (state.audio==="mute"?"-mute":"")+"."+outExt() : ".mp3");

  var sum = state.mode==="custom"
    ? tf("customSum",{parts:countText(segs.length,"part")})
    : tf("sumMain",{parts:countText(segs.length,"part"),dur:durText(chunk)});
  if(shortLast) sum+=tf("sumLast",{dur:durText(last)});
  if(isTrimmed()) sum+=tf("sumTrim",{range:tcDec(r.start)+" – "+tcDec(r.end)});
  if(state.overlap && segs.length>1) sum+=tf("sumOverlap",{n:num(state.overlap)});
  if(state.crop==="916" && wantsVideo()) sum+=" · 9:16";
  if(state.speed!==1) sum+=tf("sumSpeed",{x:num(state.speed)});
  sum+=tf("sumTotal",{files:countText(files,"file")});
  if(wantsVideo() && state.audio==="both") sum+=t("sumBoth");
  $("tl-sum").innerHTML=sum;

  var showText=segs.length<=14;
  $("tl").innerHTML=segs.map(function(s,i){
    var cls=(shortLast && i===segs.length-1)?"blk last-short":"blk";
    var inner=showText? "<b>"+num(i+1)+"</b><span>"+tc(s.base)+"</span>" : "";
    return '<div class="'+cls+'" style="flex:'+Math.max(s.baseDur,len*0.004)+'" title="'+esc(tf("part",{n:num(i+1)}))+' · '+tcDec(s.start)+' – '+tcDec(s.end)+'">'+inner+"</div>";
  }).join("");

  var step=Math.ceil(segs.length/8)||1, labels=[];
  segs.forEach(function(s,i){
    if(i%step===0) labels.push({t:s.base});
  });
  labels.push({t:r.end});
  $("tl-labels").innerHTML=labels.map(function(l){
    return '<span style="left:'+(len? ((l.t-r.start)/len*100):0)+'%">'+tc(l.t)+"</span>";
  }).join("");

  $("seg-summary").textContent=tf("segList",{n:num(segs.length)});
  $("segrows").innerHTML=segs.slice(0,120).map(function(s,i){
    var c=(shortLast && i===segs.length-1)?"var(--accent)":(i%2?"var(--seg-b)":"var(--seg-a)");
    return '<div class="segrow"><span class="sw" style="background:'+c+'"></span>'+
      "<b>"+esc(tf("part",{n:num(i+1)}))+'</b><span class="rg mono">'+tcDec(s.start)+" – "+tcDec(s.end)+"</span>"+
      '<span class="mono">'+shortDur(s.dur/state.speed)+"</span></div>";
  }).join("")+(segs.length>120? '<div class="segrow">'+esc(tf("moreParts",{n:num(segs.length-120)}))+"</div>":"");
  $("seg-details").open = segs.length<=12;

  var btn=$("run"), note=$("run-note");
  if(segs.length>200){
    btn.disabled=true;
    note.textContent=tf("tooMany",{n:num(segs.length)});
  } else {
    btn.disabled=state.running;
    note.textContent =
      (state.mode==="custom" && segs.length===1) ? t("customNoneNote")
      : (state.mode==="duration" && segs.length===1 && !isTrimmed()) ? t("onePartNote")
      : (wantsVideo() && needsEncode()) ? t("encodeRunNote")
      : (wantsVideo() && state.cut==="exact") ? t("exactNote") : "";
  }
  $("run-label").textContent=tf("runFiles",{files:countText(files,"file")});
}

/* ---------- ffmpeg ---------- */
function setProgress(title, status, frac){
  if(!state.running) return;   /* a cancelled run must not repaint a bar */
  if(typeof progressTool!=="undefined" && progressTool){
    toolSetProgress(progressTool, title, status, frac); return;
  }
  $("progress").classList.add("on");
  $("p-title").textContent=title;
  $("p-status").textContent=status||"";
  var bar=$("p-bar");
  if(frac==null){ bar.classList.add("indet"); $("p-pct").textContent=""; }
  else{
    bar.classList.remove("indet");
    var p=Math.round(Math.min(1,Math.max(0,frac))*100);
    $("p-fill").style.width=p+"%";
    $("p-pct").textContent=num(p)+"%";
  }
}
/* The FFmpeg core is loaded directly, with no wrapper library. The
   @ffmpeg/ffmpeg wrapper spawns a separate worker chunk file, which does
   not exist when this page is saved as a single HTML file -- the engine
   then never started and the spinner ran forever. Loading the core itself
   works hosted, downloaded, and from file:// alike. */
var CORE_BASES=[
  "https://cdn.jsdelivr.net/npm/@ffmpeg/core@0.12.6/dist/umd",
  "https://unpkg.com/@ffmpeg/core@0.12.6/dist/umd"
];
var WASM_BYTES=32129114;
var enginePromise=null;
function paint(){ return new Promise(function(r){ setTimeout(r,40); }); }
function cancelledError(){ var e=new Error(t("cancelled")); e._cancelled=true; return e; }
function engineError(){
  return new Error(t("engineError"));
}
function loadCoreScript(){
  if(window.createFFmpegCore) return Promise.resolve();
  var i=0;
  function attempt(){
    if(i>=CORE_BASES.length) throw engineError();
    var base=CORE_BASES[i++];
    return new Promise(function(resolve,reject){
      var el=document.createElement("script");
      var timer=setTimeout(function(){ el.remove(); reject(new Error("timeout")); },25000);
      el.onload=function(){ clearTimeout(timer);
        if(window.createFFmpegCore) resolve(); else reject(new Error("no core")); };
      el.onerror=function(){ clearTimeout(timer); el.remove(); reject(new Error("load failed")); };
      el.src=base+"/ffmpeg-core.js";
      document.head.appendChild(el);
    }).catch(attempt);
  }
  return attempt();
}
function fetchBytes(url,onProgress){
  var ctrl=("AbortController" in window) ? new AbortController() : null;
  var stall=null;
  function arm(){ if(!ctrl) return; clearTimeout(stall);
    stall=setTimeout(function(){ ctrl.abort(); },30000); }
  arm();
  return fetch(url, ctrl ? {signal:ctrl.signal} : undefined).then(function(res){
    if(!res.ok) throw new Error("HTTP "+res.status);
    if(!res.body || !res.body.getReader)
      return res.arrayBuffer().then(function(b){ return new Uint8Array(b); });
    var reader=res.body.getReader(), chunks=[], got=0;
    function step(){
      return reader.read().then(function(r){
        if(r.done){
          var out=new Uint8Array(got), o=0;
          chunks.forEach(function(c){ out.set(c,o); o+=c.length; });
          return out;
        }
        arm(); chunks.push(r.value); got+=r.value.length;
        if(onProgress) onProgress(got);
        return step();
      });
    }
    return step();
  }).then(function(b){ clearTimeout(stall); return b; },
          function(e){ clearTimeout(stall); throw e; });
}
function fetchWasm(){
  var i=0;
  function attempt(){
    if(i>=CORE_BASES.length) throw engineError();
    var base=CORE_BASES[i++];
    return fetchBytes(base+"/ffmpeg-core.wasm", function(got){
      setProgress(t("engineDownloading"),
        sizeText(got)+" / "+sizeText(WASM_BYTES)+" · "+t("engineFirst"),
        Math.min(1, got/WASM_BYTES));
    }).then(function(b){
      if(b.length<1000000) throw new Error("short download");
      return b;
    }).catch(function(){ return attempt(); });
  }
  return attempt();
}
function loadEngine(){
  if(ffmpegReady && ffmpeg) return Promise.resolve(ffmpeg);
  if(enginePromise) return enginePromise;
  setProgress(t("enginePreparing"),t("engineDownloadSize"),null);
  var p=loadCoreScript().then(fetchWasm).then(function(wasm){
    setProgress(t("engineStarting"),"",null);
    return paint().then(function(){ return window.createFFmpegCore({wasmBinary:wasm}); });
  }).then(function(core){
    core.setLogger(function(e){
      ffLogs.push(e.message); if(ffLogs.length>60) ffLogs.shift();
    });
    core.setProgress(function(e){
      if(state._onProgress) state._onProgress(e.progress);
    });
    ffmpeg={
      writeFile:function(n,d){ core.FS.writeFile(n,d); return Promise.resolve(); },
      readFile:function(n){ return Promise.resolve(core.FS.readFile(n)); },
      deleteFile:function(n){ try{ core.FS.unlink(n); }catch(e){} return Promise.resolve(); },
      exec:function(args){
        /* exec runs synchronously; let the progress bar paint first */
        return paint().then(function(){
          var code;
          try{ code=core.exec.apply(null,args); }
          finally{ try{ core.reset(); }catch(e){} }
          return typeof code==="number" ? code : core.ret;
        });
      }
    };
    ffmpegReady=true;
    if(enginePromise===p) enginePromise=null;
    return ffmpeg;
  }).catch(function(e){
    if(enginePromise===p) enginePromise=null;
    throw e;
  });
  enginePromise=p;
  return p;
}
function fileBytes(file){
  if(file.arrayBuffer)
    return file.arrayBuffer().then(function(b){ return new Uint8Array(b); });
  return new Promise(function(resolve,reject){
    var r=new FileReader();
    r.onload=function(){ resolve(new Uint8Array(r.result)); };
    r.onerror=function(){ reject(new Error(t("fileReadError"))); };
    r.readAsArrayBuffer(file);
  });
}

var MIME={mp4:"video/mp4",m4v:"video/mp4",mov:"video/quicktime",webm:"video/webm",mkv:"video/x-matroska",avi:"video/x-msvideo",mp3:"audio/mpeg",jpg:"image/jpeg"};

$("run").addEventListener("click",function(){
  if(state.running || !state.file) return;
  Promise.resolve().then(run).catch(function(err){
    if(err && err._cancelled) return;
    finishRun();
    $("err").classList.add("on");
    $("err-msg").textContent=(err && err.message) ? err.message
      : t("unknownError");
    $("err-log").textContent=ffLogs.slice(-25).join("\n");
    $("err").scrollIntoView({behavior:"smooth",block:"center"});
  });
});
$("cancel").addEventListener("click",function(){
  state.cancelled=true;
  state._runSeq=(state._runSeq||0)+1;
  finishRun();
});
function finishRun(){
  state.running=false; state._onProgress=null;
  $("progress").classList.remove("on");
  $("run").disabled=false;
}

function run(){
  var segs=segments();
  var variants = state.audio==="both" ? [false,true] : [state.audio==="mute"];
  /* settings are read once, so changing a control mid-run cannot mix them */
  var cfg={
    cut:state.cut, speed:state.speed, encode:needsEncode(),
    filters:videoFilters(true), thumbFilters:videoFilters(false), ext:outExt(),
    dims:frameDims(), res:state.res, url:state.url, duration:state.duration
  };
  var jobs=[];
  segs.forEach(function(s,i){
    if(wantsVideo()) variants.forEach(function(m){
      jobs.push({kind:"video", seg:s, i:i, mute:m});
    });
    if(wantsMp3()) jobs.push({kind:"mp3", seg:s, i:i});
    if(state.thumbs) jobs.push({kind:"thumb", seg:s, i:i});
  });
  var prefix=cleanPrefix();
  var inName="input."+(state.ext||"mp4");
  state.running=true; state.cancelled=false;
  var myRun=state._runSeq=(state._runSeq||0)+1;
  function alive(){ return myRun===state._runSeq && !state.cancelled; }
  $("err").classList.remove("on");
  $("run").disabled=true;
  ffLogs=[];

  function jobArgs(j, tmp){
    var s=j.seg, a;
    if(j.kind==="thumb"){
      /* Only a fallback now (see canvasThumb). -update writes the single
         image without an image-sequence pattern, and -nostats with a
         gentler quality keeps the wasm MJPEG encoder from crashing on
         large frames the way -q:v 3 did on a 1080x1920 video. */
      a=["-nostats","-ss", s.start.toFixed(3), "-i", inName, "-frames:v","1","-an","-sn"];
      if(cfg.thumbFilters.length) a=a.concat(["-vf", cfg.thumbFilters.join(",")]);
      return a.concat(["-q:v","8","-update","1", tmp]);
    }
    if(j.kind==="mp3"){
      /* -t before -i limits the source, so a speed change stays honest */
      a=["-ss", s.start.toFixed(3), "-t", s.dur.toFixed(3), "-i", inName, "-vn","-sn"];
      if(cfg.speed!==1) a=a.concat(["-af","atempo="+cfg.speed]);
      return a.concat(["-c:a","libmp3lame","-b:a","192k", tmp]);
    }
    if(cfg.encode || cfg.cut==="exact"){
      a=["-ss", s.start.toFixed(3), "-t", s.dur.toFixed(3), "-i", inName, "-sn"];
      if(cfg.filters.length) a=a.concat(["-vf", cfg.filters.join(",")]);
      if(!j.mute && cfg.speed!==1) a=a.concat(["-af","atempo="+cfg.speed]);
      a=a.concat(["-c:v","libx264","-preset","veryfast","-crf","23","-pix_fmt","yuv420p"]);
      a=a.concat(j.mute? ["-an"] : ["-c:a","aac","-b:a","128k"]);
    }else{
      a=["-ss", s.start.toFixed(3), "-i", inName, "-t", s.dur.toFixed(3), "-c","copy"];
      if(j.mute) a.push("-an");
      a=a.concat(["-avoid_negative_ts","make_zero"]);
    }
    if(cfg.ext==="mp4"||cfg.ext==="mov"||cfg.ext==="m4v") a=a.concat(["-movflags","+faststart"]);
    a.push(tmp);
    return a;
  }

  /* Thumbnails come from the browser's own video decoder, not FFmpeg:
     the wasm MJPEG encoder crashes with "memory access out of bounds"
     on large frames (a 1080x1920 Remotion video died right after the
     image2 pattern warning), which lost the whole split. Seeking a
     muted <video> and drawing it to a canvas is fast and cannot take
     the engine down. Returns null when the browser cannot decode the
     file, and the FFmpeg job above runs as the fallback. */
  var thumbVideo=null, thumbReady=null;
  function canvasThumb(seg){
    var d=cfg.dims;
    if(!cfg.url || !d.w || !d.h) return Promise.resolve(null);
    if(!thumbReady){
      thumbVideo=document.createElement("video");
      thumbVideo.muted=true; thumbVideo.playsInline=true;
      thumbVideo.preload="auto";
      thumbReady=new Promise(function(resolve){
        var done=false;
        function finish(ok){ if(!done){ done=true; resolve(ok); } }
        /* loadeddata, not metadata: the first frame must be drawable,
           and seeking to the 0 it already sits on may fire no event */
        thumbVideo.addEventListener("loadeddata",function(){
          finish(!!(thumbVideo.videoWidth && thumbVideo.videoHeight));
        });
        thumbVideo.addEventListener("error",function(){ finish(false); });
        setTimeout(function(){ finish(false); },10000);
        thumbVideo.src=cfg.url;
      });
    }
    return thumbReady.then(function(ok){
      if(!ok) return null;
      return new Promise(function(resolve){
        var v=thumbVideo, done=false;
        function finish(blob){
          if(done) return; done=true;
          v.removeEventListener("seeked",onSeeked);
          v.removeEventListener("error",onError);
          resolve(blob || null);
        }
        function onError(){ finish(null); }
        function onSeeked(){
          try{
            var w=d.w, h=d.h;
            if(cfg.res && cfg.res<h){
              w=Math.max(2,Math.round(w*cfg.res/h/2)*2); h=cfg.res;
            }
            var c=document.createElement("canvas");
            c.width=w; c.height=h;
            c.getContext("2d").drawImage(v, d.x, d.y, d.w, d.h, 0, 0, w, h);
            if(c.toBlob) c.toBlob(function(b){ finish(b && b.size ? b : null); },
                                   "image/jpeg", 0.9);
            else finish(null);
          }catch(e){ finish(null); }
        }
        v.addEventListener("seeked",onSeeked);
        v.addEventListener("error",onError);
        setTimeout(function(){ finish(null); },10000);
        /* stay a hair inside the file, so the last part still has a frame */
        var t=Math.max(0, Math.min(seg.start, Math.max(0,cfg.duration-0.1)));
        try{
          if(Math.abs(v.currentTime-t)<0.01 && v.readyState>=2) onSeeked();
          else v.currentTime=t;
        }catch(e){ finish(null); }
      });
    }).catch(function(){ return null; });
  }

  return loadEngine().then(function(ff){
    if(!alive()) throw cancelledError();
    setProgress(t("readingFile"), state.file.name, null);
    return fileBytes(state.file).then(function(data){
      return ff.writeFile(inName, data);
    }).then(function(){
      var out=[], idx=0;
      function next(){
        if(!alive()) throw cancelledError();
        if(idx>=jobs.length) return out;
        var j=jobs[idx];
        var ext = j.kind==="mp3" ? "mp3" : j.kind==="thumb" ? "jpg" : cfg.ext;
        var name=prefix+"_part-"+pad(j.i+1)+(j.mute?"-mute":"")+"."+ext;
        var tmp="out_"+idx+"."+ext;
        var what = j.kind==="mp3" ? t("kindMp3")
                 : j.kind==="thumb" ? t("kindThumb")
                 : variants.length>1 ? t(j.mute?"withoutSound":"withSound") : "";
        var label=tf("part",{n:num(j.i+1)})+"/"+num(segs.length)+(what? " · "+what : "");
        var statusText=label+"  ·  "+tcDec(j.seg.start)+" – "+tcDec(j.seg.end)+
          (j.kind==="video" && (cfg.encode || cfg.cut==="exact") ? "  ·  "+t("encodingWait") : "");
        setProgress(t("cutting"), statusText, idx/jobs.length);
        state._onProgress=function(p){
          if(isFinite(p)) setProgress(t("cutting"), statusText,
            (idx+Math.min(1,Math.max(0,p)))/jobs.length);
        };
        function ffmpegJob(){
          return ff.exec(jobArgs(j,tmp)).then(function(code){
            if(code!==0) throw new Error(
              j.kind==="mp3" ? t("mp3Error")
              : j.kind==="thumb" ? tf("thumbError",{n:num(j.i+1)})
              : (cfg.encode || cfg.cut==="exact") ? tf("encodeError",{n:num(j.i+1)})
              : tf("ffmpegStopped",{n:num(j.i+1)}));
            return ff.readFile(tmp);
          }).then(function(data){
            var blob=new Blob([data],{type:MIME[ext]||"video/mp4"});
            return ff.deleteFile(tmp).catch(function(){}).then(function(){ return blob; });
          });
        }
        var produced = j.kind==="thumb"
          ? canvasThumb(j.seg).then(function(blob){ return blob || ffmpegJob(); })
          : ffmpegJob();
        return produced.then(function(blob){
          state._onProgress=null;
          out.push({i:j.i, kind:j.kind, mute:!!j.mute, seg:j.seg, name:name, blob:blob,
                    url:URL.createObjectURL(blob), outDur:j.seg.dur/cfg.speed});
        },function(e){ state._onProgress=null; throw e; })
        .then(function(){ idx++; return next(); });
      }
      return next();
    }).then(function(out){
      return ff.deleteFile(inName).catch(function(){}).then(function(){ return out; });
    });
  }).then(function(out){
    clearPendingDownload();
    state.results.forEach(function(r){ URL.revokeObjectURL(r.url); });
    state.results=out;
    finishRun();
    renderResults();
    go("results");
  });
}

/* ---------- results ---------- */
function renderResults(){
  var r=state.results;
  $("res-empty").hidden = r.length>0;
  $("res-main").hidden = r.length===0;
  $("tab-results").classList.toggle("has", r.length>0);
  if(!r.length){ $("parts").innerHTML=""; return; }
  var parts=Math.max.apply(null,r.map(function(x){return x.i}))+1;
  var total=r.reduce(function(a,x){return a+x.blob.size},0);
  $("res-title").textContent=tf("partsReady",{parts:countText(parts,"part")});
  $("res-sub").textContent=tf("resSub",{name:state.file.name,files:countText(r.length,"file"),size:sizeText(total)});
  $("parts").innerHTML=r.map(function(x,k){
    var media = x.kind==="thumb"
      ? '<img src="'+x.url+'" alt="'+esc(t("kindThumb"))+" — "+esc(tf("part",{n:num(x.i+1)}))+'" />'
      : x.kind==="mp3"
      ? '<div class="audio-box"><span class="ic" aria-hidden="true"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/></svg></span>'+
        '<audio controls preload="metadata" src="'+x.url+'"></audio></div>'
      : '<video controls playsinline preload="metadata" src="'+x.url+'"></video>';
    var badge = x.kind==="mp3" ? '<span class="badge">'+esc(t("kindMp3"))+'</span>'
      : x.kind==="thumb" ? '<span class="badge">'+esc(t("kindThumb"))+'</span>'
      : x.mute ? '<span class="badge mute">'+esc(t("withoutSound"))+'</span>'
      : '<span class="badge">'+esc(t("withSound"))+'</span>';
    var meta = x.kind==="thumb"
      ? '<span class="mono">'+tcDec(x.seg.start)+'</span><span>·</span><span>'+sizeText(x.blob.size)+"</span>"
      : '<span class="mono">'+tcDec(x.seg.start)+" – "+tcDec(x.seg.end)+'</span><span>·</span><span>'+
        durText(x.outDur||x.seg.dur)+'</span><span>·</span><span>'+sizeText(x.blob.size)+"</span>";
    return '<article class="part">'+
      '<div class="v">'+media+"</div>"+
      '<div class="in"><div class="t"><h3>'+esc(tf("part",{n:num(x.i+1)}))+"</h3>"+badge+"</div>"+
      '<p class="m">'+meta+"</p>"+
      '<button class="btn btn-dark btn-sm dl" data-dl="'+k+'">'+esc(t("download"))+'</button>'+
      '<p class="fn" title="'+esc(x.name)+'">'+esc(x.name)+"</p>"+
      "</div></article>";
  }).join("");
  $$("[data-dl]").forEach(function(b){
    b.addEventListener("click",function(){
      var x=state.results[+b.dataset.dl];
      if(x) openDownload({kind:"clip", item:x});
    });
  });
}
function save(url,name){
  var a=document.createElement("a");
  a.href=url; a.download=name;
  document.body.appendChild(a); a.click(); a.remove();
}
/* Minimal ZIP writer (store method — video is already compressed) */
var CRC_TABLE=null;
function crc32(bytes){
  if(!CRC_TABLE){
    CRC_TABLE=[];
    for(var n=0;n<256;n++){
      var c=n;
      for(var k=0;k<8;k++) c=(c&1)? (0xEDB88320^(c>>>1)) : (c>>>1);
      CRC_TABLE[n]=c>>>0;
    }
  }
  var crc=0xFFFFFFFF;
  for(var i=0;i<bytes.length;i++) crc=CRC_TABLE[(crc^bytes[i])&0xFF]^(crc>>>8);
  return (crc^0xFFFFFFFF)>>>0;
}
function makeZip(items, onProgress){
  var enc=new TextEncoder(), parts=[], central=[], offset=0, idx=0;
  var now=new Date();
  var dosTime=((now.getHours()&31)<<11)|((now.getMinutes()&63)<<5)|((Math.floor(now.getSeconds()/2))&31);
  var dosDate=(((Math.max(1980,now.getFullYear())-1980)&127)<<9)|(((now.getMonth()+1)&15)<<5)|(now.getDate()&31);
  function next(){
    if(idx>=items.length){
      var centralSize=0;
      central.forEach(function(c){ centralSize+=c.length; });
      var end=new DataView(new ArrayBuffer(22));
      end.setUint32(0,0x06054b50,true);
      end.setUint16(8,items.length,true);
      end.setUint16(10,items.length,true);
      end.setUint32(12,centralSize,true);
      end.setUint32(16,offset,true);
      return new Blob(parts.concat(central,[end.buffer]),{type:"application/zip"});
    }
    var item=items[idx];
    if(item.blob.size>0xFFFFFFFF) throw new Error("file too large for zip");
    return item.blob.arrayBuffer().then(function(buf){
      var crc=crc32(new Uint8Array(buf));
      var name=enc.encode(item.name), size=item.blob.size;
      var h=new DataView(new ArrayBuffer(30));
      h.setUint32(0,0x04034b50,true); h.setUint16(4,20,true);
      h.setUint16(6,0x0800,true);     h.setUint16(8,0,true);
      h.setUint16(10,dosTime,true);   h.setUint16(12,dosDate,true);
      h.setUint32(14,crc,true);       h.setUint32(18,size,true);
      h.setUint32(22,size,true);      h.setUint16(26,name.length,true);
      var c=new DataView(new ArrayBuffer(46));
      c.setUint32(0,0x02014b50,true); c.setUint16(4,20,true); c.setUint16(6,20,true);
      c.setUint16(8,0x0800,true);     c.setUint16(10,0,true);
      c.setUint16(12,dosTime,true);   c.setUint16(14,dosDate,true);
      c.setUint32(16,crc,true);       c.setUint32(20,size,true);
      c.setUint32(24,size,true);      c.setUint16(28,name.length,true);
      c.setUint32(42,offset,true);
      var centralEntry=new Uint8Array(46+name.length);
      centralEntry.set(new Uint8Array(c.buffer),0);
      centralEntry.set(name,46);
      central.push(centralEntry);
      parts.push(h.buffer, name, item.blob);
      offset+=30+name.length+size;
      idx++;
      if(onProgress) onProgress(idx/items.length);
      return next();
    });
  }
  return Promise.resolve().then(next);
}
$("zip").addEventListener("click",function(){
  if(!state.results.length) return;
  openDownload({kind:"zip", items:state.results.slice()});
});

/* ---------- download page (wait + ads) ---------- */
/* AdSense: after approval, paste the publisher ID and the three ad-unit
   slot IDs here — the placeholders on the download page are then replaced
   with live responsive units automatically. Example:
   client:"ca-pub-1234567890123456", slots:{top:"1111111111",side:"2222222222",bottom:"3333333333"} */
var ADSENSE={ client:"", slots:{ top:"", side:"", bottom:"" } };
var DL_WAIT=5; /* seconds the user waits on the download page */
var pendingDl=null, dlTimer=null, dlSeq=0, adsStarted=false;

function initAds(){
  if(adsStarted || !ADSENSE.client) return;
  adsStarted=true;
  var sc=document.createElement("script");
  sc.async=true; sc.crossOrigin="anonymous";
  sc.src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client="+
    encodeURIComponent(ADSENSE.client);
  document.head.appendChild(sc);
  $$(".ad-slot").forEach(function(box){
    var slot=ADSENSE.slots[box.dataset.ad];
    if(!slot) return;
    var ph=box.querySelector(".ad-ph");
    var ins=document.createElement("ins");
    ins.className="adsbygoogle";
    ins.setAttribute("data-ad-client", ADSENSE.client);
    ins.setAttribute("data-ad-slot", slot);
    ins.setAttribute("data-ad-format","auto");
    ins.setAttribute("data-full-width-responsive","true");
    if(ph) box.replaceChild(ins, ph); else box.appendChild(ins);
    try{ (window.adsbygoogle=window.adsbygoogle||[]).push({}); }catch(e){}
  });
}
function clearPendingDownload(){
  dlSeq++;
  if(dlTimer){ clearInterval(dlTimer); dlTimer=null; }
  if(pendingDl && pendingDl.zipUrl) URL.revokeObjectURL(pendingDl.zipUrl);
  pendingDl=null;
  var v=$("dl-video");
  if(v && v.getAttribute("src")){ v.pause(); v.removeAttribute("src"); v.load(); }
  var au=$("dl-audio");
  if(au && au.getAttribute("src")){ au.pause(); au.removeAttribute("src"); au.load(); }
  var img=$("dl-image");
  if(img) img.removeAttribute("src");
  $("dl-empty").hidden=false; $("dl-main").hidden=true;
}
function openDownload(job){
  clearPendingDownload();
  var seq=dlSeq;
  pendingDl={
    kind:job.kind, item:job.item||null, items:job.items||null, back:job.back||"results",
    zipName: job.kind==="zip" ? (job.zipName || cleanPrefix()+"_parts.zip") : null,
    backTool: job.backTool||null,
    zipUrl:null, zipFrac:0, zipDone:job.kind!=="zip",
    frac:0, remaining:DL_WAIT, countDone:false,
    ready:false, failed:false, started:false
  };
  $("dl-empty").hidden=true; $("dl-main").hidden=false;
  renderDownload();
  go("download");
  /* ads only initialise once the page is actually visible */
  requestAnimationFrame(function(){ requestAnimationFrame(initAds); });

  var t0=Date.now();
  dlTimer=setInterval(function(){
    if(seq!==dlSeq || !pendingDl) return;
    var el=(Date.now()-t0)/1000;
    pendingDl.frac=Math.min(1, el/DL_WAIT);
    pendingDl.remaining=Math.max(0, Math.ceil(DL_WAIT-el));
    if(pendingDl.frac>=1){
      pendingDl.countDone=true;
      clearInterval(dlTimer); dlTimer=null;
    }
    updateDownloadProgress();
    maybeFinishDownload();
  },100);

  if(job.kind==="zip"){
    state.zipping=true;
    makeZip(pendingDl.items,function(f){
      if(seq!==dlSeq || !pendingDl) return;
      pendingDl.zipFrac=f; updateDownloadProgress();
    }).then(function(blob){
      if(seq!==dlSeq || !pendingDl) return;
      pendingDl.zipUrl=URL.createObjectURL(blob);
      pendingDl.zipDone=true;
      maybeFinishDownload();
    }).catch(function(){
      if(seq!==dlSeq || !pendingDl) return;
      pendingDl.failed=true; renderDownload();
    }).then(function(){ state.zipping=false; });
  }
}
function maybeFinishDownload(){
  var d=pendingDl;
  if(!d || d.ready || d.failed) return;
  if(d.countDone && d.zipDone){ d.ready=true; renderDownload(); }
}
function dlOverall(){
  var d=pendingDl;
  if(d.ready) return 1;
  return d.kind==="zip" ? d.frac*.55 + d.zipFrac*.45 : d.frac;
}
function renderDownload(){
  var d=pendingDl; if(!d) return;
  $("dl-panel").classList.toggle("ready", d.ready);
  var fileKind = d.kind==="clip" && d.item ? d.item.kind : null;
  var toolItem = d.kind==="clip" && d.item && d.item.tool ? d.item : null;
  $("dl-back-label").textContent = toolItem
    ? tt("backTo",{name:tt(toolItem.tool+"Name")})
    : d.backTool ? tt("backTo",{name:tt(d.backTool+"Name")}) : tt("backToParts");
  $("dl-kind").textContent = d.kind==="zip" ? t("dlZipKind")
    : toolItem ? tt(toolItem.tool+"Name")
    : t(fileKind==="mp3" ? "dlMp3Kind" : fileKind==="thumb" ? "dlThumbKind" : "dlClipKind");
  $("dl-title").textContent=d.ready ? t("dlReadyTitle")
    : t(d.kind==="zip" ? "dlWaitZip" : fileKind==="video" || !fileKind ? "dlWaitClip" : "dlWaitFile");
  $("dl-sub").textContent=t(d.ready ? "dlSubReady"
    : fileKind && fileKind!=="video" ? "dlSubWaitFile" : "dlSubWait");
  var v=$("dl-video"), img=$("dl-image"), au=$("dl-audio");
  v.hidden=true; img.hidden=true; $("dl-audio-visual").hidden=true;
  if(d.kind==="clip"){
    var x=d.item;
    $("dl-zip-visual").hidden=true;
    if(x.kind==="thumb" || x.kind==="gif" || x.kind==="image"){
      img.hidden=false;
      if(img.getAttribute("src")!==x.url) img.src=x.url;
      img.alt = x.kind==="gif" ? tt("gifName") : x.kind==="image" ? tt(x.tool+"Name")
              : t("kindThumb")+" — "+tf("part",{n:num(x.i+1)});
    }else if(x.kind==="mp3" || x.kind==="audio"){
      $("dl-audio-visual").hidden=false;
      if(au.getAttribute("src")!==x.url) au.src=x.url;
    }else if(x.kind==="file"){
      /* MKV / AVI the browser cannot play: a file card, not a black box */
      $("dl-zip-visual").hidden=false;
      $("dl-file-badge").textContent=x.ext.toUpperCase();
    }else{
      v.hidden=false;
      if(v.getAttribute("src")!==x.url) v.src=x.url;
    }
    $("dl-name").textContent=x.name;
    $("dl-meta").textContent = x.tool ? toolMetaText(x)
      : tf("part",{n:num(x.i+1)})+" · "+
      (x.kind==="mp3" ? t("kindMp3") : x.kind==="thumb" ? t("kindThumb")
        : t(x.mute?"withoutSound":"withSound"))+" · "+
      (x.kind==="thumb" ? tcDec(x.seg.start)
        : tcDec(x.seg.start)+" – "+tcDec(x.seg.end)+" · "+durText(x.outDur||x.seg.dur))+
      " · "+sizeText(x.blob.size);
  }else{
    $("dl-zip-visual").hidden=false;
    $("dl-file-badge").textContent="ZIP";
    var total=d.items.reduce(function(a,x){return a+x.blob.size},0);
    $("dl-name").textContent=d.zipName;
    $("dl-meta").textContent=tf("dlZipMeta",{files:countText(d.items.length,"file"),size:sizeText(total)});
  }
  updateDownloadProgress();
}
function updateDownloadProgress(){
  var d=pendingDl; if(!d) return;
  var f=dlOverall();
  $("dl-ring-fill").style.strokeDashoffset=String(213.6*(1-f));
  $("dl-bar-fill").style.width=(f*100)+"%";
  $("dl-count").hidden=d.ready;
  $("dl-tick").hidden=!d.ready;
  $("dl-count").textContent=num(d.remaining);
  var status, label;
  if(d.failed){ status=t("zipFailed"); label=t("zipFailed"); }
  else if(d.ready){ status=t("dlReadyStatus"); label=t("dlStart"); }
  else if(d.countDone && !d.zipDone){
    status=t("zipMaking")+" "+num(Math.round(d.zipFrac*100))+"%";
    label=t("zipMaking");
  }else{
    status=tf("dlCountdown",{n:num(d.remaining)});
    label=tf("dlWaitBtn",{n:num(d.remaining)});
  }
  if($("dl-status").textContent!==status) $("dl-status").textContent=status;
  $("dl-btn-label").textContent=label;
  $("dl-start").disabled=!d.ready;
  $("dl-note").textContent=d.started ? t("dlStarted")
    : t(d.ready ? "dlNoteReady" : "dlNoteWait");
  var lis=$$("#dl-steps li");
  var stage=d.ready ? 3 : (f<.34 ? 0 : (f<.92 ? 1 : 2));
  lis.forEach(function(li,i){
    li.classList.toggle("done", i<stage);
    li.classList.toggle("active", i===stage && !d.ready && !d.failed);
  });
}
$("dl-back").addEventListener("click",function(){
  go(pendingDl && pendingDl.back ? pendingDl.back : "results");
});
$("dl-start").addEventListener("click",function(){
  var d=pendingDl;
  if(!d || !d.ready) return;
  if(d.kind==="clip") save(d.item.url, d.item.name);
  else if(d.zipUrl) save(d.zipUrl, d.zipName);
  d.started=true;
  updateDownloadProgress();
});

$("again").addEventListener("click",function(){ go("home"); fileInput.click(); });

/* ---------- more tools: compressor, GIF maker, audio cutter, converter ----------
   The four tools share the splitter's FFmpeg engine, progress bar and
   download page. Each keeps its own file and settings, and the pages are
   rendered from the copy below so all three languages stay in one place. */
var TT={
bn:{
  tools:"টুলসমূহ",
  toolsTitle:"এক জায়গায় সব টুল",
  toolsSub:"স্প্লিটের পাশাপাশি ভিডিও ছোট করা, GIF বানানো, অডিও কাটা আর ফরম্যাট বদল — সবই ফ্রি, ব্রাউজারেই, ফাইল আপলোড ছাড়া।",
  splitName:"ভিডিও স্প্লিটার",
  splitShort:"লম্বা ভিডিওকে ১০ সেকেন্ড, ৩০ সেকেন্ড — যেকোনো ডিউরেশনের সমান অংশে ভাগ করুন, শব্দসহ বা শব্দ ছাড়া।",
  compressName:"ভিডিও কমপ্রেসর",
  compressShort:"কোয়ালিটি আর রেজোলিউশন বেছে ভিডিওর ফাইলের মাপ কমান — হোয়াটসঅ্যাপে পাঠানো বা আপলোডের জন্য।",
  gifName:"GIF মেকার",
  gifShort:"ভিডিওর পছন্দের অংশটুকু থেকে অ্যানিমেটেড GIF বানান, প্রস্থ আর ফ্রেম রেট নিজের মতো করে।",
  audioName:"অডিও কাটার",
  audioShort:"গান, ভয়েস বা ভিডিওর শব্দ থেকে দরকারি অংশটুকু কেটে MP3 হিসেবে নিন।",
  convertName:"ফরম্যাট কনভার্টার",
  convertShort:"MP4, WebM, MKV, MOV, AVI থেকে MP3, WAV পর্যন্ত — এক ফরম্যাট থেকে আরেক ফরম্যাটে বদলান।",
  freeLocal:"ফ্রি · ব্রাউজারেই চলে · আপলোড ছাড়া",
  dropVideo:"ভিডিও ফাইল এখানে টেনে আনুন",
  dropMedia:"ফাইল এখানে টেনে আনুন",
  dropSub:"অথবা ফোন / কম্পিউটার থেকে বেছে নিন",
  chooseFile:"ফাইল বেছে নিন",
  changeFile:"অন্য ফাইল নিন",
  duration:"ডিউরেশন", resolution:"রেজোলিউশন", fileSize:"ফাইলের মাপ", format:"ফরম্যাট",
  noPreview:"ব্রাউজারে এই ফরম্যাটের প্রিভিউ দেখা যায় না, তবে কাজ করা যাবে।",
  largeWarn:"ফাইলটা বড় ({size})। ব্রাউজারে এনকোডে অনেক সময় লাগতে পারে বা মেমরি ফুরিয়ে যেতে পারে — পেজটা খোলা রাখুন।",
  howTitle:"কীভাবে কাজ করে",
  step1T:"ফাইল দিন",
  step1P:"ফোন বা কম্পিউটার থেকে ফাইল বেছে নিন বা পেজে টেনে আনুন। ফাইলটা ডিভাইস ছেড়ে কোথাও যাবে না।",
  step2T:"সেটিংস ঠিক করুন",
  step3T:"ডাউনলোড করুন",
  step3P:"তৈরি ফাইলটা চালিয়ে দেখুন, তারপর ডাউনলোড পেজ থেকে নামিয়ে নিন।",
  localT:"ফাইল আপনার ডিভাইসেই থাকে।",
  localP:"পুরো কাজটা ব্রাউজারের ভেতরে FFmpeg দিয়ে হয় — কোনো সার্ভারে আপলোড হয় না, অ্যাকাউন্টও লাগে না।",
  cancel:"বাতিল করুন", technical:"কারিগরি বিবরণ",
  resultReady:"তৈরি হয়ে গেছে", download:"ডাউনলোড করুন", another:"আরেকটা ফাইল",
  invalidVideo:"এই টুলে ভিডিও ফাইল লাগবে — MP4, MOV, WebM, MKV, AVI বা M4V দিয়ে আবার চেষ্টা করুন।",
  invalidMedia:"এই ফাইলটা চেনা গেল না। ভিডিও বা অডিও ফাইল দিয়ে আবার চেষ্টা করুন।",
  noAudio:"এই ফাইলে কোনো অডিও পাওয়া গেল না, তাই অডিও বের করা যাচ্ছে না।",
  rangeBad:"শেষের সময়টা শুরুর পরে হতে হবে।",
  start:"শুরু", end:"শেষ", now:"এখনকার সময়",
  rangeHint:"{range} · মোট {dur}",
  timeHelp:"সময় লিখুন 0:30 বা 90 — দুভাবেই চলবে। ফাইলটা চালিয়ে “এখনকার সময়” চাপলেও সেই জায়গাটাই বসবে।",
  backTo:"{name} পেজে ফিরে যান",
  backToParts:"সব অংশে ফিরে যান",
  encodeNote:"আবার এনকোড হবে — লম্বা বা বড় ফাইলে সময় লাগতে পারে, পেজটা খোলা রাখুন।",
  compressSub:"ভিডিওটা আবার এনকোড করে ফাইলের মাপ কমানো হয়। মাত্রা যত বেশি, ফাইল তত ছোট — তবে কোয়ালিটিও তত কমবে। তৈরি হলে আগের আর পরের মাপ পাশাপাশি দেখতে পাবেন।",
  compressStep2:"কমপ্রেসনের মাত্রা আর রেজোলিউশন বেছে নিন। হোয়াটসঅ্যাপ বা মেসেঞ্জারে পাঠাতে 720p আর ভারসাম্যপূর্ণ মাত্রাই সাধারণত যথেষ্ট।",
  quality:"কমপ্রেসনের মাত্রা",
  qLight:"হালকা", qLightSub:"কোয়ালিটি প্রায় আসলের মতো, মাপ কিছুটা কমবে",
  qBalanced:"ভারসাম্যপূর্ণ", qBalancedSub:"বেশিরভাগ কাজের জন্য ঠিক — মাপও কমবে, ছবিও ভালো থাকবে",
  qSmall:"ছোট ফাইল", qSmallSub:"শেয়ার করার জন্য, ছবি একটু নরম হয়ে যাবে",
  qTiny:"অতি ছোট", qTinySub:"সবচেয়ে ছোট মাপ, কোয়ালিটি চোখে পড়ার মতো কমবে",
  original:"আসল",
  compressResHelp:"রেজোলিউশন কমালে ফাইল আরও ছোট হবে। আসলের চেয়ে বড় করা হয় না।",
  compressRun:"কমপ্রেস করুন", compressWorking:"কমপ্রেস হচ্ছে…",
  compressError:"কমপ্রেস করা গেল না",
  compressFailed:"কমপ্রেস করতে গিয়ে FFmpeg থেমে গেছে। কম রেজোলিউশনে বা ছোট ফাইল দিয়ে আবার চেষ্টা করুন।",
  before:"আগের মাপ", after:"নতুন মাপ",
  saved:"{p}% ছোট হয়েছে",
  grew:"ফাইলটা ছোট হয়নি — আসলটাই আগে থেকে ভালোভাবে কমপ্রেস করা ছিল। আরও বেশি মাত্রা বা কম রেজোলিউশন বেছে দেখুন।",
  compressSummary:"{size} · {res} · MP4 হয়ে বেরোবে",
  gifSub:"ভিডিওর কোন অংশটুকু GIF হবে সেটা ঠিক করুন, প্রস্থ আর ফ্রেম রেট বেছে নিন। GIF-টা নিজে থেকেই বারবার চলবে — চ্যাট, পোস্ট বা ওয়েবসাইটের জন্য তৈরি।",
  gifStep2:"শুরু আর শেষের সময় দিন, তারপর প্রস্থ আর ফ্রেম রেট বেছে নিন। ছোট অংশ আর কম FPS-এ ফাইল ছোট থাকে।",
  gifRange:"GIF-এর অংশ", length:"দৈর্ঘ্য",
  width:"প্রস্থ", fps:"ফ্রেম রেট",
  gifHelp:"প্রস্থ আর FPS বাড়ালে GIF পরিষ্কার ও মসৃণ হবে, কিন্তু ফাইল অনেক বড় হবে। শব্দ GIF-এ থাকে না।",
  gifMax:"GIF সর্বোচ্চ {n} সেকেন্ডের হতে পারে — অংশটা একটু ছোট করুন।",
  gifRun:"GIF তৈরি করুন", gifWorking:"GIF তৈরি হচ্ছে…",
  gifError:"GIF তৈরি করা গেল না",
  gifFailed:"GIF বানাতে গিয়ে FFmpeg থেমে গেছে। ছোট অংশ, কম প্রস্থ বা কম FPS দিয়ে আবার চেষ্টা করুন।",
  gifSummary:"{dur} · {w} · {fps} FPS",
  gifOrigWidth:"আসল প্রস্থ",
  audioSub:"গান বা ভয়েসের দরকারি অংশটুকু কেটে নিন, কিংবা ভিডিও থেকে শব্দ আলাদা করুন। শুরু-শেষ ঠিক করলেই পরিষ্কার MP3 ফাইল তৈরি হবে।",
  audioStep2:"কোন সময় থেকে কোন সময় পর্যন্ত রাখবেন সেটা দিন, তারপর MP3-র কোয়ালিটি বেছে নিন।",
  audioRange:"কোন অংশটা রাখবেন?",
  fullFile:"পুরো ফাইল",
  bitrate:"MP3 কোয়ালিটি",
  audioHelp:"192 kbps বেশিরভাগ কাজের জন্য যথেষ্ট। 320 kbps সবচেয়ে পরিষ্কার, তবে ফাইল বড় হবে।",
  audioRun:"MP3 কাটুন", audioWorking:"অডিও কাটা হচ্ছে…",
  audioError:"অডিও কাটা গেল না",
  audioFailed:"অডিও কাটতে গিয়ে FFmpeg থেমে গেছে। অন্য একটা ফাইল দিয়ে আবার চেষ্টা করুন।",
  audioSummary:"{dur} · MP3 · {b} kbps",
  convertSub:"যে ফরম্যাটে আছে, সেখান থেকে দরকারি ফরম্যাটে বদলে নিন — WebM থেকে MP4, ভিডিও থেকে MP3, WAV থেকে ছোট MP3, সবই এখানে।",
  convertStep2:"কোন ফরম্যাটে বদলাবেন সেটা বেছে নিন। ভিডিও থেকে অডিও ফরম্যাট নিলে শুধু শব্দটাই থাকবে।",
  convertTo:"কোন ফরম্যাটে বদলাবেন?",
  videoFormats:"ভিডিও ফরম্যাট", audioFormats:"শুধু অডিও",
  convertVideoHelp:"WebM আর AVI-তে আবার এনকোড লাগে বলে সময় বেশি লাগতে পারে। MKV-তে সাধারণত কোয়ালিটি একদম না বদলেই কয়েক সেকেন্ডে হয়ে যায়।",
  convertAudioHelp:"WAV আর FLAC বড় ফাইল দেয়; MP3 আর M4A ছোট আর প্রায় সব জায়গায় চলে।",
  convertRun:"{fmt} ফরম্যাটে কনভার্ট করুন", convertWorking:"কনভার্ট হচ্ছে…",
  convertError:"কনভার্ট করা গেল না",
  convertFailed:"কনভার্ট করতে গিয়ে FFmpeg থেমে গেছে। অন্য ফরম্যাটে বা ছোট ফাইল দিয়ে আবার চেষ্টা করুন।",
  audioOnly:"শুধু শব্দ থাকবে, ভিডিও থাকবে না",
  sameFormat:"আসল ফরম্যাটই — নতুন করে এনকোড হয়ে পরিষ্কার কপি তৈরি হবে"
},
en:{
  tools:"Tools",
  toolsTitle:"All the tools, in one place",
  toolsSub:"Alongside the splitter: shrink a video, make a GIF, cut audio and convert formats — all free, in your browser, with no upload.",
  splitName:"Video Splitter",
  splitShort:"Split a long video into equal 10 second, 30 second or any-duration parts, with or without sound.",
  compressName:"Video Compressor",
  compressShort:"Reduce a video's file size with quality and resolution choices — for WhatsApp, sharing or uploading.",
  gifName:"GIF Maker",
  gifShort:"Make an animated GIF from the part of a video you choose, with your own width and frame rate.",
  audioName:"Audio Cutter",
  audioShort:"Cut the part you need from a song, a voice recording or a video's sound, and save it as MP3.",
  convertName:"Format Converter",
  convertShort:"MP4, WebM, MKV, MOV and AVI through to MP3 and WAV — convert from one format to another.",
  freeLocal:"Free · Runs in your browser · No upload",
  dropVideo:"Drag a video file here",
  dropMedia:"Drag a file here",
  dropSub:"or choose one from your phone / computer",
  chooseFile:"Choose a file",
  changeFile:"Choose another file",
  duration:"Duration", resolution:"Resolution", fileSize:"File size", format:"Format",
  noPreview:"The browser cannot preview this format, but the tool will still work.",
  largeWarn:"This is a large file ({size}). Encoding in the browser may take a long time or run out of memory — keep this page open.",
  howTitle:"How it works",
  step1T:"Add your file",
  step1P:"Choose a file from your phone or computer, or drag it onto the page. It never leaves your device.",
  step2T:"Choose the settings",
  step3T:"Download",
  step3P:"Play the finished file to check it, then download it from the download page.",
  localT:"Your file stays on your device.",
  localP:"Everything runs inside the browser with FFmpeg — nothing is uploaded to a server, and no account is needed.",
  cancel:"Cancel", technical:"Technical details",
  resultReady:"Ready", download:"Download", another:"Another file",
  invalidVideo:"This tool needs a video file — try again with MP4, MOV, WebM, MKV, AVI or M4V.",
  invalidMedia:"That file was not recognised. Try again with a video or audio file.",
  noAudio:"No audio was found in this file, so there is no sound to extract.",
  rangeBad:"The end time must come after the start.",
  start:"Start", end:"End", now:"Current time",
  rangeHint:"{range} · {dur} in total",
  timeHelp:"Type a time as 0:30 or 90 — both work. Or play the file and press “Current time” to use that moment.",
  backTo:"Back to {name}",
  backToParts:"Back to all parts",
  encodeNote:"This re-encodes the file — a long or large file can take a while, keep this page open.",
  compressSub:"The video is encoded again at a lower bitrate to shrink the file. The stronger the setting, the smaller the file — and the more quality you give up. When it is done you will see the before and after sizes side by side.",
  compressStep2:"Pick how much to compress and a resolution. For WhatsApp or Messenger, 720p at the balanced setting is usually plenty.",
  quality:"How much to compress",
  qLight:"Light", qLightSub:"Quality stays close to the original, size drops a little",
  qBalanced:"Balanced", qBalancedSub:"Right for most things — smaller file, picture still looks good",
  qSmall:"Small file", qSmallSub:"For sharing; the picture softens a little",
  qTiny:"Smallest", qTinySub:"The smallest size, with a visible drop in quality",
  original:"Original",
  compressResHelp:"A lower resolution makes the file smaller still. It is never enlarged beyond the original.",
  compressRun:"Compress video", compressWorking:"Compressing…",
  compressError:"Could not compress",
  compressFailed:"FFmpeg stopped while compressing. Try a lower resolution or a smaller file.",
  before:"Before", after:"After",
  saved:"{p}% smaller",
  grew:"The file did not get smaller — the original was already well compressed. Try a stronger setting or a lower resolution.",
  compressSummary:"{size} · {res} · comes out as MP4",
  gifSub:"Choose the moment of the video that becomes the GIF, then its width and frame rate. The GIF loops by itself — ready for chats, posts or a website.",
  gifStep2:"Set the start and end times, then the width and frame rate. A shorter clip and fewer frames keep the file small.",
  gifRange:"The GIF clip", length:"Length",
  width:"Width", fps:"Frame rate",
  gifHelp:"More width and more FPS make a clearer, smoother GIF, but a much bigger file. A GIF carries no sound.",
  gifMax:"A GIF can be at most {n} seconds here — make the clip a little shorter.",
  gifRun:"Make the GIF", gifWorking:"Making the GIF…",
  gifError:"Could not make the GIF",
  gifFailed:"FFmpeg stopped while making the GIF. Try a shorter clip, a smaller width or fewer frames.",
  gifSummary:"{dur} · {w} · {fps} FPS",
  gifOrigWidth:"original width",
  audioSub:"Cut the part you need from a song or voice recording, or take the sound out of a video. Set the start and end and you get a clean MP3.",
  audioStep2:"Say from when to when, then choose the MP3 quality.",
  audioRange:"Which part will you keep?",
  fullFile:"Whole file",
  bitrate:"MP3 quality",
  audioHelp:"192 kbps is enough for most things. 320 kbps is the cleanest, with a bigger file.",
  audioRun:"Cut the MP3", audioWorking:"Cutting the audio…",
  audioError:"Could not cut the audio",
  audioFailed:"FFmpeg stopped while cutting the audio. Try again with another file.",
  audioSummary:"{dur} · MP3 · {b} kbps",
  convertSub:"Turn a file into the format you actually need — WebM to MP4, video to MP3, a big WAV to a small MP3, all here.",
  convertStep2:"Choose the format to convert to. Picking an audio format for a video keeps only the sound.",
  convertTo:"Convert to which format?",
  videoFormats:"Video formats", audioFormats:"Audio only",
  convertVideoHelp:"WebM and AVI need a full re-encode, so they can take a while. MKV usually finishes in seconds with the quality completely unchanged.",
  convertAudioHelp:"WAV and FLAC give large files; MP3 and M4A are small and play almost everywhere.",
  convertRun:"Convert to {fmt}", convertWorking:"Converting…",
  convertError:"Could not convert",
  convertFailed:"FFmpeg stopped while converting. Try another format or a smaller file.",
  audioOnly:"only the sound will remain, no video",
  sameFormat:"same as the original — it will be encoded again as a clean copy"
},
hi:{
  tools:"टूल्स",
  toolsTitle:"सारे टूल, एक ही जगह",
  toolsSub:"स्प्लिटर के साथ-साथ वीडियो छोटा करना, GIF बनाना, ऑडियो काटना और फ़ॉर्मैट बदलना — सब फ़्री, ब्राउज़र में ही, बिना अपलोड।",
  splitName:"वीडियो स्प्लिटर",
  splitShort:"लंबे वीडियो को 10 सेकंड, 30 सेकंड — किसी भी अवधि के बराबर हिस्सों में बाँटें, आवाज़ के साथ या बिना।",
  compressName:"वीडियो कंप्रेसर",
  compressShort:"क्वालिटी और रिज़ॉल्यूशन चुनकर वीडियो की फ़ाइल छोटी करें — WhatsApp पर भेजने या अपलोड के लिए।",
  gifName:"GIF मेकर",
  gifShort:"वीडियो के अपने चुने हिस्से से एनिमेटेड GIF बनाएँ, चौड़ाई और फ़्रेम रेट अपने हिसाब से।",
  audioName:"ऑडियो कटर",
  audioShort:"गाने, आवाज़ या वीडियो की आवाज़ से ज़रूरी हिस्सा काटकर MP3 में लें।",
  convertName:"फ़ॉर्मैट कन्वर्टर",
  convertShort:"MP4, WebM, MKV, MOV, AVI से MP3, WAV तक — एक फ़ॉर्मैट से दूसरे फ़ॉर्मैट में बदलें।",
  freeLocal:"फ़्री · ब्राउज़र में ही चलता है · बिना अपलोड",
  dropVideo:"वीडियो फ़ाइल यहाँ खींचकर लाएँ",
  dropMedia:"फ़ाइल यहाँ खींचकर लाएँ",
  dropSub:"या फ़ोन / कंप्यूटर से चुन लें",
  chooseFile:"फ़ाइल चुनें",
  changeFile:"दूसरी फ़ाइल लें",
  duration:"अवधि", resolution:"रिज़ॉल्यूशन", fileSize:"फ़ाइल का आकार", format:"फ़ॉर्मैट",
  noPreview:"ब्राउज़र में इस फ़ॉर्मैट का प्रीव्यू नहीं दिखता, पर काम हो जाएगा।",
  largeWarn:"फ़ाइल बड़ी है ({size})। ब्राउज़र में एनकोड में काफ़ी समय लग सकता है या मेमोरी ख़त्म हो सकती है — पेज खुला रखें।",
  howTitle:"यह कैसे काम करता है",
  step1T:"फ़ाइल दें",
  step1P:"फ़ोन या कंप्यूटर से फ़ाइल चुनें या पेज पर खींचकर लाएँ। फ़ाइल आपके डिवाइस से कहीं नहीं जाएगी।",
  step2T:"सेटिंग्स ठीक करें",
  step3T:"डाउनलोड करें",
  step3P:"तैयार फ़ाइल चलाकर देख लें, फिर डाउनलोड पेज से उतार लें।",
  localT:"फ़ाइल आपके डिवाइस पर ही रहती है।",
  localP:"पूरा काम ब्राउज़र के अंदर FFmpeg से होता है — किसी सर्वर पर अपलोड नहीं होता, अकाउंट भी नहीं चाहिए।",
  cancel:"रद्द करें", technical:"तकनीकी विवरण",
  resultReady:"तैयार हो गया", download:"डाउनलोड करें", another:"एक और फ़ाइल",
  invalidVideo:"इस टूल में वीडियो फ़ाइल चाहिए — MP4, MOV, WebM, MKV, AVI या M4V से फिर कोशिश करें।",
  invalidMedia:"यह फ़ाइल पहचानी नहीं गई। वीडियो या ऑडियो फ़ाइल से फिर कोशिश करें।",
  noAudio:"इस फ़ाइल में कोई ऑडियो नहीं मिला, इसलिए आवाज़ नहीं निकाली जा सकती।",
  rangeBad:"आख़िर का समय शुरू के बाद होना चाहिए।",
  start:"शुरू", end:"आख़िर", now:"अभी का समय",
  rangeHint:"{range} · कुल {dur}",
  timeHelp:"समय 0:30 या 90 — दोनों तरह से चलेगा। फ़ाइल चलाकर “अभी का समय” दबाएँ तो वही जगह बैठ जाएगी।",
  backTo:"{name} पेज पर वापस जाएँ",
  backToParts:"सभी हिस्सों पर वापस जाएँ",
  encodeNote:"फ़ाइल फिर एनकोड होगी — लंबी या बड़ी फ़ाइल में समय लग सकता है, पेज खुला रखें।",
  compressSub:"वीडियो को फिर एनकोड करके फ़ाइल का आकार कम किया जाता है। मात्रा जितनी ज़्यादा, फ़ाइल उतनी छोटी — पर क्वालिटी भी उतनी कम होगी। तैयार होने पर पहले और बाद का आकार साथ-साथ दिखेगा।",
  compressStep2:"कंप्रेशन की मात्रा और रिज़ॉल्यूशन चुन लें। WhatsApp या Messenger पर भेजने के लिए 720p और संतुलित मात्रा आम तौर पर काफ़ी है।",
  quality:"कंप्रेशन की मात्रा",
  qLight:"हल्का", qLightSub:"क्वालिटी लगभग असली जैसी, आकार कुछ कम होगा",
  qBalanced:"संतुलित", qBalancedSub:"ज़्यादातर कामों के लिए ठीक — आकार भी कम, तस्वीर भी अच्छी",
  qSmall:"छोटी फ़ाइल", qSmallSub:"शेयर करने के लिए, तस्वीर थोड़ी नरम हो जाएगी",
  qTiny:"सबसे छोटी", qTinySub:"सबसे छोटा आकार, क्वालिटी दिखने लायक कम होगी",
  original:"असली",
  compressResHelp:"रिज़ॉल्यूशन कम करने से फ़ाइल और छोटी होगी। असली से बड़ा नहीं किया जाता।",
  compressRun:"कंप्रेस करें", compressWorking:"कंप्रेस हो रहा है…",
  compressError:"कंप्रेस नहीं हो सका",
  compressFailed:"कंप्रेस करते समय FFmpeg रुक गया। कम रिज़ॉल्यूशन में या छोटी फ़ाइल से फिर कोशिश करें।",
  before:"पहले का आकार", after:"नया आकार",
  saved:"{p}% छोटी हो गई",
  grew:"फ़ाइल छोटी नहीं हुई — असली पहले से ही अच्छी तरह कंप्रेस थी। और ज़्यादा मात्रा या कम रिज़ॉल्यूशन चुनकर देखें।",
  compressSummary:"{size} · {res} · MP4 बनकर निकलेगा",
  gifSub:"वीडियो का कौन-सा हिस्सा GIF बनेगा यह तय करें, चौड़ाई और फ़्रेम रेट चुन लें। GIF अपने आप बार-बार चलेगा — चैट, पोस्ट या वेबसाइट के लिए तैयार।",
  gifStep2:"शुरू और आख़िर का समय दें, फिर चौड़ाई और फ़्रेम रेट चुनें। छोटा हिस्सा और कम FPS से फ़ाइल छोटी रहती है।",
  gifRange:"GIF का हिस्सा", length:"लंबाई",
  width:"चौड़ाई", fps:"फ़्रेम रेट",
  gifHelp:"चौड़ाई और FPS बढ़ाने से GIF साफ़ और स्मूद होगा, पर फ़ाइल बहुत बड़ी हो जाएगी। GIF में आवाज़ नहीं रहती।",
  gifMax:"GIF ज़्यादा से ज़्यादा {n} सेकंड का हो सकता है — हिस्सा थोड़ा छोटा कर लें।",
  gifRun:"GIF बनाएँ", gifWorking:"GIF बन रहा है…",
  gifError:"GIF नहीं बन सका",
  gifFailed:"GIF बनाते समय FFmpeg रुक गया। छोटा हिस्सा, कम चौड़ाई या कम FPS से फिर कोशिश करें।",
  gifSummary:"{dur} · {w} · {fps} FPS",
  gifOrigWidth:"असली चौड़ाई",
  audioSub:"गाने या आवाज़ का ज़रूरी हिस्सा काट लें, या वीडियो से आवाज़ अलग करें। शुरू-आख़िर तय करते ही साफ़ MP3 फ़ाइल तैयार होगी।",
  audioStep2:"किस समय से किस समय तक रखेंगे यह दें, फिर MP3 की क्वालिटी चुन लें।",
  audioRange:"कौन-सा हिस्सा रखेंगे?",
  fullFile:"पूरी फ़ाइल",
  bitrate:"MP3 क्वालिटी",
  audioHelp:"192 kbps ज़्यादातर कामों के लिए काफ़ी है। 320 kbps सबसे साफ़ है, पर फ़ाइल बड़ी होगी।",
  audioRun:"MP3 काटें", audioWorking:"ऑडियो कट रहा है…",
  audioError:"ऑडियो नहीं कट सका",
  audioFailed:"ऑडियो काटते समय FFmpeg रुक गया। किसी दूसरी फ़ाइल से फिर कोशिश करें।",
  audioSummary:"{dur} · MP3 · {b} kbps",
  convertSub:"फ़ाइल जिस फ़ॉर्मैट में है, वहाँ से ज़रूरी फ़ॉर्मैट में बदल लें — WebM से MP4, वीडियो से MP3, WAV से छोटा MP3, सब यहीं।",
  convertStep2:"किस फ़ॉर्मैट में बदलेंगे यह चुन लें। वीडियो से ऑडियो फ़ॉर्मैट लेने पर सिर्फ़ आवाज़ रहेगी।",
  convertTo:"किस फ़ॉर्मैट में बदलेंगे?",
  videoFormats:"वीडियो फ़ॉर्मैट", audioFormats:"सिर्फ़ ऑडियो",
  convertVideoHelp:"WebM और AVI में फिर एनकोड लगता है, इसलिए समय ज़्यादा लग सकता है। MKV में आम तौर पर क्वालिटी बिल्कुल बदले बिना कुछ सेकंड में हो जाता है।",
  convertAudioHelp:"WAV और FLAC बड़ी फ़ाइल देते हैं; MP3 और M4A छोटे हैं और लगभग हर जगह चलते हैं।",
  convertRun:"{fmt} फ़ॉर्मैट में कन्वर्ट करें", convertWorking:"कन्वर्ट हो रहा है…",
  convertError:"कन्वर्ट नहीं हो सका",
  convertFailed:"कन्वर्ट करते समय FFmpeg रुक गया। दूसरे फ़ॉर्मैट में या छोटी फ़ाइल से फिर कोशिश करें।",
  audioOnly:"सिर्फ़ आवाज़ रहेगी, वीडियो नहीं रहेगा",
  sameFormat:"असली फ़ॉर्मैट ही है — नए सिरे से एनकोड होकर साफ़ कॉपी तैयार होगी"
}};
function tt(k, vals){
  var s=(TT[LANG] && TT[LANG][k]) || TT.bn[k] || k;
  return vals ? s.replace(/\{(\w+)\}/g,function(m,n){ return vals[n]!=null ? vals[n] : m; }) : s;
}

var TOOL_ICONS={
  split:'<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M20 4 8.12 15.88M14.47 14.48 20 20M8.12 8.12 12 12"/></svg>',
  compress:'<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3.5H5a1.5 1.5 0 0 0-1.5 1.5v4M15 3.5h4A1.5 1.5 0 0 1 20.5 5v4M9 20.5H5A1.5 1.5 0 0 1 3.5 19v-4M15 20.5h4a1.5 1.5 0 0 0 1.5-1.5v-4"/><path d="M8.5 8.5 4 4M15.5 8.5 20 4M8.5 15.5 4 20M15.5 15.5 20 20"/><rect x="9.2" y="9.2" width="5.6" height="5.6" rx="1.4"/></svg>',
  gif:'<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="5" width="19" height="14" rx="3"/><path d="M2.5 9h19M2.5 15h19M7 5v4M7 15v4M12 5v4M12 15v4M17 5v4M17 15v4"/><path d="m10.4 10.2 3.4 1.8-3.4 1.8z" fill="currentColor" stroke="none"/></svg>',
  audio:'<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 10v4M7.5 7v10M11.5 4.5v15M15.5 8v8M19.5 10.5v3"/></svg>',
  convert:'<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7.5h13M13.5 3.8 17.2 7.5l-3.7 3.7M20 16.5H7M10.5 12.8l-3.7 3.7 3.7 3.7"/></svg>'
};
var VIDEO_EXTS=["mp4","mov","webm","mkv","avi","m4v","ts","wmv","flv","3gp","mpg","mpeg"];
var AUDIO_EXTS=["mp3","wav","m4a","aac","ogg","oga","flac","opus","wma"];
var TOOL_DEFS=[
  {id:"split", tags:["10s","30s","9:16","ZIP"]},
  {id:"compress", tags:["MP4","720p","480p"], accept:"video",
   formats:"MP4 · MOV · WEBM · MKV · AVI · M4V"},
  {id:"gif", tags:["GIF","480px","15 FPS"], accept:"video",
   formats:"MP4 · MOV · WEBM · MKV · AVI · M4V"},
  {id:"audio", tags:["MP3","192 kbps","320 kbps"], accept:"media",
   formats:"MP3 · WAV · M4A · OGG · FLAC · MP4 · MOV · WEBM"},
  {id:"convert", tags:["MP4","WEBM","MKV","MP3","WAV"], accept:"media",
   formats:"MP4 · WEBM · MKV · MOV · AVI · MP3 · WAV · M4A · OGG · FLAC"}
];
var TOOL_IDS=["compress","gif","audio","convert"];
function toolDef(id){
  for(var i=0;i<TOOL_DEFS.length;i++) if(TOOL_DEFS[i].id===id) return TOOL_DEFS[i];
  return null;
}
var toolState={};
TOOL_IDS.forEach(function(id){
  toolState[id]={file:null, url:null, ext:"", media:"video", duration:0, width:0, height:0,
    preview:false, start:0, end:null, result:null, error:null, invalid:"",
    running:false, progress:null, seq:0,
    quality:"balanced", res:0, gifWidth:480, fps:15, bitrate:192, format:"mp4"};
});
var GIF_MAX=20;
var progressTool=null;

function toolAcceptAttr(def){
  var v="video/*,.mkv,.avi,.ts,.wmv,.flv";
  return def.accept==="video" ? v : v+",audio/*,.flac,.ogg,.opus,.wma,.m4a";
}
function closeToolsMenu(){
  var p=$("tools-panel"), b=$("tools-btn");
  if(p) p.hidden=true;
  if(b) b.setAttribute("aria-expanded","false");
}
function renderToolsMenu(){
  $("tools-btn-label").textContent=tt("tools");
  $("tools-btn").setAttribute("aria-label", tt("tools"));
  $("tools-panel").innerHTML=TOOL_DEFS.map(function(d){
    return '<a href="'+pageUrl(d.id)+'" data-tool="'+d.id+'">' +
      '<span class="ic" aria-hidden="true">'+TOOL_ICONS[d.id]+'</span>' +
      '<span><b>'+esc(tt(d.id+"Name"))+'</b><small>'+esc(tt(d.id+"Short"))+'</small></span></a>';
  }).join("");
  $$("a",$("tools-panel")).forEach(function(a){
    a.addEventListener("click", closeToolsMenu);
  });
}
function renderToolsLanding(){
  $("tools-land").innerHTML=
    '<div class="land-head"><h2>'+esc(tt("toolsTitle"))+'</h2><p>'+esc(tt("toolsSub"))+'</p></div>' +
    '<div class="tool-grid">'+TOOL_DEFS.map(function(d){
      return '<a class="tool-card" href="'+pageUrl(d.id)+'" data-tool="'+d.id+'">' +
        '<span class="top"><span class="ic" aria-hidden="true">'+TOOL_ICONS[d.id]+'</span>' +
        '<span class="arrow" aria-hidden="true"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span></span>' +
        '<h3>'+esc(tt(d.id+"Name"))+'</h3><p>'+esc(tt(d.id+"Short"))+'</p>' +
        '<span class="tags">'+d.tags.map(function(x){ return '<span>'+esc(x)+'</span>'; }).join("")+'</span></a>';
    }).join("")+'</div>';
  /* the same four tools in the footer, next to the splitter links */
  var foot=$("foot-tool-links");
  if(foot) foot.innerHTML=TOOL_IDS.map(function(id){
    return '<li><a href="'+pageUrl(id)+'">'+esc(tt(id+"Name"))+'</a></li>';
  }).join("");
}

function toolChips(setting, options, current, cls){
  return '<div class="chips">'+options.map(function(o){
    return '<button class="chip'+(cls?" "+cls:"")+'" data-setting="'+setting+'" data-value="'+o.v+'"' +
      ' aria-pressed="'+(String(o.v)===String(current))+'"'+(o.disabled?" disabled":"")+'>'+
      esc(o.label)+'</button>';
  }).join("")+'</div>';
}
function toolRangeHtml(id, st, labelKey){
  var nowBtn=function(which){
    return st.preview ? '<button class="btn btn-ghost btn-sm" data-now="'+which+'">'+esc(tt("now"))+'</button>' : "";
  };
  var quick = id==="gif"
    ? '<div class="range-quick"><span>'+esc(tt("length"))+'</span>'+[3,5,10].map(function(n){
        return '<button class="chip" data-giflen="'+n+'">'+esc(durText(n))+'</button>';
      }).join("")+'</div>'
    : '<div class="range-quick"><button class="chip" data-full="1">'+esc(tt("fullFile"))+'</button></div>';
  return '<div class="fld"><span class="lab">'+esc(tt(labelKey))+'</span>' +
    '<div class="trimrow">' +
      '<div class="timefld"><label for="'+id+'-start">'+esc(tt("start"))+'</label>' +
        '<div class="timein"><input type="text" id="'+id+'-start" autocomplete="off" value="'+tcDec(st.start)+'" />'+nowBtn("start")+'</div></div>' +
      '<div class="timefld"><label for="'+id+'-end">'+esc(tt("end"))+'</label>' +
        '<div class="timein"><input type="text" id="'+id+'-end" autocomplete="off" value="'+(st.end==null?"":tcDec(st.end))+'" />'+nowBtn("end")+'</div></div>' +
    '</div>'+quick +
    '<p class="hint" id="'+id+'-range-hint"></p>' +
    '<p class="hint">'+esc(tt("timeHelp"))+'</p></div>';
}
function toolControlsHtml(id, st){
  if(XCONTROLS[id]) return XCONTROLS[id](st);
  if(id==="compress"){
    var qs=[["light","qLight"],["balanced","qBalanced"],["small","qSmall"],["tiny","qTiny"]];
    return '<div class="fld"><span class="lab">'+esc(tt("quality"))+'</span>' +
      '<div class="opts c2">'+qs.map(function(q){
        return '<button class="opt" data-setting="quality" data-value="'+q[0]+'" aria-pressed="'+(st.quality===q[0])+'">' +
          '<b><span class="radio"></span>'+esc(tt(q[1]))+'</b><small>'+esc(tt(q[1]+"Sub"))+'</small></button>';
      }).join("")+'</div></div>' +
      '<div class="fld"><span class="lab">'+esc(tt("resolution"))+'</span>' +
      toolChips("res", [{v:0,label:tt("original")}].concat([1080,720,480,360].map(function(r){
        return {v:r, label:r+"p", disabled:!!(st.height && r>=st.height)};
      })), st.res) +
      '<p class="hint">'+esc(tt("compressResHelp"))+'</p></div>';
  }
  if(id==="gif"){
    return toolRangeHtml(id, st, "gifRange") +
      '<div class="fld"><span class="lab">'+esc(tt("width"))+'</span>' +
      toolChips("gifWidth", [320,480,640].map(function(w){ return {v:w,label:w+"px"}; })
        .concat([{v:0,label:tt("original")}]), st.gifWidth) + '</div>' +
      '<div class="fld"><span class="lab">'+esc(tt("fps"))+'</span>' +
      toolChips("fps", [10,15,24].map(function(f){ return {v:f,label:num(f)+" FPS"}; }), st.fps) +
      '<p class="hint">'+esc(tt("gifHelp"))+'</p></div>';
  }
  if(id==="audio"){
    return toolRangeHtml(id, st, "audioRange") +
      '<div class="fld"><span class="lab">'+esc(tt("bitrate"))+'</span>' +
      toolChips("bitrate", [128,192,320].map(function(b){ return {v:b,label:b+" kbps"}; }), st.bitrate) +
      '<p class="hint">'+esc(tt("audioHelp"))+'</p></div>';
  }
  /* converter: a video can also come out as sound only */
  var groups="";
  if(st.media==="video")
    groups+='<div class="fmt-group"><span class="sublab">'+esc(tt("videoFormats"))+'</span>' +
      toolChips("format", ["mp4","webm","mkv","mov","avi"].map(function(f){
        return {v:f,label:f.toUpperCase()}; }), st.format, "fmt") + '</div>';
  groups+='<div class="fmt-group"><span class="sublab">'+esc(tt("audioFormats"))+'</span>' +
    toolChips("format", ["mp3","wav","m4a","ogg","flac"].map(function(f){
      return {v:f,label:f.toUpperCase()}; }), st.format, "fmt") + '</div>';
  return '<div class="fld"><span class="lab">'+esc(tt("convertTo"))+'</span>'+groups +
    '<p class="hint" style="margin-top:13px">'+
    esc(tt(st.media==="video" ? "convertVideoHelp" : "convertAudioHelp"))+'</p></div>';
}
function toolSourceHtml(id, st){
  var media;
  if(st.preview && st.media==="video")
    media='<video id="'+id+'-media" controls playsinline preload="metadata" src="'+st.url+'"></video>';
  else if(st.preview)
    media='<div class="audio-box"><span class="ic" aria-hidden="true">'+TOOL_ICONS.audio+'</span>' +
      '<audio id="'+id+'-media" controls preload="metadata" src="'+st.url+'"></audio></div>';
  else
    media='<div class="no-preview"><b>'+esc(st.ext.toUpperCase())+'</b>'+esc(tt("noPreview"))+'</div>';
  var rows='<div><span>'+esc(tt("duration"))+'</span><b class="mono">'+
      (st.duration ? tcDec(st.duration) : "—")+'</b></div>';
  if(st.media==="video")
    rows+='<div><span>'+esc(tt("resolution"))+'</span><b class="mono">'+
      (st.width ? st.width+"×"+st.height : "—")+'</b></div>';
  rows+='<div><span>'+esc(tt("fileSize"))+'</span><b>'+sizeText(st.file.size)+'</b></div>' +
        '<div><span>'+esc(tt("format"))+'</span><b class="mono">'+esc(st.ext.toUpperCase())+'</b></div>';
  return '<div class="card src"><div class="tool-src-media">'+media+'</div><div class="in">' +
    '<h3>'+esc(st.file.name)+'</h3><div class="rows">'+rows+'</div>' +
    (st.file.size>400*1048576
      ? '<p class="tool-warn on">'+esc(tt("largeWarn",{size:sizeText(st.file.size)}))+'</p>' : "") +
    '<button class="btn btn-ghost btn-sm" data-pick="1" style="margin-top:14px">'+esc(tt("changeFile"))+'</button>' +
    '</div></div>';
}
function renderToolPage(id){
  if(id==="merge") return renderMergePage();
  if(typeof ySpecial==="function" && ySpecial(id)) return renderYPage(id);
  var def=toolDef(id), st=toolState[id], page=$("page-"+id);
  if(!page) return;
  var head=seoCrumb(id)+'<div class="tool-head"><span class="ic" aria-hidden="true">'+TOOL_ICONS[id]+'</span>' +
    '<div><h1>'+esc(tt(id+"Name"))+'</h1><p>'+esc(tt(id+"Sub"))+'</p>' +
    '<span class="free"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12.5 9.5 18 20 6.5"/></svg>'+
    esc(tt("freeLocal"))+'</span></div></div>' +
    '<input type="file" id="'+id+'-file" accept="'+toolAcceptAttr(def)+'" class="sr" aria-label="'+esc(tt(id+"Name"))+'" />';
  var body;
  if(!st.file){
    body='<div class="drop" id="'+id+'-drop">' +
      '<div class="ic"><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 16V5"/><path d="m7 9.5 5-5 5 5"/><path d="M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3"/></svg></div>' +
      '<h2>'+esc(tt(def.accept==="video" ? "dropVideo" : "dropMedia"))+'</h2>' +
      '<p>'+esc(tt("dropSub"))+'</p>' +
      '<button class="btn btn-primary" data-pick="1">'+esc(tt("chooseFile"))+'</button>' +
      '<div class="fmts">'+esc(def.formats)+'</div></div>' +
      (st.invalid ? '<div class="err on"><h3>'+esc(tt(id+"Error"))+'</h3><p>'+esc(tt(st.invalid))+'</p></div>' : "") +
"";
  }else{
    body='<div class="split-grid">'+toolSourceHtml(id, st) +
      '<div class="card controls">'+toolControlsHtml(id, st) +
      '<div class="tool-summary" id="'+id+'-summary"></div>' +
      '<p class="hint bad" id="'+id+'-valid" style="margin-top:9px"></p>' +
      '<div class="tool-go"><button class="btn btn-primary" id="'+id+'-run">'+TOOL_ICONS[id] +
      '<span id="'+id+'-run-label"></span></button>' +
      '<p class="note">'+esc(tt(id==="frames" ? "framesNote"
        : id==="thumbnail" ? "framesNote" : ["loop","volume","soundtrack","mute"].indexOf(id)>=0 ? "xFastNote" : "encodeNote"))+'</p></div>' +
      '</div></div>' +
      '<div class="card progress" id="'+id+'-progress" aria-live="polite">' +
      '<h2><span class="spin"></span><span id="'+id+'-p-title"></span></h2>' +
      '<div class="bar" id="'+id+'-p-bar"><i id="'+id+'-p-fill"></i></div>' +
      '<div class="st"><span id="'+id+'-p-status"></span><span><b id="'+id+'-p-pct"></b></span></div>' +
      '<button class="btn btn-ghost btn-sm" id="'+id+'-cancel" style="margin-top:15px">'+esc(tt("cancel"))+'</button></div>' +
      '<div id="'+id+'-error"></div><div id="'+id+'-result"></div>';
  }
  page.innerHTML=head+body+seoToolInfo(id);
  bindToolPage(id);
  if(st.file){
    updateToolUi(id);
    renderToolError(id);
    renderToolResult(id);
    if(st.running && st.progress)
      toolSetProgress(id, st.progress.title, st.progress.status, st.progress.frac);
  }
}

function toolRange(st){
  var start=Math.max(0, st.start||0);
  var end=st.end==null ? (st.duration || null) : st.end;
  if(st.duration){
    start=Math.min(start, Math.max(0, st.duration-0.1));
    if(end!=null) end=Math.min(end, st.duration);
  }
  return {start:start, end:end, dur:end==null ? null : end-start};
}
function toolValidation(id, st){
  if(id!=="gif" && id!=="audio") return xValidation(id, st);
  var r=toolRange(st);
  if(r.dur!=null && r.dur<=0.05) return tt("rangeBad");
  if(id==="gif" && r.dur!=null && r.dur>GIF_MAX+0.05)
    return tt("gifMax",{n:num(GIF_MAX)});
  return "";
}
function updateToolUi(id){
  if(id==="merge") return updateMergeUi();
  if(typeof ySpecial==="function" && ySpecial(id)) return updateYUi(id);
  var st=toolState[id];
  if(!st.file || !$(id+"-summary")) return;
  var r=toolRange(st), summary="";
  if(id==="compress"){
    summary='<b>'+esc(tt({light:"qLight",balanced:"qBalanced",small:"qSmall",tiny:"qTiny"}[st.quality]))+'</b><span>·</span><span>' +
      esc(tt("compressSummary",{size:sizeText(st.file.size),
        res:st.res ? st.res+"p" : (st.width ? st.width+"×"+st.height : tt("original"))}))+'</span>';
  }else if(id==="gif"){
    summary='<b>'+esc(tt("gifSummary",{dur:r.dur==null?"—":durText(r.dur),
      w:st.gifWidth ? Math.min(st.gifWidth, st.width||st.gifWidth)+"px" : tt("gifOrigWidth"),
      fps:num(st.fps)}))+'</b>';
  }else if(id==="audio"){
    summary='<b>'+esc(tt("audioSummary",{dur:r.dur==null?"—":durText(r.dur), b:st.bitrate}))+'</b>';
  }else if(id==="convert"){
    var note = st.media==="video" && AUDIO_EXTS.indexOf(st.format)>=0 ? tt("audioOnly")
             : st.format===st.ext ? tt("sameFormat") : "";
    summary='<span class="mono">'+esc(st.ext.toUpperCase())+' → '+esc(st.format.toUpperCase())+'</span>' +
      '<span>·</span><span>'+sizeText(st.file.size)+'</span>' +
      (note ? '<span>·</span><span>'+esc(note)+'</span>' : "");
  }else summary=xSummary(id, st);
  $(id+"-summary").innerHTML=summary;
  var hint=$(id+"-range-hint");
  if(hint) hint.textContent=r.dur==null ? ""
    : tt("rangeHint",{range:tcDec(r.start)+" – "+tcDec(r.end), dur:durText(Math.max(0,r.dur))});
  var bad=toolValidation(id, st);
  $(id+"-valid").textContent=bad;
  $(id+"-run-label").textContent = id==="convert"
    ? tt("convertRun",{fmt:st.format.toUpperCase()}) : tt(id+"Run");
  $(id+"-run").disabled=!!bad || state.running;
  xSync(id, st);
}
function syncToolRangeInputs(id){
  var st=toolState[id], r=toolRange(st);
  if($(id+"-start")) $(id+"-start").value=tcDec(r.start);
  if($(id+"-end")) $(id+"-end").value=r.end==null ? "" : tcDec(r.end);
}
function bindToolPage(id){
  var st=toolState[id], page=$("page-"+id), input=$(id+"-file");
  $$("[data-pick]",page).forEach(function(b){
    b.addEventListener("click",function(){ if(!state.running) input.click(); });
  });
  input.addEventListener("change",function(){
    if(input.files && input.files[0]) loadToolFile(id, input.files[0]);
    input.value="";
  });
  var drop=$(id+"-drop");
  if(drop){
    ["dragenter","dragover"].forEach(function(e){
      drop.addEventListener(e,function(ev){ ev.preventDefault(); drop.classList.add("over"); });
    });
    ["dragleave","drop"].forEach(function(e){
      drop.addEventListener(e,function(ev){ ev.preventDefault(); drop.classList.remove("over"); });
    });
    drop.addEventListener("drop",function(ev){
      var f=ev.dataTransfer && ev.dataTransfer.files && ev.dataTransfer.files[0];
      if(f && !state.running) loadToolFile(id, f);
    });
  }
  $$("[data-setting]",page).forEach(function(b){
    b.addEventListener("click",function(){
      var k=b.dataset.setting;
      st[k]=["res","gifWidth","fps","bitrate","vsize","blurAmt","musicVol","origVol","vol","loopTimes","loopTarget","revRes","fadeIn","fadeOut","frameEvery","frameWidth","resizeSize","voiceSpeed"].indexOf(k)>=0 ? +b.dataset.value : b.dataset.value;
      $$('[data-setting="'+k+'"]',page).forEach(function(x){
        x.setAttribute("aria-pressed", x.dataset.value===b.dataset.value ? "true" : "false");
      });
      updateToolUi(id);
    });
  });
  function applyRange(which, v){
    if(v==null){ syncToolRangeInputs(id); return; }
    if(which==="start") st.start=Math.max(0, v); else st.end=Math.max(0, v);
    var r=toolRange(st); st.start=r.start; if(r.end!=null) st.end=r.end;
    syncToolRangeInputs(id); updateToolUi(id);
  }
  if($(id+"-start")){
    $(id+"-start").addEventListener("change",function(){ applyRange("start", parseTime(this.value)); });
    $(id+"-end").addEventListener("change",function(){ applyRange("end", parseTime(this.value)); });
  }
  $$("[data-now]",page).forEach(function(b){
    b.addEventListener("click",function(){
      var m=$(id+"-media");
      applyRange(b.dataset.now, m ? Math.round(m.currentTime*10)/10 : null);
    });
  });
  $$("[data-giflen]",page).forEach(function(b){
    b.addEventListener("click",function(){
      st.end=toolRange(st).start + (+b.dataset.giflen);
      var r=toolRange(st); st.end=r.end;
      syncToolRangeInputs(id); updateToolUi(id);
    });
  });
  $$("[data-full]",page).forEach(function(b){
    b.addEventListener("click",function(){
      st.start=0; st.end=st.duration || null;
      syncToolRangeInputs(id); updateToolUi(id);
    });
  });
  if($(id+"-run")) $(id+"-run").addEventListener("click",function(){ runTool(id); });
  if($(id+"-cancel")) $(id+"-cancel").addEventListener("click",function(){
    st.seq++; finishToolRun(id);
  });
  xBind(id, page, st);
}
/* A file the browser cannot preview (AVI, some MKV, FLAC) is still a file
   FFmpeg can read, so a failed probe keeps it with an unknown duration
   instead of turning the user away -- converting AVI is the point. */
function loadToolFile(id, file){
  var def=toolDef(id), st=toolState[id];
  var m=/\.([a-z0-9]+)$/i.exec(file.name);
  var ext=m ? m[1].toLowerCase() : "";
  var media = VIDEO_EXTS.indexOf(ext)>=0 ? "video"
            : AUDIO_EXTS.indexOf(ext)>=0 ? "audio"
            : /^video\//.test(file.type||"") ? "video"
            : /^audio\//.test(file.type||"") ? "audio" : "";
  if(!media || (def.accept==="video" && media!=="video")){
    st.invalid=def.accept==="video" ? "invalidVideo" : "invalidMedia";
    if(!st.file) renderToolPage(id);
    else{ st.error={msg:tt(st.invalid), log:""}; renderToolError(id); }
    return;
  }
  if(!ext) ext=media==="video" ? "mp4" : "mp3";
  var url=URL.createObjectURL(file);
  var probe=document.createElement(media==="video" ? "video" : "audio");
  probe.preload="metadata"; probe.muted=true;
  if(media==="video") probe.playsInline=true;
  var done=false;
  function accept(ok){
    if(done) return; done=true;
    if(st.url) URL.revokeObjectURL(st.url);
    if(st.result) URL.revokeObjectURL(st.result.url);
    st.file=file; st.url=url; st.ext=ext; st.media=media;
    st.duration=ok && isFinite(probe.duration) && probe.duration>0 ? probe.duration : 0;
    st.width=media==="video" ? (probe.videoWidth||0) : 0;
    st.height=media==="video" ? (probe.videoHeight||0) : 0;
    st.preview=!!(ok && st.duration);
    st.result=null; st.error=null; st.invalid=""; st.progress=null;
    st.start=0;
    st.end = id==="gif" ? (st.duration ? Math.min(st.duration,5) : 5)
           : (st.duration || null);
    if(st.height && st.res>=st.height) st.res=0;
    if(id==="thumbnail") st.thumbTime=st.duration ? Math.min(1,Math.max(0,st.duration-.05)) : 0;
    if(id==="voice" && st.voicePreviewUrl){ URL.revokeObjectURL(st.voicePreviewUrl); st.voicePreviewUrl=null; }
    if(id==="convert")
      st.format = media==="audio" ? (ext==="mp3" ? "m4a" : "mp3")
                : (ext==="mp4" ? "mkv" : "mp4");
    renderToolPage(id);
  }
  probe.addEventListener("loadedmetadata",function(){
    if(probe.duration===Infinity){
      probe.currentTime=1e101;
      probe.addEventListener("timeupdate",function h(){
        probe.removeEventListener("timeupdate",h); accept(true);
      });
      setTimeout(function(){ accept(isFinite(probe.duration)); },4000);
    } else accept(true);
  });
  probe.addEventListener("error",function(){ accept(false); });
  setTimeout(function(){ accept(false); },6000);
  probe.src=url;
}

function toolSetProgress(id, title, status, frac){
  var st=toolState[id];
  st.progress={title:title, status:status||"", frac:frac};
  var box=$(id+"-progress");
  if(!box) return;
  box.classList.add("on");
  $(id+"-p-title").textContent=title;
  $(id+"-p-status").textContent=status||"";
  var bar=$(id+"-p-bar");
  if(frac==null){ bar.classList.add("indet"); $(id+"-p-pct").textContent=""; }
  else{
    bar.classList.remove("indet");
    var p=Math.round(Math.min(1,Math.max(0,frac))*100);
    $(id+"-p-fill").style.width=p+"%";
    $(id+"-p-pct").textContent=num(p)+"%";
  }
}
function finishToolRun(id){
  var st=toolState[id];
  st.running=false; st.progress=null;
  state.running=false; state._onProgress=null; progressTool=null;
  var box=$(id+"-progress");
  if(box) box.classList.remove("on");
  updateToolUi(id);
}
function renderToolError(id){
  var st=toolState[id], box=$(id+"-error");
  if(!box) return;
  box.innerHTML=st.error
    ? '<div class="err on"><h3>'+esc(tt(id+"Error"))+'</h3><p>'+esc(st.error.msg)+'</p>' +
      (st.error.log ? '<details><summary>'+esc(tt("technical"))+'</summary><pre>'+esc(st.error.log)+'</pre></details>' : "") +
      '</div>'
    : "";
}
/* H.264 needs even sides, and a file the browser could not probe has no
   known size -- the filter expression covers that case in FFmpeg itself. */
function toolScale(st, res){
  if(res && st.width && st.height && res<st.height)
    return "scale="+Math.max(2,Math.round(st.width*res/st.height/2)*2)+":"+res;
  if(res && !st.height) return "scale=-2:'min(ih,"+res+")'";
  return "scale=trunc(iw/2)*2:trunc(ih/2)*2";
}
function h264Args(st, res, crf, audioKbps){
  return ["-vf",toolScale(st,res),"-c:v","libx264","-preset","veryfast",
    "-crf",String(crf),"-pix_fmt","yuv420p","-c:a","aac","-b:a",audioKbps+"k"];
}
function audioCodecArgs(ext, bitrate){
  if(ext==="wav") return ["-c:a","pcm_s16le"];
  if(ext==="flac") return ["-c:a","flac"];
  if(ext==="ogg") return ["-c:a","libvorbis","-q:a","5"];
  if(ext==="m4a") return ["-c:a","aac","-b:a",(bitrate||192)+"k","-movflags","+faststart"];
  return ["-c:a","libmp3lame","-b:a",(bitrate||192)+"k"];
}
var TOOL_MIME={gif:"image/gif",jpg:"image/jpeg",png:"image/png",webm:"video/webm",wav:"audio/wav",m4a:"audio/mp4",ogg:"audio/ogg",flac:"audio/flac"};
function toolKind(ext){
  if(ext==="gif") return "gif";
  if(ext==="jpg" || ext==="png") return "image";
  if(AUDIO_EXTS.indexOf(ext)>=0) return "audio";
  var mime=MIME[ext]||"";
  /* MKV / AVI / MOV only preview where the browser says it can play them */
  if(["mp4","webm"].indexOf(ext)<0 &&
     !(mime && document.createElement("video").canPlayType(mime))) return "file";
  return "video";
}
function toolJob(id, st, inName, outName){
  var xj=xJob(id, st, inName, outName);
  if(xj) return xj;
  var r=toolRange(st);
  var base=st.file.name.replace(/\.[^.]+$/,"").replace(/[\/:*?"<>|]+/g,"-").trim()||"clipforge";
  var job={tool:id, srcSize:st.file.size, srcExt:st.ext, start:r.start, end:r.end, dur:r.dur};
  if(id==="compress"){
    var q={light:[23,128],balanced:[28,96],small:[32,80],tiny:[36,64]}[st.quality];
    job.ext="mp4"; job.name=base+"_compressed.mp4";
    job.quality=st.quality; job.res=st.res;
    job.attempts=[["-y","-i",inName,"-sn","-dn"].concat(h264Args(st, st.res, q[0], q[1]),
      ["-movflags","+faststart",outName])];
  }else if(id==="gif"){
    var w=st.gifWidth ? Math.min(st.gifWidth, st.width||st.gifWidth) : 0;
    job.ext="gif"; job.name=base+".gif"; job.gifWidth=w; job.fps=st.fps;
    var chain="fps="+st.fps+(st.gifWidth ? ",scale='min("+st.gifWidth+",iw)':-1:flags=lanczos" : "") +
      ",split[a][b];[a]palettegen=stats_mode=diff[p];[b][p]paletteuse=dither=bayer:bayer_scale=5";
    job.attempts=[["-y","-ss",r.start.toFixed(3),"-t",r.dur.toFixed(3),"-i",inName,
      "-an","-sn","-dn","-filter_complex",chain,"-loop","0",outName]];
  }else if(id==="audio"){
    job.ext="mp3"; job.name=base+"_cut.mp3"; job.bitrate=st.bitrate; job.audioOut=true;
    var a=["-y","-ss",r.start.toFixed(3)];
    if(r.dur!=null) a=a.concat(["-t",r.dur.toFixed(3)]);
    job.attempts=[a.concat(["-i",inName,"-vn","-sn","-dn"],
      audioCodecArgs("mp3", st.bitrate), [outName])];
  }else{
    var f=st.format;
    job.ext=f; job.format=f;
    job.name=base+(f===st.ext ? "_converted" : "")+"."+f;
    job.audioOut=AUDIO_EXTS.indexOf(f)>=0;
    job.attempts=[];
    /* A container-only copy is seconds instead of minutes and loses no
       quality, so it goes first where it can work; if FFmpeg refuses the
       codecs, the encode below runs instead. */
    if(!job.audioOut && f!==st.ext &&
       (f==="mkv" || (f==="mp4" && ["mov","m4v"].indexOf(st.ext)>=0) ||
        (f==="mov" && ["mp4","m4v"].indexOf(st.ext)>=0))){
      var copy=["-y","-i",inName,"-sn","-dn","-c","copy"];
      if(f==="mp4"||f==="mov") copy=copy.concat(["-movflags","+faststart"]);
      job.attempts.push(copy.concat([outName]));
    }
    var enc=["-y","-i",inName,"-sn","-dn"];
    if(job.audioOut) enc=enc.concat(["-vn"], audioCodecArgs(f, 192));
    else if(f==="webm")
      enc=enc.concat(["-vf",toolScale(st,0),"-c:v","libvpx","-crf","30","-b:v","0",
        "-deadline","realtime","-cpu-used","5","-c:a","libvorbis","-b:a","128k"]);
    else if(f==="avi")
      enc=enc.concat(["-vf",toolScale(st,0),"-c:v","mpeg4","-q:v","5",
        "-c:a","libmp3lame","-b:a","128k"]);
    else{
      enc=enc.concat(h264Args(st, 0, 23, 128));
      if(f==="mp4"||f==="mov") enc=enc.concat(["-movflags","+faststart"]);
    }
    job.attempts.push(enc.concat([outName]));
  }
  job.kind=toolKind(job.ext);
  return job;
}
function runTool(id){
  if(id==="merge") return runMerge();
  if(id==="frames") return runFrames();
  if(id==="thumbnail") return runThumbnail();
  if(id==="slideshow") return runSlideshow();
  var st=toolState[id];
  if(state.running || !st.file || toolValidation(id, st)) return;
  var inName="tool_in."+st.ext;
  var job=toolJob(id, st, inName, "tool_out."+
    (id==="gif" ? "gif" : id==="audio" || ((id==="volume" || id==="voice") && st.media==="audio") ? "mp3"
    : id==="convert" ? st.format : "mp4"));
  var outName="tool_out."+job.ext;
  st.running=true; state.running=true; progressTool=id;
  st.error=null; renderToolError(id); updateToolUi(id);
  ffLogs=[];
  var my=++st.seq;
  function alive(){ return my===st.seq; }
  var statusText=st.file.name+"  ·  "+t("encodingWait");
  loadEngine().then(function(ff){
    if(!alive()) throw cancelledError();
    setProgress(t("readingFile"), st.file.name, null);
    return fileBytes(st.file).then(function(data){
      return ff.writeFile(inName, data);
    }).then(function(){ return xWriteExtras(ff, job); }).then(function(){
      var i=0;
      function attempt(){
        if(!alive()) throw cancelledError();
        if(i>=job.attempts.length){
          var noStream=ffLogs.join("\n").match(/does not contain any stream|matches no streams|no streams|simple filtergraph|matches no stream/i);
          throw new Error(job.audioOut && noStream ? tt("noAudio") : tt(id+"Failed"));
        }
        var args=job.attempts[i++];
        setProgress(tt(id+"Working"), statusText, 0);
        state._onProgress=function(p){
          if(isFinite(p) && alive()) setProgress(tt(id+"Working"), statusText, p);
        };
        return ff.deleteFile(outName).catch(function(){}).then(function(){
          return ff.exec(args);
        }).then(function(code){
          state._onProgress=null;
          if(!alive()) throw cancelledError();
          if(code!==0) return attempt();
          return ff.readFile(outName).then(function(data){
            if(!data || !data.length) return attempt();
            return new Blob([data],{type:TOOL_MIME[job.ext]||MIME[job.ext]||"application/octet-stream"});
          },function(){ return attempt(); });
        });
      }
      return attempt().then(function(blob){
        return ff.deleteFile(outName).catch(function(){}).then(function(){
          return ff.deleteFile(inName).catch(function(){});
        }).then(function(){ return xDeleteExtras(ff, job); })
          .then(function(){ return blob; });
      },function(e){
        return ff.deleteFile(inName).catch(function(){})
          .then(function(){ return xDeleteExtras(ff, job); })
          .then(function(){ throw e; });
      });
    });
  }).then(function(blob){
    if(!alive()) return;
    if(st.result) URL.revokeObjectURL(st.result.url);
    job.blob=blob; job.url=URL.createObjectURL(blob);
    delete job.attempts;
    st.result=job;
    finishToolRun(id);
    renderToolResult(id);
    var box=$(id+"-result");
    if(box) box.scrollIntoView({behavior:"smooth",block:"center"});
  }).catch(function(err){
    if(!alive()) return;
    finishToolRun(id);
    if(err && err._cancelled) return;
    st.error={msg:(err && err.message) ? err.message : tt(id+"Failed"),
              log:ffLogs.slice(-25).join("\n")};
    renderToolError(id);
    var box=$(id+"-error");
    if(box) box.scrollIntoView({behavior:"smooth",block:"center"});
  });
}

function toolMetaText(x){
  var xm=xMeta(x);
  if(xm) return xm;
  if(x.tool==="compress"){
    var p=Math.round((1-x.blob.size/x.srcSize)*100);
    return sizeText(x.srcSize)+" → "+sizeText(x.blob.size)+
      (p>0 ? " · "+tt("saved",{p:num(p)}) : "");
  }
  if(x.tool==="gif")
    return (x.dur==null?"":durText(x.dur)+" · ")+
      (x.gifWidth ? x.gifWidth+"px · " : "")+num(x.fps)+" FPS · "+sizeText(x.blob.size);
  if(x.tool==="audio")
    return tcDec(x.start)+(x.end==null?"":" – "+tcDec(x.end))+" · MP3 "+x.bitrate+
      " kbps · "+sizeText(x.blob.size);
  return x.srcExt.toUpperCase()+" → "+x.ext.toUpperCase()+" · "+sizeText(x.blob.size);
}
function renderToolResult(id){
  if(id==="frames") return renderFramesResult();
  var st=toolState[id], box=$(id+"-result"), x=st.result;
  if(!box) return;
  if(!x){ box.innerHTML=""; return; }
  var stage = x.kind==="gif" || x.kind==="image"
    ? '<img src="'+x.url+'" alt="'+esc(tt(x.tool+"Name"))+'" />'
    : x.kind==="audio"
    ? '<div class="audio-box"><span class="ic" aria-hidden="true">'+TOOL_ICONS.audio+'</span>' +
      '<audio controls preload="metadata" src="'+x.url+'"></audio></div>'
    : x.kind==="file"
    ? '<div class="file-box"><b>'+esc(x.ext.toUpperCase())+'</b><p>'+esc(tt("noPreview"))+'</p></div>'
    : '<video controls playsinline preload="metadata" src="'+x.url+'"></video>';
  var detail;
  if(id==="compress"){
    var p=Math.round((1-x.blob.size/x.srcSize)*100);
    detail='<div class="size-compare">' +
      '<div class="box"><small>'+esc(tt("before"))+'</small><b>'+sizeText(x.srcSize)+'</b></div>' +
      '<span class="to" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span>' +
      '<div class="box new"><small>'+esc(tt("after"))+'</small><b>'+sizeText(x.blob.size)+'</b></div></div>' +
      (p>0 ? '<p class="saved">'+esc(tt("saved",{p:num(p)}))+'</p>'
           : '<p class="saved bad">'+esc(tt("grew"))+'</p>');
  }else{
    var specs=[["format",x.ext.toUpperCase()],["fileSize",sizeText(x.blob.size)]];
    if(x.dur!=null && id!=="convert") specs.push(["duration",durText(x.dur)]);
    if(x.dims) specs.push(["resolution",x.dims]);
    if(id==="gif" && x.gifWidth) specs.push(["width",x.gifWidth+"px"]);
    if(id==="gif") specs.push(["fps",num(x.fps)+" FPS"]);
    if(id==="audio") specs.push(["bitrate",x.bitrate+" kbps"]);
    detail='<div class="specs">'+specs.map(function(s){
      return '<div class="spec"><small>'+esc(tt(s[0]))+'</small><b>'+esc(s[1])+'</b></div>';
    }).join("")+'</div>';
  }
  box.innerHTML='<div class="card tool-result"><div class="res-grid">' +
    '<div class="stage">'+stage+'</div>' +
    '<div class="meta"><h2><span class="tick" aria-hidden="true"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12.5 9.5 18 20 6.5"/></svg></span>'+
    esc(tt("resultReady"))+'</h2>'+detail +
    '<p class="fn">'+esc(x.name)+'</p>' +
    '<div class="acts"><button class="btn btn-primary" id="'+id+'-download">' +
    '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v11"/><path d="m7 10.5 5 5 5-5"/><path d="M4 19h16"/></svg>'+
    esc(tt("download"))+'</button>' +
    '<button class="btn btn-ghost" id="'+id+'-another">'+esc(tt("another"))+'</button></div>' +
    '</div></div></div>';
  $(id+"-download").addEventListener("click",function(){
    openDownload({kind:"clip", item:x, back:id});
  });
  $(id+"-another").addEventListener("click",function(){
    if(state.running) return;
    if(id==="screen" || id==="webcam"){ st.result=null; renderRecorderPage(id); return; }
    if($(id+"-file")) $(id+"-file").click();
  });
}
function applyToolLanguage(){
  renderToolsMenu();
  renderToolsLanding();
  if(typeof renderAllTools==="function") renderAllTools();
  TOOL_IDS.forEach(renderToolPage);
}
function initTools(){
  var btn=$("tools-btn"), panel=$("tools-panel");
  btn.addEventListener("click",function(ev){
    ev.stopPropagation();
    var open=panel.hidden;
    panel.hidden=!open;
    btn.setAttribute("aria-expanded", open ? "true" : "false");
  });
  document.addEventListener("click",function(ev){
    if(!panel.hidden && !(ev.target.closest && ev.target.closest(".tools-menu")))
      closeToolsMenu();
  });
  document.addEventListener("keydown",function(ev){
    if(ev.key==="Escape") closeToolsMenu();
  });
  applyToolLanguage();
}

/* ---------- ten more tools: merge, 9:16 blur, soundtrack, watermark,
   rotate, volume, loop, reverse, fade, frames ----------
   They plug into the same framework as the first four tools (menu, landing
   shelf, FFmpeg engine, progress bar, download page). Only the controls,
   the FFmpeg jobs and a few special pages are new: merge takes several
   clips, frames are grabbed with the browser's own decoder (the wasm MJPEG
   encoder crashes on large frames), and the watermark text is drawn on a
   canvas first, because the FFmpeg core ships no fonts -- that is also what
   makes Bengali and Hindi watermark text come out right. */
var XT={
bn:{
  toolsSub:"স্প্লিটের পাশাপাশি কমপ্রেস, GIF, জোড়া দেওয়া, 9:16 ব্লার, গান বদল, ওয়াটারমার্ক, লুপ, রিভার্সসহ মোট ২৫টা টুল — সবই ফ্রি, ব্রাউজারেই, ফাইল আপলোড ছাড়া।",
  mergeName:"ভিডিও জোড়া দেওয়া",
  mergeShort:"একাধিক ক্লিপ সাজিয়ে একসঙ্গে জুড়ে একটা ভিডিও বানান — মাপ আলাদা হলেও চলবে।",
  mergeSub:"যত খুশি ক্লিপ দিন, ওপরে-নিচে করে ক্রম ঠিক করুন, তারপর জুড়ে দিন। মাপ বা ফরম্যাট আলাদা হলে সবগুলো এক মাপে এনে জোড়া হবে, শব্দসহ।",
  mergeStep2:"ক্লিপগুলো কোন ক্রমে থাকবে সেটা সাজিয়ে নিন, আর তৈরি ভিডিওর মাপ বেছে নিন।",
  mergeRun:"ক্লিপগুলো জুড়ে দিন", mergeWorking:"জোড়া দেওয়া হচ্ছে…",
  mergeError:"জোড়া দেওয়া গেল না",
  mergeFailed:"জোড়া দিতে গিয়ে FFmpeg থেমে গেছে। কম মাপে বা কম ক্লিপ দিয়ে আবার চেষ্টা করুন।",
  mergeDrop:"ক্লিপগুলো এখানে টেনে আনুন",
  mergeChoose:"ক্লিপ বেছে নিন", mergeAddMore:"আরও ক্লিপ যোগ করুন",
  mergeNeed2:"জোড়া দিতে অন্তত দুটো ক্লিপ লাগবে।",
  mergeClips:"{n}টি ক্লিপ", mergeOrder:"এই ক্রমেই জোড়া হবে — তীর চিহ্ন দিয়ে ওপরে-নিচে করুন।",
  mergeSize:"তৈরি ভিডিওর মাপ", mergeFirst:"প্রথম ক্লিপের মাপ",
  mergeSizeHelp:"বাকি ক্লিপগুলো এই মাপে বসানো হবে — ক্রপ না করে, দরকার হলে পাশে কালো জায়গা রেখে। মাপ কমালে কাজ দ্রুত হবে।",
  mergeClipWorking:"{i} / {n} নম্বর ক্লিপ তৈরি হচ্ছে",
  mergeJoining:"সব ক্লিপ একসঙ্গে জোড়া হচ্ছে",
  moveUp:"ওপরে তুলুন", moveDown:"নিচে নামান", removeClip:"ক্লিপটা বাদ দিন",
  verticalName:"9:16 ব্লার ব্যাকগ্রাউন্ড",
  verticalShort:"ল্যান্ডস্কেপ ভিডিও ক্রপ না করে পেছনে ব্লার দিয়ে ভার্টিক্যাল করুন — Reels আর Shorts-এর জন্য।",
  verticalSub:"আসল ভিডিওটা পুরোটাই মাঝখানে থাকবে, চারপাশের খালি জায়গা ভরবে ওই ভিডিওরই ঝাপসা বড় সংস্করণ। কিছুই কাটা পড়বে না।",
  verticalStep2:"অনুপাত, মাপ আর ব্লারের মাত্রা বেছে নিন। Reels আর Shorts-এর জন্য 9:16-ই ঠিক মাপ।",
  verticalRun:"ভার্টিক্যাল ভিডিও বানান", verticalWorking:"ব্লার ব্যাকগ্রাউন্ড বসানো হচ্ছে…",
  verticalError:"ভার্টিক্যাল করা গেল না",
  verticalFailed:"কাজটা করতে গিয়ে FFmpeg থেমে গেছে। ছোট মাপে বা ছোট ফাইল দিয়ে আবার চেষ্টা করুন।",
  xRatio:"অনুপাত", xOutSize:"তৈরি ভিডিওর মাপ",
  xBlur:"ব্লারের মাত্রা", blurSoft:"হালকা", blurMed:"মাঝারি", blurStrong:"বেশি",
  verticalHelp:"9:16 হলো Reels, Shorts আর TikTok-এর মাপ; 1:1 ফিড পোস্টের, 4:5 ইনস্টাগ্রাম পোস্টের। 720 প্রস্থে কাজ অনেক দ্রুত হয়।",
  soundtrackName:"গান / অডিও বদল",
  soundtrackShort:"ভিডিওর শব্দ সরিয়ে নিজের গান বা ভয়েস বসান, কিংবা আসল শব্দের সঙ্গে মিশিয়ে দিন।",
  soundtrackSub:"ভিডিও দিন, তারপর গান বা ভয়েসের ফাইল দিন। গান ছোট হলে নিজে থেকেই বারবার চলবে, লম্বা হলে ভিডিওর শেষে কেটে যাবে।",
  soundtrackStep2:"গান বা ভয়েসের ফাইল বেছে নিন, আসল শব্দ থাকবে কি না ঠিক করুন, তারপর ভলিউম মিলিয়ে নিন।",
  soundtrackRun:"নতুন শব্দ বসান", soundtrackWorking:"শব্দ বসানো হচ্ছে…",
  soundtrackError:"শব্দ বসানো গেল না",
  soundtrackFailed:"শব্দ বসাতে গিয়ে FFmpeg থেমে গেছে। অন্য গানের ফাইল দিয়ে আবার চেষ্টা করুন।",
  sndFile:"গান / ভয়েস ফাইল", sndChoose:"গান বা ভয়েস বেছে নিন",
  sndChange:"অন্য গান নিন",
  sndNone:"MP3, WAV, M4A — এমনকি আরেকটা ভিডিওর শব্দও চলবে।",
  sndNeed:"আগে গান বা ভয়েসের ফাইলটা বেছে নিন।",
  sndMode:"আসল শব্দের কী হবে?",
  sndReplace:"সরিয়ে ফেলুন", sndReplaceSub:"শুধু নতুন গান বা ভয়েসই শোনা যাবে",
  sndMix:"দুটোই রাখুন", sndMixSub:"আসল শব্দের ওপর গান — ব্যাকগ্রাউন্ড মিউজিকের জন্য",
  musicVol:"গানের ভলিউম", origVol:"আসল শব্দের ভলিউম",
  sndHelp:"ভিডিওর ছবি সাধারণত হুবহু কপি হয়, তাই কোয়ালিটি একটুও কমে না আর কাজটাও দ্রুত হয়।",
  watermarkName:"লেখা / ওয়াটারমার্ক",
  watermarkShort:"ভিডিওর ওপর নিজের নাম, চ্যানেলের নাম বা যেকোনো লেখা বসান — বাংলা লেখাও চলবে।",
  watermarkSub:"লেখাটা লিখুন, কোথায় বসবে আর কত বড় হবে বেছে নিন। পুরো ভিডিও জুড়েই লেখাটা থাকবে — বাংলা, English, हिन्दी সবই ঠিকমতো আসবে।",
  watermarkStep2:"লেখা লিখুন, জায়গা আর আকার বেছে নিন। নিচে লেখাটা কেমন দেখাবে সেটাও দেখতে পাবেন।",
  watermarkRun:"লেখা বসান", watermarkWorking:"লেখা বসানো হচ্ছে…",
  watermarkError:"লেখা বসানো গেল না",
  watermarkFailed:"লেখা বসাতে গিয়ে FFmpeg থেমে গেছে। ছোট ফাইল দিয়ে আবার চেষ্টা করুন।",
  wmText:"কী লেখা থাকবে?", wmPlaceholder:"যেমন: ClipForge · @DeshExam",
  wmNeed:"আগে লেখাটা লিখুন।",
  wmPos:"কোথায় বসবে?",
  posBR:"নিচে ডানদিকে", posBL:"নিচে বামদিকে", posTR:"ওপরে ডানদিকে",
  posTL:"ওপরে বামদিকে", posC:"মাঝখানে",
  wmSize:"লেখার আকার", sizeS:"ছোট", sizeM:"মাঝারি", sizeL:"বড়",
  wmStyle:"ধরন", wmPill:"কালো পট্টির ওপর", wmPlain:"শুধু লেখা, ছায়াসহ",
  wmHelp:"কালো পট্টি থাকলে যেকোনো দৃশ্যেই লেখা পড়া যায়। লেখা বেশি লম্বা হলে নিজে থেকেই ছোট হয়ে মাপে বসবে।",
  rotateName:"ঘোরানো ও উল্টানো",
  rotateShort:"পাশ ফিরে থাকা ভিডিও সোজা করুন, কিংবা আয়নার মতো উল্টে দিন।",
  rotateSub:"ফোনে তোলা ভিডিও পাশ ফিরে থাকলে ৯০ ডিগ্রি ঘুরিয়ে সোজা করুন। আয়নার মতো উল্টানোও এখানেই।",
  rotateStep2:"কোনদিকে ঘোরাবেন বা কীভাবে উল্টাবেন সেটা বেছে নিন।",
  rotateRun:"ঘুরিয়ে দিন", rotateWorking:"ঘোরানো হচ্ছে…",
  rotateError:"ঘোরানো গেল না",
  rotateFailed:"ঘোরাতে গিয়ে FFmpeg থেমে গেছে। ছোট ফাইল দিয়ে আবার চেষ্টা করুন।",
  rotLabel:"কী করবেন?",
  rotCW:"৯০° ডানদিকে", rotCCW:"৯০° বামদিকে", rot180:"১৮০° উল্টো",
  flipH:"আয়না (বাম-ডান)", flipV:"ওপর-নিচ উল্টো",
  rotHelp:"৯০ ডিগ্রি ঘোরালে ল্যান্ডস্কেপ ভিডিও ভার্টিক্যাল হয়ে যাবে, আর উল্টোটাও। শব্দ যেমন আছে তেমনই থাকবে।",
  volumeName:"ভলিউম বাড়ানো-কমানো",
  volumeShort:"শব্দ খুব আস্তে হলে জোরে করুন, বেশি জোরে হলে কমান — ভিডিও আর অডিও দুটোতেই।",
  volumeSub:"কতটা জোরে বা আস্তে হবে বেছে নিন। ভিডিওর ছবি হুবহু থাকবে, শুধু শব্দটাই বদলাবে।",
  volumeStep2:"ভলিউম কত হবে বেছে নিন। আস্তে শব্দের জন্য ২০০% সাধারণত যথেষ্ট।",
  volumeRun:"ভলিউম বদলান", volumeWorking:"ভলিউম বদলানো হচ্ছে…",
  volumeError:"ভলিউম বদলানো গেল না",
  volumeFailed:"ভলিউম বদলাতে গিয়ে FFmpeg থেমে গেছে। অন্য ফাইল দিয়ে আবার চেষ্টা করুন।",
  volLabel:"নতুন ভলিউম",
  volHelp:"১০০%-এর বেশি করলে জোরে জায়গাগুলো ফেটে যাওয়া ঠেকাতে সীমা বসানো থাকে। তবু ৩০০%-এ শব্দ একটু চাপা লাগতে পারে।",
  loopName:"ভিডিও লুপ",
  loopShort:"ছোট ক্লিপ বারবার চালিয়ে লম্বা করুন — কতবার, বা মোট কত মিনিট হবে ঠিক করে দিন।",
  loopSub:"১০ সেকেন্ডের ক্লিপ থেকে ৩ মিনিটের ভিডিও — ক্লিপটা পরপর বসে যাবে, মাঝখানে কোনো ফাঁক থাকবে না।",
  loopStep2:"কতবার চলবে, নাকি মোট কত লম্বা হবে — যেকোনো একটা ঠিক করে দিন।",
  loopRun:"লুপ বানান", loopWorking:"লুপ বানানো হচ্ছে…",
  loopError:"লুপ বানানো গেল না",
  loopFailed:"লুপ বানাতে গিয়ে FFmpeg থেমে গেছে। কম বার বা ছোট ক্লিপ দিয়ে আবার চেষ্টা করুন।",
  loopByTimes:"কতবার চলবে", loopByTarget:"মোট কত লম্বা",
  loopTimesL:"মোট কতবার?", loopTargetL:"মোট দৈর্ঘ্য",
  loopHelp:"সাধারণত ছবি হুবহু কপি হয় বলে কাজটা কয়েক সেকেন্ডেই হয়ে যায়, কোয়ালিটিও কমে না।",
  loopNeedDur:"এই ফাইলের ডিউরেশন পড়া যায়নি — “কতবার চলবে” বেছে নিন।",
  loopTooMany:"এতবার লুপ করলে ফাইল অনেক বড় হয়ে যাবে — একটু কমিয়ে নিন।",
  loopSummary:"{n} বার চলবে", loopTotal:"মোট {dur}",
  reverseName:"উল্টো চালানো",
  reverseShort:"ভিডিও পেছন থেকে সামনে চালান — শব্দসহ উল্টো, বা শব্দ ছাড়া।",
  reverseSub:"শেষ দৃশ্য থেকে শুরু হয়ে প্রথম দৃশ্যে শেষ হবে। লাফ, পানি পড়া, ধোঁয়া — এসব দৃশ্যে দারুণ লাগে।",
  reverseStep2:"শব্দও উল্টো হবে কি না আর মাপ বেছে নিন। ছোট ক্লিপে সবচেয়ে ভালো কাজ করে।",
  reverseRun:"উল্টো করে দিন", reverseWorking:"উল্টো করা হচ্ছে…",
  reverseError:"উল্টো করা গেল না",
  reverseFailed:"উল্টো করতে গিয়ে FFmpeg থেমে গেছে — মেমরি ফুরিয়ে গিয়ে থাকতে পারে। ছোট ক্লিপ বা কম মাপে আবার চেষ্টা করুন।",
  revAudioL:"শব্দের কী হবে?", revSound:"শব্দও উল্টো", revMute:"শব্দ ছাড়া",
  revHelp:"উল্টো করতে পুরো ক্লিপটা মেমরিতে রাখতে হয়, তাই সর্বোচ্চ ৬০ সেকেন্ড আর 720p-তে সবচেয়ে নিরাপদ। লম্বা ভিডিও হলে আগে স্প্লিটার দিয়ে কেটে নিন।",
  revTooLong:"উল্টো করতে ক্লিপটা সর্বোচ্চ {n} সেকেন্ডের হতে হবে — আগে স্প্লিটার দিয়ে কেটে নিন।",
  revNeedDur:"এই ফাইলের ডিউরেশন পড়া যায়নি, তাই উল্টো করা যাচ্ছে না। MP4 বা WebM দিয়ে চেষ্টা করুন।",
  fadeName:"ফেড ইন / আউট",
  fadeShort:"শুরুতে ধীরে ধীরে আসা, শেষে ধীরে ধীরে মিলিয়ে যাওয়া — ছবি আর শব্দ দুটোতেই।",
  fadeSub:"কালো থেকে ধীরে ধীরে দৃশ্য ফুটে উঠবে, শেষে আবার কালোয় মিলিয়ে যাবে। ভিডিওটা অনেক বেশি গোছানো লাগবে।",
  fadeStep2:"শুরু আর শেষের ফেড কত সেকেন্ডের হবে বেছে নিন।",
  fadeRun:"ফেড বসান", fadeWorking:"ফেড বসানো হচ্ছে…",
  fadeError:"ফেড বসানো গেল না",
  fadeFailed:"ফেড বসাতে গিয়ে FFmpeg থেমে গেছে। ছোট ফাইল দিয়ে আবার চেষ্টা করুন।",
  fadeInL:"শুরুতে ফেড ইন", fadeOutL:"শেষে ফেড আউট", fadeNone:"নেই",
  fadeAudioL:"শব্দেও ফেড?", xYes:"হ্যাঁ", xNo:"না",
  fadeHelp:"১ সেকেন্ডের ফেডই বেশিরভাগ ভিডিওতে ঠিক লাগে। গানের ভিডিওতে শেষে ২–৩ সেকেন্ড দিলে আরও মসৃণ হয়।",
  fadeNeedOne:"অন্তত একদিকে ফেড বেছে নিন।",
  fadeNeedDur:"এই ফাইলের ডিউরেশন পড়া যায়নি, তাই শেষে ফেড আউট বসানো যাচ্ছে না।",
  fadeTooLong:"ফেড দুটো মিলিয়ে ভিডিওর চেয়ে লম্বা হয়ে যাচ্ছে — একটু কমিয়ে নিন।",
  framesName:"ফ্রেম বের করা",
  framesShort:"প্রতি সেকেন্ডে একটা করে ছবি বের করে সব এক ZIP-এ নিন — থাম্বনেইল বাছাইয়ের জন্য।",
  framesSub:"কত সেকেন্ড পরপর ছবি নেবেন ঠিক করুন। সব ছবি ক্রম নম্বরসহ একটা ZIP-এ পাবেন, আগে এখানেই দেখে নিতে পারবেন।",
  framesStep2:"ব্যবধান, ছবির ফরম্যাট আর মাপ বেছে নিন।",
  framesRun:"ছবিগুলো বের করুন", framesWorking:"ছবি বের করা হচ্ছে…",
  framesError:"ছবি বের করা গেল না",
  framesFailed:"ছবি বের করতে গিয়ে সমস্যা হয়েছে। অন্য ফাইল দিয়ে আবার চেষ্টা করুন।",
  frameEveryL:"কত সেকেন্ড পরপর?", frameFmtL:"ছবির ফরম্যাট", frameWidthL:"ছবির মাপ",
  framesHelp:"JPG ছোট ফাইল দেয়, PNG একদম পরিষ্কার কিন্তু অনেক বড়। থাম্বনেইলের জন্য JPG-ই যথেষ্ট।",
  framesCount:"{n}টি ছবি",
  framesTooMany:"এতে {n}-এর বেশি ছবি হবে — ব্যবধানটা একটু বাড়িয়ে নিন।",
  framesNeedPreview:"ব্রাউজার এই ফাইলটা চালাতে পারছে না, তাই ছবি বের করা যাচ্ছে না। MP4 বা WebM দিয়ে চেষ্টা করুন, কিংবা আগে কনভার্টার দিয়ে MP4 করে নিন।",
  framesZip:"সব ছবি ZIP-এ ডাউনলোড করুন",
  framesMore:"আরও {n}টি ছবি ZIP-এর ভেতরে আছে।",
  framesNote:"ছবিগুলো ব্রাউজারের নিজের ডিকোডার দিয়ে বের হয় — দ্রুত, পেজটা খোলা রাখুন।",
  xFastNote:"ছবি সাধারণত হুবহু কপি হয়, তাই কাজটা দ্রুত হয় আর কোয়ালিটি কমে না।",
  xSummaryMp4:"MP4 হয়ে বেরোবে"
},
en:{
  toolsSub:"Alongside the splitter: compress, GIF, merge, 9:16 blur, replace audio, watermark, loop, reverse and more — 25 tools in all, free, in your browser, with no upload.",
  mergeName:"Video Merge",
  mergeShort:"Arrange several clips and join them into one video — different sizes are fine.",
  mergeSub:"Add as many clips as you like, move them up and down into order, then join them. Clips of different sizes or formats are brought to one size first, sound included.",
  mergeStep2:"Put the clips in the order you want and pick the size of the finished video.",
  mergeRun:"Join the clips", mergeWorking:"Joining clips…",
  mergeError:"Could not join the clips",
  mergeFailed:"FFmpeg stopped while joining. Try a smaller size or fewer clips.",
  mergeDrop:"Drag your clips here",
  mergeChoose:"Choose clips", mergeAddMore:"Add more clips",
  mergeNeed2:"Joining needs at least two clips.",
  mergeClips:"{n} clips", mergeOrder:"They will be joined in this order — use the arrows to move a clip up or down.",
  mergeSize:"Size of the finished video", mergeFirst:"First clip's size",
  mergeSizeHelp:"The other clips are fitted into this size without cropping, with black bars where needed. A smaller size works faster.",
  mergeClipWorking:"Preparing clip {i} of {n}",
  mergeJoining:"Joining all the clips together",
  moveUp:"Move up", moveDown:"Move down", removeClip:"Remove this clip",
  verticalName:"9:16 Blur Background",
  verticalShort:"Make a landscape video vertical without cropping, with a blurred fill behind it — for Reels and Shorts.",
  verticalSub:"The whole original video stays in the middle, and the empty space around it is filled with a blurred, enlarged copy of itself. Nothing is cut off.",
  verticalStep2:"Pick the ratio, the size and how strong the blur is. 9:16 is the Reels and Shorts shape.",
  verticalRun:"Make the vertical video", verticalWorking:"Adding the blurred background…",
  verticalError:"Could not make it vertical",
  verticalFailed:"FFmpeg stopped on this one. Try a smaller size or a shorter file.",
  xRatio:"Ratio", xOutSize:"Size of the finished video",
  xBlur:"Blur strength", blurSoft:"Soft", blurMed:"Medium", blurStrong:"Strong",
  verticalHelp:"9:16 is Reels, Shorts and TikTok; 1:1 is a feed post, 4:5 an Instagram post. 720 wide works much faster.",
  soundtrackName:"Replace Audio",
  soundtrackShort:"Remove a video's sound and add your own music or voice, or mix it under the original.",
  soundtrackSub:"Give the video, then the music or voice file. Short music repeats by itself; long music is cut where the video ends.",
  soundtrackStep2:"Choose the music or voice file, decide whether the original sound stays, then balance the volumes.",
  soundtrackRun:"Add the new sound", soundtrackWorking:"Adding the sound…",
  soundtrackError:"Could not add the sound",
  soundtrackFailed:"FFmpeg stopped while adding the sound. Try another music file.",
  sndFile:"Music / voice file", sndChoose:"Choose music or voice",
  sndChange:"Choose other music",
  sndNone:"MP3, WAV, M4A — even the sound of another video works.",
  sndNeed:"Choose the music or voice file first.",
  sndMode:"What happens to the original sound?",
  sndReplace:"Remove it", sndReplaceSub:"Only the new music or voice is heard",
  sndMix:"Keep both", sndMixSub:"Music over the original sound — for background music",
  musicVol:"Music volume", origVol:"Original sound volume",
  sndHelp:"The picture is usually copied exactly, so quality does not drop at all and the job is quick.",
  watermarkName:"Text / Watermark",
  watermarkShort:"Put your name, your channel name or any text over the video — Bengali text works too.",
  watermarkSub:"Type the text, pick where it sits and how big it is. It stays for the whole video, and বাংলা, English and हिन्दी all come out correctly.",
  watermarkStep2:"Type the text and pick the place and size. You can see how the text will look below.",
  watermarkRun:"Add the text", watermarkWorking:"Adding the text…",
  watermarkError:"Could not add the text",
  watermarkFailed:"FFmpeg stopped while adding the text. Try a shorter file.",
  wmText:"What should the text say?", wmPlaceholder:"For example: ClipForge · @DeshExam",
  wmNeed:"Type the text first.",
  wmPos:"Where should it sit?",
  posBR:"Bottom right", posBL:"Bottom left", posTR:"Top right",
  posTL:"Top left", posC:"Centre",
  wmSize:"Text size", sizeS:"Small", sizeM:"Medium", sizeL:"Large",
  wmStyle:"Style", wmPill:"On a dark pill", wmPlain:"Text only, with shadow",
  wmHelp:"A dark pill keeps the text readable over any scene. Long text shrinks by itself to fit.",
  rotateName:"Rotate & Flip",
  rotateShort:"Straighten a sideways video, or flip it like a mirror.",
  rotateSub:"A phone video lying on its side turns upright with a 90 degree rotation. Mirror flips are here too.",
  rotateStep2:"Pick which way to turn it, or how to flip it.",
  rotateRun:"Rotate it", rotateWorking:"Rotating…",
  rotateError:"Could not rotate it",
  rotateFailed:"FFmpeg stopped while rotating. Try a shorter file.",
  rotLabel:"What should happen?",
  rotCW:"90° right", rotCCW:"90° left", rot180:"180° upside down",
  flipH:"Mirror (left-right)", flipV:"Flip top-bottom",
  rotHelp:"A 90 degree turn makes a landscape video vertical, and the other way round. The sound stays as it is.",
  volumeName:"Volume Changer",
  volumeShort:"Make quiet sound louder or loud sound quieter — for video and audio alike.",
  volumeSub:"Pick how loud or quiet it should be. The picture stays exactly as it was; only the sound changes.",
  volumeStep2:"Pick the new volume. 200% is usually enough for quiet sound.",
  volumeRun:"Change the volume", volumeWorking:"Changing the volume…",
  volumeError:"Could not change the volume",
  volumeFailed:"FFmpeg stopped while changing the volume. Try another file.",
  volLabel:"New volume",
  volHelp:"Above 100% a limiter keeps the loud parts from cracking. At 300% the sound may still feel a little squashed.",
  loopName:"Video Loop",
  loopShort:"Repeat a short clip to make it long — set how many times, or the total length.",
  loopSub:"A 3 minute video from a 10 second clip: the clip is laid end to end with no gap in between.",
  loopStep2:"Set either how many times it plays, or how long the result should be.",
  loopRun:"Make the loop", loopWorking:"Making the loop…",
  loopError:"Could not make the loop",
  loopFailed:"FFmpeg stopped while looping. Try fewer repeats or a shorter clip.",
  loopByTimes:"How many times", loopByTarget:"Total length",
  loopTimesL:"How many times in all?", loopTargetL:"Total length",
  loopHelp:"The picture is usually copied exactly, so this takes seconds and loses no quality.",
  loopNeedDur:"This file's duration could not be read — choose “How many times” instead.",
  loopTooMany:"That many repeats would make a huge file — bring it down a little.",
  loopSummary:"Plays {n} times", loopTotal:"{dur} in all",
  reverseName:"Reverse Video",
  reverseShort:"Play a video backwards — with reversed sound, or silent.",
  reverseSub:"It starts at the last scene and ends at the first. Jumps, pouring water and smoke look wonderful this way.",
  reverseStep2:"Decide about the sound and pick a size. Short clips work best.",
  reverseRun:"Reverse it", reverseWorking:"Reversing…",
  reverseError:"Could not reverse it",
  reverseFailed:"FFmpeg stopped while reversing — it may have run out of memory. Try a shorter clip or a smaller size.",
  revAudioL:"What about the sound?", revSound:"Reverse the sound too", revMute:"No sound",
  revHelp:"Reversing holds the whole clip in memory, so 60 seconds at most and 720p is safest. Cut a long video with the splitter first.",
  revTooLong:"A clip can be at most {n} seconds to reverse — cut it with the splitter first.",
  revNeedDur:"This file's duration could not be read, so it cannot be reversed. Try an MP4 or WebM.",
  fadeName:"Fade In / Out",
  fadeShort:"Ease in at the start and melt away at the end — picture and sound both.",
  fadeSub:"The scene rises slowly out of black and sinks back into it at the end. The video feels far more finished.",
  fadeStep2:"Pick how many seconds the fades at the start and end should take.",
  fadeRun:"Add the fades", fadeWorking:"Adding the fades…",
  fadeError:"Could not add the fades",
  fadeFailed:"FFmpeg stopped while adding the fades. Try a shorter file.",
  fadeInL:"Fade in at the start", fadeOutL:"Fade out at the end", fadeNone:"None",
  fadeAudioL:"Fade the sound too?", xYes:"Yes", xNo:"No",
  fadeHelp:"A 1 second fade suits most videos. For a music video, 2–3 seconds at the end feels smoother.",
  fadeNeedOne:"Pick a fade on at least one side.",
  fadeNeedDur:"This file's duration could not be read, so a fade out at the end cannot be placed.",
  fadeTooLong:"The two fades together are longer than the video — shorten them a little.",
  framesName:"Frame Extractor",
  framesShort:"Take one picture every second and get them all in a ZIP — for choosing a thumbnail.",
  framesSub:"Set how often to take a picture. They all arrive numbered in one ZIP, and you can look through them here first.",
  framesStep2:"Pick the interval, the picture format and the size.",
  framesRun:"Extract the pictures", framesWorking:"Extracting pictures…",
  framesError:"Could not extract the pictures",
  framesFailed:"Something went wrong while extracting the pictures. Try another file.",
  frameEveryL:"One picture every…", frameFmtL:"Picture format", frameWidthL:"Picture size",
  framesHelp:"JPG gives small files; PNG is perfectly clean but much bigger. JPG is plenty for thumbnails.",
  framesCount:"{n} pictures",
  framesTooMany:"That would be more than {n} pictures — widen the interval a little.",
  framesNeedPreview:"The browser cannot play this file, so pictures cannot be taken from it. Try an MP4 or WebM, or convert it to MP4 first.",
  framesZip:"Download all pictures in a ZIP",
  framesMore:"{n} more pictures are inside the ZIP.",
  framesNote:"The pictures come from the browser's own decoder — quick; keep the page open.",
  xFastNote:"The picture is usually copied exactly, so the job is quick and loses no quality.",
  xSummaryMp4:"Comes out as MP4"
},
hi:{
  toolsSub:"स्प्लिटर के साथ कंप्रेस, GIF, जोड़ना, 9:16 ब्लर, गाना बदलना, वॉटरमार्क, लूप, रिवर्स समेत कुल 25 टूल — सब फ़्री, ब्राउज़र में ही, बिना अपलोड।",
  mergeName:"वीडियो जोड़ना",
  mergeShort:"कई क्लिप सजाकर एक साथ जोड़कर एक वीडियो बनाएँ — अलग-अलग साइज़ भी चलेंगे।",
  mergeSub:"जितनी चाहें क्लिप दें, ऊपर-नीचे करके क्रम ठीक करें, फिर जोड़ दें। साइज़ या फ़ॉर्मैट अलग हो तो सब एक साइज़ में आकर जुड़ेंगी, आवाज़ समेत।",
  mergeStep2:"क्लिप किस क्रम में रहेंगी यह सजा लें, और तैयार वीडियो का साइज़ चुनें।",
  mergeRun:"क्लिप जोड़ दें", mergeWorking:"जोड़ा जा रहा है…",
  mergeError:"जोड़ा नहीं जा सका",
  mergeFailed:"जोड़ते समय FFmpeg रुक गया। छोटे साइज़ में या कम क्लिप से फिर कोशिश करें।",
  mergeDrop:"क्लिप यहाँ खींचकर लाएँ",
  mergeChoose:"क्लिप चुनें", mergeAddMore:"और क्लिप जोड़ें",
  mergeNeed2:"जोड़ने के लिए कम से कम दो क्लिप चाहिए।",
  mergeClips:"{n} क्लिप", mergeOrder:"इसी क्रम में जुड़ेंगी — तीर से ऊपर-नीचे करें।",
  mergeSize:"तैयार वीडियो का साइज़", mergeFirst:"पहली क्लिप का साइज़",
  mergeSizeHelp:"बाकी क्लिप इसी साइज़ में बैठाई जाएँगी — बिना क्रॉप, ज़रूरत हो तो किनारे काली जगह के साथ। साइज़ छोटा रखने से काम तेज़ होगा।",
  mergeClipWorking:"{i} / {n} नंबर की क्लिप तैयार हो रही है",
  mergeJoining:"सारी क्लिप एक साथ जोड़ी जा रही हैं",
  moveUp:"ऊपर ले जाएँ", moveDown:"नीचे ले जाएँ", removeClip:"यह क्लिप हटा दें",
  verticalName:"9:16 ब्लर बैकग्राउंड",
  verticalShort:"लैंडस्केप वीडियो को क्रॉप किए बिना पीछे ब्लर देकर वर्टिकल करें — Reels और Shorts के लिए।",
  verticalSub:"असली वीडियो पूरा बीच में रहेगा, चारों ओर की खाली जगह उसी वीडियो की धुंधली बड़ी कॉपी से भरेगी। कुछ भी कटेगा नहीं।",
  verticalStep2:"अनुपात, साइज़ और ब्लर की मात्रा चुनें। Reels और Shorts के लिए 9:16 ही सही आकार है।",
  verticalRun:"वर्टिकल वीडियो बनाएँ", verticalWorking:"ब्लर बैकग्राउंड लगाया जा रहा है…",
  verticalError:"वर्टिकल नहीं हो सका",
  verticalFailed:"यह काम करते समय FFmpeg रुक गया। छोटे साइज़ में या छोटी फ़ाइल से फिर कोशिश करें।",
  xRatio:"अनुपात", xOutSize:"तैयार वीडियो का साइज़",
  xBlur:"ब्लर की मात्रा", blurSoft:"हल्का", blurMed:"मध्यम", blurStrong:"ज़्यादा",
  verticalHelp:"9:16 Reels, Shorts और TikTok का आकार है; 1:1 फ़ीड पोस्ट का, 4:5 इंस्टाग्राम पोस्ट का। 720 चौड़ाई में काम बहुत तेज़ होता है।",
  soundtrackName:"गाना / ऑडियो बदलना",
  soundtrackShort:"वीडियो की आवाज़ हटाकर अपना गाना या वॉइस लगाएँ, या असली आवाज़ के साथ मिला दें।",
  soundtrackSub:"वीडियो दें, फिर गाने या वॉइस की फ़ाइल दें। गाना छोटा हो तो खुद बार-बार चलेगा, लंबा हो तो वीडियो के अंत पर कट जाएगा।",
  soundtrackStep2:"गाने या वॉइस की फ़ाइल चुनें, असली आवाज़ रहेगी या नहीं तय करें, फिर वॉल्यूम मिला लें।",
  soundtrackRun:"नई आवाज़ लगाएँ", soundtrackWorking:"आवाज़ लगाई जा रही है…",
  soundtrackError:"आवाज़ नहीं लग सकी",
  soundtrackFailed:"आवाज़ लगाते समय FFmpeg रुक गया। दूसरी गाने की फ़ाइल से फिर कोशिश करें।",
  sndFile:"गाना / वॉइस फ़ाइल", sndChoose:"गाना या वॉइस चुनें",
  sndChange:"दूसरा गाना लें",
  sndNone:"MP3, WAV, M4A — किसी दूसरे वीडियो की आवाज़ भी चलेगी।",
  sndNeed:"पहले गाने या वॉइस की फ़ाइल चुनें।",
  sndMode:"असली आवाज़ का क्या हो?",
  sndReplace:"हटा दें", sndReplaceSub:"सिर्फ़ नया गाना या वॉइस सुनाई देगी",
  sndMix:"दोनों रखें", sndMixSub:"असली आवाज़ के ऊपर गाना — बैकग्राउंड म्यूज़िक के लिए",
  musicVol:"गाने का वॉल्यूम", origVol:"असली आवाज़ का वॉल्यूम",
  sndHelp:"वीडियो की तस्वीर आम तौर पर हूबहू कॉपी होती है, इसलिए क्वालिटी बिल्कुल नहीं घटती और काम भी तेज़ होता है।",
  watermarkName:"टेक्स्ट / वॉटरमार्क",
  watermarkShort:"वीडियो के ऊपर अपना नाम, चैनल का नाम या कोई भी टेक्स्ट लगाएँ — हिंदी टेक्स्ट भी चलेगा।",
  watermarkSub:"टेक्स्ट लिखें, कहाँ बैठेगा और कितना बड़ा होगा चुनें। पूरे वीडियो में टेक्स्ट रहेगा — বাংলা, English, हिन्दी सब ठीक आएँगे।",
  watermarkStep2:"टेक्स्ट लिखें, जगह और आकार चुनें। नीचे टेक्स्ट कैसा दिखेगा, यह भी देख सकेंगे।",
  watermarkRun:"टेक्स्ट लगाएँ", watermarkWorking:"टेक्स्ट लगाया जा रहा है…",
  watermarkError:"टेक्स्ट नहीं लग सका",
  watermarkFailed:"टेक्स्ट लगाते समय FFmpeg रुक गया। छोटी फ़ाइल से फिर कोशिश करें।",
  wmText:"क्या लिखा रहे?", wmPlaceholder:"जैसे: ClipForge · @DeshExam",
  wmNeed:"पहले टेक्स्ट लिखें।",
  wmPos:"कहाँ बैठेगा?",
  posBR:"नीचे दाएँ", posBL:"नीचे बाएँ", posTR:"ऊपर दाएँ",
  posTL:"ऊपर बाएँ", posC:"बीच में",
  wmSize:"टेक्स्ट का आकार", sizeS:"छोटा", sizeM:"मध्यम", sizeL:"बड़ा",
  wmStyle:"तरीका", wmPill:"काली पट्टी पर", wmPlain:"सिर्फ़ टेक्स्ट, छाया के साथ",
  wmHelp:"काली पट्टी हो तो किसी भी दृश्य पर टेक्स्ट पढ़ा जाता है। टेक्स्ट ज़्यादा लंबा हो तो खुद छोटा होकर बैठ जाएगा।",
  rotateName:"घुमाना और पलटना",
  rotateShort:"करवट लिए वीडियो को सीधा करें, या आईने की तरह पलट दें।",
  rotateSub:"फ़ोन से लिया वीडियो करवट पर हो तो 90 डिग्री घुमाकर सीधा करें। आईने जैसा पलटना भी यहीं है।",
  rotateStep2:"किस ओर घुमाना है या कैसे पलटना है, चुनें।",
  rotateRun:"घुमा दें", rotateWorking:"घुमाया जा रहा है…",
  rotateError:"घुमाया नहीं जा सका",
  rotateFailed:"घुमाते समय FFmpeg रुक गया। छोटी फ़ाइल से फिर कोशिश करें।",
  rotLabel:"क्या करना है?",
  rotCW:"90° दाएँ", rotCCW:"90° बाएँ", rot180:"180° उल्टा",
  flipH:"आईना (बाएँ-दाएँ)", flipV:"ऊपर-नीचे उल्टा",
  rotHelp:"90 डिग्री घुमाने से लैंडस्केप वीडियो वर्टिकल हो जाएगा, और उल्टा भी। आवाज़ जैसी है वैसी रहेगी।",
  volumeName:"वॉल्यूम बढ़ाना-घटाना",
  volumeShort:"आवाज़ बहुत धीमी हो तो तेज़ करें, ज़्यादा तेज़ हो तो घटाएँ — वीडियो और ऑडियो दोनों में।",
  volumeSub:"कितनी तेज़ या धीमी हो, चुनें। वीडियो की तस्वीर हूबहू रहेगी, सिर्फ़ आवाज़ बदलेगी।",
  volumeStep2:"वॉल्यूम कितना हो, चुनें। धीमी आवाज़ के लिए 200% आम तौर पर काफ़ी है।",
  volumeRun:"वॉल्यूम बदलें", volumeWorking:"वॉल्यूम बदला जा रहा है…",
  volumeError:"वॉल्यूम नहीं बदल सका",
  volumeFailed:"वॉल्यूम बदलते समय FFmpeg रुक गया। दूसरी फ़ाइल से फिर कोशिश करें।",
  volLabel:"नया वॉल्यूम",
  volHelp:"100% से ऊपर तेज़ हिस्सों को फटने से रोकने के लिए सीमा लगी रहती है। फिर भी 300% पर आवाज़ थोड़ी दबी लग सकती है।",
  loopName:"वीडियो लूप",
  loopShort:"छोटी क्लिप बार-बार चलाकर लंबी करें — कितनी बार, या कुल कितने मिनट, तय कर दें।",
  loopSub:"10 सेकंड की क्लिप से 3 मिनट का वीडियो — क्लिप एक के बाद एक बैठ जाएगी, बीच में कोई खाली जगह नहीं रहेगी।",
  loopStep2:"कितनी बार चलेगी, या कुल कितनी लंबी होगी — कोई एक तय कर दें।",
  loopRun:"लूप बनाएँ", loopWorking:"लूप बनाया जा रहा है…",
  loopError:"लूप नहीं बन सका",
  loopFailed:"लूप बनाते समय FFmpeg रुक गया। कम बार या छोटी क्लिप से फिर कोशिश करें।",
  loopByTimes:"कितनी बार चलेगी", loopByTarget:"कुल कितनी लंबी",
  loopTimesL:"कुल कितनी बार?", loopTargetL:"कुल लंबाई",
  loopHelp:"आम तौर पर तस्वीर हूबहू कॉपी होती है, इसलिए काम कुछ सेकंड में हो जाता है, क्वालिटी भी नहीं घटती।",
  loopNeedDur:"इस फ़ाइल की अवधि पढ़ी नहीं जा सकी — “कितनी बार चलेगी” चुन लें।",
  loopTooMany:"इतनी बार लूप करने से फ़ाइल बहुत बड़ी हो जाएगी — थोड़ा कम कर लें।",
  loopSummary:"{n} बार चलेगी", loopTotal:"कुल {dur}",
  reverseName:"उल्टा चलाना",
  reverseShort:"वीडियो पीछे से आगे चलाएँ — आवाज़ समेत उल्टा, या बिना आवाज़।",
  reverseSub:"आख़िरी दृश्य से शुरू होकर पहले दृश्य पर ख़त्म होगा। छलाँग, गिरता पानी, धुआँ — ऐसे दृश्यों में शानदार लगता है।",
  reverseStep2:"आवाज़ भी उल्टी होगी या नहीं और साइज़ चुनें। छोटी क्लिप पर सबसे अच्छा काम करता है।",
  reverseRun:"उल्टा कर दें", reverseWorking:"उल्टा किया जा रहा है…",
  reverseError:"उल्टा नहीं हो सका",
  reverseFailed:"उल्टा करते समय FFmpeg रुक गया — मेमोरी ख़त्म हो गई हो सकती है। छोटी क्लिप या कम साइज़ में फिर कोशिश करें।",
  revAudioL:"आवाज़ का क्या हो?", revSound:"आवाज़ भी उल्टी", revMute:"बिना आवाज़",
  revHelp:"उल्टा करने के लिए पूरी क्लिप मेमोरी में रखनी पड़ती है, इसलिए ज़्यादा से ज़्यादा 60 सेकंड और 720p सबसे सुरक्षित है। लंबा वीडियो हो तो पहले स्प्लिटर से काट लें।",
  revTooLong:"उल्टा करने के लिए क्लिप ज़्यादा से ज़्यादा {n} सेकंड की होनी चाहिए — पहले स्प्लिटर से काट लें।",
  revNeedDur:"इस फ़ाइल की अवधि पढ़ी नहीं जा सकी, इसलिए उल्टा नहीं हो सकता। MP4 या WebM से कोशिश करें।",
  fadeName:"फ़ेड इन / आउट",
  fadeShort:"शुरू में धीरे-धीरे आना, अंत में धीरे-धीरे गुम होना — तस्वीर और आवाज़ दोनों में।",
  fadeSub:"काले से धीरे-धीरे दृश्य उभरेगा, अंत में फिर काले में गुम हो जाएगा। वीडियो बहुत ज़्यादा सँवरा लगेगा।",
  fadeStep2:"शुरू और अंत का फ़ेड कितने सेकंड का होगा, चुनें।",
  fadeRun:"फ़ेड लगाएँ", fadeWorking:"फ़ेड लगाया जा रहा है…",
  fadeError:"फ़ेड नहीं लग सका",
  fadeFailed:"फ़ेड लगाते समय FFmpeg रुक गया। छोटी फ़ाइल से फिर कोशिश करें।",
  fadeInL:"शुरू में फ़ेड इन", fadeOutL:"अंत में फ़ेड आउट", fadeNone:"नहीं",
  fadeAudioL:"आवाज़ में भी फ़ेड?", xYes:"हाँ", xNo:"नहीं",
  fadeHelp:"1 सेकंड का फ़ेड ज़्यादातर वीडियो में ठीक लगता है। गाने के वीडियो में अंत में 2–3 सेकंड देने से और मुलायम होता है।",
  fadeNeedOne:"कम से कम एक ओर फ़ेड चुनें।",
  fadeNeedDur:"इस फ़ाइल की अवधि पढ़ी नहीं जा सकी, इसलिए अंत में फ़ेड आउट नहीं लगाया जा सकता।",
  fadeTooLong:"दोनों फ़ेड मिलकर वीडियो से लंबे हो रहे हैं — थोड़ा कम कर लें।",
  framesName:"फ़्रेम निकालना",
  framesShort:"हर सेकंड एक तस्वीर निकालकर सब एक ZIP में लें — थंबनेल चुनने के लिए।",
  framesSub:"कितने सेकंड पर तस्वीर लें, तय करें। सारी तस्वीरें क्रम नंबर के साथ एक ZIP में मिलेंगी, पहले यहीं देख भी सकेंगे।",
  framesStep2:"अंतराल, तस्वीर का फ़ॉर्मैट और साइज़ चुनें।",
  framesRun:"तस्वीरें निकालें", framesWorking:"तस्वीरें निकाली जा रही हैं…",
  framesError:"तस्वीरें नहीं निकल सकीं",
  framesFailed:"तस्वीरें निकालते समय दिक्कत हुई। दूसरी फ़ाइल से फिर कोशिश करें।",
  frameEveryL:"कितने सेकंड पर?", frameFmtL:"तस्वीर का फ़ॉर्मैट", frameWidthL:"तस्वीर का साइज़",
  framesHelp:"JPG छोटी फ़ाइल देती है, PNG बिल्कुल साफ़ लेकिन बहुत बड़ी। थंबनेल के लिए JPG ही काफ़ी है।",
  framesCount:"{n} तस्वीरें",
  framesTooMany:"इससे {n} से ज़्यादा तस्वीरें होंगी — अंतराल थोड़ा बढ़ा लें।",
  framesNeedPreview:"ब्राउज़र यह फ़ाइल चला नहीं पा रहा, इसलिए तस्वीरें नहीं निकल सकतीं। MP4 या WebM से कोशिश करें, या पहले कन्वर्टर से MP4 कर लें।",
  framesZip:"सारी तस्वीरें ZIP में डाउनलोड करें",
  framesMore:"और {n} तस्वीरें ZIP के अंदर हैं।",
  framesNote:"तस्वीरें ब्राउज़र के अपने डिकोडर से निकलती हैं — तेज़; पेज खुला रखें।",
  xFastNote:"तस्वीर आम तौर पर हूबहू कॉपी होती है, इसलिए काम तेज़ होता है और क्वालिटी नहीं घटती।",
  xSummaryMp4:"MP4 होकर निकलेगा"
}};
["bn","en","hi"].forEach(function(l){
  for(var k in XT[l]) TT[l][k]=XT[l][k];
});

function xIcon(paths){
  return '<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">'+paths+'</svg>';
}
TOOL_ICONS.merge=xIcon('<rect x="2.5" y="7" width="8" height="10" rx="2"/><rect x="13.5" y="7" width="8" height="10" rx="2"/><path d="M10.5 12h3M12 10.2v3.6"/>');
TOOL_ICONS.vertical=xIcon('<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><rect x="7" y="9" width="10" height="6"/><path d="M10 5.2h4M10 18.8h4" stroke-dasharray="0.5 2.2"/>');
TOOL_ICONS.soundtrack=xIcon('<path d="M9 18.5V6l10-2v12.5"/><circle cx="6.5" cy="18.5" r="2.5"/><circle cx="16.5" cy="16.5" r="2.5"/>');
TOOL_ICONS.watermark=xIcon('<rect x="2.5" y="5" width="19" height="14" rx="3"/><path d="M14.5 10h5M17 10v6"/>');
TOOL_ICONS.rotate=xIcon('<path d="M20.5 12a8.5 8.5 0 1 1-2.6-6.1"/><path d="M21 3.5v4.5h-4.5"/>');
TOOL_ICONS.volume=xIcon('<path d="M4 9.5v5h3.5L12.5 19V5L7.5 9.5Z"/><path d="M15.5 9.5a3.6 3.6 0 0 1 0 5M18.2 7a7.4 7.4 0 0 1 0 10"/>');
TOOL_ICONS.loop=xIcon('<path d="M17 2.8 20.5 6.3 17 9.8"/><path d="M3.5 11.5v-1.7a4 4 0 0 1 4-4h13"/><path d="m7 21.2-3.5-3.5L7 14.2"/><path d="M20.5 12.5v1.7a4 4 0 0 1-4 4h-13"/>');
TOOL_ICONS.reverse=xIcon('<path d="m11 6.5-6 5.5 6 5.5z"/><path d="m20 6.5-6 5.5 6 5.5z"/>');
TOOL_ICONS.fade=xIcon('<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5a8.5 8.5 0 0 1 0 17z" fill="currentColor" stroke="none"/>');
TOOL_ICONS.frames=xIcon('<rect x="3" y="7.5" width="14" height="12" rx="2.5"/><path d="M7 4.5h11.5A2.5 2.5 0 0 1 21 7v9.5"/><circle cx="8" cy="12" r="1.6"/><path d="m4.5 18.5 4-3.5 3 2.5 2.5-2 2 1.7"/>');
var X_VIDEO_FMTS="MP4 · MOV · WEBM · MKV · AVI · M4V";
[
  {id:"merge", tags:["2+","MP4","720p"], accept:"video", formats:X_VIDEO_FMTS},
  {id:"vertical", tags:["9:16","1:1","4:5"], accept:"video", formats:X_VIDEO_FMTS},
  {id:"soundtrack", tags:["MP3","WAV","M4A"], accept:"video", formats:X_VIDEO_FMTS},
  {id:"watermark", tags:["বাংলা","TEXT","MP4"], accept:"video", formats:X_VIDEO_FMTS},
  {id:"rotate", tags:["90°","180°","FLIP"], accept:"video", formats:X_VIDEO_FMTS},
  {id:"volume", tags:["50%","200%","300%"], accept:"media",
   formats:"MP4 · MOV · WEBM · MKV · MP3 · WAV · M4A"},
  {id:"loop", tags:["3×","10×","3 MIN"], accept:"video", formats:X_VIDEO_FMTS},
  {id:"reverse", tags:["60s","720p"], accept:"video", formats:X_VIDEO_FMTS},
  {id:"fade", tags:["1s","2s","3s"], accept:"video", formats:X_VIDEO_FMTS},
  {id:"frames", tags:["JPG","PNG","ZIP"], accept:"video", formats:"MP4 · MOV · WEBM · M4V"}
].forEach(function(d){
  TOOL_DEFS.push(d); TOOL_IDS.push(d.id);
  toolState[d.id]={file:null, url:null, ext:"", media:"video", duration:0, width:0, height:0,
    preview:false, start:0, end:null, result:null, error:null, invalid:"",
    running:false, progress:null, seq:0,
    quality:"balanced", res:0, gifWidth:480, fps:15, bitrate:192, format:"mp4",
    clips:[], mergeSize:0,
    ratio:"9:16", vsize:720, blurAmt:25,
    music:null, sndMode:"replace", musicVol:1, origVol:0.3,
    wmText:"", wmPos:"br", wmSize:"m", wmStyle:"pill",
    rot:"cw", vol:2,
    loopMode:"times", loopTimes:3, loopTarget:180,
    revAudio:"reverse", revRes:720,
    fadeIn:1, fadeOut:1, fadeAudio:"yes",
    frameEvery:1, frameFmt:"jpg", frameWidth:0};
});
var REV_MAX=60, FRAMES_MAX=600;

function xBase(st){
  return st.file.name.replace(/\.[^.]+$/,"").replace(/[\/:*?"<>|]+/g,"-").trim()||"clipforge";
}
function xEven(n){ return Math.max(2, Math.round(n/2)*2); }
function xEnc(){ /* the shared H.264 + AAC tail for re-encoded video */
  return ["-c:v","libx264","-preset","veryfast","-crf","21","-pix_fmt","yuv420p",
    "-c:a","aac","-b:a","160k","-movflags","+faststart"];
}
function xJobBase(id, st){
  return {tool:id, srcSize:st.file.size, srcExt:st.ext,
    start:0, end:st.duration||null, dur:st.duration||null, ext:"mp4"};
}
function xVerticalDims(st){
  var w=st.vsize;
  return st.ratio==="1:1" ? {w:w,h:w}
       : st.ratio==="4:5" ? {w:w,h:xEven(w*5/4)}
       : {w:w,h:xEven(w*16/9)};
}
function xLoopCount(st){
  if(st.loopMode==="target")
    return st.duration ? Math.max(1, Math.ceil(st.loopTarget/st.duration)) : 0;
  return st.loopTimes;
}
function xFrameCount(st){
  return st.duration ? Math.max(1, Math.ceil((st.duration-0.05)/st.frameEvery)) : 0;
}
function xValidation(id, st){
  if(typeof yIs==="function" && yIs(id)) return yValidation(id, st);
  if(id==="soundtrack" && !st.music) return tt("sndNeed");
  if(id==="watermark" && !st.wmText.trim()) return tt("wmNeed");
  if(id==="loop"){
    if(st.loopMode==="target" && !st.duration) return tt("loopNeedDur");
    if(xLoopCount(st)>500) return tt("loopTooMany");
  }
  if(id==="reverse"){
    if(!st.duration) return tt("revNeedDur");
    if(st.duration>REV_MAX+0.5) return tt("revTooLong",{n:num(REV_MAX)});
  }
  if(id==="fade"){
    if(!st.fadeIn && !st.fadeOut) return tt("fadeNeedOne");
    if(st.fadeOut && !st.duration) return tt("fadeNeedDur");
    if(st.duration && st.fadeIn+st.fadeOut>=st.duration) return tt("fadeTooLong");
  }
  if(id==="frames"){
    if(!st.preview || !st.duration) return tt("framesNeedPreview");
    if(xFrameCount(st)>FRAMES_MAX) return tt("framesTooMany",{n:num(FRAMES_MAX)});
  }
  return "";
}
function xSummary(id, st){
  if(typeof yIs==="function" && yIs(id)) return ySummary(id, st);
  var bits=[];
  if(id==="vertical"){
    var d=xVerticalDims(st);
    bits=["<b>"+esc(st.ratio)+"</b>", d.w+"×"+d.h, tt("xSummaryMp4")];
  }else if(id==="soundtrack"){
    bits=["<b>"+esc(st.music ? st.music.file.name : tt("sndFile"))+"</b>",
      tt(st.sndMode==="mix" ? "sndMix" : "sndReplace")];
  }else if(id==="watermark"){
    bits=["<b>"+esc(st.wmText.trim()||tt("wmText"))+"</b>",
      tt({br:"posBR",bl:"posBL",tr:"posTR",tl:"posTL",c:"posC"}[st.wmPos])];
  }else if(id==="rotate"){
    bits=["<b>"+esc(tt({cw:"rotCW",ccw:"rotCCW","180":"rot180",hflip:"flipH",vflip:"flipV"}[st.rot]))+"</b>",
      tt("xSummaryMp4")];
  }else if(id==="volume"){
    bits=["<b>"+num(Math.round(st.vol*100))+"%</b>",
      st.media==="audio" ? "MP3" : tt("xSummaryMp4")];
  }else if(id==="loop"){
    var n=xLoopCount(st);
    bits=["<b>"+esc(tt("loopSummary",{n:num(n)}))+"</b>"];
    if(st.duration && n)
      bits.push(esc(tt("loopTotal",
        {dur:durText(st.loopMode==="target" ? st.loopTarget : st.duration*n)})));
  }else if(id==="reverse"){
    bits=["<b>"+esc(st.duration ? durText(st.duration) : "—")+"</b>",
      tt(st.revAudio==="mute" ? "revMute" : "revSound"),
      st.revRes ? st.revRes+"p" : tt("original")];
  }else if(id==="fade"){
    bits=["<b>"+esc(tt("fadeInL"))+" "+(st.fadeIn ? durText(st.fadeIn) : esc(tt("fadeNone")))+"</b>",
      esc(tt("fadeOutL"))+" "+(st.fadeOut ? durText(st.fadeOut) : esc(tt("fadeNone")))];
  }else if(id==="frames"){
    bits=["<b>"+esc(tt("framesCount",{n:num(xFrameCount(st))}))+"</b>",
      st.frameFmt.toUpperCase(), "ZIP"];
  }
  return bits.map(function(b,i){
    return (i ? "<span>·</span>" : "")+"<span>"+b+"</span>";
  }).join("");
}
function xMeta(x){
  if(typeof yIs==="function" && yIs(x.tool)) return yMeta(x);
  var size=sizeText(x.blob.size);
  if(x.tool==="merge")
    return tt("mergeClips",{n:num(x.clips)})+" · "+x.dims+" · "+size;
  if(x.tool==="vertical") return x.ratio+" · "+x.dims+" · "+size;
  if(x.tool==="loop")
    return tt("loopSummary",{n:num(x.count)})+
      (x.dur ? " · "+durText(x.dur) : "")+" · "+size;
  if(x.tool==="volume") return num(Math.round(x.vol*100))+"% · "+size;
  if(["soundtrack","watermark","rotate","reverse","fade"].indexOf(x.tool)>=0)
    return (x.dur ? durText(x.dur)+" · " : "")+"MP4 · "+size;
  return "";
}

function xFld(labelKey, inner, helpKey, fldId){
  return '<div class="fld"'+(fldId ? ' id="'+fldId+'"' : "")+'><span class="lab">'+
    esc(tt(labelKey))+'</span>'+inner+
    (helpKey ? '<p class="hint">'+esc(tt(helpKey))+'</p>' : "")+'</div>';
}
function xPctChips(setting, values, current){
  return toolChips(setting, values.map(function(v){
    return {v:v, label:num(Math.round(v*100))+"%"};
  }), current);
}
var XCONTROLS={
  vertical:function(st){
    return xFld("xRatio", toolChips("ratio",
        ["9:16","1:1","4:5"].map(function(r){ return {v:r,label:r}; }), st.ratio)) +
      xFld("xOutSize", toolChips("vsize", [720,1080].map(function(w){
        var d=xVerticalDims({ratio:st.ratio, vsize:w});
        return {v:w, label:d.w+"×"+d.h};
      }), st.vsize)) +
      xFld("xBlur", toolChips("blurAmt",
        [{v:12,label:tt("blurSoft")},{v:25,label:tt("blurMed")},{v:45,label:tt("blurStrong")}],
        st.blurAmt), "verticalHelp");
  },
  soundtrack:function(st){
    var picked=st.music
      ? '<div class="snd-picked"><span class="ic" aria-hidden="true">'+TOOL_ICONS.soundtrack+'</span>' +
        '<span class="nm"><b>'+esc(st.music.file.name)+'</b><small>'+sizeText(st.music.file.size)+
        (st.music.duration ? " · "+tcDec(st.music.duration) : "")+'</small></span>' +
        '<button class="btn btn-ghost btn-sm" data-music="1">'+esc(tt("sndChange"))+'</button></div>'
      : '<button class="btn btn-ghost" data-music="1">'+esc(tt("sndChoose"))+'</button>' +
        '<p class="hint">'+esc(tt("sndNone"))+'</p>';
    return '<input type="file" id="soundtrack-music" class="sr" aria-label="'+esc(tt("sndFile"))+'"' +
        ' accept="audio/*,video/*,.mp3,.wav,.m4a,.ogg,.flac,.aac,.opus,.mkv,.avi" />' +
      xFld("sndFile", picked) +
      xFld("sndMode", '<div class="opts c2">'+
        [["replace","sndReplace"],["mix","sndMix"]].map(function(o){
          return '<button class="opt" data-setting="sndMode" data-value="'+o[0]+'" aria-pressed="'+
            (st.sndMode===o[0])+'"><b><span class="radio"></span>'+esc(tt(o[1]))+'</b><small>'+
            esc(tt(o[1]+"Sub"))+'</small></button>';
        }).join("")+'</div>') +
      xFld("musicVol", xPctChips("musicVol",[0.5,0.8,1,1.5],st.musicVol)) +
      xFld("origVol", xPctChips("origVol",[0.15,0.3,0.5,1],st.origVol), "sndHelp", "snd-orig-fld");
  },
  watermark:function(st){
    return '<div class="fld"><label for="wm-text">'+esc(tt("wmText"))+'</label>' +
        '<input type="text" id="wm-text" maxlength="80" autocomplete="off" value="'+esc(st.wmText)+
        '" placeholder="'+esc(tt("wmPlaceholder"))+'" />' +
        '<div class="wm-stage" id="wm-stage"><img id="wm-preview" alt="" /></div></div>' +
      xFld("wmPos", toolChips("wmPos",
        [["br","posBR"],["bl","posBL"],["tr","posTR"],["tl","posTL"],["c","posC"]]
          .map(function(o){ return {v:o[0],label:tt(o[1])}; }), st.wmPos)) +
      xFld("wmSize", toolChips("wmSize",
        [["s","sizeS"],["m","sizeM"],["l","sizeL"]]
          .map(function(o){ return {v:o[0],label:tt(o[1])}; }), st.wmSize)) +
      xFld("wmStyle", toolChips("wmStyle",
        [{v:"pill",label:tt("wmPill")},{v:"plain",label:tt("wmPlain")}], st.wmStyle), "wmHelp");
  },
  rotate:function(st){
    return xFld("rotLabel", toolChips("rot",
      [["cw","rotCW"],["ccw","rotCCW"],["180","rot180"],["hflip","flipH"],["vflip","flipV"]]
        .map(function(o){ return {v:o[0],label:tt(o[1])}; }), st.rot), "rotHelp");
  },
  volume:function(st){
    return xFld("volLabel", xPctChips("vol",[0.5,0.75,1.5,2,3],st.vol), "volHelp");
  },
  loop:function(st){
    return '<div class="fld"><div class="seg-ctl">'+
        [["times","loopByTimes"],["target","loopByTarget"]].map(function(o){
          return '<button data-setting="loopMode" data-value="'+o[0]+'" aria-pressed="'+
            (st.loopMode===o[0])+'">'+esc(tt(o[1]))+'</button>';
        }).join("")+'</div></div>' +
      xFld("loopTimesL", toolChips("loopTimes",[2,3,5,10,20].map(function(n){
        return {v:n, label:num(n)+"×"};
      }), st.loopTimes), "loopHelp", "loop-times-fld") +
      xFld("loopTargetL", toolChips("loopTarget",[30,60,180,600,1800].map(function(n){
        return {v:n, label:durText(n)};
      }), st.loopTarget), "loopHelp", "loop-target-fld");
  },
  reverse:function(st){
    return xFld("revAudioL", toolChips("revAudio",
        [{v:"reverse",label:tt("revSound")},{v:"mute",label:tt("revMute")}], st.revAudio)) +
      xFld("xOutSize", toolChips("revRes",
        [{v:480,label:"480p"},{v:720,label:"720p"},{v:0,label:tt("original")}], st.revRes),
        "revHelp");
  },
  fade:function(st){
    function chips(setting, current){
      return toolChips(setting, [{v:0,label:tt("fadeNone")}].concat(
        [0.5,1,2,3].map(function(n){ return {v:n, label:durText(n)}; })), current);
    }
    return xFld("fadeInL", chips("fadeIn", st.fadeIn)) +
      xFld("fadeOutL", chips("fadeOut", st.fadeOut)) +
      xFld("fadeAudioL", toolChips("fadeAudio",
        [{v:"yes",label:tt("xYes")},{v:"no",label:tt("xNo")}], st.fadeAudio), "fadeHelp");
  },
  frames:function(st){
    return xFld("frameEveryL", toolChips("frameEvery",[0.5,1,2,5,10].map(function(n){
        return {v:n, label:durText(n)};
      }), st.frameEvery)) +
      xFld("frameFmtL", toolChips("frameFmt",
        [{v:"jpg",label:"JPG"},{v:"png",label:"PNG"}], st.frameFmt, "fmt")) +
      xFld("frameWidthL", toolChips("frameWidth",
        [{v:0,label:tt("original")},{v:1280,label:"1280px"},{v:640,label:"640px"}],
        st.frameWidth), "framesHelp");
  }
};

/* The watermark is drawn here, with the page's own fonts, and handed to
   FFmpeg as a transparent PNG to overlay. */
function wmCanvas(st){
  var text=st.wmText.trim();
  var W=st.width||1280, H=st.height||720;
  var fs=Math.max(15, Math.round(H*{s:.036,m:.052,l:.078}[st.wmSize]));
  var c=document.createElement("canvas"), g=c.getContext("2d");
  function setFont(){ g.font='700 '+fs+'px "Hind Siliguri","Hind","Noto Sans Bengali","Noto Sans Devanagari",sans-serif'; }
  setFont();
  var tw=g.measureText(text).width, max=W*0.86;
  if(tw>max){ fs=Math.max(12, Math.floor(fs*max/tw)); setFont(); tw=g.measureText(text).width; }
  var pill=st.wmStyle==="pill";
  var px=pill ? fs*0.72 : fs*0.3, py=pill ? fs*0.34 : fs*0.3;
  c.width=Math.ceil(tw+px*2)+2;
  c.height=Math.ceil(fs*1.32+py*2);
  g=c.getContext("2d"); setFont();
  g.textAlign="center"; g.textBaseline="middle";
  if(pill){
    var r=c.height/2;
    g.beginPath();
    g.moveTo(r,1); g.lineTo(c.width-r,1); g.arc(c.width-r,r,r-1,-Math.PI/2,Math.PI/2);
    g.lineTo(r,c.height-1); g.arc(r,r,r-1,Math.PI/2,Math.PI*1.5);
    g.closePath();
    g.fillStyle="rgba(8,11,16,.58)"; g.fill();
    g.strokeStyle="rgba(255,255,255,.22)"; g.lineWidth=Math.max(1,fs*0.03); g.stroke();
  }else{
    g.shadowColor="rgba(0,0,0,.75)"; g.shadowBlur=fs*0.22;
    g.shadowOffsetY=Math.max(1,fs*0.05);
  }
  g.fillStyle="#ffffff";
  g.fillText(text, c.width/2, c.height/2+fs*0.04);
  return c;
}
function wmRefresh(st){
  var img=$("wm-preview"), stage=$("wm-stage");
  if(!img) return;
  if(!st.wmText.trim()){ stage.hidden=true; img.removeAttribute("src"); return; }
  stage.hidden=false;
  img.src=wmCanvas(st).toDataURL("image/png");
}
function xSync(id, st){
  if(typeof yIs==="function" && yIs(id)) return ySync(id, st);
  if(id==="loop"){
    if($("loop-times-fld")) $("loop-times-fld").hidden=st.loopMode!=="times";
    if($("loop-target-fld")) $("loop-target-fld").hidden=st.loopMode!=="target";
  }
  if(id==="soundtrack" && $("snd-orig-fld"))
    $("snd-orig-fld").classList.toggle("off", st.sndMode!=="mix");
  if(id==="watermark") wmRefresh(st);
  if(id==="vertical")
    $$('[data-setting="vsize"]',$("page-vertical")).forEach(function(b){
      var d=xVerticalDims({ratio:st.ratio, vsize:+b.dataset.value});
      b.textContent=d.w+"×"+d.h;
    });
}
function xBind(id, page, st){
  if(typeof yIs==="function" && yIs(id)) return yBind(id, page, st);
  if(id==="watermark" && $("wm-text"))
    $("wm-text").addEventListener("input",function(){
      st.wmText=this.value; updateToolUi(id);
    });
  if(id==="soundtrack" && $("soundtrack-music")){
    var input=$("soundtrack-music");
    $$("[data-music]",page).forEach(function(b){
      b.addEventListener("click",function(){ if(!state.running) input.click(); });
    });
    input.addEventListener("change",function(){
      var f=input.files && input.files[0];
      input.value="";
      if(!f) return;
      var m=/\.([a-z0-9]+)$/i.exec(f.name);
      var ext=m ? m[1].toLowerCase() : "mp3";
      if(VIDEO_EXTS.indexOf(ext)<0 && AUDIO_EXTS.indexOf(ext)<0) ext="mp3";
      st.music={file:f, ext:ext, duration:0};
      var url=URL.createObjectURL(f), probe=document.createElement("audio");
      probe.preload="metadata";
      probe.addEventListener("loadedmetadata",function(){
        if(isFinite(probe.duration)) st.music.duration=probe.duration;
        URL.revokeObjectURL(url);
        if(toolState.soundtrack.music && toolState.soundtrack.music.file===f)
          renderToolPage("soundtrack");
      });
      probe.addEventListener("error",function(){ URL.revokeObjectURL(url); });
      probe.src=url;
      renderToolPage("soundtrack");
    });
  }
}
function xWriteExtras(ff, job){
  var list=(job.extraFiles||[]).slice();
  function next(){
    if(!list.length) return Promise.resolve();
    var x=list.shift();
    return (x.bytes ? Promise.resolve(x.bytes) : fileBytes(x.file))
      .then(function(d){ return ff.writeFile(x.name, d); }).then(next);
  }
  return next();
}
function xDeleteExtras(ff, job){
  return Promise.all((job.extraFiles||[]).map(function(x){
    return ff.deleteFile(x.name).catch(function(){});
  }));
}

/* FFmpeg jobs for the single-file tools. Where a clip may simply have no
   sound track, a second attempt without the audio filter follows the
   first; where the picture can be copied untouched, that goes first and
   the re-encode is only the fallback. */
function xJob(id, st, inName, outName){
  if(typeof yIs==="function" && yIs(id)) return yJob(id, st, inName, outName);
  if(!XCONTROLS[id] || id==="frames") return null;
  var job=xJobBase(id, st), base=xBase(st), dur=st.duration;
  if(id==="vertical"){
    var d=xVerticalDims(st);
    job.name=base+"_"+st.ratio.replace(":","x")+".mp4";
    job.ratio=st.ratio; job.dims=d.w+"×"+d.h;
    /* blur at quarter size and scale back up: the same soft fill, several
       times faster in wasm than gblur over the full frame */
    var bw=xEven(d.w/4), bh=xEven(d.h/4);
    var chain="[0:v]split[a][b];" +
      "[a]scale="+bw+":"+bh+":force_original_aspect_ratio=increase,crop="+bw+":"+bh+
      ",gblur=sigma="+(st.blurAmt/4)+",scale="+d.w+":"+d.h+
      ",eq=brightness=-0.05:saturation=1.08[bg];" +
      "[b]scale="+d.w+":"+d.h+":force_original_aspect_ratio=decrease[fg];" +
      "[bg][fg]overlay=(W-w)/2:(H-h)/2,setsar=1[v]";
    job.attempts=[["-y","-i",inName,"-filter_complex",chain,
      "-map","[v]","-map","0:a?","-sn","-dn"].concat(xEnc(),[outName])];
  }else if(id==="soundtrack"){
    var mus="tool_music."+st.music.ext;
    job.name=base+"_new-sound.mp4";
    job.extraFiles=[{name:mus, file:st.music.file}];
    var limit=dur ? ["-t",dur.toFixed(3)] : ["-shortest"];
    var inputs=["-y","-i",inName,"-stream_loop","-1","-i",mus];
    var replace=function(enc){
      return inputs.concat(["-map","0:v:0","-map","1:a:0","-sn","-dn"],
        enc ? ["-vf",toolScale(st,0),"-c:v","libx264","-preset","veryfast","-crf","21",
               "-pix_fmt","yuv420p"]
            : ["-c:v","copy"],
        ["-af","volume="+st.musicVol,"-c:a","aac","-b:a","192k"],
        limit,["-movflags","+faststart",outName]);
    };
    if(st.sndMode==="mix"){
      var mixChain="[0:a]volume="+st.origVol+"[a0];[1:a]volume="+st.musicVol+"[a1];" +
        "[a0][a1]amix=inputs=2:duration=first:dropout_transition=0:normalize=0[a]";
      var mix=function(enc){
        return inputs.concat(["-filter_complex",
          mixChain+(enc ? ";[0:v]"+toolScale(st,0)+"[v]" : ""),
          "-map",enc ? "[v]" : "0:v:0","-map","[a]","-sn","-dn"],
          enc ? ["-c:v","libx264","-preset","veryfast","-crf","21","-pix_fmt","yuv420p"]
              : ["-c:v","copy"],
          ["-c:a","aac","-b:a","192k"],limit,["-movflags","+faststart",outName]);
      };
      /* a silent source has nothing to mix under, so plain replace follows */
      job.attempts=[mix(false), mix(true), replace(false), replace(true)];
    }else job.attempts=[replace(false), replace(true)];
  }else if(id==="watermark"){
    job.name=base+"_watermark.mp4";
    var png=wmCanvas(st).toDataURL("image/png").split(",")[1];
    var bin=atob(png), bytes=new Uint8Array(bin.length);
    for(var i=0;i<bin.length;i++) bytes[i]=bin.charCodeAt(i);
    job.extraFiles=[{name:"tool_wm.png", bytes:bytes}];
    var m=Math.round(Math.min(st.width||1280, st.height||720)*0.04);
    var pos={br:"W-w-"+m+":H-h-"+m, bl:m+":H-h-"+m, tr:"W-w-"+m+":"+m,
             tl:m+":"+m, c:"(W-w)/2:(H-h)/2"}[st.wmPos];
    var wchain="[0:v]scale=trunc(iw/2)*2:trunc(ih/2)*2[base];" +
      "[base][1:v]overlay="+pos+"[v]";
    job.attempts=[["-y","-i",inName,"-i","tool_wm.png","-filter_complex",wchain,
      "-map","[v]","-map","0:a?","-sn","-dn"].concat(xEnc(),[outName])];
  }else if(id==="rotate"){
    job.name=base+"_"+({cw:"rotated-right",ccw:"rotated-left","180":"upside-down",
      hflip:"mirrored",vflip:"flipped"}[st.rot])+".mp4";
    var f={cw:"transpose=1",ccw:"transpose=2","180":"hflip,vflip",
           hflip:"hflip",vflip:"vflip"}[st.rot];
    job.attempts=[["-y","-i",inName,"-sn","-dn","-vf",
      f+",scale=trunc(iw/2)*2:trunc(ih/2)*2"].concat(xEnc(),[outName])];
  }else if(id==="volume"){
    job.vol=st.vol; job.audioOut=true;
    var af="volume="+st.vol+(st.vol>1 ? ",alimiter=limit=0.95" : "");
    if(st.media==="audio"){
      job.ext="mp3"; job.name=base+"_volume-"+Math.round(st.vol*100)+".mp3";
      job.attempts=[["-y","-i",inName,"-map","0:a:0","-sn","-dn","-af",af]
        .concat(audioCodecArgs("mp3",192),[outName])];
    }else{
      job.name=base+"_volume-"+Math.round(st.vol*100)+".mp4";
      job.attempts=[
        ["-y","-i",inName,"-map","0:v:0","-map","0:a:0","-sn","-dn","-c:v","copy","-af",af,
         "-c:a","aac","-b:a","192k","-movflags","+faststart",outName],
        ["-y","-i",inName,"-map","0:v:0","-map","0:a:0","-sn","-dn","-vf",toolScale(st,0),"-af",af]
          .concat(xEnc(),[outName])];
    }
  }else if(id==="loop"){
    var n=xLoopCount(st);
    job.count=n;
    job.dur=st.loopMode==="target" ? st.loopTarget : (dur ? dur*n : null);
    job.name=base+"_loop-"+n+"x.mp4";
    var lim=st.loopMode==="target" ? ["-t",String(st.loopTarget)] : [];
    job.attempts=[
      ["-y","-stream_loop",String(n-1),"-i",inName,"-sn","-dn","-c","copy"]
        .concat(lim,["-movflags","+faststart",outName]),
      ["-y","-stream_loop",String(n-1),"-i",inName,"-sn","-dn","-vf",toolScale(st,0)]
        .concat(xEnc().slice(0,-2),lim,["-movflags","+faststart",outName])];
  }else if(id==="reverse"){
    job.name=base+"_reversed.mp4";
    var vf=toolScale(st, st.revRes)+",reverse";
    var silent=["-y","-i",inName,"-sn","-dn","-vf",vf,"-an",
      "-c:v","libx264","-preset","veryfast","-crf","21","-pix_fmt","yuv420p",
      "-movflags","+faststart",outName];
    job.attempts=st.revAudio==="mute" ? [silent]
      : [["-y","-i",inName,"-sn","-dn","-vf",vf,"-af","areverse"].concat(xEnc(),[outName]),
         silent];
  }else if(id==="fade"){
    job.name=base+"_fade.mp4";
    var vfs=[toolScale(st,0)], afs=[];
    if(st.fadeIn){
      vfs.push("fade=t=in:st=0:d="+st.fadeIn);
      afs.push("afade=t=in:st=0:d="+st.fadeIn);
    }
    if(st.fadeOut){
      var from=Math.max(0, dur-st.fadeOut).toFixed(3);
      vfs.push("fade=t=out:st="+from+":d="+st.fadeOut);
      afs.push("afade=t=out:st="+from+":d="+st.fadeOut);
    }
    var plain=["-y","-i",inName,"-sn","-dn","-vf",vfs.join(",")].concat(xEnc(),[outName]);
    job.attempts=(st.fadeAudio==="yes" && afs.length)
      ? [["-y","-i",inName,"-sn","-dn","-vf",vfs.join(","),"-af",afs.join(",")]
          .concat(xEnc(),[outName]), plain]
      : [plain];
  }
  job.kind=toolKind(job.ext);
  return job;
}

/* ---------- merge: several clips, in the user's order ---------- */
function xToolHead(id, inputHtml){
  return seoCrumb(id)+'<div class="tool-head"><span class="ic" aria-hidden="true">'+TOOL_ICONS[id]+'</span>' +
    '<div><h1>'+esc(tt(id+"Name"))+'</h1><p>'+esc(tt(id+"Sub"))+'</p>' +
    '<span class="free"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12.5 9.5 18 20 6.5"/></svg>'+
    esc(tt("freeLocal"))+'</span></div></div>'+inputHtml;
}
function xToolInfo(id){
  return '<section class="tool-info"><div class="land-head"><h2>'+esc(tt("howTitle"))+'</h2></div>' +
    '<div class="how-grid">' +
      '<div class="how-step"><span class="no">01</span><h3>'+esc(tt("step1T"))+'</h3><p>'+esc(tt("step1P"))+'</p></div>' +
      '<div class="how-step"><span class="no">02</span><h3>'+esc(tt("step2T"))+'</h3><p>'+esc(tt(id+"Step2"))+'</p></div>' +
      '<div class="how-step"><span class="no">03</span><h3>'+esc(tt("step3T"))+'</h3><p>'+esc(tt("step3P"))+'</p></div>' +
    '</div>' +
    '<div class="tool-local"><span class="ic" aria-hidden="true"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 5 5.8v5.4c0 4.4 2.9 7.6 7 9.3 4.1-1.7 7-4.9 7-9.3V5.8Z"/><path d="m9 11.8 2.2 2.2L15.5 9.7"/></svg></span>' +
    '<p><b>'+esc(tt("localT"))+'</b> '+esc(tt("localP"))+'</p></div></section>';
}
function mergeDims(st){
  var f=st.clips[0]||{}, W=f.width||1280, H=f.height||720;
  if(st.mergeSize && st.mergeSize!==H){
    W=xEven(W*st.mergeSize/H); H=st.mergeSize;
  }
  return {w:xEven(W), h:xEven(H)};
}
function renderMergePage(){
  var st=toolState.merge, page=$("page-merge");
  if(!page) return;
  var head=xToolHead("merge",
    '<input type="file" id="merge-file" multiple class="sr" aria-label="'+esc(tt("mergeName"))+'"' +
    ' accept="'+toolAcceptAttr(toolDef("merge"))+'" />');
  var drop='<div class="drop'+(st.clips.length ? " slim" : "")+'" id="merge-drop">' +
    '<div class="ic"><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 16V5"/><path d="m7 9.5 5-5 5 5"/><path d="M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3"/></svg></div>' +
    '<h2>'+esc(tt("mergeDrop"))+'</h2><p>'+esc(tt("dropSub"))+'</p>' +
    '<button class="btn btn-primary" data-pick="1">'+
    esc(tt(st.clips.length ? "mergeAddMore" : "mergeChoose"))+'</button>' +
    '<div class="fmts">'+esc(toolDef("merge").formats)+'</div></div>';
  var body;
  if(!st.clips.length){
    body=drop +
      (st.invalid ? '<div class="err on"><h3>'+esc(tt("mergeError"))+'</h3><p>'+esc(tt(st.invalid))+'</p></div>' : "") +
      xToolInfo("merge");
  }else{
    var rows=st.clips.map(function(c,i){
      var media=c.preview
        ? '<video muted playsinline preload="metadata" src="'+c.url+'#t=0.1"></video>'
        : '<span class="ext">'+esc(c.ext.toUpperCase())+'</span>';
      return '<li class="clip-row"><span class="no">'+num(i+1)+'</span>' +
        '<span class="th">'+media+'</span>' +
        '<span class="nm"><b>'+esc(c.file.name)+'</b><small>'+
          (c.duration ? tcDec(c.duration)+" · " : "")+
          (c.width ? c.width+"×"+c.height+" · " : "")+sizeText(c.file.size)+'</small></span>' +
        '<span class="mv">' +
          '<button data-move="-1" data-i="'+i+'" '+(i===0?"disabled ":"")+
            'aria-label="'+esc(tt("moveUp"))+'"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M6 11l6-6 6 6"/></svg></button>' +
          '<button data-move="1" data-i="'+i+'" '+(i===st.clips.length-1?"disabled ":"")+
            'aria-label="'+esc(tt("moveDown"))+'"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14M6 13l6 6 6-6"/></svg></button>' +
          '<button class="rm" data-remove="'+i+'" aria-label="'+esc(tt("removeClip"))+
            '"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg></button>' +
        '</span></li>';
    }).join("");
    body='<div class="card merge-card"><div class="merge-top"><h2 id="merge-count"></h2>' +
      '<button class="btn btn-ghost btn-sm" data-pick="1">'+esc(tt("mergeAddMore"))+'</button></div>' +
      '<p class="hint">'+esc(tt("mergeOrder"))+'</p>' +
      '<ol class="clip-list">'+rows+'</ol></div>' +
      '<div class="card controls merge-controls">' +
      xFld("mergeSize", toolChips("mergeSize",
        [{v:0,label:tt("mergeFirst")},{v:1080,label:"1080p"},{v:720,label:"720p"},{v:480,label:"480p"}],
        st.mergeSize), "mergeSizeHelp") +
      '<div class="tool-summary" id="merge-summary"></div>' +
      '<p class="hint bad" id="merge-valid" style="margin-top:9px"></p>' +
      '<div class="tool-go"><button class="btn btn-primary" id="merge-run">'+TOOL_ICONS.merge +
      '<span id="merge-run-label"></span></button>' +
      '<p class="note">'+esc(tt("encodeNote"))+'</p></div></div>' +
      '<div class="card progress" id="merge-progress" aria-live="polite">' +
      '<h2><span class="spin"></span><span id="merge-p-title"></span></h2>' +
      '<div class="bar" id="merge-p-bar"><i id="merge-p-fill"></i></div>' +
      '<div class="st"><span id="merge-p-status"></span><span><b id="merge-p-pct"></b></span></div>' +
      '<button class="btn btn-ghost btn-sm" id="merge-cancel" style="margin-top:15px">'+esc(tt("cancel"))+'</button></div>' +
      '<div id="merge-error"></div><div id="merge-result"></div>';
  }
  page.innerHTML=head+body+seoToolInfo("merge");
  bindMergePage();
  if(st.clips.length){
    updateMergeUi();
    renderToolError("merge");
    renderToolResult("merge");
    if(st.running && st.progress)
      toolSetProgress("merge", st.progress.title, st.progress.status, st.progress.frac);
  }
}
function updateMergeUi(){
  var st=toolState.merge;
  if(!st.clips.length || !$("merge-summary")) return;
  var total=st.clips.reduce(function(a,c){ return a+(c.duration||0); },0);
  var known=st.clips.every(function(c){ return !!c.duration; });
  var d=mergeDims(st);
  $("merge-count").textContent=tt("mergeClips",{n:num(st.clips.length)});
  $("merge-summary").innerHTML='<span><b>'+esc(tt("mergeClips",{n:num(st.clips.length)}))+'</b></span>' +
    (known && total ? '<span>·</span><span>'+esc(tt("loopTotal",{dur:durText(total)}))+'</span>' : "") +
    '<span>·</span><span>'+d.w+"×"+d.h+'</span><span>·</span><span>'+esc(tt("xSummaryMp4"))+'</span>';
  var bad=st.clips.length<2 ? tt("mergeNeed2") : "";
  $("merge-valid").textContent=bad;
  $("merge-run-label").textContent=tt("mergeRun");
  $("merge-run").disabled=!!bad || state.running;
}
function bindMergePage(){
  var st=toolState.merge, page=$("page-merge"), input=$("merge-file");
  $$("[data-pick]",page).forEach(function(b){
    b.addEventListener("click",function(){ if(!state.running) input.click(); });
  });
  input.addEventListener("change",function(){
    var files=Array.prototype.slice.call(input.files||[]);
    input.value="";
    if(files.length) addMergeClips(files);
  });
  var drop=$("merge-drop");
  if(drop){
    ["dragenter","dragover"].forEach(function(e){
      drop.addEventListener(e,function(ev){ ev.preventDefault(); drop.classList.add("over"); });
    });
    ["dragleave","drop"].forEach(function(e){
      drop.addEventListener(e,function(ev){ ev.preventDefault(); drop.classList.remove("over"); });
    });
    drop.addEventListener("drop",function(ev){
      var files=Array.prototype.slice.call((ev.dataTransfer&&ev.dataTransfer.files)||[]);
      if(files.length && !state.running) addMergeClips(files);
    });
  }
  $$("[data-move]",page).forEach(function(b){
    b.addEventListener("click",function(){
      if(state.running) return;
      var i=+b.dataset.i, j=i+(+b.dataset.move);
      if(j<0 || j>=st.clips.length) return;
      var t=st.clips[i]; st.clips[i]=st.clips[j]; st.clips[j]=t;
      renderMergePage();
    });
  });
  $$("[data-remove]",page).forEach(function(b){
    b.addEventListener("click",function(){
      if(state.running) return;
      var c=st.clips.splice(+b.dataset.remove,1)[0];
      if(c) URL.revokeObjectURL(c.url);
      renderMergePage();
    });
  });
  $$("[data-setting]",page).forEach(function(b){
    b.addEventListener("click",function(){
      st.mergeSize=+b.dataset.value;
      $$('[data-setting="mergeSize"]',page).forEach(function(x){
        x.setAttribute("aria-pressed", x.dataset.value===b.dataset.value ? "true" : "false");
      });
      updateMergeUi();
    });
  });
  if($("merge-run")) $("merge-run").addEventListener("click",runMerge);
  if($("merge-cancel")) $("merge-cancel").addEventListener("click",function(){
    st.seq++; finishToolRun("merge");
  });
}
function addMergeClips(files){
  var st=toolState.merge, pending=files.length, bad=false;
  files.forEach(function(file){
    var m=/\.([a-z0-9]+)$/i.exec(file.name);
    var ext=m ? m[1].toLowerCase() : "";
    if(VIDEO_EXTS.indexOf(ext)<0 && !/^video\//.test(file.type||"")){
      bad=true;
      if(--pending===0) done();
      return;
    }
    if(!ext) ext="mp4";
    var url=URL.createObjectURL(file), probe=document.createElement("video");
    probe.preload="metadata"; probe.muted=true; probe.playsInline=true;
    var finished=false;
    function accept(ok){
      if(finished) return; finished=true;
      st.clips.push({file:file, url:url, ext:ext,
        duration:ok && isFinite(probe.duration) && probe.duration>0 ? probe.duration : 0,
        width:probe.videoWidth||0, height:probe.videoHeight||0,
        preview:!!(ok && isFinite(probe.duration) && probe.duration>0),
        at:files.indexOf(file)});
      if(--pending===0) done();
    }
    probe.addEventListener("loadedmetadata",function(){
      if(probe.duration===Infinity){
        probe.currentTime=1e101;
        probe.addEventListener("timeupdate",function h(){
          probe.removeEventListener("timeupdate",h); accept(true);
        });
        setTimeout(function(){ accept(isFinite(probe.duration)); },4000);
      }else accept(true);
    });
    probe.addEventListener("error",function(){ accept(false); });
    setTimeout(function(){ accept(false); },6000);
    probe.src=url;
  });
  function done(){
    /* probes finish out of order; the picked order is the starting order */
    var old=st.clips.filter(function(c){ return c.at==null; });
    var fresh=st.clips.filter(function(c){ return c.at!=null; })
      .sort(function(a,b){ return a.at-b.at; });
    fresh.forEach(function(c){ c.at=null; });
    st.clips=old.concat(fresh);
    st.invalid=bad ? "invalidVideo" : "";
    if(bad && st.clips.length) st.error={msg:tt("invalidVideo"), log:""};
    renderMergePage();
  }
}
/* Each clip is first brought to one size, frame rate and sound format --
   a silent clip gets a silent track -- and only then are they joined.
   Concatenating the originals directly breaks the moment two clips
   differ, which is most of the time. */
function runMerge(){
  var st=toolState.merge;
  if(state.running || st.clips.length<2) return;
  var clips=st.clips.slice(), d=mergeDims(st);
  var total=clips.reduce(function(a,c){ return a+(c.duration||0); },0);
  var known=clips.every(function(c){ return !!c.duration; });
  st.running=true; state.running=true; progressTool="merge";
  st.error=null; renderToolError("merge"); updateMergeUi();
  ffLogs=[];
  var my=++st.seq;
  function alive(){ return my===st.seq; }
  var made=[];
  loadEngine().then(function(ff){
    if(!alive()) throw cancelledError();
    function step(i){
      if(!alive()) throw cancelledError();
      if(i>=clips.length) return join(ff);
      var c=clips[i], inName="merge_in."+c.ext, out="merge_"+i+".mp4";
      var label=tt("mergeClipWorking",{i:num(i+1), n:num(clips.length)});
      setProgress(tt("mergeWorking"), label+"  ·  "+c.file.name, i/(clips.length+0.4));
      state._onProgress=function(p){
        if(isFinite(p) && alive())
          setProgress(tt("mergeWorking"), label+"  ·  "+c.file.name,
            (i+Math.min(1,Math.max(0,p)))/(clips.length+0.4));
      };
      var vf="scale="+d.w+":"+d.h+":force_original_aspect_ratio=decrease," +
        "pad="+d.w+":"+d.h+":(ow-iw)/2:(oh-ih)/2,setsar=1,fps=30,format=yuv420p";
      var enc=["-c:v","libx264","-preset","veryfast","-crf","21",
        "-c:a","aac","-b:a","160k","-ar","44100","-ac","2"];
      var attempts=[
        ["-y","-i",inName,"-map","0:v:0","-map","0:a:0","-sn","-dn","-vf",vf].concat(enc,[out]),
        ["-y","-i",inName,"-f","lavfi","-i","anullsrc=channel_layout=stereo:sample_rate=44100",
         "-map","0:v:0","-map","1:a","-sn","-dn","-vf",vf,"-shortest"].concat(enc,[out])];
      return fileBytes(c.file).then(function(data){
        return ff.writeFile(inName, data);
      }).then(function(){
        var a=0;
        function attempt(){
          if(!alive()) throw cancelledError();
          if(a>=attempts.length) throw new Error(tt("mergeFailed"));
          return ff.deleteFile(out).catch(function(){}).then(function(){
            return ff.exec(attempts[a++]);
          }).then(function(code){
            if(!alive()) throw cancelledError();
            return code===0 ? null : attempt();
          });
        }
        return attempt();
      }).then(function(){
        state._onProgress=null;
        made.push(out);
        return ff.deleteFile(inName).catch(function(){});
      }).then(function(){ return step(i+1); });
    }
    function join(ff){
      if(!alive()) throw cancelledError();
      setProgress(tt("mergeWorking"), tt("mergeJoining"),
        clips.length/(clips.length+0.4));
      state._onProgress=null;
      var list=made.map(function(n){ return "file '"+n+"'"; }).join("\n")+"\n";
      return ff.writeFile("merge_list.txt", new TextEncoder().encode(list))
        .then(function(){
          return ff.exec(["-y","-f","concat","-safe","0","-i","merge_list.txt",
            "-c","copy","-movflags","+faststart","merge_out.mp4"]);
        }).then(function(code){
          if(code===0) return null;
          return ff.exec(["-y","-f","concat","-safe","0","-i","merge_list.txt",
            "-c:v","libx264","-preset","veryfast","-crf","21","-pix_fmt","yuv420p",
            "-c:a","aac","-b:a","160k","-movflags","+faststart","merge_out.mp4"]);
        }).then(function(){
          return ff.readFile("merge_out.mp4");
        }).then(function(data){
          if(!data || !data.length) throw new Error(tt("mergeFailed"));
          return new Blob([data],{type:"video/mp4"});
        });
    }
    return step(0).then(function(blob){
      return Promise.all(made.concat(["merge_list.txt","merge_out.mp4"]).map(function(n){
        return ff.deleteFile(n).catch(function(){});
      })).then(function(){ return blob; });
    },function(e){
      return Promise.all(made.concat(["merge_list.txt","merge_out.mp4"]).map(function(n){
        return ff.deleteFile(n).catch(function(){});
      })).then(function(){ throw e; });
    });
  }).then(function(blob){
    if(!alive()) return;
    if(st.result && st.result.url) URL.revokeObjectURL(st.result.url);
    st.result={tool:"merge", kind:"video", ext:"mp4", blob:blob,
      url:URL.createObjectURL(blob), name:"clipforge_merged.mp4",
      clips:clips.length, dims:d.w+"×"+d.h, dur:known ? total : null,
      srcSize:clips.reduce(function(a,c){ return a+c.file.size; },0), srcExt:"mp4"};
    finishToolRun("merge");
    renderToolResult("merge");
    var box=$("merge-result");
    if(box) box.scrollIntoView({behavior:"smooth",block:"center"});
  }).catch(function(err){
    if(!alive()) return;
    finishToolRun("merge");
    if(err && err._cancelled) return;
    st.error={msg:(err && err.message) ? err.message : tt("mergeFailed"),
              log:ffLogs.slice(-25).join("\n")};
    renderToolError("merge");
    var box=$("merge-error");
    if(box) box.scrollIntoView({behavior:"smooth",block:"center"});
  });
}

/* ---------- frames: the browser's decoder, one seek per picture ---------- */
function runFrames(){
  var st=toolState.frames;
  if(state.running || !st.file || toolValidation("frames", st)) return;
  var every=st.frameEvery, fmt=st.frameFmt, base=xBase(st);
  var times=[];
  for(var s=0; s<st.duration-0.05 && times.length<FRAMES_MAX; s+=every) times.push(s);
  if(!times.length) times=[0];
  st.running=true; state.running=true; progressTool="frames";
  st.error=null; renderToolError("frames"); updateToolUi("frames");
  var my=++st.seq;
  function alive(){ return my===st.seq; }
  var v=document.createElement("video");
  v.muted=true; v.playsInline=true; v.preload="auto";
  var items=[];
  function grab(i){
    if(!alive()) throw cancelledError();
    if(i>=times.length) return Promise.resolve();
    setProgress(tt("framesWorking"),
      tt("framesCount",{n:num(i+1)})+" / "+num(times.length)+"  ·  "+tcDec(times[i]),
      i/times.length);
    return new Promise(function(resolve){
      var done=false;
      function finish(blob){
        if(done) return; done=true;
        v.removeEventListener("seeked", onSeeked);
        resolve(blob);
      }
      function onSeeked(){
        try{
          var W=v.videoWidth||st.width, H=v.videoHeight||st.height;
          if(st.frameWidth && W>st.frameWidth){
            H=Math.round(H*st.frameWidth/W); W=st.frameWidth;
          }
          var c=document.createElement("canvas");
          c.width=W; c.height=H;
          c.getContext("2d").drawImage(v,0,0,W,H);
          c.toBlob(function(b){ finish(b); },
            fmt==="png" ? "image/png" : "image/jpeg", 0.92);
        }catch(e){ finish(null); }
      }
      v.addEventListener("seeked", onSeeked);
      setTimeout(function(){ finish(null); }, 8000);
      try{ v.currentTime=Math.min(times[i], Math.max(0, st.duration-0.1)); }
      catch(e){ finish(null); }
    }).then(function(blob){
      if(blob && blob.size)
        items.push({name:base+"_frame-"+String(items.length+1).padStart(3,"0")+"."+fmt,
          blob:blob, url:URL.createObjectURL(blob), t:times[i]});
      return grab(i+1);
    });
  }
  new Promise(function(resolve,reject){
    v.addEventListener("loadeddata",function(){ resolve(); });
    v.addEventListener("error",function(){ reject(new Error(tt("framesFailed"))); });
    setTimeout(function(){ reject(new Error(tt("framesFailed"))); }, 15000);
    v.src=st.url;
  }).then(function(){ return grab(0); }).then(function(){
    if(!alive()) return;
    v.removeAttribute("src"); v.load();
    if(!items.length) throw new Error(tt("framesFailed"));
    if(st.result && st.result.items)
      st.result.items.forEach(function(x){ URL.revokeObjectURL(x.url); });
    st.result={tool:"frames", items:items, fmt:fmt, base:base,
      size:items.reduce(function(a,x){ return a+x.blob.size; },0)};
    finishToolRun("frames");
    renderToolResult("frames");
    var box=$("frames-result");
    if(box) box.scrollIntoView({behavior:"smooth",block:"center"});
  }).catch(function(err){
    if(!alive()) return;
    finishToolRun("frames");
    if(err && err._cancelled) return;
    st.error={msg:(err && err.message) ? err.message : tt("framesFailed"), log:""};
    renderToolError("frames");
  });
}
function renderFramesResult(){
  var st=toolState.frames, box=$("frames-result"), x=st.result;
  if(!box) return;
  if(!x || !x.items){ box.innerHTML=""; return; }
  var shown=x.items.slice(0,60);
  box.innerHTML='<div class="card tool-result frames-result"><div class="meta">' +
    '<h2><span class="tick" aria-hidden="true"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12.5 9.5 18 20 6.5"/></svg></span>'+
    esc(tt("resultReady"))+' · '+esc(tt("framesCount",{n:num(x.items.length)}))+'</h2>' +
    '<div class="specs">' +
      '<div class="spec"><small>'+esc(tt("format"))+'</small><b>'+x.fmt.toUpperCase()+'</b></div>' +
      '<div class="spec"><small>'+esc(tt("fileSize"))+'</small><b>'+sizeText(x.size)+'</b></div>' +
    '</div>' +
    '<div class="frame-grid">'+shown.map(function(f){
      return '<figure><img src="'+f.url+'" alt="'+esc(f.name)+'" loading="lazy" />' +
        '<figcaption class="mono">'+tcDec(f.t)+'</figcaption></figure>';
    }).join("")+'</div>' +
    (x.items.length>shown.length
      ? '<p class="hint">'+esc(tt("framesMore",{n:num(x.items.length-shown.length)}))+'</p>' : "") +
    '<div class="acts"><button class="btn btn-primary" id="frames-download">' +
    '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v11"/><path d="m7 10.5 5 5 5-5"/><path d="M4 19h16"/></svg>'+
    esc(tt("framesZip"))+'</button>' +
    '<button class="btn btn-ghost" id="frames-another">'+esc(tt("another"))+'</button></div>' +
    '</div></div>';
  $("frames-download").addEventListener("click",function(){
    openDownload({kind:"zip", items:x.items.slice(), zipName:x.base+"_frames.zip",
      back:"frames", backTool:"frames"});
  });
  $("frames-another").addEventListener("click",function(){
    if(!state.running) $("frames-file").click();
  });
}



/* ---------- ten more tools: trim, crop, resize, mute, text, thumbnail,
   slideshow, screen recorder, webcam recorder, voice changer ----------
   The single-file tools plug into the same framework as the first fifteen.
   Thumbnail is drawn by the browser decoder, slideshow segments are made
   one image at a time so memory stays bounded, and the recorders use
   MediaRecorder directly; every result still goes through the download page. */
var YT={
bn:{
  toolsSub:"স্প্লিট, ট্রিম, ক্রপ, রিসাইজ, কমপ্রেস, GIF, থাম্বনেইল, স্লাইডশো, স্ক্রিন ও ওয়েবক্যাম রেকর্ডারসহ মোট ২৫টা টুল — সবই ফ্রি, ব্রাউজারেই, ফাইল আপলোড ছাড়া।",
  trimName:"ভিডিও ট্রিমার",trimShort:"শুরু আর শেষ ঠিক করে ভিডিওর শুধু দরকারি অংশটুকু রাখুন।",
  trimSub:"অপ্রয়োজনীয় শুরু-শেষ বাদ দিয়ে পছন্দের অংশটুকু একটা পরিষ্কার MP4 হিসেবে নিন। নির্ভুল কাটে সময় একদম ঠিক থাকবে; দ্রুত কপিতে কোয়ালিটি হুবহু থাকবে।",
  trimStep2:"শুরু ও শেষের সময় দিন, তারপর নির্ভুল কাট নাকি দ্রুত কপি বেছে নিন।",
  trimRun:"অংশটা কেটে নিন",trimWorking:"ট্রিম করা হচ্ছে…",trimError:"ট্রিম করা গেল না",
  trimFailed:"ট্রিম করতে গিয়ে FFmpeg থেমে গেছে। নির্ভুল কাট বা ছোট ফাইল দিয়ে আবার চেষ্টা করুন।",
  trimRange:"কোন অংশটা থাকবে?",trimMode:"কাটের ধরন",
  trimExact:"নির্ভুল কাট",trimExactSub:"দেওয়া সময়েই শুরু ও শেষ; আবার এনকোড হবে",
  trimFast:"দ্রুত কপি",trimFastSub:"কোয়ালিটি হুবহু ও দ্রুত; শুরু কাছের কীফ্রেমে যেতে পারে",
  cropName:"ভিডিও ক্রপ",cropShort:"16:9, 9:16, 1:1, 4:5 বা নিজের মাপে ভিডিওর অংশ কেটে নিন।",
  cropSub:"কালো বার, পাশের অপ্রয়োজনীয় জায়গা বা ভিড়ের অংশ বাদ দিন। তৈরি অনুপাত নিন, কিংবা ফ্রি মোডে প্রস্থ, উচ্চতা ও অবস্থান নিজে ঠিক করুন।",
  cropStep2:"অনুপাত বেছে স্লাইডার দিয়ে ক্রপ বাক্সটা ঠিক জায়গায় বসান।",
  cropRun:"ক্রপ করুন",cropWorking:"ক্রপ করা হচ্ছে…",cropError:"ক্রপ করা গেল না",
  cropFailed:"ক্রপ করতে গিয়ে FFmpeg থেমে গেছে। ছোট ফাইল বা অন্য মাপ দিয়ে আবার চেষ্টা করুন।",
  cropFree:"ফ্রি",cropWidth:"প্রস্থ",cropHeight:"উচ্চতা",cropX:"বাম–ডান অবস্থান",cropY:"ওপর–নিচ অবস্থান",
  cropHelp:"কমলা বাক্সের ভেতরের অংশটাই থাকবে। ফ্রি মোডে প্রস্থ ও উচ্চতাও আলাদা করে বদলানো যায়।",
  cropNeedDims:"এই ফাইলের মাপ পড়া যায়নি, তাই ক্রপ করা যাচ্ছে না। MP4 বা WebM দিয়ে চেষ্টা করুন।",
  resizeName:"ভিডিও রিসাইজ",resizeShort:"16:9, 9:16, 1:1, 4:5 বা 4:3 অনুপাত ও রেজোলিউশনে বদলান।",
  resizeSub:"YouTube, Reels, Shorts, ফিড পোস্ট বা পুরোনো স্ক্রিনের মাপে ভিডিও সাজান। ফিট মোডে পুরো ছবি থাকবে, ফিল মোডে ফ্রেম ভরে যাবে।",
  resizeStep2:"অনুপাত, রেজোলিউশন এবং ফিট নাকি ফিল বেছে নিন।",
  resizeRun:"রিসাইজ করুন",resizeWorking:"রিসাইজ করা হচ্ছে…",resizeError:"রিসাইজ করা গেল না",
  resizeFailed:"রিসাইজ করতে গিয়ে FFmpeg থেমে গেছে। কম মাপে বা ছোট ফাইল দিয়ে আবার চেষ্টা করুন।",
  resizeMode:"ফ্রেমে কীভাবে বসবে?",resizeFit:"ফিট",resizeFitSub:"পুরো ছবি থাকবে, খালি জায়গায় কালো বার",
  resizeFill:"ফিল",resizeFillSub:"ফ্রেম পুরো ভরবে, বাড়তি পাশ কেটে যাবে",
  resizeHelp:"Reels ও Shorts-এর জন্য 9:16, YouTube-এর জন্য 16:9, ফিডের জন্য 1:1 বা 4:5।",
  muteName:"ভিডিও মিউট",muteShort:"ভিডিও থেকে শব্দের ট্র্যাক পুরোপুরি সরিয়ে দিন।",
  muteSub:"ব্যাকগ্রাউন্ডের আওয়াজ, ভুল গান বা অপ্রয়োজনীয় কথা বাদ দিন। ছবি সাধারণত হুবহু কপি হয়, তাই কোয়ালিটি কমে না।",
  muteStep2:"দ্রুত কপি নাকি সবার সঙ্গে মানানসই নতুন MP4 বেছে নিন।",
  muteRun:"শব্দ সরিয়ে দিন",muteWorking:"শব্দ সরানো হচ্ছে…",muteError:"মিউট করা গেল না",
  muteFailed:"শব্দ সরাতে গিয়ে FFmpeg থেমে গেছে। মানানসই MP4 মোডে আবার চেষ্টা করুন।",
  muteMode:"আউটপুটের ধরন",muteFast:"দ্রুত কপি",muteFastSub:"ছবি হুবহু, সাধারণত কয়েক সেকেন্ডে",
  muteEncode:"মানানসই MP4",muteEncodeSub:"সব প্লেয়ারের জন্য নতুন করে এনকোড",
  muteHelp:"তৈরি ফাইলে কোনো অডিও ট্র্যাক থাকবে না — শুধু ভলিউম শূন্য করা নয়।",
  textName:"ভিডিওতে টেক্সট",textShort:"সময়, জায়গা, রঙ ও আকার ঠিক করে ভিডিওর ওপর লেখা বসান।",
  textSub:"শিরোনাম, ক্যাপশন, নাম বা ঘোষণা — বাংলা যুক্তাক্ষরসহ লেখা ঠিকমতো বসবে। লেখাটা কখন আসবে আর কখন যাবে, তাও ঠিক করা যায়।",
  textStep2:"লেখা লিখুন, জায়গা-রঙ-আকার বেছে নিন, তারপর দেখানোর সময় দিন।",
  textRun:"টেক্সট বসান",textWorking:"টেক্সট বসানো হচ্ছে…",textError:"টেক্সট বসানো গেল না",
  textFailed:"টেক্সট বসাতে গিয়ে FFmpeg থেমে গেছে। ছোট ফাইল দিয়ে আবার চেষ্টা করুন।",
  textLabel:"কী লেখা থাকবে?",textPlaceholder:"যেমন: আজকের বিশেষ পর্ব",textNeed:"আগে লেখাটা লিখুন।",
  textTiming:"লেখাটা কখন দেখা যাবে?",textColor:"লেখার রঙ",sizeXL:"খুব বড়",
  posTC:"ওপরে মাঝখানে",posBC:"নিচে মাঝখানে",posTop:"ওপরে",posBottom:"নিচে",
  colorWhite:"সাদা",colorYellow:"হলুদ",colorOrange:"কমলা",colorTeal:"টিল",colorBlack:"কালো",
  textHelp:"কালো পট্টি থাকলে ব্যস্ত দৃশ্যেও লেখা পড়া যায়। লম্বা লেখা নিজে থেকে একাধিক লাইনে ভাগ হবে।",
  thumbnailName:"থাম্বনেইল মেকার",thumbnailShort:"ভিডিওর সেরা ফ্রেমে শিরোনাম বসিয়ে JPG বা PNG কভার বানান।",
  thumbnailSub:"ভিডিও চালিয়ে ঠিক মুহূর্তটা বেছে নিন, শিরোনাম লিখুন, YouTube-এর 1280×720 বা ভার্টিক্যাল 1080×1920 মাপে কভার তৈরি করুন।",
  thumbnailStep2:"ফ্রেমের সময়, শিরোনাম, মাপ ও ফরম্যাট ঠিক করুন।",
  thumbnailRun:"থাম্বনেইল বানান",thumbnailWorking:"থাম্বনেইল বানানো হচ্ছে…",thumbnailError:"থাম্বনেইল বানানো গেল না",
  thumbnailFailed:"ওই ফ্রেমটা পড়া গেল না। অন্য সময় বা MP4/WebM ফাইল দিয়ে আবার চেষ্টা করুন।",
  thumbTime:"কোন সময়ের ফ্রেম?",thumbTitle:"শিরোনাম (ঐচ্ছিক)",thumbPlaceholder:"যেমন: শেষ পর্যন্ত দেখুন!",
  thumbSize:"কভারের মাপ",thumbShade:"লেখার পেছনে ছায়া",thumbHelp:"1280×720 YouTube-এর জন্য, 1080×1920 Shorts ও Reels কভারের জন্য। JPG ছোট, PNG বেশি পরিষ্কার।",
  thumbNeedPreview:"ব্রাউজার এই ফাইলটা চালাতে পারছে না, তাই ফ্রেম নেওয়া যাচ্ছে না। MP4 বা WebM দিন, কিংবা আগে কনভার্ট করুন।",
  slideshowName:"স্লাইডশো মেকার",slideshowShort:"ছবি সাজিয়ে গানসহ MP4 স্লাইডশো বানান।",
  slideshowSub:"ভ্রমণ, পরিবার, পণ্য বা ক্লাসের ছবি পরপর সাজান। প্রতি ছবির সময়, মাপ, ফেড আর ঐচ্ছিক গান ঠিক করে একটা MP4 নিন।",
  slideshowStep2:"ছবির ক্রম, প্রতি ছবির সময়, মাপ ও গান ঠিক করুন।",
  slideshowRun:"স্লাইডশো বানান",slideshowWorking:"স্লাইডশো বানানো হচ্ছে…",slideshowError:"স্লাইডশো বানানো গেল না",
  slideshowFailed:"স্লাইডশো বানাতে গিয়ে FFmpeg থেমে গেছে। কম ছবি বা ছোট মাপে আবার চেষ্টা করুন।",
  slideDrop:"ছবিগুলো এখানে টেনে আনুন",slideChoose:"ছবি বেছে নিন",slideAddMore:"আরও ছবি যোগ করুন",
  slideNeed2:"স্লাইডশো বানাতে অন্তত দুটো ছবি লাগবে।",slideImages:"{n}টি ছবি",
  slideOrder:"এই ক্রমেই ছবিগুলো আসবে — তীর দিয়ে ওপরে-নিচে করুন।",slideEach:"প্রতি ছবি কতক্ষণ?",
  slideTransition:"ট্রানজিশন",slideFade:"নরম ফেড",slideSize:"ভিডিওর মাপ",
  slideMusic:"গান (ঐচ্ছিক)",slideNoMusic:"গান না দিলে নীরব MP4 হবে। গান ছোট হলে লুপ হবে, লম্বা হলে শেষে কাটবে।",
  slideRemoveMusic:"গান বাদ দিন",slideHelp:"সর্বোচ্চ ৩০টি ছবি। ফিট মোডে পুরো ছবি থাকবে, ফিল মোডে ফ্রেম ভরে যাবে।",
  slideTooMany:"একবারে সর্বোচ্চ ৩০টি ছবি নেওয়া যাবে।",slideInvalid:"JPG, PNG, WebP, GIF বা BMP ছবি দিন।",
  slideWorkingImage:"{i} / {n} নম্বর ছবি তৈরি হচ্ছে",slideJoining:"ছবি ও গান একসঙ্গে জোড়া হচ্ছে",
  screenName:"স্ক্রিন রেকর্ডার",screenShort:"ব্রাউজারেই স্ক্রিন, উইন্ডো বা ট্যাব রেকর্ড করুন — মাইকসহও।",
  screenSub:"টিউটোরিয়াল, ক্লাস, গেম বা সমস্যা দেখানোর জন্য স্ক্রিন রেকর্ড করুন। ব্রাউজার অনুমতি চাইবে; রেকর্ডিং ডিভাইস ছেড়ে কোথাও যাবে না।",
  screenStep2:"মাইক ও ফরম্যাট বেছে রেকর্ড শুরু করুন, তারপর স্ক্রিন বা উইন্ডো বেছে নিন।",
  screenRun:"স্ক্রিন রেকর্ড শুরু করুন",screenWorking:"স্ক্রিন রেকর্ড হচ্ছে…",screenError:"স্ক্রিন রেকর্ড করা গেল না",
  screenFailed:"স্ক্রিন রেকর্ডিং শুরু করা গেল না। ডেস্কটপ Chrome বা Edge-এ আবার চেষ্টা করুন।",
  webcamName:"ওয়েবক্যাম রেকর্ডার",webcamShort:"ক্যামেরা ও মাইক দিয়ে ব্রাউজারেই ভিডিও রেকর্ড করুন।",
  webcamSub:"ভিডিও বার্তা, ক্লাস, প্রেজেন্টেশন বা সোশ্যাল ক্লিপ — অ্যাপ ছাড়াই ক্যামেরা থেকে রেকর্ড করুন। ফাইল আপনার ডিভাইসেই থাকবে।",
  webcamStep2:"মাইক, কোয়ালিটি ও ফরম্যাট বেছে রেকর্ড শুরু করুন।",
  webcamRun:"ক্যামেরা রেকর্ড শুরু করুন",webcamWorking:"ক্যামেরা রেকর্ড হচ্ছে…",webcamError:"ক্যামেরা রেকর্ড করা গেল না",
  webcamFailed:"ক্যামেরা চালু করা গেল না। ব্রাউজারের ক্যামেরা অনুমতি দেখে আবার চেষ্টা করুন।",
  recMic:"মাইক্রোফোন?",recFormat:"রেকর্ডিং ফরম্যাট",recQuality:"ক্যামেরার কোয়ালিটি",
  recStop:"রেকর্ডিং থামান",recPause:"বিরতি",recResume:"আবার শুরু",recReady:"প্রস্তুত",
  recRecording:"রেকর্ড হচ্ছে",recPaused:"বিরতিতে আছে",recAgain:"আবার রেকর্ড করুন",
  recUnsupported:"এই ব্রাউজারে এই রেকর্ডার চলবে না। আপডেট করা Chrome, Edge বা Safari ব্যবহার করুন।",
  recDenied:"অনুমতি দেওয়া হয়নি। ব্রাউজারের ঠিকানা বারের অনুমতি থেকে ক্যামেরা/মাইক বা স্ক্রিন শেয়ার চালু করে আবার চেষ্টা করুন।",
  recNoDevice:"ক্যামেরা বা মাইক্রোফোন পাওয়া গেল না।",
  recScreenHelp:"স্ক্রিনের শব্দ ব্রাউজার ও অপারেটিং সিস্টেমের ওপর নির্ভর করে; ট্যাব শেয়ার করলে সাধারণত সবচেয়ে ভালো কাজ করে। MP4 না থাকলে WebM হবে।",
  recWebcamHelp:"রেকর্ডিং চলার সময় পেজটা খোলা রাখুন। MP4 ব্রাউজারে না থাকলে WebM ফাইল হবে।",
  voiceName:"ভয়েস চেঞ্জার",voiceShort:"গভীর, চিপমাঙ্ক, রোবট বা ইকো — অডিও ও ভিডিওর গলা বদলান।",
  voiceSub:"মজার ক্লিপ, চরিত্রের গলা বা পরিচয় আড়াল করতে পিচ ও ইফেক্ট বদলান। পুরো ফাইলের আগে প্রথম ১০ সেকেন্ড শুনে নেওয়া যায়।",
  voiceStep2:"ইফেক্ট ও গতি বেছে প্রিভিউ শুনুন, তারপর পুরো ফাইল তৈরি করুন।",
  voiceRun:"গলা বদলান",voiceWorking:"গলা বদলানো হচ্ছে…",voiceError:"গলা বদলানো গেল না",
  voiceFailed:"গলা বদলাতে গিয়ে FFmpeg থেমে গেছে। অন্য ফাইল বা ইফেক্ট দিয়ে আবার চেষ্টা করুন।",
  voiceEffect:"ইফেক্ট",voiceDeep:"গভীর",voiceDeepSub:"ভারী ও নিচু গলা",
  voiceChip:"চিপমাঙ্ক",voiceChipSub:"উঁচু ও মজার গলা",voiceRobot:"রোবট",voiceRobotSub:"ধাতব, কাঁপা আওয়াজ",
  voiceEcho:"ইকো",voiceEchoSub:"বড় ঘরের প্রতিধ্বনি",voiceSpeed:"গতি",
  voicePreview:"১০ সেকেন্ড প্রিভিউ শুনুন",voicePreviewing:"প্রিভিউ তৈরি হচ্ছে…",
  recStep1T:"অনুমতি দিন",recStep1P:"রেকর্ড শুরু করলে ব্রাউজার স্ক্রিন বা ক্যামেরার অনুমতি চাইবে। অনুমতি শুধু এই রেকর্ডিংয়ের জন্যই কাজে লাগবে।",
  yLocalP:"পুরো কাজটা আপনার ব্রাউজারেই হয় — কোনো সার্ভারে আপলোড হয় না, অ্যাকাউন্টও লাগে না।",
  yFmtA:"{fmts} — এই ফরম্যাটগুলো এখানে চলবে। ব্রাউজারের সাপোর্ট অনুযায়ী রেকর্ডিং MP4 বা WebM হতে পারে।",
  voiceHelp:"ভিডিওতে গতি বদলালে ছবি ও শব্দ একসঙ্গে বদলাবে, তাই সিঙ্ক থাকবে। অডিও ফাইল MP3 হয়ে বেরোবে।"
},
en:{
  toolsSub:"25 tools in all — split, trim, crop, resize, compress, GIF, thumbnails, slideshows, screen and webcam recording and more. Free, in your browser, with no upload.",
  trimName:"Video Trimmer",trimShort:"Keep only the part of a video you need, from a chosen start to end.",
  trimSub:"Remove an unwanted beginning or ending and save the useful piece as a clean MP4. Exact cut honours your times; fast copy keeps the quality untouched.",
  trimStep2:"Set the start and end, then choose an exact cut or a fast copy.",
  trimRun:"Trim the video",trimWorking:"Trimming…",trimError:"Could not trim",
  trimFailed:"FFmpeg stopped while trimming. Try the exact cut or a smaller file.",
  trimRange:"Which part will you keep?",trimMode:"Cut type",
  trimExact:"Exact cut",trimExactSub:"Starts and ends at your times; re-encodes",
  trimFast:"Fast copy",trimFastSub:"Exact quality and quick; the start may move to a keyframe",
  cropName:"Crop Video",cropShort:"Crop to 16:9, 9:16, 1:1, 4:5 or your own free size and position.",
  cropSub:"Remove black bars, empty sides or distractions. Use a ready-made ratio, or set width, height and position yourself in free mode.",
  cropStep2:"Choose a ratio and place the crop box with the sliders.",
  cropRun:"Crop the video",cropWorking:"Cropping…",cropError:"Could not crop",
  cropFailed:"FFmpeg stopped while cropping. Try a smaller file or another size.",
  cropFree:"Free",cropWidth:"Width",cropHeight:"Height",cropX:"Left–right position",cropY:"Top–bottom position",
  cropHelp:"Only the area inside the orange box remains. Free mode also lets you change width and height separately.",
  cropNeedDims:"This file's dimensions could not be read, so it cannot be cropped. Try MP4 or WebM.",
  resizeName:"Resize Video",resizeShort:"Change a video to 16:9, 9:16, 1:1, 4:5 or 4:3 at your resolution.",
  resizeSub:"Size a video for YouTube, Reels, Shorts, feed posts or older screens. Fit keeps the whole picture; fill covers the frame.",
  resizeStep2:"Choose the ratio, resolution, and fit or fill.",
  resizeRun:"Resize the video",resizeWorking:"Resizing…",resizeError:"Could not resize",
  resizeFailed:"FFmpeg stopped while resizing. Try a smaller size or file.",
  resizeMode:"How should it sit in the frame?",resizeFit:"Fit",resizeFitSub:"Whole picture, with black bars in the gaps",
  resizeFill:"Fill",resizeFillSub:"Frame completely filled, extra sides cropped",
  resizeHelp:"9:16 for Reels and Shorts, 16:9 for YouTube, 1:1 or 4:5 for feeds.",
  muteName:"Mute Video",muteShort:"Remove the audio track from a video completely.",
  muteSub:"Drop background noise, the wrong song or unwanted speech. The picture is usually copied exactly, so quality does not drop.",
  muteStep2:"Choose a fast copy or a compatible new MP4.",
  muteRun:"Remove the sound",muteWorking:"Removing sound…",muteError:"Could not mute",
  muteFailed:"FFmpeg stopped while removing the sound. Try the compatible MP4 mode.",
  muteMode:"Output type",muteFast:"Fast copy",muteFastSub:"Exact picture, usually done in seconds",
  muteEncode:"Compatible MP4",muteEncodeSub:"Re-encoded for every player",
  muteHelp:"The result has no audio track at all — it is not merely turned down to zero.",
  textName:"Add Text to Video",textShort:"Put text over a video with timing, position, colour and size.",
  textSub:"Titles, captions, names or announcements — Bengali conjuncts and Hindi render correctly. Choose exactly when the text appears and leaves.",
  textStep2:"Type the text, choose position, colour and size, then set its timing.",
  textRun:"Add the text",textWorking:"Adding text…",textError:"Could not add text",
  textFailed:"FFmpeg stopped while adding the text. Try a smaller file.",
  textLabel:"What should it say?",textPlaceholder:"For example: Today's special episode",textNeed:"Type the text first.",
  textTiming:"When should the text show?",textColor:"Text colour",sizeXL:"Extra large",
  posTC:"Top centre",posBC:"Bottom centre",posTop:"Top",posBottom:"Bottom",
  colorWhite:"White",colorYellow:"Yellow",colorOrange:"Orange",colorTeal:"Teal",colorBlack:"Black",
  textHelp:"A dark backing keeps text readable over busy scenes. Long text wraps onto more than one line by itself.",
  thumbnailName:"Thumbnail Maker",thumbnailShort:"Turn the best video frame into a JPG or PNG cover with a title.",
  thumbnailSub:"Play the video, pick the exact moment, add a title, and make a 1280×720 YouTube cover or a vertical 1080×1920 cover.",
  thumbnailStep2:"Set the frame time, title, size and format.",
  thumbnailRun:"Make the thumbnail",thumbnailWorking:"Making the thumbnail…",thumbnailError:"Could not make the thumbnail",
  thumbnailFailed:"That frame could not be read. Try another time or an MP4/WebM file.",
  thumbTime:"Frame at which time?",thumbTitle:"Title (optional)",thumbPlaceholder:"For example: Watch till the end!",
  thumbSize:"Cover size",thumbShade:"Shade behind the text",thumbHelp:"1280×720 for YouTube, 1080×1920 for Shorts and Reels covers. JPG is smaller, PNG cleaner.",
  thumbNeedPreview:"The browser cannot play this file, so no frame can be taken. Use MP4 or WebM, or convert it first.",
  slideshowName:"Slideshow Maker",slideshowShort:"Arrange photos into an MP4 slideshow, with music if you like.",
  slideshowSub:"Put travel, family, product or class photos in order. Set the time per photo, size, fade and optional music, then download one MP4.",
  slideshowStep2:"Arrange the photos and set the timing, size and music.",
  slideshowRun:"Make the slideshow",slideshowWorking:"Making the slideshow…",slideshowError:"Could not make the slideshow",
  slideshowFailed:"FFmpeg stopped while making the slideshow. Try fewer photos or a smaller size.",
  slideDrop:"Drag your photos here",slideChoose:"Choose photos",slideAddMore:"Add more photos",
  slideNeed2:"A slideshow needs at least two photos.",slideImages:"{n} photos",
  slideOrder:"Photos appear in this order — use the arrows to move them.",slideEach:"Time per photo",
  slideTransition:"Transition",slideFade:"Soft fade",slideSize:"Video size",
  slideMusic:"Music (optional)",slideNoMusic:"Without music the MP4 is silent. Short music loops; long music is trimmed at the end.",
  slideRemoveMusic:"Remove music",slideHelp:"Up to 30 photos. Fit keeps each whole photo; fill covers the frame.",
  slideTooMany:"You can use up to 30 photos at a time.",slideInvalid:"Please use JPG, PNG, WebP, GIF or BMP images.",
  slideWorkingImage:"Preparing photo {i} of {n}",slideJoining:"Joining the photos and music",
  screenName:"Screen Recorder",screenShort:"Record your screen, a window or a tab in the browser, microphone included.",
  screenSub:"Record tutorials, classes, games or a problem you want to show. The browser asks permission, and the recording never leaves your device.",
  screenStep2:"Choose microphone and format, start, then pick a screen or window.",
  screenRun:"Start screen recording",screenWorking:"Recording the screen…",screenError:"Could not record the screen",
  screenFailed:"Screen recording could not start. Try desktop Chrome or Edge.",
  webcamName:"Webcam Recorder",webcamShort:"Record video from your camera and microphone, right in the browser.",
  webcamSub:"Video messages, classes, presentations or social clips — record from the camera with no app. The file stays on your device.",
  webcamStep2:"Choose microphone, quality and format, then start recording.",
  webcamRun:"Start camera recording",webcamWorking:"Recording the camera…",webcamError:"Could not record the camera",
  webcamFailed:"The camera could not start. Check the browser camera permission and try again.",
  recMic:"Microphone?",recFormat:"Recording format",recQuality:"Camera quality",
  recStop:"Stop recording",recPause:"Pause",recResume:"Resume",recReady:"Ready",
  recRecording:"Recording",recPaused:"Paused",recAgain:"Record again",
  recUnsupported:"This recorder does not work in this browser. Use an up-to-date Chrome, Edge or Safari.",
  recDenied:"Permission was not given. Allow camera/microphone or screen sharing in the browser address bar, then try again.",
  recNoDevice:"No camera or microphone was found.",
  recScreenHelp:"Screen sound depends on the browser and operating system; sharing a tab usually works best. If MP4 is unavailable, you get WebM.",
  recWebcamHelp:"Keep this page open while recording. If the browser has no MP4 recorder, the file will be WebM.",
  voiceName:"Voice Changer",voiceShort:"Deep, chipmunk, robot or echo voices for audio and video.",
  voiceSub:"Change pitch and effects for funny clips, character voices or privacy. Hear the first 10 seconds before making the whole file.",
  voiceStep2:"Choose an effect and speed, hear a preview, then make the full file.",
  voiceRun:"Change the voice",voiceWorking:"Changing the voice…",voiceError:"Could not change the voice",
  voiceFailed:"FFmpeg stopped while changing the voice. Try another file or effect.",
  voiceEffect:"Effect",voiceDeep:"Deep",voiceDeepSub:"Heavy and low",
  voiceChip:"Chipmunk",voiceChipSub:"High and playful",voiceRobot:"Robot",voiceRobotSub:"Metallic and trembling",
  voiceEcho:"Echo",voiceEchoSub:"A large-room echo",voiceSpeed:"Speed",
  voicePreview:"Hear a 10-second preview",voicePreviewing:"Making the preview…",
  recStep1T:"Give permission",recStep1P:"When you start, the browser asks for screen or camera permission. It is used only for this recording.",
  yLocalP:"Everything happens in your browser — nothing is uploaded to a server, and no account is needed.",
  yFmtA:"{fmts} work here. A recording may be MP4 or WebM depending on browser support.",
  voiceHelp:"On video, picture and sound change speed together so they stay in sync. Audio files come out as MP3."
},
hi:{
  toolsSub:"स्प्लिट, ट्रिम, क्रॉप, रीसाइज़, कंप्रेस, GIF, थंबनेल, स्लाइडशो, स्क्रीन व वेबकैम रिकॉर्डर समेत कुल 25 टूल — सब फ़्री, ब्राउज़र में ही, बिना अपलोड।",
  trimName:"वीडियो ट्रिमर",trimShort:"शुरू और अंत तय करके वीडियो का सिर्फ़ ज़रूरी हिस्सा रखें।",
  trimSub:"बेकार शुरू-अंत हटाकर काम का हिस्सा साफ़ MP4 में लें। सटीक कट में समय बिल्कुल ठीक रहेगा; तेज़ कॉपी में क्वालिटी हूबहू रहेगी।",
  trimStep2:"शुरू व अंत का समय दें, फिर सटीक कट या तेज़ कॉपी चुनें।",
  trimRun:"हिस्सा काट लें",trimWorking:"ट्रिम हो रहा है…",trimError:"ट्रिम नहीं हो सका",
  trimFailed:"ट्रिम करते समय FFmpeg रुक गया। सटीक कट या छोटी फ़ाइल से फिर कोशिश करें।",
  trimRange:"कौन-सा हिस्सा रहेगा?",trimMode:"कट का प्रकार",
  trimExact:"सटीक कट",trimExactSub:"दिए समय पर ही शुरू व अंत; फिर एनकोड होगा",
  trimFast:"तेज़ कॉपी",trimFastSub:"क्वालिटी हूबहू व तेज़; शुरू पास के कीफ़्रेम पर जा सकता है",
  cropName:"वीडियो क्रॉप",cropShort:"16:9, 9:16, 1:1, 4:5 या अपने माप में वीडियो का हिस्सा काटें।",
  cropSub:"काली पट्टियाँ, ख़ाली किनारे या भीड़ वाला हिस्सा हटाएँ। तैयार अनुपात लें, या फ़्री मोड में चौड़ाई, ऊँचाई व स्थिति खुद तय करें।",
  cropStep2:"अनुपात चुनकर स्लाइडर से क्रॉप बॉक्स ठीक जगह रखें।",
  cropRun:"क्रॉप करें",cropWorking:"क्रॉप हो रहा है…",cropError:"क्रॉप नहीं हो सका",
  cropFailed:"क्रॉप करते समय FFmpeg रुक गया। छोटी फ़ाइल या दूसरे माप से कोशिश करें।",
  cropFree:"फ़्री",cropWidth:"चौड़ाई",cropHeight:"ऊँचाई",cropX:"बाएँ–दाएँ स्थिति",cropY:"ऊपर–नीचे स्थिति",
  cropHelp:"नारंगी बॉक्स के अंदर का हिस्सा ही रहेगा। फ़्री मोड में चौड़ाई व ऊँचाई भी अलग-अलग बदल सकते हैं।",
  cropNeedDims:"इस फ़ाइल का माप नहीं पढ़ा गया, इसलिए क्रॉप नहीं हो सकता। MP4 या WebM से कोशिश करें।",
  resizeName:"वीडियो रीसाइज़",resizeShort:"16:9, 9:16, 1:1, 4:5 या 4:3 अनुपात व रिज़ॉल्यूशन में बदलें।",
  resizeSub:"YouTube, Reels, Shorts, फ़ीड पोस्ट या पुरानी स्क्रीन के माप में वीडियो सजाएँ। फ़िट में पूरी तस्वीर रहेगी, फ़िल में फ़्रेम भर जाएगा।",
  resizeStep2:"अनुपात, रिज़ॉल्यूशन और फ़िट या फ़िल चुनें।",
  resizeRun:"रीसाइज़ करें",resizeWorking:"रीसाइज़ हो रहा है…",resizeError:"रीसाइज़ नहीं हो सका",
  resizeFailed:"रीसाइज़ करते समय FFmpeg रुक गया। छोटे माप या फ़ाइल से कोशिश करें।",
  resizeMode:"फ़्रेम में कैसे बैठेगा?",resizeFit:"फ़िट",resizeFitSub:"पूरी तस्वीर, ख़ाली जगह में काली पट्टियाँ",
  resizeFill:"फ़िल",resizeFillSub:"फ़्रेम पूरा भरेगा, बढ़ते किनारे कटेंगे",
  resizeHelp:"Reels व Shorts के लिए 9:16, YouTube के लिए 16:9, फ़ीड के लिए 1:1 या 4:5।",
  muteName:"वीडियो म्यूट",muteShort:"वीडियो से आवाज़ का ट्रैक पूरी तरह हटाएँ।",
  muteSub:"पीछे का शोर, ग़लत गाना या बेकार बात हटाएँ। तस्वीर आम तौर पर हूबहू कॉपी होती है, इसलिए क्वालिटी नहीं घटती।",
  muteStep2:"तेज़ कॉपी या सब जगह चलने वाला नया MP4 चुनें।",
  muteRun:"आवाज़ हटा दें",muteWorking:"आवाज़ हट रही है…",muteError:"म्यूट नहीं हो सका",
  muteFailed:"आवाज़ हटाते समय FFmpeg रुक गया। अनुकूल MP4 मोड में कोशिश करें।",
  muteMode:"आउटपुट का प्रकार",muteFast:"तेज़ कॉपी",muteFastSub:"तस्वीर हूबहू, आम तौर पर कुछ सेकंड में",
  muteEncode:"अनुकूल MP4",muteEncodeSub:"हर प्लेयर के लिए फिर एनकोड",
  muteHelp:"तैयार फ़ाइल में कोई ऑडियो ट्रैक नहीं होगा — सिर्फ़ वॉल्यूम शून्य नहीं किया जाता।",
  textName:"वीडियो पर टेक्स्ट",textShort:"समय, जगह, रंग व आकार तय करके वीडियो पर टेक्स्ट लगाएँ।",
  textSub:"शीर्षक, कैप्शन, नाम या घोषणा — बांग्ला व हिन्दी ठीक बैठेंगे। टेक्स्ट कब आएगा और कब जाएगा, यह भी तय कर सकते हैं।",
  textStep2:"टेक्स्ट लिखें, जगह-रंग-आकार चुनें, फिर दिखने का समय दें।",
  textRun:"टेक्स्ट लगाएँ",textWorking:"टेक्स्ट लग रहा है…",textError:"टेक्स्ट नहीं लग सका",
  textFailed:"टेक्स्ट लगाते समय FFmpeg रुक गया। छोटी फ़ाइल से कोशिश करें।",
  textLabel:"क्या लिखा होगा?",textPlaceholder:"जैसे: आज का विशेष एपिसोड",textNeed:"पहले टेक्स्ट लिखें।",
  textTiming:"टेक्स्ट कब दिखेगा?",textColor:"टेक्स्ट का रंग",sizeXL:"बहुत बड़ा",
  posTC:"ऊपर बीच में",posBC:"नीचे बीच में",posTop:"ऊपर",posBottom:"नीचे",
  colorWhite:"सफ़ेद",colorYellow:"पीला",colorOrange:"नारंगी",colorTeal:"टील",colorBlack:"काला",
  textHelp:"काली पट्टी से भीड़ वाले दृश्य में भी टेक्स्ट पढ़ा जाता है। लंबा टेक्स्ट अपने आप कई पंक्तियों में बँटेगा।",
  thumbnailName:"थंबनेल मेकर",thumbnailShort:"वीडियो के सबसे अच्छे फ़्रेम पर शीर्षक लगाकर JPG या PNG कवर बनाएँ।",
  thumbnailSub:"वीडियो चलाकर ठीक पल चुनें, शीर्षक लिखें, YouTube के 1280×720 या वर्टिकल 1080×1920 माप में कवर बनाएँ।",
  thumbnailStep2:"फ़्रेम का समय, शीर्षक, माप व फ़ॉर्मैट तय करें।",
  thumbnailRun:"थंबनेल बनाएँ",thumbnailWorking:"थंबनेल बन रहा है…",thumbnailError:"थंबनेल नहीं बन सका",
  thumbnailFailed:"वह फ़्रेम नहीं पढ़ा गया। दूसरे समय या MP4/WebM फ़ाइल से कोशिश करें।",
  thumbTime:"किस समय का फ़्रेम?",thumbTitle:"शीर्षक (वैकल्पिक)",thumbPlaceholder:"जैसे: अंत तक देखें!",
  thumbSize:"कवर का माप",thumbShade:"टेक्स्ट के पीछे छाया",thumbHelp:"1280×720 YouTube के लिए, 1080×1920 Shorts व Reels कवर के लिए। JPG छोटा, PNG साफ़।",
  thumbNeedPreview:"ब्राउज़र यह फ़ाइल नहीं चला पा रहा, इसलिए फ़्रेम नहीं लिया जा सकता। MP4 या WebM दें, या पहले कन्वर्ट करें।",
  slideshowName:"स्लाइडशो मेकर",slideshowShort:"तस्वीरें सजाकर गाने के साथ MP4 स्लाइडशो बनाएँ।",
  slideshowSub:"यात्रा, परिवार, उत्पाद या क्लास की तस्वीरें क्रम में रखें। हर तस्वीर का समय, माप, फ़ेड व वैकल्पिक गाना तय करके एक MP4 लें।",
  slideshowStep2:"तस्वीरों का क्रम, हर तस्वीर का समय, माप व गाना तय करें।",
  slideshowRun:"स्लाइडशो बनाएँ",slideshowWorking:"स्लाइडशो बन रहा है…",slideshowError:"स्लाइडशो नहीं बन सका",
  slideshowFailed:"स्लाइडशो बनाते समय FFmpeg रुक गया। कम तस्वीरों या छोटे माप से कोशिश करें।",
  slideDrop:"तस्वीरें यहाँ खींचकर लाएँ",slideChoose:"तस्वीरें चुनें",slideAddMore:"और तस्वीरें जोड़ें",
  slideNeed2:"स्लाइडशो के लिए कम से कम दो तस्वीरें चाहिए।",slideImages:"{n} तस्वीरें",
  slideOrder:"इसी क्रम में तस्वीरें आएँगी — तीर से ऊपर-नीचे करें।",slideEach:"हर तस्वीर कितनी देर?",
  slideTransition:"ट्रांज़िशन",slideFade:"मुलायम फ़ेड",slideSize:"वीडियो का माप",
  slideMusic:"गाना (वैकल्पिक)",slideNoMusic:"गाना न दें तो चुप MP4 होगा। छोटा गाना लूप होगा, लंबा अंत में कटेगा।",
  slideRemoveMusic:"गाना हटा दें",slideHelp:"अधिकतम 30 तस्वीरें। फ़िट में पूरी तस्वीर, फ़िल में फ़्रेम भरा।",
  slideTooMany:"एक बार में अधिकतम 30 तस्वीरें ली जा सकती हैं।",slideInvalid:"JPG, PNG, WebP, GIF या BMP तस्वीर दें।",
  slideWorkingImage:"{i} / {n} तस्वीर तैयार हो रही है",slideJoining:"तस्वीरें व गाना जुड़ रहे हैं",
  screenName:"स्क्रीन रिकॉर्डर",screenShort:"ब्राउज़र में ही स्क्रीन, विंडो या टैब रिकॉर्ड करें — माइक के साथ भी।",
  screenSub:"ट्यूटोरियल, क्लास, गेम या समस्या दिखाने के लिए स्क्रीन रिकॉर्ड करें। ब्राउज़र अनुमति माँगेगा; रिकॉर्डिंग डिवाइस से बाहर नहीं जाएगी।",
  screenStep2:"माइक व फ़ॉर्मैट चुनकर रिकॉर्ड शुरू करें, फिर स्क्रीन या विंडो चुनें।",
  screenRun:"स्क्रीन रिकॉर्ड शुरू करें",screenWorking:"स्क्रीन रिकॉर्ड हो रही है…",screenError:"स्क्रीन रिकॉर्ड नहीं हो सकी",
  screenFailed:"स्क्रीन रिकॉर्डिंग शुरू नहीं हो सकी। डेस्कटॉप Chrome या Edge में कोशिश करें।",
  webcamName:"वेबकैम रिकॉर्डर",webcamShort:"कैमरा व माइक से ब्राउज़र में ही वीडियो रिकॉर्ड करें।",
  webcamSub:"वीडियो संदेश, क्लास, प्रेज़ेंटेशन या सोशल क्लिप — बिना ऐप कैमरे से रिकॉर्ड करें। फ़ाइल आपके डिवाइस पर ही रहेगी।",
  webcamStep2:"माइक, क्वालिटी व फ़ॉर्मैट चुनकर रिकॉर्ड शुरू करें।",
  webcamRun:"कैमरा रिकॉर्ड शुरू करें",webcamWorking:"कैमरा रिकॉर्ड हो रहा है…",webcamError:"कैमरा रिकॉर्ड नहीं हो सका",
  webcamFailed:"कैमरा चालू नहीं हो सका। ब्राउज़र की कैमरा अनुमति देखकर फिर कोशिश करें।",
  recMic:"माइक्रोफ़ोन?",recFormat:"रिकॉर्डिंग फ़ॉर्मैट",recQuality:"कैमरे की क्वालिटी",
  recStop:"रिकॉर्डिंग रोकें",recPause:"विराम",recResume:"फिर शुरू",recReady:"तैयार",
  recRecording:"रिकॉर्ड हो रहा है",recPaused:"विराम पर है",recAgain:"फिर रिकॉर्ड करें",
  recUnsupported:"इस ब्राउज़र में यह रिकॉर्डर नहीं चलेगा। अपडेट किया Chrome, Edge या Safari इस्तेमाल करें।",
  recDenied:"अनुमति नहीं दी गई। ब्राउज़र के एड्रेस बार से कैमरा/माइक या स्क्रीन शेयर चालू करके फिर कोशिश करें।",
  recNoDevice:"कैमरा या माइक्रोफ़ोन नहीं मिला।",
  recScreenHelp:"स्क्रीन की आवाज़ ब्राउज़र व ऑपरेटिंग सिस्टम पर निर्भर है; टैब शेयर करने पर आम तौर पर सबसे अच्छा काम करता है। MP4 न हो तो WebM होगा।",
  recWebcamHelp:"रिकॉर्डिंग के समय पेज खुला रखें। ब्राउज़र में MP4 न हो तो WebM फ़ाइल होगी।",
  voiceName:"वॉइस चेंजर",voiceShort:"गहरी, चिपमंक, रोबोट या इको — ऑडियो व वीडियो की आवाज़ बदलें।",
  voiceSub:"मज़ेदार क्लिप, किरदार की आवाज़ या पहचान छिपाने के लिए पिच व इफ़ेक्ट बदलें। पूरी फ़ाइल से पहले पहले 10 सेकंड सुन सकते हैं।",
  voiceStep2:"इफ़ेक्ट व गति चुनकर प्रीव्यू सुनें, फिर पूरी फ़ाइल बनाएँ।",
  voiceRun:"आवाज़ बदलें",voiceWorking:"आवाज़ बदल रही है…",voiceError:"आवाज़ नहीं बदल सकी",
  voiceFailed:"आवाज़ बदलते समय FFmpeg रुक गया। दूसरी फ़ाइल या इफ़ेक्ट से कोशिश करें।",
  voiceEffect:"इफ़ेक्ट",voiceDeep:"गहरी",voiceDeepSub:"भारी व नीची आवाज़",
  voiceChip:"चिपमंक",voiceChipSub:"ऊँची व मज़ेदार आवाज़",voiceRobot:"रोबोट",voiceRobotSub:"धातुई, काँपती आवाज़",
  voiceEcho:"इको",voiceEchoSub:"बड़े कमरे की गूँज",voiceSpeed:"गति",
  voicePreview:"10 सेकंड प्रीव्यू सुनें",voicePreviewing:"प्रीव्यू बन रहा है…",
  recStep1T:"अनुमति दें",recStep1P:"रिकॉर्ड शुरू करने पर ब्राउज़र स्क्रीन या कैमरे की अनुमति माँगेगा। यह सिर्फ़ इसी रिकॉर्डिंग के लिए है।",
  yLocalP:"पूरा काम आपके ब्राउज़र में होता है — किसी सर्वर पर अपलोड नहीं होता, अकाउंट भी नहीं चाहिए।",
  yFmtA:"{fmts} यहाँ चलेंगे। ब्राउज़र सपोर्ट के हिसाब से रिकॉर्डिंग MP4 या WebM हो सकती है।",
  voiceHelp:"वीडियो में गति बदलने पर तस्वीर व आवाज़ साथ बदलेंगे, इसलिए सिंक रहेगा। ऑडियो फ़ाइल MP3 होकर निकलेगी।"
}};
["bn","en","hi"].forEach(function(l){ for(var k in YT[l]) TT[l][k]=YT[l][k]; });

TOOL_ICONS.trim=xIcon('<path d="M4 6v12M20 6v12M4 12h16"/><path d="m7 9-3 3 3 3M17 9l3 3-3 3"/>');
TOOL_ICONS.crop=xIcon('<path d="M6 2.5v15h15M2.5 6h15v15"/>');
TOOL_ICONS.resize=xIcon('<rect x="3" y="6" width="12" height="12" rx="2"/><path d="M15 3h6v6M21 3l-6.5 6.5"/>');
TOOL_ICONS.mute=xIcon('<path d="M4 9.5v5h3.5L12.5 19V5L7.5 9.5Z"/><path d="m16 9.5 5 5M21 9.5l-5 5"/>');
TOOL_ICONS.text=xIcon('<rect x="2.5" y="5" width="19" height="14" rx="3"/><path d="M8 9h8M12 9v7"/>');
TOOL_ICONS.thumbnail=xIcon('<rect x="2.5" y="5" width="19" height="14" rx="3"/><circle cx="8" cy="10" r="1.6"/><path d="m4 18 5-4 3.5 3L16 14l4 3"/>');
TOOL_ICONS.slideshow=xIcon('<rect x="3" y="6" width="15" height="13" rx="2.5"/><path d="M7 3.5h11A3 3 0 0 1 21 6.5v9"/><path d="m10 9.5 4.5 3-4.5 3z" fill="currentColor" stroke="none"/>');
TOOL_ICONS.screen=xIcon('<rect x="2.5" y="4" width="19" height="13" rx="2.5"/><circle cx="12" cy="10.5" r="3" fill="currentColor" stroke="none"/><path d="M9 21h6M12 17v4"/>');
TOOL_ICONS.webcam=xIcon('<rect x="2.5" y="7" width="13" height="11" rx="2.5"/><path d="m15.5 11 6-3v9l-6-3"/><circle cx="9" cy="12.5" r="2.4"/>');
TOOL_ICONS.voice=xIcon('<rect x="9" y="2.5" width="6" height="12" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7"/>');
var Y_IDS=["trim","crop","resize","mute","text","thumbnail","slideshow","screen","webcam","voice"];
[
  {id:"trim",tags:["MP4","EXACT","FAST"],accept:"video",formats:X_VIDEO_FMTS},
  {id:"crop",tags:["9:16","1:1","4:5","FREE"],accept:"video",formats:X_VIDEO_FMTS},
  {id:"resize",tags:["16:9","9:16","1080p"],accept:"video",formats:X_VIDEO_FMTS},
  {id:"mute",tags:["MP4","NO AUDIO"],accept:"video",formats:X_VIDEO_FMTS},
  {id:"text",tags:["বাংলা","TEXT","MP4"],accept:"video",formats:X_VIDEO_FMTS},
  {id:"thumbnail",tags:["1280×720","JPG","PNG"],accept:"video",formats:"MP4 · MOV · WEBM · M4V"},
  {id:"slideshow",tags:["MP4","MUSIC","30"],accept:"video",formats:"JPG · PNG · WEBP · GIF · BMP"},
  {id:"screen",tags:["WEBM","MP4","MIC"],accept:"video",formats:"WEBM · MP4"},
  {id:"webcam",tags:["WEBM","MP4","720p"],accept:"video",formats:"WEBM · MP4"},
  {id:"voice",tags:["DEEP","ROBOT","ECHO"],accept:"media",formats:"MP4 · MOV · WEBM · MKV · MP3 · WAV · M4A"}
].forEach(function(d){
  TOOL_DEFS.push(d); TOOL_IDS.push(d.id);
  toolState[d.id]={file:null,url:null,ext:"",media:"video",duration:0,width:0,height:0,
    preview:false,start:0,end:null,result:null,error:null,invalid:"",
    running:false,progress:null,seq:0,quality:"balanced",res:0,gifWidth:480,fps:15,bitrate:192,format:"mp4",
    trimMode:"exact",cropRatio:"9:16",cropW:80,cropH:80,cropX:50,cropY:50,
    resizeRatio:"9:16",resizeSize:720,resizeMode:"fit",muteMode:"fast",
    ovText:"",ovPos:"bc",ovSize:"m",ovColor:"#ffffff",ovStyle:"pill",
    thumbTime:1,thumbTitle:"",thumbSize:"1280x720",thumbFmt:"jpg",thumbPos:"bottom",thumbShade:"yes",
    images:[],slideEach:3,slideTransition:"fade",slideSize:"1280x720",slideMode:"fit",music:null,
    recMic:"yes",recFormat:"mp4",recQuality:720,stream:null,recorder:null,chunks:[],
    recStarted:0,recElapsed:0,recTimer:null,recState:"ready",audioCtx:null,extraStream:null,
    voiceEffect:"deep",voiceSpeed:1,voicePreviewUrl:null};
});
function yIs(id){ return Y_IDS.indexOf(id)>=0; }
function ySpecial(id){ return ["slideshow","screen","webcam"].indexOf(id)>=0; }
function yOpts(setting,items,current){
  return '<div class="opts c2">'+items.map(function(o){
    return '<button class="opt" data-setting="'+setting+'" data-value="'+o[0]+'" aria-pressed="'+
      (String(current)===String(o[0]))+'"><b><span class="radio"></span>'+esc(tt(o[1]))+'</b><small>'+
      esc(tt(o[1]+"Sub"))+'</small></button>';
  }).join("")+'</div>';
}
function yCropRect(st){
  var W=st.width||1280,H=st.height||720,w,h;
  if(st.cropRatio==="free"){ w=W*st.cropW/100; h=H*st.cropH/100; }
  else{
    var p=st.cropRatio.split(":"),r=(+p[0])/(+p[1]);
    if(W/H>r){ h=H; w=H*r; }else{ w=W; h=W/r; }
  }
  w=Math.min(W,xEven(w)); h=Math.min(H,xEven(h));
  return {w:w,h:h,x:Math.max(0,Math.round((W-w)*st.cropX/100)),
    y:Math.max(0,Math.round((H-h)*st.cropY/100)),W:W,H:H};
}
function yResizeDims(st){
  var s=st.resizeSize;
  return {"16:9":{w:xEven(s*16/9),h:s},"9:16":{w:s,h:xEven(s*16/9)},
    "1:1":{w:s,h:s},"4:5":{w:s,h:xEven(s*5/4)},"4:3":{w:xEven(s*4/3),h:s}}[st.resizeRatio];
}
function yDimsFrom(v){ var p=String(v).split("x"); return {w:+p[0],h:+p[1]}; }
function yRangeBad(st){ var r=toolRange(st); return r.dur!=null && r.dur<=0.05; }
function yValidation(id,st){
  if(id==="trim" && yRangeBad(st)) return tt("rangeBad");
  if(id==="crop" && (!st.width || !st.height)) return tt("cropNeedDims");
  if(id==="text"){
    if(!st.ovText.trim()) return tt("textNeed");
    if(yRangeBad(st)) return tt("rangeBad");
  }
  if(id==="thumbnail" && (!st.preview || !st.duration)) return tt("thumbNeedPreview");
  if(id==="slideshow" && st.images.length<2) return tt("slideNeed2");
  return "";
}
function ySummary(id,st){
  var bits=[],r=toolRange(st);
  if(id==="trim") bits=["<b>"+esc(r.dur==null?"—":durText(Math.max(0,r.dur)))+"</b>",tt(st.trimMode==="fast"?"trimFast":"trimExact"),tt("xSummaryMp4")];
  else if(id==="crop"){ var c=yCropRect(st); bits=["<b>"+esc(st.cropRatio==="free"?tt("cropFree"):st.cropRatio)+"</b>",c.w+"×"+c.h,tt("xSummaryMp4")]; }
  else if(id==="resize"){ var d=yResizeDims(st); bits=["<b>"+esc(st.resizeRatio)+"</b>",d.w+"×"+d.h,tt(st.resizeMode==="fill"?"resizeFill":"resizeFit")]; }
  else if(id==="mute") bits=["<b>"+esc(tt("muteName"))+"</b>",tt(st.muteMode==="fast"?"muteFast":"muteEncode")];
  else if(id==="text") bits=["<b>"+esc(st.ovText.trim()||tt("textLabel"))+"</b>",tcDec(r.start)+" – "+(r.end==null?"—":tcDec(r.end))];
  else if(id==="thumbnail") bits=["<b>"+esc(st.thumbSize.replace("x","×"))+"</b>",st.thumbFmt.toUpperCase(),tcDec(Math.min(st.thumbTime||0,st.duration||0))];
  else if(id==="voice") bits=["<b>"+esc(tt({deep:"voiceDeep",chip:"voiceChip",robot:"voiceRobot",echo:"voiceEcho"}[st.voiceEffect]))+"</b>",num(st.voiceSpeed)+"×",st.media==="audio"?"MP3":tt("xSummaryMp4")];
  return bits.map(function(b,i){ return (i?"<span>·</span>":"")+"<span>"+b+"</span>"; }).join("");
}
function yMeta(x){
  if(!yIs(x.tool)) return "";
  var size=sizeText(x.blob.size);
  if(x.dims) return x.dims+" · "+x.ext.toUpperCase()+" · "+size;
  if(x.tool==="slideshow") return tt("slideImages",{n:num(x.images)})+" · "+durText(x.dur)+" · "+size;
  return (x.dur?durText(x.dur)+" · ":"")+x.ext.toUpperCase()+" · "+size;
}
function ySlider(key,label,value,min){
  return '<div class="y-slider"><div><label for="crop-'+key+'">'+esc(tt(label))+'</label><b id="crop-'+key+'-v">'+num(value)+'%</b></div>'+
    '<input type="range" id="crop-'+key+'" data-crop="'+key+'" min="'+(min||0)+'" max="100" step="1" value="'+value+'" /></div>';
}
XCONTROLS.trim=function(st){
  return toolRangeHtml("trim",st,"trimRange")+
    xFld("trimMode",yOpts("trimMode",[["exact","trimExact"],["fast","trimFast"]],st.trimMode));
};
XCONTROLS.crop=function(st){
  var stage=st.preview?'<div class="crop-stage"><video muted playsinline preload="metadata" src="'+st.url+'#t=0.1"></video><i id="crop-box"></i></div>':"";
  return xFld("xRatio",toolChips("cropRatio",["16:9","9:16","1:1","4:5"].map(function(r){return{v:r,label:r};})
      .concat([{v:"free",label:tt("cropFree")}]),st.cropRatio))+
    '<div class="fld">'+stage+'<div id="crop-free-fld">'+ySlider("cropW","cropWidth",st.cropW,10)+ySlider("cropH","cropHeight",st.cropH,10)+'</div>'+
    ySlider("cropX","cropX",st.cropX)+ySlider("cropY","cropY",st.cropY)+
    '<p class="hint">'+esc(tt("cropHelp"))+'</p></div>';
};
XCONTROLS.resize=function(st){
  return xFld("xRatio",toolChips("resizeRatio",["16:9","9:16","1:1","4:5","4:3"].map(function(r){return{v:r,label:r};}),st.resizeRatio))+
    xFld("xOutSize",toolChips("resizeSize",[480,720,1080].map(function(n){return{v:n,label:n+"p"};}),st.resizeSize))+
    xFld("resizeMode",yOpts("resizeMode",[["fit","resizeFit"],["fill","resizeFill"]],st.resizeMode),"resizeHelp");
};
XCONTROLS.mute=function(st){
  return xFld("muteMode",yOpts("muteMode",[["fast","muteFast"],["encode","muteEncode"]],st.muteMode),"muteHelp");
};
XCONTROLS.text=function(st){
  var colors=[["#ffffff","colorWhite"],["#ffd23f","colorYellow"],["#ff6f2e","colorOrange"],["#4fb3c4","colorTeal"],["#111722","colorBlack"]];
  return '<div class="fld"><label for="ov-text">'+esc(tt("textLabel"))+'</label>'+
      '<input type="text" id="ov-text" maxlength="140" autocomplete="off" value="'+esc(st.ovText)+'" placeholder="'+esc(tt("textPlaceholder"))+'" />'+
      '<div class="wm-stage" id="ov-stage"><img id="ov-preview" alt="" /></div></div>'+
    toolRangeHtml("text",st,"textTiming")+
    xFld("wmPos",toolChips("ovPos",[["tl","posTL"],["tc","posTC"],["tr","posTR"],["c","posC"],["bl","posBL"],["bc","posBC"],["br","posBR"]]
      .map(function(o){return{v:o[0],label:tt(o[1])};}),st.ovPos))+
    xFld("wmSize",toolChips("ovSize",[["s","sizeS"],["m","sizeM"],["l","sizeL"],["xl","sizeXL"]]
      .map(function(o){return{v:o[0],label:tt(o[1])};}),st.ovSize))+
    xFld("textColor",'<div class="y-swatches">'+colors.map(function(c){
      return '<button class="y-swatch" data-setting="ovColor" data-value="'+c[0]+'" aria-pressed="'+(st.ovColor===c[0])+
        '" aria-label="'+esc(tt(c[1]))+'" title="'+esc(tt(c[1]))+'" style="--sw:'+c[0]+'"></button>';
    }).join("")+'<input type="color" id="ov-color" value="'+st.ovColor+'" aria-label="'+esc(tt("textColor"))+'" /></div>')+
    xFld("wmStyle",toolChips("ovStyle",[{v:"pill",label:tt("wmPill")},{v:"plain",label:tt("wmPlain")}],st.ovStyle),"textHelp");
};
XCONTROLS.thumbnail=function(st){
  return '<div class="fld"><label for="thumbnail-time">'+esc(tt("thumbTime"))+'</label>'+
      '<div class="timein"><input type="text" id="thumbnail-time" autocomplete="off" value="'+tcDec(Math.min(st.thumbTime||0,st.duration||0))+'" />'+
      (st.preview?'<button class="btn btn-ghost btn-sm" id="thumbnail-now">'+esc(tt("now"))+'</button>':"")+'</div>'+
      '<p class="hint">'+esc(tt("timeHelp"))+'</p></div>'+
    '<div class="fld"><label for="thumb-title">'+esc(tt("thumbTitle"))+'</label>'+
      '<input type="text" id="thumb-title" maxlength="100" autocomplete="off" value="'+esc(st.thumbTitle)+'" placeholder="'+esc(tt("thumbPlaceholder"))+'" /></div>'+
    xFld("thumbSize",toolChips("thumbSize",[{v:"1280x720",label:"1280×720"},{v:"1080x1920",label:"1080×1920"}],st.thumbSize))+
    xFld("frameFmtL",toolChips("thumbFmt",[{v:"jpg",label:"JPG"},{v:"png",label:"PNG"}],st.thumbFmt,"fmt"))+
    xFld("wmPos",toolChips("thumbPos",[["top","posTop"],["c","posC"],["bottom","posBottom"]].map(function(o){return{v:o[0],label:tt(o[1])};}),st.thumbPos))+
    xFld("thumbShade",toolChips("thumbShade",[{v:"yes",label:tt("xYes")},{v:"no",label:tt("xNo")}],st.thumbShade),"thumbHelp");
};
XCONTROLS.voice=function(st){
  return xFld("voiceEffect",yOpts("voiceEffect",[["deep","voiceDeep"],["chip","voiceChip"],["robot","voiceRobot"],["echo","voiceEcho"]],st.voiceEffect))+
    xFld("voiceSpeed",toolChips("voiceSpeed",[0.75,1,1.25,1.5].map(function(n){return{v:n,label:num(n)+"×"};}),st.voiceSpeed),"voiceHelp")+
    '<div class="fld"><button class="btn btn-ghost" id="voice-preview-btn">'+esc(tt("voicePreview"))+'</button>'+
    '<div id="voice-preview-box" class="y-preview">'+(st.voicePreviewUrl?'<audio controls preload="metadata" src="'+st.voicePreviewUrl+'"></audio>':"")+'</div></div>';
};
function yWrap(g,text,max){
  var words=String(text).trim().split(/\s+/),lines=[],line="";
  words.forEach(function(w){
    var next=line?line+" "+w:w;
    if(line && g.measureText(next).width>max){ lines.push(line); line=w; }else line=next;
  });
  if(line) lines.push(line);
  return lines.slice(0,4);
}
function yTextCanvas(st){
  var W=st.width||1280,H=st.height||720;
  var fs=Math.max(16,Math.round(H*{s:.04,m:.06,l:.085,xl:.115}[st.ovSize]));
  var c=document.createElement("canvas"),g=c.getContext("2d");
  function font(){ g.font='700 '+fs+'px "Hind Siliguri","Hind","Noto Sans Bengali","Noto Sans Devanagari",sans-serif'; }
  font();
  var lines=yWrap(g,st.ovText,W*.82);
  while(lines.length>3 && fs>13){ fs=Math.round(fs*.88); font(); lines=yWrap(g,st.ovText,W*.82); }
  var tw=Math.max.apply(null,lines.map(function(l){return g.measureText(l).width;}).concat([1]));
  var pill=st.ovStyle==="pill",px=pill?fs*.7:fs*.35,py=pill?fs*.38:fs*.3,lh=fs*1.28;
  c.width=Math.ceil(Math.min(W*.94,tw+px*2))+2; c.height=Math.ceil(lines.length*lh+py*2);
  g=c.getContext("2d"); font(); g.textAlign="center"; g.textBaseline="middle";
  if(pill){
    var r=Math.min(28,c.height/3);
    g.beginPath(); g.moveTo(r,1); g.lineTo(c.width-r,1); g.quadraticCurveTo(c.width-1,1,c.width-1,r);
    g.lineTo(c.width-1,c.height-r); g.quadraticCurveTo(c.width-1,c.height-1,c.width-r,c.height-1);
    g.lineTo(r,c.height-1); g.quadraticCurveTo(1,c.height-1,1,c.height-r); g.lineTo(1,r);
    g.quadraticCurveTo(1,1,r,1); g.closePath();
    g.fillStyle="rgba(8,11,16,.66)"; g.fill();
    g.strokeStyle="rgba(255,255,255,.24)"; g.lineWidth=Math.max(1,fs*.03); g.stroke();
  }else{ g.shadowColor="rgba(0,0,0,.82)"; g.shadowBlur=fs*.22; g.shadowOffsetY=Math.max(1,fs*.05); }
  g.fillStyle=st.ovColor;
  lines.forEach(function(l,i){ g.fillText(l,c.width/2,py+lh*(i+.5)+fs*.03,c.width-px*1.2); });
  return c;
}
function ySync(id,st){
  if(id==="crop"){
    if($("crop-free-fld")) $("crop-free-fld").hidden=st.cropRatio!=="free";
    var box=$("crop-box");
    if(box){ var c=yCropRect(st);
      box.style.left=(c.x/c.W*100)+"%"; box.style.top=(c.y/c.H*100)+"%";
      box.style.width=(c.w/c.W*100)+"%"; box.style.height=(c.h/c.H*100)+"%"; }
    ["cropW","cropH","cropX","cropY"].forEach(function(k){
      if($("crop-"+k+"-v")) $("crop-"+k+"-v").textContent=num(st[k])+"%";
    });
  }
  if(id==="text"){
    var img=$("ov-preview"),stage=$("ov-stage");
    if(img){ if(!st.ovText.trim()){ stage.hidden=true; img.removeAttribute("src"); }
      else{ stage.hidden=false; img.src=yTextCanvas(st).toDataURL("image/png"); } }
    if($("ov-color")) $("ov-color").value=st.ovColor;
  }
}
function yBind(id,page,st){
  if(id==="crop") $$("[data-crop]",page).forEach(function(inp){
    inp.addEventListener("input",function(){ st[inp.dataset.crop]=+inp.value; updateToolUi(id); });
  });
  if(id==="text"){
    if($("ov-text")) $("ov-text").addEventListener("input",function(){ st.ovText=this.value; updateToolUi(id); });
    if($("ov-color")) $("ov-color").addEventListener("input",function(){
      st.ovColor=this.value;
      $$('[data-setting="ovColor"]',page).forEach(function(x){x.setAttribute("aria-pressed","false");});
      updateToolUi(id);
    });
  }
  if(id==="thumbnail"){
    if($("thumbnail-time")) $("thumbnail-time").addEventListener("change",function(){
      var v=parseTime(this.value); if(v!=null) st.thumbTime=Math.max(0,Math.min(v,Math.max(0,st.duration-.05)));
      this.value=tcDec(st.thumbTime); updateToolUi(id);
    });
    if($("thumbnail-now")) $("thumbnail-now").addEventListener("click",function(){
      var m=$("thumbnail-media"); if(m) st.thumbTime=Math.round(m.currentTime*10)/10;
      if($("thumbnail-time")) $("thumbnail-time").value=tcDec(st.thumbTime); updateToolUi(id);
    });
    if($("thumb-title")) $("thumb-title").addEventListener("input",function(){ st.thumbTitle=this.value; });
  }
  if(id==="voice" && $("voice-preview-btn"))
    $("voice-preview-btn").addEventListener("click",runVoicePreview);
}
function yVoiceFilter(st){
  var f={
    deep:"aresample=44100,asetrate=44100*0.75,aresample=44100,atempo=1.333333,bass=g=4",
    chip:"aresample=44100,asetrate=44100*1.5,aresample=44100,atempo=0.666667,treble=g=3",
    robot:"highpass=f=180,lowpass=f=4200,tremolo=f=28:d=0.72,aecho=0.8:0.7:18:0.35",
    echo:"aecho=0.8:0.88:450|900:0.32|0.2"
  }[st.voiceEffect];
  if(st.voiceSpeed!==1) f+=",atempo="+st.voiceSpeed;
  return f+",alimiter=limit=0.96";
}
function yJob(id,st,inName,outName){
  if(["trim","crop","resize","mute","text","voice"].indexOf(id)<0) return null;
  var job=xJobBase(id,st),base=xBase(st),r=toolRange(st);
  if(id==="trim"){
    job.name=base+"_trimmed.mp4"; job.start=r.start; job.end=r.end; job.dur=r.dur;
    var durArgs=r.dur!=null?["-t",r.dur.toFixed(3)]:[];
    var exact=["-y","-ss",r.start.toFixed(3),"-i",inName].concat(durArgs,
      ["-sn","-dn","-vf",toolScale(st,0)],xEnc(),[outName]);
    var fast=["-y","-ss",r.start.toFixed(3),"-i",inName].concat(durArgs,
      ["-sn","-dn","-c","copy","-avoid_negative_ts","make_zero","-movflags","+faststart",outName]);
    job.attempts=st.trimMode==="fast"?[fast,exact]:[exact];
  }else if(id==="crop"){
    var c=yCropRect(st); job.name=base+"_cropped.mp4"; job.dims=c.w+"×"+c.h;
    job.attempts=[["-y","-i",inName,"-sn","-dn","-vf",
      "crop="+c.w+":"+c.h+":"+c.x+":"+c.y+",setsar=1"].concat(xEnc(),[outName])];
  }else if(id==="resize"){
    var d=yResizeDims(st); job.name=base+"_"+st.resizeRatio.replace(":","x")+"_"+d.w+"x"+d.h+".mp4"; job.dims=d.w+"×"+d.h;
    var vf=st.resizeMode==="fill"
      ? "scale="+d.w+":"+d.h+":force_original_aspect_ratio=increase,crop="+d.w+":"+d.h+",setsar=1"
      : "scale="+d.w+":"+d.h+":force_original_aspect_ratio=decrease,pad="+d.w+":"+d.h+":(ow-iw)/2:(oh-ih)/2:black,setsar=1";
    job.attempts=[["-y","-i",inName,"-sn","-dn","-vf",vf].concat(xEnc(),[outName])];
  }else if(id==="mute"){
    job.name=base+"_muted.mp4";
    var copy=["-y","-i",inName,"-map","0:v:0","-sn","-dn","-c:v","copy","-an","-movflags","+faststart",outName];
    var enc=["-y","-i",inName,"-map","0:v:0","-sn","-dn","-vf",toolScale(st,0),"-an",
      "-c:v","libx264","-preset","veryfast","-crf","21","-pix_fmt","yuv420p","-movflags","+faststart",outName];
    job.attempts=st.muteMode==="fast"?[copy,enc]:[enc];
  }else if(id==="text"){
    job.name=base+"_text.mp4";
    var png=yTextCanvas(st).toDataURL("image/png").split(",")[1],bin=atob(png),bytes=new Uint8Array(bin.length);
    for(var i=0;i<bin.length;i++) bytes[i]=bin.charCodeAt(i);
    job.extraFiles=[{name:"tool_text.png",bytes:bytes}];
    var m=Math.round(Math.min(st.width||1280,st.height||720)*.045);
    var pos={tl:m+":"+m,tc:"(W-w)/2:"+m,tr:"W-w-"+m+":"+m,c:"(W-w)/2:(H-h)/2",
      bl:m+":H-h-"+m,bc:"(W-w)/2:H-h-"+m,br:"W-w-"+m+":H-h-"+m}[st.ovPos];
    var end=r.end==null?1e9:r.end;
    var chain="[0:v]scale=trunc(iw/2)*2:trunc(ih/2)*2[base];[base][1:v]overlay="+pos+
      ":enable='between(t,"+r.start.toFixed(3)+","+Number(end).toFixed(3)+")'[v]";
    job.attempts=[["-y","-i",inName,"-i","tool_text.png","-filter_complex",chain,
      "-map","[v]","-map","0:a?","-sn","-dn"].concat(xEnc(),[outName])];
  }else if(id==="voice"){
    job.audioOut=true; job.dur=st.duration?st.duration/st.voiceSpeed:null;
    var af=yVoiceFilter(st);
    if(st.media==="audio"){
      job.ext="mp3"; job.name=base+"_"+st.voiceEffect+"-voice.mp3";
      job.attempts=[["-y","-i",inName,"-map","0:a:0","-sn","-dn","-af",af]
        .concat(audioCodecArgs("mp3",192),[outName])];
    }else{
      job.name=base+"_"+st.voiceEffect+"-voice.mp4";
      var vf2=toolScale(st,0)+(st.voiceSpeed!==1?",setpts=PTS/"+st.voiceSpeed:"");
      job.attempts=[["-y","-i",inName,"-map","0:v:0","-map","0:a:0","-sn","-dn",
        "-vf",vf2,"-af",af].concat(xEnc(),[outName])];
    }
  }
  job.kind=toolKind(job.ext);
  return job;
}
function runVoicePreview(){
  var id="voice",st=toolState.voice;
  if(state.running || !st.file) return;
  var inName="voice_preview_in."+st.ext,outName="voice_preview.mp3";
  st.running=true; state.running=true; progressTool=id; st.error=null; renderToolError(id);
  ffLogs=[]; var my=++st.seq;
  function alive(){ return my===st.seq; }
  loadEngine().then(function(ff){
    if(!alive()) throw cancelledError();
    setProgress(tt("voicePreviewing"),st.file.name,null);
    return fileBytes(st.file).then(function(data){ return ff.writeFile(inName,data); })
      .then(function(){ return ff.exec(["-y","-t","10","-i",inName,"-map","0:a:0","-sn","-dn",
        "-af",yVoiceFilter(st),"-c:a","libmp3lame","-b:a","160k",outName]); })
      .then(function(code){
        if(code!==0) throw new Error(ffLogs.join("\n").match(/matches no streams|does not contain/i)?tt("noAudio"):tt("voiceFailed"));
        return ff.readFile(outName);
      }).then(function(data){
        return Promise.all([ff.deleteFile(inName).catch(function(){}),ff.deleteFile(outName).catch(function(){})])
          .then(function(){ return new Blob([data],{type:"audio/mpeg"}); });
      });
  }).then(function(blob){
    if(!alive()) return;
    if(st.voicePreviewUrl) URL.revokeObjectURL(st.voicePreviewUrl);
    st.voicePreviewUrl=URL.createObjectURL(blob);
    finishToolRun(id);
    if($("voice-preview-box")) $("voice-preview-box").innerHTML='<audio controls preload="metadata" src="'+st.voicePreviewUrl+'"></audio>';
  }).catch(function(err){
    if(!alive()) return; finishToolRun(id);
    if(err && err._cancelled) return;
    st.error={msg:(err&&err.message)||tt("voiceFailed"),log:ffLogs.slice(-25).join("\n")}; renderToolError(id);
  });
}
function runThumbnail(){
  var id="thumbnail",st=toolState.thumbnail;
  if(state.running || !st.file || toolValidation(id,st)) return;
  st.running=true; state.running=true; progressTool=id; st.error=null; renderToolError(id); updateToolUi(id);
  var my=++st.seq; function alive(){ return my===st.seq; }
  setProgress(tt("thumbnailWorking"),st.file.name,null);
  var v=document.createElement("video"); v.muted=true; v.playsInline=true; v.preload="auto";
  new Promise(function(resolve,reject){
    var done=false;
    function fail(){ if(!done){done=true;reject(new Error(tt("thumbnailFailed")));} }
    v.addEventListener("loadeddata",function(){
      v.addEventListener("seeked",function(){ if(!done){done=true;resolve();} });
      try{ v.currentTime=Math.max(0,Math.min(st.thumbTime||0,Math.max(0,st.duration-.05))); }catch(e){ fail(); }
    });
    v.addEventListener("error",fail); setTimeout(fail,15000); v.src=st.url;
  }).then(function(){
    if(!alive()) throw cancelledError();
    var d=yDimsFrom(st.thumbSize),c=document.createElement("canvas"),g;
    c.width=d.w; c.height=d.h; g=c.getContext("2d");
    var W=v.videoWidth||st.width,H=v.videoHeight||st.height,scale=Math.max(d.w/W,d.h/H);
    g.fillStyle="#000"; g.fillRect(0,0,d.w,d.h);
    g.drawImage(v,(d.w-W*scale)/2,(d.h-H*scale)/2,W*scale,H*scale);
    var title=st.thumbTitle.trim();
    if(title){
      if(st.thumbShade==="yes"){
        var grad=st.thumbPos==="top"?g.createLinearGradient(0,0,0,d.h*.48)
          : st.thumbPos==="c"?g.createLinearGradient(0,d.h*.22,0,d.h*.78)
          : g.createLinearGradient(0,d.h*.52,0,d.h);
        if(st.thumbPos==="top"){ grad.addColorStop(0,"rgba(0,0,0,.78)"); grad.addColorStop(1,"rgba(0,0,0,0)"); }
        else if(st.thumbPos==="c"){ grad.addColorStop(0,"rgba(0,0,0,0)"); grad.addColorStop(.5,"rgba(0,0,0,.68)"); grad.addColorStop(1,"rgba(0,0,0,0)"); }
        else{ grad.addColorStop(0,"rgba(0,0,0,0)"); grad.addColorStop(1,"rgba(0,0,0,.84)"); }
        g.fillStyle=grad; g.fillRect(0,0,d.w,d.h);
      }
      var fs=Math.round(Math.min(d.w,d.h)*.105);
      function font(){ g.font='700 '+fs+'px "Hind Siliguri","Hind","Noto Sans Bengali","Noto Sans Devanagari",sans-serif'; }
      font(); var lines=yWrap(g,title,d.w*.88);
      while(lines.length>3 && fs>24){ fs=Math.round(fs*.88); font(); lines=yWrap(g,title,d.w*.88); }
      var lh=fs*1.22,total=lines.length*lh;
      var y=st.thumbPos==="top"?d.h*.07+lh/2:st.thumbPos==="c"?(d.h-total)/2+lh/2:d.h*.93-total+lh/2;
      g.textAlign="center"; g.textBaseline="middle"; g.lineJoin="round";
      g.strokeStyle="rgba(0,0,0,.88)"; g.lineWidth=Math.max(4,fs*.11); g.fillStyle="#fff";
      g.shadowColor="rgba(0,0,0,.55)"; g.shadowBlur=fs*.16; g.shadowOffsetY=3;
      lines.forEach(function(l,i){ g.strokeText(l,d.w/2,y+i*lh,d.w*.92); g.fillText(l,d.w/2,y+i*lh,d.w*.92); });
    }
    return new Promise(function(resolve,reject){
      c.toBlob(function(b){ b?resolve({blob:b,d:d}):reject(new Error(tt("thumbnailFailed"))); },
        st.thumbFmt==="png"?"image/png":"image/jpeg",.92);
    });
  }).then(function(out){
    if(!alive()) return;
    v.removeAttribute("src"); v.load();
    if(st.result && st.result.url) URL.revokeObjectURL(st.result.url);
    st.result={tool:id,kind:"image",ext:st.thumbFmt,blob:out.blob,url:URL.createObjectURL(out.blob),
      name:xBase(st)+"_thumbnail_"+out.d.w+"x"+out.d.h+"."+st.thumbFmt,dims:out.d.w+"×"+out.d.h,
      dur:null,srcSize:st.file.size,srcExt:st.ext};
    finishToolRun(id); renderToolResult(id);
    var box=$(id+"-result"); if(box) box.scrollIntoView({behavior:"smooth",block:"center"});
  }).catch(function(err){
    if(!alive()) return; finishToolRun(id);
    if(err && err._cancelled) return;
    st.error={msg:(err&&err.message)||tt("thumbnailFailed"),log:""}; renderToolError(id);
  });
}

/* slideshow: one bounded segment per photo, then a concat */
function renderSlideshowPage(){
  var st=toolState.slideshow,page=$("page-slideshow"); if(!page) return;
  var head=xToolHead("slideshow",
    '<input type="file" id="slideshow-file" multiple class="sr" aria-label="'+esc(tt("slideshowName"))+'" accept="image/jpeg,image/png,image/webp,image/gif,image/bmp,.jpg,.jpeg,.png,.webp,.gif,.bmp" />'+
    '<input type="file" id="slideshow-music" class="sr" aria-label="'+esc(tt("slideMusic"))+'" accept="audio/*,video/*,.mp3,.wav,.m4a,.ogg,.flac,.aac,.opus,.mkv,.avi" />');
  var drop='<div class="drop'+(st.images.length?" slim":"")+'" id="slideshow-drop">'+
    '<div class="ic">'+TOOL_ICONS.slideshow+'</div><h2>'+esc(tt("slideDrop"))+'</h2><p>'+esc(tt("dropSub"))+'</p>'+
    '<button class="btn btn-primary" data-pick="1">'+esc(tt(st.images.length?"slideAddMore":"slideChoose"))+'</button>'+
    '<div class="fmts">'+esc(toolDef("slideshow").formats)+'</div></div>';
  var body;
  if(!st.images.length){
    body=drop+(st.invalid?'<div class="err on"><h3>'+esc(tt("slideshowError"))+'</h3><p>'+esc(tt(st.invalid))+'</p></div>':"");
  }else{
    var rows=st.images.map(function(c,i){
      return '<li class="clip-row"><span class="no">'+num(i+1)+'</span><span class="th"><img src="'+c.url+'" alt="" /></span>'+
        '<span class="nm"><b>'+esc(c.file.name)+'</b><small>'+(c.width?c.width+"×"+c.height+" · ":"")+sizeText(c.file.size)+'</small></span>'+
        '<span class="mv"><button data-move="-1" data-i="'+i+'" '+(i===0?"disabled ":"")+'aria-label="'+esc(tt("moveUp"))+'">↑</button>'+
        '<button data-move="1" data-i="'+i+'" '+(i===st.images.length-1?"disabled ":"")+'aria-label="'+esc(tt("moveDown"))+'">↓</button>'+
        '<button class="rm" data-remove="'+i+'" aria-label="'+esc(tt("removeClip"))+'">×</button></span></li>';
    }).join("");
    var music=st.music
      ? '<div class="snd-picked"><span class="ic" aria-hidden="true">'+TOOL_ICONS.soundtrack+'</span><span class="nm"><b>'+esc(st.music.file.name)+'</b><small>'+sizeText(st.music.file.size)+'</small></span>'+
        '<button class="btn btn-ghost btn-sm" data-music="1">'+esc(tt("sndChange"))+'</button><button class="btn btn-ghost btn-sm" id="slide-music-remove">'+esc(tt("slideRemoveMusic"))+'</button></div>'
      : '<button class="btn btn-ghost" data-music="1">'+esc(tt("sndChoose"))+'</button><p class="hint">'+esc(tt("slideNoMusic"))+'</p>';
    body='<div class="card merge-card"><div class="merge-top"><h2 id="slideshow-count"></h2>'+
      '<button class="btn btn-ghost btn-sm" data-pick="1">'+esc(tt("slideAddMore"))+'</button></div>'+
      '<p class="hint">'+esc(tt("slideOrder"))+'</p><ol class="clip-list">'+rows+'</ol></div>'+
      '<div class="card controls merge-controls">'+
      xFld("slideEach",toolChips("slideEach",[2,3,4,5,8].map(function(n){return{v:n,label:durText(n)};}),st.slideEach))+
      xFld("slideSize",toolChips("slideSize",[{v:"1280x720",label:"1280×720"},{v:"720x1280",label:"720×1280"},{v:"1080x1080",label:"1080×1080"},{v:"1920x1080",label:"1920×1080"}],st.slideSize))+
      xFld("resizeMode",yOpts("slideMode",[["fit","resizeFit"],["fill","resizeFill"]],st.slideMode))+
      xFld("slideTransition",toolChips("slideTransition",[{v:"fade",label:tt("slideFade")},{v:"none",label:tt("fadeNone")}],st.slideTransition))+
      xFld("slideMusic",music,"slideHelp")+
      '<div class="tool-summary" id="slideshow-summary"></div><p class="hint bad" id="slideshow-valid" style="margin-top:9px"></p>'+
      '<div class="tool-go"><button class="btn btn-primary" id="slideshow-run">'+TOOL_ICONS.slideshow+'<span id="slideshow-run-label"></span></button>'+
      '<p class="note">'+esc(tt("encodeNote"))+'</p></div></div>'+
      '<div class="card progress" id="slideshow-progress" aria-live="polite"><h2><span class="spin"></span><span id="slideshow-p-title"></span></h2>'+
      '<div class="bar" id="slideshow-p-bar"><i id="slideshow-p-fill"></i></div><div class="st"><span id="slideshow-p-status"></span><span><b id="slideshow-p-pct"></b></span></div>'+
      '<button class="btn btn-ghost btn-sm" id="slideshow-cancel" style="margin-top:15px">'+esc(tt("cancel"))+'</button></div>'+
      '<div id="slideshow-error"></div><div id="slideshow-result"></div>';
  }
  page.innerHTML=head+body+seoToolInfo("slideshow");
  bindSlideshowPage();
  if(st.images.length){ updateSlideshowUi(); renderToolError("slideshow"); renderToolResult("slideshow");
    if(st.running && st.progress) toolSetProgress("slideshow",st.progress.title,st.progress.status,st.progress.frac); }
}
function updateSlideshowUi(){
  var st=toolState.slideshow; if(!st.images.length || !$("slideshow-summary")) return;
  $("slideshow-count").textContent=tt("slideImages",{n:num(st.images.length)});
  $("slideshow-summary").innerHTML='<span><b>'+esc(tt("slideImages",{n:num(st.images.length)}))+'</b></span><span>·</span><span>'+
    esc(tt("loopTotal",{dur:durText(st.images.length*st.slideEach)}))+'</span><span>·</span><span>'+st.slideSize.replace("x","×")+'</span>';
  var bad=yValidation("slideshow",st); $("slideshow-valid").textContent=bad;
  $("slideshow-run-label").textContent=tt("slideshowRun"); $("slideshow-run").disabled=!!bad||state.running;
}
function bindSlideshowPage(){
  var st=toolState.slideshow,page=$("page-slideshow"),input=$("slideshow-file");
  $$("[data-pick]",page).forEach(function(b){ b.addEventListener("click",function(){ if(!state.running) input.click(); }); });
  input.addEventListener("change",function(){ var f=Array.prototype.slice.call(input.files||[]); input.value=""; if(f.length) addSlides(f); });
  var drop=$("slideshow-drop");
  if(drop){
    ["dragenter","dragover"].forEach(function(e){drop.addEventListener(e,function(ev){ev.preventDefault();drop.classList.add("over");});});
    ["dragleave","drop"].forEach(function(e){drop.addEventListener(e,function(ev){ev.preventDefault();drop.classList.remove("over");});});
    drop.addEventListener("drop",function(ev){ var f=Array.prototype.slice.call((ev.dataTransfer&&ev.dataTransfer.files)||[]); if(f.length&&!state.running) addSlides(f); });
  }
  $$("[data-move]",page).forEach(function(b){ b.addEventListener("click",function(){
    if(state.running) return; var i=+b.dataset.i,j=i+(+b.dataset.move);
    if(j<0||j>=st.images.length) return; var t=st.images[i]; st.images[i]=st.images[j]; st.images[j]=t; renderSlideshowPage();
  });});
  $$("[data-remove]",page).forEach(function(b){ b.addEventListener("click",function(){
    if(state.running) return; var c=st.images.splice(+b.dataset.remove,1)[0]; if(c) URL.revokeObjectURL(c.url); renderSlideshowPage();
  });});
  $$("[data-setting]",page).forEach(function(b){ b.addEventListener("click",function(){
    var k=b.dataset.setting; st[k]=k==="slideEach"?+b.dataset.value:b.dataset.value;
    $$('[data-setting="'+k+'"]',page).forEach(function(x){x.setAttribute("aria-pressed",x.dataset.value===b.dataset.value?"true":"false");});
    updateSlideshowUi();
  });});
  var mus=$("slideshow-music");
  $$("[data-music]",page).forEach(function(b){ b.addEventListener("click",function(){ if(!state.running) mus.click(); }); });
  mus.addEventListener("change",function(){
    var f=mus.files&&mus.files[0]; mus.value=""; if(!f) return;
    var m=/\.([a-z0-9]+)$/i.exec(f.name),ext=m?m[1].toLowerCase():"mp3";
    if(VIDEO_EXTS.indexOf(ext)<0&&AUDIO_EXTS.indexOf(ext)<0) ext="mp3";
    st.music={file:f,ext:ext}; renderSlideshowPage();
  });
  if($("slide-music-remove")) $("slide-music-remove").addEventListener("click",function(){ st.music=null; renderSlideshowPage(); });
  if($("slideshow-run")) $("slideshow-run").addEventListener("click",runSlideshow);
  if($("slideshow-cancel")) $("slideshow-cancel").addEventListener("click",function(){ st.seq++; finishToolRun("slideshow"); });
}
function addSlides(files){
  var st=toolState.slideshow,ok=[],bad=false;
  files.forEach(function(f){
    var m=/\.([a-z0-9]+)$/i.exec(f.name),ext=m?m[1].toLowerCase():"";
    if(["jpg","jpeg","png","webp","gif","bmp"].indexOf(ext)<0 && !/^image\/(jpeg|png|webp|gif|bmp)/.test(f.type||"")) bad=true;
    else ok.push({file:f,ext:ext||"jpg",url:URL.createObjectURL(f),width:0,height:0});
  });
  var room=Math.max(0,30-st.images.length);
  if(ok.length>room){ ok.slice(room).forEach(function(x){URL.revokeObjectURL(x.url);}); ok=ok.slice(0,room); st.invalid="slideTooMany"; }
  else st.invalid=bad?"slideInvalid":"";
  st.images=st.images.concat(ok);
  if(st.invalid && st.images.length) st.error={msg:tt(st.invalid),log:""};
  ok.forEach(function(x){ var im=new Image(); im.onload=function(){ x.width=im.naturalWidth; x.height=im.naturalHeight;
    if(toolState.slideshow.images.indexOf(x)>=0 && !state.running) renderSlideshowPage(); }; im.src=x.url; });
  renderSlideshowPage();
}
function runSlideshow(){
  var st=toolState.slideshow;
  if(state.running || yValidation("slideshow",st)) return;
  var images=st.images.slice(),d=yDimsFrom(st.slideSize),each=st.slideEach,total=images.length*each,music=st.music;
  st.running=true; state.running=true; progressTool="slideshow"; st.error=null; renderToolError("slideshow"); updateSlideshowUi();
  ffLogs=[]; var my=++st.seq,made=[]; function alive(){return my===st.seq;}
  loadEngine().then(function(ff){
    if(!alive()) throw cancelledError();
    function step(i){
      if(!alive()) throw cancelledError();
      if(i>=images.length) return join();
      var c=images[i],inName="slide_in."+c.ext,out="slide_"+i+".mp4";
      var label=tt("slideWorkingImage",{i:num(i+1),n:num(images.length)});
      setProgress(tt("slideshowWorking"),label+"  ·  "+c.file.name,i/(images.length+.5));
      state._onProgress=function(p){ if(isFinite(p)&&alive()) setProgress(tt("slideshowWorking"),label+"  ·  "+c.file.name,(i+Math.min(1,Math.max(0,p)))/(images.length+.5)); };
      var vf=st.slideMode==="fill"
        ? "scale="+d.w+":"+d.h+":force_original_aspect_ratio=increase,crop="+d.w+":"+d.h
        : "scale="+d.w+":"+d.h+":force_original_aspect_ratio=decrease,pad="+d.w+":"+d.h+":(ow-iw)/2:(oh-ih)/2:black";
      vf+=",setsar=1,fps=30,format=yuv420p";
      if(st.slideTransition==="fade"){
        var fd=Math.min(.45,each/4);
        vf+=",fade=t=in:st=0:d="+fd+",fade=t=out:st="+(each-fd).toFixed(3)+":d="+fd;
      }
      return fileBytes(c.file).then(function(data){return ff.writeFile(inName,data);})
        .then(function(){ return ff.exec(["-y","-loop","1","-framerate","30","-t",String(each),"-i",inName,
          "-vf",vf,"-an","-c:v","libx264","-preset","veryfast","-crf","21","-pix_fmt","yuv420p",out]); })
        .then(function(code){ if(!alive()) throw cancelledError(); if(code!==0) throw new Error(tt("slideshowFailed"));
          made.push(out); state._onProgress=null; return ff.deleteFile(inName).catch(function(){}); })
        .then(function(){return step(i+1);});
    }
    function join(){
      if(!alive()) throw cancelledError();
      setProgress(tt("slideshowWorking"),tt("slideJoining"),images.length/(images.length+.5)); state._onProgress=null;
      var list=made.map(function(n){return "file '"+n+"'";}).join("\n")+"\n";
      return ff.writeFile("slide_list.txt",new TextEncoder().encode(list))
        .then(function(){ return ff.exec(["-y","-f","concat","-safe","0","-i","slide_list.txt","-c","copy","slide_silent.mp4"]); })
        .then(function(code){
          if(code!==0) throw new Error(tt("slideshowFailed"));
          if(!music) return ff.exec(["-y","-i","slide_silent.mp4","-c","copy","-movflags","+faststart","slide_out.mp4"]);
          var mus="slide_music."+music.ext;
          return fileBytes(music.file).then(function(data){return ff.writeFile(mus,data);})
            .then(function(){ return ff.exec(["-y","-i","slide_silent.mp4","-stream_loop","-1","-i",mus,
              "-map","0:v:0","-map","1:a:0","-c:v","copy","-c:a","aac","-b:a","192k","-t",String(total),
              "-movflags","+faststart","slide_out.mp4"]); });
        }).then(function(code){ if(code!==0) throw new Error(tt("slideshowFailed")); return ff.readFile("slide_out.mp4"); })
        .then(function(data){ if(!data||!data.length) throw new Error(tt("slideshowFailed")); return new Blob([data],{type:"video/mp4"}); });
    }
    function clean(){ return Promise.all(made.concat(["slide_list.txt","slide_silent.mp4","slide_out.mp4",
      music?"slide_music."+music.ext:"slide_music.mp3"]).map(function(n){return ff.deleteFile(n).catch(function(){});})); }
    return step(0).then(function(blob){return clean().then(function(){return blob;});},
      function(e){return clean().then(function(){throw e;});});
  }).then(function(blob){
    if(!alive()) return;
    if(st.result&&st.result.url) URL.revokeObjectURL(st.result.url);
    st.result={tool:"slideshow",kind:"video",ext:"mp4",blob:blob,url:URL.createObjectURL(blob),
      name:"clipforge_slideshow.mp4",images:images.length,dims:d.w+"×"+d.h,dur:total,
      srcSize:images.reduce(function(a,c){return a+c.file.size;},0),srcExt:"mp4"};
    finishToolRun("slideshow"); renderToolResult("slideshow");
    var box=$("slideshow-result"); if(box) box.scrollIntoView({behavior:"smooth",block:"center"});
  }).catch(function(err){
    if(!alive()) return; finishToolRun("slideshow");
    if(err&&err._cancelled) return;
    st.error={msg:(err&&err.message)||tt("slideshowFailed"),log:ffLogs.slice(-25).join("\n")}; renderToolError("slideshow");
  });
}

/* screen + webcam: MediaRecorder, entirely local */
function recMime(want){
  if(typeof MediaRecorder==="undefined") return "";
  var mp4=["video/mp4;codecs=avc1.42E01E,mp4a.40.2","video/mp4"];
  var webm=["video/webm;codecs=vp9,opus","video/webm;codecs=vp8,opus","video/webm"];
  var list=want==="webm"?webm.concat(mp4):mp4.concat(webm);
  for(var i=0;i<list.length;i++) if(MediaRecorder.isTypeSupported(list[i])) return list[i];
  return "";
}
function renderRecorderPage(id){
  var st=toolState[id],page=$("page-"+id); if(!page) return;
  var active=st.recState==="recording"||st.recState==="paused";
  var controls=
    xFld("recMic",toolChips("recMic",[{v:"yes",label:tt("xYes")},{v:"no",label:tt("xNo")}],st.recMic))+
    (id==="webcam"?xFld("recQuality",toolChips("recQuality",[480,720,1080].map(function(n){return{v:n,label:n+"p"};}),st.recQuality)):"")+
    xFld("recFormat",toolChips("recFormat",[{v:"mp4",label:"MP4"},{v:"webm",label:"WEBM"}],st.recFormat,"fmt"),
      id==="screen"?"recScreenHelp":"recWebcamHelp");
  page.innerHTML=xToolHead(id,"")+
    '<div class="split-grid"><div class="card src rec-card"><div class="rec-stage">'+
      '<video id="'+id+'-live" autoplay muted playsinline></video>'+
      '<div class="rec-empty" id="'+id+'-empty"><span class="ic">'+TOOL_ICONS[id]+'</span><b>'+esc(tt(id+"Name"))+'</b></div>'+
      '<span class="rec-badge" id="'+id+'-badge" '+(active?"":"hidden")+'><i></i><span id="'+id+'-time">00:00</span></span></div>'+
      '<div class="in"><div class="rec-status"><span id="'+id+'-status">'+esc(tt(active?(st.recState==="paused"?"recPaused":"recRecording"):"recReady"))+'</span></div></div></div>'+
    '<div class="card controls">'+controls+
      '<div class="tool-go rec-actions">'+
      (active
        ? '<button class="btn btn-primary" id="'+id+'-stop">'+esc(tt("recStop"))+'</button>'+
          '<button class="btn btn-ghost" id="'+id+'-pause">'+esc(tt(st.recState==="paused"?"recResume":"recPause"))+'</button>'
        : '<button class="btn btn-primary" id="'+id+'-run">'+TOOL_ICONS[id]+esc(tt(st.result?"recAgain":id+"Run"))+'</button>')+
      '</div></div></div><div id="'+id+'-error"></div><div id="'+id+'-result"></div>'+seoToolInfo(id);
  var live=$(id+"-live");
  if(st.stream && live){ live.srcObject=st.stream; $(id+"-empty").hidden=true; }
  $$("[data-setting]",page).forEach(function(b){ b.addEventListener("click",function(){
    if(active) return; var k=b.dataset.setting; st[k]=k==="recQuality"?+b.dataset.value:b.dataset.value;
    $$('[data-setting="'+k+'"]',page).forEach(function(x){x.setAttribute("aria-pressed",x.dataset.value===b.dataset.value?"true":"false");});
  });});
  if($(id+"-run")) $(id+"-run").addEventListener("click",function(){ startRecording(id); });
  if($(id+"-stop")) $(id+"-stop").addEventListener("click",function(){ stopRecording(id); });
  if($(id+"-pause")) $(id+"-pause").addEventListener("click",function(){ pauseRecording(id); });
  renderToolError(id); renderToolResult(id); recTick(id);
}
function recTick(id){
  var st=toolState[id],el=$(id+"-time"); if(!el) return;
  var s=st.recElapsed+(st.recState==="recording"?(Date.now()-st.recStarted)/1000:0);
  el.textContent=tc(s);
}
function recCleanup(st){
  if(st.recTimer){ clearInterval(st.recTimer); st.recTimer=null; }
  [st.stream,st.extraStream].forEach(function(s){ if(s) s.getTracks().forEach(function(t){t.stop();}); });
  st.stream=null; st.extraStream=null;
  if(st.audioCtx){ try{st.audioCtx.close();}catch(e){} st.audioCtx=null; }
}
function recError(id,e){
  var st=toolState[id],name=e&&e.name||"";
  st.error={msg:/NotAllowed|Permission|Security/i.test(name)?tt("recDenied")
    :/NotFound|Overconstrained/i.test(name)?tt("recNoDevice")
    :/NotSupported/i.test(name)?tt("recUnsupported"):tt(id+"Failed"),log:""};
  st.recState="ready"; recCleanup(st); renderRecorderPage(id);
}
function startRecording(id){
  var st=toolState[id];
  if(state.running || st.recState==="recording" || st.recState==="paused") return;
  st.error=null;
  if(!navigator.mediaDevices || typeof MediaRecorder==="undefined" ||
     (id==="screen"?!navigator.mediaDevices.getDisplayMedia:!navigator.mediaDevices.getUserMedia)){
    st.error={msg:tt("recUnsupported"),log:""}; renderRecorderPage(id); return;
  }
  var main;
  if(id==="screen"){
    main=navigator.mediaDevices.getDisplayMedia({video:{frameRate:{ideal:30}},audio:true})
      .then(function(display){
        if(st.recMic!=="yes") return display;
        return navigator.mediaDevices.getUserMedia({audio:true}).then(function(mic){
          st.extraStream=mic;
          var displayAudio=display.getAudioTracks();
          if(!displayAudio.length){ mic.getAudioTracks().forEach(function(t){display.addTrack(t);}); return display; }
          /* mix tab/system sound and microphone into one track */
          var Ctx=window.AudioContext||window.webkitAudioContext;
          if(!Ctx) return display;
          st.audioCtx=new Ctx();
          var dest=st.audioCtx.createMediaStreamDestination();
          st.audioCtx.createMediaStreamSource(new MediaStream(displayAudio)).connect(dest);
          st.audioCtx.createMediaStreamSource(mic).connect(dest);
          displayAudio.forEach(function(t){display.removeTrack(t);});
          dest.stream.getAudioTracks().forEach(function(t){display.addTrack(t);});
          return display;
        },function(e){ display.getTracks().forEach(function(t){t.stop();}); throw e; });
      });
  }else{
    main=navigator.mediaDevices.getUserMedia({
      video:{width:{ideal:st.recQuality===1080?1920:st.recQuality===720?1280:854},
        height:{ideal:st.recQuality},frameRate:{ideal:30}},
      audio:st.recMic==="yes"});
  }
  main.then(function(stream){
    var mime=recMime(st.recFormat);
    if(!mime){ stream.getTracks().forEach(function(t){t.stop();}); throw {name:"NotSupportedError"}; }
    st.stream=stream; st.chunks=[]; st.recElapsed=0; st.recStarted=Date.now(); st.recState="recording";
    st.recorder=new MediaRecorder(stream,{mimeType:mime,videoBitsPerSecond:id==="screen"?8000000:5000000});
    st.recorder.addEventListener("dataavailable",function(e){ if(e.data&&e.data.size) st.chunks.push(e.data); });
    st.recorder.addEventListener("stop",function(){ finishRecording(id,mime); });
    stream.getVideoTracks().forEach(function(t){ t.addEventListener("ended",function(){ stopRecording(id); }); });
    st.recorder.start(1000);
    st.recTimer=setInterval(function(){ recTick(id); },250);
    renderRecorderPage(id);
  }).catch(function(e){ recError(id,e); });
}
function pauseRecording(id){
  var st=toolState[id]; if(!st.recorder) return;
  if(st.recState==="recording"){
    st.recElapsed+=(Date.now()-st.recStarted)/1000; st.recorder.pause(); st.recState="paused";
  }else if(st.recState==="paused"){
    st.recStarted=Date.now(); st.recorder.resume(); st.recState="recording";
  }
  renderRecorderPage(id);
}
function stopRecording(id){
  var st=toolState[id];
  if(!st.recorder || (st.recState!=="recording"&&st.recState!=="paused")) return;
  if(st.recState==="recording") st.recElapsed+=(Date.now()-st.recStarted)/1000;
  st.recState="stopping";
  try{ st.recorder.stop(); }catch(e){ recError(id,e); }
}
function finishRecording(id,mime){
  var st=toolState[id],ext=/mp4/.test(mime)?"mp4":"webm";
  var blob=new Blob(st.chunks,{type:mime.split(";")[0]});
  var track=st.stream&&st.stream.getVideoTracks()[0],settings=track&&track.getSettings?track.getSettings():{};
  recCleanup(st); st.recorder=null; st.recState="ready"; st.chunks=[];
  if(!blob.size){ st.error={msg:tt(id+"Failed"),log:""}; renderRecorderPage(id); return; }
  if(st.result&&st.result.url) URL.revokeObjectURL(st.result.url);
  var stamp=new Date().toISOString().slice(0,19).replace(/[T:]/g,"-");
  st.result={tool:id,kind:"video",ext:ext,blob:blob,url:URL.createObjectURL(blob),
    name:"clipforge_"+id+"_"+stamp+"."+ext,dur:Math.max(.1,st.recElapsed),
    dims:settings.width?settings.width+"×"+settings.height:null,srcSize:blob.size,srcExt:ext};
  renderRecorderPage(id);
  var box=$(id+"-result"); if(box) box.scrollIntoView({behavior:"smooth",block:"center"});
}
function renderYPage(id){
  if(id==="slideshow") return renderSlideshowPage();
  if(id==="screen"||id==="webcam") return renderRecorderPage(id);
}
function updateYUi(id){
  if(id==="slideshow") return updateSlideshowUi();
}

/* ===== categories, mega menu, per-tool SEO content, footer ===== */
var TOOL_CATS=[
  {id:"cut", tools:["split","trim","merge","audio","gif"]},
  {id:"size", tools:["compress","convert","crop","resize"]},
  {id:"social", tools:["vertical","text","watermark","frames"]},
  {id:"sound", tools:["soundtrack","volume","mute","voice"]},
  {id:"effects", tools:["rotate","loop","reverse","fade"]},
  {id:"create", tools:["thumbnail","slideshow","screen","webcam"]}
];
/* the tool whose icon heads each footer section card */
var CAT_ICON={cut:"split",size:"compress",social:"vertical",sound:"audio",effects:"fade",create:"slideshow"};
var SEO_UI={
bn:{brand:"ClipForge",home:"হোম",cats:{cut:"কাটা ও জোড়া",size:"মাপ ও ফরম্যাট",social:"Reels ও সোশ্যাল",sound:"শব্দ",effects:"ইফেক্ট",create:"তৈরি ও রেকর্ড"},
 catDesc:{cut:"ক্লিপ ভাগ করা, এক করা আর ছোট অংশ বের করা",size:"ফাইল ছোট, ক্রপ, রিসাইজ আর ফরম্যাট",social:"Reels, Shorts আর সোশ্যাল পোস্টের জন্য",sound:"গান, ভলিউম, মিউট আর ভয়েস",effects:"ঘোরানো, লুপ, রিভার্স আর ফেড",create:"থাম্বনেইল, স্লাইডশো আর রেকর্ডিং"},footCount:"{n}টি টুল",
 toolsN:"২৫টি ফ্রি টুল",megaSub:"সব টুল ব্রাউজারেই চলে — আপলোড ছাড়া, অ্যাকাউন্ট ছাড়া",
 about:"{name} সম্পর্কে",feats:"যা যা পাবেন",faq:"সাধারণ প্রশ্ন",related:"আরও কাজের টুল",
 priv:"ফাইল সার্ভারে আপলোড হয় না — সব কাজ আপনার ডিভাইসের ব্রাউজারেই",
 freeQ:"{name} কি সত্যিই ফ্রি?",freeA:"হ্যাঁ, সম্পূর্ণ ফ্রি। অ্যাকাউন্ট, সাইন-আপ বা ওয়াটারমার্ক নেই, আর কতবার ব্যবহার করবেন তারও সীমা নেই।",
 upQ:"আমার ফাইল কি সার্ভারে আপলোড হয়?",upA:"না। FFmpeg ইঞ্জিনটা WebAssembly হিসেবে আপনার ব্রাউজারেই চলে, তাই ভিডিও বা অডিও ডিভাইস ছেড়ে কোথাও যায় না। ব্যক্তিগত ফাইলেও নিশ্চিন্তে কাজ করা যায়।",
 fmtQ:"কোন কোন ফরম্যাট চলবে?",fmtA:"{fmts} — এই ফরম্যাটগুলো সরাসরি চলবে। ফোনে তোলা MP4 বা MOV-ই সাধারণত সবচেয়ে দ্রুত কাজ করে।",
 splitStep2:"ডিউরেশন বা অংশের সংখ্যা, শব্দসহ নাকি শব্দ ছাড়া, দ্রুত কপি নাকি নির্ভুল কাট — সব ঠিক করে নিন।",
 badges:["২৫টি ফ্রি টুল","আপলোড ছাড়া","অ্যাকাউন্ট লাগে না"]},
en:{brand:"ClipForge",home:"Home",cats:{cut:"Cut & Join",size:"Size & Format",social:"Reels & Social",sound:"Sound",effects:"Effects",create:"Create & Record"},
 catDesc:{cut:"Split clips apart, join them, pull out short pieces",size:"Smaller files, crop, resize and formats",social:"For Reels, Shorts and social posts",sound:"Music, volume, mute and voices",effects:"Rotate, loop, reverse and fade",create:"Thumbnails, slideshows and recording"},footCount:"{n} tools",
 toolsN:"25 free tools",megaSub:"Every tool runs in your browser — no upload, no account",
 about:"About the {name}",feats:"What you get",faq:"Frequently asked questions",related:"More useful tools",
 priv:"Nothing is uploaded — all processing happens in your browser",
 freeQ:"Is the {name} really free?",freeA:"Yes, completely free. No account, no sign-up, no watermark, and no limit on how many files you process.",
 upQ:"Is my file uploaded to a server?",upA:"No. The FFmpeg engine runs inside your browser as WebAssembly, so your video or audio never leaves your device. Private files stay private.",
 fmtQ:"Which formats are supported?",fmtA:"{fmts} work directly. MP4 or MOV files straight from a phone are usually the fastest.",
 splitStep2:"Pick the part length or number of parts, sound or no sound, fast copy or exact cut.",
 badges:["25 free tools","No upload","No account"]},
hi:{brand:"ClipForge",home:"होम",cats:{cut:"काटना और जोड़ना",size:"साइज़ और फ़ॉर्मैट",social:"Reels और सोशल",sound:"आवाज़",effects:"इफ़ेक्ट",create:"बनाएँ और रिकॉर्ड करें"},
 catDesc:{cut:"क्लिप बाँटना, जोड़ना और छोटे हिस्से निकालना",size:"फ़ाइल छोटी, क्रॉप, रीसाइज़ व फ़ॉर्मैट",social:"Reels, Shorts और सोशल पोस्ट के लिए",sound:"गाना, वॉल्यूम, म्यूट व आवाज़",effects:"घुमाना, लूप, रिवर्स और फ़ेड",create:"थंबनेल, स्लाइडशो और रिकॉर्डिंग"},footCount:"{n} टूल",
 toolsN:"25 फ़्री टूल",megaSub:"हर टूल ब्राउज़र में चलता है — अपलोड नहीं, अकाउंट नहीं",
 about:"{name} के बारे में",feats:"क्या-क्या मिलेगा",faq:"आम सवाल",related:"और काम के टूल",
 priv:"फ़ाइल सर्वर पर अपलोड नहीं होती — सब काम आपके ब्राउज़र में",
 freeQ:"क्या {name} सच में फ़्री है?",freeA:"हाँ, पूरी तरह फ़्री। अकाउंट, साइन-अप या वॉटरमार्क नहीं, और कितनी बार इस्तेमाल करें इसकी भी कोई सीमा नहीं।",
 upQ:"क्या मेरी फ़ाइल सर्वर पर अपलोड होती है?",upA:"नहीं। FFmpeg इंजन WebAssembly के रूप में आपके ब्राउज़र में चलता है, इसलिए वीडियो या ऑडियो डिवाइस से बाहर नहीं जाता।",
 fmtQ:"कौन-से फ़ॉर्मैट चलेंगे?",fmtA:"{fmts} सीधे चलेंगे। फ़ोन से लिया MP4 या MOV आम तौर पर सबसे तेज़ रहता है।",
 splitStep2:"हिस्से की लंबाई या संख्या, आवाज़ के साथ या बिना, तेज़ कॉपी या सटीक कट — सब तय कर लें।",
 badges:["25 फ़्री टूल","अपलोड नहीं","अकाउंट नहीं"]}
};
/* per tool: [search title phrase, about, features | separated, faq q, faq a] */
var SEO={
bn:{
split:["অনলাইন ভিডিও স্প্লিটার — ভিডিও ১০/৩০ সেকেন্ডে ভাগ করুন ফ্রি","হোয়াটসঅ্যাপ স্ট্যাটাসের ৩০ সেকেন্ডের সীমা, Reels বা Shorts-এর ছোট ক্লিপ, কিংবা লম্বা ক্লাসের ভিডিও ছাত্রদের জন্য ভাগ করা — হাতে হিসাব করে কাটতে গেলে সময়ও লাগে, ভুলও হয়। এখানে একবার ডিউরেশন বললেই পুরো ভিডিও সমান অংশে ভাগ হয়ে যায়, শেষের বাকিটুকুও আলাদা অংশ হিসেবে মেলে, আর প্রতিটি ফাইলের নামে ক্রম নম্বর থাকে।","৫, ১০, ১৫, ৩০ সেকেন্ড বা নিজের ডিউরেশন, সমান ভাগ কিংবা নিজের কাট পয়েন্ট|শব্দসহ, শব্দ ছাড়া বা দুটো সংস্করণ একসঙ্গে; ট্রিম, ওভারল্যাপ, 9:16 ক্রপ, গতি ও MP3|দ্রুত কপি মোডে কোয়ালিটি হুবহু, সব অংশ এক ZIP-এ","বড় ভিডিও স্প্লিট করতে কত সময় লাগবে?","দ্রুত কপি মোডে আবার এনকোড হয় না, তাই ১ GB-র ভিডিওও সাধারণত কয়েক সেকেন্ড থেকে এক মিনিটে ভাগ হয়ে যায়। নির্ভুল কাট, ক্রপ বা গতি বদলালে এনকোড লাগে বলে সময় বেশি লাগে।"],
merge:["অনলাইন ভিডিও জোড়া দেওয়া — একাধিক ক্লিপ এক ভিডিও করুন","আলাদা আলাদা শুট করা ক্লিপ, স্প্লিট করা অংশ আবার এক করা, বা ইনট্রোর সঙ্গে মূল ভিডিও জুড়ে দেওয়া — যত খুশি ক্লিপ দিন, ওপর-নিচ করে ক্রম সাজান, একটাই MP4 পেয়ে যান। ক্লিপগুলোর মাপ বা ফরম্যাট আলাদা হলেও সব এক মাপে এনে জোড়া হয়, শব্দসহ।","যত খুশি ক্লিপ, নিজের পছন্দের ক্রমে সাজানো|আলাদা মাপ ও ফরম্যাটের ক্লিপও একসঙ্গে জোড়া লাগে|1080p, 720p বা 480p আউটপুট বেছে নেওয়া","কোনো ক্লিপে শব্দ না থাকলে কী হবে?","সেই অংশটুকু নীরব থাকবে, বাকি ক্লিপের শব্দ ঠিকমতোই আসবে — জোড়া দেওয়া আটকাবে না।"],
audio:["অনলাইন অডিও কাটার — গান ও ভিডিও থেকে MP3 কাটুন","রিংটোনের জন্য গানের সেরা অংশটুকু, ভিডিও থেকে শুধু ভয়েস, বা লম্বা রেকর্ডিং থেকে দরকারি মিনিটখানেক — শুরু আর শেষের সময় দিলেই সেই অংশটা MP3 হয়ে নেমে আসবে। ভিডিও ফাইল দিলেও চলবে, শব্দটুকুই বের করে নেওয়া হবে।","গান, ভয়েস ও ভিডিওর শব্দ থেকে MP3|128, 192 বা 320 kbps কোয়ালিটি|চালিয়ে শুনে ঠিক জায়গা থেকে কাটা","ভিডিও থেকে কি শুধু গানটা বের করা যাবে?","হ্যাঁ। ভিডিও ফাইলটা দিলেই তার শব্দ থেকে MP3 তৈরি হবে — পুরোটা বা পছন্দের অংশটুকু।"],
gif:["ভিডিও থেকে GIF মেকার অনলাইন — ফ্রি অ্যানিমেটেড GIF","মজার মুহূর্ত, রিঅ্যাকশন বা ছোট্ট ডেমো — ভিডিওর পছন্দের কয়েক সেকেন্ড বেছে নিলেই অ্যানিমেটেড GIF তৈরি, যা হোয়াটসঅ্যাপ, মেসেঞ্জার বা ওয়েবসাইটে সরাসরি বসানো যায়। প্রস্থ আর ফ্রেম রেট বদলে ফাইলের মাপ নিজের হাতে রাখুন।","সর্বোচ্চ ২০ সেকেন্ডের অংশ থেকে GIF|320px, 480px, 640px বা আসল প্রস্থ|10, 15 বা 24 FPS — মসৃণতা বনাম মাপ","GIF ফাইলটা এত বড় হচ্ছে কেন?","GIF ফরম্যাটটাই ভারী। অংশটা ছোট করুন, প্রস্থ 480px আর 15 FPS রাখুন — বেশিরভাগ কাজে এটাই সবচেয়ে ভালো ভারসাম্য।"],
compress:["অনলাইন ভিডিও কমপ্রেসর — কোয়ালিটি রেখে ফাইল ছোট করুন","হোয়াটসঅ্যাপে পাঠাতে গিয়ে ফাইল বড়, ইমেলে আটকে যাচ্ছে, বা আপলোডে অনেক সময় — ভিডিওটা আবার এনকোড করে মাপ কমিয়ে নিন। মাত্রা আর রেজোলিউশন বেছে নিলে তৈরি হওয়ার পর আগের আর পরের মাপ পাশাপাশি দেখতে পাবেন, কতটা বাঁচল সেটাসহ।","চার মাত্রার কমপ্রেশন — হালকা থেকে খুব ছোট|1080p থেকে 360p পর্যন্ত রেজোলিউশন|আগের ও পরের মাপের তুলনা","কমপ্রেস করলে কোয়ালিটি কতটা কমবে?","ভারসাম্যপূর্ণ মাত্রায় ফোনের পর্দায় পার্থক্য প্রায় বোঝাই যায় না, অথচ ফাইল প্রায়ই অর্ধেকেরও কম হয়ে যায়। খুব ছোট মাত্রায় ছবি নরম হয়ে যাবে।"],
convert:["অনলাইন ভিডিও কনভার্টার — WebM, MKV, MOV থেকে MP4, MP3","WebM ফাইল ফোনে চলছে না, MKV এডিটরে খুলছে না, বা ভিডিও থেকে শুধু MP3 দরকার — এক ফরম্যাট থেকে আরেক ফরম্যাটে বদলে নিন এখানেই। ভিডিওর জন্য MP4, WebM, MKV, MOV, AVI আর অডিওর জন্য MP3, WAV, M4A, OGG, FLAC।","MP4, WebM, MKV, MOV, AVI ভিডিও ফরম্যাট|ভিডিও থেকে MP3, WAV, M4A, OGG, FLAC|সম্ভব হলে কোয়ালিটি না বদলে দ্রুত কপি","WebM থেকে MP4 করতে সময় লাগে কেন?","WebM-এর ভিডিও কোডেক MP4-এ চলে না, তাই পুরোটা আবার এনকোড করতে হয়। MKV থেকে MP4 সাধারণত কয়েক সেকেন্ডেই হয়ে যায়।"],
vertical:["9:16 ব্লার ব্যাকগ্রাউন্ড — ল্যান্ডস্কেপ ভিডিও Reels-এর মাপে","ল্যান্ডস্কেপ ভিডিও ক্রপ করলে দুই পাশ কেটে যায়, মানুষও বাদ পড়ে। তার বদলে পুরো ছবিটা মাঝখানে রেখে পেছনে একই ভিডিওর ব্লার করা সংস্করণ বসিয়ে দিন — Reels, Shorts আর TikTok-এ যেভাবে সবচেয়ে বেশি দেখা যায়। 1:1 আর 4:5 মাপও আছে।","9:16, 1:1 ও 4:5 — তিনটি সোশ্যাল মাপ|ক্রপ ছাড়াই পুরো ছবি, পেছনে ব্লার|ব্লারের মাত্রা ও আউটপুট মাপ নিজের হাতে","ক্রপের চেয়ে ব্লার ব্যাকগ্রাউন্ড ভালো কেন?","কিছুই কাটা পড়ে না — পুরো দৃশ্যটা দেখা যায়, আর ফাঁকা জায়গাটা কালো বারের বদলে ভিডিওর নিজের রঙেই ভরে থাকে।"],
watermark:["ভিডিওতে লেখা ও ওয়াটারমার্ক যোগ করুন অনলাইন","চ্যানেলের নাম, নিজের নাম বা যেকোনো লেখা ভিডিওর ওপর বসিয়ে দিন, যাতে ক্লিপটা যেখানেই যাক উৎসটা জানা থাকে। বাংলা, English, हिन्दी — তিন ভাষার লেখাই ঠিকমতো বসে, যুক্তাক্ষরসহ। জায়গা, মাপ আর স্টাইল বেছে নিয়ে প্রিভিউ দেখেই তৈরি করুন।","বাংলা যুক্তাক্ষরসহ সব ভাষার লেখা|চার কোণা বা মাঝখানে, তিন মাপে|তৈরির আগে লাইভ প্রিভিউ","লেখাটা কি পুরো ভিডিও জুড়ে থাকবে?","হ্যাঁ, প্রথম ফ্রেম থেকে শেষ পর্যন্ত একই জায়গায় থাকবে।"],
frames:["ভিডিও থেকে ফ্রেম বের করা — প্রতি সেকেন্ডে ছবি, ZIP-এ","থাম্বনেইল বাছা, ভিডিওর সেরা মুহূর্ত খোঁজা, বা স্টোরিবোর্ড বানানো — কত সেকেন্ড পরপর ছবি নেবেন ঠিক করুন, সব ছবি ক্রম নম্বরসহ এক ZIP-এ পেয়ে যান। নামানোর আগে ছবিগুলো এখানেই দেখে নেওয়া যায়।","নিজের ব্যবধানে ফ্রেম — প্রতি সেকেন্ডেও|JPG বা PNG, মাপ বেছে নেওয়া|সব ছবি এক ZIP-এ, আগে প্রিভিউ","থাম্বনেইলের জন্য কোন সেটিং ভালো?","প্রতি ১–২ সেকেন্ডে JPG, আসল মাপে। তারপর সেরা ফ্রেমটা বেছে নিলেই হলো।"],
soundtrack:["ভিডিওর গান বদলান অনলাইন — নিজের অডিও বসান","ভিডিওর আসল শব্দ সরিয়ে নিজের গান বা ভয়েসওভার বসান, কিংবা আসল শব্দের নিচে হালকা ব্যাকগ্রাউন্ড মিউজিক মিশিয়ে দিন। গান ছোট হলে লুপ হয়ে ভিডিওর শেষ পর্যন্ত চলবে, লম্বা হলে ভিডিওর মাপেই কাটা হবে।","শব্দ পুরো বদল বা ব্যাকগ্রাউন্ডে মেশানো|MP3, WAV, M4A সহ সব অডিও|গান নিজে থেকেই ভিডিওর দৈর্ঘ্যে মানিয়ে যায়","ছবির কোয়ালিটি কি কমবে?","না — ছবিটা হুবহু কপি হয়, শুধু শব্দটা বদলায়। তাই কাজটাও দ্রুত হয়।"],
volume:["ভিডিওর ভলিউম বাড়ান অনলাইন — ৩০০% পর্যন্ত","রেকর্ডিংয়ের শব্দ খুব আস্তে, ক্লাসের ভিডিও শোনা যাচ্ছে না, বা গানটা বড্ড জোরে — ভলিউম ৫০% থেকে ৩০০% পর্যন্ত বদলে নিন। ভিডিও আর অডিও, দুটোতেই চলে, আর ছবিটা হুবহু কপি হয় বলে কোয়ালিটি কমে না।","৫০% থেকে ৩০০% পর্যন্ত ভলিউম|ভিডিও ও অডিও ফাইল দুটোতেই|ছবি হুবহু কপি — দ্রুত, কোয়ালিটি অটুট","৩০০% করলে শব্দ ফেটে যাবে না তো?","আসল শব্দ খুব আস্তে হলে যাবে না। মাঝারি শব্দে ২০০%-এর বেশি গেলে বিকৃতি আসতে পারে — একবার শুনে নিন।"],
rotate:["ভিডিও ঘোরান ও উল্টান অনলাইন — ৯০°, ১৮০°, ফ্লিপ","ফোন পাশ করে শুট করা ভিডিও পাশ ফিরে আছে, বা সেলফি ভিডিও আয়নার মতো উল্টো — ৯০ ডিগ্রি ডানে-বামে, ১৮০ ডিগ্রি, কিংবা আয়নার মতো ফ্লিপ করে সোজা করে নিন। তৈরি ফাইলটা সব প্লেয়ারেই ঠিকভাবে চলবে।","৯০° ডানে, ৯০° বামে ও ১৮০°|আয়নার মতো অনুভূমিক ও উল্লম্ব ফ্লিপ|সব প্লেয়ারে ঠিকমতো চলা MP4","শুধু মেটাডেটা বদলায়, নাকি আসলেই ঘোরে?","আসলেই ঘোরে — তাই টিভি, এডিটর, সোশ্যাল মিডিয়া, সব জায়গাতেই সোজা দেখাবে।"],
loop:["ভিডিও লুপ করুন অনলাইন — ছোট ক্লিপ লম্বা করুন","১০ সেকেন্ডের ক্লিপকে ৩ মিনিটের ব্যাকগ্রাউন্ড ভিডিও, গানের লুপ, বা স্ট্যাটাসের জন্য বারবার চালানো — কতবার চলবে বা মোট কত লম্বা হবে, যেকোনো একটা বলে দিন। ছবি হুবহু কপি হয় বলে লম্বা লুপও দ্রুত তৈরি হয়।","কতবার বা মোট কত মিনিট — দুভাবেই|শব্দসহ লুপ, কোয়ালিটি হুবহু|দ্রুত কপি, এনকোডের অপেক্ষা নেই","লুপের জোড়ায় কি ঝাঁকুনি লাগবে?","ক্লিপের শুরু আর শেষ মিললে লাগবে না। না মিললে জোড়াটা বোঝা যাবে — সেক্ষেত্রে ফেড ইন/আউট টুলটা আগে চালিয়ে নিতে পারেন।"],
reverse:["ভিডিও উল্টো চালান অনলাইন — রিভার্স ভিডিও মেকার","লাফ, পানি পড়া, ধোঁয়া — উল্টো চালালেই মজার ইফেক্ট। শব্দসহ উল্টো, বা শব্দ ছাড়া — দুটোই হয়। মেমরির কারণে সর্বোচ্চ ৬০ সেকেন্ডের ক্লিপে চলে; লম্বা ভিডিও হলে আগে স্প্লিটার দিয়ে অংশটা কেটে নিন।","শব্দসহ উল্টো বা শব্দ ছাড়া|৬০ সেকেন্ড পর্যন্ত ক্লিপ|720p-তে দ্রুত, চাইলে আসল মাপে","৬০ সেকেন্ডের বেশি কেন হয় না?","উল্টো করতে পুরো ক্লিপটা মেমরিতে ধরতে হয়। এর বেশি হলে ব্রাউজারের মেমরি ফুরিয়ে যেতে পারে।"],
fade:["ভিডিও ফেড ইন ও ফেড আউট অনলাইন","হঠাৎ শুরু আর হঠাৎ শেষের বদলে ধীরে ধীরে আসা-যাওয়া — ভিডিওটা অনেক বেশি পেশাদার লাগে। শুরুতে, শেষে বা দুদিকেই ১ থেকে ৩ সেকেন্ডের ফেড দিন, চাইলে শব্দেও একই ফেড বসবে।","শুরু, শেষ বা দুদিকেই ফেড|১, ২ বা ৩ সেকেন্ড|ছবির সঙ্গে শব্দেও ফেড","কত সেকেন্ডের ফেড ভালো লাগে?","বেশিরভাগ ভিডিওতে ১ সেকেন্ডই যথেষ্ট। গানের ভিডিওর শেষে ২–৩ সেকেন্ড দিলে আরও নরম হয়।"]
},
en:{
split:["Online Video Splitter — Split Video into 10/30 Second Parts Free","WhatsApp status limits, short Reels and Shorts clips, or a long class recording split for students — cutting by hand is slow and error-prone. Set one duration and the whole video is divided into equal parts, the remainder included, every file numbered in order.","5, 10, 15, 30 seconds, custom length, equal parts or your own cut points|With sound, muted, or both; trim, overlap, 9:16 crop, speed and MP3|Fast copy keeps original quality, all parts in one ZIP","How long does a big video take to split?","Fast copy does not re-encode, so even a 1 GB video usually splits in seconds to a minute. Exact cuts, cropping or speed changes need encoding and take longer."],
merge:["Merge Videos Online — Join Clips into One Video Free","Separately shot clips, split parts put back together, or an intro joined to the main video — add as many clips as you like, arrange the order, and get a single MP4. Different sizes and formats are matched automatically, sound included.","Unlimited clips in your own order|Mixed sizes and formats join cleanly|1080p, 720p or 480p output","What if one clip has no sound?","That section stays silent and the rest keeps its audio — the merge still works."],
audio:["Online Audio Cutter — Cut MP3 from Songs and Videos","The best part of a song for a ringtone, just the voice from a video, or one useful minute from a long recording — set the start and end and download that piece as MP3. Video files work too; only the sound is kept.","MP3 from songs, voice and video sound|128, 192 or 320 kbps quality|Play the file and cut at the exact moment","Can I extract just the song from a video?","Yes. Give the video file and its sound becomes an MP3 — the whole thing or the part you pick."],
gif:["Video to GIF Maker Online — Free Animated GIFs","A funny moment, a reaction, a tiny demo — pick a few seconds of video and get an animated GIF ready for WhatsApp, Messenger or a website. Width and frame rate controls keep the file size in your hands.","GIFs from clips up to 20 seconds|320px, 480px, 640px or original width|10, 15 or 24 FPS — smoothness vs size","Why is my GIF file so big?","The GIF format is heavy. Keep the clip short, 480px wide and 15 FPS — the best balance for most uses."],
compress:["Online Video Compressor — Smaller Files, Quality Kept","Too big for WhatsApp, stuck in email, or slow to upload — re-encode the video smaller. Choose the strength and resolution, then see the before and after sizes side by side, including how much you saved.","Four compression levels, light to tiny|1080p down to 360p resolution|Before and after size comparison","How much quality will I lose?","At the balanced level the difference is barely visible on a phone, while the file often drops below half. The tiny level will look softer."],
convert:["Online Video Converter — WebM, MKV, MOV to MP4 and MP3","A WebM that will not play on a phone, an MKV your editor rejects, or just the MP3 from a video — convert between formats right here. MP4, WebM, MKV, MOV and AVI for video; MP3, WAV, M4A, OGG and FLAC for audio.","MP4, WebM, MKV, MOV, AVI video formats|Video to MP3, WAV, M4A, OGG, FLAC|Fast lossless copy whenever possible","Why does WebM to MP4 take a while?","WebM video codecs do not fit inside MP4, so the whole file is re-encoded. MKV to MP4 usually finishes in seconds."],
vertical:["9:16 Blur Background — Landscape Video for Reels & Shorts","Cropping a landscape video cuts off the sides and the people in them. Instead keep the full picture in the middle with a blurred copy of itself behind — the way Reels, Shorts and TikTok videos are usually made. 1:1 and 4:5 are there too.","9:16, 1:1 and 4:5 social sizes|Full picture, no crop, blurred backdrop|Blur strength and output size controls","Why blur instead of crop?","Nothing is cut off — the whole scene stays visible and the empty space is filled with the video's own colours instead of black bars."],
watermark:["Add Text & Watermark to Video Online","Put your channel name, your own name or any text over the video so the source travels with the clip. Bengali, English and Hindi text all render correctly, conjuncts included. Pick the position, size and style, check the preview, then create.","All languages, including Bengali conjuncts|Four corners or centre, three sizes|Live preview before creating","Does the text stay for the whole video?","Yes, in the same place from the first frame to the last."],
frames:["Extract Frames from Video — One Image per Second, in a ZIP","Choosing a thumbnail, finding the best moment, or building a storyboard — set how often to grab a frame and get every image numbered in one ZIP. You can preview the images here before downloading.","Your own interval, even every second|JPG or PNG, size of your choice|All images in one ZIP, preview first","Best settings for thumbnails?","JPG every 1–2 seconds at original size, then pick the best frame."],
soundtrack:["Replace Video Audio Online — Add Your Own Music","Remove the original sound and add your own song or voiceover, or mix quiet background music under it. A short song loops to the end of the video; a long one is trimmed to fit.","Full replace or background mix|MP3, WAV, M4A and more|Music automatically fits the video length","Will picture quality drop?","No — the picture is copied exactly, only the sound changes, so it is fast too."],
volume:["Increase Video Volume Online — Up to 300%","A recording that is far too quiet, a class video you can barely hear, or a song that is too loud — set the volume anywhere from 50% to 300%. Works on video and audio, and the picture is copied exactly.","50% to 300% volume|Video and audio files|Picture copied exactly, fast","Will 300% distort the sound?","Not if the original is very quiet. On medium audio, above 200% can distort — give it a listen."],
rotate:["Rotate & Flip Video Online — 90°, 180°, Mirror","A phone video shot sideways, or a selfie video mirrored — rotate 90 degrees either way, 180 degrees, or flip it like a mirror. The result plays correctly in every player.","90° right, 90° left and 180°|Horizontal and vertical mirror flips|An MP4 that plays right everywhere","Is it really rotated, or just metadata?","Really rotated — so TVs, editors and social media all show it the right way up."],
loop:["Loop Video Online — Make a Short Clip Longer","A 10-second clip as a 3-minute background video, a music loop, or a repeating status — say how many times it should play or how long the result should be. The picture is copied exactly, so even long loops are quick.","By count or by total minutes|Sound included, quality exact|Fast copy, no encoding wait","Will the loop point jump?","Not if the clip's start and end match. If they do not, run the Fade tool first to soften the join."],
reverse:["Reverse Video Online — Play a Clip Backwards","Jumps, falling water, smoke — backwards is instantly fun. Reverse with sound or without. Memory limits clips to 60 seconds; for longer videos, cut the part you need with the splitter first.","Reversed sound or silent|Clips up to 60 seconds|Fast 720p or original size","Why only 60 seconds?","Reversing holds the whole clip in memory. Beyond that the browser can run out."],
fade:["Video Fade In & Fade Out Online","Instead of an abrupt start and end, ease in and out — the video instantly feels more professional. Add 1 to 3 seconds of fade at the start, the end or both, with the sound fading too if you like.","Start, end or both|1, 2 or 3 seconds|Sound fades with the picture","How long a fade looks best?","One second suits most videos. Two to three seconds at the end of a music video feels softer."]
},
hi:{
split:["ऑनलाइन वीडियो स्प्लिटर — वीडियो 10/30 सेकंड में बाँटें फ़्री","व्हाट्सएप स्टेटस की सीमा, Reels या Shorts के छोटे क्लिप, या लंबी क्लास रिकॉर्डिंग छात्रों के लिए बाँटना — हाथ से काटना धीमा और ग़लती भरा है। एक बार अवधि दें, पूरा वीडियो बराबर हिस्सों में बँट जाएगा, बचा हिस्सा समेत, हर फ़ाइल पर क्रम नंबर के साथ।","5, 10, 15, 30 सेकंड, अपनी अवधि, बराबर हिस्से या अपने कट पॉइंट|आवाज़ के साथ, बिना, या दोनों; ट्रिम, ओवरलैप, 9:16 क्रॉप, गति और MP3|तेज़ कॉपी में असली क्वालिटी, सारे हिस्से एक ZIP में","बड़ा वीडियो बाँटने में कितना समय लगेगा?","तेज़ कॉपी में फिर एनकोड नहीं होता, इसलिए 1 GB का वीडियो भी आम तौर पर कुछ सेकंड से एक मिनट में बँट जाता है। सटीक कट या क्रॉप में एनकोड लगता है, समय ज़्यादा लगेगा।"],
merge:["वीडियो जोड़ें ऑनलाइन — कई क्लिप एक वीडियो में","अलग-अलग शूट किए क्लिप, बँटे हिस्से फिर एक करना, या इंट्रो को मुख्य वीडियो से जोड़ना — जितने चाहें क्लिप दें, क्रम सजाएँ, एक MP4 पाएँ। अलग साइज़ और फ़ॉर्मैट भी अपने आप एक माप में आकर जुड़ते हैं, आवाज़ समेत।","जितने चाहें क्लिप, अपने क्रम में|अलग साइज़ व फ़ॉर्मैट भी जुड़ते हैं|1080p, 720p या 480p आउटपुट","किसी क्लिप में आवाज़ न हो तो?","वह हिस्सा चुप रहेगा, बाक़ी की आवाज़ ठीक आएगी — जोड़ना नहीं रुकेगा।"],
audio:["ऑनलाइन ऑडियो कटर — गाने और वीडियो से MP3 काटें","रिंगटोन के लिए गाने का सबसे अच्छा हिस्सा, वीडियो से सिर्फ़ आवाज़, या लंबी रिकॉर्डिंग का काम का मिनट — शुरू और अंत दें, वह हिस्सा MP3 बनकर उतरेगा। वीडियो फ़ाइल भी चलेगी, सिर्फ़ आवाज़ रहेगी।","गाने, आवाज़ और वीडियो से MP3|128, 192 या 320 kbps क्वालिटी|चलाकर सुनें, ठीक जगह से काटें","वीडियो से सिर्फ़ गाना निकल सकता है?","हाँ। वीडियो फ़ाइल दें, उसकी आवाज़ MP3 बन जाएगी — पूरी या चुना हिस्सा।"],
gif:["वीडियो से GIF मेकर ऑनलाइन — फ़्री एनिमेटेड GIF","मज़ेदार पल, रिएक्शन या छोटा डेमो — वीडियो के कुछ सेकंड चुनें, एनिमेटेड GIF तैयार, व्हाट्सएप, मैसेंजर या वेबसाइट के लिए। चौड़ाई और फ़्रेम रेट से फ़ाइल का साइज़ अपने हाथ में रखें।","20 सेकंड तक के हिस्से से GIF|320px, 480px, 640px या असली चौड़ाई|10, 15 या 24 FPS","GIF फ़ाइल इतनी बड़ी क्यों है?","GIF फ़ॉर्मैट ही भारी है। हिस्सा छोटा रखें, 480px और 15 FPS — ज़्यादातर कामों के लिए सबसे अच्छा संतुलन।"],
compress:["ऑनलाइन वीडियो कंप्रेसर — क्वालिटी रखकर फ़ाइल छोटी करें","व्हाट्सएप के लिए फ़ाइल बड़ी, ईमेल में अटक रही है, या अपलोड धीमा — वीडियो फिर एनकोड करके साइज़ घटा लें। मात्रा और रिज़ॉल्यूशन चुनें, फिर पहले और बाद का साइज़ साथ-साथ देखें।","चार मात्रा — हल्की से बहुत छोटी|1080p से 360p रिज़ॉल्यूशन|पहले और बाद के साइज़ की तुलना","क्वालिटी कितनी घटेगी?","संतुलित मात्रा में फ़ोन पर फ़र्क़ लगभग दिखता नहीं, फ़ाइल अक्सर आधी से भी कम हो जाती है।"],
convert:["ऑनलाइन वीडियो कन्वर्टर — WebM, MKV, MOV से MP4, MP3","WebM फ़ोन पर नहीं चल रहा, MKV एडिटर में नहीं खुल रहा, या वीडियो से सिर्फ़ MP3 चाहिए — यहीं फ़ॉर्मैट बदल लें। वीडियो के लिए MP4, WebM, MKV, MOV, AVI; ऑडियो के लिए MP3, WAV, M4A, OGG, FLAC।","MP4, WebM, MKV, MOV, AVI|वीडियो से MP3, WAV, M4A, OGG, FLAC|जहाँ हो सके बिना क्वालिटी खोए तेज़ कॉपी","WebM से MP4 में समय क्यों लगता है?","WebM का कोडेक MP4 में नहीं चलता, इसलिए पूरा फिर एनकोड होता है। MKV से MP4 आम तौर पर कुछ सेकंड में हो जाता है।"],
vertical:["9:16 ब्लर बैकग्राउंड — लैंडस्केप वीडियो Reels के माप में","क्रॉप करने से दोनों किनारे और लोग कट जाते हैं। इसके बजाय पूरी तस्वीर बीच में रखें और पीछे उसी वीडियो का ब्लर किया रूप — Reels, Shorts और TikTok में सबसे ज़्यादा यही चलता है। 1:1 और 4:5 भी हैं।","9:16, 1:1 और 4:5 माप|बिना क्रॉप पूरी तस्वीर, पीछे ब्लर|ब्लर की मात्रा और आउटपुट साइज़ अपने हाथ में","क्रॉप से ब्लर बेहतर क्यों?","कुछ कटता नहीं — पूरा दृश्य दिखता है और ख़ाली जगह काली पट्टी की जगह वीडियो के अपने रंग से भरती है।"],
watermark:["वीडियो पर टेक्स्ट और वॉटरमार्क लगाएँ ऑनलाइन","चैनल का नाम, अपना नाम या कोई भी टेक्स्ट वीडियो पर लगाएँ, ताकि क्लिप जहाँ जाए स्रोत साथ रहे। बांग्ला, English, हिन्दी — तीनों ठीक बैठते हैं। जगह, साइज़ और स्टाइल चुनकर प्रीव्यू देखें, फिर बनाएँ।","सभी भाषाओं का टेक्स्ट|चार कोने या बीच में, तीन साइज़|बनाने से पहले लाइव प्रीव्यू","टेक्स्ट पूरे वीडियो में रहेगा?","हाँ, पहले फ़्रेम से आख़िर तक एक ही जगह।"],
frames:["वीडियो से फ़्रेम निकालें — हर सेकंड तस्वीर, ZIP में","थंबनेल चुनना, सबसे अच्छा पल ढूँढना या स्टोरीबोर्ड — कितने सेकंड पर तस्वीर लें तय करें, सारी तस्वीरें क्रम नंबर के साथ एक ZIP में पाएँ। डाउनलोड से पहले यहीं देख भी सकते हैं।","अपने अंतराल पर फ़्रेम|JPG या PNG, साइज़ चुनें|सारी तस्वीरें एक ZIP में, पहले प्रीव्यू","थंबनेल के लिए कौन-सी सेटिंग?","हर 1–2 सेकंड JPG, असली साइज़ में। फिर सबसे अच्छा फ़्रेम चुन लें।"],
soundtrack:["वीडियो का गाना बदलें ऑनलाइन — अपना ऑडियो लगाएँ","असली आवाज़ हटाकर अपना गाना या वॉइसओवर लगाएँ, या नीचे हल्का बैकग्राउंड म्यूज़िक मिलाएँ। छोटा गाना लूप होकर अंत तक चलेगा, लंबा वीडियो के माप में कटेगा।","पूरा बदल या बैकग्राउंड में मिलाना|MP3, WAV, M4A समेत सब ऑडियो|गाना अपने आप वीडियो की लंबाई में ढलता है","तस्वीर की क्वालिटी घटेगी?","नहीं — तस्वीर हूबहू कॉपी होती है, सिर्फ़ आवाज़ बदलती है।"],
volume:["वीडियो का वॉल्यूम बढ़ाएँ ऑनलाइन — 300% तक","रिकॉर्डिंग बहुत धीमी, क्लास का वीडियो सुनाई नहीं दे रहा, या गाना बहुत तेज़ — वॉल्यूम 50% से 300% तक बदलें। वीडियो और ऑडियो दोनों में, तस्वीर हूबहू कॉपी।","50% से 300% वॉल्यूम|वीडियो और ऑडियो दोनों|तस्वीर हूबहू कॉपी, तेज़","300% से आवाज़ फटेगी तो नहीं?","असली आवाज़ बहुत धीमी हो तो नहीं। मध्यम आवाज़ में 200% से ऊपर विकृति आ सकती है।"],
rotate:["वीडियो घुमाएँ और पलटें ऑनलाइन — 90°, 180°, फ़्लिप","फ़ोन टेढ़ा रखकर शूट किया वीडियो करवट पर है, या सेल्फ़ी आईने जैसी उल्टी — 90 डिग्री दाएँ-बाएँ, 180 डिग्री, या आईने जैसा फ़्लिप करके सीधा करें।","90° दाएँ, 90° बाएँ और 180°|क्षैतिज व ऊर्ध्व फ़्लिप|हर जगह ठीक चलने वाला MP4","सिर्फ़ मेटाडेटा बदलता है या सच में घूमता है?","सच में घूमता है — टीवी, एडिटर, सोशल मीडिया, हर जगह सीधा दिखेगा।"],
loop:["वीडियो लूप करें ऑनलाइन — छोटा क्लिप लंबा करें","10 सेकंड का क्लिप 3 मिनट का बैकग्राउंड वीडियो, गाने का लूप या बार-बार चलने वाला स्टेटस — कितनी बार चले या कुल कितना लंबा हो, कोई एक बता दें।","कितनी बार या कुल कितने मिनट|आवाज़ समेत, क्वालिटी हूबहू|तेज़ कॉपी, एनकोड का इंतज़ार नहीं","लूप के जोड़ पर झटका लगेगा?","शुरू और अंत मिलें तो नहीं। न मिलें तो पहले फ़ेड टूल चला लें।"],
reverse:["वीडियो उल्टा चलाएँ ऑनलाइन — रिवर्स वीडियो मेकर","छलाँग, गिरता पानी, धुआँ — उल्टा चलाते ही मज़ेदार इफ़ेक्ट। आवाज़ के साथ या बिना। मेमोरी के कारण अधिकतम 60 सेकंड; लंबा वीडियो हो तो पहले स्प्लिटर से हिस्सा काट लें।","आवाज़ के साथ उल्टा या बिना|60 सेकंड तक के क्लिप|तेज़ 720p या असली साइज़","60 सेकंड से ज़्यादा क्यों नहीं?","उल्टा करने में पूरा क्लिप मेमोरी में रखना पड़ता है। इससे ज़्यादा में ब्राउज़र की मेमोरी ख़त्म हो सकती है।"],
fade:["वीडियो फ़ेड इन और फ़ेड आउट ऑनलाइन","अचानक शुरू और अचानक अंत की जगह धीरे-धीरे आना-जाना — वीडियो कहीं ज़्यादा प्रोफ़ेशनल लगता है। शुरू, अंत या दोनों ओर 1 से 3 सेकंड का फ़ेड, चाहें तो आवाज़ में भी।","शुरू, अंत या दोनों ओर|1, 2 या 3 सेकंड|तस्वीर के साथ आवाज़ में भी फ़ेड","कितने सेकंड का फ़ेड अच्छा लगता है?","ज़्यादातर वीडियो में 1 सेकंड काफ़ी है। गाने के अंत में 2–3 सेकंड और मुलायम होता है।"]
}};
/* SEO copy for the ten newer tools, same shape as SEO above */
var YSEO={
bn:{
trim:["অনলাইন ভিডিও ট্রিমার — ভিডিওর দরকারি অংশ কাটুন ফ্রি","লম্বা রেকর্ডিং থেকে সেরা মুহূর্ত, ক্লাসের দরকারি অংশ বা Reels-এর ছোট ক্লিপ — শুরু আর শেষ দিলেই বাকিটা বাদ। নির্ভুল কাটে সময় হুবহু, দ্রুত কপিতে কোয়ালিটি অটুট।","নির্ভুল কাট ও দ্রুত কপি|চালিয়ে দেখে ঠিক সময় বসানো|শব্দসহ পরিষ্কার MP4","কোন কাটটা ভালো?","ঠিক সেকেন্ডে শুরু চাইলে নির্ভুল কাট। গতি ও হুবহু কোয়ালিটি চাইলে দ্রুত কপি, তবে শুরু কাছের কীফ্রেমে যেতে পারে।"],
crop:["অনলাইন ভিডিও ক্রপ — 9:16, 1:1, 4:5 ও ফ্রি মাপ","কালো বার বা পাশের ভিড় বাদ দিয়ে মূল দৃশ্যে মন দিন। তৈরি অনুপাতের পাশাপাশি ফ্রি প্রস্থ, উচ্চতা ও অবস্থান, সঙ্গে লাইভ ক্রপ বাক্স।","16:9, 9:16, 1:1, 4:5 ও ফ্রি|স্লাইডারে ঠিক অবস্থান|লাইভ প্রিভিউ বাক্স","ক্রপ করলে কি ছবি টেনে লম্বা হবে?","না। বেছে নেওয়া অংশটাই থাকে, অনুপাত বিকৃত হয় না।"],
resize:["অনলাইন ভিডিও রিসাইজ — 16:9, 9:16, 1:1, 4:5, 4:3","এক ভিডিওকে YouTube, Reels, Shorts ও ফিডের আলাদা মাপে সাজান। ফিট মোডে কিছু কাটে না, ফিল মোডে ফ্রেম পুরো ভরে।","পাঁচটি অনুপাত|480p, 720p ও 1080p|ফিট ও ফিল মোড","ফিট নাকি ফিল?","সব মানুষ ও লেখা রাখতে ফিট। কালো বার ছাড়া ভরা ফ্রেম চাইলে ফিল।"],
mute:["অনলাইন ভিডিও মিউট — ভিডিও থেকে শব্দ সরান","ভুল গান, ব্যাকগ্রাউন্ডের আওয়াজ বা অপ্রয়োজনীয় কথা এক ক্লিকে বাদ। তৈরি ফাইলে অডিও ট্র্যাকই থাকবে না।","শব্দ পুরোপুরি সরানো|দ্রুত হুবহু কপি|মানানসই MP4 মোড","ছবির কোয়ালিটি কমবে?","দ্রুত কপিতে না — ছবি হুবহু থাকে, শুধু শব্দ বাদ যায়।"],
text:["ভিডিওতে টেক্সট যোগ করুন অনলাইন — বাংলা ক্যাপশন ও শিরোনাম","শিরোনাম, নাম, ক্যাপশন বা ঘোষণা নির্দিষ্ট সময়ে দেখান। বাংলা যুক্তাক্ষর, हिन्दी ও English ঠিকমতো বসে, রঙ ও জায়গা নিজের মতো।","শুরু-শেষ সময় ঠিক করা|বাংলা, English ও हिन्दी|রঙ, আকার ও সাতটি জায়গা","লেখা কি পুরো ভিডিওতে থাকতেই হবে?","না। শুরু ও শেষ দিয়ে শুধু দরকারি অংশেই দেখানো যায়।"],
thumbnail:["থাম্বনেইল মেকার অনলাইন — ভিডিও ফ্রেম থেকে YouTube কভার","আলাদা এডিটর ছাড়াই ভিডিওর সেরা ফ্রেমে বড় শিরোনাম বসান। YouTube ও ভার্টিক্যাল কভারের ঠিক মাপ, JPG বা PNG।","1280×720 ও 1080×1920|শিরোনাম ও ছায়া|JPG বা PNG","YouTube-এর জন্য কোনটা?","1280×720 JPG সাধারণত সেরা — ঠিক মাপ, ছোট ফাইল।"],
slideshow:["স্লাইডশো মেকার অনলাইন — ছবি ও গান দিয়ে MP4 ভিডিও","ভ্রমণ, পরিবার, পণ্য বা ক্লাসের ছবি সাজিয়ে ফেড ও গানসহ ভিডিও বানান। ল্যান্ডস্কেপ, ভার্টিক্যাল ও স্কয়ার মাপ আছে।","৩০টি পর্যন্ত ছবি|ঐচ্ছিক গান ও নরম ফেড|16:9, 9:16 ও 1:1","গান ছোট হলে কী হবে?","গান লুপ হয়ে স্লাইডশোর শেষ পর্যন্ত চলবে।"],
screen:["অনলাইন স্ক্রিন রেকর্ডার — মাইকসহ স্ক্রিন, উইন্ডো বা ট্যাব","টিউটোরিয়াল ও ক্লাসের জন্য সফটওয়্যার ছাড়াই স্ক্রিন রেকর্ড করুন। বিরতি, মাইক্রোফোন এবং MP4/WebM বেছে নেওয়ার সুবিধা আছে।","স্ক্রিন, উইন্ডো বা ট্যাব|ঐচ্ছিক মাইক্রোফোন|বিরতি ও আবার শুরু","রেকর্ডিং কি আপলোড হয়?","না। MediaRecorder ব্রাউজারেই ফাইল বানায়, ডাউনলোড না করা পর্যন্ত ডিভাইসেই থাকে।"],
webcam:["অনলাইন ওয়েবক্যাম রেকর্ডার — ক্যামেরা ও মাইক দিয়ে ভিডিও","ক্লাস, প্রেজেন্টেশন ও ভিডিও বার্তার জন্য ব্রাউজার থেকেই রেকর্ড করুন। কোয়ালিটি ও মাইক বেছে নিন, অ্যাপ লাগবে না।","480p, 720p ও 1080p|ক্যামেরা ও ঐচ্ছিক মাইক|MP4 বা WebM","ক্যামেরা কেন চালু হচ্ছে না?","ব্রাউজারের ঠিকানা বারে ক্যামেরা অনুমতি চালু আছে কি না দেখুন, অন্য অ্যাপ ক্যামেরা ধরে থাকলেও বন্ধ করুন।"],
voice:["অনলাইন ভয়েস চেঞ্জার — গভীর, চিপমাঙ্ক, রোবট ও ইকো","অডিও বা ভিডিওর গলা বদলে মজার ক্লিপ ও চরিত্রের আওয়াজ বানান। পুরো ফাইলের আগে ১০ সেকেন্ডের প্রিভিউ শুনুন।","চারটি ইফেক্ট|১০ সেকেন্ড প্রিভিউ|অডিও ও ভিডিও, গতিসহ","ভিডিওর সিঙ্ক থাকবে?","হ্যাঁ। গতি বদলালে ছবি ও শব্দ একসঙ্গে বদলায়।"]},
en:{
trim:["Online Video Trimmer — Cut the Part You Need Free","The best moment from a long recording, the useful part of a class, or a short Reels clip — set a start and end and the rest goes. Exact cut honours the times; fast copy keeps quality exact.","Exact cut and fast copy|Play and capture the current time|Clean MP4 with sound","Which cut should I use?","Exact when the first second matters. Fast copy for speed and untouched quality, though the start may move to a keyframe."],
crop:["Crop Video Online — 9:16, 1:1, 4:5 and Free Crop","Remove black bars or distractions and focus on the subject. Ready-made ratios plus free width, height and position, with a live crop box.","16:9, 9:16, 1:1, 4:5 and free|Precise slider position|Live preview box","Will cropping stretch the picture?","No. Only the chosen area remains and its proportions are not distorted."],
resize:["Resize Video Online — 16:9, 9:16, 1:1, 4:5, 4:3","Prepare one video for YouTube, Reels, Shorts and feeds. Fit cuts nothing; fill covers the whole frame.","Five aspect ratios|480p, 720p and 1080p|Fit and fill modes","Fit or fill?","Fit to keep every person and caption. Fill for a frame with no black bars."],
mute:["Mute Video Online — Remove Sound from Video","Drop the wrong song, background noise or unwanted speech in one step. The result has no audio track at all.","Sound removed completely|Fast exact copy|Compatible MP4 mode","Will picture quality drop?","Not with fast copy — the picture is exact and only the sound goes."],
text:["Add Text to Video Online — Captions and Titles with Timing","Show a title, name, caption or announcement for exactly the right seconds. Bengali, Hindi and English render correctly, with your colour and position.","Start and end timing|Bengali, English and Hindi|Colour, size and seven positions","Must text stay for the whole video?","No. Set a start and end to show it only where it belongs."],
thumbnail:["Thumbnail Maker Online — YouTube Covers from Video Frames","Put a bold title on the best frame without a separate editor. Exact YouTube and vertical cover sizes, as JPG or PNG.","1280×720 and 1080×1920|Title and shade|JPG or PNG","Best choice for YouTube?","1280×720 JPG is usually best — the exact size with a small file."],
slideshow:["Slideshow Maker Online — Photos and Music to MP4","Arrange travel, family, product or class photos into a video with fades and music. Landscape, vertical and square sizes are included.","Up to 30 photos|Optional music and soft fades|16:9, 9:16 and 1:1","What if the music is short?","It loops until the slideshow ends."],
screen:["Online Screen Recorder — Screen, Window or Tab with Mic","Record tutorials and classes with no software to install. Pause, add your microphone, and choose MP4 or WebM where the browser supports it.","Screen, window or tab|Optional microphone|Pause and resume","Is the recording uploaded?","No. MediaRecorder makes the file in your browser and it stays on your device."],
webcam:["Online Webcam Recorder — Record Camera and Microphone","Record classes, presentations and video messages from the browser. Choose quality and microphone, with no app needed.","480p, 720p and 1080p|Camera and optional mic|MP4 or WebM","Why will the camera not start?","Check camera permission in the address bar, and close any other app using the camera."],
voice:["Online Voice Changer — Deep, Chipmunk, Robot and Echo","Change the voice in audio or video for funny clips and characters. Hear a 10-second preview before making the full file.","Four effects|10-second preview|Audio and video, with speed","Will video stay in sync?","Yes. Picture and sound change speed together."]},
hi:{
trim:["ऑनलाइन वीडियो ट्रिमर — वीडियो का ज़रूरी हिस्सा काटें फ़्री","लंबी रिकॉर्डिंग का सबसे अच्छा पल, क्लास का काम का हिस्सा या Reels का छोटा क्लिप — शुरू व अंत दें, बाक़ी हट जाएगा। सटीक कट में समय ठीक, तेज़ कॉपी में क्वालिटी हूबहू।","सटीक कट व तेज़ कॉपी|चलाकर ठीक समय बैठाना|आवाज़ समेत साफ़ MP4","कौन-सा कट अच्छा है?","ठीक सेकंड से शुरू चाहिए तो सटीक कट। गति व हूबहू क्वालिटी के लिए तेज़ कॉपी, पर शुरू पास के कीफ़्रेम पर जा सकता है।"],
crop:["ऑनलाइन वीडियो क्रॉप — 9:16, 1:1, 4:5 व फ़्री माप","काली पट्टियाँ या किनारे की भीड़ हटाकर मुख्य दृश्य पर ध्यान दें। तैयार अनुपात के साथ फ़्री चौड़ाई, ऊँचाई व स्थिति, लाइव क्रॉप बॉक्स समेत।","16:9, 9:16, 1:1, 4:5 व फ़्री|स्लाइडर से ठीक स्थिति|लाइव प्रीव्यू बॉक्स","क्रॉप से तस्वीर खिंचेगी?","नहीं। चुना हिस्सा ही रहता है, अनुपात नहीं बिगड़ता।"],
resize:["ऑनलाइन वीडियो रीसाइज़ — 16:9, 9:16, 1:1, 4:5, 4:3","एक वीडियो को YouTube, Reels, Shorts व फ़ीड के माप में सजाएँ। फ़िट में कुछ नहीं कटता, फ़िल में फ़्रेम पूरा भरता है।","पाँच अनुपात|480p, 720p व 1080p|फ़िट व फ़िल मोड","फ़िट या फ़िल?","सब लोग व टेक्स्ट रखने के लिए फ़िट। बिना काली पट्टी भरे फ़्रेम के लिए फ़िल।"],
mute:["ऑनलाइन वीडियो म्यूट — वीडियो से आवाज़ हटाएँ","ग़लत गाना, पीछे का शोर या बेकार बात एक कदम में हटाएँ। तैयार फ़ाइल में ऑडियो ट्रैक ही नहीं होगा।","आवाज़ पूरी तरह हटाना|तेज़ हूबहू कॉपी|अनुकूल MP4 मोड","तस्वीर की क्वालिटी घटेगी?","तेज़ कॉपी में नहीं — तस्वीर हूबहू रहती है, सिर्फ़ आवाज़ जाती है।"],
text:["वीडियो पर टेक्स्ट लगाएँ ऑनलाइन — समय के साथ कैप्शन व शीर्षक","शीर्षक, नाम, कैप्शन या घोषणा ठीक समय पर दिखाएँ। बांग्ला, हिन्दी व English ठीक बैठते हैं, रंग व जगह अपने हिसाब से।","शुरू-अंत समय तय करना|बांग्ला, English व हिन्दी|रंग, आकार व सात जगहें","टेक्स्ट पूरे वीडियो में रहना ज़रूरी है?","नहीं। शुरू व अंत देकर सिर्फ़ ज़रूरी हिस्से में दिखा सकते हैं।"],
thumbnail:["थंबनेल मेकर ऑनलाइन — वीडियो फ़्रेम से YouTube कवर","अलग एडिटर के बिना वीडियो के सबसे अच्छे फ़्रेम पर बड़ा शीर्षक लगाएँ। YouTube व वर्टिकल कवर का ठीक माप, JPG या PNG।","1280×720 व 1080×1920|शीर्षक व छाया|JPG या PNG","YouTube के लिए कौन-सा?","1280×720 JPG आम तौर पर सबसे अच्छा — ठीक माप, छोटी फ़ाइल।"],
slideshow:["स्लाइडशो मेकर ऑनलाइन — तस्वीरों व गाने से MP4 वीडियो","यात्रा, परिवार, उत्पाद या क्लास की तस्वीरें सजाकर फ़ेड व गाने के साथ वीडियो बनाएँ। लैंडस्केप, वर्टिकल व स्क्वायर माप हैं।","30 तक तस्वीरें|वैकल्पिक गाना व मुलायम फ़ेड|16:9, 9:16 व 1:1","गाना छोटा हो तो?","गाना लूप होकर स्लाइडशो के अंत तक चलेगा।"],
screen:["ऑनलाइन स्क्रीन रिकॉर्डर — माइक के साथ स्क्रीन, विंडो या टैब","ट्यूटोरियल व क्लास के लिए बिना सॉफ़्टवेयर स्क्रीन रिकॉर्ड करें। विराम, माइक्रोफ़ोन और MP4/WebM चुनने की सुविधा है।","स्क्रीन, विंडो या टैब|वैकल्पिक माइक्रोफ़ोन|विराम व फिर शुरू","रिकॉर्डिंग अपलोड होती है?","नहीं। MediaRecorder ब्राउज़र में ही फ़ाइल बनाता है, डिवाइस पर ही रहती है।"],
webcam:["ऑनलाइन वेबकैम रिकॉर्डर — कैमरा व माइक से वीडियो","क्लास, प्रेज़ेंटेशन व वीडियो संदेश ब्राउज़र से रिकॉर्ड करें। क्वालिटी व माइक चुनें, ऐप नहीं चाहिए।","480p, 720p व 1080p|कैमरा व वैकल्पिक माइक|MP4 या WebM","कैमरा क्यों नहीं चल रहा?","एड्रेस बार में कैमरा अनुमति देखें, कैमरा इस्तेमाल करने वाला दूसरा ऐप बंद करें।"],
voice:["ऑनलाइन वॉइस चेंजर — गहरी, चिपमंक, रोबोट व इको","ऑडियो या वीडियो की आवाज़ बदलकर मज़ेदार क्लिप व किरदार की आवाज़ बनाएँ। पूरी फ़ाइल से पहले 10 सेकंड प्रीव्यू सुनें।","चार इफ़ेक्ट|10 सेकंड प्रीव्यू|ऑडियो व वीडियो, गति समेत","वीडियो सिंक रहेगा?","हाँ। गति बदलने पर तस्वीर व आवाज़ साथ बदलते हैं।"]}};
["bn","en","hi"].forEach(function(l){ for(var k in YSEO[l]) SEO[l][k]=YSEO[l][k]; });
function seoUi(){ return SEO_UI[LANG]||SEO_UI.bn; }
function seoFill(s,vals){ return s.replace(/\{(\w+)\}/g,function(m,n){ return vals[n]!=null?vals[n]:m; }); }
function toolCat(id){ for(var i=0;i<TOOL_CATS.length;i++) if(TOOL_CATS[i].tools.indexOf(id)>=0) return TOOL_CATS[i]; return TOOL_CATS[0]; }
function toolCardHtml(d){
  var u=seoUi();
  return '<a class="tool-card" href="'+pageUrl(d.id)+'" data-tool="'+d.id+'">' +
    '<span class="top"><span class="ic" aria-hidden="true">'+TOOL_ICONS[d.id]+'</span>' +
    '<span class="arrow" aria-hidden="true"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span></span>' +
    '<span class="cat">'+esc(u.cats[toolCat(d.id).id])+'</span>' +
    '<h3>'+esc(tt(d.id+"Name"))+'</h3><p>'+esc(tt(d.id+"Short"))+'</p>' +
    '<span class="tags">'+d.tags.map(function(x){ return '<span>'+esc(x)+'</span>'; }).join("")+'</span></a>';
}
function renderToolsMenu(){
  var u=seoUi();
  $("tools-btn-label").textContent=tt("tools");
  $("tools-btn").setAttribute("aria-label", tt("tools"));
  $("tools-panel").innerHTML=
    '<div class="mega-head"><b>'+esc(tt("toolsTitle"))+'</b><span>'+esc(u.megaSub)+'</span>' +
    '<span class="tools-count">'+esc(u.toolsN)+'</span></div>' +
    '<div class="mega-grid">'+TOOL_CATS.map(function(c){
      return '<div class="mega-cat"><h3>'+esc(u.cats[c.id])+'</h3>'+c.tools.map(function(id){
        return '<a href="'+pageUrl(id)+'" data-tool="'+id+'"><span class="ic" aria-hidden="true">'+TOOL_ICONS[id]+'</span>' +
          '<span><b>'+esc(tt(id+"Name"))+'</b><small>'+esc(tt(id+"Short"))+'</small></span></a>';
      }).join("")+'</div>';
    }).join("")+'</div>' +
    '<div class="mega-foot"><span>'+esc(tt("freeLocal"))+'</span><span>·</span><span>বাংলা · English · हिन्दी</span>' +
    '<a href="'+pageUrl("all-tools")+'">'+esc(dirUi().menuLink)+' →</a></div>';
  $$("a",$("tools-panel")).forEach(function(a){ a.addEventListener("click", closeToolsMenu); });
}
function renderToolsLanding(){
  var u=seoUi();
  $("tools-land").innerHTML=
    '<div class="land-head"><div><h2>'+esc(tt("toolsTitle"))+'</h2><p>'+esc(tt("toolsSub"))+'</p></div>' +
    '<span class="tools-count">'+esc(u.toolsN)+'</span></div>' +
    '<div class="tool-grid">'+TOOL_DEFS.map(toolCardHtml).join("")+'</div>'+dirBannerHtml();
  /* footer widget area: six section cards covering all 25 tools */
  var fc=$("foot-tools-count");
  if(fc) fc.textContent=u.toolsN;
  var ft=$("foot-tools-grid");
  if(ft) ft.innerHTML=TOOL_CATS.map(function(c){
    return '<section class="foot-cat" data-cat="'+c.id+'">' +
      '<div class="foot-cat-head"><span class="ic" aria-hidden="true">'+TOOL_ICONS[CAT_ICON[c.id]]+'</span>' +
      '<div><h3>'+esc(u.cats[c.id])+'</h3>' +
      '<small>'+esc(seoFill(u.footCount,{n:num(c.tools.length)}))+'</small></div></div>' +
      '<p class="cat-desc">'+esc(u.catDesc[c.id])+'</p><ul>'+c.tools.map(function(id){
        return '<li><a href="'+pageUrl(id)+'" data-tool="'+id+'">' +
          '<span class="tic" aria-hidden="true">'+TOOL_ICONS[id]+'</span>' +
          '<span>'+esc(tt(id+"Name"))+'</span>' +
          '<span class="arr" aria-hidden="true"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span></a></li>';
      }).join("")+'</ul></section>';
  }).join("");
  var fb=$("foot-badges");
  if(fb) fb.innerHTML=u.badges.map(function(b){ return '<span>'+esc(b)+'</span>'; }).join("");
  var sh=$("split-head");
  if(sh) sh.innerHTML=seoCrumb("split")+
    '<div class="tool-head" data-tool="split"><span class="ic" aria-hidden="true">'+TOOL_ICONS.split+'</span>' +
    '<div><h1>'+esc(tt("splitName"))+'</h1><p>'+esc(tt("splitShort"))+'</p>' +
    '<span class="free"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12.5 9.5 18 20 6.5"/></svg>'+
    esc(tt("freeLocal"))+'</span></div></div>';
  var ss=$("split-seo");
  if(ss) ss.innerHTML=seoToolInfo("split");
}
function seoCrumb(id){
  var u=seoUi();
  return '<nav class="crumb" aria-label="breadcrumb"><a href="'+pageUrl("home")+'">'+esc(u.home)+'</a><span aria-hidden="true">›</span>' +
    '<span>'+esc(u.cats[toolCat(id).id])+'</span><span aria-hidden="true">›</span><b>'+esc(tt(id+"Name"))+'</b></nav>';
}
function seoToolInfo(id){
  var u=seoUi(), s=(SEO[LANG]||SEO.bn)[id]; if(!s) return "";
  var def=toolDef(id)||{}, name=tt(id+"Name");
  var fmts=def.formats||"MP4 · MOV · WEBM · MKV · AVI · M4V";
  var step2=id==="split" ? u.splitStep2 : tt(id+"Step2");
  var sub=id==="split" ? "" : tt(id+"Sub");
  var feats=s[2].split("|").concat([u.priv]);
  var isRec=id==="screen"||id==="webcam";
  var step1T=isRec?tt("recStep1T"):tt("step1T"), step1P=isRec?tt("recStep1P"):tt("step1P");
  var localP=(isRec||id==="thumbnail")?tt("yLocalP"):tt("localP");
  var faqs=[[s[3],s[4]],
    [seoFill(u.fmtQ,{name:name}),seoFill((isRec||id==="slideshow")?tt("yFmtA"):u.fmtA,{fmts:fmts})],
    [seoFill(u.freeQ,{name:name}),u.freeA],[u.upQ,(isRec||id==="thumbnail")?tt("yLocalP"):u.upA]];
  var rel=toolCat(id).tools.filter(function(x){return x!==id;});
  TOOL_DEFS.forEach(function(d){ if(rel.length<4 && d.id!==id && rel.indexOf(d.id)<0) rel.push(d.id); });
  return '<section class="seo-info" data-tool="'+id+'">' +
    '<div class="land-head"><h2>'+esc(tt("howTitle"))+'</h2></div><div class="how-grid">' +
      '<div class="how-step"><span class="no">01</span><h3>'+esc(step1T)+'</h3><p>'+esc(step1P)+'</p></div>' +
      '<div class="how-step"><span class="no">02</span><h3>'+esc(tt("step2T"))+'</h3><p>'+esc(step2)+'</p></div>' +
      '<div class="how-step"><span class="no">03</span><h3>'+esc(tt("step3T"))+'</h3><p>'+esc(tt("step3P"))+'</p></div></div>' +
    '<div class="seo-about"><div class="copy"><h2>'+esc(seoFill(u.about,{name:name}))+'</h2>' +
      (sub?'<p>'+esc(sub)+'</p>':"")+'<p>'+esc(s[1])+'</p>' +
      '<div class="tool-local"><span class="ic" aria-hidden="true"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 5 5.8v5.4c0 4.4 2.9 7.6 7 9.3 4.1-1.7 7-4.9 7-9.3V5.8Z"/><path d="m9 11.8 2.2 2.2L15.5 9.7"/></svg></span>' +
      '<p><b>'+esc(tt("localT"))+'</b> '+esc(localP)+'</p></div></div>' +
      '<div><h2>'+esc(u.feats)+'</h2><ul class="seo-feats">'+feats.map(function(f){
        return '<li><span class="ck" aria-hidden="true"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12.5 9.5 18 20 6.5"/></svg></span>'+esc(f)+'</li>';
      }).join("")+'</ul></div></div>' +
    '<div class="seo-block"><h2>'+esc(u.faq)+'</h2><div class="seo-faq">'+faqs.map(function(q){
        return '<details><summary>'+esc(q[0])+'</summary><p>'+esc(q[1])+'</p></details>';
      }).join("")+'</div></div>' +
    '<div class="seo-block"><h2>'+esc(u.related)+'</h2><div class="related-grid">' +
      rel.slice(0,4).map(function(r){ return toolCardHtml(toolDef(r)); }).join("")+'</div></div></section>';
}
function xToolInfo(id){ return ""; }
var currentPage="home";
function updateSeo(page){
  currentPage=page;
  var u=seoUi(), s=(SEO[LANG]||SEO.bn)[page];
  var title, desc;
  if(s){
    title=s[0]+" | "+u.brand;
    desc=tt(page+"Short")+" "+tt("freeLocal")+" — "+u.brand+".";
  }else if(page==="all-tools" && typeof DIR_UI!=="undefined" && DIR_UI){
    title=dirUi().seoTitle+" | "+u.brand;
    desc=seoFill(dirUi().sub,{live:num(TOOL_DEFS.length)});
  }else{
    title=TITLES[LANG];
    desc=tt("toolsSub");
  }
  document.title=title;
  var canon=document.querySelector("link[rel=canonical]");
  if(canon && page in PAGE_SLUGS) canon.setAttribute("href", location.origin+pageUrl(page));
  [["meta[name=description]",desc],["meta[property='og:title']",title],
   ["meta[property='og:description']",desc],["meta[name='twitter:title']",title],
   ["meta[name='twitter:description']",desc]].forEach(function(p){
    var el=document.querySelector(p[0]); if(el) el.setAttribute("content",p[1]);
  });
  var ld=$("seo-jsonld");
  if(ld) ld.textContent=JSON.stringify(s ? {
    "@context":"https://schema.org","@type":"WebApplication","name":tt(page+"Name")+" — "+u.brand,
    "description":desc,"applicationCategory":"MultimediaApplication","operatingSystem":"Web browser",
    "inLanguage":LANG,"offers":{"@type":"Offer","price":"0","priceCurrency":"INR"},
    "featureList":s[2].split("|")
  } : {
    "@context":"https://schema.org","@type":"WebApplication","name":u.brand,"description":desc,
    "applicationCategory":"MultimediaApplication","operatingSystem":"Web browser","inLanguage":LANG,
    "offers":{"@type":"Offer","price":"0","priceCurrency":"INR"},
    "featureList":TOOL_DEFS.map(function(d){return tt(d.id+"Name");})
  });
}

/* ---------- light / dark theme ----------
   The head script has already set data-theme from the system setting, so
   there is no flash. The header pill overrides it for the whole session,
   every page included; until it is touched the site keeps following the
   system. Nothing is stored — the cookie policy promises no cookies or
   local storage for settings, the theme included. */
var THEME_STR={
  bn:{theme:"থিম", light:"লাইট মোড", dark:"ডার্ক মোড"},
  en:{theme:"Theme", light:"Light mode", dark:"Dark mode"},
  hi:{theme:"थीम", light:"लाइट मोड", dark:"डार्क मोड"}
};
var themeChosen=false;
function syncTheme(){
  if(typeof THEME_STR==="undefined" || !THEME_STR) return;
  var s=THEME_STR[LANG]||THEME_STR.bn;
  var cur=document.documentElement.dataset.theme==="dark" ? "dark" : "light";
  var g=$("theme"); if(!g) return;
  g.setAttribute("aria-label", s.theme);
  $$("[data-theme-set]",g).forEach(function(b){
    var m=b.dataset.themeSet;
    b.setAttribute("aria-pressed", m===cur ? "true" : "false");
    b.setAttribute("aria-label", s[m]);
    b.title=s[m];
  });
}
function setTheme(m){
  document.documentElement.dataset.theme = m==="dark" ? "dark" : "light";
  syncTheme();
}
$$("[data-theme-set]").forEach(function(b){
  b.addEventListener("click",function(){ themeChosen=true; setTheme(b.dataset.themeSet); });
});
if(window.matchMedia){
  var themeMq=matchMedia("(prefers-color-scheme: dark)");
  var onSystemTheme=function(e){ if(!themeChosen) setTheme(e.matches ? "dark" : "light"); };
  if(themeMq.addEventListener) themeMq.addEventListener("change",onSystemTheme);
  else if(themeMq.addListener) themeMq.addListener(onSystemTheme);
}


/* ===== all-tools directory (#all-tools): the 25 live tools first, then the
   whole planned list as cards, niche by niche. A card is only a link when
   the job can really be done today -- the live tools, plus a few named
   jobs an existing tool already covers (MP4 to MP3 is the converter,
   Mirror is Rotate & Flip). Everything else is a plain card badged
   "coming soon", or "AI" where a server or an API will probably be
   needed, so nothing here pretends to work before it does. Tool names
   stay in English (that is what people search for); the descriptions,
   headings and controls are in all three languages. ===== */
var DIR_UI={
bn:{title:"সব টুল এক জায়গায়",
 sub:"এখন চালু {live}টি টুল, আর তার পরের পুরো পরিকল্পনা — নিশ অনুযায়ী সাজানো তালিকা। সবুজ “চালু” কার্ডে ক্লিক করলেই সরাসরি কাজ শুরু করা যাবে। “আসছে” কার্ডগুলো এখনো তৈরি হয়নি, আর AI চিহ্নিতগুলোতে সার্ভার বা API লাগতে পারে বলে সেগুলো পরে আসবে।",
 seoTitle:"সব টুল — চালু ও আসন্ন টুলের তালিকা",
 liveT:"এখনই ব্যবহার করুন",liveD:"চালু টুলগুলো — সবই ফ্রি, ব্রাউজারেই, ফাইল আপলোড ছাড়া।",
 searchL:"টুল খুঁজুন",searchP:"টুলের নাম লিখুন — যেমন GIF, রিংটোন, calculator…",
 statusL:"অবস্থা",jumpL:"নিশে যান",
 fAll:"সব",fAvailable:"চালু",fSoon:"আসছে",fAi:"AI",
 bAvailable:"চালু",bSoon:"আসছে",bAi:"AI · পরে",
 toolsN:"{n}টি টুল",showing:"{n}টি কার্ড দেখানো হচ্ছে",
 stLive:"চালু টুল",stPlanned:"পরিকল্পনায়",stAi:"AI টুল",stNiches:"নিশ",
 emptyT:"কোনো টুল মিলল না",emptyP:"অন্য নাম দিয়ে খুঁজে দেখুন, কিংবা ফিল্টার সরিয়ে পুরো তালিকাটা দেখুন।",
 clear:"ফিল্টার সরান",
 bannerT:"আরও {n}টি টুল পরিকল্পনায়",
 bannerP:"কনভার্টার, অডিও, ইফেক্ট, টেমপ্লেট, ডিজাইন, ছবি, AI আর ক্যালকুলেটর — নিশ অনুযায়ী সাজানো পুরো তালিকাটা এক পেজে দেখুন, কোনটা চালু আর কোনটা আসছে তাও চিহ্নিত করা আছে।",
 bannerB:"সব টুলের তালিকা দেখুন",menuLink:"সব টুলের তালিকা",
 niches:{converter:["কনভার্টার","এক ফরম্যাট থেকে আরেক ফরম্যাট — ভিডিও, অডিও, GIF, PDF আর ছবি।"],
  audio:["অডিও","রিংটোন, গান জোড়া দেওয়া, বেস, নয়েজ আর ইকুয়ালাইজার।"],
  effects:["ইফেক্ট ও ফিল্টার","ভিডিওর লুক বদলানো — ফিল্টার, জুম, ওভারলে আর স্টাইল।"],
  templates:["টেমপ্লেট ভিডিও","তৈরি কাঠামোতে নিজের ছবি আর লেখা বসিয়েই ভিডিও।"],
  design:["ডিজাইন","কভার, ব্যানার, পোস্টার, কার্ড আর কাগজপত্রের ডিজাইন।"],
  image:["ছবি","ব্যাকগ্রাউন্ড সরানো, মাপ বদল, QR আর ছবি ঠিক করা।"],
  aitext:["AI ও লেখা","কথা থেকে লেখা, ফন্ট, অনুবাদ আর লেখার টুল।"],
  utility:["ইউটিলিটি ও ক্যালকুলেটর","PDF, হিসাব, মাপ বদল আর ছোটখাটো দরকারি টুল।"]}},
en:{title:"All the tools, in one place",
 sub:"The {live} tools that work today, and the whole plan after them — the full list, niche by niche. A green “Available” card goes straight to the tool. “Coming soon” cards are not built yet, and the ones marked AI may need a server or an API, so they come later.",
 seoTitle:"All tools — available and upcoming",
 liveT:"Use them now",liveD:"The live tools — all free, in your browser, with no upload.",
 searchL:"Search tools",searchP:"Type a tool name — GIF, ringtone, calculator…",
 statusL:"Status",jumpL:"Jump to",
 fAll:"All",fAvailable:"Available",fSoon:"Coming soon",fAi:"AI",
 bAvailable:"Available",bSoon:"Coming soon",bAi:"AI · later",
 toolsN:"{n} tools",showing:"Showing {n} cards",
 stLive:"Live tools",stPlanned:"Planned",stAi:"AI tools",stNiches:"Niches",
 emptyT:"No tool matches",emptyP:"Try another name, or clear the filters to see the whole list.",
 clear:"Clear filters",
 bannerT:"{n} more tools in the plan",
 bannerP:"Converters, audio, effects, templates, design, images, AI and calculators — the whole list on one page, niche by niche, with what is live and what is coming marked on every card.",
 bannerB:"See the full tool list",menuLink:"Full tool list",
 niches:{converter:["Converters","One format to another — video, audio, GIF, PDF and images."],
  audio:["Audio","Ringtones, joining songs, bass, noise and equalizers."],
  effects:["Effects & Filters","Change how a video looks — filters, zooms, overlays and styles."],
  templates:["Template Videos","Drop your photos and words into a ready-made frame."],
  design:["Design","Covers, banners, posters, cards and paperwork."],
  image:["Images","Backgrounds, resizing, QR codes and fixing photos."],
  aitext:["AI & Text","Speech to text, fonts, translation and writing tools."],
  utility:["Utility & Calculators","PDFs, sums, unit changes and small handy tools."]}},
hi:{title:"सारे टूल, एक ही जगह",
 sub:"अभी चल रहे {live} टूल, और उसके बाद की पूरी योजना — निश के हिसाब से सजी पूरी सूची। हरे “चालू” कार्ड पर क्लिक करते ही सीधे काम शुरू कर सकते हैं। “आ रहा है” कार्ड अभी बने नहीं हैं, और AI वाले में सर्वर या API लग सकता है, इसलिए वे बाद में आएँगे।",
 seoTitle:"सभी टूल — चालू और आने वाले टूल की सूची",
 liveT:"अभी इस्तेमाल करें",liveD:"चालू टूल — सब फ़्री, ब्राउज़र में ही, बिना अपलोड।",
 searchL:"टूल खोजें",searchP:"टूल का नाम लिखें — जैसे GIF, रिंगटोन, calculator…",
 statusL:"स्थिति",jumpL:"निश पर जाएँ",
 fAll:"सब",fAvailable:"चालू",fSoon:"आ रहा है",fAi:"AI",
 bAvailable:"चालू",bSoon:"आ रहा है",bAi:"AI · बाद में",
 toolsN:"{n} टूल",showing:"{n} कार्ड दिख रहे हैं",
 stLive:"चालू टूल",stPlanned:"योजना में",stAi:"AI टूल",stNiches:"निश",
 emptyT:"कोई टूल नहीं मिला",emptyP:"दूसरे नाम से खोजकर देखें, या फ़िल्टर हटाकर पूरी सूची देखें।",
 clear:"फ़िल्टर हटाएँ",
 bannerT:"और {n} टूल योजना में",
 bannerP:"कन्वर्टर, ऑडियो, इफ़ेक्ट, टेम्पलेट, डिज़ाइन, तस्वीर, AI और कैलकुलेटर — निश के हिसाब से सजी पूरी सूची एक पेज पर देखें, कौन-सा चालू है और कौन-सा आ रहा है, वह भी हर कार्ड पर लिखा है।",
 bannerB:"सारे टूल की सूची देखें",menuLink:"सारे टूल की सूची",
 niches:{converter:["कन्वर्टर","एक फ़ॉर्मैट से दूसरा फ़ॉर्मैट — वीडियो, ऑडियो, GIF, PDF और तस्वीर।"],
  audio:["ऑडियो","रिंगटोन, गाने जोड़ना, बेस, नॉइज़ और इक्वलाइज़र।"],
  effects:["इफ़ेक्ट और फ़िल्टर","वीडियो का लुक बदलना — फ़िल्टर, ज़ूम, ओवरले और स्टाइल।"],
  templates:["टेम्पलेट वीडियो","तैयार ढाँचे में अपनी तस्वीर और शब्द रखकर वीडियो।"],
  design:["डिज़ाइन","कवर, बैनर, पोस्टर, कार्ड और कागज़ात का डिज़ाइन।"],
  image:["तस्वीर","बैकग्राउंड हटाना, माप बदलना, QR और तस्वीर ठीक करना।"],
  aitext:["AI और लेखन","बात से लेख, फ़ॉन्ट, अनुवाद और लिखने के टूल।"],
  utility:["यूटिलिटी और कैलकुलेटर","PDF, हिसाब, माप बदलना और छोटे ज़रूरी टूल।"]}}};
function dirUi(){ return DIR_UI[LANG]||DIR_UI.bn; }
function dirSvg(p){ return '<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+p+'</svg>'; }
var DIR_ICONS={
 video:'<rect x="2.5" y="5" width="19" height="14" rx="3"/><path d="m10.4 9.4 4.6 2.6-4.6 2.6z" fill="currentColor" stroke="none"/>',
 film:'<rect x="2.5" y="5" width="19" height="14" rx="3"/><path d="M7 5v14M17 5v14M2.5 9.5H7M2.5 14.5H7M17 9.5h4.5M17 14.5h4.5"/>',
 audio:'<path d="M3.5 10v4M7.5 7v10M11.5 4.5v15M15.5 8v8M19.5 10.5v3"/>',
 music:'<path d="M9 18.5V6l11-2.2V16"/><circle cx="6.2" cy="18.5" r="2.8"/><circle cx="17.2" cy="16" r="2.8"/>',
 mic:'<rect x="9" y="2.8" width="6" height="11.4" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3.2"/>',
 image:'<rect x="3" y="4.5" width="18" height="15" rx="3"/><circle cx="8.6" cy="9.6" r="1.8"/><path d="m4 18 5.2-5.2 3.4 3.4 3-3L20 17.6"/>',
 text:'<path d="M5 6.5V4.8h14v1.7M12 4.8v14.4M9 19.2h6"/>',
 calc:'<rect x="5.5" y="3" width="13" height="18" rx="2.5"/><path d="M8.8 7.2h6.4M8.8 11.4h.1M12 11.4h.1M15.2 11.4h.1M8.8 14.8h.1M12 14.8h.1M15.2 14.8h.1M8.8 18.2h.1M12 18.2h.1M15.2 18.2h.1"/>',
 convert:'<path d="M4 7.5h13M13.5 3.8 17.2 7.5l-3.7 3.7M20 16.5H7M10.5 12.8l-3.7 3.7 3.7 3.7"/>',
 spark:'<path d="M12 3.5 13.8 9l5.5 1.8-5.5 1.8L12 18l-1.8-5.4L4.7 10.8 10.2 9Z"/><path d="M18.6 16.4l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7Z"/>',
 layers:'<path d="m12 3.5 9 4.8-9 4.8-9-4.8Z"/><path d="m3.6 12.8 8.4 4.5 8.4-4.5M3.6 16.8l8.4 4.5 8.4-4.5"/>',
 palette:'<circle cx="12" cy="12" r="8.8"/><circle cx="8.2" cy="9.4" r="1.1" fill="currentColor" stroke="none"/><circle cx="12.4" cy="7.4" r="1.1" fill="currentColor" stroke="none"/><circle cx="16" cy="10.2" r="1.1" fill="currentColor" stroke="none"/><path d="M12 20.8c-1.4 0-2-.8-2-1.8 0-1.6 1.8-1.8 3-1.8h2.2a5.6 5.6 0 0 0 5.6-5.4"/>',
 qr:'<rect x="3.5" y="3.5" width="7" height="7" rx="1.6"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.6"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.6"/><path d="M13.5 13.5h3.2v3.2h-3.2zM20.5 13.5v.1M13.5 20.5h.1M17.2 17.2h3.3v3.3h-3.3z"/>',
 lock:'<rect x="4.5" y="10.5" width="15" height="10" rx="2.5"/><path d="M8 10.5V7.8a4 4 0 0 1 8 0v2.7M12 14.4v2.2"/>',
 file:'<path d="M6.5 3h7l4.5 4.5V21h-11.5Z"/><path d="M13.2 3.2v4.6h4.6M9.2 13h5.6M9.2 16.6h5.6"/>',
 clock:'<circle cx="12" cy="12" r="8.8"/><path d="M12 7.2V12l3.4 2"/>',
 globe:'<circle cx="12" cy="12" r="8.8"/><path d="M3.2 12h17.6M12 3.2c2.4 2.5 3.7 5.6 3.7 8.8s-1.3 6.3-3.7 8.8c-2.4-2.5-3.7-5.6-3.7-8.8s1.3-6.3 3.7-8.8Z"/>',
 code:'<path d="m8.2 7-4.4 5 4.4 5M15.8 7l4.4 5-4.4 5"/>',
 link:'<path d="M10.2 13.8a4.4 4.4 0 0 0 6.2 0l3-3a4.4 4.4 0 0 0-6.2-6.2l-1.4 1.4M13.8 10.2a4.4 4.4 0 0 0-6.2 0l-3 3a4.4 4.4 0 0 0 6.2 6.2l1.4-1.4"/>',
 card:'<rect x="3" y="5" width="18" height="14" rx="2.5"/><circle cx="8.4" cy="10.6" r="2"/><path d="M5.4 16.6c.6-1.6 1.7-2.4 3-2.4s2.4.8 3 2.4M14.4 9.4h4.2M14.4 13h4.2"/>',
 grid:'<rect x="3.5" y="3.5" width="7.4" height="7.4" rx="2"/><rect x="13.1" y="3.5" width="7.4" height="7.4" rx="2"/><rect x="3.5" y="13.1" width="7.4" height="7.4" rx="2"/><rect x="13.1" y="13.1" width="7.4" height="7.4" rx="2"/>',
 download:'<path d="M12 3.8v11M7.2 10.4 12 15.2l4.8-4.8M4 19.4h16"/>',
 scissors:'<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M20 4 8.12 15.88M14.47 14.48 20 20M8.12 8.12 12 12"/>',
 ruler:'<rect x="2.8" y="8.5" width="18.4" height="7" rx="1.8"/><path d="M7 8.5v3M11 8.5v3.8M15 8.5v3M19 8.5v3.8"/>',
 eye:'<path d="M2.8 12S6 5.2 12 5.2 21.2 12 21.2 12 18 18.8 12 18.8 2.8 12 2.8 12Z"/><circle cx="12" cy="12" r="3.2"/>'
};
function dirIcon(name, niche){
  var n=name.toLowerCase();
  function has(){ for(var i=0;i<arguments.length;i++) if(n.indexOf(arguments[i])>=0) return true; return false; }
  if(has("calculator","bitrate","aspect ratio")) return dirSvg(DIR_ICONS.calc);
  if(has("qr code","barcode")) return dirSvg(DIR_ICONS.qr);
  if(has("password","remove metadata")) return dirSvg(DIR_ICONS.lock);
  if(has("json")) return dirSvg(DIR_ICONS.code);
  if(has("url")) return dirSvg(DIR_ICONS.link);
  if(has("color picker","duotone","colorize","neon","hdr","vignette","gradient")) return dirSvg(DIR_ICONS.palette);
  if(has("time zone","translator","dictionary","subtitle translator")) return dirSvg(DIR_ICONS.globe);
  if(has("countdown","timer","time-lapse","age calculator","date","script timer","clock")) return dirSvg(DIR_ICONS.clock);
  if(has("downloader")) return dirSvg(DIR_ICONS.download);
  if(has("metadata viewer","screenshot","blur face","face")) return dirSvg(DIR_ICONS.eye);
  if(has("unit converter","image resizer","size guide","upscaler","frame rate")) return dirSvg(DIR_ICONS.ruler);
  if(has("voice","speech","karaoke","teleprompter")) return dirSvg(DIR_ICONS.mic);
  if(has("ringtone","bass","music","lyrics","beat")) return dirSvg(DIR_ICONS.music);
  if(has("audio","mp3","denoise","equalizer","sync")) return dirSvg(DIR_ICONS.audio);
  if(has("pdf","invoice","receipt","resume","certificate","essay","plagiarism")) return dirSvg(DIR_ICONS.file);
  if(has("card","id card","label","price tag","stamp","menu maker","dp maker")) return dirSvg(DIR_ICONS.card);
  if(has("collage","split screen","picture in picture","grid","icon generator","favicon")) return dirSvg(DIR_ICONS.grid);
  if(has("overlay","border","shadow","rounded","green screen","background","layers","logo","watermark")) return dirSvg(DIR_ICONS.layers);
  if(has("font","text","typing","keyboard","case ","lorem","word","calligraphy","stylish","fancy","caption","bio ","hashtag","title","subtitle","bangla","banglish","hindi","urdu","grammar","paraphras","quote","ticker","lower third","meme","signature")) return dirSvg(DIR_ICONS.text);
  if(has("image","photo","png","jpg","heic","thumbnail","cover","poster","flyer","banner","story","og image","cartoon","sketch","painting","pixel","anime","enhancer","restorer")) return dirSvg(DIR_ICONS.image);
  if(has("gif","film","vhs","boomerang","reverse","loop")) return dirSvg(DIR_ICONS.film);
  if(has(" to ","converter","compress")) return dirSvg(DIR_ICONS.convert);
  if(has("glitch","spark","confetti","fireworks","heart","snow","rain","light leak","thermal","night vision","tilt","zoom","ken burns","sharpen","stabilizer","filter","effect","intro","subscribe","breaking","motivational")) return dirSvg(DIR_ICONS.spark);
  return dirSvg(DIR_ICONS[{converter:"convert",audio:"audio",effects:"spark",templates:"film",
    design:"palette",image:"image",aitext:"text",utility:"calc"}[niche]||"video"]);
}
var DIR_NICHE_ICON={live:"scissors",converter:"convert",audio:"audio",effects:"spark",
  templates:"film",design:"palette",image:"image",aitext:"text",utility:"calc"};
/* [name, বাংলা, English, हिन्दी, live tool id | "ai"] -- no fifth item = coming soon */
var DIR_NICHES=[
{id:"converter",tools:[
["MP4 to MP3","ভিডিও থেকে শুধু গান বা শব্দ MP3 করে নিন।","Take just the music or sound out of a video as MP3.","वीडियो से सिर्फ़ गाना या आवाज़ MP3 में निकालें।","convert"],
["MOV to MP4","iPhone-এর MOV ভিডিও সব জায়গায় চলা MP4 করুন।","Turn an iPhone MOV into an MP4 that plays anywhere.","iPhone का MOV वीडियो हर जगह चलने वाला MP4 बनाएँ।","convert"],
["WebM to MP4","WebM ভিডিও MP4 করে ফোন আর এডিটরে চালান।","Convert WebM to MP4 for phones and editors.","WebM वीडियो को MP4 करके फ़ोन और एडिटर में चलाएँ।","convert"],
["GIF to MP4","GIF অ্যানিমেশন ছোট MP4 ভিডিওতে বদলানো।","Turn a GIF animation into a small MP4 video.","GIF एनिमेशन को छोटे MP4 वीडियो में बदलना।"],
["Compress MP4","মান যতটা পারা যায় রেখে MP4 ফাইল ছোট করুন।","Shrink an MP4 while keeping as much quality as possible.","क्वालिटी जितनी हो सके रखकर MP4 फ़ाइल छोटी करें।","compress"],
["Video Speed Changer","ভিডিও ধীর বা দ্রুত করা — 0.5x থেকে 4x পর্যন্ত।","Slow a video down or speed it up, 0.5x to 4x.","वीडियो धीमा या तेज़ करना — 0.5x से 4x तक।"],
["Add Music to Video","ভিডিওতে নিজের গান বা ব্যাকগ্রাউন্ড মিউজিক বসান।","Put your own song or background music on a video.","वीडियो में अपना गाना या बैकग्राउंड म्यूज़िक लगाएँ।","soundtrack"],
["Blur Face","ভিডিওতে মুখ চিনে নিজে থেকে ঝাপসা করে দেওয়া।","Find faces in a video and blur them automatically.","वीडियो में चेहरा पहचानकर अपने-आप धुंधला करना।","ai"],
["Add Subtitles","SRT ফাইল বা নিজের লেখা সাবটাইটেল ভিডিওতে বসানো।","Burn an SRT file or your own subtitles into a video.","SRT फ़ाइल या अपने लिखे सबटाइटल वीडियो में लगाना।"],
["Image Compressor","ছবির ফাইল ছোট করা, দেখতে প্রায় একই রেখে।","Make image files smaller, looking much the same.","तस्वीर की फ़ाइल छोटी करना, दिखने में लगभग वैसी ही रखकर।"],
["Video to Audio Converter","যেকোনো ভিডিও থেকে শব্দ বের করে MP3 নিন।","Pull the sound out of any video as MP3.","किसी भी वीडियो से आवाज़ निकालकर MP3 लें।","audio"],
["Audio to Video","গান আর একটা ছবি দিয়ে আপলোডের মতো ভিডিও।","A song plus one picture, made into an uploadable video.","गाने और एक तस्वीर से अपलोड लायक़ वीडियो।"],
["Image to Video","ছবি সাজিয়ে গানসহ ভিডিও বানান।","Arrange photos into a video, with music if you like.","तस्वीरें सजाकर गाने के साथ वीडियो बनाएँ।","slideshow"],
["Text to Video","লেখা থেকে লাইন ধরে ধরে চলা ভিডিও।","A video that plays your text line by line.","लेख से लाइन-दर-लाइन चलता वीडियो।"],
["PPT to Video","প্রেজেন্টেশনের স্লাইড দিয়ে ভিডিও বানানো।","Make a video out of presentation slides.","प्रेज़ेंटेशन की स्लाइडों से वीडियो बनाना।"],
["PDF to Video","PDF-এর পেজগুলো পরপর দেখানো ভিডিও।","A video that shows the pages of a PDF in order.","PDF के पेज एक-एक करके दिखाता वीडियो।"],
["Video to PDF","ভিডিওর ফ্রেমগুলো একটা PDF-এ সাজানো।","The frames of a video, laid out in one PDF.","वीडियो के फ़्रेम एक PDF में सजाना।"],
["GIF Compressor","GIF-এর ফাইল ছোট করা যাতে আপলোডের সীমায় ঢোকে।","Shrink a GIF so it fits an upload limit.","GIF की फ़ाइल छोटी करना ताकि अपलोड की सीमा में आए।"],
["GIF Speed Changer","GIF অ্যানিমেশন ধীর বা দ্রুত করা।","Slow a GIF down or speed it up.","GIF एनिमेशन धीमा या तेज़ करना।"],
["GIF Reverse","GIF উল্টো দিকে চালানো।","Play a GIF backwards.","GIF को उल्टी दिशा में चलाना।"]]},
{id:"audio",tools:[
["Ringtone Maker","গানের পছন্দের অংশ কেটে ফোনের রিংটোন।","Cut the best part of a song into a phone ringtone.","गाने का पसंदीदा हिस्सा काटकर फ़ोन की रिंगटोन।"],
["Audio Merger","কয়েকটা গান বা ভয়েস পরপর জুড়ে এক ফাইল।","Join several songs or voice clips into one file.","कई गाने या वॉइस क्लिप जोड़कर एक फ़ाइल।"],
["Bass Booster","গানে বেস বাড়িয়ে ভারী শব্দ।","Lift the bass in a song for a heavier sound.","गाने में बेस बढ़ाकर भारी आवाज़।"],
["Audio Denoise","রেকর্ডিংয়ের পেছনের নয়েজ আর হিস্‌ কমানো।","Reduce the background noise and hiss in a recording.","रिकॉर्डिंग के पीछे का नॉइज़ और हिस कम करना।"],
["Karaoke Maker","গান থেকে গলার স্বর সরিয়ে শুধু বাজনা।","Remove the singing from a song, leaving the music.","गाने से गले की आवाज़ हटाकर सिर्फ़ बाजा।","ai"],
["Audio Equalizer","বেস, মিড আর ট্রেবল নিজের মতো সাজানো।","Shape the bass, mids and treble your own way.","बेस, मिड और ट्रेबल अपने हिसाब से सजाना।"]]},
{id:"effects",tools:[
["Video Filters","সাদা-কালো, সেপিয়া, ভিনটেজসহ তৈরি ফিল্টার।","Ready-made filters — black and white, sepia, vintage.","काला-सफ़ेद, सेपिया, विंटेज समेत तैयार फ़िल्टर।"],
["Meme Maker","ভিডিও বা ছবির ওপরে-নিচে মিমের লেখা।","Meme text above and below a video or picture.","वीडियो या तस्वीर के ऊपर-नीचे मीम का लेख।"],
["Intro Maker","চ্যানেলের নাম দিয়ে ছোট YouTube ইন্ট্রো।","A short YouTube intro with your channel name.","चैनल के नाम के साथ छोटा YouTube इंट्रो।"],
["Add Logo","ভিডিওর কোণে নিজের লোগো বসানো।","Put your own logo in the corner of a video.","वीडियो के कोने में अपना लोगो लगाना।"],
["Video to Images","প্রতি সেকেন্ডের ছবি বের করে ZIP-এ নিন।","One picture every second, all together in a ZIP.","हर सेकंड की तस्वीर निकालकर ZIP में लें।","frames"],
["Sharpen Video","ঝাপসা ভিডিও একটু পরিষ্কার আর ধারালো করা।","Make a soft video a little clearer and crisper.","धुंधले वीडियो को थोड़ा साफ़ और तीखा करना।"],
["Video Upscaler","480p ভিডিও 720p বা 1080p মাপে তোলা।","Bring a 480p video up to 720p or 1080p.","480p वीडियो को 720p या 1080p माप तक ले जाना।"],
["Frame Rate Changer","30fps থেকে 60fps, কিংবা উল্টোটা।","30fps to 60fps, or the other way round.","30fps से 60fps, या उल्टा।"],
["Video Stabilizer","হাতে তোলা কাঁপা ভিডিও স্থির করা।","Steady a shaky handheld video.","हाथ से लिया काँपता वीडियो स्थिर करना।"],
["Green Screen Remover","সবুজ পর্দা সরিয়ে পেছনে অন্য ছবি বা ভিডিও।","Remove the green screen and put something else behind.","हरी स्क्रीन हटाकर पीछे दूसरी तस्वीर या वीडियो।"],
["Picture in Picture","ভিডিওর কোণে ছোট আরেকটা ভিডিও।","A second, smaller video in the corner.","वीडियो के कोने में छोटा दूसरा वीडियो।"],
["Split Screen","দুটো ভিডিও পাশাপাশি বা ওপরে-নিচে।","Two videos side by side, or one above the other.","दो वीडियो अगल-बगल या ऊपर-नीचे।"],
["Video Collage","অনেকগুলো ক্লিপ এক পর্দায় একসঙ্গে।","Several clips playing together on one screen.","कई क्लिप एक स्क्रीन पर एक साथ।"],
["Boomerang Maker","সামনে-পেছনে চলা ছোট লুপ ক্লিপ।","A short clip that plays forwards, then backwards.","आगे-पीछे चलती छोटी लूप क्लिप।"],
["Time-lapse Maker","লম্বা ভিডিও দ্রুতগতির টাইম-ল্যাপস করা।","Turn a long video into a fast time-lapse.","लंबे वीडियो को तेज़ टाइम-लैप्स बनाना।"],
["Beat Sync Editor","গানের তাল ধরে ক্লিপ কাটা।","Cut clips on the beat of the music.","गाने की ताल पर क्लिप काटना।"],
["Auto Captions","কথা শুনে নিজে থেকে সাবটাইটেল বসানো।","Captions written and placed from the speech itself.","बात सुनकर अपने-आप सबटाइटल लगाना।","ai"],
["Zoom Effect","ক্লিপে ধীরে ধীরে জুম ইন বা জুম আউট।","A slow zoom in or out across a clip.","क्लिप में धीरे-धीरे ज़ूम इन या ज़ूम आउट।"],
["Ken Burns Effect","স্থির ছবিতে সিনেমার মতো ধীর গতি।","Slow, cinematic movement across a still photo.","स्थिर तस्वीर में सिनेमा जैसी धीमी गति।"],
["Video Border / Frame","ভিডিওর চারপাশে রঙিন ফ্রেম বা বর্ডার।","A coloured frame or border around a video.","वीडियो के चारों ओर रंगीन फ़्रेम या बॉर्डर।"],
["Rounded Corners","ভিডিওর চার কোণ গোল করা।","Round off the four corners of a video.","वीडियो के चारों कोने गोल करना।"],
["Video Shadow","ভিডিওর পেছনে নরম ছায়া যোগ করা।","A soft shadow behind the video.","वीडियो के पीछे नरम छाया जोड़ना।"],
["Mirror Video","আয়নার মতো বাম-ডান উল্টে দিন।","Flip a video left to right, like a mirror.","आईने की तरह बाएँ-दाएँ पलट दें।","rotate"],
["Tilt-Shift Effect","আসল দৃশ্যকে ছোট মডেলের মতো দেখানো।","Make a real scene look like a tiny model.","असली दृश्य को छोटे मॉडल जैसा दिखाना।"],
["Vignette Effect","কিনারা অন্ধকার করে মাঝখানে চোখ টানা।","Darken the edges so the eye goes to the middle.","किनारे अँधेरे करके नज़र बीच में खींचना।"],
["Slow Zoom Loop","শেষ না হওয়া ধীর জুম লুপ।","A slow zoom that loops without an end.","ख़त्म न होने वाला धीमा ज़ूम लूप।"],
["Glitch Effect","ডিজিটাল গ্লিচ স্টাইলের ঝাঁকুনি লুক।","A digital glitch look with jumps and colour splits.","डिजिटल ग्लिच स्टाइल का झटकेदार लुक।"],
["VHS Effect","পুরনো ক্যাসেটের দাগ আর রঙের লুক।","The marks and colours of an old cassette.","पुरानी कैसेट के दाग और रंगों का लुक।"],
["Film Grain","সিনেমার ফিল্মের দানা দানা ভাব।","The grain of real cinema film.","सिनेमा फ़िल्म का दानेदार भाव।"],
["Light Leak Overlay","আলোর ঝলক ভিডিওর ওপর দিয়ে যাওয়া।","Flashes of light drifting across the video.","रोशनी की झलक वीडियो के ऊपर से गुज़रना।"],
["Snow / Rain Overlay","ভিডিওতে তুষার বা বৃষ্টি যোগ করা।","Add falling snow or rain to a video.","वीडियो में बर्फ़ या बारिश जोड़ना।"],
["Confetti Overlay","উৎসবের রঙিন কনফেটি ঝরা।","Coloured confetti falling over the clip.","जश्न की रंगीन कन्फ़ेटी गिरना।"],
["Fireworks Overlay","আকাশে আতশবাজির অ্যানিমেশন।","Fireworks going off over your video.","आसमान में आतिशबाज़ी का एनिमेशन।"],
["Heart Animation","ভাসমান হার্টের ভালোবাসার অ্যানিমেশন।","Floating hearts for a romantic clip.","तैरते दिलों का प्यार भरा एनिमेशन।"],
["Subscribe Button Animation","YouTube সাবস্ক্রাইব বাটনের তৈরি অ্যানিমেশন।","A ready-made YouTube subscribe button animation.","YouTube सब्सक्राइब बटन का तैयार एनिमेशन।"],
["Cartoonify Video","আসল ভিডিওকে কার্টুনের মতো করা।","Make a real video look like a cartoon.","असली वीडियो को कार्टून जैसा करना।","ai"],
["Anime Filter","ভিডিও বা ছবিতে অ্যানিমে স্টাইল।","An anime style for a video or a photo.","वीडियो या तस्वीर में एनीमे स्टाइल।","ai"],
["Sketch Effect","পেন্সিল স্কেচের মতো লুক।","A pencil-sketch look.","पेंसिल स्केच जैसा लुक।"],
["Oil Painting Effect","তেলরঙে আঁকা ছবির মতো করা।","Like a picture painted in oils.","तेल-रंग से बनी तस्वीर जैसा करना।"],
["Pixel Art Maker","ছবি বা ক্লিপকে পিক্সেল আর্ট করা।","Turn a picture or clip into pixel art.","तस्वीर या क्लिप को पिक्सेल आर्ट करना।"],
["Neon Effect","অন্ধকারে নিয়ন আলোর রেখা।","Neon lines of light on a dark frame.","अँधेरे में नियॉन रोशनी की लकीरें।"],
["Duotone Effect","শুধু দুটো রঙের স্টাইলিশ লুক।","A stylish look in just two colours.","सिर्फ़ दो रंगों का स्टाइलिश लुक।"],
["HDR Effect","আলো-ছায়া জোরালো HDR লুক।","A punchy HDR look for light and shadow.","रोशनी-छाया का ज़ोरदार HDR लुक।"],
["Night Vision Effect","সবুজ রাতের দৃষ্টির ক্যামেরা লুক।","The green look of a night-vision camera.","हरा नाइट-विज़न कैमरा लुक।"],
["Thermal Effect","তাপীয় ক্যামেরার রঙিন লুক।","The colours of a thermal camera.","थर्मल कैमरे का रंगीन लुक।"]]},
{id:"templates",tools:[
["Lower Third Maker","নাম আর পরিচয়ের প্লেট অ্যানিমেশন।","An animated name plate at the bottom of the screen.","नाम और परिचय की प्लेट का एनिमेशन।"],
["News Ticker Maker","খবরের চ্যানেলের মতো নিচে স্ক্রল লেখা।","Scrolling text along the bottom, like a news channel.","न्यूज़ चैनल की तरह नीचे स्क्रॉल होता लेख।"],
["Breaking News Template","ব্রেকিং নিউজের ফ্রেম আর শিরোনাম।","A breaking-news frame with its headline bar.","ब्रेकिंग न्यूज़ का फ़्रेम और शीर्षक।"],
["Birthday Video Maker","ছবি, গান আর শুভেচ্ছা দিয়ে জন্মদিনের ভিডিও।","A birthday video from photos, a song and a wish.","तस्वीर, गाने और शुभकामना से जन्मदिन का वीडियो।"],
["Wedding Slideshow","বিয়ের ছবির সাজানো স্লাইডশো ভিডিও।","Wedding photos in a dressed-up slideshow.","शादी की तस्वीरों का सजा हुआ स्लाइडशो वीडियो।"],
["Invitation Video Maker","দাওয়াতের তারিখ আর জায়গাসহ ভিডিও কার্ড।","A video invitation with the date and place.","दावत की तारीख़ और जगह के साथ वीडियो कार्ड।"],
["Product Promo Maker","পণ্যের ছবি আর দাম দিয়ে বিজ্ঞাপন ভিডিও।","An ad video from a product photo and its price.","उत्पाद की तस्वीर और दाम से विज्ञापन वीडियो।"],
["Quote Video Maker","উক্তি আর পেছনের ছবি দিয়ে ছোট ভিডিও।","A short video from a quote and a background.","उक्ति और पीछे की तस्वीर से छोटा वीडियो।"],
["Motivational Video Maker","অনুপ্রেরণার লেখা আর গানসহ ভিডিও।","Motivational words with music behind them.","प्रेरणा के शब्द और गाने के साथ वीडियो।"],
["Status Video Maker","WhatsApp স্ট্যাটাসের মাপে তৈরি ভিডিও।","A video made to WhatsApp status size.","WhatsApp स्टेटस के माप में तैयार वीडियो।"],
["Lyrics Video Maker","গানের লেখা লাইন ধরে ভিডিওতে দেখানো।","Song lyrics shown line by line over a video.","गाने के शब्द लाइन-दर-लाइन वीडियो में दिखाना।"],
["Countdown Timer Video","৫, ১০ বা ৩০ সেকেন্ডের টাইমার ভিডিও।","A 5, 10 or 30 second countdown video.","5, 10 या 30 सेकंड का टाइमर वीडियो।"]]},
{id:"design",tools:[
["Reels Cover Maker","Instagram Reels-এর কভার ছবি সাজানো।","Design a cover picture for an Instagram Reel.","Instagram Reels की कवर तस्वीर सजाना।"],
["Story Maker","9:16 স্টোরির ডিজাইন, লেখা আর স্টিকারসহ।","A 9:16 story design with text and stickers.","9:16 स्टोरी का डिज़ाइन, लेख और स्टिकर के साथ।"],
["DP Maker","প্রোফাইল ছবিতে ফ্রেম আর লেখা বসানো।","A frame and words around a profile picture.","प्रोफ़ाइल तस्वीर में फ़्रेम और लेख लगाना।"],
["YouTube Banner Maker","চ্যানেলের ব্যানার ঠিক মাপে বানানো।","A channel banner at exactly the right size.","चैनल का बैनर ठीक माप में बनाना।"],
["Logo Maker","নাম আর চিহ্ন দিয়ে সহজ লোগো।","A simple logo from a name and a mark.","नाम और चिह्न से आसान लोगो।"],
["Poster Maker","অনুষ্ঠান বা দোকানের পোস্টার ডিজাইন।","A poster for an event or a shop.","कार्यक्रम या दुकान का पोस्टर डिज़ाइन।"],
["Flyer Maker","ছাপার মতো লিফলেটের কাঠামো।","A leaflet layout ready to print.","छपने लायक़ लीफ़लेट का ढाँचा।"],
["Certificate Maker","নাম আর তারিখ বসিয়ে সার্টিফিকেট।","A certificate with the name and date filled in.","नाम और तारीख़ भरकर सर्टिफ़िकेट।"],
["ID Card Maker","ছবি আর তথ্যসহ পরিচয়পত্রের কার্ড।","An identity card with photo and details.","तस्वीर और जानकारी के साथ पहचान-पत्र।"],
["Resume Maker","সাজানো কাঠামোতে সিভি তৈরি।","A CV in a tidy, ready-made layout.","सजे हुए ढाँचे में सीवी तैयार।"],
["Invoice Generator","পণ্য, পরিমাণ আর মোটসহ বিল।","A bill with items, quantities and the total.","सामान, मात्रा और कुल के साथ बिल।"],
["Receipt Maker","টাকা পাওয়ার রসিদ বানানো।","Make a receipt for money received.","पैसे मिलने की रसीद बनाना।"],
["Business Card Maker","ভিজিটিং কার্ডের ডিজাইন, ছাপার মাপে।","A visiting card design at print size.","विज़िटिंग कार्ड का डिज़ाइन, छपाई के माप में।"],
["Menu Maker","রেস্টুরেন্ট বা চায়ের দোকানের মেনু।","A menu for a restaurant or a tea stall.","रेस्टोरेंट या चाय की दुकान का मेनू।"],
["Price Tag Maker","পণ্যের দামের ট্যাগ একসঙ্গে অনেকগুলো।","Price tags for products, many at a time.","उत्पादों के दाम के टैग, एक साथ कई।"],
["Label Maker","জার, বোতল বা প্যাকেটের লেবেল।","Labels for jars, bottles and packets.","जार, बोतल या पैकेट के लेबल।"],
["Barcode Generator","পণ্যের নম্বর থেকে বারকোড ছবি।","A barcode picture from a product number.","उत्पाद के नंबर से बारकोड तस्वीर।"],
["Signature Maker","হাতে এঁকে বা টাইপ করে ডিজিটাল সই।","A digital signature, drawn or typed.","हाथ से बनाकर या टाइप करके डिजिटल हस्ताक्षर।"],
["Stamp Maker","দোকান বা অফিসের গোল সিলের ডিজাইন।","A round stamp design for a shop or office.","दुकान या दफ़्तर की गोल मुहर का डिज़ाइन।"],
["Favicon Generator","এক ছবি থেকে ওয়েবসাইটের আইকন সব মাপে।","Website icons in every size from one picture.","एक तस्वीर से वेबसाइट के आइकन हर माप में।"],
["App Icon Generator","অ্যাপ আইকন দরকারি সব মাপে একসঙ্গে।","An app icon in all the sizes you need, at once.","ऐप आइकन ज़रूरी हर माप में एक साथ।"],
["OG Image Generator","লিংক শেয়ার করলে দেখানো ছবিটা বানানো।","The picture that shows when a link is shared.","लिंक साझा करने पर दिखने वाली तस्वीर बनाना।"],
["Social Media Size Guide","সব প্ল্যাটফর্মের ছবি আর ভিডিওর মাপের তালিকা।","Picture and video sizes for every platform, in one list.","हर प्लेटफ़ॉर्म की तस्वीर और वीडियो के माप की सूची।"]]},
{id:"image",tools:[
["Background Remover","ছবির ব্যাকগ্রাউন্ড সরিয়ে স্বচ্ছ PNG।","Remove a photo background and keep a clear PNG.","तस्वीर का बैकग्राउंड हटाकर पारदर्शी PNG।","ai"],
["Image Resizer","ছবির মাপ পিক্সেল বা শতকরায় বদলানো।","Change an image size by pixels or percent.","तस्वीर का माप पिक्सेल या प्रतिशत में बदलना।"],
["PNG / JPG Converter","PNG থেকে JPG, JPG থেকে PNG — দুদিকেই।","PNG to JPG and JPG to PNG, both ways.","PNG से JPG, JPG से PNG — दोनों तरफ़।"],
["HEIC to JPG","iPhone-এর HEIC ছবি সবার চলা JPG করা।","Turn iPhone HEIC photos into JPGs that open anywhere.","iPhone की HEIC तस्वीर सबके चलने वाली JPG करना।"],
["Image Upscaler","ছোট ছবি বড় করেও ধারালো রাখা।","Make a small picture bigger and still sharp.","छोटी तस्वीर बड़ी करके भी तीखी रखना।","ai"],
["Image Enhancer","ঝাপসা বা অন্ধকার ছবি পরিষ্কার করা।","Clean up a soft or dark photo.","धुंधली या अँधेरी तस्वीर साफ़ करना।","ai"],
["Old Photo Restorer","পুরনো ছবির দাগ আর ভাঁজ ঠিক করা।","Repair the marks and folds on an old photo.","पुरानी तस्वीर के दाग और सलवट ठीक करना।","ai"],
["Colorize Photo","সাদা-কালো ছবিতে রঙ ফেরানো।","Bring colour back to a black-and-white photo.","काली-सफ़ेद तस्वीर में रंग लौटाना।","ai"],
["Face Swap","এক ছবির মুখ আরেক ছবিতে বসানো।","Put the face from one photo into another.","एक तस्वीर का चेहरा दूसरी में लगाना।","ai"],
["Age Filter","ছবিতে বয়স কম বা বেশি দেখানো।","Look younger or older in a photo.","तस्वीर में उम्र कम या ज़्यादा दिखाना।","ai"],
["Photo to Cartoon","ছবিকে কার্টুন ছবি করা।","Turn a photo into a cartoon.","तस्वीर को कार्टून तस्वीर करना।","ai"],
["Watermark Remover","নিজের ছবির জলছাপ বা দাগ মোছা।","Clean a watermark or mark off your own picture.","अपनी तस्वीर का वॉटरमार्क या दाग मिटाना।","ai"],
["QR Code Generator","লিংক, নম্বর বা লেখা থেকে QR কোড।","A QR code from a link, a number or any text.","लिंक, नंबर या लेख से QR कोड।"],
["Password Generator","শক্তিশালী পাসওয়ার্ড, নিজের নিয়মে।","A strong password, by your own rules.","मज़बूत पासवर्ड, अपने नियमों से।"]]},
{id:"aitext",tools:[
["Video Transcriber","ভিডিওর কথা পুরোটা লেখায় বদলানো।","The whole speech of a video, written out.","वीडियो की पूरी बात लेख में बदलना।","ai"],
["Subtitle Translator","সাবটাইটেল ফাইল অন্য ভাষায় অনুবাদ।","Translate a subtitle file into another language.","सबटाइटल फ़ाइल दूसरी भाषा में अनुवाद।","ai"],
["AI Voiceover","লেখা থেকে স্বাভাবিক গলার ভয়েসওভার।","A natural-sounding voiceover from your text.","लेख से स्वाभाविक गले का वॉइसओवर।","ai"],
["Text to Speech","লেখা পড়ে শোনানো, ব্রাউজারের গলায়।","Have text read aloud in the browser's voice.","लेख पढ़कर सुनाना, ब्राउज़र की आवाज़ में।"],
["Speech to Text","মুখে বললে লেখা হয়ে যাওয়া।","Speak, and watch it turn into text.","बोलने पर लेख बन जाना।","ai"],
["Video Summarizer","লম্বা ভিডিওর ছোট সারাংশ।","A short summary of a long video.","लंबे वीडियो का छोटा सार।","ai"],
["Thumbnail Downloader","YouTube ভিডিওর থাম্বনেইল ছবি নামানো।","Download the thumbnail picture of a YouTube video.","YouTube वीडियो की थंबनेल तस्वीर उतारना।"],
["Hashtag Generator","Reels আর Shorts-এর জন্য হ্যাশট্যাগের তালিকা।","A list of hashtags for Reels and Shorts.","Reels और Shorts के लिए हैशटैग की सूची।"],
["Caption Generator","পোস্টের বিষয় ধরে ক্যাপশনের খসড়া।","Caption drafts from what your post is about.","पोस्ट के विषय से कैप्शन के मसौदे।","ai"],
["Bio Generator","প্রোফাইলের ছোট বায়ো কয়েক রকমে।","A short profile bio, in a few different tones.","प्रोफ़ाइल की छोटी बायो, कई अंदाज़ में।","ai"],
["3D Text Maker","ত্রিমাত্রিক লেখার ছবি বানানো।","Make a picture of three-dimensional text.","त्रि-आयामी लेख की तस्वीर बनाना।"],
["Neon Text Maker","অন্ধকারে জ্বলা নিয়ন লেখা।","Neon writing glowing in the dark.","अँधेरे में जलता नियॉन लेख।"],
["Gradient Text","এক রঙ থেকে আরেক রঙে ঢালু লেখা।","Text that shades from one colour to another.","एक रंग से दूसरे रंग में ढलता लेख।"],
["Calligraphy Maker","ক্যালিগ্রাফি ধাঁচের সুন্দর হরফে লেখা।","Writing in a calligraphy style.","कैलीग्राफ़ी अंदाज़ के सुंदर अक्षरों में लेख।"],
["Signature Text","হাতে সই করার মতো লেখার স্টাইল।","Text that looks like a handwritten signature.","हाथ के हस्ताक्षर जैसा लेख का स्टाइल।"],
["Stylish Name Generator","গেম আর প্রোফাইলের স্টাইলিশ নাম।","Stylish names for games and profiles.","गेम और प्रोफ़ाइल के स्टाइलिश नाम।"],
["Fancy Font Generator","এক লেখা অনেক রকম ফ্যান্সি হরফে।","One line of text in many fancy alphabets.","एक लेख कई तरह के फ़ैंसी अक्षरों में।"],
["Text Repeater","একই লেখা যতবার চান বারবার।","The same text repeated as many times as you like.","वही लेख जितनी बार चाहें बार-बार।"],
["Case Converter","বড় হরফ, ছোট হরফ, শিরোনামের ধাঁচ।","Upper case, lower case, title case and more.","बड़े अक्षर, छोटे अक्षर, शीर्षक का अंदाज़।"],
["Lorem Ipsum Generator","ডিজাইনের জন্য ডেমো লেখা।","Placeholder text for a design.","डिज़ाइन के लिए डेमो लेख।"],
["Bangla Font Converter","বিজয় লেখা ইউনিকোডে, ইউনিকোড বিজয়ে।","Bijoy text to Unicode, and Unicode back to Bijoy.","बिजॉय लेख यूनिकोड में, यूनिकोड बिजॉय में।"],
["Banglish to Bangla","ইংরেজি হরফে লিখলেই বাংলা হরফ।","Type in English letters, get Bengali script.","अंग्रेज़ी अक्षरों में लिखते ही बांग्ला अक्षर।"],
["Hindi Typing Tool","ব্রাউজারেই হিন্দি লেখার কিবোর্ড।","A Hindi keyboard right in the browser.","ब्राउज़र में ही हिन्दी लिखने का कीबोर्ड।"],
["Urdu Keyboard","উর্দু হরফে লেখার অনলাইন কিবোর্ড।","An online keyboard for Urdu script.","उर्दू अक्षरों में लिखने का ऑनलाइन कीबोर्ड।"],
["Translator","বাংলা, ইংরেজি, হিন্দিসহ ভাষা অনুবাদ।","Translate between Bengali, English, Hindi and more.","बांग्ला, अंग्रेज़ी, हिन्दी समेत भाषा अनुवाद।","ai"],
["Dictionary","শব্দের অর্থ, উচ্চারণ আর উদাহরণ।","Word meanings, pronunciation and examples.","शब्द का अर्थ, उच्चारण और उदाहरण।"],
["Grammar Checker","লেখার ব্যাকরণ আর বানান যাচাই।","Check the grammar and spelling of a text.","लेख का व्याकरण और वर्तनी जाँचना।","ai"],
["Paraphrasing Tool","একই কথা ঘুরিয়ে অন্য ভাষায় বলা।","Say the same thing in different words.","वही बात घुमाकर दूसरे शब्दों में कहना।","ai"],
["Plagiarism Checker","লেখা অন্য কোথাও আছে কি না যাচাই।","Check whether a text appears somewhere else.","लेख कहीं और है या नहीं, यह जाँचना।","ai"],
["Essay Generator","বিষয় ধরে রচনার খসড়া তৈরি।","A draft essay from a topic.","विषय से निबंध का मसौदा तैयार।","ai"]]},
{id:"utility",tools:[
["PDF to Image","PDF-এর প্রতিটি পেজ ছবি করা।","Every page of a PDF as a picture.","PDF का हर पेज तस्वीर करना।"],
["Image to PDF","কয়েকটা ছবি সাজিয়ে একটা PDF।","Several pictures arranged into one PDF.","कई तस्वीरें सजाकर एक PDF।"],
["PDF Compressor","PDF ফাইল ছোট করে পাঠানোর মতো করা।","Shrink a PDF so it is easy to send.","PDF फ़ाइल छोटी करके भेजने लायक़ करना।"],
["Word Counter","শব্দ, হরফ আর লাইন গোনা।","Count words, characters and lines.","शब्द, अक्षर और लाइन गिनना।"],
["Age Calculator","জন্মতারিখ থেকে ঠিক বয়স।","Exact age from a date of birth.","जन्म-तारीख़ से ठीक उम्र।"],
["EMI Calculator","ঋণের মাসিক কিস্তির হিসাব।","The monthly instalment on a loan.","ऋण की मासिक किश्त का हिसाब।"],
["Percentage Calculator","শতকরা, বাড়া-কমা আর নম্বরের হিসাব।","Percents, rises, falls and marks.","प्रतिशत, बढ़त-घटत और नंबरों का हिसाब।"],
["BMI Calculator","উচ্চতা আর ওজন থেকে শরীরের সূচক।","Body mass index from height and weight.","क़द और वज़न से शरीर का सूचक।"],
["Date Calculator","দুটো তারিখের মাঝের দিন গোনা।","The days between two dates.","दो तारीख़ों के बीच के दिन गिनना।"],
["Loan Calculator","সুদসহ ঋণের পুরো হিসাব।","A loan worked out in full, interest included.","ब्याज समेत ऋण का पूरा हिसाब।"],
["SIP Calculator","মাসিক বিনিয়োগে কত জমবে তার হিসাব।","What a monthly investment grows to.","मासिक निवेश से कितना जमा होगा, इसका हिसाब।"],
["GST Calculator","দামের সঙ্গে বা ভেতরে GST-এর হিসাব।","GST added to a price, or taken out of it.","दाम के साथ या अंदर GST का हिसाब।"],
["Discount Calculator","ছাড়ের পর দাম কত দাঁড়ায়।","What a price comes to after a discount.","छूट के बाद दाम कितना रहता है।"],
["Scientific Calculator","ত্রিকোণমিতি, লগসহ পুরো ক্যালকুলেটর।","A full calculator with trigonometry and logs.","त्रिकोणमिति, लॉग समेत पूरा कैलकुलेटर।"],
["Unit Converter","দৈর্ঘ্য, ওজন, তাপসহ মাপ বদলানো।","Length, weight, temperature and other units.","लंबाई, वज़न, ताप समेत माप बदलना।"],
["Currency Converter","টাকা, ডলারসহ মুদ্রা বদলের হিসাব।","Rupees, dollars and other currencies converted.","रुपया, डॉलर समेत मुद्रा बदलने का हिसाब।"],
["Time Zone Converter","এক দেশের সময় আরেক দেশে কত।","What a time in one country is in another.","एक देश का समय दूसरे देश में कितना।"],
["Color Picker","ছবি থেকে রঙের কোড বের করা।","Pick the colour code out of a picture.","तस्वीर से रंग का कोड निकालना।"],
["JSON Formatter","JSON সাজানো, যাচাই আর ছোট করা।","Tidy, check and shrink JSON.","JSON सजाना, जाँचना और छोटा करना।"],
["URL Shortener","লম্বা লিংক ছোট করে শেয়ার করা।","Shorten a long link for sharing.","लंबा लिंक छोटा करके साझा करना।"],
["Video Metadata Viewer","ভিডিওর মাপ, কোডেক আর ভেতরের তথ্য।","A video's size, codec and inner details.","वीडियो का माप, कोडेक और अंदर की जानकारी।"],
["Remove Metadata","ভিডিওর গোপন তথ্য মুছে ফেলা।","Wipe the hidden details out of a video.","वीडियो की छिपी जानकारी मिटाना।"],
["Video Bitrate Calculator","মাপ আর মান ধরে বিটরেটের হিসাব।","Bitrate worked out from size and quality.","माप और गुणवत्ता से बिटरेट का हिसाब।"],
["Aspect Ratio Calculator","16:9, 9:16 — অনুপাত ধরে মাপ।","Sizes from a ratio — 16:9, 9:16 and the rest.","16:9, 9:16 — अनुपात से माप।"],
["YouTube Title Generator","ভিডিওর বিষয় ধরে শিরোনামের আইডিয়া।","Title ideas from what your video is about.","वीडियो के विषय से शीर्षक के विचार।"],
["Script Timer","স্ক্রিপ্ট পড়তে কতক্ষণ লাগবে তার হিসাব।","How long a script takes to read aloud.","स्क्रिप्ट पढ़ने में कितना समय लगेगा, इसका हिसाब।"],
["Teleprompter","ক্যামেরার সামনে পড়ার জন্য চলা লেখা।","Scrolling text to read in front of the camera.","कैमरे के सामने पढ़ने के लिए चलता लेख।"],
["Audio Sync","শব্দ আর ভিডিওর এগিয়ে-পিছিয়ে থাকা মেলানো।","Line the sound back up with the picture.","आवाज़ और वीडियो का आगे-पीछे होना मिलाना।"],
["Video Screenshot","ভিডিওর ফ্রেম ছবি হিসেবে বের করে নিন।","Take the frames of a video out as pictures.","वीडियो के फ़्रेम तस्वीर के रूप में निकाल लें।","frames"],
["Animated Text Maker","নড়াচড়া করা লেখার ছোট ক্লিপ।","A short clip of text in motion.","हिलते-डुलते लेख की छोटी क्लिप।"]]}
];
var dirQuery="", dirStatus="all";
function dirCounts(){
  var planned=0, ai=0;
  DIR_NICHES.forEach(function(c){ c.tools.forEach(function(x){
    if(x[4]==="ai"){ ai++; planned++; } else if(!x[4]) planned++;
  }); });
  return {live:TOOL_DEFS.length, planned:planned, ai:ai, niches:DIR_NICHES.length};
}
function dirBannerHtml(){
  var u=dirUi(), c=dirCounts();
  return '<div class="dir-banner"><div><h3>'+esc(seoFill(u.bannerT,{n:num(c.planned)}))+'</h3>' +
    '<p>'+esc(u.bannerP)+'</p></div>' +
    '<a href="'+pageUrl("all-tools")+'">'+esc(u.bannerB) +
    '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a></div>';
}
function dirBadge(u, status){
  return '<span class="badge '+status+'"><i aria-hidden="true"></i>' +
    esc(status==="available" ? u.bAvailable : status==="ai" ? u.bAi : u.bSoon)+'</span>';
}
function dirLiveCard(u, d){
  var search=[d.id];
  ["bn","en","hi"].forEach(function(l){
    if(TT[l][d.id+"Name"]) search.push(TT[l][d.id+"Name"]);
    if(TT[l][d.id+"Short"]) search.push(TT[l][d.id+"Short"]);
  });
  return '<a class="tool-card dir-card" href="'+pageUrl(d.id)+'" data-tool="'+d.id+'" data-status="available"' +
    ' data-search="'+esc(search.join(" ").toLowerCase())+'">' +
    '<span class="top"><span class="ic" aria-hidden="true">'+TOOL_ICONS[d.id]+'</span>'+dirBadge(u,"available")+'</span>' +
    '<h3>'+esc(tt(d.id+"Name"))+'</h3><p>'+esc(tt(d.id+"Short"))+'</p>' +
    '<span class="tags">'+d.tags.map(function(x){ return '<span>'+esc(x)+'</span>'; }).join("")+'</span></a>';
}
function dirCard(u, niche, x){
  var status=x[4]==="ai" ? "ai" : x[4] ? "available" : "soon";
  var desc=x[{bn:1,en:2,hi:3}[LANG]||1]||x[1];
  var inner='<span class="top"><span class="ic" aria-hidden="true">'+dirIcon(x[0],niche)+'</span>' +
    dirBadge(u,status)+'</span><h3>'+esc(x[0])+'</h3><p>'+esc(desc)+'</p>';
  var attrs=' class="tool-card dir-card is-'+status+'" data-status="'+status+'"' +
    ' data-search="'+esc(x.slice(0,4).join(" ").toLowerCase())+'"';
  return status==="available"
    ? '<a'+attrs+' href="'+pageUrl(x[4])+'">'+inner+'</a>'
    : '<article'+attrs+'>'+inner+'</article>';
}
function dirSectHead(u, id, title, desc, n){
  return '<div class="dir-sect-head"><div class="t"><span class="ic" aria-hidden="true">' +
    dirSvg(DIR_ICONS[DIR_NICHE_ICON[id]])+'</span><div><h2>'+esc(title)+'</h2><p>'+esc(desc)+'</p></div></div>' +
    '<span class="tools-count">'+esc(seoFill(u.toolsN,{n:num(n)}))+'</span></div>';
}
function renderAllTools(){
  var page=$("page-all-tools"); if(!page) return;
  var u=dirUi(), c=dirCounts();
  var stats=[[c.live,u.stLive,"var(--good)"],[c.planned,u.stPlanned,"var(--accent)"],
             [c.ai,u.stAi,"#7a68c4"],[c.niches,u.stNiches,"var(--teal)"]];
  var jumps=[["live",u.liveT]].concat(DIR_NICHES.map(function(x){ return [x.id,u.niches[x.id][0]]; }));
  page.innerHTML=
    '<div class="dir-head"><h1>'+esc(u.title)+'</h1><p>'+esc(seoFill(u.sub,{live:num(c.live)}))+'</p></div>' +
    '<div class="dir-stats">'+stats.map(function(s){
      return '<div class="dir-stat" style="--dot:'+s[2]+'"><i aria-hidden="true"></i>' +
        '<div><b>'+esc(num(s[0]))+'</b><span>'+esc(s[1])+'</span></div></div>';
    }).join("")+'</div>' +
    '<div class="dir-controls"><div class="dir-search">' +
      '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20.5 20.5-4.6-4.6"/></svg>' +
      '<label class="sr" for="dir-q">'+esc(u.searchL)+'</label>' +
      '<input id="dir-q" type="search" autocomplete="off" placeholder="'+esc(u.searchP)+'" value="'+esc(dirQuery)+'"></div>' +
      '<div class="dir-row" role="group" aria-label="'+esc(u.statusL)+'"><span class="lbl">'+esc(u.statusL)+'</span>' +
      [["all",u.fAll],["available",u.fAvailable],["soon",u.fSoon],["ai",u.fAi]].map(function(f){
        return '<button class="chip" data-dir-status="'+f[0]+'" aria-pressed="'+(dirStatus===f[0])+'">'+esc(f[1])+'</button>';
      }).join("")+'</div>' +
      '<div class="dir-row dir-jump"><span class="lbl">'+esc(u.jumpL)+'</span>' +
      jumps.map(function(j){
        return '<button class="chip" data-niche="'+j[0]+'" data-dir-jump="'+j[0]+'">'+esc(j[1])+'</button>';
      }).join("")+'</div>' +
      '<p class="dir-showing" id="dir-showing" aria-live="polite"></p></div>' +
    '<section class="dir-sect" id="dir-live" data-niche="live">' +
      dirSectHead(u,"live",u.liveT,u.liveD,c.live) +
      '<div class="tool-grid">'+TOOL_DEFS.map(function(d){ return dirLiveCard(u,d); }).join("")+'</div></section>' +
    DIR_NICHES.map(function(x){
      return '<section class="dir-sect" id="dir-'+x.id+'" data-niche="'+x.id+'">' +
        dirSectHead(u,x.id,u.niches[x.id][0],u.niches[x.id][1],x.tools.length) +
        '<div class="tool-grid">'+x.tools.map(function(t){ return dirCard(u,x.id,t); }).join("")+'</div></section>';
    }).join("") +
    '<div class="dir-empty" id="dir-empty" hidden><h2>'+esc(u.emptyT)+'</h2><p>'+esc(u.emptyP)+'</p>' +
      '<button class="btn btn-primary" id="dir-clear">'+esc(u.clear)+'</button></div>';
  $("dir-q").addEventListener("input",function(){ dirQuery=this.value; applyDirFilter(); });
  $$("[data-dir-status]",page).forEach(function(b){
    b.addEventListener("click",function(){
      dirStatus=b.dataset.dirStatus;
      $$("[data-dir-status]",page).forEach(function(x){
        x.setAttribute("aria-pressed", x===b ? "true" : "false");
      });
      applyDirFilter();
    });
  });
  $$("[data-dir-jump]",page).forEach(function(b){
    b.addEventListener("click",function(){
      var sect=$("dir-"+b.dataset.dirJump); if(!sect) return;
      if(sect.hidden) clearDirFilters();
      sect.scrollIntoView({behavior:"smooth",block:"start"});
    });
  });
  $("dir-clear").addEventListener("click",clearDirFilters);
  applyDirFilter();
}
function clearDirFilters(){
  dirQuery=""; dirStatus="all";
  var q=$("dir-q"); if(q) q.value="";
  $$("[data-dir-status]").forEach(function(x){
    x.setAttribute("aria-pressed", x.dataset.dirStatus==="all" ? "true" : "false");
  });
  applyDirFilter();
}
function applyDirFilter(){
  var page=$("page-all-tools"); if(!page) return;
  var words=dirQuery.trim().toLowerCase().split(/\s+/).filter(Boolean);
  var visible=0;
  $$(".dir-sect",page).forEach(function(sect){
    var here=0;
    $$(".dir-card",sect).forEach(function(card){
      var ok=(dirStatus==="all" || card.dataset.status===dirStatus) &&
        words.every(function(w){ return card.dataset.search.indexOf(w)>=0; });
      card.hidden=!ok;
      if(ok) here++;
    });
    sect.hidden=here===0;
    visible+=here;
  });
  var sh=$("dir-showing");
  if(sh) sh.textContent=seoFill(dirUi().showing,{n:num(visible)});
  var em=$("dir-empty");
  if(em) em.hidden=visible>0;
}

collectI18n();
syncTheme();
initTools();
$("lang").addEventListener("change",function(){ applyLanguage(this.value); });
var initHash=location.hash.replace("#","");
go((initHash==="results"||initHash==="download") ? initHash
   : (window.CLIPFORGE_PAGE || (PAGES.indexOf(initHash)>=0 ? initHash : pageFromPath())), false);
})();
