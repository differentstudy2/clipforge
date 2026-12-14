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
footDesc:"34 free online video tools — split, merge, compress, GIF, convert formats, 9:16 blur background and more. Everything runs in your browser; your file is never uploaded to a server.",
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
footDesc:"34 फ़्री ऑनलाइन वीडियो टूल — काटना, जोड़ना, कंप्रेस, GIF, फ़ॉर्मैट बदलना, 9:16 ब्लर बैकग्राउंड और बहुत कुछ। सब काम आपके ब्राउज़र में होता है, फ़ाइल सर्वर पर अपलोड नहीं होती।",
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
var PAGES=["home","split","compress","gif","audio","convert","merge","vertical","soundtrack","watermark","rotate","volume","loop","reverse","fade","frames","trim","crop","resize","mute","text","thumbnail","slideshow","screen","webcam","voice","mp4mp3","movmp4","webmmp4","gifmp4","compressmp4","speed","addmusic","subtitles","imgcompress","all-tools","results","download","guide","about","privacy","terms","contact","disclaimer","cookies"];
var PAGE_SLUGS={"home":"","split":"video-splitter","compress":"video-compressor","gif":"gif-maker","audio":"audio-cutter","convert":"format-converter","merge":"video-merge","vertical":"blur-background","soundtrack":"replace-audio","watermark":"watermark","rotate":"rotate-flip","volume":"volume-adjust","loop":"video-loop","reverse":"reverse-video","fade":"fade-in-out","frames":"frame-extractor","trim":"video-trimmer","crop":"crop-video","resize":"resize-video","mute":"mute-video","text":"add-text","thumbnail":"thumbnail-maker","slideshow":"slideshow-maker","screen":"screen-recorder","webcam":"webcam-recorder","voice":"voice-changer","mp4mp3":"mp4-to-mp3","movmp4":"mov-to-mp4","webmmp4":"webm-to-mp4","gifmp4":"gif-to-mp4","compressmp4":"compress-mp4","speed":"video-speed-changer","addmusic":"add-music-to-video","subtitles":"add-subtitles","imgcompress":"image-compressor","all-tools":"all-tools","guide":"guide","about":"about","privacy":"privacy-policy","terms":"terms-of-service","contact":"contact","disclaimer":"disclaimer","cookies":"cookie-policy"};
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
  if(def.accept==="gif") return "image/gif,.gif";
  if(def.accept==="image") return "image/*,.jpg,.jpeg,.png,.webp,.gif,.bmp";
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
  if(id==="gifmp4" && st.preview)
    media='<img src="'+st.url+'" alt="" />';
  else if(st.preview && st.media==="video")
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
  if(typeof zSpecial==="function" && zSpecial(id)) return renderImgCompressPage();
  var def=toolDef(id), st=toolState[id], page=$("page-"+id);
  if(!page) return;
  var head=toolHero(id) +
    '<input type="file" id="'+id+'-file" accept="'+toolAcceptAttr(def)+'" class="sr" aria-label="'+esc(tt(id+"Name"))+'" />';
  var body;
  if(!st.file){
    body='<div class="drop" id="'+id+'-drop">' +
      '<div class="ic"><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 16V5"/><path d="m7 9.5 5-5 5 5"/><path d="M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3"/></svg></div>' +
      '<h2>'+esc(tt(def.accept==="gif" ? "dropGif" : def.accept==="video" ? "dropVideo" : "dropMedia"))+'</h2>' +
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
  if(typeof zSpecial==="function" && zSpecial(id)) return updateImgCompressUi();
  var st=toolState[id];
  if(!st.file || !$(id+"-summary")) return;
  var r=toolRange(st), summary="";
  if(id==="compress" || id==="compressmp4"){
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
      st[k]=["res","gifWidth","fps","bitrate","vsize","blurAmt","musicVol","origVol","vol","loopTimes","loopTarget","revRes","fadeIn","fadeOut","frameEvery","frameWidth","resizeSize","voiceSpeed","gifLoop","speedVal","imgWidth"].indexOf(k)>=0 ? +b.dataset.value : b.dataset.value;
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
  var media = (id==="gifmp4" && ext==="gif") ? "video"
            : VIDEO_EXTS.indexOf(ext)>=0 ? "video"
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
  if(id==="gifmp4"){
    var gimg=new Image();
    gimg.onload=function(){
      if(st.url) URL.revokeObjectURL(st.url);
      if(st.result) URL.revokeObjectURL(st.result.url);
      st.file=file; st.url=url; st.ext="gif"; st.media="video";
      st.duration=0; st.width=gimg.naturalWidth; st.height=gimg.naturalHeight;
      st.preview=true; st.result=null; st.error=null; st.invalid="";
      st.progress=null; st.start=0; st.end=null;
      renderToolPage(id);
    };
    gimg.onerror=function(){
      URL.revokeObjectURL(url);
      st.invalid="zGifNeed";
      if(!st.file) renderToolPage(id);
      else{ st.error={msg:tt("zGifNeed"), log:""}; renderToolError(id); }
    };
    gimg.src=url;
    return;
  }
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
  if(id==="imgcompress") return runImgCompress();
  var st=toolState[id];
  if(state.running || !st.file || toolValidation(id, st)) return;
  var inName="tool_in."+st.ext;
  var job=toolJob(id, st, inName, "tool_out."+
    (id==="gif" ? "gif" : id==="audio" || id==="mp4mp3" || ((id==="volume" || id==="voice") && st.media==="audio") ? "mp3"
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
  if(x.tool==="compress" || x.tool==="compressmp4" || x.tool==="imgcompress"){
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
  if(id==="compress" || id==="compressmp4" || id==="imgcompress"){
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
  toolsSub:"স্প্লিটের পাশাপাশি কমপ্রেস, GIF, জোড়া দেওয়া, 9:16 ব্লার, গান বদল, ওয়াটারমার্ক, লুপ, রিভার্সসহ মোট ৩৪টা টুল — সবই ফ্রি, ব্রাউজারেই, ফাইল আপলোড ছাড়া।",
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
  toolsSub:"Alongside the splitter: compress, GIF, merge, 9:16 blur, replace audio, watermark, loop, reverse and more — 34 tools in all, free, in your browser, with no upload.",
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
  toolsSub:"स्प्लिटर के साथ कंप्रेस, GIF, जोड़ना, 9:16 ब्लर, गाना बदलना, वॉटरमार्क, लूप, रिवर्स समेत कुल 34 टूल — सब फ़्री, ब्राउज़र में ही, बिना अपलोड।",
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
  if(typeof zIs==="function" && zIs(id)) return zValidation(id, st);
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
  if(typeof zIs==="function" && zIs(id)) return zSummary(id, st);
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
  if(typeof zIs==="function" && zIs(x.tool)) return zMeta(x);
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
  if(typeof zIs==="function" && zIs(id)) return zSync(id, st);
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
  if(typeof zIs==="function" && zIs(id)) return zBind(id, page, st);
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
  if(typeof zIs==="function" && zIs(id)) return zJob(id, st, inName, outName);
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
function xToolHead(id, inputHtml){ return toolHero(id)+inputHtml; }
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
  toolsSub:"স্প্লিট, ট্রিম, ক্রপ, রিসাইজ, কমপ্রেস, GIF, থাম্বনেইল, স্লাইডশো, স্ক্রিন ও ওয়েবক্যাম রেকর্ডারসহ মোট ৩৪টা টুল — সবই ফ্রি, ব্রাউজারেই, ফাইল আপলোড ছাড়া।",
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
  toolsSub:"34 tools in all — split, trim, crop, resize, compress, GIF, thumbnails, slideshows, screen and webcam recording and more. Free, in your browser, with no upload.",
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
  toolsSub:"स्प्लिट, ट्रिम, क्रॉप, रीसाइज़, कंप्रेस, GIF, थंबनेल, स्लाइडशो, स्क्रीन व वेबकैम रिकॉर्डर समेत कुल 34 टूल — सब फ़्री, ब्राउज़र में ही, बिना अपलोड।",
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
 toolsN:"৩৪টি ফ্রি টুল",megaSub:"সব টুল ব্রাউজারেই চলে — আপলোড ছাড়া, অ্যাকাউন্ট ছাড়া",
 about:"{name} সম্পর্কে",feats:"যা যা পাবেন",faq:"সাধারণ প্রশ্ন",related:"আরও কাজের টুল",
 priv:"ফাইল সার্ভারে আপলোড হয় না — সব কাজ আপনার ডিভাইসের ব্রাউজারেই",
 freeQ:"{name} কি সত্যিই ফ্রি?",freeA:"হ্যাঁ, সম্পূর্ণ ফ্রি। অ্যাকাউন্ট, সাইন-আপ বা ওয়াটারমার্ক নেই, আর কতবার ব্যবহার করবেন তারও সীমা নেই।",
 upQ:"আমার ফাইল কি সার্ভারে আপলোড হয়?",upA:"না। FFmpeg ইঞ্জিনটা WebAssembly হিসেবে আপনার ব্রাউজারেই চলে, তাই ভিডিও বা অডিও ডিভাইস ছেড়ে কোথাও যায় না। ব্যক্তিগত ফাইলেও নিশ্চিন্তে কাজ করা যায়।",
 fmtQ:"কোন কোন ফরম্যাট চলবে?",fmtA:"{fmts} — এই ফরম্যাটগুলো সরাসরি চলবে। ফোনে তোলা MP4 বা MOV-ই সাধারণত সবচেয়ে দ্রুত কাজ করে।",
 splitStep2:"ডিউরেশন বা অংশের সংখ্যা, শব্দসহ নাকি শব্দ ছাড়া, দ্রুত কপি নাকি নির্ভুল কাট — সব ঠিক করে নিন।",
 badges:["৩৪টি ফ্রি টুল","আপলোড ছাড়া","অ্যাকাউন্ট লাগে না"]},
en:{brand:"ClipForge",home:"Home",cats:{cut:"Cut & Join",size:"Size & Format",social:"Reels & Social",sound:"Sound",effects:"Effects",create:"Create & Record"},
 catDesc:{cut:"Split clips apart, join them, pull out short pieces",size:"Smaller files, crop, resize and formats",social:"For Reels, Shorts and social posts",sound:"Music, volume, mute and voices",effects:"Rotate, loop, reverse and fade",create:"Thumbnails, slideshows and recording"},footCount:"{n} tools",
 toolsN:"34 free tools",megaSub:"Every tool runs in your browser — no upload, no account",
 about:"About the {name}",feats:"What you get",faq:"Frequently asked questions",related:"More useful tools",
 priv:"Nothing is uploaded — all processing happens in your browser",
 freeQ:"Is the {name} really free?",freeA:"Yes, completely free. No account, no sign-up, no watermark, and no limit on how many files you process.",
 upQ:"Is my file uploaded to a server?",upA:"No. The FFmpeg engine runs inside your browser as WebAssembly, so your video or audio never leaves your device. Private files stay private.",
 fmtQ:"Which formats are supported?",fmtA:"{fmts} work directly. MP4 or MOV files straight from a phone are usually the fastest.",
 splitStep2:"Pick the part length or number of parts, sound or no sound, fast copy or exact cut.",
 badges:["34 free tools","No upload","No account"]},
hi:{brand:"ClipForge",home:"होम",cats:{cut:"काटना और जोड़ना",size:"साइज़ और फ़ॉर्मैट",social:"Reels और सोशल",sound:"आवाज़",effects:"इफ़ेक्ट",create:"बनाएँ और रिकॉर्ड करें"},
 catDesc:{cut:"क्लिप बाँटना, जोड़ना और छोटे हिस्से निकालना",size:"फ़ाइल छोटी, क्रॉप, रीसाइज़ व फ़ॉर्मैट",social:"Reels, Shorts और सोशल पोस्ट के लिए",sound:"गाना, वॉल्यूम, म्यूट व आवाज़",effects:"घुमाना, लूप, रिवर्स और फ़ेड",create:"थंबनेल, स्लाइडशो और रिकॉर्डिंग"},footCount:"{n} टूल",
 toolsN:"34 फ़्री टूल",megaSub:"हर टूल ब्राउज़र में चलता है — अपलोड नहीं, अकाउंट नहीं",
 about:"{name} के बारे में",feats:"क्या-क्या मिलेगा",faq:"आम सवाल",related:"और काम के टूल",
 priv:"फ़ाइल सर्वर पर अपलोड नहीं होती — सब काम आपके ब्राउज़र में",
 freeQ:"क्या {name} सच में फ़्री है?",freeA:"हाँ, पूरी तरह फ़्री। अकाउंट, साइन-अप या वॉटरमार्क नहीं, और कितनी बार इस्तेमाल करें इसकी भी कोई सीमा नहीं।",
 upQ:"क्या मेरी फ़ाइल सर्वर पर अपलोड होती है?",upA:"नहीं। FFmpeg इंजन WebAssembly के रूप में आपके ब्राउज़र में चलता है, इसलिए वीडियो या ऑडियो डिवाइस से बाहर नहीं जाता।",
 fmtQ:"कौन-से फ़ॉर्मैट चलेंगे?",fmtA:"{fmts} सीधे चलेंगे। फ़ोन से लिया MP4 या MOV आम तौर पर सबसे तेज़ रहता है।",
 splitStep2:"हिस्से की लंबाई या संख्या, आवाज़ के साथ या बिना, तेज़ कॉपी या सटीक कट — सब तय कर लें।",
 badges:["34 फ़्री टूल","अपलोड नहीं","अकाउंट नहीं"]}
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
  /* footer widget area: six section cards covering all 34 tools */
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
  if(sh) sh.innerHTML=toolHero("split");
  var ss=$("split-seo");
  if(ss) ss.innerHTML=seoToolInfo("split");
}

/* ===== tool landing pages (LANDING_LANDING_V1): studio hero, feature
   cards, rich about, 6 FAQs, related tools, CTA — same template for all
   34 tools, content per tool in bn/en/hi. No fake stats or reviews. ===== */
var LAND_UI={
bn:{trust:["সম্পূর্ণ ফ্রি","ফাইল আপলোড হয় না","সাইন-আপ লাগে না","ব্রাউজারেই কাজ করে"],
 why:"কেন {name} ব্যবহার করবেন",whySub:"যা যা পাবেন — কোনো ঝামেলা ছাড়াই, সরাসরি ব্রাউজারে।",
 ctaT:"আরও {n}টি ফ্রি টুল এক জায়গায়",ctaP:"কাটা, জোড়া, কমপ্রেস, কনভার্ট, রেকর্ড — সবই ফ্রি, আপলোড ছাড়া, অ্যাকাউন্ট ছাড়া।",
 ctaB:"সব টুল দেখুন"},
en:{trust:["Completely free","No file upload","No sign-up","Runs in your browser"],
 why:"Why use the {name}",whySub:"Everything you get — straight in your browser, no fuss.",
 ctaT:"{n} more free tools in one place",ctaP:"Cut, join, compress, convert, record — all free, no upload, no account.",
 ctaB:"See all tools"},
hi:{trust:["पूरी तरह फ़्री","फ़ाइल अपलोड नहीं होती","साइन-अप नहीं चाहिए","ब्राउज़र में ही चलता है"],
 why:"{name} क्यों इस्तेमाल करें",whySub:"जो कुछ मिलेगा — सीधे ब्राउज़र में, बिना झंझट।",
 ctaT:"और {n} फ़्री टूल एक ही जगह",ctaP:"काटना, जोड़ना, कंप्रेस, कन्वर्ट, रिकॉर्ड — सब फ़्री, बिना अपलोड, बिना अकाउंट।",
 ctaB:"सारे टूल देखें"}};
var LANDING={"audio":{"bn":[[["গান থেকে পছন্দের অংশ","গানের সেরা অংশটুকু কেটে রিংটোন বা নিজের কাজে ব্যবহার করুন।"],["ভিডিওর শব্দ আলাদা করুন","ভিডিও ফাইল দিলে শুধু তার শব্দটুকু MP3 হয়ে বেরিয়ে আসে।"],["শুরু-শেষ সময় ঠিক করুন","কোন সময় থেকে কোন সময় পর্যন্ত রাখবেন, সেটা নিজেই ঠিক করে দিন।"],["শুনে শুনে নির্ভুল কাট","ফাইল চালিয়ে শুনে ঠিক মুহূর্তটা ধরে সেখান থেকে কাটা যায়।"],["তিন রকম MP3 কোয়ালিটি","128, 192 বা 320 kbps — দরকার অনুযায়ী কোয়ালিটি বেছে নিন।"]],"রিংটোনের জন্য গানের প্রিয় অংশ, লম্বা রেকর্ডিং থেকে দরকারি কয়েক মিনিট, কিংবা ক্লাসের ভিডিও থেকে শুধু ভয়েস — সবই এখানে কেটে MP3 করা যায়। ভয়েস বা কথার জন্য 128 kbps-ই যথেষ্ট, গানের জন্য 192 বা 320 kbps নিলে শব্দ আরও পরিষ্কার থাকবে। তৈরি ফাইলটি পরিষ্কার MP3 হিসেবেই নামবে।",[["রিংটোনের জন্য কোন কোয়ালিটি ভালো?","192 kbps নিলে গানের শব্দ পরিষ্কার থাকবে আর ফাইলও বেশি বড় হবে না; সেরা মান চাইলে 320 kbps নিন।"],["কাটার জায়গাটা ঠিকমতো মিলবে তো?","ফাইলটা চালিয়ে শুনে শুরু ও শেষের সময় ঠিক করতে পারবেন, তাই পছন্দের লাইন বা সুরের ঠিক জায়গা থেকেই কাটা যাবে।"]]],"en":[[["Cut the best of a song","Take the favourite part of a song for a ringtone or your own use."],["Pull sound out of video","Give a video file and only its sound comes out as an MP3."],["Set start and end times","Decide exactly from when to when the piece should run."],["Listen and cut precisely","Play the file and cut at the exact moment you hear."],["Three MP3 quality levels","Choose 128, 192 or 320 kbps depending on what you need."]],"The favourite line of a song for a ringtone, a few useful minutes from a long recording, or just the voice from a class video — all of these can be cut into an MP3 here. For speech, 128 kbps is plenty; for music, 192 or 320 kbps keeps the sound clearer. The result downloads as a clean MP3 file.",[["Which quality is best for a ringtone?","192 kbps keeps the music clear without a big file; choose 320 kbps if you want the best quality."],["Will the cut land in the right place?","You can play the file and set the start and end by ear, so the cut falls exactly on the line or tune you want."]]],"hi":[[["गाने का पसंदीदा हिस्सा","गाने का सबसे अच्छा हिस्सा काटकर रिंगटोन या अपने काम में लगाएँ।"],["वीडियो की आवाज़ अलग करें","वीडियो फ़ाइल देने पर सिर्फ़ उसकी आवाज़ MP3 बनकर निकलती है।"],["शुरू-आख़िर का समय तय करें","किस समय से किस समय तक रखना है, यह खुद तय कर दें।"],["सुन-सुनकर सटीक कट","फ़ाइल चलाकर सुनें और ठीक उसी पल से काटें।"],["तीन तरह की MP3 क्वालिटी","128, 192 या 320 kbps — ज़रूरत के हिसाब से क्वालिटी चुनें।"]],"रिंगटोन के लिए गाने की पसंदीदा लाइन, लंबी रिकॉर्डिंग के काम के कुछ मिनट, या क्लास के वीडियो से सिर्फ़ आवाज़ — सब यहाँ काटकर MP3 किया जा सकता है। बातचीत के लिए 128 kbps काफ़ी है; गाने के लिए 192 या 320 kbps लेने से आवाज़ और साफ़ रहेगी। तैयार फ़ाइल साफ़ MP3 के रूप में उतरेगी।",[["रिंगटोन के लिए कौन-सी क्वालिटी अच्छी है?","192 kbps पर गाना साफ़ रहेगा और फ़ाइल भी ज़्यादा बड़ी नहीं होगी; सबसे अच्छी क्वालिटी चाहिए तो 320 kbps लें।"],["कट ठीक जगह पर लगेगा न?","फ़ाइल चलाकर सुनते हुए शुरू और आख़िर का समय तय कर सकते हैं, इसलिए कट पसंदीदा लाइन या धुन की ठीक जगह से लगेगा।"]]]},"compress":{"bn":[[["চার মাত্রার কমপ্রেশন","হালকা থেকে খুব ছোট পর্যন্ত চারটি মাত্রা থেকে প্রয়োজন অনুযায়ী বেছে নিন।"],["1080p থেকে 360p রেজোলিউশন","ভিডিওর মাপ 1080p, 720p কিংবা আরও ছোট রেজোলিউশনে নামিয়ে আনুন।"],["আগের-পরের মাপের তুলনা","তৈরি হলে আগের ও পরের ফাইলের মাপ পাশাপাশি দেখা যায়।"],["কতটা বাঁচল জানুন","কমপ্রেস করে ঠিক কতটা জায়গা বাঁচল, সেটাও ফলাফলে দেখতে পাবেন।"],["পাঠানো ও আপলোডে সহজ","ছোট ফাইল হোয়াটসঅ্যাপ, মেসেঞ্জার বা ইমেলে পাঠানো এবং আপলোড করা সহজ হয়।"]],"ফোনে তোলা বড় ভিডিও পাঠাতে গিয়ে আটকে গেলে, কিংবা আপলোডে অনেক সময় লাগলে, এই টুল দিয়ে মাপ কমিয়ে নেওয়া যায়। হোয়াটসঅ্যাপ বা মেসেঞ্জারের জন্য 720p আর ভারসাম্যপূর্ণ মাত্রাই সাধারণত যথেষ্ট। মাত্রা যত বেশি হবে ফাইল তত ছোট হবে, তবে কোয়ালিটিও তত কমবে — তাই দরকার অনুযায়ী মাত্রা বাছুন।",[["হোয়াটসঅ্যাপে পাঠাতে কোন সেটিং নেব?","720p রেজোলিউশন আর ভারসাম্যপূর্ণ মাত্রা নিন — ফোনের পর্দায় দেখতে ভালো থাকে, ফাইলও অনেক ছোট হয়ে যায়।"],["রেজোলিউশন কমাব, নাকি কমপ্রেশনের মাত্রা বাড়াব?","বড় পর্দায় দেখানোর হলে রেজোলিউশন রেখে মাত্রা বাড়ান; শুধু ফোনে পাঠানোর হলে 720p বা তার নিচে নামালে ফাইল আরও ছোট হবে।"]]],"en":[[["Four compression levels","Pick from four strengths, from light compression down to a tiny file."],["1080p down to 360p","Bring the video size down through 1080p, 720p or smaller resolutions."],["Before and after comparison","When it is done, the old and new file sizes sit side by side."],["See how much you saved","The result also shows exactly how much space the compression saved."],["Easier sending and uploading","A smaller file is easier to send on WhatsApp, Messenger or email, and faster to upload."]],"When a big phone video will not send, gets stuck in email, or takes too long to upload, this tool shrinks it down. For WhatsApp or Messenger, 720p at the balanced level is usually plenty. The stronger the setting, the smaller the file — and the more quality you give up — so match the level to what the video is for.",[["Which setting should I use for WhatsApp?","Choose 720p with the balanced level — it still looks good on a phone screen and the file becomes much smaller."],["Should I lower resolution or raise compression?","Keep the resolution and raise compression if it will be watched on a big screen; drop to 720p or below for phone-only sharing to get a smaller file."]]],"hi":[[["चार मात्रा का कंप्रेशन","हल्की से बहुत छोटी तक चार मात्राओं में से ज़रूरत के हिसाब से चुनें।"],["1080p से 360p रिज़ॉल्यूशन","वीडियो का माप 1080p, 720p या उससे भी छोटे रिज़ॉल्यूशन तक घटाएँ।"],["पहले-बाद के साइज़ की तुलना","तैयार होने पर पुरानी और नई फ़ाइल का साइज़ साथ-साथ दिखता है।"],["कितना बचा, यह जानें","कंप्रेस करके ठीक कितनी जगह बची, यह भी नतीजे में दिखेगा।"],["भेजना और अपलोड आसान","छोटी फ़ाइल WhatsApp, Messenger या ईमेल से भेजना और अपलोड करना आसान होता है।"]],"फ़ोन का बड़ा वीडियो भेजने में अटक जाए, ईमेल में न जाए, या अपलोड में बहुत समय लगे, तो इस टूल से साइज़ घटा सकते हैं। WhatsApp या Messenger के लिए 720p और संतुलित मात्रा आम तौर पर काफ़ी है। मात्रा जितनी ज़्यादा होगी फ़ाइल उतनी छोटी होगी, पर क्वालिटी भी उतनी घटेगी — इसलिए काम के हिसाब से मात्रा चुनें।",[["WhatsApp पर भेजने के लिए कौन-सी सेटिंग लूँ?","720p रिज़ॉल्यूशन और संतुलित मात्रा लें — फ़ोन की स्क्रीन पर अच्छा दिखेगा और फ़ाइल भी बहुत छोटी हो जाएगी।"],["रिज़ॉल्यूशन घटाऊँ या कंप्रेशन की मात्रा बढ़ाऊँ?","बड़ी स्क्रीन पर दिखाना हो तो रिज़ॉल्यूशन रखकर मात्रा बढ़ाएँ; सिर्फ़ फ़ोन पर भेजना हो तो 720p या नीचे लाने से फ़ाइल और छोटी होगी।"]]]},"convert":{"bn":[[["পাঁচটি ভিডিও ফরম্যাট","MP4, WebM, MKV, MOV ও AVI — এক ভিডিও ফরম্যাট থেকে আরেকটিতে বদলান।"],["ভিডিও থেকে অডিও ফরম্যাট","ভিডিও থেকে MP3, WAV, M4A, OGG বা FLAC অডিও বের করে নিন।"],["ফোনে চলার মতো MP4","WebM বা MKV ফোনে না চললে MP4 করে নিলে সাধারণত সব জায়গায় চলে।"],["সম্ভব হলে দ্রুত কপি","যেখানে সম্ভব, কোয়ালিটি না বদলে দ্রুত কপি করে রূপান্তর হয়।"],["বড় WAV থেকে ছোট MP3","ভারী WAV ফাইলকে ছোট MP3 করে পাঠানো বা রাখা সহজ করুন।"]],"কারও পাঠানো WebM ফোনে চলছে না, MKV এডিটরে খুলছে না, কিংবা ভিডিও থেকে শুধু গানটা দরকার — এসব ক্ষেত্রে ফরম্যাট বদলেই সমাধান হয়। ভিডিও থেকে অডিও ফরম্যাট বেছে নিলে শুধু শব্দটাই থাকবে, ছবি থাকবে না। MKV থেকে MP4 সাধারণত কয়েক সেকেন্ডেই হয়ে যায়, কারণ সেখানে দ্রুত কপি সম্ভব হয়।",[["ভিডিওকে MP3 করলে ছবি কি থাকবে?","না, অডিও ফরম্যাট বেছে নিলে শুধু শব্দটাই থাকবে — গান বা ভয়েস শোনার জন্যই এই রূপান্তর।"],["কোন রূপান্তর সবচেয়ে তাড়াতাড়ি হয়?","যেখানে কোডেক মিলে যায় সেখানে দ্রুত কপি হয়, যেমন MKV থেকে MP4 সাধারণত কয়েক সেকেন্ডেই শেষ হয়; কোডেক না মিললে পুরোটা আবার এনকোড করতে হয়।"]]],"en":[[["Five video formats","Convert between MP4, WebM, MKV, MOV and AVI video formats."],["Video to audio formats","Extract MP3, WAV, M4A, OGG or FLAC audio from a video."],["MP4 that plays anywhere","When WebM or MKV will not play on a phone, MP4 usually works everywhere."],["Fast copy when possible","Where possible, conversion is a fast copy with no quality change."],["Big WAV to small MP3","Turn a heavy WAV file into a small MP3 that is easy to send and store."]],"A WebM someone sent will not play on your phone, an MKV will not open in your editor, or you only want the song from a video — changing the format solves all of these. Picking an audio format for a video keeps only the sound, with no picture. MKV to MP4 usually finishes in seconds because a fast copy is possible there.",[["If I convert a video to MP3, does the picture stay?","No — choosing an audio format keeps only the sound, which is exactly what you want for a song or voice."],["Which conversions finish fastest?","Ones where the codec already fits, like MKV to MP4, usually done in seconds by fast copy; when the codec does not fit, the whole file is re-encoded."]]],"hi":[[["पाँच वीडियो फ़ॉर्मैट","MP4, WebM, MKV, MOV और AVI — एक वीडियो फ़ॉर्मैट से दूसरे में बदलें।"],["वीडियो से ऑडियो फ़ॉर्मैट","वीडियो से MP3, WAV, M4A, OGG या FLAC ऑडियो निकाल लें।"],["फ़ोन पर चलने वाला MP4","WebM या MKV फ़ोन पर न चले तो MP4 करने से आम तौर पर सब जगह चलता है।"],["जहाँ हो सके तेज़ कॉपी","जहाँ संभव हो, क्वालिटी बदले बिना तेज़ कॉपी से रूपांतरण होता है।"],["बड़े WAV से छोटा MP3","भारी WAV फ़ाइल को छोटा MP3 बनाकर भेजना या रखना आसान करें।"]],"किसी का भेजा WebM फ़ोन पर नहीं चल रहा, MKV एडिटर में नहीं खुल रहा, या वीडियो से सिर्फ़ गाना चाहिए — इन सबका हल फ़ॉर्मैट बदलना है। वीडियो से ऑडियो फ़ॉर्मैट चुनने पर सिर्फ़ आवाज़ रहेगी, तस्वीर नहीं। MKV से MP4 आम तौर पर कुछ सेकंड में हो जाता है, क्योंकि वहाँ तेज़ कॉपी संभव है।",[["वीडियो को MP3 करने पर तस्वीर रहेगी?","नहीं, ऑडियो फ़ॉर्मैट चुनने पर सिर्फ़ आवाज़ रहेगी — गाना या वॉइस सुनने के लिए ही यह रूपांतरण है।"],["कौन-सा रूपांतरण सबसे जल्दी होता है?","जहाँ कोडेक मिल जाता है वहाँ तेज़ कॉपी होती है, जैसे MKV से MP4 आम तौर पर कुछ सेकंड में पूरा होता है; कोडेक न मिले तो पूरा फिर एनकोड करना पड़ता है।"]]]},"gif":{"bn":[[["সর্বোচ্চ ২০ সেকেন্ডের ক্লিপ","ভিডিওর পছন্দের সর্বোচ্চ ২০ সেকেন্ডের অংশ থেকে অ্যানিমেটেড GIF বানান।"],["শুরু-শেষ নিজে ঠিক করুন","কোন মুহূর্ত থেকে কোন মুহূর্ত পর্যন্ত GIF হবে, সেটা নিজেই বেছে নিন।"],["চার রকম প্রস্থের পছন্দ","320px, 480px, 640px কিংবা ভিডিওর আসল প্রস্থ — যেকোনোটি নেওয়া যায়।"],["10, 15 বা 24 FPS","কম FPS-এ ফাইল ছোট, বেশি FPS-এ চলন আরও মসৃণ হয়।"],["নিজে থেকেই বারবার চলে","তৈরি GIF নিজে থেকেই লুপ হয়ে চলতে থাকে, চ্যাট বা পোস্টের জন্য তৈরি।"]],"মজার মুহূর্ত, রিঅ্যাকশন বা ছোট্ট কোনো ডেমো বন্ধুদের পাঠাতে, পোস্টে বসাতে কিংবা ওয়েবসাইটে ব্যবহার করতে GIF সবচেয়ে সুবিধাজনক। অংশটা যত ছোট রাখবেন আর FPS যত কম রাখবেন, ফাইলের মাপ তত কম হবে। বেশিরভাগ কাজে 480px প্রস্থ আর 15 FPS-ই ভালো ভারসাম্য দেয়।",[["24 FPS কখন নেব, আর 10 FPS কখন?","দ্রুত নড়াচড়ার দৃশ্যে মসৃণতা চাইলে 24 FPS নিন; সাধারণ রিঅ্যাকশন বা ধীর দৃশ্যে 10 বা 15 FPS-এই ফাইল অনেক ছোট থাকবে।"],["আসল প্রস্থ রাখলে কী হবে?","GIF-টা ভিডিওর আসল প্রস্থেই তৈরি হবে, ফলে ছবি বড় ও স্পষ্ট থাকবে — তবে ফাইলের মাপও বেড়ে যাবে।"]]],"en":[[["Clips up to 20 seconds","Turn a chosen stretch of up to 20 seconds of video into an animated GIF."],["Set the start and end","Pick exactly which moment the GIF begins and ends at."],["Four width choices","Choose 320px, 480px, 640px or keep the video's original width."],["10, 15 or 24 FPS","Fewer frames keep the file small; more frames make the motion smoother."],["Loops by itself","The finished GIF repeats on its own, ready for chats, posts or a website."]],"A GIF is the handy way to share a funny moment, a reaction or a tiny demo in a chat, a post or on a website. The shorter the clip and the fewer the frames per second, the smaller the file. For most uses, 480px wide at 15 FPS gives the best balance of clarity and size.",[["When should I pick 24 FPS over 10?","Use 24 FPS when fast movement needs to look smooth; for ordinary reactions or slow scenes, 10 or 15 FPS keeps the file far smaller."],["What does keeping the original width do?","The GIF is made at the video's own width, so it stays big and clear — but the file size grows with it."]]],"hi":[[["20 सेकंड तक का क्लिप","वीडियो के चुने हुए अधिकतम 20 सेकंड के हिस्से से एनिमेटेड GIF बनाएँ।"],["शुरू-आख़िर खुद तय करें","GIF किस पल से किस पल तक बनेगा, यह खुद चुनें।"],["चार तरह की चौड़ाई","320px, 480px, 640px या वीडियो की असली चौड़ाई — कोई भी ले सकते हैं।"],["10, 15 या 24 FPS","कम FPS पर फ़ाइल छोटी, ज़्यादा FPS पर चलन और मुलायम होता है।"],["अपने आप बार-बार चलता है","तैयार GIF अपने आप लूप में चलता रहता है, चैट या पोस्ट के लिए तैयार।"]],"मज़ेदार पल, रिएक्शन या छोटा डेमो दोस्तों को भेजने, पोस्ट में लगाने या वेबसाइट पर इस्तेमाल करने के लिए GIF सबसे आसान है। हिस्सा जितना छोटा रखेंगे और FPS जितना कम, फ़ाइल का साइज़ उतना कम होगा। ज़्यादातर कामों में 480px चौड़ाई और 15 FPS ही अच्छा संतुलन देता है।",[["24 FPS कब लूँ और 10 FPS कब?","तेज़ हरकत वाले दृश्य में मुलायम चलन चाहिए तो 24 FPS लें; आम रिएक्शन या धीमे दृश्य में 10 या 15 FPS से फ़ाइल बहुत छोटी रहेगी।"],["असली चौड़ाई रखने से क्या होगा?","GIF वीडियो की असली चौड़ाई में बनेगा, तस्वीर बड़ी और साफ़ रहेगी — पर फ़ाइल का साइज़ भी बढ़ जाएगा।"]]]},"merge":{"bn":[[["যত খুশি ক্লিপ জুড়ুন","ক্লিপের সংখ্যায় সীমা নেই — যত খুশি ক্লিপ এক ভিডিওতে জোড়া যায়।"],["নিজের ক্রমে সাজান","ক্লিপগুলো ওপরে-নিচে করে কোনটার পর কোনটা আসবে ঠিক করুন।"],["আলাদা মাপেও জোড়া লাগে","ক্লিপগুলোর মাপ বা ফরম্যাট আলাদা হলেও সব এক মাপে এনে জোড়া হয়।"],["শব্দসহ একটাই MP4","সব ক্লিপের শব্দসহ শেষে একটাই MP4 ফাইল পাওয়া যায়।"],["তিন রকম আউটপুট মাপ","তৈরি ভিডিওর মাপ 1080p, 720p বা 480p থেকে বেছে নিন।"]],"আলাদা আলাদা শুট করা অংশ, স্প্লিট করা টুকরো আবার এক করা, কিংবা ইনট্রোর সঙ্গে মূল ভিডিও জুড়ে দেওয়ার কাজে এই টুলটি লাগে। ক্লিপগুলো যে ক্রমে সাজাবেন, তৈরি ভিডিওতেও সেই ক্রমেই আসবে। বড় পর্দার জন্য 1080p, আর ফাইল ছোট রাখতে 720p বা 480p বেছে নেওয়া যায়।",[["ক্লিপের ক্রম পরে বদলানো যাবে?","হ্যাঁ, জোড়া দেওয়ার আগে ক্লিপগুলো ওপরে-নিচে করে ক্রম যেকোনো সময় বদলে নেওয়া যায়।"],["আউটপুট মাপ কোনটা নেব?","বড় পর্দা বা YouTube-এর জন্য 1080p, ফোনে পাঠানোর জন্য 720p, আর ফাইল সবচেয়ে ছোট রাখতে 480p নিন।"]]],"en":[[["Join unlimited clips into one","There is no limit on clip count — add as many as the video needs."],["Arrange your own order","Move clips up and down to decide what plays after what."],["Mixed sizes join cleanly","Clips of different sizes or formats are brought to one size and joined."],["One MP4 with sound","All the clips and their sound end up in a single MP4 file."],["Three output sizes","Choose 1080p, 720p or 480p for the finished video."]],"This is for separately shot pieces, split parts that need putting back together, or an intro joined to the main video. The clips appear in the finished video in exactly the order you arrange them. Pick 1080p for a big screen, or 720p and 480p when a smaller file matters more.",[["Can I change the clip order afterwards?","Yes — before joining, move the clips up and down to rearrange the order at any time."],["Which output size should I pick?","1080p for a big screen or YouTube, 720p for sending to a phone, and 480p when the smallest file matters most."]]],"hi":[[["जितने चाहें क्लिप जोड़ें","क्लिप की संख्या पर कोई सीमा नहीं — जितने चाहें एक वीडियो में जोड़ें।"],["अपने क्रम में सजाएँ","क्लिप ऊपर-नीचे करके तय करें कि किसके बाद कौन-सा आएगा।"],["अलग साइज़ भी जुड़ते हैं","क्लिप के साइज़ या फ़ॉर्मैट अलग हों तो भी सब एक माप में आकर जुड़ते हैं।"],["आवाज़ समेत एक MP4","सारे क्लिप आवाज़ समेत आख़िर में एक ही MP4 फ़ाइल बनते हैं।"],["तीन तरह का आउटपुट माप","तैयार वीडियो का माप 1080p, 720p या 480p में से चुनें।"]],"अलग-अलग शूट किए हिस्से, बँटे टुकड़े फिर एक करना, या इंट्रो को मुख्य वीडियो से जोड़ना — इन कामों में यह टूल लगता है। क्लिप जिस क्रम में सजाएँगे, तैयार वीडियो में भी उसी क्रम में आएँगे। बड़ी स्क्रीन के लिए 1080p, और फ़ाइल छोटी रखने के लिए 720p या 480p चुन सकते हैं।",[["क्लिप का क्रम बाद में बदला जा सकता है?","हाँ, जोड़ने से पहले क्लिप ऊपर-नीचे करके क्रम कभी भी बदला जा सकता है।"],["आउटपुट माप कौन-सा लूँ?","बड़ी स्क्रीन या YouTube के लिए 1080p, फ़ोन पर भेजने के लिए 720p, और सबसे छोटी फ़ाइल के लिए 480p लें।"]]]},"soundtrack":{"bn":[[["শব্দ পুরোপুরি বদলে ফেলুন","ভিডিওর আসল শব্দ সরিয়ে নিজের গান বা ভয়েসওভার বসান।"],["ব্যাকগ্রাউন্ডে হালকা মিউজিক","আসল শব্দ রেখে তার নিচে হালকা ব্যাকগ্রাউন্ড মিউজিক মিশিয়ে দিন।"],["ছোট গান নিজে লুপ হয়","গান ভিডিওর চেয়ে ছোট হলে নিজে থেকেই বারবার চলে শেষ পর্যন্ত।"],["লম্বা গান মাপে কাটা হয়","গান লম্বা হলে ভিডিওর শেষে ঠিক সেখানেই কেটে যায়।"],["ভলিউম নিজে মিলিয়ে নিন","আসল শব্দ আর নতুন গানের ভলিউম নিজের মতো করে মেলানো যায়।"]],"ভিডিওর পেছনের গোলমাল সরিয়ে পরিষ্কার ভয়েসওভার বসাতে, কিংবা ক্লাস বা অনুষ্ঠানের ভিডিওতে হালকা ব্যাকগ্রাউন্ড মিউজিক যোগ করতে এই টুলটি কাজে লাগে। MP3, WAV, M4A সহ অডিও ফাইল দেওয়া যায়। ছবিটা হুবহু কপি হয় বলে কোয়ালিটি কমে না, আর কাজটাও দ্রুত হয়।",[["ভয়েসওভারের সঙ্গে আসল শব্দও রাখা যাবে?","হ্যাঁ, আসল শব্দ রেখে তার সঙ্গে নতুন অডিও মেশানো যায়, আর দুটোর ভলিউম নিজে মিলিয়ে নেওয়া যায়।"],["গানটা ভিডিওর চেয়ে লম্বা হলে কী হবে?","গানটা ভিডিওর দৈর্ঘ্যেই কেটে যাবে, যাতে ভিডিও শেষ হওয়ার সঙ্গে সঙ্গেই শব্দও শেষ হয়।"]]],"en":[[["Replace the sound completely","Remove the original sound and add your own song or voiceover."],["Quiet background music mix","Keep the original sound and mix soft background music underneath it."],["Short music loops itself","If the song is shorter than the video, it repeats by itself to the end."],["Long music trimmed to fit","If the song is longer, it is cut exactly where the video ends."],["Balance the volumes yourself","Set the levels of the original sound and the new music as you like."]],"Use this to replace noisy background sound with a clean voiceover, or to add gentle background music under a class or event video. Audio files including MP3, WAV and M4A can be added. The picture is copied exactly, so quality does not drop and the job finishes quickly.",[["Can I keep the original sound with a voiceover?","Yes — keep the original sound, mix the new audio with it, and balance the two volumes yourself."],["What if my song is longer than the video?","The song is trimmed to the video's length, so the sound ends together with the picture."]]],"hi":[[["आवाज़ पूरी तरह बदलें","वीडियो की असली आवाज़ हटाकर अपना गाना या वॉइसओवर लगाएँ।"],["बैकग्राउंड में हल्का म्यूज़िक","असली आवाज़ रखकर उसके नीचे हल्का बैकग्राउंड म्यूज़िक मिलाएँ।"],["छोटा गाना खुद लूप होता है","गाना वीडियो से छोटा हो तो खुद बार-बार चलकर अंत तक पहुँचता है।"],["लंबा गाना माप में कटता है","गाना लंबा हो तो वीडियो के अंत पर ठीक वहीं कट जाता है।"],["वॉल्यूम खुद मिला लें","असली आवाज़ और नए गाने का वॉल्यूम अपने हिसाब से मिलाया जा सकता है।"]],"वीडियो के पीछे का शोर हटाकर साफ़ वॉइसओवर लगाने, या क्लास व कार्यक्रम के वीडियो में हल्का बैकग्राउंड म्यूज़िक जोड़ने में यह टूल काम आता है। MP3, WAV, M4A समेत ऑडियो फ़ाइलें दी जा सकती हैं। तस्वीर हूबहू कॉपी होती है, इसलिए क्वालिटी नहीं घटती और काम भी जल्दी होता है।",[["वॉइसओवर के साथ असली आवाज़ भी रहेगी?","हाँ, असली आवाज़ रखकर उसके साथ नया ऑडियो मिलाया जा सकता है, और दोनों का वॉल्यूम खुद मिलाया जा सकता है।"],["गाना वीडियो से लंबा हो तो क्या होगा?","गाना वीडियो की लंबाई में कट जाएगा, ताकि वीडियो ख़त्म होते ही आवाज़ भी ख़त्म हो जाए।"]]]},"split":{"bn":[[["নিজের ডিউরেশন বেছে নিন","৫, ১০, ১৫, ৩০ সেকেন্ডের তৈরি মাপ ছাড়াও নিজের পছন্দের দৈর্ঘ্য দেওয়া যায়।"],["সমান ভাগ বা কাট পয়েন্ট","পুরো ভিডিও সমান অংশে ভাগ করুন, অথবা নিজের ঠিক করা জায়গায় কাটুন।"],["শব্দসহ বা শব্দ ছাড়া","শুধু শব্দসহ, শুধু নীরব, কিংবা দুটো সংস্করণ একসঙ্গেই নেওয়া যায়।"],["ট্রিম ও ওভারল্যাপ সুবিধা","কাটার আগে অপ্রয়োজনীয় অংশ ছেঁটে ফেলুন, প্রয়োজনে অংশগুলোতে ওভারল্যাপ রাখুন।"],["ক্রম নম্বরসহ ZIP ডাউনলোড","প্রতিটি অংশের নামে ক্রম নম্বর থাকে এবং সব অংশ এক ZIP ফাইলে পাওয়া যায়।"]],"যারা স্ট্যাটাস, Reels বা Shorts-এর জন্য লম্বা রেকর্ডিং ছোট ছোট ক্লিপে ভাগ করেন, কিংবা ক্লাসের ভিডিও অংশে অংশে ছাত্রদের পাঠান, তাদের জন্য এই টুলটি কাজের। দ্রুত কপি মোডে আবার এনকোড হয় না বলে আসল কোয়ালিটি হুবহু থাকে; তবে নির্ভুল কাট, 9:16 ক্রপ বা গতি বদলালে এনকোড লাগে। চাইলে অংশগুলো থেকে MP3-ও নেওয়া যায়।",[["শেষের অংশটা ছোট হলে কি সেটা বাদ পড়বে?","না, শেষে বাকি থাকা অংশটুকুও আলাদা ফাইল হিসেবে পাবেন, তার নামেও ক্রম নম্বর থাকবে।"],["একই ভিডিওর শব্দসহ ও নীরব দুটো সংস্করণ কি একবারেই পাওয়া যাবে?","হ্যাঁ, দুটো সংস্করণ একসঙ্গে বেছে নিলে প্রতিটি অংশের শব্দসহ ও শব্দ ছাড়া — দুই রকম ফাইলই তৈরি হবে।"]]],"en":[[["Choose your own duration","Use the ready 5, 10, 15 or 30 second sizes, or set a length of your own."],["Equal parts or cut points","Divide the whole video equally, or cut exactly at points you choose."],["With sound or muted","Take the parts with sound, muted, or both versions together."],["Trim and overlap options","Trim away unwanted sections first and add overlap between parts if needed."],["Numbered parts in one ZIP","Every part carries its order number and all of them download in a single ZIP."]],"This suits anyone slicing a long recording into clips for status, Reels or Shorts, or teachers sending a class video to students in pieces. Fast copy mode does not re-encode, so the original quality stays exactly as it was, while exact cuts, 9:16 cropping or speed changes need encoding. The parts can also be saved as MP3 if you only need the sound.",[["What happens to a short remainder at the end?","It is not dropped — the leftover piece comes as its own file, numbered in sequence like the rest."],["Can I get sound and muted versions in one go?","Yes, choose both versions and every part is created with sound and without sound."]]],"hi":[[["अपनी अवधि खुद चुनें","5, 10, 15, 30 सेकंड के तैयार माप के अलावा अपनी पसंद की लंबाई भी दे सकते हैं।"],["बराबर हिस्से या कट पॉइंट","पूरा वीडियो बराबर हिस्सों में बाँटें, या अपनी तय जगहों पर काटें।"],["आवाज़ के साथ या बिना","सिर्फ़ आवाज़ वाले, सिर्फ़ चुप, या दोनों संस्करण एक साथ ले सकते हैं।"],["ट्रिम और ओवरलैप सुविधा","काटने से पहले फ़ालतू हिस्सा छाँट दें, ज़रूरत हो तो हिस्सों में ओवरलैप रखें।"],["क्रम नंबर समेत ZIP डाउनलोड","हर हिस्से के नाम में क्रम नंबर रहता है और सारे हिस्से एक ZIP में मिलते हैं।"]],"जो लोग स्टेटस, Reels या Shorts के लिए लंबी रिकॉर्डिंग छोटे क्लिप में बाँटते हैं, या क्लास का वीडियो हिस्सों में छात्रों को भेजते हैं, उनके लिए यह टूल काम का है। तेज़ कॉपी मोड में फिर एनकोड नहीं होता, इसलिए असली क्वालिटी हूबहू रहती है; सटीक कट, 9:16 क्रॉप या गति बदलने पर एनकोड लगता है। चाहें तो हिस्सों से MP3 भी ले सकते हैं।",[["आख़िर का हिस्सा छोटा हो तो क्या वह छूट जाएगा?","नहीं, बचा हुआ हिस्सा भी अलग फ़ाइल के रूप में मिलेगा और उसके नाम में भी क्रम नंबर रहेगा।"],["आवाज़ वाले और चुप दोनों संस्करण एक साथ मिलेंगे?","हाँ, दोनों संस्करण चुनने पर हर हिस्से की आवाज़ वाली और बिना आवाज़ वाली — दोनों फ़ाइलें बनेंगी।"]]]},"vertical":{"bn":[[["ক্রপ ছাড়াই পুরো ছবি","ল্যান্ডস্কেপ ভিডিওর কোনো অংশ কাটা পড়ে না, পুরো দৃশ্যটাই থাকে।"],["পেছনে ব্লার করা ব্যাকগ্রাউন্ড","খালি জায়গা ভরে ওই ভিডিওরই ঝাপসা বড় সংস্করণ দিয়ে, কালো বার নয়।"],["তিনটি সোশ্যাল মাপ","9:16, 1:1 ও 4:5 — Reels, Shorts আর ফিড পোস্টের মাপ।"],["ব্লারের মাত্রা নিজের হাতে","ব্যাকগ্রাউন্ড কতটা ঝাপসা হবে, সেটা নিজেই ঠিক করে নিন।"],["আউটপুট মাপ বেছে নিন","তৈরি ভিডিওর মাপ প্রয়োজন অনুযায়ী বেছে নেওয়া যায়।"]],"ক্লাস, অনুষ্ঠান বা গ্রুপের ল্যান্ডস্কেপ ভিডিও Reels বা Shorts-এ দিতে গেলে ক্রপ করলে দুই পাশের মানুষ কেটে যায় — তখন ব্লার ব্যাকগ্রাউন্ডই ভালো পথ। ফিড পোস্টের জন্য 1:1 বা 4:5 মাপও বেছে নেওয়া যায়। আসল ভিডিওটা পুরোটাই মাঝখানে থাকে, তাই কোনো তথ্য বা মুখ বাদ পড়ে না।",[["1:1 আর 4:5 মাপ কখন কাজে লাগবে?","ফিড পোস্টের জন্য 1:1 বা 4:5 ভালো, আর Reels, Shorts ও TikTok-এর পুরো পর্দার জন্য 9:16 নিন।"],["ব্লার বেশি দিলে কি আসল ভিডিও ঝাপসা হবে?","না, ব্লার শুধু পেছনের ব্যাকগ্রাউন্ডে লাগে — মাঝখানের আসল ভিডিওটা আগের মতোই পরিষ্কার থাকে।"]]],"en":[[["Full picture, no cropping","No part of the landscape video is cut off — the whole scene stays."],["Blurred background fill","Empty space is filled with a blurred, enlarged copy of the video, not black bars."],["Three social sizes","9:16, 1:1 and 4:5 — the shapes for Reels, Shorts and feed posts."],["Blur strength in your hands","Decide yourself how blurred the background should be."],["Choose the output size","Pick the size of the finished video to suit where it will go."]],"When a landscape class, event or group video goes to Reels or Shorts, cropping cuts off the people at the edges — a blurred background is the better route. The 1:1 and 4:5 sizes are there for feed posts too. The original video stays whole in the middle, so no face or detail is lost.",[["When are 1:1 and 4:5 useful?","Use 1:1 or 4:5 for feed posts, and 9:16 for the full-screen shape of Reels, Shorts and TikTok."],["Will strong blur make the video itself fuzzy?","No — the blur applies only to the background behind it; the original video in the middle stays as clear as before."]]],"hi":[[["बिना क्रॉप पूरी तस्वीर","लैंडस्केप वीडियो का कोई हिस्सा नहीं कटता, पूरा दृश्य रहता है।"],["पीछे ब्लर किया बैकग्राउंड","ख़ाली जगह उसी वीडियो की धुंधली बड़ी कॉपी से भरती है, काली पट्टी से नहीं।"],["तीन सोशल माप","9:16, 1:1 और 4:5 — Reels, Shorts और फ़ीड पोस्ट के माप।"],["ब्लर की मात्रा अपने हाथ में","बैकग्राउंड कितना धुंधला होगा, यह खुद तय करें।"],["आउटपुट माप चुनें","तैयार वीडियो का माप ज़रूरत के हिसाब से चुना जा सकता है।"]],"क्लास, कार्यक्रम या ग्रुप का लैंडस्केप वीडियो Reels या Shorts पर डालते समय क्रॉप करने से किनारे के लोग कट जाते हैं — तब ब्लर बैकग्राउंड ही बेहतर रास्ता है। फ़ीड पोस्ट के लिए 1:1 या 4:5 माप भी चुन सकते हैं। असली वीडियो पूरा बीच में रहता है, इसलिए कोई चेहरा या जानकारी नहीं छूटती।",[["1:1 और 4:5 माप कब काम आएँगे?","फ़ीड पोस्ट के लिए 1:1 या 4:5 अच्छे हैं, और Reels, Shorts व TikTok की पूरी स्क्रीन के लिए 9:16 लें।"],["ज़्यादा ब्लर से क्या असली वीडियो धुंधला होगा?","नहीं, ब्लर सिर्फ़ पीछे के बैकग्राउंड पर लगता है — बीच का असली वीडियो पहले जैसा साफ़ रहता है।"]]]},"watermark":{"bn":[[["নিজের নাম বা চ্যানেলের নাম","ভিডিওর ওপর নিজের নাম, চ্যানেলের নাম বা যেকোনো লেখা বসান।"],["বাংলা যুক্তাক্ষরও ঠিক আসে","বাংলা, English ও हिन्दी — তিন ভাষার লেখাই যুক্তাক্ষরসহ ঠিকমতো বসে।"],["চার কোণা বা মাঝখানে","লেখাটা চার কোণার যেকোনো একটিতে বা মাঝখানে বসানো যায়।"],["তিন রকম লেখার মাপ","লেখা কত বড় হবে, তিনটি মাপ থেকে বেছে নিন।"],["তৈরির আগে লাইভ প্রিভিউ","লেখাটা কেমন দেখাবে, তৈরি করার আগেই প্রিভিউতে দেখে নিন।"]],"নিজের তৈরি ক্লিপ অন্য কোথাও ছড়িয়ে গেলেও উৎসটা যেন জানা থাকে, সেজন্য চ্যানেলের নাম বা নিজের নাম বসিয়ে দেওয়া ভালো অভ্যাস। লেখার জায়গা, মাপ আর স্টাইল বেছে প্রিভিউ দেখে নিলে ভুল হওয়ার সুযোগ থাকে না। লেখাটা প্রথম ফ্রেম থেকে শেষ পর্যন্ত একই জায়গায় থাকে।",[["লেখাটা কোন কোণায় বসালে ভালো হয়?","সাধারণত নিচের কোনো কোণায় বসালে মূল দৃশ্য ঢাকা পড়ে না; প্রিভিউ দেখে নিজের ভিডিও অনুযায়ী জায়গা ঠিক করুন।"],["যুক্তাক্ষরওয়ালা বাংলা নাম ঠিকমতো আসবে তো?","হ্যাঁ, বাংলা লেখা যুক্তাক্ষরসহ ঠিকমতো বসে — তৈরির আগে প্রিভিউতে দেখে নিশ্চিত হয়ে নিন।"]]],"en":[[["Your name or channel name","Put your own name, your channel name or any text over the video."],["Bengali conjuncts render correctly","Bengali, English and Hindi text all come out right, conjuncts included."],["Four corners or the centre","Place the text in any of the four corners or in the middle."],["Three text sizes","Choose how big the text should be from three sizes."],["Live preview before creating","See exactly how the text will look before you create the video."]],"Adding your channel name or your own name is a good habit, so the source stays known even when your clip travels elsewhere. Pick the position, size and style, check the preview, and there is little room for mistakes. The text stays in the same place from the first frame to the last.",[["Which corner is best for the text?","A bottom corner usually keeps the main scene uncovered; use the preview to pick the spot that suits your video."],["Will a Bengali name with conjuncts come out right?","Yes, Bengali text renders correctly including conjuncts — check the preview before creating to be sure."]]],"hi":[[["अपना नाम या चैनल का नाम","वीडियो के ऊपर अपना नाम, चैनल का नाम या कोई भी टेक्स्ट लगाएँ।"],["हिन्दी टेक्स्ट भी ठीक बैठता है","बांग्ला, English और हिन्दी — तीनों भाषाओं का टेक्स्ट ठीक आता है।"],["चार कोने या बीच में","टेक्स्ट चार कोनों में से किसी एक में या बीच में लगाया जा सकता है।"],["तीन तरह के टेक्स्ट साइज़","टेक्स्ट कितना बड़ा होगा, तीन साइज़ में से चुनें।"],["बनाने से पहले लाइव प्रीव्यू","टेक्स्ट कैसा दिखेगा, बनाने से पहले प्रीव्यू में देख लें।"]],"अपना बनाया क्लिप कहीं और फैल जाए तब भी स्रोत पता रहे, इसलिए चैनल का नाम या अपना नाम लगाना अच्छी आदत है। जगह, साइज़ और स्टाइल चुनकर प्रीव्यू देख लेने से ग़लती की गुंजाइश नहीं रहती। टेक्स्ट पहले फ़्रेम से आख़िर तक एक ही जगह रहता है।",[["टेक्स्ट किस कोने में लगाना अच्छा है?","आम तौर पर नीचे के किसी कोने में लगाने से मुख्य दृश्य नहीं ढकता; प्रीव्यू देखकर अपने वीडियो के हिसाब से जगह तय करें।"],["हिन्दी नाम ठीक से आएगा न?","हाँ, हिन्दी टेक्स्ट ठीक बैठता है — बनाने से पहले प्रीव्यू में देखकर पक्का कर लें।"]]]},"rotate":{"bn":[[["৯০° ডানে ঘোরানো","পাশ ফিরে থাকা ভিডিও এক ধাপে সোজা করে দিন।"],["৯০° বামে ঘোরানো","বিপরীত দিকে হেলে থাকা ক্লিপও ঠিক দিকে ফেরান।"],["১৮০° পুরোপুরি উল্টানো","মাথা নিচে থাকা ভিডিও একবারেই সোজা করুন।"],["আয়নার মতো ফ্লিপ","অনুভূমিক ও উল্লম্ব ফ্লিপে সেলফির উল্টো ভাব ঠিক করুন।"],["সব প্লেয়ারে সোজা","আসলেই ঘোরানো MP4 টিভি ও সোশ্যাল মিডিয়ায় ঠিক দেখাবে।"]],"ক্লাসের রেকর্ডিং, পারিবারিক ভিডিও বা সেলফি ক্লিপ পাঠানোর আগে সোজা করে নিলে দেখতে অনেক স্বস্তি হয়। ফোন পাশ করে শুট করা বা আয়নার মতো উল্টো দেখানো ভিডিওর জন্য এটাই দ্রুত সমাধান, আর কাজটা ব্রাউজারেই হয় বলে ফাইল আপলোড করতে হয় না।",[["সেলফিতে লেখা উল্টো দেখালে কী করব?","আয়নার মতো অনুভূমিক ফ্লিপ বেছে নিন — লেখা ও দৃশ্য স্বাভাবিক দিকে ফিরবে।"],["কোনদিকে ঘোরাব বুঝতে না পারলে?","মাথা যেদিকে হেলে আছে তার বিপরীত দিকটা আগে চেষ্টা করুন; ভুল হলে অন্য ৯০° অপশনটাই সঠিক হবে।"]]],"en":[[["Rotate 90° Right","Stand a sideways video upright in one step."],["Rotate 90° Left","Fix clips leaning the opposite way just as easily."],["Full 180° Turn","Turn an upside-down video the right way up at once."],["Mirror-Style Flips","Horizontal and vertical flips fix mirrored selfie videos."],["Plays Upright Everywhere","A truly rotated MP4 looks right on TVs and social media."]],"Straightening a class recording, family video or selfie clip before sharing makes it far easier to watch. It is the quick fix for phone videos shot on their side or mirrored, and everything runs in your browser with no upload.",[["Text looks mirrored in my selfie — what now?","Choose the horizontal mirror flip and the text and scene will read the normal way round."],["I cannot tell which way to rotate?","Try turning against the direction heads are leaning; if that is wrong, the other 90° option is the right one."]]],"hi":[[["90° दाएँ घुमाएँ","करवट लिए वीडियो को एक कदम में सीधा करें।"],["90° बाएँ घुमाएँ","उल्टी ओर झुकी क्लिप भी आसानी से ठीक करें।"],["पूरी 180° घुमाव","उल्टे वीडियो को एक बार में सीधा कर दें।"],["आईने जैसा फ़्लिप","क्षैतिज व ऊर्ध्व फ़्लिप से सेल्फ़ी की उल्टी छवि ठीक करें।"],["हर जगह सीधा चले","सच में घुमाया MP4 टीवी व सोशल मीडिया पर ठीक दिखेगा।"]],"क्लास रिकॉर्डिंग, पारिवारिक वीडियो या सेल्फ़ी क्लिप भेजने से पहले सीधा कर लें तो देखना कहीं आसान हो जाता है। फ़ोन टेढ़ा रखकर शूट किए या आईने जैसे उल्टे वीडियो के लिए यह तेज़ हल है, और काम ब्राउज़र में ही होता है — अपलोड नहीं करना पड़ता।",[["सेल्फ़ी में टेक्स्ट उल्टा दिखे तो?","क्षैतिज आईना फ़्लिप चुनें — टेक्स्ट और दृश्य सामान्य दिशा में आ जाएँगे।"],["किस ओर घुमाऊँ, समझ न आए तो?","सिर जिस ओर झुका है उसके विपरीत दिशा पहले आज़माएँ; ग़लत हो तो दूसरा 90° विकल्प सही होगा।"]]]},"volume":{"bn":[[["৩০০% পর্যন্ত জোরে","খুব আস্তে রেকর্ডিং স্পষ্ট শোনার মতো করে তুলুন।"],["৫০% পর্যন্ত আস্তে","বেশি জোরে গান বা শব্দ আরামদায়ক মাত্রায় নামান।"],["ভিডিও ও অডিও দুটোতেই","ক্লাসের ভিডিও হোক বা শুধু গানের ফাইল, দুটোতেই চলে।"],["ছবি হুবহু কপি","শুধু শব্দ বদলায়, ভিডিওর ছবির কোয়ালিটি একই থাকে।"],["নিজের পছন্দের মাত্রা","৫০% থেকে ৩০০%-এর মধ্যে ঠিক যতটা দরকার বেছে নিন।"]],"দূর থেকে রেকর্ড করা লেকচার, আস্তে বলা উপস্থাপনা বা জোরে বাজা গান — শেয়ার করার আগে ভলিউম ঠিক করে নিলে শ্রোতাকে বারবার শব্দ বাড়াতে-কমাতে হয় না। ভিডিও ও অডিও দুই ধরনের ফাইলেই এটি কাজ করে এবং ব্রাউজারেই চলে।",[["শুধু অডিও ফাইলের ভলিউমও বদলানো যাবে?","হ্যাঁ, ভিডিওর পাশাপাশি অডিও ফাইলেও একইভাবে ৫০% থেকে ৩০০% পর্যন্ত ভলিউম বদলানো যায়।"],["২০০%-এও আস্তে শোনালে কী করব?","৩০০% পর্যন্ত বাড়িয়ে দেখুন; আসল শব্দ খুব আস্তে হলে সাধারণত বিকৃতি ছাড়াই জোরে হবে।"]]],"en":[[["Up to 300% Louder","Make a very quiet recording clearly audible again."],["Down to 50% Quieter","Bring an over-loud song down to a comfortable level."],["Video and Audio Both","Works on class videos and plain audio files alike."],["Picture Copied Exactly","Only the sound changes; picture quality stays untouched."],["Your Exact Level","Pick anything between 50% and 300% to suit the clip."]],"A lecture recorded from far away, a softly spoken presentation or a blaring song — fixing the volume before sharing saves listeners from constantly adjusting their own. It works on both video and audio files, right in your browser.",[["Can I change an audio-only file too?","Yes — audio files get the same 50% to 300% volume range as videos."],["Still too quiet at 200%?","Try up to 300%; if the original is very quiet it usually gets louder without distortion."]]],"hi":[[["300% तक तेज़","बहुत धीमी रिकॉर्डिंग को साफ़ सुनाई देने लायक बनाएँ।"],["50% तक धीमी","ज़्यादा तेज़ गाने को आरामदायक स्तर पर लाएँ।"],["वीडियो व ऑडियो दोनों","क्लास वीडियो हो या सिर्फ़ ऑडियो फ़ाइल, दोनों में चले।"],["तस्वीर हूबहू कॉपी","सिर्फ़ आवाज़ बदलती है, तस्वीर की क्वालिटी वैसी ही रहती है।"],["अपना ठीक स्तर","50% से 300% के बीच जितना चाहिए उतना चुनें।"]],"दूर से रिकॉर्ड किया लेक्चर, धीरे बोली प्रस्तुति या तेज़ बजता गाना — भेजने से पहले वॉल्यूम ठीक कर लें तो सुनने वाले को बार-बार आवाज़ घटानी-बढ़ानी नहीं पड़ती। यह वीडियो व ऑडियो दोनों फ़ाइलों पर ब्राउज़र में ही काम करता है।",[["सिर्फ़ ऑडियो फ़ाइल का वॉल्यूम भी बदलेगा?","हाँ, ऑडियो फ़ाइलों में भी वीडियो जैसा ही 50% से 300% तक वॉल्यूम बदल सकते हैं।"],["200% पर भी धीमा लगे तो?","300% तक बढ़ाकर देखें; असली आवाज़ बहुत धीमी हो तो आमतौर पर बिना विकृति तेज़ हो जाएगी।"]]]},"loop":{"bn":[[["কতবার চলবে ঠিক করুন","ক্লিপটা ঠিক কতবার পরপর চলবে তা বলে দিন।"],["মোট দৈর্ঘ্য ধরে লুপ","কত মিনিটের ভিডিও চাই সেটা দিলেই হিসাব হয়ে যাবে।"],["মাঝখানে ফাঁক নেই","ক্লিপগুলো পরপর বসে, জোড়ায় কোনো খালি জায়গা থাকে না।"],["শব্দসহ লুপ হয়","ছবির সঙ্গে শব্দও প্রতিবার একইভাবে ফিরে আসে।"],["দ্রুত কপিতে তৈরি","ছবি হুবহু কপি হয় বলে লম্বা লুপও তাড়াতাড়ি হয়।"]],"ব্যাকগ্রাউন্ড ভিডিও, গানের লুপ বা স্ট্যাটাসের জন্য ছোট ক্লিপকে লম্বা করতে এটি কাজে লাগে — যেমন ১০ সেকেন্ডের ক্লিপ থেকে ৩ মিনিটের ভিডিও। কোয়ালিটি হুবহু থাকে, আর পুরো কাজটা ব্রাউজারেই হয়, আপলোড ছাড়া।",[["লুপে শব্দও প্রতিবার বাজবে?","হ্যাঁ, লুপ শব্দসহ হয় — প্রতিটি পুনরাবৃত্তিতে ছবির সঙ্গে শব্দও ফিরে আসে।"],["কতবার চলবে হিসাব করতে না চাইলে?","মোট কত মিনিটের ভিডিও চান সেটা বেছে নিন, কতবার লাগবে তা নিজে থেকেই ঠিক হয়ে যাবে।"]]],"en":[[["Set the Repeat Count","Say exactly how many times the clip should play."],["Loop by Total Length","Ask for a total number of minutes and skip the maths."],["No Gaps Between Repeats","Copies sit end to end with nothing empty in between."],["Sound Loops Too","The audio comes back with the picture on every repeat."],["Fast Exact Copy","The picture is copied exactly, so long loops stay quick."]],"Handy for background videos, music loops or a repeating status, turning something like a 10-second clip into a 3-minute video. Quality stays exact and everything happens in your browser, with no upload.",[["Does the sound repeat on every loop?","Yes, the loop includes sound — audio returns with the picture each time round."],["I do not want to count repeats?","Choose the total length in minutes instead and the number of repeats is worked out for you."]]],"hi":[[["कितनी बार चले, तय करें","क्लिप ठीक कितनी बार एक के बाद एक चले, बता दें।"],["कुल लंबाई से लूप","कितने मिनट का वीडियो चाहिए दें, हिसाब खुद हो जाएगा।"],["बीच में खाली जगह नहीं","क्लिप एक के बाद एक बैठती है, जोड़ पर खाली जगह नहीं।"],["आवाज़ समेत लूप","तस्वीर के साथ आवाज़ भी हर बार लौट आती है।"],["तेज़ कॉपी से तैयार","तस्वीर हूबहू कॉपी होती है, इसलिए लंबा लूप भी जल्दी बनता है।"]],"बैकग्राउंड वीडियो, गाने के लूप या स्टेटस के लिए छोटी क्लिप को लंबा करने में यह काम आता है — जैसे 10 सेकंड की क्लिप से 3 मिनट का वीडियो। क्वालिटी हूबहू रहती है और पूरा काम ब्राउज़र में होता है, बिना अपलोड।",[["लूप में आवाज़ भी हर बार बजेगी?","हाँ, लूप आवाज़ समेत होता है — हर दोहराव में तस्वीर के साथ आवाज़ भी लौटती है।"],["कितनी बार चले, हिसाब न करना हो तो?","कुल कितने मिनट का वीडियो चाहिए चुन लें, कितनी बार लगेगा यह खुद तय हो जाएगा।"]]]},"reverse":{"bn":[[["শেষ থেকে শুরুতে","শেষ দৃশ্য থেকে শুরু হয়ে প্রথম দৃশ্যে শেষ হয়।"],["শব্দসহ উল্টো চালানো","চাইলে শব্দটাও পেছন থেকে সামনে বাজবে।"],["শব্দ ছাড়া নীরব মোড","শব্দ বাদ দিয়ে শুধু উল্টো ছবিটুকুও নেওয়া যায়।"],["৬০ সেকেন্ড পর্যন্ত ক্লিপ","মেমরির সীমার মধ্যে ছোট ক্লিপে সবচেয়ে ভালো কাজ করে।"],["720p বা আসল মাপ","দ্রুত 720p, কিংবা চাইলে ভিডিওর আসল মাপেই রাখুন।"]],"লাফ, পানি পড়া বা ধোঁয়ার মতো দৃশ্য উল্টো চালালে মজার ইফেক্ট তৈরি হয়, যা ছোট সোশ্যাল ক্লিপের জন্য দারুণ। লম্বা ভিডিও হলে আগে স্প্লিটার দিয়ে দরকারি অংশটা ৬০ সেকেন্ডের মধ্যে কেটে নিন।",[["লম্বা ভিডিওর মাঝের অংশ উল্টো করতে চাই?","আগে স্প্লিটার দিয়ে সেই অংশটা আলাদা করে ৬০ সেকেন্ডের মধ্যে রাখুন, তারপর এখানে উল্টো করুন।"],["উল্টো শব্দ অদ্ভুত শোনালে কী করব?","শব্দ ছাড়া অপশনটা বেছে নিন — শুধু উল্টো ছবিটাই থাকবে, কোনো শব্দ থাকবে না।"]]],"en":[[["Last Scene First","It opens on the final scene and ends on the first."],["Reversed Sound Included","The audio can play backwards along with the picture."],["Silent Mode Option","Drop the sound and keep only the reversed picture."],["Clips up to 60 Seconds","Short clips within the memory limit work best."],["720p or Original Size","Fast 720p, or keep the video at its original size."]],"Jumps, pouring water and smoke turn into a fun effect when played backwards, perfect for short social clips. For a longer video, cut the part you need down to 60 seconds with the splitter first.",[["I want to reverse part of a long video?","Cut that section out with the splitter first, keeping it within 60 seconds, then reverse it here."],["The reversed sound sounds strange?","Pick the silent option — you keep the reversed picture with no sound at all."]]],"hi":[[["अंत से शुरुआत तक","आख़िरी दृश्य से शुरू होकर पहले दृश्य पर ख़त्म होता है।"],["आवाज़ समेत उल्टा","चाहें तो आवाज़ भी पीछे से आगे बजेगी।"],["बिना आवाज़ का मोड","आवाज़ हटाकर सिर्फ़ उल्टी तस्वीर भी ले सकते हैं।"],["60 सेकंड तक के क्लिप","मेमोरी सीमा के भीतर छोटी क्लिप पर सबसे अच्छा काम करता है।"],["720p या असली साइज़","तेज़ 720p, या चाहें तो वीडियो के असली साइज़ में रखें।"]],"छलाँग, गिरता पानी या धुआँ उल्टा चलाने पर मज़ेदार इफ़ेक्ट बनता है, जो छोटी सोशल क्लिप के लिए बढ़िया है। लंबा वीडियो हो तो पहले स्प्लिटर से ज़रूरी हिस्सा 60 सेकंड के भीतर काट लें।",[["लंबे वीडियो का बीच का हिस्सा उल्टा करना हो?","पहले स्प्लिटर से वह हिस्सा अलग करके 60 सेकंड के भीतर रखें, फिर यहाँ उल्टा करें।"],["उल्टी आवाज़ अजीब लगे तो?","बिना आवाज़ वाला विकल्प चुनें — सिर्फ़ उल्टी तस्वीर रहेगी, कोई आवाज़ नहीं।"]]]},"fade":{"bn":[[["শুরুতে ধীরে আসা","কালো থেকে দৃশ্য ধীরে ধীরে ফুটে ওঠে।"],["শেষে ধীরে মিলিয়ে যাওয়া","শেষটা হঠাৎ না কেটে নরমভাবে মিলিয়ে যায়।"],["দুদিকেই ফেড দেওয়া","শুরু ও শেষ দুদিকেই একসঙ্গে ফেড বসানো যায়।"],["১ থেকে ৩ সেকেন্ড","ফেড কতটা ধীর হবে তা নিজে বেছে নিন।"],["শব্দেও একই ফেড","চাইলে ছবির সঙ্গে শব্দও ধীরে আসবে-যাবে।"]],"উপস্থাপনা, গানের ভিডিও বা ক্লাসের রেকর্ডিংয়ে হঠাৎ শুরু-শেষের বদলে ফেড দিলে ভিডিওটা অনেক বেশি গোছানো ও পেশাদার লাগে। শুরুতে, শেষে বা দুদিকেই ১ থেকে ৩ সেকেন্ডের ফেড দেওয়া যায়, ব্রাউজারেই।",[["শুধু শেষে ফেড দিতে চাই, শুরুতে নয়?","হ্যাঁ, শুধু শেষের ফেড বেছে নিলেই হবে — শুরুটা যেমন আছে তেমনই থাকবে।"],["ছবিতে ফেড চাই, শব্দে চাই না?","শব্দের ফেডটা ঐচ্ছিক — না চাইলে শুধু ছবিতেই ফেড বসবে, শব্দ আগের মতোই থাকবে।"]]],"en":[[["Gentle Fade In","The scene rises slowly out of black at the start."],["Soft Fade Out","The ending melts away instead of cutting off abruptly."],["Fade at Both Ends","Put a fade on the start and the end together."],["1 to 3 Seconds","Choose how gradual each fade should feel."],["Sound Fades Too","Let the audio ease in and out with the picture."]],"Presentations, music videos and class recordings feel far more finished with a fade instead of an abrupt start and stop. Add 1 to 3 seconds at the start, the end or both, all in your browser.",[["I only want a fade at the end?","Yes — choose the end fade only and the beginning stays exactly as it was."],["Fade the picture but not the sound?","The sound fade is optional, so you can fade only the picture and leave the audio as it is."]]],"hi":[[["शुरू में धीरे आना","काले से दृश्य धीरे-धीरे उभरता है।"],["अंत में धीरे गुम होना","अंत अचानक न कटकर नरम ढंग से गुम होता है।"],["दोनों ओर फ़ेड","शुरू व अंत दोनों ओर एक साथ फ़ेड लगा सकते हैं।"],["1 से 3 सेकंड","फ़ेड कितना धीमा हो, खुद चुनें।"],["आवाज़ में भी फ़ेड","चाहें तो तस्वीर के साथ आवाज़ भी धीरे आए-जाए।"]],"प्रस्तुति, गाने के वीडियो या क्लास रिकॉर्डिंग में अचानक शुरू-अंत की जगह फ़ेड दें तो वीडियो कहीं ज़्यादा सँवरा व प्रोफ़ेशनल लगता है। शुरू, अंत या दोनों ओर 1 से 3 सेकंड का फ़ेड ब्राउज़र में ही लगाएँ।",[["सिर्फ़ अंत में फ़ेड चाहिए, शुरू में नहीं?","हाँ, सिर्फ़ अंत का फ़ेड चुन लें — शुरुआत जैसी है वैसी ही रहेगी।"],["तस्वीर में फ़ेड चाहिए, आवाज़ में नहीं?","आवाज़ का फ़ेड वैकल्पिक है — न चाहें तो सिर्फ़ तस्वीर में फ़ेड लगेगा, आवाज़ पहले जैसी रहेगी।"]]]},"frames":{"bn":[[["নিজের ব্যবধানে ফ্রেম","কত সেকেন্ড পরপর ছবি নেবেন তা নিজে ঠিক করুন।"],["প্রতি সেকেন্ডেও ছবি","চাইলে প্রতি সেকেন্ডে একটা করে ফ্রেমও বের হয়।"],["JPG বা PNG ফরম্যাট","কাজ অনুযায়ী ছবির ফরম্যাট বেছে নিন।"],["পছন্দের মাপে ছবি","আসল মাপসহ নিজের দরকারমতো মাপ নেওয়া যায়।"],["ZIP-এ ক্রম নম্বরসহ","সব ছবি নম্বরসহ এক ZIP-এ, আগে প্রিভিউও দেখা যায়।"]],"থাম্বনেইল বাছাই, ভিডিওর সেরা মুহূর্ত খোঁজা বা স্টোরিবোর্ড বানানোর জন্য ফ্রেমগুলো একবারে বের করে নেওয়া সুবিধাজনক। নামানোর আগে ছবিগুলো এখানেই দেখে নিতে পারবেন, আর ফাইল আপলোড করতে হয় না।",[["শুধু একটা ফ্রেম দরকার হলে?","ব্যবধান বড় করে ফ্রেম বের করুন, প্রিভিউতে সেরাটা দেখে ZIP থেকে সেই ছবিটাই রেখে বাকিগুলো ফেলে দিন।"],["ছবির ক্রম বুঝব কীভাবে?","প্রতিটি ছবিতে ক্রম নম্বর থাকে, তাই কোন ফ্রেম আগে আর কোনটা পরে তা সহজেই বোঝা যায়।"]]],"en":[[["Frames at Your Interval","Decide how many seconds apart each picture is taken."],["Even Every Second","Grab one frame every single second if you like."],["JPG or PNG Format","Pick the picture format that suits your use."],["Size of Your Choice","Take images at the original size or another size."],["Numbered ZIP with Preview","All images numbered in one ZIP, previewed before download."]],"Pulling frames out in one go is handy for choosing a thumbnail, finding the best moment in a video, or building a storyboard. You can look through the images here before downloading, with no file upload involved.",[["I only need one single frame?","Use a wider interval, spot the best frame in the preview, then keep just that image from the ZIP."],["How do I know the frame order?","Every image carries a sequence number, so earlier and later frames are easy to tell apart."]]],"hi":[[["अपने अंतराल पर फ़्रेम","कितने सेकंड पर तस्वीर लें, खुद तय करें।"],["हर सेकंड भी तस्वीर","चाहें तो हर सेकंड एक फ़्रेम भी निकलता है।"],["JPG या PNG फ़ॉर्मैट","काम के अनुसार तस्वीर का फ़ॉर्मैट चुनें।"],["पसंद के साइज़ में","असली साइज़ समेत अपनी ज़रूरत का साइज़ ले सकते हैं।"],["क्रम नंबर समेत ZIP","सारी तस्वीरें नंबर के साथ एक ZIP में, पहले प्रीव्यू भी।"]],"थंबनेल चुनने, वीडियो का सबसे अच्छा पल ढूँढने या स्टोरीबोर्ड बनाने के लिए फ़्रेम एक बार में निकाल लेना सुविधाजनक है। डाउनलोड से पहले तस्वीरें यहीं देख सकते हैं, और फ़ाइल अपलोड नहीं करनी पड़ती।",[["सिर्फ़ एक फ़्रेम चाहिए तो?","अंतराल बड़ा करके फ़्रेम निकालें, प्रीव्यू में सबसे अच्छा देखें और ZIP से वही तस्वीर रखकर बाक़ी हटा दें।"],["तस्वीरों का क्रम कैसे समझूँ?","हर तस्वीर पर क्रम नंबर होता है, इसलिए कौन-सा फ़्रेम पहले और कौन-सा बाद में, आसानी से पता चलता है।"]]]},"trim":{"bn":[[["শুরু-শেষ নিজে ঠিক","কোন অংশটুকু থাকবে তা সময় দিয়ে বলে দিন।"],["নির্ভুল কাটের অপশন","ঠিক সেকেন্ড থেকে শুরু করতে চাইলে নির্ভুল কাট নিন।"],["দ্রুত কপির অপশন","গতি ও হুবহু কোয়ালিটির জন্য দ্রুত কপি বেছে নিন।"],["চালিয়ে সময় ধরা","ভিডিও চালিয়ে ঠিক মুহূর্তের সময়টা বসিয়ে নিন।"],["শব্দসহ পরিষ্কার MP4","কাটা অংশটা শব্দসহ একটা পরিষ্কার MP4 হিসেবে পাবেন।"]],"লম্বা রেকর্ডিং থেকে সেরা মুহূর্ত, ক্লাসের দরকারি অংশ বা Reels-এর ছোট ক্লিপ আলাদা করতে ট্রিমারটাই সবচেয়ে সরাসরি উপায়। অপ্রয়োজনীয় শুরু-শেষ বাদ গেলে ফাইলটাও হালকা ও গোছানো হয়, সবই ব্রাউজারে।",[["শুধু শুরুর অংশটা বাদ দিতে চাই?","শুরুর সময়টা এগিয়ে দিন আর শেষটা ভিডিওর শেষেই রাখুন — বাকি অংশটুকুই থাকবে।"],["ভিডিওর মাঝখানের অংশ রাখতে চাই?","শুরু ও শেষ দুটো সময়ই মাঝের অংশ অনুযায়ী বসান, তাহলেই শুধু সেই অংশটুকু কাটা হবে।"]]],"en":[[["You Set Start and End","Name the exact times of the part you want to keep."],["Exact Cut Option","Choose the exact cut when the first second matters."],["Fast Copy Option","Pick fast copy for speed and untouched quality."],["Capture Time While Playing","Play the video and capture the right moment's time."],["Clean MP4 with Sound","The trimmed piece arrives as a clean MP4 with audio."]],"The trimmer is the most direct way to pull the best moment from a long recording, the useful part of a class, or a short Reels clip. Dropping the unwanted beginning and ending also leaves a lighter, tidier file — all in your browser.",[["I only want to remove the beginning?","Move the start time forward and leave the end at the video's end — only the rest is kept."],["I want a section from the middle?","Set both the start and end times around that section and only that piece is cut out."]]],"hi":[[["शुरू-अंत खुद तय करें","कौन-सा हिस्सा रहे, समय देकर बता दें।"],["सटीक कट का विकल्प","ठीक सेकंड से शुरू चाहिए तो सटीक कट लें।"],["तेज़ कॉपी का विकल्प","गति व हूबहू क्वालिटी के लिए तेज़ कॉपी चुनें।"],["चलाकर समय पकड़ना","वीडियो चलाकर ठीक पल का समय बैठा लें।"],["आवाज़ समेत साफ़ MP4","कटा हिस्सा आवाज़ समेत एक साफ़ MP4 में मिलेगा।"]],"लंबी रिकॉर्डिंग का सबसे अच्छा पल, क्लास का काम का हिस्सा या Reels का छोटा क्लिप अलग करने का सबसे सीधा तरीका ट्रिमर है। बेकार शुरू-अंत हटने से फ़ाइल हल्की व सँवरी भी हो जाती है, सब ब्राउज़र में।",[["सिर्फ़ शुरुआती हिस्सा हटाना हो तो?","शुरू का समय आगे बढ़ा दें और अंत वीडियो के अंत पर ही रखें — बाक़ी हिस्सा ही रहेगा।"],["वीडियो के बीच का हिस्सा रखना हो तो?","शुरू व अंत दोनों समय बीच के हिस्से के अनुसार बैठाएँ, सिर्फ़ वही हिस्सा कटेगा।"]]]},"crop":{"bn":[[["তৈরি অনুপাতের সেট","16:9, 9:16, 1:1 ও 4:5 — দরকারি অনুপাত বেছে নিন।"],["ফ্রি মাপে ক্রপ","নিজের প্রস্থ ও উচ্চতা দিয়ে যেকোনো মাপে কাটুন।"],["স্লাইডারে ঠিক অবস্থান","ক্রপ বাক্সটা স্লাইডার দিয়ে ঠিক জায়গায় বসান।"],["লাইভ প্রিভিউ বাক্স","কাটার আগেই দেখে নিন কোন অংশটা থাকবে।"],["ছবি টেনে লম্বা হয় না","বেছে নেওয়া অংশটাই থাকে, অনুপাত বিকৃত হয় না।"]],"কালো বার, পাশের খালি জায়গা বা ভিড়ের অংশ বাদ দিয়ে মূল দৃশ্যে মন দিতে ক্রপ কাজে লাগে — যেমন আড়াআড়ি ভিডিও থেকে Reels-এর 9:16 অংশ বের করা। তৈরি অনুপাত বা ফ্রি মাপ, দুটোই ব্রাউজারেই হয়।",[["মূল দৃশ্য একপাশে থাকলে কী করব?","স্লাইডার দিয়ে ক্রপ বাক্সটা সেই পাশে সরিয়ে বসান, যাতে মূল দৃশ্যটাই বাক্সের মধ্যে থাকে।"],["Reels-এর জন্য কোন অনুপাত নেব?","9:16 অনুপাত বেছে নিয়ে বাক্সটা মূল দৃশ্যের ওপর বসালেই খাড়া ফ্রেম তৈরি হবে।"]]],"en":[[["Ready-Made Ratio Set","Pick 16:9, 9:16, 1:1 or 4:5 as your video needs."],["Free-Size Cropping","Cut to any size with your own width and height."],["Precise Slider Position","Place the crop box exactly where you want it."],["Live Preview Box","See which part will remain before you crop."],["No Stretching Ever","Only the chosen area remains, proportions undistorted."]],"Cropping removes black bars, empty sides or distractions so the subject takes centre stage — like pulling a 9:16 Reels frame out of a wide video. Ready-made ratios or a free size, both right in your browser.",[["The subject sits off to one side?","Slide the crop box over to that side so the subject stays inside the frame."],["Which ratio suits Reels?","Choose 9:16 and place the box over the main subject for an upright frame."]]],"hi":[[["तैयार अनुपात का सेट","16:9, 9:16, 1:1 व 4:5 — ज़रूरी अनुपात चुनें।"],["फ़्री माप में क्रॉप","अपनी चौड़ाई व ऊँचाई देकर किसी भी माप में काटें।"],["स्लाइडर से ठीक स्थिति","क्रॉप बॉक्स को स्लाइडर से ठीक जगह रखें।"],["लाइव प्रीव्यू बॉक्स","काटने से पहले देख लें कौन-सा हिस्सा रहेगा।"],["तस्वीर खिंचती नहीं","चुना हिस्सा ही रहता है, अनुपात नहीं बिगड़ता।"]],"काली पट्टियाँ, ख़ाली किनारे या भीड़ वाला हिस्सा हटाकर मुख्य दृश्य पर ध्यान देने में क्रॉप काम आता है — जैसे चौड़े वीडियो से Reels का 9:16 हिस्सा निकालना। तैयार अनुपात या फ़्री माप, दोनों ब्राउज़र में ही होते हैं।",[["मुख्य दृश्य एक किनारे पर हो तो?","स्लाइडर से क्रॉप बॉक्स उसी किनारे पर सरकाकर रखें, ताकि मुख्य दृश्य बॉक्स के भीतर रहे।"],["Reels के लिए कौन-सा अनुपात लूँ?","9:16 अनुपात चुनकर बॉक्स मुख्य दृश्य पर रखें, खड़ा फ़्रेम तैयार हो जाएगा।"]]]},"resize":{"bn":[[["পাঁচটি তৈরি অনুপাত","16:9, 9:16, 1:1, 4:5 ও 4:3 থেকে বেছে নিন।"],["480p থেকে 1080p","দরকার অনুযায়ী রেজোলিউশন ঠিক করে নিন।"],["ফিট মোডে পুরো ছবি","কিছুই কাটে না, পুরো দৃশ্যটাই ফ্রেমে থাকে।"],["ফিল মোডে ভরা ফ্রেম","কালো বার ছাড়া পুরো ফ্রেমটাই ছবিতে ভরে যায়।"],["সব প্ল্যাটফর্মের মাপে","YouTube, Reels, Shorts ও ফিড পোস্টের জন্য সাজান।"]],"একই ভিডিওকে YouTube-এর আড়াআড়ি, Reels-এর খাড়া আর ফিডের বর্গাকার মাপে আলাদা করে সাজাতে রিসাইজ কাজে লাগে। ফিট মোডে সব মানুষ ও লেখা থাকে, ফিল মোডে ফ্রেম পুরো ভরে — পুরোটাই ব্রাউজারে, আপলোড ছাড়া।",[["লেখা বা মানুষ কাটা পড়লে কী করব?","ফিট মোড বেছে নিন — পুরো ছবিটাই ফ্রেমে থাকবে, কিছুই কাটবে না।"],["একই ভিডিও দুই মাপে লাগলে?","একবার এক অনুপাতে তৈরি করে, আবার অন্য অনুপাত বেছে দ্বিতীয় সংস্করণটাও বানিয়ে নিন।"]]],"en":[[["Five Ready Ratios","Choose from 16:9, 9:16, 1:1, 4:5 and 4:3."],["480p up to 1080p","Set the resolution your use actually needs."],["Fit Keeps Everything","Nothing is cut; the whole scene stays in frame."],["Fill Covers the Frame","The picture fills the frame with no black bars."],["Sized for Every Platform","Prepare for YouTube, Reels, Shorts and feed posts."]],"Resize prepares one video in several shapes — wide for YouTube, upright for Reels, square for the feed. Fit keeps every person and caption, fill covers the whole frame, and it all runs in your browser with no upload.",[["Text or people are getting cut off?","Choose fit mode — the whole picture stays in the frame and nothing is cut."],["I need the same video in two sizes?","Make it once in one ratio, then run it again with the other ratio for the second version."]]],"hi":[[["पाँच तैयार अनुपात","16:9, 9:16, 1:1, 4:5 व 4:3 में से चुनें।"],["480p से 1080p तक","ज़रूरत के अनुसार रिज़ॉल्यूशन तय करें।"],["फ़िट में पूरी तस्वीर","कुछ नहीं कटता, पूरा दृश्य फ़्रेम में रहता है।"],["फ़िल में भरा फ़्रेम","बिना काली पट्टी पूरा फ़्रेम तस्वीर से भर जाता है।"],["हर प्लेटफ़ॉर्म के माप में","YouTube, Reels, Shorts व फ़ीड पोस्ट के लिए सजाएँ।"]],"एक ही वीडियो को YouTube के चौड़े, Reels के खड़े और फ़ीड के वर्गाकार माप में अलग-अलग सजाने में रीसाइज़ काम आता है। फ़िट में सब लोग व टेक्स्ट रहते हैं, फ़िल में फ़्रेम पूरा भरता है — सब ब्राउज़र में, बिना अपलोड।",[["टेक्स्ट या लोग कट रहे हों तो?","फ़िट मोड चुनें — पूरी तस्वीर फ़्रेम में रहेगी, कुछ नहीं कटेगा।"],["एक ही वीडियो दो माप में चाहिए तो?","एक बार एक अनुपात में बनाएँ, फिर दूसरा अनुपात चुनकर दूसरा संस्करण भी बना लें।"]]]},"movmp4":{"bn":[[["iPhone-এর MOV চলবে সবখানে","MOV ভিডিও MP4 হয়ে Windows ও Android-এ চলে।"],["দ্রুত কপিতে কোয়ালিটি অটুট","ছবি-শব্দ হুবহু থাকে, শুধু খোলস বদলায়।"],["তিন মাত্রার মানের পছন্দ","দরকার অনুযায়ী মান বেছে আবার এনকোড করুন।"],["এনকোডে ফাইল ছোট হয়","আবার এনকোড নিলে ফাইলের আকার কমানো যায়।"],["ক্যামেরার MOV-র জন্যও","iPhone ছাড়াও ক্যামেরার MOV ফাইলও বদলানো যায়।"]],"iPhone বা ক্যামেরায় তোলা ভিডিও Windows, Android বা পুরনো প্লেয়ারে না চললে, কিংবা কাউকে পাঠাতে গিয়ে ফরম্যাটে আটকালে এই টুল কাজে লাগে। দ্রুত কপি কয়েক সেকেন্ডেই হয় এবং কোয়ালিটি আসলের মতোই থাকে, আর আবার এনকোড নিলে ফাইল ছোট করা যায় তবে সময় বেশি লাগে। মানের তিনটি মাত্রা থেকে নিজের দরকার অনুযায়ী বেছে নেওয়া যায়।",[["দ্রুত কপিতে ভিডিওর রেজোলিউশন বদলাবে কি?","না। দ্রুত কপিতে ছবি ও শব্দ হুবহু থাকে, শুধু ফাইলের খোলস MOV থেকে MP4 হয়।"],["MP4 করার পর Android-এ চলবে কি?","হ্যাঁ, এই টুলের উদ্দেশ্যই হলো MOV-কে এমন MP4 করা যা Windows, Android ও পুরনো প্লেয়ারেও চলে।"]]],"en":[[["iPhone MOV Plays Anywhere","MOV video becomes MP4 that plays on Windows and Android."],["Fast Copy Keeps Quality","Picture and sound stay exact; only the wrapper changes."],["Three Quality Levels Available","Re-encode at the quality level your need calls for."],["Re-Encoding Shrinks The File","Encoding again can make the file noticeably smaller."],["Camera MOV Files Too","Besides iPhone, camera MOV files convert here as well."]],"This helps when a video shot on an iPhone or camera will not play on Windows, Android or an older player, or gets stuck on format when you try to share it. Fast copy takes seconds and keeps the exact quality, while re-encoding can shrink the file but takes longer. Three quality levels let you match the result to your need.",[["Will fast copy change the resolution?","No. With fast copy the picture and sound stay exactly as they are; only the file wrapper changes from MOV to MP4."],["Will the MP4 play on Android?","Yes — the point of this tool is turning MOV into an MP4 that plays on Windows, Android and older players."]]],"hi":[[["iPhone का MOV हर जगह चले","MOV वीडियो MP4 बनकर Windows व Android पर चलता है।"],["तेज़ कॉपी में क्वालिटी अटूट","तस्वीर-आवाज़ हूबहू रहती है, सिर्फ़ खोल बदलता है।"],["तीन मात्रा की क्वालिटी पसंद","ज़रूरत के हिसाब से क्वालिटी चुनकर फिर एनकोड करें।"],["एनकोड से फ़ाइल छोटी होती","फिर एनकोड करने पर फ़ाइल का आकार घटाया जा सकता है।"],["कैमरे के MOV के लिए भी","iPhone के अलावा कैमरे की MOV फ़ाइल भी बदली जा सकती है।"]],"iPhone या कैमरे से लिया वीडियो Windows, Android या पुराने प्लेयर में न चले, या किसी को भेजते समय फ़ॉर्मैट पर अटके, तो यह टूल काम आता है। तेज़ कॉपी कुछ सेकंड में होती है और क्वालिटी बिल्कुल वैसी ही रहती है, जबकि फिर एनकोड करने पर फ़ाइल छोटी हो सकती है पर समय ज़्यादा लगता है। क्वालिटी की तीन मात्राओं से अपनी ज़रूरत के हिसाब से चुन सकते हैं।",[["तेज़ कॉपी में वीडियो का रिज़ॉल्यूशन बदलेगा क्या?","नहीं। तेज़ कॉपी में तस्वीर व आवाज़ हूबहू रहती है, सिर्फ़ फ़ाइल का खोल MOV से MP4 होता है।"],["MP4 करने के बाद Android पर चलेगा क्या?","हाँ, इस टूल का मक़सद ही MOV को ऐसा MP4 बनाना है जो Windows, Android व पुराने प्लेयर में भी चले।"]]]},"mp4mp3":{"bn":[[["শুধু শব্দ, ছোট ফাইল","ভিডিও বাদ দিয়ে শুধু গান বা কথা MP3 হয়।"],["128, 192 বা 320 kbps","কাজ অনুযায়ী MP3-র কোয়ালিটি বেছে নিন।"],["নানা ভিডিও থেকে অডিও","MP4, MOV, WebM, MKV — নানা ভিডিও থেকে শব্দ বেরোয়।"],["গান আলাদা করে রাখুন","ভিডিওর গানটা শুধু শোনার জন্য MP3 করে নিন।"],["বক্তৃতা ও ক্লাসের অডিও","লেকচারের শব্দ আলাদা রাখলে পরে শোনা সহজ হয়।"]],"ভিডিও না দেখে শুধু গান শুনতে, ক্লাসের লেকচার পরে শুনতে বা বক্তৃতার অডিও সংরক্ষণ করতে এটি কাজে লাগে। MP4 ছাড়াও MOV, WebM বা MKV ভিডিও থেকেও শব্দ বের করে MP3 বানানো যায়। কোয়ালিটি 128, 192 বা 320 kbps থেকে বেছে নেওয়া যায়, আর ফাইল ব্রাউজারেই থাকে।",[["320 kbps নিলে শব্দ আসলের চেয়ে ভালো হবে কি?","না। বেশি kbps মানে ফাইল বড় হবে, কিন্তু ভিডিওর শব্দে যা ছিল তার চেয়ে বেশি বিস্তার যোগ হয় না।"],["128 আর 320 kbps-এ ফাইলের আকারে তফাত কত?","একই দৈর্ঘ্যের অডিওতে 320 kbps-এর ফাইল 128 kbps-এর তুলনায় আড়াই গুণ বড় হয়, তাই কথা বা লেকচারে কম kbps-ই যথেষ্ট।"]]],"en":[[["Sound Only, Smaller File","The video is dropped and only the song or speech becomes MP3."],["128, 192 Or 320 kbps","Pick the MP3 quality that matches your use."],["Audio From Many Videos","Sound comes out of MP4, MOV, WebM, MKV and more."],["Keep The Song Separately","Turn a video's song into an MP3 just for listening."],["Lectures And Class Audio","Saving lecture sound separately makes replaying it easy."]],"This helps when you want to hear just the song without the video, replay a class lecture later, or keep the audio of a speech. Besides MP4, the sound can be pulled from MOV, WebM or MKV videos and saved as MP3. Quality can be 128, 192 or 320 kbps, and the file stays in your browser.",[["Will 320 kbps sound better than the original?","No. A higher kbps makes a bigger file, but it cannot add detail that was not in the video's sound to begin with."],["How much bigger is 320 kbps than 128?","For the same length of audio, a 320 kbps file is two and a half times the size of a 128 kbps one, so lower kbps is plenty for speech and lectures."]]],"hi":[[["सिर्फ़ आवाज़, छोटी फ़ाइल","वीडियो छोड़कर सिर्फ़ गाना या बात MP3 बनती है।"],["128, 192 या 320 kbps","काम के हिसाब से MP3 क्वालिटी चुनें।"],["कई वीडियो से ऑडियो","MP4, MOV, WebM, MKV — कई वीडियो से आवाज़ निकलती है।"],["गाना अलग करके रखें","वीडियो का गाना सिर्फ़ सुनने के लिए MP3 बना लें।"],["भाषण व क्लास का ऑडियो","लेक्चर की आवाज़ अलग रखने से बाद में सुनना आसान होता है।"]],"वीडियो देखे बिना सिर्फ़ गाना सुनने, क्लास का लेक्चर बाद में सुनने या भाषण का ऑडियो सहेजने के लिए यह काम आता है। MP4 के अलावा MOV, WebM या MKV वीडियो से भी आवाज़ निकालकर MP3 बनाया जा सकता है। क्वालिटी 128, 192 या 320 kbps से चुन सकते हैं, और फ़ाइल ब्राउज़र में ही रहती है।",[["320 kbps लेने से आवाज़ असली से बेहतर होगी क्या?","नहीं। ज़्यादा kbps मतलब फ़ाइल बड़ी होगी, लेकिन वीडियो की आवाज़ में जो था उससे ज़्यादा बारीकी नहीं जुड़ती।"],["128 और 320 kbps में फ़ाइल आकार का फ़र्क़ कितना?","एक ही लंबाई के ऑडियो में 320 kbps की फ़ाइल 128 kbps के मुक़ाबले ढाई गुना बड़ी होती है, इसलिए बात या लेक्चर के लिए कम kbps ही काफ़ी है।"]]]},"mute":{"bn":[[["শব্দের ট্র্যাক পুরোপুরি বাদ","নীরব ট্র্যাক নয়, তৈরি ফাইলে কোনো অডিও ট্র্যাকই থাকবে না।"],["দ্রুত হুবহু কপি মোড","ছবি হুবহু কপি হয় বলে কোয়ালিটি একটুও কমে না।"],["মানানসই MP4 মোড","অন্য জায়গায় চালানোর সুবিধার জন্য নতুন MP4 বেছে নেওয়া যায়।"],["ভুল গান সহজে সরান","পেছনের আওয়াজ বা অপ্রয়োজনীয় কথা এক ধাপেই বাদ যায়।"],["ব্রাউজারেই সব কাজ","ফাইল আপলোড হয় না, সাইন-আপ বা ওয়াটারমার্কও নেই।"]],"ক্লাসের রেকর্ডিং, দোকানের পণ্যের ভিডিও বা সোশ্যাল ক্লিপে অপ্রয়োজনীয় আওয়াজ থাকলে এই টুল কাজে লাগে, বিশেষ করে যখন পরে নিজের গান বা ধারাভাষ্য বসানোর পরিকল্পনা থাকে। দ্রুত কপি ছবি হুবহু রাখে, আর মানানসই MP4 মোড অন্য ডিভাইসে চালানোর জন্য সুবিধাজনক। মনে রাখুন, এখানে পুরো ভিডিওর শব্দই বাদ যায়, নির্দিষ্ট অংশের শব্দ আলাদা করে রাখা যায় না।",[["মিউট করা ফাইলে নীরব ট্র্যাক থাকবে কি?","না। তৈরি ফাইলে অডিও ট্র্যাকটাই থাকবে না, শুধু ছবি থাকবে।"],["কোন মোডটা বেছে নেব?","ছবি হুবহু রাখতে দ্রুত কপি নিন; অন্য জায়গায় চালানো নিয়ে সন্দেহ থাকলে মানানসই MP4 মোড বেছে নিন।"]]],"en":[[["Audio Track Removed Completely","No silent track is left behind — the result has no audio track at all."],["Fast Exact Copy Mode","The picture is copied exactly, so quality does not drop."],["Compatible MP4 Mode","Choose a fresh MP4 when the file needs to play elsewhere."],["Drop The Wrong Song","Background noise or unwanted speech goes in a single step."],["Everything Stays In Browser","No upload, no sign-up and no watermark on the result."]],"This helps with class recordings, product videos or social clips where the original sound is a distraction, especially when you plan to add your own music or narration later. Fast copy keeps the picture exactly as it was, while the compatible MP4 mode suits sharing to other devices. Note that the sound is removed from the whole video, not just a chosen section.",[["Will the muted file contain a silent track?","No. The finished file has no audio track at all, only the picture."],["Which mode should I choose?","Pick fast copy to keep the picture exact; pick the compatible MP4 mode if you are unsure the file will play elsewhere."]]],"hi":[[["ऑडियो ट्रैक पूरी तरह हटाएँ","ख़ामोश ट्रैक नहीं बचेगा — तैयार फ़ाइल में ऑडियो ट्रैक ही नहीं होगा।"],["तेज़ हूबहू कॉपी मोड","तस्वीर हूबहू कॉपी होती है, इसलिए क्वालिटी बिल्कुल नहीं घटती।"],["अनुकूल MP4 मोड चुनें","फ़ाइल दूसरी जगह चलानी हो तो नया MP4 चुन सकते हैं।"],["ग़लत गाना आसानी से हटाएँ","पीछे का शोर या बेकार बात एक कदम में हट जाती है।"],["सारा काम ब्राउज़र में","फ़ाइल अपलोड नहीं होती, साइन-अप या वॉटरमार्क भी नहीं है।"]],"क्लास की रिकॉर्डिंग, दुकान के उत्पाद वीडियो या सोशल क्लिप में बेकार आवाज़ हो तो यह टूल काम आता है, ख़ासकर जब बाद में अपना गाना या कमेंट्री जोड़ने की योजना हो। तेज़ कॉपी तस्वीर हूबहू रखती है, और अनुकूल MP4 मोड दूसरे डिवाइस पर चलाने के लिए सुविधाजनक है। ध्यान रहे, यहाँ पूरे वीडियो की आवाज़ हटती है, किसी चुने हुए हिस्से की नहीं।",[["म्यूट फ़ाइल में ख़ामोश ट्रैक रहेगा क्या?","नहीं। तैयार फ़ाइल में ऑडियो ट्रैक ही नहीं होगा, सिर्फ़ तस्वीर रहेगी।"],["कौन-सा मोड चुनूँ?","तस्वीर हूबहू रखने के लिए तेज़ कॉपी लें; फ़ाइल दूसरी जगह चलने को लेकर शक हो तो अनुकूल MP4 मोड चुनें।"]]]},"screen":{"bn":[[["স্ক্রিন, উইন্ডো বা ট্যাব","পুরো স্ক্রিন, একটি উইন্ডো বা একটি ট্যাব রেকর্ড করুন।"],["ঐচ্ছিক মাইক্রোফোন যোগ","ধারাভাষ্যসহ টিউটোরিয়াল বানাতে মাইক চালু করুন।"],["বিরতি ও আবার শুরু","মাঝখানে থামিয়ে আবার একই রেকর্ডিং চালিয়ে যান।"],["MP4 বা WebM ফরম্যাট","ব্রাউজার সমর্থন করলে MP4 বা WebM বেছে নিন।"],["সফটওয়্যার ইনস্টল লাগে না","ব্রাউজারেই রেকর্ডিং হয়, ফাইল ডিভাইসেই থাকে।"]],"অনলাইন ক্লাস, সফটওয়্যার টিউটোরিয়াল, গেমের মুহূর্ত বা কোনো প্রযুক্তিগত সমস্যা দেখাতে এটি কাজে লাগে। শুরুতে ব্রাউজার অনুমতি চাইবে এবং কোন স্ক্রিন, উইন্ডো বা ট্যাব রেকর্ড হবে তা আপনাকেই বেছে নিতে হবে। রেকর্ডিং ব্রাউজারেই তৈরি হয় এবং ডাউনলোড না করা পর্যন্ত আপনার ডিভাইস ছেড়ে কোথাও যায় না।",[["মাঝখানে বিরতি নিলে আলাদা ফাইল হবে কি?","না। বিরতি দিয়ে আবার শুরু করলে একই রেকর্ডিংই চলতে থাকে।"],["মাইক ছাড়া রেকর্ড করা যাবে কি?","হ্যাঁ। মাইক্রোফোন ঐচ্ছিক, তাই নীরব ডেমো বা শুধু স্ক্রিনের রেকর্ডিংও করা যায়।"]]],"en":[[["Screen, Window Or Tab","Record the whole screen, one window or one tab."],["Optional Microphone Included","Turn the mic on to narrate tutorials as you record."],["Pause And Resume Recording","Stop midway and continue the same recording later."],["MP4 Or WebM Format","Choose MP4 or WebM where your browser supports it."],["No Software To Install","Recording happens in the browser and stays on your device."]],"This is handy for online classes, software tutorials, game moments, or showing someone a technical problem. The browser will ask for permission first, and you choose which screen, window or tab gets recorded. The recording is made in your browser and never leaves your device until you download it.",[["Does pausing create a separate file?","No. Pause and resume continues the same single recording."],["Can I record without a microphone?","Yes. The microphone is optional, so silent demos or screen-only recordings work fine."]]],"hi":[[["स्क्रीन, विंडो या टैब","पूरी स्क्रीन, एक विंडो या एक टैब रिकॉर्ड करें।"],["वैकल्पिक माइक्रोफ़ोन जोड़ें","कमेंट्री समेत ट्यूटोरियल बनाने के लिए माइक चालू करें।"],["विराम व फिर शुरू","बीच में रोककर फिर वही रिकॉर्डिंग आगे बढ़ाएँ।"],["MP4 या WebM फ़ॉर्मैट","ब्राउज़र समर्थन करे तो MP4 या WebM चुनें।"],["सॉफ़्टवेयर इंस्टॉल नहीं चाहिए","रिकॉर्डिंग ब्राउज़र में होती है, फ़ाइल डिवाइस पर ही रहती है।"]],"ऑनलाइन क्लास, सॉफ़्टवेयर ट्यूटोरियल, गेम के पल या कोई तकनीकी समस्या दिखाने के लिए यह काम आता है। शुरू में ब्राउज़र अनुमति माँगेगा और कौन-सी स्क्रीन, विंडो या टैब रिकॉर्ड होगी, यह आपको ही चुनना होगा। रिकॉर्डिंग ब्राउज़र में ही बनती है और डाउनलोड करने तक आपके डिवाइस से बाहर नहीं जाती।",[["बीच में विराम लेने से अलग फ़ाइल बनेगी क्या?","नहीं। विराम देकर फिर शुरू करने से वही एक रिकॉर्डिंग आगे चलती है।"],["माइक के बिना रिकॉर्ड कर सकते हैं क्या?","हाँ। माइक्रोफ़ोन वैकल्पिक है, इसलिए ख़ामोश डेमो या सिर्फ़ स्क्रीन की रिकॉर्डिंग भी हो सकती है।"]]]},"slideshow":{"bn":[[["৩০টি পর্যন্ত ছবি","ভ্রমণ, পরিবার বা পণ্যের ছবি পরপর সাজানো যায়।"],["প্রতি ছবির সময় ঠিক","প্রতিটি ছবি কতক্ষণ দেখাবে, নিজেই ঠিক করুন।"],["নরম ফেড ইফেক্ট","এক ছবি থেকে আরেক ছবিতে যাওয়া হয় মসৃণভাবে।"],["ঐচ্ছিক গান যোগ করুন","চাইলে গানসহ, না চাইলে গান ছাড়াই ভিডিও বানান।"],["16:9, 9:16 ও 1:1","ল্যান্ডস্কেপ, ভার্টিক্যাল ও স্কয়ার — তিন মাপই আছে।"]],"জন্মদিনের স্মৃতি, ক্লাসের প্রজেক্ট, দোকানের পণ্য বা ভ্রমণের ছবি একটানা ভিডিও হিসেবে শেয়ার করতে এটি সুবিধাজনক। ছবির ক্রম, প্রতি ছবির সময় ও মাপ ঠিক করে একটাই MP4 ফাইল পাওয়া যায়। গান ঐচ্ছিক, আর গান ছোট হলে তা লুপ হয়ে স্লাইডশোর শেষ পর্যন্ত চলে।",[["স্লাইডশো মোট কত লম্বা হবে?","ছবির সংখ্যার সঙ্গে প্রতি ছবির সময় গুণ করলেই মোট দৈর্ঘ্যের ধারণা পাবেন; যেমন ১০টি ছবি × ৩ সেকেন্ড মানে প্রায় ৩০ সেকেন্ড।"],["ফোনের জন্য কোন মাপ নেব?","খাড়া ফোন-ভিডিওর জন্য 9:16, টিভি বা YouTube-এর জন্য 16:9, আর স্কয়ার পোস্টের জন্য 1:1 বেছে নিন।"]]],"en":[[["Up To 30 Photos","Arrange travel, family or product photos in order."],["Time Per Photo","Decide how long each photo stays on screen."],["Soft Fade Effect","Photos blend smoothly from one to the next."],["Optional Music Included","Add a song if you like, or keep the video silent."],["16:9, 9:16 And 1:1","Landscape, vertical and square sizes are all included."]],"Birthday memories, a class project, shop products or travel photos are easy to share as one continuous video with this tool. Arrange the order, set the time per photo and the size, and download a single MP4 file. Music is optional, and if the song is shorter than the slideshow it loops until the end.",[["How long will the slideshow be?","Multiply the number of photos by the time per photo — for example, 10 photos at 3 seconds each makes about 30 seconds."],["Which size suits a phone?","Choose 9:16 for upright phone video, 16:9 for TV or YouTube, and 1:1 for a square post."]]],"hi":[[["30 तक तस्वीरें लगाएँ","यात्रा, परिवार या उत्पाद की तस्वीरें क्रम में रखी जा सकती हैं।"],["हर तस्वीर का समय तय","हर तस्वीर कितनी देर दिखेगी, खुद तय करें।"],["मुलायम फ़ेड इफ़ेक्ट","एक तस्वीर से दूसरी तस्वीर में बदलाव मुलायम होता है।"],["वैकल्पिक गाना जोड़ें","चाहें तो गाने के साथ, न चाहें तो बिना गाने वीडियो बनाएँ।"],["16:9, 9:16 व 1:1","लैंडस्केप, वर्टिकल व स्क्वायर — तीनों माप हैं।"]],"जन्मदिन की यादें, क्लास का प्रोजेक्ट, दुकान के उत्पाद या यात्रा की तस्वीरें एक लगातार वीडियो के रूप में साझा करने के लिए यह सुविधाजनक है। तस्वीरों का क्रम, हर तस्वीर का समय व माप तय करके एक ही MP4 फ़ाइल मिलती है। गाना वैकल्पिक है, और गाना छोटा हो तो वह लूप होकर स्लाइडशो के अंत तक चलता है।",[["स्लाइडशो कुल कितना लंबा होगा?","तस्वीरों की संख्या को हर तस्वीर के समय से गुणा करें — जैसे 10 तस्वीरें × 3 सेकंड मतलब लगभग 30 सेकंड।"],["फ़ोन के लिए कौन-सा माप लूँ?","खड़े फ़ोन-वीडियो के लिए 9:16, टीवी या YouTube के लिए 16:9, और स्क्वायर पोस्ट के लिए 1:1 चुनें।"]]]},"text":{"bn":[[["শুরু ও শেষ সময়","লেখা ঠিক কোন সেকেন্ডে আসবে আর যাবে, তা ঠিক করুন।"],["বাংলা যুক্তাক্ষর ঠিকঠাক বসে","বাংলা, हिन्दी ও English লেখা ভাঙা ছাড়াই দেখা যায়।"],["সাতটি জায়গা থেকে বাছুন","ভিডিওর কোন অংশে লেখা বসবে, নিজেই ঠিক করুন।"],["রঙ ও আকার নিজের মতো","শিরোনাম বড় আর ক্যাপশন ছোট রাখতে আকার বদলান।"],["শিরোনাম, নাম বা ঘোষণা","ক্যাপশন থেকে দোকানের অফারের ঘোষণা, সবই বসানো যায়।"]],"শিক্ষক, কনটেন্ট নির্মাতা বা ছোট ব্যবসায়ীর জন্য এটি সুবিধাজনক — পাঠের শিরোনাম, বক্তার নাম কিংবা অফারের ঘোষণা ঠিক দরকারি মুহূর্তে দেখানো যায়। লেখা পুরো ভিডিও জুড়ে রাখতে হয় না, শুরু ও শেষ সময় দিয়ে শুধু প্রাসঙ্গিক অংশেই রাখা যায়। জায়গা, রঙ ও আকার বেছে নিলে লেখা ছবির মূল বিষয় ঢেকে ফেলার ঝুঁকিও কমে।",[["বাংলা যুক্তাক্ষর ভেঙে যাবে কি?","না। বাংলা যুক্তাক্ষরসহ লেখা, हिन्दी ও English ঠিকমতো বসে।"],["লেখা মূল ছবি ঢেকে ফেললে কী করব?","সাতটি জায়গার অন্য একটি বেছে নিন, প্রয়োজনে আকার ছোট করুন এবং ছবির বিপরীত রঙ ব্যবহার করুন যাতে লেখা পড়া যায়।"]]],"en":[[["Set Start And End","Decide the exact seconds when the text appears and leaves."],["Bengali Conjuncts Render Correctly","Bengali, Hindi and English text display without breaking."],["Seven Positions To Choose","Place the text on the part of the frame that suits it."],["Your Colour And Size","Make titles bold and large, or captions small and neat."],["Titles, Names Or Announcements","From captions to a shop offer announcement, it all fits."]],"Teachers, creators and small businesses can show a lesson title, a speaker's name or an offer announcement at exactly the moment it matters. The text does not have to cover the whole video — start and end times keep it only where it belongs. Choosing the position, colour and size also helps it stay readable without hiding the main subject.",[["Will Bengali conjunct letters break?","No. Bengali text with conjuncts, Hindi and English all render correctly."],["What if the text covers the main subject?","Try another of the seven positions, reduce the size if needed, and pick a colour that contrasts with the picture so it stays readable."]]],"hi":[[["शुरू और अंत समय","टेक्स्ट ठीक किस सेकंड आएगा और जाएगा, यह तय करें।"],["बांग्ला संयुक्ताक्षर ठीक बैठते हैं","बांग्ला, हिन्दी व English टेक्स्ट बिना टूटे दिखता है।"],["सात जगहों से चुनें","वीडियो के किस हिस्से में टेक्स्ट बैठेगा, खुद तय करें।"],["रंग व आकार अपने हिसाब से","शीर्षक बड़ा और कैप्शन छोटा रखने के लिए आकार बदलें।"],["शीर्षक, नाम या घोषणा","कैप्शन से दुकान के ऑफ़र की घोषणा तक, सब लगाया जा सकता है।"]],"शिक्षक, कंटेंट निर्माता या छोटे व्यवसायी के लिए यह सुविधाजनक है — पाठ का शीर्षक, वक्ता का नाम या ऑफ़र की घोषणा ठीक ज़रूरी पल पर दिखाई जा सकती है। टेक्स्ट पूरे वीडियो में रखना ज़रूरी नहीं, शुरू व अंत समय देकर सिर्फ़ संबंधित हिस्से में रखा जा सकता है। जगह, रंग व आकार चुनने से टेक्स्ट के मुख्य विषय को ढकने का ख़तरा भी कम होता है।",[["बांग्ला संयुक्ताक्षर टूट जाएँगे क्या?","नहीं। संयुक्ताक्षरों समेत बांग्ला टेक्स्ट, हिन्दी व English ठीक बैठते हैं।"],["टेक्स्ट मुख्य तस्वीर ढक दे तो क्या करूँ?","सात जगहों में से दूसरी जगह चुनें, ज़रूरत हो तो आकार छोटा करें और तस्वीर से उल्टा रंग इस्तेमाल करें ताकि टेक्स्ट पढ़ा जा सके।"]]]},"thumbnail":{"bn":[[["সেরা ফ্রেম নিজে বাছুন","ভিডিও চালিয়ে ঠিক মুহূর্তটা ধরে কভার বানান।"],["1280×720 YouTube মাপ","YouTube কভারের ঠিক মাপে থাম্বনেইল তৈরি হয়।"],["1080×1920 ভার্টিক্যাল মাপ","খাড়া ভিডিওর কভারের জন্য ভার্টিক্যাল মাপও আছে।"],["শিরোনাম ও ছায়া যোগ","বড় শিরোনামের সঙ্গে ছায়া দিলে লেখা স্পষ্ট হয়।"],["JPG বা PNG ফরম্যাট","দরকার অনুযায়ী JPG কিংবা PNG কভার নিন।"]],"আলাদা এডিটর না খুলেই ভিডিওর সবচেয়ে আকর্ষণীয় মুহূর্ত থেকে কভার বানাতে চাইলে এটি কাজে লাগে, যেমন ক্লাসের ভিডিও, গল্পের পর্ব বা পণ্যের ক্লিপের জন্য। ফ্রেমের সময় ও শিরোনাম ঠিক করে YouTube-এর 1280×720 অথবা ভার্টিক্যাল 1080×1920 মাপ বেছে নেওয়া যায়। তৈরি কভার JPG বা PNG হিসেবে ডাউনলোড করা যায়।",[["ঠিক মুহূর্তের ফ্রেম পাব কীভাবে?","ভিডিওটা চালিয়ে পছন্দের মুহূর্তে থামান এবং সেই ফ্রেমের সময়টা ঠিক করে দিন।"],["উজ্জ্বল ফ্রেমে শিরোনাম পড়া যাবে কি?","শিরোনামের সঙ্গে ছায়া যোগ করলে উজ্জ্বল পটভূমিতেও লেখা আলাদা করে চোখে পড়ে।"]]],"en":[[["Pick The Best Frame","Play the video and capture the exact moment for the cover."],["1280×720 YouTube Size","Thumbnails are made at the exact YouTube cover size."],["1080×1920 Vertical Size","A vertical size is included for upright video covers."],["Title With A Shade","A shade behind the bold title keeps the words clear."],["JPG Or PNG Format","Download the cover as JPG or PNG, as you need."]],"This suits anyone who wants a cover from the most eye-catching moment of a video without opening a separate editor, whether for a class video, a story episode or a product clip. Set the frame time and title, then choose the 1280×720 YouTube size or the vertical 1080×1920 size. The finished cover downloads as JPG or PNG.",[["How do I catch the exact frame?","Play the video, pause at the moment you like, and set that frame time."],["Will the title read on a bright frame?","Adding the shade behind the title helps the words stand out even on a bright background."]]],"hi":[[["सबसे अच्छा फ़्रेम खुद चुनें","वीडियो चलाकर ठीक पल पकड़कर कवर बनाएँ।"],["1280×720 YouTube माप","थंबनेल YouTube कवर के ठीक माप में बनता है।"],["1080×1920 वर्टिकल माप","खड़े वीडियो के कवर के लिए वर्टिकल माप भी है।"],["शीर्षक व छाया जोड़ें","बड़े शीर्षक के साथ छाया देने से टेक्स्ट साफ़ दिखता है।"],["JPG या PNG फ़ॉर्मैट","ज़रूरत के हिसाब से JPG या PNG कवर लें।"]],"अलग एडिटर खोले बिना वीडियो के सबसे आकर्षक पल से कवर बनाना हो तो यह काम आता है, जैसे क्लास के वीडियो, कहानी के एपिसोड या उत्पाद क्लिप के लिए। फ़्रेम का समय व शीर्षक तय करके YouTube का 1280×720 या वर्टिकल 1080×1920 माप चुन सकते हैं। तैयार कवर JPG या PNG के रूप में डाउनलोड होता है।",[["ठीक पल का फ़्रेम कैसे मिलेगा?","वीडियो चलाकर पसंद के पल पर रोकें और उस फ़्रेम का समय तय कर दें।"],["चमकीले फ़्रेम पर शीर्षक पढ़ा जाएगा क्या?","शीर्षक के साथ छाया जोड़ने से चमकीली पृष्ठभूमि पर भी टेक्स्ट अलग दिखता है।"]]]},"voice":{"bn":[[["চারটি মজার ইফেক্ট","গভীর, চিপমাঙ্ক, রোবট ও ইকো — পছন্দমতো গলা বাছুন।"],["১০ সেকেন্ডের প্রিভিউ শুনুন","পুরো ফাইল বানানোর আগে ইফেক্টটা শুনে যাচাই করুন।"],["অডিও ও ভিডিও দুটোই","শুধু শব্দের ফাইল নয়, ভিডিওর গলাও বদলানো যায়।"],["গতিও বদলানো যায়","ইফেক্টের সঙ্গে গতি কমিয়ে-বাড়িয়ে চরিত্র ফুটিয়ে তুলুন।"],["পরিচয় আড়ালেও কাজে লাগে","নিজের গলা না চেনাতে চাইলে ইফেক্ট ব্যবহার করুন।"]],"মজার ক্লিপ, গল্পের চরিত্রের গলা বা নিজের পরিচয় আড়াল করে ধারাভাষ্য দিতে এই টুল কাজে লাগে। ইফেক্ট ও গতি বেছে প্রথম ১০ সেকেন্ড শুনে নিলে পুরো ফাইল বানানোর আগেই ফলাফল সম্পর্কে ধারণা পাওয়া যায়। ভিডিওতে গতি বদলালে ছবি ও শব্দ একসঙ্গে বদলায়, তাই সিঙ্ক নষ্ট হয় না।",[["পুরো ফাইলটা আগে শুনতে পারব কি?","প্রিভিউতে প্রথম ১০ সেকেন্ড শোনা যায়; পছন্দ হলে তারপর পুরো ফাইল তৈরি করুন।"],["চরিত্রের গলার জন্য কোন ইফেক্ট ভালো?","ভারী চরিত্রে গভীর, মজার ছোট চরিত্রে চিপমাঙ্ক, যন্ত্রের মতো গলায় রোবট আর ফাঁকা জায়গার অনুভূতিতে ইকো মানায় — প্রিভিউ শুনে ঠিক করুন।"]]],"en":[[["Four Fun Voice Effects","Deep, chipmunk, robot and echo — pick the voice you like."],["Hear 10-Second Preview","Check the effect before making the whole file."],["Audio And Video Both","Change voices in sound files and in videos alike."],["Speed Control Included Too","Slow down or speed up along with the effect for character."],["Useful For Hiding Identity","Use an effect when you do not want your voice recognised."]],"This suits funny clips, story character voices, or narration where you would rather not be recognised. Choose an effect and speed, then hear the first 10 seconds to judge the result before making the full file. On video, picture and sound change speed together, so sync is preserved.",[["Can I hear the whole file first?","The preview plays the first 10 seconds; if you like it, then make the full file."],["Which effect suits a character voice?","Deep for a heavy character, chipmunk for a small funny one, robot for a mechanical voice and echo for an empty-space feel — decide from the preview."]]],"hi":[[["चार मज़ेदार इफ़ेक्ट चुनें","गहरी, चिपमंक, रोबोट व इको — पसंद की आवाज़ चुनें।"],["10 सेकंड प्रीव्यू सुनें","पूरी फ़ाइल बनाने से पहले इफ़ेक्ट सुनकर जाँच लें।"],["ऑडियो व वीडियो दोनों","सिर्फ़ आवाज़ की फ़ाइल नहीं, वीडियो की आवाज़ भी बदल सकती है।"],["गति भी बदल सकते हैं","इफ़ेक्ट के साथ गति घटा-बढ़ाकर किरदार उभारें।"],["पहचान छिपाने में भी काम","अपनी आवाज़ न पहचानवाना चाहें तो इफ़ेक्ट इस्तेमाल करें।"]],"मज़ेदार क्लिप, कहानी के किरदार की आवाज़ या अपनी पहचान छिपाकर कमेंट्री देने के लिए यह टूल काम आता है। इफ़ेक्ट व गति चुनकर पहले 10 सेकंड सुन लें तो पूरी फ़ाइल बनाने से पहले नतीजे का अंदाज़ा मिल जाता है। वीडियो में गति बदलने पर तस्वीर व आवाज़ साथ बदलते हैं, इसलिए सिंक नहीं बिगड़ता।",[["पूरी फ़ाइल पहले सुन सकता हूँ क्या?","प्रीव्यू में पहले 10 सेकंड सुनाई देते हैं; पसंद आए तो फिर पूरी फ़ाइल बनाएँ।"],["किरदार की आवाज़ के लिए कौन-सा इफ़ेक्ट अच्छा?","भारी किरदार के लिए गहरी, छोटे मज़ेदार किरदार के लिए चिपमंक, मशीन जैसी आवाज़ के लिए रोबोट और ख़ाली जगह के एहसास के लिए इको ठीक रहता है — प्रीव्यू सुनकर तय करें।"]]]},"webcam":{"bn":[[["ক্যামেরা থেকে সরাসরি রেকর্ড","অ্যাপ ছাড়াই ব্রাউজার থেকে ভিডিও রেকর্ড করুন।"],["480p, 720p ও 1080p","দরকার অনুযায়ী রেকর্ডিংয়ের কোয়ালিটি বেছে নিন।"],["ঐচ্ছিক মাইক যোগ করুন","কথাসহ বা কথা ছাড়া, দুইভাবেই রেকর্ড করা যায়।"],["MP4 বা WebM ফরম্যাট","পছন্দের ফরম্যাটে রেকর্ডিং ডাউনলোড করুন।"],["ফাইল ডিভাইসেই থাকে","রেকর্ডিং আপলোড হয় না, আপনার কাছেই থাকে।"]],"ভিডিও বার্তা, অনলাইন ক্লাসের পরিচিতি, প্রেজেন্টেশন বা সোশ্যাল ক্লিপের জন্য আলাদা অ্যাপ না খুলেই রেকর্ড করা যায়। শুরুতে ব্রাউজার ক্যামেরা (ও মাইক বেছে নিলে মাইকের) অনুমতি চাইবে, সেই অনুমতি না দিলে রেকর্ডিং শুরু হবে না। কোয়ালিটি 480p, 720p বা 1080p থেকে বেছে নিয়ে MP4 বা WebM ফাইলে ডাউনলোড করা যায়।",[["মাইক ছাড়া শুধু ভিডিও রেকর্ড হবে কি?","হ্যাঁ। মাইক ঐচ্ছিক, তাই শুধু ক্যামেরার ছবি দিয়েও রেকর্ড করা যায়।"],["কোন কোয়ালিটি বেছে নেব?","স্পষ্ট ছবির জন্য 1080p, সাধারণ ক্লাস বা বার্তার জন্য 720p, আর ছোট ফাইলের জন্য 480p সুবিধাজনক।"]]],"en":[[["Record Straight From Camera","Record video from the browser with no app needed."],["480p, 720p And 1080p","Choose the recording quality that suits your need."],["Optional Microphone Included","Record with your voice, or without it if you prefer."],["MP4 Or WebM Format","Download the recording in the format you choose."],["File Stays On Device","The recording is not uploaded; it stays with you."]],"Video messages, class introductions, presentations or social clips can be recorded without opening a separate app. The browser will ask for camera permission first (and microphone permission if you enable the mic), and recording cannot start without it. Choose 480p, 720p or 1080p quality and download the result as MP4 or WebM.",[["Can I record video without the mic?","Yes. The microphone is optional, so camera-only recording works too."],["Which quality should I pick?","1080p for the clearest picture, 720p for everyday classes or messages, and 480p when you want a smaller file."]]],"hi":[[["कैमरे से सीधे रिकॉर्ड","बिना ऐप ब्राउज़र से वीडियो रिकॉर्ड करें।"],["480p, 720p व 1080p","ज़रूरत के हिसाब से रिकॉर्डिंग की क्वालिटी चुनें।"],["वैकल्पिक माइक जोड़ें","आवाज़ के साथ या बिना आवाज़, दोनों तरह रिकॉर्ड हो सकता है।"],["MP4 या WebM फ़ॉर्मैट","पसंद के फ़ॉर्मैट में रिकॉर्डिंग डाउनलोड करें।"],["फ़ाइल डिवाइस पर ही रहती","रिकॉर्डिंग अपलोड नहीं होती, आपके पास ही रहती है।"]],"वीडियो संदेश, ऑनलाइन क्लास का परिचय, प्रेज़ेंटेशन या सोशल क्लिप के लिए अलग ऐप खोले बिना रिकॉर्ड किया जा सकता है। शुरू में ब्राउज़र कैमरे की (और माइक चुनने पर माइक की) अनुमति माँगेगा, वह अनुमति न दें तो रिकॉर्डिंग शुरू नहीं होगी। क्वालिटी 480p, 720p या 1080p से चुनकर MP4 या WebM फ़ाइल में डाउनलोड किया जा सकता है।",[["माइक के बिना सिर्फ़ वीडियो रिकॉर्ड होगा क्या?","हाँ। माइक वैकल्पिक है, इसलिए सिर्फ़ कैमरे की तस्वीर से भी रिकॉर्ड किया जा सकता है।"],["कौन-सी क्वालिटी चुनूँ?","साफ़ तस्वीर के लिए 1080p, आम क्लास या संदेश के लिए 720p, और छोटी फ़ाइल के लिए 480p सुविधाजनक है।"]]]},"addmusic":{"bn":[[["নিজের গান ভিডিওতে বসান","ভিডিও আর গানের ফাইল দিলেই গানটা ভিডিওর ওপর বসে যাবে।"],["আসল শব্দ রেখে বা বাদে","ভিডিওর নিজের শব্দ রাখতেও পারেন, পুরোপুরি বাদও দিতে পারেন।"],["দুই ভলিউমের ব্যালান্স","গান আর আসল শব্দের ভলিউম আলাদা করে মিলিয়ে নেওয়া যায়।"],["গান নিজে লুপ বা ট্রিম","ছোট গান লুপ হয়ে শেষ পর্যন্ত চলে, লম্বা গান ভিডিওর দৈর্ঘ্যে কেটে যায়।"],["কথার নিচে হালকা মিউজিক","আসল শব্দের নিচে গান হালকা করে রাখলে কথা শোনা যায়, আবহও থাকে।"]],"নীরব ক্লিপে প্রাণ আনা, ভ্রমণের ভিডিওতে ব্যাকগ্রাউন্ড গান, কিংবা কথার ভিডিওর নিচে হালকা মিউজিক — এসবেই টুলটি লাগে। গানের দৈর্ঘ্য নিয়ে ভাবতে হবে না: ছোট হলে লুপ হবে, লম্বা হলে ভিডিও শেষ হলেই থেমে যাবে।",[["কথা যাতে শোনা যায়, ভলিউম কীভাবে রাখব?","আসল শব্দ রেখে গানের ভলিউম তার চেয়ে কম রাখুন। কথা প্রধান হলে গান শুধু আবহ হিসেবে হালকা থাকলেই ভালো শোনায়।"],["ভিডিওর আসল শব্দ একদম বাদ দেওয়া যাবে?","যাবে। আসল শব্দ বাদ দেওয়ার বিকল্প বেছে নিলে তৈরি ভিডিওতে শুধু আপনার দেওয়া গানটাই শোনা যাবে।"]]],"en":[[["Your song on your video","Give it a video and a song file, and the song is laid over the video."],["Keep or drop original sound","The video's own sound can stay, or be removed completely."],["Balance both volumes","Set the song volume and the original sound volume separately."],["Song loops or trims itself","A short song loops to the end; a long one is cut to the video's length."],["Soft music under speech","Keep the music low under the original sound and speech stays clear, mood intact."]],"Bringing a silent clip to life, putting background music on a travel video, or laying soft music under a talking video — that is this tool's territory. The song's length needs no planning: short songs loop, and long ones stop when the video ends.",[["How do I keep speech audible over the music?","Keep the original sound and set the song volume below it. When speech is the point, the music works best as a quiet backdrop."],["Can the original sound be removed entirely?","Yes. Choose to drop the original sound and the finished video will carry only the song you gave it."]]],"hi":[[["अपना गाना वीडियो में लगाएँ","वीडियो और गाने की फ़ाइल देते ही गाना वीडियो के ऊपर बैठ जाएगा।"],["असली आवाज़ रखकर या हटाकर","वीडियो की अपनी आवाज़ रख भी सकते हैं, पूरी तरह हटा भी सकते हैं।"],["दोनों वॉल्यूम का संतुलन","गाने और असली आवाज़ का वॉल्यूम अलग-अलग मिलाया जा सकता है।"],["गाना अपने-आप लूप / ट्रिम","छोटा गाना लूप होकर अंत तक चलता है, लंबा गाना वीडियो की लंबाई पर कटता है।"],["बात के नीचे हल्का म्यूज़िक","असली आवाज़ के नीचे गाना हल्का रखने से बात सुनाई देती है, माहौल भी रहता है।"]],"चुप क्लिप में जान डालना, सफ़र के वीडियो में बैकग्राउंड गाना, या बात वाले वीडियो के नीचे हल्का म्यूज़िक — इन्हीं कामों में यह टूल लगता है। गाने की लंबाई की चिंता नहीं: छोटा हो तो लूप होगा, लंबा हो तो वीडियो ख़त्म होते ही रुक जाएगा।",[["बात सुनाई दे, इसके लिए वॉल्यूम कैसे रखूँ?","असली आवाज़ रखकर गाने का वॉल्यूम उससे कम रखें। बात मुख्य हो तो गाना सिर्फ़ हल्का माहौल बनकर रहे, तभी अच्छा सुनाई देता है।"],["वीडियो की असली आवाज़ पूरी तरह हटाई जा सकती है?","हाँ। असली आवाज़ हटाने का विकल्प चुनने पर तैयार वीडियो में सिर्फ़ आपका दिया गाना ही सुनाई देगा।"]]]},"compressmp4":{"bn":[[["চার মাত্রার কমপ্রেশন","হালকা থেকে জোরালো — ফাইল কতটা ছোট করবেন, চার মাত্রা থেকে বেছে নিন।"],["1080p থেকে 360p রেজোলিউশন","দরকার অনুযায়ী রেজোলিউশন নামিয়ে ফাইলের মাপ আরও কমানো যায়।"],["আগের ও পরের মাপের তুলনা","তৈরি হলে আগের আর পরের ফাইলের মাপ পাশাপাশি দেখে সিদ্ধান্ত নিন।"],["পাঠানো ও আপলোডের আগে","হোয়াটসঅ্যাপ, ইমেল বা আপলোডের মাপের সীমায় আটকালে আগে ছোট করে নিন।"],["ব্রাউজারেই কমপ্রেস, আপলোড ছাড়া","ভিডিও সার্ভারে যায় না; কমপ্রেসন আপনার ব্রাউজারেই হয়, ওয়াটারমার্ক ছাড়া।"]],"ফোনে তোলা বড় ভিডিও পরিবারকে পাঠানো, ইমেলে জুড়ে দেওয়া, কিংবা ধীর ইন্টারনেটে আপলোড — এসব ক্ষেত্রে মাপ কমানোই মূল কাজ। শুধু MP4 ফাইলের জন্য এই টুল; ভারসাম্যপূর্ণ মাত্রা আর 720p দিয়ে শুরু করলেই সাধারণত ভালো ফল পাওয়া যায়।",[["কোন রেজোলিউশন বেছে নেব?","ফোনে দেখার জন্য 720p সাধারণত যথেষ্ট। মাপের সীমা খুব কড়া হলে 480p বা 360p নিন, তবে বড় পর্দায় ছবি নরম দেখাতে পারে।"],["একই ভিডিও বারবার কমপ্রেস করা যাবে?","যাবে, কিন্তু প্রতিবার আবার এনকোড হওয়ায় মান একটু করে কমে। তাই আসল ফাইল থেকে একবারেই দরকারি মাত্রায় কমপ্রেস করা ভালো।"]]],"en":[[["Four compression levels","From gentle to strong — pick how much smaller the file should get."],["1080p down to 360p resolution","Lower the resolution as needed to bring the file size down further."],["Before and after size comparison","When it finishes, compare the original and new sizes side by side."],["Before sending or uploading","Shrink first when a WhatsApp, email or upload size limit is in the way."],["Compressed in your browser","The video never goes to a server; compression runs in your browser, watermark-free."]],"Sending a big phone video to family, attaching it to an email, or uploading over a slow connection — those are the moments shrinking matters. This tool works on MP4 files, and starting with the balanced level at 720p usually gives a good result.",[["Which resolution should I choose?","720p is usually plenty for watching on a phone. If a size limit is strict, take 480p or 360p, though the picture may look soft on a big screen."],["Can I compress the same video again?","You can, but each pass re-encodes and quality drops a little every time. Compressing once from the original, at the level you need, works better."]]],"hi":[[["चार मात्रा का कंप्रेशन","हल्के से तेज़ तक — फ़ाइल कितनी छोटी करनी है, चार मात्रा में से चुनें।"],["1080p से 360p रिज़ॉल्यूशन","ज़रूरत के हिसाब से रिज़ॉल्यूशन घटाकर फ़ाइल का साइज़ और कम किया जा सकता है।"],["पहले और बाद के साइज़ की तुलना","तैयार होने पर पहले और बाद की फ़ाइल का साइज़ साथ-साथ देखकर तय करें।"],["भेजने व अपलोड से पहले","WhatsApp, ईमेल या अपलोड की साइज़ सीमा अटके तो पहले फ़ाइल छोटी कर लें।"],["ब्राउज़र में ही कंप्रेस","वीडियो सर्वर पर नहीं जाता; कंप्रेशन आपके ब्राउज़र में होता है, बिना वॉटरमार्क।"]],"फ़ोन से लिया बड़ा वीडियो परिवार को भेजना, ईमेल में जोड़ना, या धीमे इंटरनेट पर अपलोड करना — इन मौक़ों पर साइज़ घटाना ही असली काम है। यह टूल सिर्फ़ MP4 फ़ाइल के लिए है; संतुलित मात्रा और 720p से शुरू करने पर आम तौर पर अच्छा नतीजा मिलता है।",[["कौन-सा रिज़ॉल्यूशन चुनूँ?","फ़ोन में देखने के लिए 720p आम तौर पर काफ़ी है। साइज़ की सीमा बहुत सख़्त हो तो 480p या 360p लें, पर बड़ी स्क्रीन पर तस्वीर नरम दिख सकती है।"],["एक ही वीडियो बार-बार कंप्रेस किया जा सकता है?","किया जा सकता है, लेकिन हर बार फिर एनकोड होने से क्वालिटी थोड़ी-थोड़ी घटती है। असली फ़ाइल से एक ही बार ज़रूरी मात्रा में कंप्रेस करना बेहतर है।"]]]},"gifmp4":{"bn":[[["এক থেকে পাঁচবার লুপ","অ্যানিমেশনটা কতবার চলবে, এক থেকে পাঁচবারের মধ্যে নিজে ঠিক করুন।"],["GIF-এর চেয়ে অনেক ছোট","একই অ্যানিমেশন MP4-তে অনেক ছোট ফাইলে চলে, পাঠানো আর আপলোড সহজ হয়।"],["Reels ও Shorts-এর উপযোগী","যেখানে GIF সরাসরি আপলোড হয় না, সেখানে MP4 ভিডিও হিসেবে দেওয়া যায়।"],["বিজোড় মাপে নিজে প্যাড","GIF-এর মাপ বিজোড় হলে MP4-র জন্য দরকারি প্যাডিং নিজে থেকেই যোগ হয়।"],["ব্রাউজারেই তৈরি, সাইন-আপ ছাড়া","অ্যাকাউন্ট খোলা বা ফাইল আপলোড ছাড়াই ব্রাউজারে MP4 তৈরি হয়ে যায়।"]],"মিম, প্রতিক্রিয়ার অ্যানিমেশন বা ছোট লুপিং ক্লিপ চ্যাটে পাঠাতে, Reels-এ তুলতে কিংবা ওয়েবপেজে হালকা রাখতে এই রূপান্তর কাজে লাগে। GIF-এ শব্দ থাকে না, তাই তৈরি MP4-ও শব্দহীন হবে — গান চাইলে পরে গান যোগ করার টুল ব্যবহার করুন।",[["কতবার লুপ করা ভালো?","একবারই সাধারণত যথেষ্ট। খুব ছোট অ্যানিমেশন হলে দুই-তিনবার লুপ করলে দর্শক সেটা ঠিকমতো দেখার সময় পায়।"],["GIF-এর মাপ বিজোড় হলে কী হবে?","MP4-র জন্য দরকারি প্যাডিং টুল নিজে থেকেই যোগ করে দেয়, আপনাকে আলাদা করে মাপ বদলাতে হবে না।"]]],"en":[[["Loop it one to five times","Decide yourself how many times the animation plays, from once to five times."],["Far smaller than the GIF","The same animation runs from a much smaller MP4 file, easier to send and upload."],["Fit for Reels and Shorts","Where a GIF will not upload directly, the MP4 goes in as a video instead."],["Odd sizes padded automatically","If the GIF has odd dimensions, the padding MP4 needs is added for you."],["Made in the browser, no sign-up","The MP4 is created in your browser — no account, no upload, no watermark."]],"This conversion helps when a meme, a reaction animation or a short looping clip needs to go into a chat, onto Reels, or onto a web page without weighing it down. A GIF carries no sound, so the MP4 is silent too — add a song afterwards with the Add Music tool if you want one.",[["How many loops should I choose?","Once is usually enough. For a very short animation, two or three loops give viewers time to actually see it."],["What if my GIF has odd dimensions?","The tool adds the padding MP4 requires automatically, so you do not need to resize anything yourself."]]],"hi":[[["एक से पाँच बार लूप","एनिमेशन कितनी बार चले, एक से पाँच बार के बीच खुद तय करें।"],["GIF से बहुत छोटी फ़ाइल","वही एनिमेशन MP4 में बहुत छोटी फ़ाइल में चलता है, भेजना और अपलोड आसान होता है।"],["Reels व Shorts के लायक़","जहाँ GIF सीधे अपलोड नहीं होता, वहाँ MP4 वीडियो के रूप में दिया जा सकता है।"],["विषम माप में अपने-आप पैड","GIF का माप विषम हो तो MP4 के लिए ज़रूरी पैडिंग अपने-आप जुड़ जाती है।"],["ब्राउज़र में ही, बिना साइन-अप","अकाउंट खोले या फ़ाइल अपलोड किए बिना ब्राउज़र में MP4 तैयार हो जाता है।"]],"मीम, प्रतिक्रिया वाला एनिमेशन या छोटी लूपिंग क्लिप चैट में भेजनी हो, Reels पर डालनी हो या वेबपेज हल्का रखना हो — वहाँ यह बदलाव काम आता है। GIF में आवाज़ नहीं होती, इसलिए तैयार MP4 भी बिना आवाज़ का होगा; गाना चाहिए तो बाद में गाना जोड़ने वाला टूल इस्तेमाल करें।",[["कितनी बार लूप करना अच्छा है?","एक बार आम तौर पर काफ़ी है। बहुत छोटा एनिमेशन हो तो दो-तीन बार लूप करने से दर्शक को उसे ठीक से देखने का समय मिलता है।"],["GIF का माप विषम हो तो क्या होगा?","MP4 के लिए ज़रूरी पैडिंग टूल अपने-आप जोड़ देता है, आपको अलग से माप बदलना नहीं पड़ेगा।"]]]},"imgcompress":{"bn":[[["কোয়ালিটি স্লাইডার 10–100","স্লাইডার ঘুরিয়ে ছবির মান আর ফাইলের মাপের ভারসাম্য নিজে ঠিক করুন।"],["সর্বোচ্চ প্রস্থের পছন্দ","ছবি কতটা চওড়া থাকবে তা বেঁধে দিলে মাপ আরও কমে আসে।"],["JPG বা আরও ছোট WebP","সাধারণ ব্যবহারে JPG, ওয়েবের জন্য আরও ছোট WebP — যেটা লাগে নিন।"],["আগের ও পরের মাপের তুলনা","ডাউনলোডের আগেই আগের আর পরের ফাইলের মাপ পাশাপাশি দেখে নিন।"],["canvas দিয়ে ব্রাউজারেই কাজ","ছবি আপলোড হয় না; ব্রাউজারের canvas দিয়েই ছোট করা হয়, ওয়াটারমার্ক ছাড়া।"]],"ওয়েবসাইটে ছবি হালকা রাখা, অনলাইন ফর্মের মাপের সীমায় ছবি মেলানো, কিংবা মেসেজে দ্রুত পাঠানো — এই কাজগুলোতেই ছবি কমপ্রেসর লাগে। আউটপুট JPG বা WebP হয়; WebP সাধারণত একই মানে আরও ছোট হয়।",[["কোয়ালিটি কতটা নামানো নিরাপদ?","মাঝামাঝি মান থেকে শুরু করে আগের-পরের মাপ দেখুন। মান খুব নামালে ছবিতে দাগ-দাগ ভাব আসতে পারে, তাই ডাউনলোডের আগে ফলটা দেখে নিন।"],["সর্বোচ্চ প্রস্থ কমালে ছবির কী হবে?","ছবিটা সেই প্রস্থে ছোট হয়ে যাবে, ফলে ফাইলের মাপও কমবে। যেখানে ছবি ছোট আকারেই দেখানো হবে, সেখানে এতে মানের ক্ষতি প্রায় বোঝা যায় না।"]]],"en":[[["Quality slider from 10 to 100","Turn the slider to set your own balance between picture quality and file size."],["Maximum width choices","Cap how wide the picture stays and the file size comes down further."],["JPG, or even smaller WebP","JPG for general use, WebP when the web needs an even smaller file."],["Before and after size comparison","See the original and new file sizes side by side before you download."],["Done on the browser canvas","The picture is never uploaded; the browser canvas shrinks it, watermark-free."]],"Keeping website images light, fitting a photo inside an online form's size limit, or sending one quickly in a message — that is where an image compressor earns its place. The output is JPG or WebP, and WebP is usually smaller at the same quality.",[["How far can I safely lower the quality?","Start around the middle and watch the before and after sizes. Pushing quality too low can leave visible marks on the picture, so check the result before downloading."],["What happens if I lower the maximum width?","The picture is scaled down to that width, and the file gets smaller with it. Where the image will only be shown small, the difference is barely noticeable."]]],"hi":[[["क्वालिटी स्लाइडर 10–100","स्लाइडर घुमाकर तस्वीर की क्वालिटी और फ़ाइल के साइज़ का संतुलन खुद तय करें।"],["अधिकतम चौड़ाई का विकल्प","तस्वीर कितनी चौड़ी रहे, यह तय करने से साइज़ और कम हो जाता है।"],["JPG या और छोटा WebP","आम इस्तेमाल के लिए JPG, वेब के लिए और छोटा WebP — जो चाहिए लें।"],["पहले और बाद के साइज़ की तुलना","डाउनलोड से पहले पहले और बाद की फ़ाइल का साइज़ साथ-साथ देख लें।"],["canvas से ब्राउज़र में ही काम","तस्वीर अपलोड नहीं होती; ब्राउज़र के canvas से ही छोटी होती है, बिना वॉटरमार्क।"]],"वेबसाइट की तस्वीरें हल्की रखना, ऑनलाइन फ़ॉर्म की साइज़ सीमा में फ़ोटो मिलाना, या संदेश में जल्दी भेजना — इन्हीं कामों में तस्वीर कंप्रेसर लगता है। आउटपुट JPG या WebP होता है; WebP आम तौर पर उसी क्वालिटी में और छोटा होता है।",[["क्वालिटी कितनी घटाना सुरक्षित है?","बीच की क्वालिटी से शुरू करके पहले और बाद का साइज़ देखें। क्वालिटी बहुत घटाने से तस्वीर में धब्बे-से दिख सकते हैं, इसलिए डाउनलोड से पहले नतीजा देख लें।"],["अधिकतम चौड़ाई घटाने से तस्वीर का क्या होगा?","तस्वीर उस चौड़ाई में छोटी हो जाएगी, और फ़ाइल का साइज़ भी घटेगा। जहाँ तस्वीर छोटे आकार में ही दिखेगी, वहाँ फ़र्क़ लगभग समझ नहीं आता।"]]]},"speed":{"bn":[[["0.25x থেকে 4x গতি","চার ভাগের এক ভাগ ধীর থেকে চার গুণ দ্রুত — পুরো পরিসরটাই হাতে পাবেন।"],["প্রিসেট বাটন ও স্লাইডার","তাড়াতাড়ি প্রিসেট বাটনে, আর নিখুঁত গতির জন্য স্লাইডারে ঠিক করুন।"],["পিচ ঠিক রেখে শব্দ","গতি বদলালেও গলা মোটা বা চিকন শোনাবে না, পিচ আগের মতোই থাকবে।"],["চাইলে শব্দ ছাড়াও","খুব ধীর বা খুব দ্রুত গতিতে শব্দ বাদ দিয়ে শুধু ছবিটা নেওয়া যায়।"],["স্লো-মোশন ও টাইম-ল্যাপস","খেলার মুহূর্ত ধীর করে দেখা, লম্বা প্রক্রিয়া দ্রুত দেখানো — দুটোই এক টুলে।"]],"নাচের ধাপ ধীরে শেখা, খেলার মুহূর্ত খুঁটিয়ে দেখা, কিংবা রান্না-আঁকা-তৈরির লম্বা প্রক্রিয়া ছোট করে দেখানোতে এই টুল লাগে। গতি দ্বিগুণ হলে ভিডিওর দৈর্ঘ্য প্রায় অর্ধেক, আর অর্ধেক গতিতে দৈর্ঘ্য প্রায় দ্বিগুণ হয়ে যায়।",[["গতি বদলালে ভিডিওর দৈর্ঘ্য কতটা বদলাবে?","দৈর্ঘ্য গতির উল্টো অনুপাতে বদলায়: 2x গতিতে প্রায় অর্ধেক সময়, 0.5x গতিতে প্রায় দ্বিগুণ সময় লাগবে।"],["প্রিসেট বাটন আর স্লাইডারের মধ্যে কোনটা ব্যবহার করব?","সাধারণ গতির জন্য প্রিসেট বাটনই দ্রুত। 1.25x-এর মতো মাঝামাঝি নির্দিষ্ট গতি চাইলে স্লাইডার দিয়ে ঠিক করুন।"]]],"en":[[["0.25x to 4x speed range","From quarter speed to four times faster — the whole range is in your hands."],["Preset buttons and a slider","Use the presets for speed, and the slider when you want an exact pace."],["Sound with pitch preserved","Voices do not go deep or squeaky when the speed changes; the pitch stays put."],["Or no sound at all","At very slow or very fast speeds, drop the sound and keep just the picture."],["Slow motion and time-lapse","Stretch a sporting moment or squeeze a long process — both in one tool."]],"Learning dance steps slowly, studying a moment from a match, or squeezing a long cooking, drawing or building process into a short clip — that is where this tool fits. Doubling the speed roughly halves the length, and half speed roughly doubles it.",[["How much will the length change?","Length moves opposite to speed: at 2x the video runs about half as long, and at 0.5x about twice as long."],["Preset buttons or the slider — which should I use?","Presets are quicker for common speeds. Reach for the slider when you want a specific in-between pace, like 1.25x."]]],"hi":[[["0.25x से 4x गति","चौथाई धीमी से चार गुना तेज़ तक — पूरी सीमा आपके हाथ में है।"],["प्रीसेट बटन व स्लाइडर","जल्दी के लिए प्रीसेट बटन, और ठीक गति के लिए स्लाइडर से तय करें।"],["पिच ठीक रखकर आवाज़","गति बदलने पर भी गला भारी या पतला नहीं सुनाई देगा, पिच वैसी ही रहेगी।"],["चाहें तो बिना आवाज़ भी","बहुत धीमी या बहुत तेज़ गति पर आवाज़ हटाकर सिर्फ़ तस्वीर ली जा सकती है।"],["स्लो-मोशन व टाइम-लैप्स","खेल का पल धीरे देखना, लंबी प्रक्रिया तेज़ दिखाना — दोनों एक ही टूल में।"]],"नाच के कदम धीरे सीखना, मैच का कोई पल ग़ौर से देखना, या खाना बनाने, चित्र बनाने जैसी लंबी प्रक्रिया छोटी करके दिखाना — वहाँ यह टूल काम आता है। गति दोगुनी करने पर वीडियो की लंबाई लगभग आधी, और आधी गति पर लगभग दोगुनी हो जाती है।",[["गति बदलने पर वीडियो की लंबाई कितनी बदलेगी?","लंबाई गति के उलटे अनुपात में बदलती है: 2x गति पर लगभग आधा समय, 0.5x गति पर लगभग दोगुना समय लगेगा।"],["प्रीसेट बटन और स्लाइडर में से क्या इस्तेमाल करूँ?","आम गति के लिए प्रीसेट बटन तेज़ है। 1.25x जैसी बीच की कोई ठीक गति चाहिए तो स्लाइडर से तय करें।"]]]},"subtitles":{"bn":[[["SRT ফাইল থেকে সরাসরি","আপনার SRT সাবটাইটেল ফাইলের লেখা সময় অনুযায়ী ভিডিওতে বসে যায়।"],["ছবির ওপরেই burn-in","লেখা ভিডিওর ছবির অংশ হয়ে যায়, তাই যেকোনো প্লেয়ারেই দেখা যায়।"],["বাংলা ও হিন্দি ঠিকঠাক","বাংলা আর হিন্দি লেখা পেজের ফন্ট দিয়ে আঁকা হয় বলে অক্ষর ভাঙে না।"],["আকার ও রঙের পছন্দ","লেখার আকার আর রঙ বেছে নিয়ে পর্দায় পড়ার মতো করে সাজান।"],["সর্বোচ্চ 250টি cue পর্যন্ত","একটি SRT ফাইলের 250টি পর্যন্ত সাবটাইটেল লাইন একবারে বসানো যায়।"]],"শব্দ ছাড়া দেখা সোশ্যাল মিডিয়া ভিডিও, ক্লাসের রেকর্ডিং, কিংবা অন্য ভাষার দর্শকের জন্য ভিডিও — সব জায়গাতেই burn-in সাবটাইটেল নির্ভরযোগ্য, কারণ লেখা ছবির সঙ্গেই থাকে। SRT ফাইলে 250টির বেশি cue থাকলে ফাইলটা ভাগ করে নিতে হবে।",[["SRT ফাইলে 250টির বেশি cue থাকলে কী করব?","একবারে সর্বোচ্চ 250টি cue বসানো যায়। তার বেশি থাকলে SRT ফাইলটা ছোট ছোট অংশে ভাগ করে ভিডিওর অংশ অনুযায়ী বসান।"],["সাবটাইটেলের সময় মিলছে না, টুল কি ঠিক করে দেবে?","না, লেখা SRT ফাইলে দেওয়া সময় অনুযায়ীই বসে। সময় এগিয়ে-পিছিয়ে থাকলে আগে SRT ফাইলের সময় ঠিক করে তারপর বসান।"]]],"en":[[["Straight from an SRT file","The lines in your SRT subtitle file are placed on the video at their times."],["Burned into the picture","The text becomes part of the picture itself, so it shows in every player."],["Bengali and Hindi render correctly","Bengali and Hindi text is drawn with the page fonts, so characters never break."],["Text size and colour choices","Pick the text size and colour so the lines stay easy to read on screen."],["Up to 250 cues at once","As many as 250 subtitle lines from one SRT file can be burned in together."]],"Social media videos watched on mute, class recordings, or a video meant for viewers of another language — burned-in subtitles hold up everywhere because the text travels with the picture. If your SRT file has more than 250 cues, split it into parts first.",[["What if my SRT file has more than 250 cues?","Up to 250 cues can be burned in at once. For more than that, split the SRT into smaller parts and apply each part to its section of the video."],["The subtitle timing is off — will the tool fix it?","No, lines are placed at the times written in the SRT file. If the timing runs early or late, correct the times in the SRT first, then burn them in."]]],"hi":[[["SRT फ़ाइल से सीधे","आपकी SRT सबटाइटल फ़ाइल की पंक्तियाँ समय के हिसाब से वीडियो में बैठ जाती हैं।"],["तस्वीर के ऊपर burn-in","लेख तस्वीर का हिस्सा बन जाता है, इसलिए हर प्लेयर में दिखता है।"],["बांग्ला व हिन्दी सही आता है","बांग्ला और हिन्दी लेख पेज के फ़ॉन्ट से बनता है, इसलिए अक्षर टूटता नहीं।"],["आकार व रंग का विकल्प","लेख का आकार और रंग चुनकर स्क्रीन पर पढ़ने लायक़ बनाएँ।"],["अधिकतम 250 cue तक","एक SRT फ़ाइल की 250 तक सबटाइटल पंक्तियाँ एक बार में लगाई जा सकती हैं।"]],"बिना आवाज़ देखे जाने वाले सोशल मीडिया वीडियो, कक्षा की रिकॉर्डिंग, या दूसरी भाषा के दर्शकों के लिए वीडियो — हर जगह burn-in सबटाइटल भरोसेमंद है, क्योंकि लेख तस्वीर के साथ ही रहता है। SRT फ़ाइल में 250 से ज़्यादा cue हों तो फ़ाइल को हिस्सों में बाँटना होगा।",[["SRT फ़ाइल में 250 से ज़्यादा cue हों तो क्या करूँ?","एक बार में अधिकतम 250 cue लगाए जा सकते हैं। उससे ज़्यादा हों तो SRT फ़ाइल को छोटे हिस्सों में बाँटकर वीडियो के हिस्से के हिसाब से लगाएँ।"],["सबटाइटल का समय नहीं मिल रहा, क्या टूल ठीक कर देगा?","नहीं, पंक्तियाँ SRT फ़ाइल में दिए समय के हिसाब से ही बैठती हैं। समय आगे-पीछे हो तो पहले SRT फ़ाइल का समय ठीक करके फिर लगाएँ।"]]]},"webmmp4":{"bn":[[["তিন মাত্রার মানের পছন্দ","ফাইলের মাপ আর ছবির মানের মধ্যে নিজের প্রয়োজনমতো ভারসাম্য বেছে নিন।"],["শব্দসহ সাধারণ MP4","WebM-এ শব্দ থাকলে তৈরি MP4-তেও সেই শব্দ থেকে যাবে।"],["ফোনে চলার মতো ফাইল","যে WebM ফোনে খুলছিল না, MP4 হলে সাধারণ প্লেয়ারেই চলার কথা।"],["এডিটরে নেওয়ার সুবিধা","এডিটিং সফটওয়্যারে WebM না নিলে আগে MP4 করে তারপর কাজ শুরু করুন।"],["ব্রাউজারেই রূপান্তর, আপলোড ছাড়া","ফাইল সার্ভারে পাঠাতে হয় না; রূপান্তর আপনার ব্রাউজারেই হয়, ওয়াটারমার্ক ছাড়া।"]],"স্ক্রিন রেকর্ডিং পাঠানো, ওয়েব থেকে নামানো ক্লিপ ফোনে দেখা, কিংবা এডিটিংয়ে বসানোর আগে ফরম্যাট মেলানো — এই তিন কাজেই টুলটি সবচেয়ে বেশি লাগে। মনে রাখবেন, পুরো ভিডিও আবার এনকোড হয় বলে লম্বা WebM ফাইলে কিছুটা সময় লাগতে পারে।",[["কোন মানের মাত্রা বেছে নেব?","সাধারণ ব্যবহারে ভারসাম্যপূর্ণ মানই যথেষ্ট। ছবির মান সবচেয়ে জরুরি হলে উঁচু মাত্রা, আর ফাইল ছোট রাখা জরুরি হলে নিচু মাত্রা বেছে নিন।"],["WebM ফাইলে শব্দ না থাকলে MP4-তে শব্দ আসবে?","না। WebM-এ শব্দ থাকলেই তা MP4-তে যাবে; শব্দহীন WebM থেকে শব্দহীন MP4-ই তৈরি হবে।"]]],"en":[[["Three quality levels to pick","Choose your own balance between file size and picture quality."],["Plain MP4 with sound","If the WebM has sound, the finished MP4 keeps that sound too."],["A file phones can play","A WebM that would not open on a phone should play in ordinary players once it is MP4."],["Ready for your editor","When editing software refuses a WebM, convert it to MP4 first, then start work."],["Converted in your browser","Nothing is uploaded to a server; the conversion runs in your browser, with no watermark."]],"This tool earns its keep in three moments: sending a screen recording to someone, watching a clip downloaded from the web on your phone, and matching the format before an edit. Because the whole video is re-encoded, a long WebM file can take a little while.",[["Which quality level should I pick?","Balanced is enough for everyday use. Choose the higher level when picture quality matters most, and the lower one when keeping the file small matters more."],["Will a silent WebM gain sound as MP4?","No. Sound carries over only if the WebM has sound; a silent WebM becomes a silent MP4."]]],"hi":[[["तीन मात्रा की क्वालिटी","फ़ाइल के साइज़ और तस्वीर की क्वालिटी के बीच अपना संतुलन खुद चुनें।"],["आवाज़ समेत साधारण MP4","WebM में आवाज़ हो तो तैयार MP4 में भी वह आवाज़ रहेगी।"],["फ़ोन में चलने वाली फ़ाइल","जो WebM फ़ोन में नहीं खुल रहा था, MP4 होने पर साधारण प्लेयर में चलना चाहिए।"],["एडिटर के लिए तैयार","एडिटिंग सॉफ़्टवेयर WebM न ले तो पहले MP4 बनाकर फिर काम शुरू करें।"],["ब्राउज़र में ही बदलाव","फ़ाइल सर्वर पर नहीं जाती; बदलाव आपके ब्राउज़र में होता है, बिना वॉटरमार्क।"]],"यह टूल तीन मौक़ों पर सबसे काम आता है: स्क्रीन रिकॉर्डिंग किसी को भेजना, वेब से उतरी क्लिप फ़ोन में देखना, और एडिटिंग से पहले फ़ॉर्मेट मिलाना। पूरा वीडियो फिर एनकोड होता है, इसलिए लंबी WebM फ़ाइल में थोड़ा समय लग सकता है।",[["कौन-सी क्वालिटी मात्रा चुनूँ?","रोज़ के इस्तेमाल में संतुलित क्वालिटी काफ़ी है। तस्वीर की क्वालिटी सबसे ज़रूरी हो तो ऊँची मात्रा, और फ़ाइल छोटी रखना ज़रूरी हो तो नीची मात्रा चुनें।"],["बिना आवाज़ वाले WebM में MP4 बनने पर आवाज़ आएगी?","नहीं। आवाज़ तभी जाएगी जब WebM में आवाज़ हो; बिना आवाज़ वाला WebM बिना आवाज़ का MP4 ही बनेगा।"]]]}};
function landUi(){ return LAND_UI[LANG]||LAND_UI.bn; }
function landFor(id){ var l=LANDING[id]; return l ? (l[LANG]||l.bn) : null; }
var LAND_ICONS=[
 '<path d="M12 3.5 13.8 9l5.5 1.8-5.5 1.8L12 18l-1.8-5.4L4.7 10.8 10.2 9Z"/>',
 '<path d="M12 3 5 5.8v5.4c0 4.4 2.9 7.6 7 9.3 4.1-1.7 7-4.9 7-9.3V5.8Z"/><path d="m9 11.8 2.2 2.2L15.5 9.7"/>',
 '<circle cx="12" cy="12" r="8.8"/><path d="M12 7.2V12l3.4 2"/>',
 '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m10.4 9.4 4.6 2.6-4.6 2.6z" fill="currentColor" stroke="none"/>',
 '<path d="M4 7.5h13M13.5 3.8 17.2 7.5l-3.7 3.7M20 16.5H7M10.5 12.8l-3.7 3.7 3.7 3.7"/>',
 '<path d="M5 6.5V4.8h14v1.7M12 4.8v14.4M9 19.2h6"/>'];
function landIcon(i){
  return '<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" '+
   'stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+
   LAND_ICONS[i%LAND_ICONS.length]+'</svg>';
}
function toolHero(id){
  var u=seoUi(), lu=landUi(), s=(SEO[LANG]||SEO.bn)[id];
  var def=toolDef(id)||{tags:[]};
  var sub=tt(id+"Sub"); if(sub===id+"Sub") sub=tt(id+"Short");
  var h1=s ? s[0] : tt(id+"Name");
  var check='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12.5 9.5 18 20 6.5"/></svg>';
  return seoCrumb(id)+
   '<section class="tool-hero" data-tool="'+id+'"><div class="hero-glow" aria-hidden="true"></div>'+
   '<div class="hero-main"><span class="hero-ic" aria-hidden="true">'+TOOL_ICONS[id]+'</span><div class="hero-copy">'+
   '<p class="hero-eyebrow">'+esc(u.cats[toolCat(id).id])+' · ClipForge</p>'+
   '<h1>'+esc(h1)+'</h1><p class="hero-sub">'+esc(sub)+'</p>'+
   '<ul class="trust-row">'+lu.trust.map(function(b){
      return '<li>'+check+'<span>'+esc(b)+'</span></li>'; }).join("")+'</ul>'+
   (def.tags && def.tags.length ? '<div class="hero-tags">'+def.tags.map(function(x){
      return '<span>'+esc(x)+'</span>'; }).join("")+'</div>' : "")+
   '</div></div></section>';
}
function landFaqs(id){
  var u=seoUi(), s=(SEO[LANG]||SEO.bn)[id], land=landFor(id);
  var def=toolDef(id)||{}, name=tt(id+"Name");
  var fmts=def.formats||"MP4 · MOV · WEBM · MKV · AVI · M4V";
  var isRec=id==="screen"||id==="webcam";
  var faqs=[[s[3],s[4]]];
  if(land) faqs=faqs.concat(land[2]);
  faqs.push([seoFill(u.fmtQ,{name:name}),
             seoFill((isRec||id==="slideshow")?tt("yFmtA"):u.fmtA,{fmts:fmts})]);
  faqs.push([seoFill(u.freeQ,{name:name}),u.freeA]);
  faqs.push([u.upQ,(isRec||id==="thumbnail")?tt("yLocalP"):u.upA]);
  return faqs;
}
function landSteps(id){
  var u=seoUi(), isRec=id==="screen"||id==="webcam";
  return [[isRec?tt("recStep1T"):tt("step1T"), isRec?tt("recStep1P"):tt("step1P")],
          [tt("step2T"), id==="split" ? u.splitStep2 : tt(id+"Step2")],
          [tt("step3T"), tt("step3P")]];
}
function seoCrumb(id){
  var u=seoUi();
  return '<nav class="crumb" aria-label="breadcrumb"><a href="'+pageUrl("home")+'">'+esc(u.home)+'</a><span aria-hidden="true">›</span>' +
    '<span>'+esc(u.cats[toolCat(id).id])+'</span><span aria-hidden="true">›</span><b>'+esc(tt(id+"Name"))+'</b></nav>';
}
function seoToolInfo(id){
  var u=seoUi(), lu=landUi(), s=(SEO[LANG]||SEO.bn)[id]; if(!s) return "";
  var name=tt(id+"Name"), land=landFor(id);
  var isRec=id==="screen"||id==="webcam";
  var localP=(isRec||id==="thumbnail")?tt("yLocalP"):tt("localP");
  var steps=landSteps(id), faqs=landFaqs(id);
  var featCards=land ? land[0].map(function(f,i){
      return '<article class="feat-card"><span class="ic" aria-hidden="true">'+landIcon(i)+'</span>'+
        '<h3>'+esc(f[0])+'</h3><p>'+esc(f[1])+'</p></article>'; }).join("")
    : s[2].split("|").map(function(f,i){
      return '<article class="feat-card"><span class="ic" aria-hidden="true">'+landIcon(i)+'</span>'+
        '<h3>'+esc(f)+'</h3></article>'; }).join("");
  featCards+='<article class="feat-card feat-priv"><span class="ic" aria-hidden="true">'+landIcon(1)+'</span>'+
    '<h3>'+esc(tt("localT"))+'</h3><p>'+esc(u.priv)+'</p></article>';
  var short=tt(id+"Short"), sub=tt(id+"Sub");
  var aboutParas=[];
  if(short && short!==id+"Short" && short!==sub) aboutParas.push(short);
  aboutParas.push(s[1]);
  if(land) aboutParas.push(land[1]);
  var rel=toolCat(id).tools.filter(function(x){return x!==id;});
  TOOL_DEFS.forEach(function(d){ if(rel.length<4 && d.id!==id && rel.indexOf(d.id)<0) rel.push(d.id); });
  return '<section class="seo-info" data-tool="'+id+'">' +
    '<div class="land-head"><h2>'+esc(seoFill(lu.why,{name:name}))+'</h2><p>'+esc(lu.whySub)+'</p></div>'+
    '<div class="feat-grid">'+featCards+'</div>' +
    '<div class="seo-block"><div class="land-head"><h2>'+esc(tt("howTitle"))+'</h2></div><div class="how-grid land-how">' +
      steps.map(function(st,i){
        return '<div class="how-step"><span class="no">0'+(i+1)+'</span><h3>'+esc(st[0])+'</h3><p>'+esc(st[1])+'</p></div>';
      }).join("")+'</div></div>' +
    '<div class="seo-about"><div class="copy"><h2>'+esc(seoFill(u.about,{name:name}))+'</h2>' +
      aboutParas.map(function(p){ return '<p>'+esc(p)+'</p>'; }).join("") +
      '<div class="tool-local"><span class="ic" aria-hidden="true"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 5 5.8v5.4c0 4.4 2.9 7.6 7 9.3 4.1-1.7 7-4.9 7-9.3V5.8Z"/><path d="m9 11.8 2.2 2.2L15.5 9.7"/></svg></span>' +
      '<p><b>'+esc(tt("localT"))+'</b> '+esc(localP)+'</p></div></div>' +
      '<div><h2>'+esc(u.feats)+'</h2><ul class="seo-feats">'+s[2].split("|").concat([u.priv]).map(function(f){
        return '<li><span class="ck" aria-hidden="true"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12.5 9.5 18 20 6.5"/></svg></span>'+esc(f)+'</li>';
      }).join("")+'</ul></div></div>' +
    '<div class="seo-block"><h2>'+esc(u.faq)+'</h2><div class="seo-faq">'+faqs.map(function(q){
        return '<details><summary>'+esc(q[0])+'</summary><p>'+esc(q[1])+'</p></details>';
      }).join("")+'</div></div>' +
    '<div class="seo-block"><h2>'+esc(u.related)+'</h2><div class="related-grid">' +
      rel.slice(0,4).map(function(r){ return toolCardHtml(toolDef(r)); }).join("")+'</div></div>' +
    '<div class="cta-band"><div><h2>'+esc(seoFill(lu.ctaT,{n:num(TOOL_DEFS.length)}))+'</h2>'+
    '<p>'+esc(lu.ctaP)+'</p></div>'+
    '<a class="cta-btn" href="'+pageUrl("all-tools")+'">'+esc(lu.ctaB)+
    '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a></div>' +
    '</section>';
}
function xToolInfo(id){ return ""; }
var currentPage="home";
function updateSeo(page){
  currentPage=page;
  var u=seoUi(), s=(SEO[LANG]||SEO.bn)[page];
  var title, desc;
  if(s){
    title=s[0]+" | "+u.brand;
    if(title.length>62){ /* keep the title tag near 55-60 chars for search results */
      var cut=s[0].slice(0,62-3-u.brand.length);
      title=cut.slice(0,cut.lastIndexOf(" ")).replace(/[\s,—-]+(and|or|from|to|with|for)?$/,"")+" | "+u.brand;
    }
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
  if(ld){
    var app={"@type":"SoftwareApplication","name":(s?tt(page+"Name"):u.brand)+" — "+u.brand,
      "description":desc,"applicationCategory":"MultimediaApplication","operatingSystem":"Web",
      "inLanguage":LANG,"offers":{"@type":"Offer","price":"0","priceCurrency":"INR"},
      "featureList":s?s[2].split("|"):TOOL_DEFS.map(function(d){return tt(d.id+"Name");})};
    var graph=[app];
    if(s){
      graph.push({"@type":"FAQPage","mainEntity":landFaqs(page).map(function(q){
        return {"@type":"Question","name":q[0],
          "acceptedAnswer":{"@type":"Answer","text":q[1]}}; })});
      graph.push({"@type":"HowTo","name":title,"step":landSteps(page).map(function(st,i){
        return {"@type":"HowToStep","position":i+1,"name":st[0],"text":st[1]}; })});
      graph.push({"@type":"BreadcrumbList","itemListElement":[
        {"@type":"ListItem","position":1,"name":u.home,"item":location.origin+pageUrl("home")},
        {"@type":"ListItem","position":2,"name":u.cats[toolCat(page).id]},
        {"@type":"ListItem","position":3,"name":tt(page+"Name"),
         "item":location.origin+pageUrl(page)}]});
    }
    ld.textContent=JSON.stringify({"@context":"https://schema.org","@graph":graph});
  }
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


/* ---------- batch 2: nine search-demand tools ----------
   MP4 to MP3, MOV to MP4, WebM to MP4, GIF to MP4, Compress MP4,
   Video Speed Changer, Add Music to Video, Add Subtitles (SRT burn-in:
   each cue is drawn on a canvas with the page fonts -- the same method
   as Add Text, so Bengali/Hindi subtitles render correctly -- and
   overlaid with enable='between(t,...)'), Image Compressor (canvas,
   no FFmpeg). They plug into the same framework as the other tools. */
var ZT={
bn:{
  mp4mp3Name:"MP4 থেকে MP3", mp4mp3Short:"ভিডিও থেকে শুধু গান বা শব্দ MP3 করে নিন — 128, 192 বা 320 kbps।",
  mp4mp3Sub:"ভিডিওটা দিন, MP3-র কোয়ালিটি বেছে নিন — গান, বক্তৃতা বা যেকোনো শব্দ আলাদা MP3 ফাইল হয়ে বেরোবে।",
  mp4mp3Step2:"MP3-র কোয়ালিটি বেছে নিন। 192 kbps বেশিরভাগ কাজের জন্য যথেষ্ট।",
  mp4mp3Run:"MP3 তৈরি করুন", mp4mp3Working:"MP3 তৈরি হচ্ছে…",
  mp4mp3Error:"MP3 তৈরি করা গেল না", mp4mp3Failed:"MP3 বানাতে গিয়ে FFmpeg থেমে গেছে। অন্য ফাইল দিয়ে আবার চেষ্টা করুন।",
  movmp4Name:"MOV থেকে MP4", movmp4Short:"iPhone-এর MOV ভিডিও সব জায়গায় চলা MP4 করুন — মানের পছন্দসহ।",
  movmp4Sub:"iPhone বা ক্যামেরার MOV ফাইল অনেক জায়গায় চলে না। এখানে সেটা MP4 হয়ে যাবে — দ্রুত কপি নিলে কোয়ালিটি একদম আসলের মতো, আবার এনকোড নিলে ফাইল ছোট হবে।",
  movmp4Step2:"মান বেছে নিন। দ্রুত কপি সবচেয়ে তাড়াতাড়ি হয় আর কোয়ালিটি বদলায় না।",
  movmp4Run:"MP4 তৈরি করুন", movmp4Working:"MP4 তৈরি হচ্ছে…",
  movmp4Error:"MP4 তৈরি করা গেল না", movmp4Failed:"MOV বদলাতে গিয়ে FFmpeg থেমে গেছে। অন্য মান বা ছোট ফাইল দিয়ে আবার চেষ্টা করুন।",
  webmmp4Name:"WebM থেকে MP4", webmmp4Short:"WebM ভিডিও MP4 করে ফোন, এডিটর আর সব জায়গায় চালান।",
  webmmp4Sub:"স্ক্রিন রেকর্ডিং বা ওয়েব থেকে নামানো WebM অনেক ফোনে আর এডিটরে চলে না। মান বেছে নিলেই সেটা সাধারণ MP4 হয়ে যাবে।",
  webmmp4Step2:"মান বেছে নিন। ভারসাম্যপূর্ণ মানেই সাধারণত যথেষ্ট।",
  webmmp4Run:"MP4 তৈরি করুন", webmmp4Working:"MP4 তৈরি হচ্ছে…",
  webmmp4Error:"MP4 তৈরি করা গেল না", webmmp4Failed:"WebM বদলাতে গিয়ে FFmpeg থেমে গেছে। অন্য মান বা ছোট ফাইল দিয়ে আবার চেষ্টা করুন।",
  gifmp4Name:"GIF থেকে MP4", gifmp4Short:"GIF অ্যানিমেশন ছোট MP4 ভিডিওতে বদলান — Reels, Shorts আর শেয়ারের জন্য।",
  gifmp4Sub:"GIF ফাইল বড় হয় আর অনেক জায়গায় আপলোডও হয় না। MP4 করলে একই অ্যানিমেশন অনেক ছোট ফাইলে চলবে, চাইলে কয়েকবার লুপও করা যাবে।",
  gifmp4Step2:"কতবার চলবে সেটা বেছে নিন। একবারই সাধারণত যথেষ্ট।",
  gifmp4Run:"MP4 তৈরি করুন", gifmp4Working:"MP4 তৈরি হচ্ছে…",
  gifmp4Error:"MP4 তৈরি করা গেল না", gifmp4Failed:"GIF বদলাতে গিয়ে FFmpeg থেমে গেছে। অন্য GIF দিয়ে আবার চেষ্টা করুন।",
  gifLoop:"কতবার চলবে?", gifLoopOnce:"একবার", gifLoopHelp:"MP4-তে শব্দ থাকে না, GIF-এর মতোই। বিজোড় মাপের GIF-এ পাশে সামান্য কালো জায়গা যোগ হয়ে জোড় মাপ হবে।",
  zGifNeed:"এই টুলে GIF ফাইল লাগবে।", dropGif:"GIF ফাইল এখানে টেনে আনুন",
  compressmp4Name:"MP4 কমপ্রেসর", compressmp4Short:"মান যতটা পারা যায় রেখে MP4 ফাইল ছোট করুন — মাত্রা ও রেজোলিউশন বেছে।",
  compressmp4Sub:"MP4 ফাইলটা আবার এনকোড করে মাপ কমানো হয়। হোয়াটসঅ্যাপে পাঠানো, ইমেল বা আপলোডের আগে ফাইল ছোট করে নিন; তৈরি হলে আগের আর পরের মাপ পাশাপাশি দেখবেন।",
  compressmp4Step2:"কমপ্রেসনের মাত্রা আর রেজোলিউশন বেছে নিন। 720p আর ভারসাম্যপূর্ণ মাত্রা সাধারণত যথেষ্ট।",
  compressmp4Run:"MP4 কমপ্রেস করুন", compressmp4Working:"কমপ্রেস হচ্ছে…",
  compressmp4Error:"কমপ্রেস করা গেল না", compressmp4Failed:"কমপ্রেস করতে গিয়ে FFmpeg থেমে গেছে। কম রেজোলিউশনে বা ছোট ফাইল দিয়ে আবার চেষ্টা করুন।",
  speedName:"ভিডিও স্পিড চেঞ্জার", speedShort:"ভিডিও ধীর বা দ্রুত করুন — 0.25x থেকে 4x, গলার পিচ ঠিক রেখে।",
  speedSub:"স্লো-মোশনের জন্য গতি কমান, টাইম-ল্যাপসের জন্য বাড়ান। শব্দের পিচ ঠিক থাকবে, চাইলে শব্দ বাদও দেওয়া যাবে।",
  speedStep2:"প্রিসেট বাটন বা স্লাইডার দিয়ে গতি ঠিক করুন, তারপর শব্দ রাখবেন কি না বেছে নিন।",
  speedRun:"গতি বদলান", speedWorking:"গতি বদলানো হচ্ছে…",
  speedError:"গতি বদলানো গেল না", speedFailed:"গতি বদলাতে গিয়ে FFmpeg থেমে গেছে। অন্য গতি বা ছোট ফাইল দিয়ে আবার চেষ্টা করুন।",
  speedLabel:"গতি", speedAudio:"শব্দ", speedKeep:"পিচ ঠিক রেখে শব্দ", speedMute:"শব্দ ছাড়া",
  speedHelp:"0.5x মানে অর্ধেক গতি (দ্বিগুণ লম্বা), 2x মানে দ্বিগুণ গতি (অর্ধেক লম্বা)। আবার এনকোড হবে বলে সময় লাগতে পারে।",
  speedSummary:"{x}× গতি", speedNewDur:"নতুন দৈর্ঘ্য প্রায় {dur}",
  addmusicName:"ভিডিওতে গান যোগ করুন", addmusicShort:"ভিডিওতে নিজের গান বসান — আসল শব্দ রেখে বা বাদ দিয়ে, ভলিউম মিলিয়ে।",
  addmusicSub:"ভিডিও আর গানের ফাইল দিন। গান ছোট হলে লুপ হয়ে ভিডিওর শেষ পর্যন্ত চলবে, লম্বা হলে ভিডিওর দৈর্ঘ্যেই কেটে যাবে। আসল শব্দ হালকা করে রাখাও যাবে।",
  addmusicStep2:"গান বেছে নিন, আসল শব্দ রাখবেন কি না ঠিক করুন, দুই ভলিউম মিলিয়ে নিন।",
  addmusicRun:"গান বসান", addmusicWorking:"গান বসানো হচ্ছে…",
  addmusicError:"গান বসানো গেল না", addmusicFailed:"গান বসাতে গিয়ে FFmpeg থেমে গেছে। অন্য গান বা ছোট ফাইল দিয়ে আবার চেষ্টা করুন।",
  zMusicMode:"আসল শব্দ", zMusicMix:"আসল শব্দ রেখে গান", zMusicMixSub:"কথা বা আসল শব্দের নিচে হালকা গান",
  zMusicReplace:"আসল শব্দ বাদ দিয়ে গান", zMusicReplaceSub:"শুধু নতুন গানটাই থাকবে",
  subtitlesName:"সাবটাইটেল যোগ করুন", subtitlesShort:"SRT ফাইল দিয়ে ভিডিওতে সাবটাইটেল বসান — বাংলা সাবটাইটেলও চলবে।",
  subtitlesSub:"ভিডিও আর SRT সাবটাইটেল ফাইল দিন। লেখা ভিডিওর ছবির ওপরেই বসে যাবে (burn-in), তাই যেকোনো প্লেয়ারেই দেখা যাবে — বাংলা আর হিন্দি লেখাও ঠিকঠাক আসবে।",
  subtitlesStep2:"SRT ফাইল বেছে নিন, লেখার আকার আর রঙ ঠিক করুন।",
  subtitlesRun:"সাবটাইটেল বসান", subtitlesWorking:"সাবটাইটেল বসানো হচ্ছে…",
  subtitlesError:"সাবটাইটেল বসানো গেল না", subtitlesFailed:"সাবটাইটেল বসাতে গিয়ে FFmpeg থেমে গেছে। ছোট ফাইল বা কম সাবটাইটেল দিয়ে আবার চেষ্টা করুন।",
  subFile:"SRT সাবটাইটেল ফাইল", subChoose:"SRT ফাইল বেছে নিন", subChange:"অন্য SRT নিন",
  subNone:"এখনো SRT বেছে নেওয়া হয়নি।", subCues:"{n}টি সাবটাইটেল লাইন পাওয়া গেছে।",
  subNeed:"আগে SRT সাবটাইটেল ফাইলটা বেছে নিন।",
  subBad:"এই SRT ফাইলে কোনো সাবটাইটেল লাইন পাওয়া গেল না। ফাইলটা ঠিক আছে কি না দেখুন।",
  subTooMany:"একবারে সর্বোচ্চ {n}টি সাবটাইটেল লাইন বসানো যায় — এই ফাইলে তার বেশি আছে।",
  subHelp:"সাবটাইটেল ভিডিওর নিচে, ছবির ওপরে বসবে (burn-in)। একবারে সর্বোচ্চ 250 লাইন।",
  imgcompressName:"ছবি কমপ্রেসর", imgcompressShort:"ছবির ফাইল ছোট করুন — কোয়ালিটি আর প্রস্থ বেছে, JPG বা WebP-তে।",
  imgcompressSub:"ছবিটা দিন, কোয়ালিটি আর সর্বোচ্চ প্রস্থ ঠিক করুন — আগের আর পরের মাপ পাশাপাশি দেখে ডাউনলোড করুন। কাজটা ব্রাউজারের canvas দিয়েই হয়, আপলোড ছাড়া।",
  imgcompressStep2:"কোয়ালিটি স্লাইডার আর সর্বোচ্চ প্রস্থ বেছে নিন, তারপর JPG বা WebP নিন।",
  imgcompressRun:"ছবি ছোট করুন", imgcompressWorking:"ছবি ছোট হচ্ছে…",
  imgcompressError:"ছবি ছোট করা গেল না", imgcompressFailed:"এই ছবিটা পড়া গেল না। JPG, PNG বা WebP ছবি দিয়ে আবার চেষ্টা করুন।",
  dropImage:"ছবি এখানে টেনে আনুন", imgQuality:"কোয়ালিটি", imgMaxWidth:"সর্বোচ্চ প্রস্থ",
  imgFormat:"আউটপুট ফরম্যাট", imgHelp:"কোয়ালিটি কমালে ফাইল ছোট হবে, ছবি একটু নরম হতে পারে। WebP সাধারণত JPG-র চেয়ে ছোট হয়।",
  imgInvalid:"এই টুলে ছবির ফাইল লাগবে — JPG, PNG, WebP, GIF বা BMP দিয়ে আবার চেষ্টা করুন।",
  imgDims:"মাপ", zQuality:"মান", zQCopy:"দ্রুত কপি", zQCopySub:"কোয়ালিটি একদম আসলের মতো, সবচেয়ে তাড়াতাড়ি",
  zQHigh:"উচ্চ মান", zQHighSub:"ছবি প্রায় আসলের মতো, ফাইল বড় হতে পারে",
  zQBalanced:"ভারসাম্যপূর্ণ", zQBalancedSub:"বেশিরভাগ কাজের জন্য ঠিক",
  zQSmall:"ছোট ফাইল", zQSmallSub:"শেয়ার করার জন্য, ছবি একটু নরম হবে",
  zConvHelp:"আবার এনকোড হলে লম্বা ভিডিওতে সময় লাগতে পারে — পেজটা খোলা রাখুন।"
},
en:{
  mp4mp3Name:"MP4 to MP3", mp4mp3Short:"Take just the music or sound out of a video as MP3 — 128, 192 or 320 kbps.",
  mp4mp3Sub:"Give it a video, pick the MP3 quality — the song, speech or any sound comes out as its own MP3 file.",
  mp4mp3Step2:"Pick the MP3 quality. 192 kbps is enough for most uses.",
  mp4mp3Run:"Make the MP3", mp4mp3Working:"Making the MP3…",
  mp4mp3Error:"Could not make the MP3", mp4mp3Failed:"FFmpeg stopped while making the MP3. Try another file.",
  movmp4Name:"MOV to MP4", movmp4Short:"Turn an iPhone MOV into an MP4 that plays anywhere, with quality choices.",
  movmp4Sub:"MOV files from an iPhone or camera refuse to play in many places. Here they become MP4 — a fast copy keeps the exact quality, re-encoding makes the file smaller.",
  movmp4Step2:"Pick the quality. Fast copy is quickest and changes nothing.",
  movmp4Run:"Make the MP4", movmp4Working:"Making the MP4…",
  movmp4Error:"Could not make the MP4", movmp4Failed:"FFmpeg stopped while converting the MOV. Try another quality or a smaller file.",
  webmmp4Name:"WebM to MP4", webmmp4Short:"Convert WebM to MP4 for phones, editors and everywhere else.",
  webmmp4Sub:"WebM from screen recordings or the web often will not play on phones or in editors. Pick a quality and it becomes a plain MP4.",
  webmmp4Step2:"Pick the quality. Balanced is usually enough.",
  webmmp4Run:"Make the MP4", webmmp4Working:"Making the MP4…",
  webmmp4Error:"Could not make the MP4", webmmp4Failed:"FFmpeg stopped while converting the WebM. Try another quality or a smaller file.",
  gifmp4Name:"GIF to MP4", gifmp4Short:"Turn a GIF animation into a small MP4 video for Reels, Shorts and sharing.",
  gifmp4Sub:"GIF files are heavy and many places will not accept them. As MP4 the same animation plays from a much smaller file, looped a few times if you like.",
  gifmp4Step2:"Pick how many times it plays. Once is usually enough.",
  gifmp4Run:"Make the MP4", gifmp4Working:"Making the MP4…",
  gifmp4Error:"Could not make the MP4", gifmp4Failed:"FFmpeg stopped while converting the GIF. Try another GIF.",
  gifLoop:"How many times?", gifLoopOnce:"Once", gifLoopHelp:"MP4 has no sound here, just like the GIF. An odd-sized GIF gets a sliver of black padding to make the sides even.",
  zGifNeed:"This tool needs a GIF file.", dropGif:"Drag your GIF file here",
  compressmp4Name:"Compress MP4", compressmp4Short:"Shrink an MP4 while keeping as much quality as possible — level and resolution choices.",
  compressmp4Sub:"The MP4 is re-encoded smaller. Shrink it before WhatsApp, email or uploading, then compare the before and after sizes side by side.",
  compressmp4Step2:"Pick the compression level and resolution. 720p at the balanced level is usually enough.",
  compressmp4Run:"Compress the MP4", compressmp4Working:"Compressing…",
  compressmp4Error:"Could not compress", compressmp4Failed:"FFmpeg stopped while compressing. Try a lower resolution or a smaller file.",
  speedName:"Video Speed Changer", speedShort:"Slow a video down or speed it up — 0.25x to 4x, with the pitch kept.",
  speedSub:"Slow down for slow motion, speed up for a time-lapse. The sound keeps its pitch, or you can drop the sound entirely.",
  speedStep2:"Set the speed with the preset buttons or the slider, then choose what happens to the sound.",
  speedRun:"Change the speed", speedWorking:"Changing the speed…",
  speedError:"Could not change the speed", speedFailed:"FFmpeg stopped while changing the speed. Try another speed or a smaller file.",
  speedLabel:"Speed", speedAudio:"Sound", speedKeep:"Keep sound, pitch fixed", speedMute:"No sound",
  speedHelp:"0.5x is half speed (twice as long), 2x is double speed (half as long). It re-encodes, so it can take a while.",
  speedSummary:"{x}× speed", speedNewDur:"new length about {dur}",
  addmusicName:"Add Music to Video", addmusicShort:"Put your own song on a video — keep or drop the original sound, balance the volumes.",
  addmusicSub:"Give it a video and a song. A short song loops to the end of the video, a long one is trimmed to fit. The original sound can stay, turned down under the music.",
  addmusicStep2:"Choose the song, decide about the original sound, and balance the two volumes.",
  addmusicRun:"Add the music", addmusicWorking:"Adding the music…",
  addmusicError:"Could not add the music", addmusicFailed:"FFmpeg stopped while adding the music. Try another song or a smaller file.",
  zMusicMode:"Original sound", zMusicMix:"Keep original, add music", zMusicMixSub:"Soft music under the speech or original sound",
  zMusicReplace:"Replace with music", zMusicReplaceSub:"Only the new song stays",
  subtitlesName:"Add Subtitles", subtitlesShort:"Burn subtitles from an SRT file into a video — Bengali subtitles work too.",
  subtitlesSub:"Give it a video and an SRT subtitle file. The text is burned into the picture, so it shows in every player — Bengali and Hindi text render correctly too.",
  subtitlesStep2:"Choose the SRT file, then set the text size and colour.",
  subtitlesRun:"Burn the subtitles", subtitlesWorking:"Burning the subtitles…",
  subtitlesError:"Could not add the subtitles", subtitlesFailed:"FFmpeg stopped while burning the subtitles. Try a smaller file or fewer subtitle lines.",
  subFile:"SRT subtitle file", subChoose:"Choose an SRT file", subChange:"Choose another SRT",
  subNone:"No SRT chosen yet.", subCues:"{n} subtitle lines found.",
  subNeed:"Choose the SRT subtitle file first.",
  subBad:"No subtitle lines were found in this SRT file. Check the file and try again.",
  subTooMany:"At most {n} subtitle lines can be burned at once — this file has more.",
  subHelp:"Subtitles sit at the bottom, burned into the picture. Up to 250 lines at a time.",
  imgcompressName:"Image Compressor", imgcompressShort:"Make image files smaller — quality and width choices, JPG or WebP out.",
  imgcompressSub:"Give it a picture, set the quality and maximum width, compare the before and after sizes, then download. It runs on the browser canvas, with no upload.",
  imgcompressStep2:"Set the quality slider and maximum width, then pick JPG or WebP.",
  imgcompressRun:"Compress the image", imgcompressWorking:"Compressing the image…",
  imgcompressError:"Could not compress the image", imgcompressFailed:"This picture could not be read. Try a JPG, PNG or WebP image.",
  dropImage:"Drag your image here", imgQuality:"Quality", imgMaxWidth:"Maximum width",
  imgFormat:"Output format", imgHelp:"Lower quality means a smaller file and a slightly softer picture. WebP is usually smaller than JPG.",
  imgInvalid:"This tool needs an image file — try JPG, PNG, WebP, GIF or BMP.",
  imgDims:"Size", zQuality:"Quality", zQCopy:"Fast copy", zQCopySub:"Exact original quality, the quickest way",
  zQHigh:"High quality", zQHighSub:"Picture almost like the original, file may be large",
  zQBalanced:"Balanced", zQBalancedSub:"Right for most uses",
  zQSmall:"Small file", zQSmallSub:"For sharing, picture a little softer",
  zConvHelp:"Re-encoding a long video can take a while — keep this page open."
},
hi:{
  mp4mp3Name:"MP4 से MP3", mp4mp3Short:"वीडियो से सिर्फ़ गाना या आवाज़ MP3 में निकालें — 128, 192 या 320 kbps।",
  mp4mp3Sub:"वीडियो दें, MP3 क्वालिटी चुनें — गाना, भाषण या कोई भी आवाज़ अलग MP3 फ़ाइल बनकर निकलेगी।",
  mp4mp3Step2:"MP3 क्वालिटी चुनें। 192 kbps ज़्यादातर कामों के लिए काफ़ी है।",
  mp4mp3Run:"MP3 बनाएँ", mp4mp3Working:"MP3 बन रहा है…",
  mp4mp3Error:"MP3 नहीं बन सका", mp4mp3Failed:"MP3 बनाते समय FFmpeg रुक गया। दूसरी फ़ाइल से कोशिश करें।",
  movmp4Name:"MOV से MP4", movmp4Short:"iPhone का MOV वीडियो हर जगह चलने वाला MP4 बनाएँ, क्वालिटी विकल्पों के साथ।",
  movmp4Sub:"iPhone या कैमरे की MOV फ़ाइल कई जगह नहीं चलती। यहाँ वह MP4 बन जाएगी — तेज़ कॉपी में क्वालिटी बिल्कुल वैसी ही, फिर एनकोड करने पर फ़ाइल छोटी।",
  movmp4Step2:"क्वालिटी चुनें। तेज़ कॉपी सबसे जल्दी होती है और क्वालिटी नहीं बदलती।",
  movmp4Run:"MP4 बनाएँ", movmp4Working:"MP4 बन रहा है…",
  movmp4Error:"MP4 नहीं बन सका", movmp4Failed:"MOV बदलते समय FFmpeg रुक गया। दूसरी क्वालिटी या छोटी फ़ाइल से कोशिश करें।",
  webmmp4Name:"WebM से MP4", webmmp4Short:"WebM वीडियो को MP4 करके फ़ोन, एडिटर और हर जगह चलाएँ।",
  webmmp4Sub:"स्क्रीन रिकॉर्डिंग या वेब से उतारा WebM अक्सर फ़ोन और एडिटर में नहीं चलता। क्वालिटी चुनते ही वह साधारण MP4 बन जाएगा।",
  webmmp4Step2:"क्वालिटी चुनें। संतुलित क्वालिटी आम तौर पर काफ़ी है।",
  webmmp4Run:"MP4 बनाएँ", webmmp4Working:"MP4 बन रहा है…",
  webmmp4Error:"MP4 नहीं बन सका", webmmp4Failed:"WebM बदलते समय FFmpeg रुक गया। दूसरी क्वालिटी या छोटी फ़ाइल से कोशिश करें।",
  gifmp4Name:"GIF से MP4", gifmp4Short:"GIF एनिमेशन को छोटा MP4 वीडियो बनाएँ — Reels, Shorts और साझा करने के लिए।",
  gifmp4Sub:"GIF फ़ाइल भारी होती है और कई जगह अपलोड भी नहीं होती। MP4 करने पर वही एनिमेशन बहुत छोटी फ़ाइल में चलेगा, चाहें तो कई बार लूप भी होगा।",
  gifmp4Step2:"कितनी बार चले, यह चुनें। एक बार आम तौर पर काफ़ी है।",
  gifmp4Run:"MP4 बनाएँ", gifmp4Working:"MP4 बन रहा है…",
  gifmp4Error:"MP4 नहीं बन सका", gifmp4Failed:"GIF बदलते समय FFmpeg रुक गया। दूसरे GIF से कोशिश करें।",
  gifLoop:"कितनी बार चले?", gifLoopOnce:"एक बार", gifLoopHelp:"MP4 में आवाज़ नहीं रहेगी, GIF की तरह ही। विषम माप के GIF में किनारे थोड़ी काली जगह जुड़कर माप सम होगा।",
  zGifNeed:"इस टूल में GIF फ़ाइल चाहिए।", dropGif:"GIF फ़ाइल यहाँ खींचकर लाएँ",
  compressmp4Name:"MP4 कंप्रेसर", compressmp4Short:"क्वालिटी जितनी हो सके रखकर MP4 फ़ाइल छोटी करें — मात्रा व रिज़ॉल्यूशन चुनकर।",
  compressmp4Sub:"MP4 फ़ाइल फिर एनकोड करके छोटी की जाती है। WhatsApp, ईमेल या अपलोड से पहले फ़ाइल छोटी कर लें; तैयार होने पर पहले और बाद का साइज़ साथ-साथ दिखेगा।",
  compressmp4Step2:"कंप्रेशन मात्रा और रिज़ॉल्यूशन चुनें। 720p और संतुलित मात्रा आम तौर पर काफ़ी है।",
  compressmp4Run:"MP4 कंप्रेस करें", compressmp4Working:"कंप्रेस हो रहा है…",
  compressmp4Error:"कंप्रेस नहीं हो सका", compressmp4Failed:"कंप्रेस करते समय FFmpeg रुक गया। कम रिज़ॉल्यूशन या छोटी फ़ाइल से कोशिश करें।",
  speedName:"वीडियो स्पीड चेंजर", speedShort:"वीडियो धीमा या तेज़ करें — 0.25x से 4x, आवाज़ की पिच ठीक रखकर।",
  speedSub:"स्लो-मोशन के लिए गति घटाएँ, टाइम-लैप्स के लिए बढ़ाएँ। आवाज़ की पिच ठीक रहेगी, चाहें तो आवाज़ हटा भी सकते हैं।",
  speedStep2:"प्रीसेट बटन या स्लाइडर से गति तय करें, फिर आवाज़ का विकल्प चुनें।",
  speedRun:"गति बदलें", speedWorking:"गति बदली जा रही है…",
  speedError:"गति नहीं बदल सकी", speedFailed:"गति बदलते समय FFmpeg रुक गया। दूसरी गति या छोटी फ़ाइल से कोशिश करें।",
  speedLabel:"गति", speedAudio:"आवाज़", speedKeep:"पिच ठीक रखकर आवाज़", speedMute:"आवाज़ के बिना",
  speedHelp:"0.5x मतलब आधी गति (दोगुनी लंबाई), 2x मतलब दोगुनी गति (आधी लंबाई)। फिर एनकोड होगा, इसलिए समय लग सकता है।",
  speedSummary:"{x}× गति", speedNewDur:"नई लंबाई लगभग {dur}",
  addmusicName:"वीडियो में गाना जोड़ें", addmusicShort:"वीडियो में अपना गाना लगाएँ — असली आवाज़ रखकर या हटाकर, वॉल्यूम मिलाकर।",
  addmusicSub:"वीडियो और गाने की फ़ाइल दें। छोटा गाना लूप होकर वीडियो के अंत तक चलेगा, लंबा गाना वीडियो की लंबाई पर कटेगा। असली आवाज़ हल्की करके रखी भी जा सकती है।",
  addmusicStep2:"गाना चुनें, असली आवाज़ का विकल्प तय करें, दोनों वॉल्यूम मिला लें।",
  addmusicRun:"गाना लगाएँ", addmusicWorking:"गाना लगाया जा रहा है…",
  addmusicError:"गाना नहीं लग सका", addmusicFailed:"गाना लगाते समय FFmpeg रुक गया। दूसरे गाने या छोटी फ़ाइल से कोशिश करें।",
  zMusicMode:"असली आवाज़", zMusicMix:"असली आवाज़ रखकर गाना", zMusicMixSub:"बात या असली आवाज़ के नीचे हल्का गाना",
  zMusicReplace:"असली आवाज़ हटाकर गाना", zMusicReplaceSub:"सिर्फ़ नया गाना रहेगा",
  subtitlesName:"सबटाइटल जोड़ें", subtitlesShort:"SRT फ़ाइल से वीडियो में सबटाइटल लगाएँ — बांग्ला सबटाइटल भी चलेगा।",
  subtitlesSub:"वीडियो और SRT सबटाइटल फ़ाइल दें। लेख तस्वीर के ऊपर ही बैठ जाएगा (burn-in), इसलिए हर प्लेयर में दिखेगा — बांग्ला और हिन्दी लेख भी सही आएगा।",
  subtitlesStep2:"SRT फ़ाइल चुनें, लेख का आकार और रंग तय करें।",
  subtitlesRun:"सबटाइटल लगाएँ", subtitlesWorking:"सबटाइटल लगाए जा रहे हैं…",
  subtitlesError:"सबटाइटल नहीं लग सके", subtitlesFailed:"सबटाइटल लगाते समय FFmpeg रुक गया। छोटी फ़ाइल या कम सबटाइटल लाइन से कोशिश करें।",
  subFile:"SRT सबटाइटल फ़ाइल", subChoose:"SRT फ़ाइल चुनें", subChange:"दूसरी SRT लें",
  subNone:"अभी SRT नहीं चुनी गई।", subCues:"{n} सबटाइटल लाइन मिलीं।",
  subNeed:"पहले SRT सबटाइटल फ़ाइल चुनें।",
  subBad:"इस SRT फ़ाइल में कोई सबटाइटल लाइन नहीं मिली। फ़ाइल जाँचकर फिर कोशिश करें।",
  subTooMany:"एक बार में अधिकतम {n} सबटाइटल लाइन लग सकती हैं — इस फ़ाइल में उससे ज़्यादा हैं।",
  subHelp:"सबटाइटल वीडियो के नीचे, तस्वीर के ऊपर बैठेंगे (burn-in)। एक बार में अधिकतम 250 लाइन।",
  imgcompressName:"तस्वीर कंप्रेसर", imgcompressShort:"तस्वीर की फ़ाइल छोटी करें — क्वालिटी व चौड़ाई चुनकर, JPG या WebP में।",
  imgcompressSub:"तस्वीर दें, क्वालिटी और अधिकतम चौड़ाई तय करें, पहले और बाद का साइज़ देखकर डाउनलोड करें। काम ब्राउज़र के canvas से होता है, बिना अपलोड।",
  imgcompressStep2:"क्वालिटी स्लाइडर और अधिकतम चौड़ाई चुनें, फिर JPG या WebP लें।",
  imgcompressRun:"तस्वीर छोटी करें", imgcompressWorking:"तस्वीर छोटी हो रही है…",
  imgcompressError:"तस्वीर छोटी नहीं हो सकी", imgcompressFailed:"यह तस्वीर पढ़ी नहीं जा सकी। JPG, PNG या WebP तस्वीर से कोशिश करें।",
  dropImage:"तस्वीर यहाँ खींचकर लाएँ", imgQuality:"क्वालिटी", imgMaxWidth:"अधिकतम चौड़ाई",
  imgFormat:"आउटपुट फ़ॉर्मैट", imgHelp:"क्वालिटी घटाने से फ़ाइल छोटी होगी, तस्वीर थोड़ी नरम हो सकती है। WebP आम तौर पर JPG से छोटा होता है।",
  imgInvalid:"इस टूल में तस्वीर की फ़ाइल चाहिए — JPG, PNG, WebP, GIF या BMP से कोशिश करें।",
  imgDims:"माप", zQuality:"क्वालिटी", zQCopy:"तेज़ कॉपी", zQCopySub:"बिल्कुल असली क्वालिटी, सबसे तेज़ तरीका",
  zQHigh:"ऊँची क्वालिटी", zQHighSub:"तस्वीर लगभग असली जैसी, फ़ाइल बड़ी हो सकती है",
  zQBalanced:"संतुलित", zQBalancedSub:"ज़्यादातर कामों के लिए ठीक",
  zQSmall:"छोटी फ़ाइल", zQSmallSub:"साझा करने के लिए, तस्वीर थोड़ी नरम",
  zConvHelp:"लंबे वीडियो को फिर एनकोड करने में समय लग सकता है — यह पेज खुला रखें।"
}};
["bn","en","hi"].forEach(function(l){ for(var k in ZT[l]) TT[l][k]=ZT[l][k]; });

TOOL_ICONS.mp4mp3=xIcon('<path d="M9 18.5V6l10-2v12.5"/><circle cx="6.5" cy="18.5" r="2.5"/><circle cx="16.5" cy="16.5" r="2.5"/><path d="m2.8 3.2 3.4 2.6-3.4 2.6z" fill="currentColor" stroke="none"/>');
TOOL_ICONS.movmp4=xIcon('<rect x="2.5" y="5" width="19" height="14" rx="3"/><path d="m10.4 9.4 4.6 2.6-4.6 2.6z" fill="currentColor" stroke="none"/><path d="M18.5 2.8v3M17 4.3h3"/>');
TOOL_ICONS.webmmp4=xIcon('<circle cx="12" cy="12" r="8.8"/><path d="M3.2 12h17.6M12 3.2c2.4 2.5 3.7 5.6 3.7 8.8s-1.3 6.3-3.7 8.8c-2.4-2.5-3.7-5.6-3.7-8.8s1.3-6.3 3.7-8.8Z"/>');
TOOL_ICONS.gifmp4=xIcon('<rect x="2.5" y="5" width="19" height="14" rx="3"/><path d="M6 9.5h4M6 14.5h4M14.5 9.5 18 12l-3.5 2.5z" fill="currentColor" stroke="none"/>');
TOOL_ICONS.compressmp4=TOOL_ICONS.compress;
TOOL_ICONS.speed=xIcon('<path d="M4 14a8 8 0 1 1 16 0"/><path d="M12 14 16.5 8.5"/><circle cx="12" cy="14" r="1.6" fill="currentColor" stroke="none"/><path d="M4.5 18.5h15"/>');
TOOL_ICONS.addmusic=xIcon('<rect x="2.5" y="5" width="13" height="14" rx="3"/><path d="m7.5 9.4 4 2.6-4 2.6z" fill="currentColor" stroke="none"/><path d="M18.5 15.5v-6l3-1v6"/><circle cx="16.3" cy="15.5" r="2.2"/>');
TOOL_ICONS.subtitles=xIcon('<rect x="2.5" y="5" width="19" height="14" rx="3"/><path d="M6 15.5h5M13.5 15.5H18M8 12h8"/>');
TOOL_ICONS.imgcompress=xIcon('<rect x="3" y="4.5" width="18" height="15" rx="3"/><circle cx="8.6" cy="9.6" r="1.8"/><path d="m4 18 5.2-5.2 3.4 3.4 3-3L20 17.6"/><path d="M17.5 2.8v3M16 4.3h3"/>');
var Z_IDS=["mp4mp3","movmp4","webmmp4","gifmp4","compressmp4","speed","addmusic","subtitles","imgcompress"];
function zIs(id){ return Z_IDS.indexOf(id)>=0; }
function zSpecial(id){ return id==="imgcompress"; }
[
  {id:"mp4mp3",tags:["MP3","192 kbps","320 kbps"],accept:"video",formats:"MP4 · MOV · WEBM · MKV · AVI · M4V"},
  {id:"movmp4",tags:["MOV","MP4","iPhone"],accept:"video",formats:"MOV · MP4 · M4V"},
  {id:"webmmp4",tags:["WEBM","MP4"],accept:"video",formats:"WEBM · MP4 · MKV"},
  {id:"gifmp4",tags:["GIF","MP4","LOOP"],accept:"gif",formats:"GIF"},
  {id:"compressmp4",tags:["MP4","720p","480p"],accept:"video",formats:"MP4 · MOV · WEBM · MKV · AVI · M4V"},
  {id:"speed",tags:["0.5×","2×","4×"],accept:"video",formats:X_VIDEO_FMTS},
  {id:"addmusic",tags:["MP3","WAV","M4A"],accept:"video",formats:X_VIDEO_FMTS},
  {id:"subtitles",tags:["SRT","বাংলা","MP4"],accept:"video",formats:X_VIDEO_FMTS},
  {id:"imgcompress",tags:["JPG","WEBP","KB"],accept:"image",formats:"JPG · PNG · WEBP · GIF · BMP"}
].forEach(function(d){
  TOOL_DEFS.push(d); TOOL_IDS.push(d.id);
  toolState[d.id]={file:null,url:null,ext:"",media:"video",duration:0,width:0,height:0,
    preview:false,start:0,end:null,result:null,error:null,invalid:"",
    running:false,progress:null,seq:0,quality:"balanced",res:0,gifWidth:480,fps:15,
    bitrate:192,format:"mp4",
    zQuality:d.id==="movmp4" ? "copy" : "balanced", gifLoop:1,
    speedVal:1.5, speedAudio:"keep",
    music:null, musicMode:"mix", musicVol:0.8, origVol:0.5,
    subFile:null, subCues:[], subBad:false, subSize:"m", subColor:"#ffffff",
    imgQuality:80, imgWidth:0, imgFmt:"jpg"};
});
/* categories for the mega menu / footer / breadcrumb */
TOOL_CATS.forEach(function(c){
  if(c.id==="size") c.tools.push("movmp4","webmmp4","gifmp4","compressmp4","imgcompress");
  if(c.id==="sound") c.tools.push("mp4mp3","addmusic");
  if(c.id==="effects") c.tools.push("speed");
  if(c.id==="social") c.tools.push("subtitles");
});

function zQualityOpts(st, withCopy){
  var items=(withCopy ? [["copy","zQCopy"]] : [])
    .concat([["high","zQHigh"],["balanced","zQBalanced"],["small","zQSmall"]]);
  return yOpts("zQuality", items, st.zQuality);
}
XCONTROLS.mp4mp3=function(st){
  return xFld("bitrate", toolChips("bitrate",
    [128,192,320].map(function(b){ return {v:b,label:b+" kbps"}; }), st.bitrate), "audioHelp");
};
XCONTROLS.movmp4=function(st){ return xFld("zQuality", zQualityOpts(st,true), "zConvHelp"); };
XCONTROLS.webmmp4=function(st){ return xFld("zQuality", zQualityOpts(st,false), "zConvHelp"); };
XCONTROLS.gifmp4=function(st){
  return xFld("gifLoop", toolChips("gifLoop",
    [{v:1,label:tt("gifLoopOnce")}].concat([2,3,5].map(function(n){
      return {v:n,label:num(n)+"×"}; })), st.gifLoop), "gifLoopHelp");
};
XCONTROLS.compressmp4=function(st){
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
};
XCONTROLS.speed=function(st){
  return xFld("speedLabel",
      toolChips("speedVal",[0.25,0.5,0.75,1.5,2,3,4].map(function(n){
        return {v:n,label:num(n)+"×"}; }), st.speedVal) +
      '<div class="y-slider"><div><label for="speed-slider">'+esc(tt("speedLabel"))+'</label>' +
      '<b id="speed-slider-v">'+num(st.speedVal)+'×</b></div>' +
      '<input type="range" id="speed-slider" min="0.25" max="4" step="0.05" value="'+st.speedVal+'" /></div>') +
    xFld("speedAudio", toolChips("speedAudio",
      [{v:"keep",label:tt("speedKeep")},{v:"mute",label:tt("speedMute")}], st.speedAudio),
      "speedHelp");
};
XCONTROLS.addmusic=function(st){
  var picked=st.music
    ? '<div class="snd-picked"><span class="ic" aria-hidden="true">'+TOOL_ICONS.addmusic+'</span>' +
      '<span class="nm"><b>'+esc(st.music.file.name)+'</b><small>'+sizeText(st.music.file.size)+
      (st.music.duration ? " · "+tcDec(st.music.duration) : "")+'</small></span>' +
      '<button class="btn btn-ghost btn-sm" data-music="1">'+esc(tt("sndChange"))+'</button></div>'
    : '<button class="btn btn-ghost" data-music="1">'+esc(tt("sndChoose"))+'</button>' +
      '<p class="hint">'+esc(tt("sndNone"))+'</p>';
  return '<input type="file" id="addmusic-music" class="sr" aria-label="'+esc(tt("sndFile"))+'"' +
      ' accept="audio/*,video/*,.mp3,.wav,.m4a,.ogg,.flac,.aac,.opus,.mkv,.avi" />' +
    xFld("sndFile", picked) +
    xFld("zMusicMode", yOpts("musicMode",
      [["mix","zMusicMix"],["replace","zMusicReplace"]], st.musicMode)) +
    xFld("musicVol", xPctChips("musicVol",[0.5,0.8,1,1.5],st.musicVol)) +
    xFld("origVol", xPctChips("origVol",[0.15,0.3,0.5,1],st.origVol), "sndHelp", "addmusic-orig-fld");
};
XCONTROLS.subtitles=function(st){
  var picked=st.subFile
    ? '<div class="snd-picked"><span class="ic" aria-hidden="true">'+TOOL_ICONS.subtitles+'</span>' +
      '<span class="nm"><b>'+esc(st.subFile.name)+'</b><small>'+sizeText(st.subFile.size)+
      (st.subCues.length ? " · "+esc(tt("subCues",{n:num(st.subCues.length)})) : "")+'</small></span>' +
      '<button class="btn btn-ghost btn-sm" data-srt="1">'+esc(tt("subChange"))+'</button></div>'
    : '<button class="btn btn-ghost" data-srt="1">'+esc(tt("subChoose"))+'</button>' +
      '<p class="hint">'+esc(tt("subNone"))+'</p>';
  var colors=[["#ffffff","colorWhite"],["#ffd23f","colorYellow"]];
  return '<input type="file" id="subtitles-srt" class="sr" aria-label="'+esc(tt("subFile"))+'"' +
      ' accept=".srt,text/plain" />' +
    xFld("subFile", picked) +
    xFld("wmSize", toolChips("subSize",
      [["s","sizeS"],["m","sizeM"],["l","sizeL"]].map(function(o){
        return {v:o[0],label:tt(o[1])}; }), st.subSize)) +
    xFld("textColor", '<div class="y-swatches">'+colors.map(function(c){
      return '<button class="y-swatch" data-setting="subColor" data-value="'+c[0]+'" aria-pressed="'+(st.subColor===c[0])+
        '" aria-label="'+esc(tt(c[1]))+'" title="'+esc(tt(c[1]))+'" style="--sw:'+c[0]+'"></button>';
    }).join("")+'</div>', "subHelp");
};

var SUB_MAX=250;
function zValidation(id, st){
  if(id==="addmusic" && !st.music) return tt("sndNeed");
  if(id==="subtitles"){
    if(!st.subFile) return tt("subNeed");
    if(st.subBad || !st.subCues.length) return tt("subBad");
    if(st.subCues.length>SUB_MAX) return tt("subTooMany",{n:num(SUB_MAX)});
  }
  if(id==="gifmp4" && st.ext!=="gif") return tt("zGifNeed");
  return "";
}
function zSummary(id, st){
  var bits=[];
  if(id==="mp4mp3") bits=["<b>MP3</b>", st.bitrate+" kbps"];
  else if(id==="movmp4" || id==="webmmp4")
    bits=["<b>"+esc(tt({copy:"zQCopy",high:"zQHigh",balanced:"zQBalanced",small:"zQSmall"}[st.zQuality]))+"</b>",
      tt("xSummaryMp4")];
  else if(id==="gifmp4") bits=["<b>GIF → MP4</b>", num(st.gifLoop)+"×"];
  else if(id==="compressmp4")
    bits=["<b>"+esc(tt({light:"qLight",balanced:"qBalanced",small:"qSmall",tiny:"qTiny"}[st.quality]))+"</b>",
      esc(tt("compressSummary",{size:sizeText(st.file.size),
        res:st.res ? st.res+"p" : (st.width ? st.width+"×"+st.height : tt("original"))}))];
  else if(id==="speed"){
    bits=["<b>"+esc(tt("speedSummary",{x:num(st.speedVal)}))+"</b>"];
    if(st.duration) bits.push(esc(tt("speedNewDur",{dur:durText(st.duration/st.speedVal)})));
  }
  else if(id==="addmusic")
    bits=["<b>"+esc(st.music ? st.music.file.name : tt("sndFile"))+"</b>",
      tt(st.musicMode==="mix" ? "zMusicMix" : "zMusicReplace")];
  else if(id==="subtitles")
    bits=["<b>"+esc(st.subFile ? st.subFile.name : tt("subFile"))+"</b>",
      st.subCues.length ? esc(tt("subCues",{n:num(st.subCues.length)})) : ""];
  return bits.filter(Boolean).map(function(b,i){
    return (i ? "<span>·</span>" : "")+"<span>"+b+"</span>";
  }).join("");
}
function zMeta(x){
  var size=sizeText(x.blob.size);
  if(x.tool==="mp4mp3") return "MP3 · "+x.bitrate+" kbps · "+size;
  if(x.tool==="speed") return num(x.speedVal)+"× · "+(x.dur ? durText(x.dur)+" · " : "")+"MP4 · "+size;
  if(x.tool==="subtitles") return tt("subCues",{n:num(x.cues)})+" · MP4 · "+size;
  if(x.tool==="imgcompress") return x.dims+" · "+x.ext.toUpperCase()+" · "+size;
  if(["movmp4","webmmp4","gifmp4","addmusic"].indexOf(x.tool)>=0)
    return (x.dur ? durText(x.dur)+" · " : "")+"MP4 · "+size;
  return "";
}
function zSync(id, st){
  if(id==="speed"){
    if($("speed-slider")) $("speed-slider").value=st.speedVal;
    if($("speed-slider-v")) $("speed-slider-v").textContent=num(st.speedVal)+"×";
  }
  if(id==="addmusic" && $("addmusic-orig-fld"))
    $("addmusic-orig-fld").classList.toggle("off", st.musicMode!=="mix");
}
function zBind(id, page, st){
  if(id==="speed" && $("speed-slider"))
    $("speed-slider").addEventListener("input",function(){
      st.speedVal=+this.value;
      $$('[data-setting="speedVal"]',page).forEach(function(x){
        x.setAttribute("aria-pressed", +x.dataset.value===st.speedVal ? "true" : "false");
      });
      updateToolUi(id);
    });
  if(id==="addmusic" && $("addmusic-music")){
    var input=$("addmusic-music");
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
        if(toolState.addmusic.music && toolState.addmusic.music.file===f)
          renderToolPage("addmusic");
      });
      probe.addEventListener("error",function(){ URL.revokeObjectURL(url); });
      probe.src=url;
      renderToolPage("addmusic");
    });
  }
  if(id==="subtitles" && $("subtitles-srt")){
    var sinput=$("subtitles-srt");
    $$("[data-srt]",page).forEach(function(b){
      b.addEventListener("click",function(){ if(!state.running) sinput.click(); });
    });
    sinput.addEventListener("change",function(){
      var f=sinput.files && sinput.files[0];
      sinput.value="";
      if(!f) return;
      st.subFile=f; st.subCues=[]; st.subBad=false;
      f.text().then(function(txt){
        st.subCues=zParseSrt(txt);
        st.subBad=!st.subCues.length;
        renderToolPage("subtitles");
      },function(){ st.subBad=true; renderToolPage("subtitles"); });
      renderToolPage("subtitles");
    });
  }
}
/* SRT parsing: tolerant of dot/comma milliseconds, position tags and
   simple HTML styling tags, which are stripped. */
function zParseSrt(txt){
  var cues=[];
  String(txt||"").replace(/^\uFEFF/,"").replace(/\r\n?/g,"\n")
    .split(/\n{2,}/).forEach(function(block){
      var lines=block.split("\n").filter(function(l){ return l.trim()!==""; });
      var ti=-1;
      for(var i=0;i<lines.length;i++)
        if(/-->/.test(lines[i])){ ti=i; break; }
      if(ti<0) return;
      var m=/(\d+):(\d{2}):(\d{2})[,.](\d{1,3})\s*-->\s*(\d+):(\d{2}):(\d{2})[,.](\d{1,3})/
        .exec(lines[ti]);
      if(!m) return;
      function sec(h,mi,s,ms){
        return (+h)*3600+(+mi)*60+(+s)+(+("0."+ms));
      }
      var start=sec(m[1],m[2],m[3],m[4]), end=sec(m[5],m[6],m[7],m[8]);
      var text=lines.slice(ti+1).join("\n")
        .replace(/\{[^}]*\}/g,"").replace(/<[^>]+>/g,"").trim();
      if(text && end>start) cues.push({start:start, end:end, text:text});
    });
  cues.sort(function(a,b){ return a.start-b.start; });
  return cues;
}
/* One subtitle cue drawn with the page fonts (Bengali/Hindi safe), the
   same canvas method as Add Text, as a transparent PNG for overlay. */
function zSubCanvas(st, text){
  var W=st.width||1280, H=st.height||720;
  var fs=Math.max(15, Math.round(H*{s:.038,m:.05,l:.068}[st.subSize]));
  var c=document.createElement("canvas"), g=c.getContext("2d");
  function font(){ g.font='700 '+fs+'px "Hind Siliguri","Hind","Noto Sans Bengali","Noto Sans Devanagari",sans-serif'; }
  font();
  var lines=[];
  String(text).split("\n").forEach(function(part){
    yWrap(g, part, W*.84).forEach(function(l){ lines.push(l); });
  });
  lines=lines.slice(0,3);
  var tw=Math.max.apply(null, lines.map(function(l){
    return g.measureText(l).width; }).concat([1]));
  var px=fs*.65, py=fs*.34, lh=fs*1.3;
  c.width=Math.ceil(Math.min(W*.96, tw+px*2))+2;
  c.height=Math.ceil(lines.length*lh+py*2);
  g=c.getContext("2d"); font();
  g.textAlign="center"; g.textBaseline="middle";
  var r=Math.min(22, c.height/3);
  g.beginPath();
  g.moveTo(r,1); g.lineTo(c.width-r,1); g.quadraticCurveTo(c.width-1,1,c.width-1,r);
  g.lineTo(c.width-1,c.height-r); g.quadraticCurveTo(c.width-1,c.height-1,c.width-r,c.height-1);
  g.lineTo(r,c.height-1); g.quadraticCurveTo(1,c.height-1,1,c.height-r);
  g.lineTo(1,r); g.quadraticCurveTo(1,1,r,1); g.closePath();
  g.fillStyle="rgba(8,11,16,.66)"; g.fill();
  g.strokeStyle="rgba(255,255,255,.22)"; g.lineWidth=Math.max(1,fs*.03); g.stroke();
  g.fillStyle=st.subColor;
  lines.forEach(function(l,i){
    g.fillText(l, c.width/2, py+lh*(i+.5)+fs*.03);
  });
  return c;
}
function zPngBytes(canvas){
  var png=canvas.toDataURL("image/png").split(",")[1];
  var bin=atob(png), bytes=new Uint8Array(bin.length);
  for(var i=0;i<bin.length;i++) bytes[i]=bin.charCodeAt(i);
  return bytes;
}
/* atempo only accepts 0.5-100 per stage in this core, so chain stages
   for slow speeds; pitch is preserved by atempo itself. */
function zAtempo(speed){
  var parts=[], s=speed;
  while(s<0.5){ parts.push("atempo=0.5"); s/=0.5; }
  while(s>2){ parts.push("atempo=2"); s/=2; }
  parts.push("atempo="+s.toFixed(4).replace(/0+$/,"").replace(/\.$/,""));
  return parts.join(",");
}
function zJob(id, st, inName, outName){
  var job=xJobBase(id, st), base=xBase(st), dur=st.duration;
  if(id==="mp4mp3"){
    job.ext="mp3"; job.name=base+".mp3"; job.bitrate=st.bitrate; job.audioOut=true;
    job.attempts=[["-y","-i",inName,"-vn","-sn","-dn"]
      .concat(audioCodecArgs("mp3", st.bitrate),[outName])];
  }else if(id==="movmp4" || id==="webmmp4"){
    job.name=base+".mp4";
    var crf={high:18,balanced:23,small:28}[st.zQuality]||23;
    var enc=["-y","-i",inName,"-sn","-dn","-vf",toolScale(st,0),
      "-c:v","libx264","-preset","veryfast","-crf",String(crf),"-pix_fmt","yuv420p",
      "-c:a","aac","-b:a","160k","-movflags","+faststart",outName];
    var silent=["-y","-i",inName,"-sn","-dn","-vf",toolScale(st,0),
      "-c:v","libx264","-preset","veryfast","-crf",String(crf),"-pix_fmt","yuv420p",
      "-an","-movflags","+faststart",outName];
    if(st.zQuality==="copy")
      job.attempts=[["-y","-i",inName,"-sn","-dn","-c","copy",
        "-movflags","+faststart",outName], enc, silent];
    else job.attempts=[enc, silent];
  }else if(id==="gifmp4"){
    job.name=base+".mp4"; job.dur=null;
    var loopArgs=st.gifLoop>1 ? ["-stream_loop",String(st.gifLoop-1)] : [];
    job.attempts=[["-y"].concat(loopArgs,["-i",inName,"-an","-sn","-dn",
      "-vf","pad=ceil(iw/2)*2:ceil(ih/2)*2,format=yuv420p",
      "-c:v","libx264","-preset","veryfast","-crf","20",
      "-movflags","+faststart",outName])];
  }else if(id==="compressmp4"){
    var q={light:[23,128],balanced:[28,96],small:[32,80],tiny:[36,64]}[st.quality];
    job.name=base+"_compressed.mp4"; job.quality=st.quality; job.res=st.res;
    job.attempts=[["-y","-i",inName,"-sn","-dn"].concat(h264Args(st, st.res, q[0], q[1]),
      ["-movflags","+faststart",outName]),
      ["-y","-i",inName,"-sn","-dn","-vf",toolScale(st,st.res),
        "-c:v","libx264","-preset","veryfast","-crf",String(q[0]),
        "-pix_fmt","yuv420p","-an","-movflags","+faststart",outName]];
  }else if(id==="speed"){
    job.name=base+"_speed-"+st.speedVal+"x.mp4";
    job.speedVal=st.speedVal;
    job.dur=dur ? dur/st.speedVal : null;
    var vf=toolScale(st,0)+",setpts="+(1/st.speedVal).toFixed(6)+"*PTS";
    var silentS=["-y","-i",inName,"-sn","-dn","-vf",vf,"-an",
      "-c:v","libx264","-preset","veryfast","-crf","21","-pix_fmt","yuv420p",
      "-movflags","+faststart",outName];
    job.attempts=st.speedAudio==="mute" ? [silentS]
      : [["-y","-i",inName,"-sn","-dn","-vf",vf,"-af",zAtempo(st.speedVal)]
          .concat(xEnc(),[outName]), silentS];
  }else if(id==="addmusic"){
    var mus="tool_music."+st.music.ext;
    job.name=base+"_with-music.mp4";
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
    if(st.musicMode==="mix"){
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
      job.attempts=[mix(false), mix(true), replace(false), replace(true)];
    }else job.attempts=[replace(false), replace(true)];
  }else if(id==="subtitles"){
    job.name=base+"_subtitled.mp4"; job.cues=st.subCues.length;
    job.extraFiles=st.subCues.map(function(cue,i){
      return {name:"tool_sub_"+i+".png", bytes:zPngBytes(zSubCanvas(st, cue.text))};
    });
    var margin=Math.round((st.height||720)*0.045);
    var chain="[0:v]scale=trunc(iw/2)*2:trunc(ih/2)*2[v0]";
    st.subCues.forEach(function(cue,i){
      chain+=";[v"+i+"]["+(i+1)+":v]overlay=(W-w)/2:H-h-"+margin+
        ":enable='between(t,"+cue.start.toFixed(3)+","+cue.end.toFixed(3)+")'[v"+(i+1)+"]";
    });
    var args=["-y","-i",inName];
    job.extraFiles.forEach(function(x){ args=args.concat(["-i",x.name]); });
    job.attempts=[args.concat(["-filter_complex",chain,
      "-map","[v"+st.subCues.length+"]","-map","0:a?","-sn","-dn"],
      xEnc(),[outName])];
  }
  job.kind=toolKind(job.ext);
  return job;
}

/* ---------- Image Compressor: canvas only, no FFmpeg ---------- */
function renderImgCompressPage(){
  var st=toolState.imgcompress, page=$("page-imgcompress");
  if(!page) return;
  var head=xToolHead("imgcompress",
    '<input type="file" id="imgcompress-file" class="sr" aria-label="'+esc(tt("imgcompressName"))+'"' +
    ' accept="image/*,.jpg,.jpeg,.png,.webp,.gif,.bmp" />');
  var body;
  if(!st.file){
    body='<div class="drop" id="imgcompress-drop">' +
      '<div class="ic"><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 16V5"/><path d="m7 9.5 5-5 5 5"/><path d="M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3"/></svg></div>' +
      '<h2>'+esc(tt("dropImage"))+'</h2><p>'+esc(tt("dropSub"))+'</p>' +
      '<button class="btn btn-primary" data-pick="1">'+esc(tt("chooseFile"))+'</button>' +
      '<div class="fmts">'+esc(toolDef("imgcompress").formats)+'</div></div>' +
      (st.invalid ? '<div class="err on"><h3>'+esc(tt("imgcompressError"))+'</h3><p>'+esc(tt(st.invalid))+'</p></div>' : "");
  }else{
    var rows='<div><span>'+esc(tt("imgDims"))+'</span><b class="mono">'+st.width+"×"+st.height+'</b></div>' +
      '<div><span>'+esc(tt("fileSize"))+'</span><b>'+sizeText(st.file.size)+'</b></div>' +
      '<div><span>'+esc(tt("format"))+'</span><b class="mono">'+esc(st.ext.toUpperCase())+'</b></div>';
    body='<div class="split-grid">' +
      '<div class="card src"><div class="tool-src-media"><img src="'+st.url+'" alt="" /></div>' +
      '<div class="in"><h3>'+esc(st.file.name)+'</h3><div class="rows">'+rows+'</div>' +
      '<button class="btn btn-ghost btn-sm" data-pick="1" style="margin-top:14px">'+esc(tt("changeFile"))+'</button>' +
      '</div></div>' +
      '<div class="card controls">' +
      '<div class="fld"><div class="y-slider"><div><label for="img-quality">'+esc(tt("imgQuality"))+'</label>' +
      '<b id="img-quality-v">'+num(st.imgQuality)+'</b></div>' +
      '<input type="range" id="img-quality" min="10" max="100" step="1" value="'+st.imgQuality+'" /></div></div>' +
      xFld("imgMaxWidth", toolChips("imgWidth",
        [{v:0,label:tt("original")}].concat([1920,1280,800].map(function(w){
          return {v:w,label:w+"px", disabled:!!(st.width && w>=st.width)}; })), st.imgWidth)) +
      xFld("imgFormat", toolChips("imgFmt",
        [{v:"jpg",label:"JPG"},{v:"webp",label:"WebP"}], st.imgFmt, "fmt"), "imgHelp") +
      '<div class="tool-summary" id="imgcompress-summary"></div>' +
      '<div class="tool-go"><button class="btn btn-primary" id="imgcompress-run">'+TOOL_ICONS.imgcompress +
      '<span>'+esc(tt("imgcompressRun"))+'</span></button>' +
      '<p class="note">'+esc(tt("freeLocal"))+'</p></div>' +
      '</div></div>' +
      '<div id="imgcompress-error"></div><div id="imgcompress-result"></div>';
  }
  page.innerHTML=head+body+seoToolInfo("imgcompress");
  bindImgCompressPage();
  if(st.file){
    updateImgCompressUi();
    renderToolError("imgcompress");
    renderToolResult("imgcompress");
  }
}
function updateImgCompressUi(){
  var st=toolState.imgcompress;
  if(!st.file || !$("imgcompress-summary")) return;
  var w=st.imgWidth && st.imgWidth<st.width ? st.imgWidth : st.width;
  var h=Math.max(1, Math.round(st.height*w/st.width));
  $("imgcompress-summary").innerHTML="<span><b>"+w+"×"+h+"</b></span><span>·</span><span>"+
    esc(st.imgFmt.toUpperCase())+" · "+esc(tt("imgQuality"))+" "+num(st.imgQuality)+"</span>";
  if($("img-quality-v")) $("img-quality-v").textContent=num(st.imgQuality);
}
function loadImgCompressFile(file){
  var st=toolState.imgcompress;
  var m=/\.([a-z0-9]+)$/i.exec(file.name);
  var ext=m ? m[1].toLowerCase() : "";
  if(!/^image\//.test(file.type||"") &&
     ["jpg","jpeg","png","webp","gif","bmp"].indexOf(ext)<0){
    st.invalid="imgInvalid";
    if(!st.file) renderImgCompressPage();
    else{ st.error={msg:tt("imgInvalid"), log:""}; renderToolError("imgcompress"); }
    return;
  }
  var url=URL.createObjectURL(file), img=new Image();
  img.onload=function(){
    if(st.url) URL.revokeObjectURL(st.url);
    if(st.result) URL.revokeObjectURL(st.result.url);
    st.file=file; st.url=url; st.ext=ext||"jpg"; st.media="image";
    st.width=img.naturalWidth; st.height=img.naturalHeight;
    st.preview=true; st.result=null; st.error=null; st.invalid="";
    if(st.imgWidth && st.imgWidth>=st.width) st.imgWidth=0;
    renderImgCompressPage();
  };
  img.onerror=function(){
    URL.revokeObjectURL(url);
    st.invalid="imgcompressFailed";
    if(!st.file) renderImgCompressPage();
    else{ st.error={msg:tt("imgcompressFailed"), log:""}; renderToolError("imgcompress"); }
  };
  img.src=url;
}
function bindImgCompressPage(){
  var st=toolState.imgcompress, page=$("page-imgcompress"), input=$("imgcompress-file");
  if(!input) return;
  $$("[data-pick]",page).forEach(function(b){
    b.addEventListener("click",function(){ input.click(); });
  });
  input.addEventListener("change",function(){
    if(input.files && input.files[0]) loadImgCompressFile(input.files[0]);
    input.value="";
  });
  var drop=$("imgcompress-drop");
  if(drop){
    ["dragenter","dragover"].forEach(function(e){
      drop.addEventListener(e,function(ev){ ev.preventDefault(); drop.classList.add("over"); });
    });
    ["dragleave","drop"].forEach(function(e){
      drop.addEventListener(e,function(ev){ ev.preventDefault(); drop.classList.remove("over"); });
    });
    drop.addEventListener("drop",function(ev){
      var f=ev.dataTransfer && ev.dataTransfer.files && ev.dataTransfer.files[0];
      if(f) loadImgCompressFile(f);
    });
  }
  $$("[data-setting]",page).forEach(function(b){
    b.addEventListener("click",function(){
      var k=b.dataset.setting;
      st[k]=k==="imgWidth" ? +b.dataset.value : b.dataset.value;
      $$('[data-setting="'+k+'"]',page).forEach(function(x){
        x.setAttribute("aria-pressed", x.dataset.value===b.dataset.value ? "true" : "false");
      });
      updateImgCompressUi();
    });
  });
  if($("img-quality"))
    $("img-quality").addEventListener("input",function(){
      st.imgQuality=+this.value; updateImgCompressUi();
    });
  if($("imgcompress-run"))
    $("imgcompress-run").addEventListener("click", runImgCompress);
}
function runImgCompress(){
  var st=toolState.imgcompress;
  if(!st.file) return;
  var img=new Image();
  img.onload=function(){
    var w=st.imgWidth && st.imgWidth<st.width ? st.imgWidth : st.width;
    var h=Math.max(1, Math.round(st.height*w/st.width));
    var c=document.createElement("canvas");
    c.width=w; c.height=h;
    var g=c.getContext("2d");
    if(st.imgFmt==="jpg"){ g.fillStyle="#ffffff"; g.fillRect(0,0,w,h); }
    g.drawImage(img,0,0,w,h);
    var mime=st.imgFmt==="webp" ? "image/webp" : "image/jpeg";
    c.toBlob(function(blob){
      if(!blob){
        st.error={msg:tt("imgcompressFailed"), log:""};
        renderToolError("imgcompress");
        return;
      }
      /* some browsers silently fall back to PNG for WebP */
      var ext=blob.type==="image/webp" ? "webp"
            : blob.type==="image/png" ? "png" : "jpg";
      if(st.result) URL.revokeObjectURL(st.result.url);
      st.error=null; renderToolError("imgcompress");
      st.result={tool:"imgcompress", name:xBase(st)+"_compressed."+ext, ext:ext,
        kind:"image", blob:blob, url:URL.createObjectURL(blob),
        srcSize:st.file.size, srcExt:st.ext, dur:null, dims:w+"×"+h};
      renderToolResult("imgcompress");
      var box=$("imgcompress-result");
      if(box) box.scrollIntoView({behavior:"smooth",block:"center"});
    }, mime, st.imgQuality/100);
  };
  img.onerror=function(){
    st.error={msg:tt("imgcompressFailed"), log:""};
    renderToolError("imgcompress");
  };
  img.src=st.url;
}

/* ---------- SEO copy for the nine new tools ---------- */
var ZSEO={
bn:{
mp4mp3:["MP4 থেকে MP3 কনভার্টার অনলাইন — ফ্রি","ভিডিওর গানটা শুধু শুনতে চান, বা বক্তৃতার অডিও আলাদা করে রাখতে চান — MP4 বা যেকোনো ভিডিও থেকে শব্দ বের করে MP3 বানিয়ে নিন। 128, 192 বা 320 kbps কোয়ালিটি বেছে নেওয়া যায়, ফাইল ব্রাউজারেই থাকে।","128 / 192 / 320 kbps কোয়ালিটি|MP4, MOV, WebM, MKV সব ভিডিও থেকে|শুধু শব্দ, ভিডিও ছাড়া ছোট ফাইল","MP3-র কোয়ালিটি কত রাখব?","গানের জন্য 192 বা 320 kbps, কথা বা বক্তৃতার জন্য 128 kbps-ই যথেষ্ট।"],
movmp4:["MOV থেকে MP4 কনভার্টার অনলাইন — ফ্রি","iPhone-এ তোলা MOV ভিডিও Windows, Android বা পুরনো প্লেয়ারে চলতে চায় না। এখানে সেটা MP4 হয়ে যাবে — দ্রুত কপিতে কোয়ালিটি একদম আসলের মতো থাকে, আবার এনকোড নিলে ফাইলও ছোট হয়।","দ্রুত কপি — কোয়ালিটি না বদলে|তিন মাত্রার মানের পছন্দ|iPhone ও ক্যামেরার MOV-র জন্য","দ্রুত কপি আর এনকোডের পার্থক্য কী?","দ্রুত কপিতে ছবি-শব্দ হুবহু থাকে, শুধু খোলস বদলায় — কয়েক সেকেন্ডেই হয়। এনকোডে নতুন করে তৈরি হয় বলে ফাইল ছোট করা যায়, তবে সময় লাগে।"],
webmmp4:["WebM থেকে MP4 কনভার্টার অনলাইন — ফ্রি","স্ক্রিন রেকর্ডিং, ওয়েব থেকে নামানো ক্লিপ বা Chrome-এর WebM ফাইল ফোনে আর এডিটরে প্রায়ই চলে না। মান বেছে নিলেই সেটা সাধারণ MP4 হয়ে যাবে, শব্দসহ।","তিন মাত্রার মানের পছন্দ|শব্দসহ MP4|ফোন ও এডিটরে চলার মতো","WebM বদলাতে সময় লাগে কেন?","WebM-এর ভিডিও কোডেক MP4-তে সরাসরি বসে না, তাই পুরোটা আবার এনকোড করতে হয়। লম্বা ফাইলে একটু সময় দিন।"],
gifmp4:["GIF থেকে MP4 কনভার্টার অনলাইন — ফ্রি","GIF অ্যানিমেশন ফাইল হিসেবে ভারী, আর Instagram বা অনেক সাইটে সরাসরি আপলোডও হয় না। MP4 করলে একই অ্যানিমেশন অনেক ছোট ফাইলে Reels, Shorts বা চ্যাটে চলবে।","এক থেকে পাঁচবার লুপ|বিজোড় মাপে নিজে থেকে প্যাড|GIF-এর চেয়ে অনেক ছোট ফাইল","MP4-তে শব্দ থাকবে কি?","না, GIF-এ শব্দ থাকে না বলে MP4-তেও থাকবে না। গান যোগ করতে চাইলে ভিডিওতে গান যোগ করার টুলটা ব্যবহার করুন।"],
compressmp4:["MP4 কমপ্রেসর অনলাইন — ফ্রি","MP4 ফাইল হোয়াটসঅ্যাপে পাঠাতে গিয়ে বড়, ইমেলে আটকে যাচ্ছে বা আপলোড ধীর — মাত্রা আর রেজোলিউশন বেছে ফাইল ছোট করে নিন। তৈরি হলে আগের আর পরের মাপ পাশাপাশি দেখতে পাবেন।","চার মাত্রার কমপ্রেশন|1080p থেকে 360p রেজোলিউশন|আগের ও পরের মাপের তুলনা","কতটা ছোট হবে?","ভারসাম্যপূর্ণ মাত্রায় ফাইল প্রায়ই অর্ধেকের কম হয়ে যায়, ফোনের পর্দায় পার্থক্য প্রায় বোঝা যায় না।"],
speed:["ভিডিও স্পিড চেঞ্জার অনলাইন — 0.25x থেকে 4x ফ্রি","খেলার মুহূর্ত স্লো-মোশনে, লম্বা প্রক্রিয়া টাইম-ল্যাপসে — গতি 0.25x থেকে 4x পর্যন্ত বদলান। শব্দের পিচ ঠিক থাকবে, তাই গলা মোটা বা চিকন শোনাবে না; চাইলে শব্দ বাদও দেওয়া যাবে।","0.25x থেকে 4x গতি|প্রিসেট বাটন ও স্লাইডার|পিচ ঠিক রেখে শব্দ, বা শব্দ ছাড়া","গতি বদলালে শব্দের কী হবে?","শব্দ রাখলে পিচ ঠিক রেখে গতি মেলানো হয়। খুব ধীর বা খুব দ্রুত গতিতে শব্দ একটু কৃত্রিম শোনাতে পারে — তখন শব্দ ছাড়া নেওয়াই ভালো।"],
addmusic:["ভিডিওতে গান যোগ করুন অনলাইন — ফ্রি","নীরব ক্লিপে ব্যাকগ্রাউন্ড গান, বা কথার নিচে হালকা মিউজিক — ভিডিও আর গান দিন, ভলিউম মিলিয়ে নিন। গান ছোট হলে লুপ হবে, লম্বা হলে ভিডিওর দৈর্ঘ্যে কেটে যাবে।","আসল শব্দ রেখে বা বাদ দিয়ে|দুই ভলিউমের ব্যালান্স|গান নিজে থেকে লুপ / ট্রিম","গান ভিডিওর চেয়ে ছোট হলে কী হবে?","গানটা লুপ হয়ে ভিডিওর শেষ পর্যন্ত চলবে। লম্বা হলে ভিডিও শেষ হলেই গানও থেমে যাবে।"],
subtitles:["ভিডিওতে সাবটাইটেল যোগ করুন — SRT burn-in, বাংলা চলবে","SRT ফাইলের সাবটাইটেল ভিডিওর ছবির ওপরেই বসিয়ে দিন, যাতে যেকোনো প্লেয়ার, ফোন বা সোশ্যাল সাইটেই লেখা দেখা যায়। বাংলা আর হিন্দি লেখা পেজের ফন্ট দিয়ে আঁকা হয় বলে ভাঙে না।","SRT ফাইল থেকে সরাসরি|বাংলা ও হিন্দি লেখা ঠিকঠাক|লেখার আকার ও রঙের পছন্দ","burn-in মানে কী?","সাবটাইটেল ছবির অংশ হয়ে যায় — আলাদা করে বন্ধ করা যায় না, কিন্তু সব জায়গায় দেখা যায়। সোশ্যাল মিডিয়ার জন্য এটাই সবচেয়ে নির্ভরযোগ্য।"],
imgcompress:["ছবি কমপ্রেসর অনলাইন — JPG ও WebP, ফ্রি","ওয়েবসাইট, ফর্ম বা মেসেজের জন্য ছবি ছোট করতে হবে — কোয়ালিটি আর সর্বোচ্চ প্রস্থ বেছে JPG বা WebP বানিয়ে নিন। আগের আর পরের মাপ পাশাপাশি দেখা যাবে, ছবি ব্রাউজার ছেড়ে কোথাও যাবে না।","কোয়ালিটি স্লাইডার 10–100|সর্বোচ্চ প্রস্থের পছন্দ|JPG বা আরও ছোট WebP","JPG নাকি WebP নেব?","WebP সাধারণত একই মানে JPG-র চেয়ে ছোট হয় আর সব আধুনিক ব্রাউজারে চলে। পুরনো সফটওয়্যারে পাঠাতে হলে JPG নিরাপদ।"]
},
en:{
mp4mp3:["MP4 to MP3 Converter Online — Free","Want just the song from a video, or the speech saved on its own? Pull the sound out of an MP4 or any video as an MP3, at 128, 192 or 320 kbps. The file never leaves your browser.","128 / 192 / 320 kbps quality|From MP4, MOV, WebM, MKV and more|Sound only — a much smaller file","Which MP3 quality should I pick?","192 or 320 kbps for music, 128 kbps is plenty for speech and lectures."],
movmp4:["MOV to MP4 Converter Online — Free","MOV videos from an iPhone or camera refuse to play on Windows, Android and older players. Turn them into MP4 here — a fast copy keeps the exact quality, re-encoding makes the file smaller.","Fast copy with no quality loss|Three quality levels|Made for iPhone and camera MOV files","Fast copy or re-encode — what is the difference?","Fast copy keeps the picture and sound exactly as they are and only changes the wrapper, so it takes seconds. Re-encoding rebuilds the video, which can shrink it but takes longer."],
webmmp4:["WebM to MP4 Converter Online — Free","WebM from screen recordings, web downloads or Chrome often will not play on phones or in editors. Pick a quality and it becomes a plain MP4, sound included.","Three quality levels|MP4 with sound|Plays on phones and in editors","Why does WebM take a while to convert?","The WebM video codec cannot sit inside MP4 as it is, so the whole video is re-encoded. Give long files a little time."],
gifmp4:["GIF to MP4 Converter Online — Free","GIF animations are heavy files, and Instagram and many sites will not take them directly. As MP4 the same animation plays in Reels, Shorts and chats from a far smaller file.","Loop it one to five times|Odd sizes padded automatically|Far smaller than the GIF","Will the MP4 have sound?","No — a GIF has no sound, so neither does the MP4. Use Add Music to Video if you want a song on it."],
compressmp4:["Compress MP4 Online — Free","An MP4 too big for WhatsApp, stuck in email or slow to upload — pick a level and resolution and shrink it. When it is done you see the before and after sizes side by side.","Four compression levels|1080p down to 360p resolution|Before and after size comparison","How much smaller will it get?","At the balanced level the file often drops below half, with barely any visible difference on a phone screen."],
speed:["Video Speed Changer Online — 0.25x to 4x, Free","A sporting moment in slow motion, a long process as a time-lapse — change the speed from 0.25x to 4x. The sound keeps its pitch, so voices do not go deep or squeaky, or drop the sound entirely.","0.25x to 4x speed|Preset buttons and a slider|Pitch-kept sound, or no sound","What happens to the sound?","Kept sound is time-stretched with its pitch preserved. At very slow or fast speeds it can sound artificial — muting is often better there."],
addmusic:["Add Music to Video Online — Free","Background music on a silent clip, or soft music under speech — give it a video and a song and balance the volumes. A short song loops, a long one is trimmed to the video.","Keep or drop the original sound|Balance both volumes|Song loops or trims itself","What if the song is shorter than the video?","It loops until the video ends. A longer song simply stops when the video does."],
subtitles:["Add Subtitles to Video — SRT Burn-In, Bengali Works","Burn the subtitles from an SRT file into the picture itself, so they show in every player, phone and social site. Bengali and Hindi text is drawn with the page fonts, so it never breaks.","Straight from an SRT file|Bengali and Hindi render correctly|Text size and colour choices","What does burn-in mean?","The subtitles become part of the picture — they cannot be switched off, but they show everywhere. For social media that is the most reliable way."],
imgcompress:["Image Compressor Online — JPG and WebP, Free","Shrink a picture for a website, a form or a message — set the quality and maximum width and take a JPG or WebP. You see the before and after sizes side by side, and the picture never leaves your browser.","Quality slider from 10 to 100|Maximum width choices|JPG, or even smaller WebP","JPG or WebP?","WebP is usually smaller than JPG at the same quality and works in every modern browser. JPG is safer for older software."]
},
hi:{
mp4mp3:["MP4 से MP3 कन्वर्टर ऑनलाइन — फ़्री","वीडियो का सिर्फ़ गाना चाहिए, या भाषण की आवाज़ अलग रखनी है — MP4 या किसी भी वीडियो से आवाज़ निकालकर MP3 बनाएँ। 128, 192 या 320 kbps क्वालिटी चुन सकते हैं, फ़ाइल ब्राउज़र में ही रहेगी।","128 / 192 / 320 kbps क्वालिटी|MP4, MOV, WebM, MKV सब वीडियो से|सिर्फ़ आवाज़, बहुत छोटी फ़ाइल","MP3 क्वालिटी कितनी रखूँ?","गाने के लिए 192 या 320 kbps, बात या भाषण के लिए 128 kbps काफ़ी है।"],
movmp4:["MOV से MP4 कन्वर्टर ऑनलाइन — फ़्री","iPhone से लिया MOV वीडियो Windows, Android या पुराने प्लेयर में नहीं चलता। यहाँ वह MP4 बन जाएगा — तेज़ कॉपी में क्वालिटी बिल्कुल वैसी ही, फिर एनकोड करने पर फ़ाइल भी छोटी।","तेज़ कॉपी — क्वालिटी बदले बिना|तीन मात्रा की क्वालिटी|iPhone व कैमरे के MOV के लिए","तेज़ कॉपी और एनकोड में क्या फ़र्क़ है?","तेज़ कॉपी में तस्वीर-आवाज़ हूबहू रहती है, सिर्फ़ खोल बदलता है — कुछ सेकंड में हो जाता है। एनकोड में नया बनता है, फ़ाइल छोटी हो सकती है पर समय लगता है।"],
webmmp4:["WebM से MP4 कन्वर्टर ऑनलाइन — फ़्री","स्क्रीन रिकॉर्डिंग, वेब से उतरी क्लिप या Chrome की WebM फ़ाइल फ़ोन और एडिटर में अक्सर नहीं चलती। क्वालिटी चुनते ही वह साधारण MP4 बन जाएगी, आवाज़ समेत।","तीन मात्रा की क्वालिटी|आवाज़ समेत MP4|फ़ोन व एडिटर में चलने लायक़","WebM बदलने में समय क्यों लगता है?","WebM का वीडियो कोडेक MP4 में सीधे नहीं बैठता, इसलिए पूरा वीडियो फिर एनकोड करना पड़ता है। लंबी फ़ाइल को थोड़ा समय दें।"],
gifmp4:["GIF से MP4 कन्वर्टर ऑनलाइन — फ़्री","GIF एनिमेशन फ़ाइल के रूप में भारी होता है, और Instagram व कई साइटों पर सीधे अपलोड भी नहीं होता। MP4 करने पर वही एनिमेशन बहुत छोटी फ़ाइल में Reels, Shorts या चैट में चलेगा।","एक से पाँच बार लूप|विषम माप में अपने-आप पैड|GIF से बहुत छोटी फ़ाइल","MP4 में आवाज़ रहेगी क्या?","नहीं, GIF में आवाज़ नहीं होती इसलिए MP4 में भी नहीं रहेगी। गाना जोड़ना हो तो वीडियो में गाना जोड़ने वाला टूल इस्तेमाल करें।"],
compressmp4:["MP4 कंप्रेसर ऑनलाइन — फ़्री","MP4 फ़ाइल WhatsApp के लिए बड़ी, ईमेल में अटक रही है या अपलोड धीमा — मात्रा और रिज़ॉल्यूशन चुनकर फ़ाइल छोटी कर लें। तैयार होने पर पहले और बाद का साइज़ साथ-साथ दिखेगा।","चार मात्रा का कंप्रेशन|1080p से 360p रिज़ॉल्यूशन|पहले और बाद के साइज़ की तुलना","कितनी छोटी होगी?","संतुलित मात्रा में फ़ाइल अक्सर आधी से भी कम हो जाती है, फ़ोन की स्क्रीन पर फ़र्क़ लगभग दिखता नहीं।"],
speed:["वीडियो स्पीड चेंजर ऑनलाइन — 0.25x से 4x फ़्री","खेल का पल स्लो-मोशन में, लंबी प्रक्रिया टाइम-लैप्स में — गति 0.25x से 4x तक बदलें। आवाज़ की पिच ठीक रहेगी, इसलिए गला भारी या पतला नहीं सुनाई देगा; चाहें तो आवाज़ हटा भी सकते हैं।","0.25x से 4x गति|प्रीसेट बटन व स्लाइडर|पिच ठीक रखकर आवाज़, या बिना आवाज़","गति बदलने पर आवाज़ का क्या होगा?","आवाज़ रखने पर पिच ठीक रखकर गति मिलाई जाती है। बहुत धीमी या तेज़ गति पर आवाज़ थोड़ी कृत्रिम लग सकती है — तब बिना आवाज़ बेहतर है।"],
addmusic:["वीडियो में गाना जोड़ें ऑनलाइन — फ़्री","चुप क्लिप में बैकग्राउंड गाना, या बात के नीचे हल्का म्यूज़िक — वीडियो और गाना दें, वॉल्यूम मिला लें। छोटा गाना लूप होगा, लंबा गाना वीडियो की लंबाई पर कटेगा।","असली आवाज़ रखकर या हटाकर|दोनों वॉल्यूम का संतुलन|गाना अपने-आप लूप / ट्रिम","गाना वीडियो से छोटा हो तो क्या होगा?","गाना लूप होकर वीडियो के अंत तक चलेगा। लंबा हो तो वीडियो ख़त्म होते ही गाना भी रुकेगा।"],
subtitles:["वीडियो में सबटाइटल जोड़ें — SRT burn-in, बांग्ला चलेगा","SRT फ़ाइल के सबटाइटल तस्वीर के ऊपर ही बैठा दें, ताकि हर प्लेयर, फ़ोन या सोशल साइट पर लेख दिखे। बांग्ला और हिन्दी लेख पेज के फ़ॉन्ट से बनता है, इसलिए टूटता नहीं।","SRT फ़ाइल से सीधे|बांग्ला व हिन्दी सही आता है|लेख के आकार व रंग का विकल्प","burn-in का मतलब क्या है?","सबटाइटल तस्वीर का हिस्सा बन जाता है — अलग से बंद नहीं होता, लेकिन हर जगह दिखता है। सोशल मीडिया के लिए यही सबसे भरोसेमंद है।"],
imgcompress:["तस्वीर कंप्रेसर ऑनलाइन — JPG व WebP, फ़्री","वेबसाइट, फ़ॉर्म या संदेश के लिए तस्वीर छोटी करनी है — क्वालिटी और अधिकतम चौड़ाई चुनकर JPG या WebP बनाएँ। पहले और बाद का साइज़ साथ-साथ दिखेगा, तस्वीर ब्राउज़र से बाहर नहीं जाएगी।","क्वालिटी स्लाइडर 10–100|अधिकतम चौड़ाई का विकल्प|JPG या और छोटा WebP","JPG लूँ या WebP?","WebP आम तौर पर उसी क्वालिटी में JPG से छोटा होता है और हर आधुनिक ब्राउज़र में चलता है। पुराने सॉफ़्टवेयर के लिए JPG सुरक्षित है।"]
}};
["bn","en","hi"].forEach(function(l){
  for(var k in ZSEO[l]) SEO[l][k]=ZSEO[l][k];
});

/* ===== all-tools directory (#all-tools): the 34 live tools first, then the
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
 bannerP:"ভিডিও, অডিও, ছবি, ডিজাইন, শিক্ষা, ব্যবসা, স্বাস্থ্য, অর্থসহ ৪৮টি নিশে সাজানো পুরো তালিকাটা এক পেজে দেখুন, কোনটা চালু আর কোনটা আসছে তাও চিহ্নিত করা আছে।",
 bannerB:"সব টুলের তালিকা দেখুন",menuLink:"সব টুলের তালিকা",
 niches:{converter:["কনভার্টার","এক ফরম্যাট থেকে আরেক ফরম্যাট — ভিডিও, অডিও, GIF, PDF আর ছবি।"],
  audio:["অডিও","রিংটোন, গান জোড়া দেওয়া, বেস, নয়েজ আর ইকুয়ালাইজার।"],
  effects:["ইফেক্ট ও ফিল্টার","ভিডিওর লুক বদলানো — ফিল্টার, জুম, ওভারলে আর স্টাইল।"],
  templates:["টেমপ্লেট ভিডিও","তৈরি কাঠামোতে নিজের ছবি আর লেখা বসিয়েই ভিডিও।"],
  design:["ডিজাইন","কভার, ব্যানার, পোস্টার, কার্ড আর কাগজপত্রের ডিজাইন।"],
  image:["ছবি","ব্যাকগ্রাউন্ড সরানো, মাপ বদল, QR আর ছবি ঠিক করা।"],
  aitext:["AI ও লেখা","কথা থেকে লেখা, ফন্ট, অনুবাদ আর লেখার টুল।"],
  utility:["ইউটিলিটি ও ক্যালকুলেটর","PDF, হিসাব, মাপ বদল আর ছোটখাটো দরকারি টুল।"],
  video:["ভিডিও এডিটিং","কাটা-জোড়া, মাপ, শব্দ, সাবটাইটেল, ইফেক্ট আর রপ্তানি।"],
  social:["সোশ্যাল মিডিয়া","YouTube, Reels আর প্রোফাইলের জন্য শিরোনাম, ট্যাগ, ক্যাপশন আর কভার।"],
  education:["শিক্ষা","প্রশ্ন, নোট, রুটিন, ফলাফল আর পড়ার পরিকল্পনা।"],
  business:["ব্যবসা","বিল, কার্ড, হিসাব, চুক্তি আর দোকান-অফিসের কাগজপত্র।"],
  health:["স্বাস্থ্য ও ফিটনেস","ওজন, ক্যালোরি, ব্যায়াম, ঘুম আর শরীরের হিসাব।"],
  developer:["ডেভেলপার","JSON, কোড ফরম্যাট, হ্যাশ, মেটা ট্যাগ আর ওয়েব টুল।"],
  finance:["অর্থ ও বিনিয়োগ","ঋণ, SIP, কর, সঞ্চয় আর বিনিয়োগের হিসাব।"],
  travel:["ভ্রমণ","যাত্রা পরিকল্পনা, বাজেট, পথ আর গোছানোর তালিকা।"],
  food:["খাবার ও রান্না","রেসিপি, ক্যালোরি, মাপ বদল আর খাবার পরিকল্পনা।"],
  gaming:["গেমিং","ইউজারনেম, ক্লিপ, স্ট্রিম সাজানো আর গেমের হিসাব।"],
  wedding:["বিয়ে ও অনুষ্ঠান","দাওয়াত কার্ড, ভিডিও, অতিথি তালিকা আর শুভেচ্ছা।"],
  kids:["বাচ্চাদের","বর্ণমালা, সংখ্যা, খেলা, ওয়ার্কশিট আর শেখার টুল।"],
  music:["সংগীত","পিয়ানো, গিটার, তাল, কর্ড আর গান বানানোর টুল।"],
  home:["বাড়ি ও সম্পত্তি","ঋণ, জমির মাপ, নির্মাণ খরচ আর ঘর সাজানো।"],
  automobile:["গাড়ি ও যানবাহন","জ্বালানি, মাইলেজ, ঋণ, টায়ার আর যাত্রার খরচ।"],
  fashion:["ফ্যাশন ও সৌন্দর্য","পোশাক, মেকআপ, চুলের স্টাইল আর মাপের গাইড।"],
  sports:["খেলাধুলা","স্কোরবোর্ড, টুর্নামেন্ট, ক্রিকেট-ফুটবলের হিসাব আর অনুশীলন।"],
  religion:["ধর্ম ও জ্যোতিষ","নামাজের সময়, পঞ্জিকা, রাশিফল আর উৎসবের কার্ড।"],
  agriculture:["কৃষি","ফসল, সার, সেচ, জমির মাপ আর খামারের হিসাব।"],
  career:["চাকরি ও ক্যারিয়ার","সিভি, দরখাস্ত, বেতন, পরীক্ষা আর সাক্ষাৎকারের প্রস্তুতি।"],
  pets:["পোষা প্রাণী","কুকুর-বিড়ালের বয়স, খাবার, টিকা আর যত্নের হিসাব।"],
  environment:["পরিবেশ ও আবহাওয়া","আবহাওয়া, বাতাসের মান, কার্বন আর শক্তি সাশ্রয়।"],
  legal:["আইন ও নথি","চুক্তি, হলফনামা, দরখাস্ত, PDF আর সনদের গাইড।"],
  photography:["ফটোগ্রাফি","ছবি সাজানো, ফিল্টার, এক্সপোজার আর ক্যামেরার হিসাব।"],
  ecommerce:["ই-কমার্স ও দোকান","পণ্যের ছবি, দাম, বিল, মজুত আর বিক্রির হিসাব।"],
  seo:["SEO ও মার্কেটিং","কীওয়ার্ড, মেটা ট্যাগ, লিংক আর প্রচারণার হিসাব।"],
  parenting:["শিশু ও অভিভাবক","শিশুর নাম, বৃদ্ধি, টিকা, রুটিন আর শেখার খেলা।"],
  diy:["হস্তশিল্প ও DIY","কাগজের কাজ, সেলাই, নকশা আর হাতে বানানো জিনিস।"],
  productivity:["উৎপাদনশীলতা","কাজের তালিকা, টাইমার, নোট, চার্ট আর পরিকল্পনা।"],
  entertainment:["বিনোদন ও মজা","মিম, স্টিকার, ধাঁধা, খেলা আর মজার জেনারেটর।"],
  language:["ভাষা ও অনুবাদ","অনুবাদ, অভিধান, কিবোর্ড, ব্যাকরণ আর লেখার টুল।"],
  math:["গণিত ও বিজ্ঞান","সমীকরণ, জ্যামিতি, পদার্থ, রসায়ন আর একক বদল।"],
  news:["সংবাদ ও মিডিয়া","শিরোনাম, নিউজ ব্যানার, স্ক্রিপ্ট আর সম্পাদনার টুল।"],
  construction:["নির্মাণ","কংক্রিট, ইট, রড, নকশা আর খরচের হিসাব।"],
  security:["নিরাপত্তা ও গোপনীয়তা","পাসওয়ার্ড, হ্যাশ, এনকোড, গোপনীয়তা আর যাচাই।"],
  logistics:["পরিবহন ও সরবরাহ","পথ, ভাড়া, কুরিয়ার, মালবাহী আর ডেলিভারির হিসাব।"],
  government:["সরকারি সেবা","আধার, প্যান, সনদ, প্রকল্প আর আবেদনের গাইড।"],
  nonprofit:["দাতব্য ও সমাজসেবা","দান, জাকাত, ত্রাণ, স্বেচ্ছাসেবী আর NGO-র কাজ।"],
  hospitality:["হোটেল ও রেস্তোরাঁ","মেনু, বিল, মজুত, কর্মী সূচি আর বিক্রির হিসাব।"],
  banking:["ব্যাংকিং ও বীমা","ঋণ, আমানত, সুদ, কর আর বীমার হিসাব।"]}},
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
 bannerP:"Video, audio, images, design, education, business, health, finance and more — the whole list on one page across 48 niches, with what is live and what is coming marked on every card.",
 bannerB:"See the full tool list",menuLink:"Full tool list",
 niches:{converter:["Converters","One format to another — video, audio, GIF, PDF and images."],
  audio:["Audio","Ringtones, joining songs, bass, noise and equalizers."],
  effects:["Effects & Filters","Change how a video looks — filters, zooms, overlays and styles."],
  templates:["Template Videos","Drop your photos and words into a ready-made frame."],
  design:["Design","Covers, banners, posters, cards and paperwork."],
  image:["Images","Backgrounds, resizing, QR codes and fixing photos."],
  aitext:["AI & Text","Speech to text, fonts, translation and writing tools."],
  utility:["Utility & Calculators","PDFs, sums, unit changes and small handy tools."],
  video:["Video Editing","Cutting, joining, sizing, sound, subtitles, effects and export."],
  social:["Social Media","Titles, tags, captions and covers for YouTube, Reels and profiles."],
  education:["Education","Questions, notes, timetables, results and study plans."],
  business:["Business","Bills, cards, accounts, agreements and shop-office paperwork."],
  health:["Health & Fitness","Weight, calories, exercise, sleep and body calculations."],
  developer:["Developer","JSON, code formatters, hashes, meta tags and web tools."],
  finance:["Finance & Investing","Loans, SIP, tax, savings and investment calculations."],
  travel:["Travel","Trip plans, budgets, routes and packing lists."],
  food:["Food & Cooking","Recipes, calories, measure conversions and meal plans."],
  gaming:["Gaming","Usernames, clips, stream dressing and game calculations."],
  wedding:["Wedding & Events","Invitation cards, videos, guest lists and wishes."],
  kids:["Kids","Alphabets, numbers, games, worksheets and learning tools."],
  music:["Music","Piano, guitar, tempo, chords and song-making tools."],
  home:["Home & Property","Loans, land measures, building costs and room planning."],
  automobile:["Cars & Vehicles","Fuel, mileage, loans, tyres and trip costs."],
  fashion:["Fashion & Beauty","Outfits, makeup, hairstyles and size guides."],
  sports:["Sports","Scoreboards, tournaments, cricket-football sums and training."],
  religion:["Religion & Astrology","Prayer times, calendars, horoscopes and festival cards."],
  agriculture:["Agriculture","Crops, fertilizer, irrigation, land measures and farm accounts."],
  career:["Jobs & Career","CVs, applications, salary, exams and interview practice."],
  pets:["Pets","Dog and cat age, food, vaccination and care tracking."],
  environment:["Environment & Weather","Weather, air quality, carbon and energy saving."],
  legal:["Law & Documents","Agreements, affidavits, applications, PDFs and certificate guides."],
  photography:["Photography","Photo dressing, filters, exposure and camera calculations."],
  ecommerce:["E-commerce & Shops","Product photos, prices, bills, stock and sales accounts."],
  seo:["SEO & Marketing","Keywords, meta tags, links and campaign calculations."],
  parenting:["Baby & Parenting","Baby names, growth, vaccination, routines and learning games."],
  diy:["Crafts & DIY","Paper craft, sewing, patterns and handmade things."],
  productivity:["Productivity","To-do lists, timers, notes, charts and planning."],
  entertainment:["Entertainment & Fun","Memes, stickers, puzzles, games and fun generators."],
  language:["Language & Translation","Translation, dictionaries, keyboards, grammar and writing tools."],
  math:["Math & Science","Equations, geometry, physics, chemistry and unit conversion."],
  news:["News & Media","Headlines, news banners, scripts and editing tools."],
  construction:["Construction","Concrete, bricks, steel, plans and cost estimates."],
  security:["Security & Privacy","Passwords, hashes, encoding, privacy and safety checks."],
  logistics:["Transport & Logistics","Routes, fares, courier, freight and delivery calculations."],
  government:["Government Services","Aadhaar, PAN, certificates, schemes and application guides."],
  nonprofit:["Charity & Social Work","Donations, zakat, relief, volunteers and NGO work."],
  hospitality:["Hotels & Restaurants","Menus, bills, stock, staff schedules and sales accounts."],
  banking:["Banking & Insurance","Loans, deposits, interest, tax and insurance calculations."]}},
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
 bannerP:"वीडियो, ऑडियो, तस्वीर, डिज़ाइन, शिक्षा, व्यवसाय, स्वास्थ्य, वित्त समेत 48 निश में सजी पूरी सूची एक पेज पर देखें, कौन-सा चालू है और कौन-सा आ रहा है, वह भी हर कार्ड पर लिखा है।",
 bannerB:"सारे टूल की सूची देखें",menuLink:"सारे टूल की सूची",
 niches:{converter:["कन्वर्टर","एक फ़ॉर्मैट से दूसरा फ़ॉर्मैट — वीडियो, ऑडियो, GIF, PDF और तस्वीर।"],
  audio:["ऑडियो","रिंगटोन, गाने जोड़ना, बेस, नॉइज़ और इक्वलाइज़र।"],
  effects:["इफ़ेक्ट और फ़िल्टर","वीडियो का लुक बदलना — फ़िल्टर, ज़ूम, ओवरले और स्टाइल।"],
  templates:["टेम्पलेट वीडियो","तैयार ढाँचे में अपनी तस्वीर और शब्द रखकर वीडियो।"],
  design:["डिज़ाइन","कवर, बैनर, पोस्टर, कार्ड और कागज़ात का डिज़ाइन।"],
  image:["तस्वीर","बैकग्राउंड हटाना, माप बदलना, QR और तस्वीर ठीक करना।"],
  aitext:["AI और लेखन","बात से लेख, फ़ॉन्ट, अनुवाद और लिखने के टूल।"],
  utility:["यूटिलिटी और कैलकुलेटर","PDF, हिसाब, माप बदलना और छोटे ज़रूरी टूल।"],
  video:["वीडियो एडिटिंग","काटना-जोड़ना, माप, आवाज़, सबटाइटल, इफ़ेक्ट और एक्सपोर्ट।"],
  social:["सोशल मीडिया","YouTube, Reels और प्रोफ़ाइल के लिए शीर्षक, टैग, कैप्शन और कवर।"],
  education:["शिक्षा","प्रश्न, नोट, रूटीन, परिणाम और पढ़ाई की योजना।"],
  business:["व्यवसाय","बिल, कार्ड, हिसाब, अनुबंध और दुकान-दफ़्तर के कागज़ात।"],
  health:["स्वास्थ्य और फ़िटनेस","वज़न, कैलोरी, व्यायाम, नींद और शरीर का हिसाब।"],
  developer:["डेवलपर","JSON, कोड फ़ॉर्मैट, हैश, मेटा टैग और वेब टूल।"],
  finance:["वित्त और निवेश","ऋण, SIP, कर, बचत और निवेश का हिसाब।"],
  travel:["यात्रा","यात्रा योजना, बजट, रास्ता और सामान की सूची।"],
  food:["खाना और रसोई","रेसिपी, कैलोरी, माप बदलना और भोजन योजना।"],
  gaming:["गेमिंग","यूज़रनेम, क्लिप, स्ट्रीम सजावट और गेम का हिसाब।"],
  wedding:["शादी और कार्यक्रम","निमंत्रण कार्ड, वीडियो, अतिथि सूची और शुभकामनाएँ।"],
  kids:["बच्चों के लिए","वर्णमाला, संख्या, खेल, वर्कशीट और सीखने के टूल।"],
  music:["संगीत","पियानो, गिटार, ताल, कॉर्ड और गाना बनाने के टूल।"],
  home:["घर और संपत्ति","ऋण, ज़मीन का माप, निर्माण लागत और कमरा योजना।"],
  automobile:["गाड़ी और वाहन","ईंधन, माइलेज, ऋण, टायर और यात्रा का खर्च।"],
  fashion:["फ़ैशन और सौंदर्य","पोशाक, मेकअप, हेयरस्टाइल और माप की गाइड।"],
  sports:["खेल","स्कोरबोर्ड, टूर्नामेंट, क्रिकेट-फ़ुटबॉल का हिसाब और अभ्यास।"],
  religion:["धर्म और ज्योतिष","नमाज़ का समय, पंचांग, राशिफल और त्योहार के कार्ड।"],
  agriculture:["कृषि","फ़सल, खाद, सिंचाई, ज़मीन का माप और खेत का हिसाब।"],
  career:["नौकरी और करियर","सीवी, आवेदन, वेतन, परीक्षा और साक्षात्कार की तैयारी।"],
  pets:["पालतू जानवर","कुत्ते-बिल्ली की उम्र, खाना, टीका और देखभाल का हिसाब।"],
  environment:["पर्यावरण और मौसम","मौसम, हवा की गुणवत्ता, कार्बन और ऊर्जा बचत।"],
  legal:["कानून और दस्तावेज़","अनुबंध, हलफ़नामा, आवेदन, PDF और प्रमाणपत्र गाइड।"],
  photography:["फ़ोटोग्राफ़ी","तस्वीर सजावट, फ़िल्टर, एक्सपोज़र और कैमरे का हिसाब।"],
  ecommerce:["ई-कॉमर्स और दुकान","उत्पाद की तस्वीर, दाम, बिल, स्टॉक और बिक्री का हिसाब।"],
  seo:["SEO और मार्केटिंग","कीवर्ड, मेटा टैग, लिंक और प्रचार का हिसाब।"],
  parenting:["शिशु और अभिभावक","शिशु का नाम, वृद्धि, टीका, रूटीन और सीखने के खेल।"],
  diy:["हस्तशिल्प और DIY","कागज़ का काम, सिलाई, डिज़ाइन और हाथ की बनी चीज़ें।"],
  productivity:["उत्पादकता","काम की सूची, टाइमर, नोट, चार्ट और योजना।"],
  entertainment:["मनोरंजन और मज़ा","मीम, स्टिकर, पहेली, खेल और मज़ेदार जनरेटर।"],
  language:["भाषा और अनुवाद","अनुवाद, शब्दकोश, कीबोर्ड, व्याकरण और लेखन टूल।"],
  math:["गणित और विज्ञान","समीकरण, ज्यामिति, भौतिकी, रसायन और इकाई बदलना।"],
  news:["समाचार और मीडिया","शीर्षक, न्यूज़ बैनर, स्क्रिप्ट और संपादन टूल।"],
  construction:["निर्माण","कंक्रीट, ईंट, सरिया, नक्शा और लागत का हिसाब।"],
  security:["सुरक्षा और गोपनीयता","पासवर्ड, हैश, एन्कोड, गोपनीयता और सुरक्षा जाँच।"],
  logistics:["परिवहन और आपूर्ति","रास्ता, किराया, कूरियर, माल-ढुलाई और डिलीवरी का हिसाब।"],
  government:["सरकारी सेवाएँ","आधार, पैन, प्रमाणपत्र, योजनाएँ और आवेदन गाइड।"],
  nonprofit:["दान और समाज सेवा","दान, ज़कात, राहत, स्वयंसेवक और NGO का काम।"],
  hospitality:["होटल और रेस्तराँ","मेनू, बिल, स्टॉक, कर्मचारी सूची और बिक्री का हिसाब।"],
  banking:["बैंकिंग और बीमा","ऋण, जमा, ब्याज, कर और बीमा का हिसाब।"]}}};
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
  templates:"film",design:"palette",image:"image",aitext:"text",utility:"calc",video:"video",social:"globe",education:"file",business:"card",health:"eye",developer:"code",finance:"calc",travel:"globe",food:"grid",gaming:"spark",wedding:"card",kids:"palette",music:"music",home:"grid",automobile:"ruler",fashion:"palette",sports:"spark",religion:"clock",agriculture:"globe",career:"card",pets:"eye",environment:"globe",legal:"file",photography:"image",ecommerce:"card",seo:"link",parenting:"palette",diy:"scissors",productivity:"clock",entertainment:"spark",language:"text",math:"calc",news:"film",construction:"ruler",security:"lock",logistics:"globe",government:"file",nonprofit:"card",hospitality:"grid",banking:"calc"};
/* [name, বাংলা, English, हिन्दी, live tool id | "ai"] -- no fifth item = coming soon */
var DIR_NICHES=[
{id:"converter",tools:[
["MP4 to MP3","ভিডিও থেকে শুধু গান বা শব্দ MP3 করে নিন।","Take just the music or sound out of a video as MP3.","वीडियो से सिर्फ़ गाना या आवाज़ MP3 में निकालें।","mp4mp3"],
["MOV to MP4","iPhone-এর MOV ভিডিও সব জায়গায় চলা MP4 করুন।","Turn an iPhone MOV into an MP4 that plays anywhere.","iPhone का MOV वीडियो हर जगह चलने वाला MP4 बनाएँ।","movmp4"],
["WebM to MP4","WebM ভিডিও MP4 করে ফোন আর এডিটরে চালান।","Convert WebM to MP4 for phones and editors.","WebM वीडियो को MP4 करके फ़ोन और एडिटर में चलाएँ।","webmmp4"],
["GIF to MP4","GIF অ্যানিমেশন ছোট MP4 ভিডিওতে বদলানো।","Turn a GIF animation into a small MP4 video.","GIF एनिमेशन को छोटे MP4 वीडियो में बदलना।","gifmp4"],
["Compress MP4","মান যতটা পারা যায় রেখে MP4 ফাইল ছোট করুন।","Shrink an MP4 while keeping as much quality as possible.","क्वालिटी जितनी हो सके रखकर MP4 फ़ाइल छोटी करें।","compressmp4"],
["Video Speed Changer","ভিডিও ধীর বা দ্রুত করা — 0.5x থেকে 4x পর্যন্ত।","Slow a video down or speed it up, 0.5x to 4x.","वीडियो धीमा या तेज़ करना — 0.5x से 4x तक।","speed"],
["Add Music to Video","ভিডিওতে নিজের গান বা ব্যাকগ্রাউন্ড মিউজিক বসান।","Put your own song or background music on a video.","वीडियो में अपना गाना या बैकग्राउंड म्यूज़िक लगाएँ।","addmusic"],
["Blur Face","ভিডিওতে মুখ চিনে নিজে থেকে ঝাপসা করে দেওয়া।","Find faces in a video and blur them automatically.","वीडियो में चेहरा पहचानकर अपने-आप धुंधला करना।","ai"],
["Add Subtitles","SRT ফাইল বা নিজের লেখা সাবটাইটেল ভিডিওতে বসানো।","Burn an SRT file or your own subtitles into a video.","SRT फ़ाइल या अपने लिखे सबटाइटल वीडियो में लगाना।","subtitles"],
["Image Compressor","ছবির ফাইল ছোট করা, দেখতে প্রায় একই রেখে।","Make image files smaller, looking much the same.","तस्वीर की फ़ाइल छोटी करना, दिखने में लगभग वैसी ही रखकर।","imgcompress"],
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
["Audio Equalizer","বেস, মিড আর ট্রেবল নিজের মতো সাজানো।","Shape the bass, mids and treble your own way.","बेस, मिड और ट्रेबल अपने हिसाब से सजाना।"],
["Audio Joiner", "কয়েকটা অডিও জুড়ে এক করা।", "Free online Audio Joiner — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Audio Joiner — जल्द आ रहा है।"],
["Audio Splitter", "অডিও অংশে অংশে ভাগ করা।", "Free online Audio Splitter — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Audio Splitter — जल्द आ रहा है।"],
["Silence Trimmer", "অডিওর নীরব অংশ ছাঁটা।", "Free online Silence Trimmer — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Silence Trimmer — जल्द आ रहा है।"],
["Intro Trimmer", "শুরুর অংশ ছেঁটে ফেলা।", "Free online Intro Trimmer — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Intro Trimmer — जल्द आ रहा है।"],
["Outro Fader", "শেষে শব্দ ধীরে কমানো।", "Free online Outro Fader — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Outro Fader — जल्द आ रहा है।"],
["Loop Maker", "অডিও লুপ বানানো।", "Free online Loop Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Loop Maker — जल्द आ रहा है।"],
["Ringtone Cutter", "গান কেটে রিংটোন বানানো।", "Free online Ringtone Cutter — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Ringtone Cutter — जल्द आ रहा है।"],
["MP3 Converter", "অডিও MP3 ফরম্যাটে বদলানো।", "Free online MP3 Converter — coming soon on ClipForge.", "मुफ़्त ऑनलाइन MP3 Converter — जल्द आ रहा है।"],
["WAV Converter", "অডিও WAV ফরম্যাটে বদলানো।", "Free online WAV Converter — coming soon on ClipForge.", "मुफ़्त ऑनलाइन WAV Converter — जल्द आ रहा है।"],
["M4A Converter", "অডিও M4A ফরম্যাটে বদলানো।", "Free online M4A Converter — coming soon on ClipForge.", "मुफ़्त ऑनलाइन M4A Converter — जल्द आ रहा है।"],
["OGG Converter", "অডিও OGG ফরম্যাটে বদলানো।", "Free online OGG Converter — coming soon on ClipForge.", "मुफ़्त ऑनलाइन OGG Converter — जल्द आ रहा है।"],
["FLAC Converter", "অডিও FLAC ফরম্যাটে বদলানো।", "Free online FLAC Converter — coming soon on ClipForge.", "मुफ़्त ऑनलाइन FLAC Converter — जल्द आ रहा है।"],
["AAC Converter", "অডিও AAC ফরম্যাটে বদলানো।", "Free online AAC Converter — coming soon on ClipForge.", "मुफ़्त ऑनलाइन AAC Converter — जल्द आ रहा है।"],
["AMR Converter", "অডিও AMR ফরম্যাটে বদলানো।", "Free online AMR Converter — coming soon on ClipForge.", "मुफ़्त ऑनलाइन AMR Converter — जल्द आ रहा है।"],
["WMA Converter", "অডিও WMA ফরম্যাটে বদলানো।", "Free online WMA Converter — coming soon on ClipForge.", "मुफ़्त ऑनलाइन WMA Converter — जल्द आ रहा है।"],
["Treble Booster", "শব্দে ট্রেবল বাড়ানো।", "Free online Treble Booster — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Treble Booster — जल्द आ रहा है।"],
["Equalizer", "বেস-মিড-ট্রেবল সাজানো।", "Free online Equalizer — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Equalizer — जल्द आ रहा है।"],
["Reverb", "শব্দে রিভার্ব ইফেক্ট।", "Free online Reverb — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Reverb — जल्द आ रहा है।"],
["Echo", "শব্দে প্রতিধ্বনি ইফেক্ট।", "Free online Echo — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Echo — जल्द आ रहा है।"],
["Chorus", "শব্দে কোরাস ইফেক্ট।", "Free online Chorus — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Chorus — जल्द आ रहा है।"],
["Flanger", "শব্দে ফ্ল্যাঞ্জার ইফেক্ট।", "Free online Flanger — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Flanger — जल्द आ रहा है।"],
["Phaser", "শব্দে ফেজার ইফেক্ট।", "Free online Phaser — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Phaser — जल्द आ रहा है।"],
["Distortion", "শব্দে ডিস্টরশন ইফেক্ট।", "Free online Distortion — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Distortion — जल्द आ रहा है।"],
["Pitch Shifter", "গলার স্বর উঁচু-নিচু করা।", "Free online Pitch Shifter — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Pitch Shifter — जल्द आ रहा है।"],
["Tempo Changer", "গানের গতি বদলানো।", "Free online Tempo Changer — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Tempo Changer — जल्द आ रहा है।"],
["Voice Deepener", "গলা ভারী করা।", "Free online Voice Deepener — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Voice Deepener — जल्द आ रहा है।"],
["Chipmunk Voice", "চিকন মজার গলার স্বর।", "Free online Chipmunk Voice — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Chipmunk Voice — जल्द आ रहा है।"],
["Robot Voice", "রোবটের মতো গলার স্বর।", "Free online Robot Voice — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Robot Voice — जल्द आ रहा है।"],
["Telephone Effect", "ফোনের মতো শব্দের লুক।", "Free online Telephone Effect — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Telephone Effect — जल्द आ रहा है।"],
["Underwater Effect", "পানির নিচের মতো শব্দ।", "Free online Underwater Effect — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Underwater Effect — जल्द आ रहा है।"],
["8D Audio Maker", "চারপাশে ঘোরা 8D শব্দ।", "Free online 8D Audio Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन 8D Audio Maker — जल्द आ रहा है।"],
["Surround Maker", "সারাউন্ড শব্দ বানানো।", "Free online Surround Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Surround Maker — जल्द आ रहा है।"],
["Stereo Widener", "স্টেরিও শব্দ চওড়া করা।", "Free online Stereo Widener — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Stereo Widener — जल्द आ रहा है।"],
["Mono to Stereo", "মোনো শব্দ স্টেরিও করা।", "Free online Mono to Stereo — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Mono to Stereo — जल्द आ रहा है।"],
["Noise Remover", "রেকর্ডিংয়ের নয়েজ সরানো।", "Free online Noise Remover — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Noise Remover — जल्द आ रहा है।"],
["Hiss Remover", "রেকর্ডিংয়ের হিস্‌ শব্দ সরানো।", "Free online Hiss Remover — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Hiss Remover — जल्द आ रहा है।"],
["Hum Remover", "রেকর্ডিংয়ের গুঞ্জন সরানো।", "Free online Hum Remover — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Hum Remover — जल्द आ रहा है।"],
["Loudness Maximizer", "শব্দের জোর বাড়ানো।", "Free online Loudness Maximizer — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Loudness Maximizer — जल्द आ रहा है।"],
["Audio Compressor", "শব্দের ওঠানামা সমান করা।", "Free online Audio Compressor — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Audio Compressor — जल्द आ रहा है।"],
["De-esser", "গলার তীক্ষ্ণ 'স' শব্দ কমানো।", "Free online De-esser — coming soon on ClipForge.", "मुफ़्त ऑनलाइन De-esser — जल्द आ रहा है।"],
["Breath Remover", "রেকর্ডিং থেকে শ্বাসের শব্দ সরানো।", "Free online Breath Remover — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Breath Remover — जल्द आ रहा है।"],
["Click Remover", "রেকর্ডিংয়ের ক্লিক শব্দ সরানো।", "Free online Click Remover — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Click Remover — जल्द आ रहा है।"],
["Voice Recorder", "ব্রাউজারেই গলা রেকর্ড করা।", "Free online Voice Recorder — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Voice Recorder — जल्द आ रहा है।"],
["Online Mic Test", "মাইক্রোফোন ঠিক আছে কি না যাচাই।", "Free online Online Mic Test — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Online Mic Test — जल्द आ रहा है।"],
["Metronome", "তাল মাপার যন্ত্র।", "Free online Metronome — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Metronome — जल्द आ रहा है।"],
["Tuner", "বাদ্যযন্ত্র সুর করা।", "Free online Tuner — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Tuner — जल्द आ रहा है।"],
["Tone Generator", "নির্দিষ্ট স্বর বানানো।", "Free online Tone Generator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Tone Generator — जल्द आ रहा है।"],
["White Noise Generator", "সাদা শব্দ বানানো।", "Free online White Noise Generator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन White Noise Generator — जल्द आ रहा है।"],
["Rain Sound Generator", "বৃষ্টির শব্দ বানানো।", "Free online Rain Sound Generator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Rain Sound Generator — जल्द आ रहा है।"],
["Binaural Beats", "দুই কানে আলাদা তালের শব্দ।", "Free online Binaural Beats — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Binaural Beats — जल्द आ रहा है।"],
["Meditation Music Maker", "ধ্যানের সংগীত বানানো।", "Free online Meditation Music Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Meditation Music Maker — जल्द आ रहा है।"],
["Podcast Editor", "পডকাস্ট সম্পাদনা করা।", "Free online Podcast Editor — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Podcast Editor — जल्द आ रहा है।"],
["BPM Detector", "গানের তালের গতি ধরা।", "Free online BPM Detector — coming soon on ClipForge.", "मुफ़्त ऑनलाइन BPM Detector — जल्द आ रहा है।"],
["Key Detector", "গানের সুরের কী ধরা।", "Free online Key Detector — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Key Detector — जल्द आ रहा है।"],
["Waveform Viewer", "শব্দের তরঙ্গ দেখা।", "Free online Waveform Viewer — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Waveform Viewer — जल्द आ रहा है।"],
["Spectrum Analyzer", "শব্দের কম্পাঙ্ক বিশ্লেষণ।", "Free online Spectrum Analyzer — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Spectrum Analyzer — जल्द आ रहा है।"],
["Audio Metadata Editor", "অডিওর ভেতরের তথ্য বদলানো।", "Free online Audio Metadata Editor — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Audio Metadata Editor — जल्द आ रहा है।"],
["ID3 Tag Editor", "গানের নাম-শিল্পীর তথ্য বদলানো।", "Free online ID3 Tag Editor — coming soon on ClipForge.", "मुफ़्त ऑनलाइन ID3 Tag Editor — जल्द आ रहा है।"],
["Album Art Adder", "গানে অ্যালবামের ছবি বসানো।", "Free online Album Art Adder — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Album Art Adder — जल्द आ रहा है।"]]},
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
["Social Media Size Guide","সব প্ল্যাটফর্মের ছবি আর ভিডিওর মাপের তালিকা।","Picture and video sizes for every platform, in one list.","हर प्लेटफ़ॉर्म की तस्वीर और वीडियो के माप की सूची।"],
["Banner Maker", "ব্যানার বানানো।", "Free online Banner Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Banner Maker — जल्द आ रहा है।"],
["YouTube Thumbnail Maker", "থাম্বনেইল বানানো।", "Free online YouTube Thumbnail Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन YouTube Thumbnail Maker — जल्द आ रहा है।"],
["Instagram Post Maker", "ইনস্টা পোস্ট।", "Free online Instagram Post Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Instagram Post Maker — जल्द आ रहा है।"],
["Facebook Cover Maker", "ফেসবুক কভার।", "Free online Facebook Cover Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Facebook Cover Maker — जल्द आ रहा है।"],
["Invitation Maker", "দাওয়াত কার্ড।", "Free online Invitation Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Invitation Maker — जल्द आ रहा है।"],
["Wallpaper Maker", "ওয়ালপেপার।", "Free online Wallpaper Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Wallpaper Maker — जल्द आ रहा है।"],
["Calendar Maker", "ক্যালেন্ডার।", "Free online Calendar Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Calendar Maker — जल्द आ रहा है।"],
["Timetable Maker", "রুটিন বানানো।", "Free online Timetable Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Timetable Maker — जल्द आ रहा है।"]]},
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
["Password Generator","শক্তিশালী পাসওয়ার্ড, নিজের নিয়মে।","A strong password, by your own rules.","मज़बूत पासवर्ड, अपने नियमों से।"],
["Image Cropper", "ছবি কাটা।", "Free online Image Cropper — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Image Cropper — जल्द आ रहा है।"],
["Image Rotator", "ছবি ঘোরানো।", "Free online Image Rotator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Image Rotator — जल्द आ रहा है।"],
["Image Flipper", "ছবি উল্টানো।", "Free online Image Flipper — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Image Flipper — जल्द आ रहा है।"],
["Background Changer", "ব্যাকগ্রাউন্ড বদলানো।", "Free online Background Changer — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Background Changer — जल्द आ रहा है।", "ai"],
["Photo Enhancer", "ছবি পরিষ্কার করা।", "Free online Photo Enhancer — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Photo Enhancer — जल्द आ रहा है।", "ai"],
["Photo Restorer", "পুরনো ছবি ঠিক করা।", "Free online Photo Restorer — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Photo Restorer — जल्द आ रहा है।", "ai"],
["Blur Image", "ছবি ঝাপসা করা।", "Free online Blur Image — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Blur Image — जल्द आ रहा है।"],
["Pixelate Image", "পিক্সেল করা।", "Free online Pixelate Image — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Pixelate Image — जल्द आ रहा है।"],
["Watermark Adder", "জলছাপ বসানো।", "Free online Watermark Adder — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Watermark Adder — जल्द आ रहा है।"],
["Text on Image", "ছবিতে লেখা।", "Free online Text on Image — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Text on Image — जल्द आ रहा है।"],
["PNG to JPG", "ফরম্যাট বদল।", "Free online PNG to JPG — coming soon on ClipForge.", "मुफ़्त ऑनलाइन PNG to JPG — जल्द आ रहा है।"],
["JPG to PNG", "ফরম্যাট বদল।", "Free online JPG to PNG — coming soon on ClipForge.", "मुफ़्त ऑनलाइन JPG to PNG — जल्द आ रहा है।"],
["WebP Converter", "WebP বদল।", "Free online WebP Converter — coming soon on ClipForge.", "मुफ़्त ऑनलाइन WebP Converter — जल्द आ रहा है।"],
["SVG Converter", "SVG বদল।", "Free online SVG Converter — coming soon on ClipForge.", "मुफ़्त ऑनलाइन SVG Converter — जल्द आ रहा है।"],
["Image to Base64", "কোডে বদল।", "Free online Image to Base64 — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Image to Base64 — जल्द आ रहा है।"],
["Base64 to Image", "কোড থেকে ছবি।", "Free online Base64 to Image — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Base64 to Image — जल्द आ रहा है।"],
["Palette Generator", "রঙের সেট।", "Free online Palette Generator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Palette Generator — जल्द आ रहा है।"],
["Gradient Generator", "ঢালু রঙ।", "Free online Gradient Generator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Gradient Generator — जल्द आ रहा है।"],
["Image Metadata Viewer", "ছবির তথ্য।", "Free online Image Metadata Viewer — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Image Metadata Viewer — जल्द आ रहा है।"],
["EXIF Remover", "গোপন তথ্য মোছা।", "Free online EXIF Remover — coming soon on ClipForge.", "मुफ़्त ऑनलाइन EXIF Remover — जल्द आ रहा है।"],
["Face Blur", "মুখ ঝাপসা।", "Free online Face Blur — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Face Blur — जल्द आ रहा है।"],
["Object Remover", "জিনিস সরানো।", "Free online Object Remover — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Object Remover — जल्द आ रहा है।", "ai"],
["Image Collage Maker", "কোলাজ বানানো।", "Free online Image Collage Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Image Collage Maker — जल्द आ रहा है।"],
["Photo Frame Maker", "ফ্রেম বানানো।", "Free online Photo Frame Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Photo Frame Maker — जल्द आ रहा है।"],
["Polaroid Maker", "পোলারয়েড স্টাইল।", "Free online Polaroid Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Polaroid Maker — जल्द आ रहा है।"],
["Meme Generator", "মিম বানানো।", "Free online Meme Generator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Meme Generator — जल्द आ रहा है।"],
["Sticker Maker", "স্টিকার বানানো।", "Free online Sticker Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Sticker Maker — जल्द आ रहा है।"],
["Emoji Maker", "ইমোজি বানানো।", "Free online Emoji Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Emoji Maker — जल्द आ रहा है।"],
["Avatar Maker", "অ্যাভাটার বানানো।", "Free online Avatar Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Avatar Maker — जल्द आ रहा है।"]]},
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
["Essay Generator","বিষয় ধরে রচনার খসড়া তৈরি।","A draft essay from a topic.","विषय से निबंध का मसौदा तैयार।","ai"],
["Script Writer", "স্ক্রিপ্ট লেখা।", "Free online Script Writer — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Script Writer — जल्द आ रहा है।"],
["Story Generator", "গল্প বানানো।", "Free online Story Generator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Story Generator — जल्द आ रहा है।"],
["Poem Generator", "কবিতা বানানো।", "Free online Poem Generator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Poem Generator — जल्द आ रहा है।"],
["Quote Generator", "উক্তি বানানো।", "Free online Quote Generator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Quote Generator — जल्द आ रहा है।"],
["Name Generator", "নাম বানানো।", "Free online Name Generator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Name Generator — जल्द आ रहा है।"],
["Summarizer", "সারাংশ বানানো।", "Free online Summarizer — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Summarizer — जल्द आ रहा है।", "ai"]]},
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
["Animated Text Maker","নড়াচড়া করা লেখার ছোট ক্লিপ।","A short clip of text in motion.","हिलते-डुलते लेख की छोटी क्लिप।"],
["IP Address Finder", "IP ঠিকানা।", "Free online IP Address Finder — coming soon on ClipForge.", "मुफ़्त ऑनलाइन IP Address Finder — जल्द आ रहा है।"],
["Speed Test", "ইন্টারনেট গতি।", "Free online Speed Test — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Speed Test — जल्द आ रहा है।"],
["Stopwatch", "স্টপওয়াচ।", "Free online Stopwatch — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Stopwatch — जल्द आ रहा है।"],
["Timer", "টাইমার।", "Free online Timer — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Timer — जल्द आ रहा है।"],
["Random Number Generator", "এলোমেলো সংখ্যা।", "Free online Random Number Generator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Random Number Generator — जल्द आ रहा है।"],
["Coin Flipper", "টস করা।", "Free online Coin Flipper — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Coin Flipper — जल्द आ रहा है।"],
["Dice Roller", "ছক্কা ফেলা।", "Free online Dice Roller — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Dice Roller — जल्द आ रहा है।"],
["Wheel Spinner", "ভাগ্য চাকা।", "Free online Wheel Spinner — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Wheel Spinner — जल्द आ रहा है।"],
["Zip Maker", "জিপ বানানো।", "Free online Zip Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Zip Maker — जल्द आ रहा है।"],
["Zip Extractor", "জিপ খোলা।", "Free online Zip Extractor — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Zip Extractor — जल्द आ रहा है।"]]},
{id:"video",tools:[
["Video Cutter", "ভিডিওর দরকারি অংশ কেটে নেওয়া।", "Free online Video Cutter — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Video Cutter — जल्द आ रहा है।"],
["Video Joiner", "কয়েকটা ভিডিও পরপর জুড়ে এক করা।", "Free online Video Joiner — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Video Joiner — जल्द आ रहा है।"],
["Scene Splitter", "দৃশ্য ধরে ধরে ভিডিও ভাগ করা।", "Free online Scene Splitter — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Scene Splitter — जल्द आ रहा है।"],
["Silence Remover", "ভিডিওর নীরব অংশ বাদ দেওয়া।", "Free online Silence Remover — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Silence Remover — जल्द आ रहा है।"],
["Auto Trim", "ভিডিওর শুরু-শেষ নিজে থেকে ছাঁটা।", "Free online Auto Trim — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Auto Trim — जल्द आ रहा है।"],
["Chapter Splitter", "অধ্যায় ধরে ভিডিও ভাগ করা।", "Free online Chapter Splitter — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Chapter Splitter — जल्द आ रहा है।"],
["Clip Extractor", "লম্বা ভিডিও থেকে ক্লিপ বের করা।", "Free online Clip Extractor — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Clip Extractor — जल्द आ रहा है।"],
["Highlight Maker", "সেরা মুহূর্তের হাইলাইট ভিডিও।", "Free online Highlight Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Highlight Maker — जल्द आ रहा है।"],
["Trailer Maker", "ভিডিওর ছোট ট্রেলার বানানো।", "Free online Trailer Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Trailer Maker — जल्द आ रहा है।"],
["Teaser Maker", "আকর্ষণীয় ছোট টিজার বানানো।", "Free online Teaser Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Teaser Maker — जल्द आ रहा है।"],
["Video Resizer", "ভিডিওর মাপ বদলানো।", "Free online Video Resizer — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Video Resizer — जल्द आ रहा है।"],
["Aspect Ratio Changer", "ভিডিওর অনুপাত বদলানো।", "Free online Aspect Ratio Changer — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Aspect Ratio Changer — जल्द आ रहा है।"],
["Vertical Video Maker", "খাড়া 9:16 ভিডিও বানানো।", "Free online Vertical Video Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Vertical Video Maker — जल्द आ रहा है।"],
["Square Video Maker", "বর্গাকার 1:1 ভিডিও বানানো।", "Free online Square Video Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Square Video Maker — जल्द आ रहा है।"],
["Full Screen Converter", "ভিডিও পুরো পর্দায় মানানো।", "Free online Full Screen Converter — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Full Screen Converter — जल्द आ रहा है।"],
["Letterbox Remover", "ওপরে-নিচের কালো বার সরানো।", "Free online Letterbox Remover — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Letterbox Remover — जल्द आ रहा है।"],
["Black Bar Remover", "ভিডিওর কালো বার সরানো।", "Free online Black Bar Remover — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Black Bar Remover — जल्द आ रहा है।"],
["Safe Area Checker", "লেখা নিরাপদ জায়গায় আছে কি না যাচাই।", "Free online Safe Area Checker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Safe Area Checker — जल्द आ रहा है।"],
["Audio Extractor", "ভিডিও থেকে শব্দ বের করা।", "Free online Audio Extractor — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Audio Extractor — जल्द आ रहा है।"],
["Audio Replacer", "ভিডিওর শব্দ বদলে দেওয়া।", "Free online Audio Replacer — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Audio Replacer — जल्द आ रहा है।"],
["Background Music Adder", "ভিডিওতে পেছনের গান বসানো।", "Free online Background Music Adder — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Background Music Adder — जल्द आ रहा है।"],
["Volume Normalizer", "শব্দের মাত্রা সমান করা।", "Free online Volume Normalizer — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Volume Normalizer — जल्द आ रहा है।"],
["Audio Fader", "শব্দ ধীরে বাড়ানো-কমানো।", "Free online Audio Fader — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Audio Fader — जल्द आ रहा है।"],
["Echo Adder", "শব্দে প্রতিধ্বনি যোগ করা।", "Free online Echo Adder — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Echo Adder — जल्द आ रहा है।"],
["Reverb Adder", "শব্দে রিভার্ব যোগ করা।", "Free online Reverb Adder — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Reverb Adder — जल्द आ रहा है।"],
["Noise Reducer", "শব্দের নয়েজ কমানো।", "Free online Noise Reducer — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Noise Reducer — जल्द आ रहा है।"],
["Voice Enhancer", "গলার স্বর পরিষ্কার করা।", "Free online Voice Enhancer — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Voice Enhancer — जल्द आ रहा है।"],
["Beat Detector", "গানের তাল ধরা।", "Free online Beat Detector — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Beat Detector — जल्द आ रहा है।"],
["Subtitle Adder", "ভিডিওতে সাবটাইটেল বসানো।", "Free online Subtitle Adder — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Subtitle Adder — जल्द आ रहा है।"],
["Subtitle Remover", "ভিডিওর সাবটাইটেল সরানো।", "Free online Subtitle Remover — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Subtitle Remover — जल्द आ रहा है।"],
["Caption Burner", "ক্যাপশন ভিডিওতে পুড়িয়ে বসানো।", "Free online Caption Burner — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Caption Burner — जल्द आ रहा है।"],
["Text Animator", "লেখায় নড়াচড়ার অ্যানিমেশন।", "Free online Text Animator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Text Animator — जल्द आ रहा है।"],
["Title Maker", "ভিডিওর শিরোনাম বানানো।", "Free online Title Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Title Maker — जल्द आ रहा है।"],
["Credits Maker", "শেষের কৃতজ্ঞতা তালিকা বানানো।", "Free online Credits Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Credits Maker — जल्द आ रहा है।"],
["Lyric Syncer", "গানের লেখা তালে মেলানো।", "Free online Lyric Syncer — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Lyric Syncer — जल्द आ रहा है।"],
["Karaoke Subtitle", "কারাওকে ধাঁচের সাবটাইটেল।", "Free online Karaoke Subtitle — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Karaoke Subtitle — जल्द आ रहा है।"],
["Font Styler", "লেখার ফন্ট সাজানো।", "Free online Font Styler — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Font Styler — जल्द आ रहा है।"],
["Color Grader", "ভিডিওর রঙ ঠিক করা।", "Free online Color Grader — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Color Grader — जल्द आ रहा है।"],
["LUT Applier", "তৈরি রঙের LUT বসানো।", "Free online LUT Applier — coming soon on ClipForge.", "मुफ़्त ऑनलाइन LUT Applier — जल्द आ रहा है।"],
["Brightness Adjuster", "ভিডিওর উজ্জ্বলতা বদলানো।", "Free online Brightness Adjuster — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Brightness Adjuster — जल्द आ रहा है।"],
["Contrast Adjuster", "ভিডিওর কনট্রাস্ট বদলানো।", "Free online Contrast Adjuster — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Contrast Adjuster — जल्द आ रहा है।"],
["Saturation Adjuster", "রঙের গাঢ়ত্ব বদলানো।", "Free online Saturation Adjuster — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Saturation Adjuster — जल्द आ रहा है।"],
["Hue Shifter", "রঙের ধরন ঘোরানো।", "Free online Hue Shifter — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Hue Shifter — जल्द आ रहा है।"],
["Temperature Adjuster", "রঙের তাপমাত্রা বদলানো।", "Free online Temperature Adjuster — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Temperature Adjuster — जल्द आ रहा है।"],
["Exposure Fixer", "আলোর এক্সপোজার ঠিক করা।", "Free online Exposure Fixer — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Exposure Fixer — जल्द आ रहा है।"],
["Gamma Corrector", "গামা ঠিক করে ছবি পরিষ্কার।", "Free online Gamma Corrector — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Gamma Corrector — जल्द आ रहा है।"],
["Sharpen", "ভিডিও ধারালো করা।", "Free online Sharpen — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Sharpen — जल्द आ रहा है।"],
["Denoise", "ভিডিওর দানা-নয়েজ কমানো।", "Free online Denoise — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Denoise — जल्द आ रहा है।"],
["Stabilizer", "কাঁপা ভিডিও স্থির করা।", "Free online Stabilizer — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Stabilizer — जल्द आ रहा है।"],
["Slow Motion", "ভিডিও ধীর গতিতে চালানো।", "Free online Slow Motion — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Slow Motion — जल्द आ रहा है।"],
["Fast Motion", "ভিডিও দ্রুত গতিতে চালানো।", "Free online Fast Motion — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Fast Motion — जल्द आ रहा है।"],
["Freeze Frame", "এক ফ্রেম থামিয়ে রাখা।", "Free online Freeze Frame — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Freeze Frame — जल्द आ रहा है।"],
["Reverse", "ভিডিও উল্টো দিকে চালানো।", "Free online Reverse — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Reverse — जल्द आ रहा है।"],
["Boomerang", "সামনে-পেছনে চলা লুপ ক্লিপ।", "Free online Boomerang — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Boomerang — जल्द आ रहा है।"],
["Loop", "ক্লিপ বারবার ঘুরিয়ে চালানো।", "Free online Loop — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Loop — जल्द आ रहा है।"],
["MP4 Converter", "ভিডিও MP4 ফরম্যাটে বদলানো।", "Free online MP4 Converter — coming soon on ClipForge.", "मुफ़्त ऑनलाइन MP4 Converter — जल्द आ रहा है।"],
["WebM Converter", "ভিডিও WebM ফরম্যাটে বদলানো।", "Free online WebM Converter — coming soon on ClipForge.", "मुफ़्त ऑनलाइन WebM Converter — जल्द आ रहा है।"],
["MOV Converter", "ভিডিও MOV ফরম্যাটে বদলানো।", "Free online MOV Converter — coming soon on ClipForge.", "मुफ़्त ऑनलाइन MOV Converter — जल्द आ रहा है।"],
["AVI Converter", "ভিডিও AVI ফরম্যাটে বদলানো।", "Free online AVI Converter — coming soon on ClipForge.", "मुफ़्त ऑनलाइन AVI Converter — जल्द आ रहा है।"],
["MKV Converter", "ভিডিও MKV ফরম্যাটে বদলানো।", "Free online MKV Converter — coming soon on ClipForge.", "मुफ़्त ऑनलाइन MKV Converter — जल्द आ रहा है।"],
["HEVC Converter", "ভিডিও HEVC ফরম্যাটে বদলানো।", "Free online HEVC Converter — coming soon on ClipForge.", "मुफ़्त ऑनलाइन HEVC Converter — जल्द आ रहा है।"],
["Bitrate Reducer", "বিটরেট কমিয়ে ফাইল ছোট করা।", "Free online Bitrate Reducer — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Bitrate Reducer — जल्द आ रहा है।"],
["Frame Rate Converter", "ফ্রেম রেট বদলানো।", "Free online Frame Rate Converter — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Frame Rate Converter — जल्द आ रहा है।"],
["Resolution Reducer", "রেজোলিউশন কমিয়ে ফাইল ছোট করা।", "Free online Resolution Reducer — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Resolution Reducer — जल्द आ रहा है।"],
["File Size Reducer", "ফাইলের মাপ ছোট করা।", "Free online File Size Reducer — coming soon on ClipForge.", "मुफ़्त ऑनलाइन File Size Reducer — जल्द आ रहा है।"]]},
{id:"social",tools:[
["YouTube Thumbnail Downloader", "থাম্বনেইল নামানো।", "Free online YouTube Thumbnail Downloader — coming soon on ClipForge.", "मुफ़्त ऑनलाइन YouTube Thumbnail Downloader — जल्द आ रहा है।"],
["YouTube Tag Generator", "ট্যাগ বানানো।", "Free online YouTube Tag Generator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन YouTube Tag Generator — जल्द आ रहा है।"],
["YouTube Description Generator", "বর্ণনা বানানো।", "Free online YouTube Description Generator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन YouTube Description Generator — जल्द आ रहा है।"],
["Username Generator", "ইউজারনেম।", "Free online Username Generator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Username Generator — जल्द आ रहा है।"],
["Profile Picture Maker", "প্রোফাইল ছবি।", "Free online Profile Picture Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Profile Picture Maker — जल्द आ रहा है।"],
["Shorts Maker", "শর্টস বানানো।", "Free online Shorts Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Shorts Maker — जल्द आ रहा है।"],
["Fancy Text Generator", "ফ্যান্সি লেখা।", "Free online Fancy Text Generator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Fancy Text Generator — जल्द आ रहा है।"],
["Fake Chat Maker", "চ্যাট স্ক্রিনশট বানানো।", "Free online Fake Chat Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Fake Chat Maker — जल्द आ रहा है।"],
["Tweet Generator", "টুইট বানানো।", "Free online Tweet Generator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Tweet Generator — जल्द आ रहा है।"],
["Post Scheduler", "পোস্টের সময় ঠিক করা।", "Free online Post Scheduler — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Post Scheduler — जल्द आ रहा है।"],
["Engagement Calculator", "এনগেজমেন্ট হিসাব।", "Free online Engagement Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Engagement Calculator — जल्द आ रहा है।"],
["Earnings Calculator", "আয়ের হিসাব।", "Free online Earnings Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Earnings Calculator — जल्द आ रहा है।"],
["Subscriber Counter", "সাবস্ক্রাইবার গোনা।", "Free online Subscriber Counter — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Subscriber Counter — जल्द आ रहा है।"],
["Best Time to Post", "পোস্টের সেরা সময়।", "Free online Best Time to Post — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Best Time to Post — जल्द आ रहा है।", "ai"],
["Content Idea Generator", "কনটেন্ট আইডিয়া।", "Free online Content Idea Generator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Content Idea Generator — जल्द आ रहा है।"],
["Hook Generator", "আকর্ষণীয় শুরু।", "Free online Hook Generator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Hook Generator — जल्द आ रहा है।"],
["Script Generator", "স্ক্রিপ্ট বানানো।", "Free online Script Generator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Script Generator — जल्द आ रहा है।"],
["Thumbnail Analyzer", "থাম্বনেইল যাচাই।", "Free online Thumbnail Analyzer — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Thumbnail Analyzer — जल्द आ रहा है।", "ai"]]},
{id:"education",tools:[
["MCQ Generator", "প্রশ্ন বানানো।", "Free online MCQ Generator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन MCQ Generator — जल्द आ रहा है।"],
["Quiz Maker", "কুইজ বানানো।", "Free online Quiz Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Quiz Maker — जल्द आ रहा है।"],
["Flashcard Maker", "ফ্ল্যাশকার্ড।", "Free online Flashcard Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Flashcard Maker — जल्द आ रहा है।"],
["Notes Maker", "নোট বানানো।", "Free online Notes Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Notes Maker — जल्द आ रहा है।"],
["Summary Maker", "সারাংশ।", "Free online Summary Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Summary Maker — जल्द आ रहा है।"],
["Essay Writer", "রচনা লেখা।", "Free online Essay Writer — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Essay Writer — जल्द आ रहा है।"],
["Paragraph Writer", "অনুচ্ছেদ লেখা।", "Free online Paragraph Writer — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Paragraph Writer — जल्द आ रहा है।"],
["Letter Writer", "চিঠি লেখা।", "Free online Letter Writer — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Letter Writer — जल्द आ रहा है।"],
["Application Writer", "দরখাস্ত লেখা।", "Free online Application Writer — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Application Writer — जल्द आ रहा है।"],
["Spelling Checker", "বানান যাচাই।", "Free online Spelling Checker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Spelling Checker — जल्द आ रहा है।"],
["Math Solver", "গণিত সমাধান।", "Free online Math Solver — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Math Solver — जल्द आ रहा है।"],
["Equation Solver", "সমীকরণ সমাধান।", "Free online Equation Solver — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Equation Solver — जल्द आ रहा है।"],
["Fraction Calculator", "ভগ্নাংশ হিসাব।", "Free online Fraction Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Fraction Calculator — जल्द आ रहा है।"],
["Geometry Calculator", "জ্যামিতি হিসাব।", "Free online Geometry Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Geometry Calculator — जल्द आ रहा है।"],
["Physics Calculator", "পদার্থবিজ্ঞান হিসাব।", "Free online Physics Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Physics Calculator — जल्द आ रहा है।"],
["Chemistry Calculator", "রসায়ন হিসাব।", "Free online Chemistry Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Chemistry Calculator — जल्द आ रहा है।"],
["Periodic Table", "পর্যায় সারণি।", "Free online Periodic Table — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Periodic Table — जल्द आ रहा है।"],
["Multiplication Table", "নামতা।", "Free online Multiplication Table — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Multiplication Table — जल्द आ रहा है।"],
["Times Table Generator", "নামতা বানানো।", "Free online Times Table Generator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Times Table Generator — जल्द आ रहा है।"],
["Handwriting Worksheet", "হাতের লেখা অনুশীলন।", "Free online Handwriting Worksheet — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Handwriting Worksheet — जल्द आ रहा है।"],
["Alphabet Chart", "বর্ণমালা চার্ট।", "Free online Alphabet Chart — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Alphabet Chart — जल्द आ रहा है।"],
["Number Chart", "সংখ্যা চার্ট।", "Free online Number Chart — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Number Chart — जल्द आ रहा है।"],
["Coloring Page Maker", "রঙ করার পেজ।", "Free online Coloring Page Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Coloring Page Maker — जल्द आ रहा है।"],
["Crossword Maker", "শব্দছক।", "Free online Crossword Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Crossword Maker — जल्द आ रहा है।"],
["Word Search Maker", "শব্দ খোঁজা।", "Free online Word Search Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Word Search Maker — जल्द आ रहा है।"],
["Sudoku Generator", "সুডোকু।", "Free online Sudoku Generator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Sudoku Generator — जल्द आ रहा है।"],
["Study Planner", "পড়ার পরিকল্পনা।", "Free online Study Planner — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Study Planner — जल्द आ रहा है।"],
["Pomodoro Timer", "পড়ার টাইমার।", "Free online Pomodoro Timer — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Pomodoro Timer — जल्द आ रहा है।"],
["GPA Calculator", "GPA হিসাব।", "Free online GPA Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन GPA Calculator — जल्द आ रहा है।"],
["Marks Percentage", "নম্বরের শতকরা।", "Free online Marks Percentage — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Marks Percentage — जल्द आ रहा है।"],
["Result Maker", "ফলাফল বানানো।", "Free online Result Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Result Maker — जल्द आ रहा है।"],
["Report Card Maker", "রিপোর্ট কার্ড।", "Free online Report Card Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Report Card Maker — जल्द आ रहा है।"],
["Question Paper Maker", "প্রশ্নপত্র বানানো।", "Free online Question Paper Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Question Paper Maker — जल्द आ रहा है।"],
["Answer Sheet Maker", "উত্তরপত্র।", "Free online Answer Sheet Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Answer Sheet Maker — जल्द आ रहा है।"],
["Attendance Sheet", "হাজিরা খাতা।", "Free online Attendance Sheet — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Attendance Sheet — जल्द आ रहा है।"],
["Lesson Plan Maker", "পাঠ পরিকল্পনা।", "Free online Lesson Plan Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Lesson Plan Maker — जल्द आ रहा है।"],
["Syllabus Tracker", "সিলেবাস হিসাব।", "Free online Syllabus Tracker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Syllabus Tracker — जल्द आ रहा है।"],
["Revision Planner", "রিভিশন পরিকল্পনা।", "Free online Revision Planner — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Revision Planner — जल्द आ रहा है।"],
["Vocabulary Builder", "শব্দভাণ্ডার।", "Free online Vocabulary Builder — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Vocabulary Builder — जल्द आ रहा है।"],
["Pronunciation Tool", "উচ্চারণ শেখা।", "Free online Pronunciation Tool — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Pronunciation Tool — जल्द आ रहा है।"],
["Typing Tutor", "টাইপিং শেখা।", "Free online Typing Tutor — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Typing Tutor — जल्द आ रहा है।"],
["Exam Countdown", "পরীক্ষার দিন গোনা।", "Free online Exam Countdown — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Exam Countdown — जल्द आ रहा है।"]]},
{id:"business",tools:[
["Quotation Maker", "দরপত্র বানানো।", "Free online Quotation Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Quotation Maker — जल्द आ रहा है।"],
["Purchase Order Maker", "অর্ডার ফর্ম।", "Free online Purchase Order Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Purchase Order Maker — जल्द आ रहा है।"],
["Letterhead Maker", "লেটারহেড।", "Free online Letterhead Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Letterhead Maker — जल्द आ रहा है।"],
["Brochure Maker", "ব্রোশিওর।", "Free online Brochure Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Brochure Maker — जल्द आ रहा है।"],
["Catalog Maker", "ক্যাটালগ।", "Free online Catalog Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Catalog Maker — जल्द आ रहा है।"],
["Product Photo Editor", "পণ্যের ছবি সাজানো।", "Free online Product Photo Editor — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Product Photo Editor — जल्द आ रहा है।"],
["Profit Calculator", "লাভের হিসাব।", "Free online Profit Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Profit Calculator — जल्द आ रहा है।"],
["Margin Calculator", "মার্জিন হিসাব।", "Free online Margin Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Margin Calculator — जल्द आ रहा है।"],
["VAT Calculator", "ভ্যাট হিসাব।", "Free online VAT Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन VAT Calculator — जल्द आ रहा है।"],
["Interest Calculator", "সুদের হিসাব।", "Free online Interest Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Interest Calculator — जल्द आ रहा है।"],
["Salary Calculator", "বেতনের হিসাব।", "Free online Salary Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Salary Calculator — जल्द आ रहा है।"],
["Pay Slip Maker", "বেতনের স্লিপ।", "Free online Pay Slip Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Pay Slip Maker — जल्द आ रहा है।"],
["Attendance Tracker", "হাজিরা হিসাব।", "Free online Attendance Tracker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Attendance Tracker — जल्द आ रहा है।"],
["Inventory Tracker", "মজুত হিসাব।", "Free online Inventory Tracker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Inventory Tracker — जल्द आ रहा है।"],
["Expense Tracker", "খরচের হিসাব।", "Free online Expense Tracker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Expense Tracker — जल्द आ रहा है।"],
["Budget Planner", "বাজেট পরিকল্পনা।", "Free online Budget Planner — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Budget Planner — जल्द आ रहा है।"],
["Break-even Calculator", "লাভ-ক্ষতির সীমা।", "Free online Break-even Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Break-even Calculator — जल्द आ रहा है।"],
["ROI Calculator", "বিনিয়োগের ফল।", "Free online ROI Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन ROI Calculator — जल्द आ रहा है।"],
["Business Name Generator", "ব্যবসার নাম।", "Free online Business Name Generator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Business Name Generator — जल्द आ रहा है।"],
["Slogan Generator", "স্লোগান বানানো।", "Free online Slogan Generator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Slogan Generator — जल्द आ रहा है।"],
["Email Signature Maker", "ইমেইল সই।", "Free online Email Signature Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Email Signature Maker — जल्द आ रहा है।"],
["Proposal Maker", "প্রস্তাব বানানো।", "Free online Proposal Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Proposal Maker — जल्द आ रहा है।"],
["Contract Maker", "চুক্তিপত্র।", "Free online Contract Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Contract Maker — जल्द आ रहा है।"],
["Agreement Maker", "সমঝোতা পত্র।", "Free online Agreement Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Agreement Maker — जल्द आ रहा है।"],
["NDA Generator", "গোপনীয়তা চুক্তি।", "Free online NDA Generator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन NDA Generator — जल्द आ रहा है।"],
["Meeting Minutes Maker", "সভার বিবরণী।", "Free online Meeting Minutes Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Meeting Minutes Maker — जल्द आ रहा है।"],
["To-do List Maker", "কাজের তালিকা।", "Free online To-do List Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन To-do List Maker — जल्द आ रहा है।"],
["Calendar Planner", "ক্যালেন্ডার পরিকল্পনা।", "Free online Calendar Planner — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Calendar Planner — जल्द आ रहा है।"],
["Appointment Booker", "সাক্ষাতের সময়।", "Free online Appointment Booker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Appointment Booker — जल्द आ रहा है।"],
["Customer Feedback Form", "মতামত ফর্ম।", "Free online Customer Feedback Form — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Customer Feedback Form — जल्द आ रहा है।"]]},
{id:"health",tools:[
["BMR Calculator", "ক্যালোরি খরচ।", "Free online BMR Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन BMR Calculator — जल्द आ रहा है।"],
["Calorie Calculator", "ক্যালোরির হিসাব।", "Free online Calorie Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Calorie Calculator — जल्द आ रहा है।"],
["Water Intake Calculator", "পানির পরিমাণ।", "Free online Water Intake Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Water Intake Calculator — जल्द आ रहा है।"],
["Ideal Weight Calculator", "আদর্শ ওজন।", "Free online Ideal Weight Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Ideal Weight Calculator — जल्द आ रहा है।"],
["Body Fat Calculator", "চর্বির পরিমাণ।", "Free online Body Fat Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Body Fat Calculator — जल्द आ रहा है।"],
["Protein Calculator", "প্রোটিনের হিসাব।", "Free online Protein Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Protein Calculator — जल्द आ रहा है।"],
["Macro Calculator", "খাবারের ভাগ।", "Free online Macro Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Macro Calculator — जल्द आ रहा है।"],
["TDEE Calculator", "দৈনিক শক্তি খরচ।", "Free online TDEE Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन TDEE Calculator — जल्द आ रहा है।"],
["Heart Rate Calculator", "হৃদস্পন্দন।", "Free online Heart Rate Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Heart Rate Calculator — जल्द आ रहा है।"],
["Target Heart Rate", "লক্ষ্য স্পন্দন।", "Free online Target Heart Rate — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Target Heart Rate — जल्द आ रहा है।"],
["Running Pace Calculator", "দৌড়ের গতি।", "Free online Running Pace Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Running Pace Calculator — जल्द आ रहा है।"],
["Step Counter", "পদক্ষেপ গোনা।", "Free online Step Counter — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Step Counter — जल्द आ रहा है।"],
["Workout Planner", "ব্যায়ামের পরিকল্পনা।", "Free online Workout Planner — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Workout Planner — जल्द आ रहा है।"],
["Exercise Timer", "ব্যায়ামের টাইমার।", "Free online Exercise Timer — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Exercise Timer — जल्द आ रहा है।"],
["Yoga Timer", "যোগব্যায়াম টাইমার।", "Free online Yoga Timer — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Yoga Timer — जल्द आ रहा है।"],
["Meditation Timer", "ধ্যানের টাইমার।", "Free online Meditation Timer — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Meditation Timer — जल्द आ रहा है।"],
["Breathing Exercise", "শ্বাসের ব্যায়াম।", "Free online Breathing Exercise — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Breathing Exercise — जल्द आ रहा है।"],
["Sleep Calculator", "ঘুমের হিসাব।", "Free online Sleep Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Sleep Calculator — जल्द आ रहा है।"],
["Pregnancy Calculator", "গর্ভাবস্থার হিসাব।", "Free online Pregnancy Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Pregnancy Calculator — जल्द आ रहा है।"],
["Due Date Calculator", "প্রসবের তারিখ।", "Free online Due Date Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Due Date Calculator — जल्द आ रहा है।"],
["Ovulation Calculator", "ডিম্বস্ফোটন হিসাব।", "Free online Ovulation Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Ovulation Calculator — जल्द आ रहा है।"],
["Period Tracker", "মাসিক হিসাব।", "Free online Period Tracker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Period Tracker — जल्द आ रहा है।"],
["Blood Pressure Tracker", "রক্তচাপ হিসাব।", "Free online Blood Pressure Tracker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Blood Pressure Tracker — जल्द आ रहा है।"],
["Blood Sugar Tracker", "সুগার হিসাব।", "Free online Blood Sugar Tracker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Blood Sugar Tracker — जल्द आ रहा है।"],
["Weight Tracker", "ওজন হিসাব।", "Free online Weight Tracker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Weight Tracker — जल्द आ रहा है।"],
["Diet Planner", "খাদ্য পরিকল্পনা।", "Free online Diet Planner — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Diet Planner — जल्द आ रहा है।"],
["Meal Planner", "খাবারের তালিকা।", "Free online Meal Planner — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Meal Planner — जल्द आ रहा है।"],
["Recipe Calorie Counter", "রান্নার ক্যালোরি।", "Free online Recipe Calorie Counter — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Recipe Calorie Counter — जल्द आ रहा है।"],
["Fasting Timer", "উপবাসের টাইমার।", "Free online Fasting Timer — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Fasting Timer — जल्द आ रहा है।"],
["Hydration Reminder", "পানি পানের মনে করানো।", "Free online Hydration Reminder — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Hydration Reminder — जल्द आ रहा है।"],
["Posture Checker", "ভঙ্গি যাচাই।", "Free online Posture Checker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Posture Checker — जल्द आ रहा है।", "ai"],
["Eye Exercise", "চোখের ব্যায়াম।", "Free online Eye Exercise — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Eye Exercise — जल्द आ रहा है।"],
["Stress Test", "মানসিক চাপ যাচাই।", "Free online Stress Test — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Stress Test — जल्द आ रहा है।", "ai"],
["Mood Tracker", "মেজাজ হিসাব।", "Free online Mood Tracker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Mood Tracker — जल्द आ रहा है।"],
["Habit Tracker", "অভ্যাস হিসাব।", "Free online Habit Tracker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Habit Tracker — जल्द आ रहा है।"],
["Goal Tracker", "লক্ষ্য হিসাব।", "Free online Goal Tracker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Goal Tracker — जल्द आ रहा है।"],
["Medicine Reminder", "ওষুধের মনে করানো।", "Free online Medicine Reminder — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Medicine Reminder — जल्द आ रहा है।"],
["Vaccination Tracker", "টিকার হিসাব।", "Free online Vaccination Tracker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Vaccination Tracker — जल्द आ रहा है।"],
["Height Converter", "উচ্চতা বদল।", "Free online Height Converter — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Height Converter — जल्द आ रहा है।"],
["Weight Converter", "ওজন বদল।", "Free online Weight Converter — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Weight Converter — जल्द आ रहा है।"],
["Temperature Converter", "তাপমাত্রা বদল।", "Free online Temperature Converter — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Temperature Converter — जल्द आ रहा है।"],
["First Aid Guide", "প্রাথমিক চিকিৎসা।", "Free online First Aid Guide — coming soon on ClipForge.", "मुफ़्त ऑनलाइन First Aid Guide — जल्द आ रहा है।"],
["Symptom Checker", "উপসর্গ যাচাই।", "Free online Symptom Checker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Symptom Checker — जल्द आ रहा है।", "ai"],
["Vitamin Guide", "ভিটামিন নির্দেশিকা।", "Free online Vitamin Guide — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Vitamin Guide — जल्द आ रहा है।"],
["Calorie Burn Calculator", "ক্যালোরি পোড়ানো।", "Free online Calorie Burn Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Calorie Burn Calculator — जल्द आ रहा है।"],
["Walking Calorie", "হাঁটার ক্যালোরি।", "Free online Walking Calorie — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Walking Calorie — जल्द आ रहा है।"],
["Cycling Calorie", "সাইকেলের ক্যালোরি।", "Free online Cycling Calorie — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Cycling Calorie — जल्द आ रहा है।"],
["Swimming Calorie", "সাঁতারের ক্যালোরি।", "Free online Swimming Calorie — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Swimming Calorie — जल्द आ रहा है।"]]},
{id:"developer",tools:[
["JSON Validator", "JSON যাচাই।", "Free online JSON Validator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन JSON Validator — जल्द आ रहा है।"],
["XML Formatter", "XML সাজানো।", "Free online XML Formatter — coming soon on ClipForge.", "मुफ़्त ऑनलाइन XML Formatter — जल्द आ रहा है।"],
["HTML Formatter", "HTML সাজানো।", "Free online HTML Formatter — coming soon on ClipForge.", "मुफ़्त ऑनलाइन HTML Formatter — जल्द आ रहा है।"],
["CSS Formatter", "CSS সাজানো।", "Free online CSS Formatter — coming soon on ClipForge.", "मुफ़्त ऑनलाइन CSS Formatter — जल्द आ रहा है।"],
["JavaScript Formatter", "JS সাজানো।", "Free online JavaScript Formatter — coming soon on ClipForge.", "मुफ़्त ऑनलाइन JavaScript Formatter — जल्द आ रहा है।"],
["SQL Formatter", "SQL সাজানো।", "Free online SQL Formatter — coming soon on ClipForge.", "मुफ़्त ऑनलाइन SQL Formatter — जल्द आ रहा है।"],
["Base64 Encoder", "Base64 বানানো।", "Free online Base64 Encoder — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Base64 Encoder — जल्द आ रहा है।"],
["Base64 Decoder", "Base64 খোলা।", "Free online Base64 Decoder — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Base64 Decoder — जल्द आ रहा है।"],
["URL Encoder", "URL কোড করা।", "Free online URL Encoder — coming soon on ClipForge.", "मुफ़्त ऑनलाइन URL Encoder — जल्द आ रहा है।"],
["URL Decoder", "URL খোলা।", "Free online URL Decoder — coming soon on ClipForge.", "मुफ़्त ऑनलाइन URL Decoder — जल्द आ रहा है।"],
["MD5 Generator", "MD5 হ্যাশ।", "Free online MD5 Generator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन MD5 Generator — जल्द आ रहा है।"],
["SHA256 Generator", "SHA হ্যাশ।", "Free online SHA256 Generator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन SHA256 Generator — जल्द आ रहा है।"],
["UUID Generator", "অনন্য আইডি।", "Free online UUID Generator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन UUID Generator — जल्द आ रहा है।"],
["Box Shadow Generator", "ছায়া বানানো।", "Free online Box Shadow Generator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Box Shadow Generator — जल्द आ रहा है।"],
["Border Radius Generator", "কোণ গোল।", "Free online Border Radius Generator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Border Radius Generator — जल्द आ रहा है।"],
["Flexbox Generator", "লেআউট বানানো।", "Free online Flexbox Generator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Flexbox Generator — जल्द आ रहा है।"],
["Grid Generator", "গ্রিড বানানো।", "Free online Grid Generator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Grid Generator — जल्द आ रहा है।"],
["Regex Tester", "প্যাটার্ন যাচাই।", "Free online Regex Tester — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Regex Tester — जल्द आ रहा है।"],
["Cron Generator", "সময়সূচি বানানো।", "Free online Cron Generator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Cron Generator — जल्द आ रहा है।"],
["Timestamp Converter", "সময় বদল।", "Free online Timestamp Converter — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Timestamp Converter — जल्द आ रहा है।"],
["Epoch Converter", "যুগ সময় বদল।", "Free online Epoch Converter — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Epoch Converter — जल्द आ रहा है।"],
["IP Lookup", "IP তথ্য।", "Free online IP Lookup — coming soon on ClipForge.", "मुफ़्त ऑनलाइन IP Lookup — जल्द आ रहा है।"],
["DNS Lookup", "ডোমেইন তথ্য।", "Free online DNS Lookup — coming soon on ClipForge.", "मुफ़्त ऑनलाइन DNS Lookup — जल्द आ रहा है।"],
["Whois Lookup", "ডোমেইন মালিক।", "Free online Whois Lookup — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Whois Lookup — जल्द आ रहा है।"],
["SSL Checker", "সার্টিফিকেট যাচাই।", "Free online SSL Checker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन SSL Checker — जल्द आ रहा है।"],
["Meta Tag Generator", "মেটা ট্যাগ।", "Free online Meta Tag Generator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Meta Tag Generator — जल्द आ रहा है।"],
["Robots.txt Generator", "robots ফাইল।", "Free online Robots.txt Generator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Robots.txt Generator — जल्द आ रहा है।"],
["Sitemap Generator", "সাইটম্যাপ।", "Free online Sitemap Generator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Sitemap Generator — जल्द आ रहा है।"],
["Markdown Editor", "মার্কডাউন লেখা।", "Free online Markdown Editor — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Markdown Editor — जल्द आ रहा है।"],
["Markdown to HTML", "বদলানো।", "Free online Markdown to HTML — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Markdown to HTML — जल्द आ रहा है।"],
["HTML to Markdown", "বদলানো।", "Free online HTML to Markdown — coming soon on ClipForge.", "मुफ़्त ऑनलाइन HTML to Markdown — जल्द आ रहा है।"],
["CSV to JSON", "বদলানো।", "Free online CSV to JSON — coming soon on ClipForge.", "मुफ़्त ऑनलाइन CSV to JSON — जल्द आ रहा है।"],
["JSON to CSV", "বদলানো।", "Free online JSON to CSV — coming soon on ClipForge.", "मुफ़्त ऑनलाइन JSON to CSV — जल्द आ रहा है।"],
["Excel to JSON", "বদলানো।", "Free online Excel to JSON — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Excel to JSON — जल्द आ रहा है।"],
["Text Diff Checker", "পার্থক্য দেখা।", "Free online Text Diff Checker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Text Diff Checker — जल्द आ रहा है।"],
["Character Counter", "অক্ষর গোনা।", "Free online Character Counter — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Character Counter — जल्द आ रहा है।"],
["Slug Generator", "লিংক নাম বানানো।", "Free online Slug Generator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Slug Generator — जल्द आ रहा है।"],
["JWT Decoder", "টোকেন খোলা।", "Free online JWT Decoder — coming soon on ClipForge.", "मुफ़्त ऑनलाइन JWT Decoder — जल्द आ रहा है।"],
["API Tester", "API যাচাই।", "Free online API Tester — coming soon on ClipForge.", "मुफ़्त ऑनलाइन API Tester — जल्द आ रहा है।"]]},
{id:"finance",tools:[
["Home Loan Calculator", "বাড়ির ঋণ।", "Free online Home Loan Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Home Loan Calculator — जल्द आ रहा है।"],
["Car Loan Calculator", "গাড়ির ঋণ।", "Free online Car Loan Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Car Loan Calculator — जल्द आ रहा है।"],
["Personal Loan Calculator", "ব্যক্তিগত ঋণ।", "Free online Personal Loan Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Personal Loan Calculator — जल्द आ रहा है।"],
["Mutual Fund Calculator", "মিউচুয়াল ফান্ড।", "Free online Mutual Fund Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Mutual Fund Calculator — जल्द आ रहा है।"],
["FD Calculator", "স্থায়ী আমানত।", "Free online FD Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन FD Calculator — जल्द आ रहा है।"],
["RD Calculator", "পুনরাবৃত্ত আমানত।", "Free online RD Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन RD Calculator — जल्द आ रहा है।"],
["PPF Calculator", "পিপিএফ হিসাব।", "Free online PPF Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन PPF Calculator — जल्द आ रहा है।"],
["NPS Calculator", "পেনশন হিসাব।", "Free online NPS Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन NPS Calculator — जल्द आ रहा है।"],
["Retirement Calculator", "অবসরের হিসাব।", "Free online Retirement Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Retirement Calculator — जल्द आ रहा है।"],
["Compound Interest", "চক্রবৃদ্ধি সুদ।", "Free online Compound Interest — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Compound Interest — जल्द आ रहा है।"],
["Simple Interest", "সরল সুদ।", "Free online Simple Interest — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Simple Interest — जल्द आ रहा है।"],
["Income Tax Calculator", "আয়কর হিসাব।", "Free online Income Tax Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Income Tax Calculator — जल्द आ रहा है।"],
["TDS Calculator", "উৎসে কর।", "Free online TDS Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन TDS Calculator — जल्द आ रहा है।"],
["HRA Calculator", "বাড়ি ভাড়া ভাতা।", "Free online HRA Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन HRA Calculator — जल्द आ रहा है।"],
["Gratuity Calculator", "গ্র্যাচুইটি।", "Free online Gratuity Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Gratuity Calculator — जल्द आ रहा है।"],
["PF Calculator", "প্রভিডেন্ট ফান্ড।", "Free online PF Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन PF Calculator — जल्द आ रहा है।"],
["Inflation Calculator", "মুদ্রাস্ফীতি।", "Free online Inflation Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Inflation Calculator — जल्द आ रहा है।"],
["Gold Rate Calculator", "সোনার দাম।", "Free online Gold Rate Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Gold Rate Calculator — जल्द आ रहा है।"],
["Silver Rate Calculator", "রুপার দাম।", "Free online Silver Rate Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Silver Rate Calculator — जल्द आ रहा है।"],
["Stock Profit Calculator", "শেয়ার লাভ।", "Free online Stock Profit Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Stock Profit Calculator — जल्द आ रहा है।"],
["Crypto Profit Calculator", "ক্রিপ্টো লাভ।", "Free online Crypto Profit Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Crypto Profit Calculator — जल्द आ रहा है।"],
["CAGR Calculator", "বার্ষিক বৃদ্ধি।", "Free online CAGR Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन CAGR Calculator — जल्द आ रहा है।"],
["Profit Margin Calculator", "লাভের হার।", "Free online Profit Margin Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Profit Margin Calculator — जल्द आ रहा है।"],
["Savings Calculator", "সঞ্চয়ের হিসাব।", "Free online Savings Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Savings Calculator — जल्द आ रहा है।"],
["Goal Calculator", "লক্ষ্যের হিসাব।", "Free online Goal Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Goal Calculator — जल्द आ रहा है।"],
["Child Education Calculator", "সন্তানের পড়া।", "Free online Child Education Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Child Education Calculator — जल्द आ रहा है।"],
["Wedding Budget Calculator", "বিয়ের বাজেট।", "Free online Wedding Budget Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Wedding Budget Calculator — जल्द आ रहा है।"],
["Rent vs Buy Calculator", "ভাড়া বনাম কেনা।", "Free online Rent vs Buy Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Rent vs Buy Calculator — जल्द आ रहा है।"],
["Credit Card Calculator", "ক্রেডিট কার্ড।", "Free online Credit Card Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Credit Card Calculator — जल्द आ रहा है।"],
["Debt Payoff Calculator", "ঋণ শোধ।", "Free online Debt Payoff Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Debt Payoff Calculator — जल्द आ रहा है।"],
["Net Worth Calculator", "মোট সম্পদ।", "Free online Net Worth Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Net Worth Calculator — जल्द आ रहा है।"],
["Tip Calculator", "বকশিশ হিসাব।", "Free online Tip Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Tip Calculator — जल्द आ रहा है।"],
["Bill Splitter", "বিল ভাগ করা।", "Free online Bill Splitter — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Bill Splitter — जल्द आ रहा है।"],
["Unit Price Calculator", "একক দাম।", "Free online Unit Price Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Unit Price Calculator — जल्द आ रहा है।"],
["Fuel Cost Calculator", "জ্বালানি খরচ।", "Free online Fuel Cost Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Fuel Cost Calculator — जल्द आ रहा है।"],
["Electricity Bill Calculator", "বিদ্যুৎ বিল।", "Free online Electricity Bill Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Electricity Bill Calculator — जल्द आ रहा है।"],
["Water Bill Calculator", "পানির বিল।", "Free online Water Bill Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Water Bill Calculator — जल्द आ रहा है।"],
["Exchange Rate Calculator", "বিনিময় হার।", "Free online Exchange Rate Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Exchange Rate Calculator — जल्द आ रहा है।"]]},
{id:"travel",tools:[
["Trip Planner", "ভ্রমণ পরিকল্পনা।", "Free online Trip Planner — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Trip Planner — जल्द आ रहा है।"],
["Itinerary Maker", "যাত্রাপথ বানানো।", "Free online Itinerary Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Itinerary Maker — जल्द आ रहा है।"],
["Budget Calculator", "বাজেট হিসাব।", "Free online Budget Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Budget Calculator — जल्द आ रहा है।"],
["Distance Calculator", "দূরত্ব হিসাব।", "Free online Distance Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Distance Calculator — जल्द आ रहा है।"],
["Mileage Calculator", "মাইলেজ হিসাব।", "Free online Mileage Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Mileage Calculator — जल्द आ रहा है।"],
["Speed Calculator", "গতি হিসাব।", "Free online Speed Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Speed Calculator — जल्द आ रहा है।"],
["World Clock", "বিশ্ব ঘড়ি।", "Free online World Clock — coming soon on ClipForge.", "मुफ़्त ऑनलाइन World Clock — जल्द आ रहा है।"],
["Packing List Maker", "গোছানোর তালিকা।", "Free online Packing List Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Packing List Maker — जल्द आ रहा है।"],
["Visa Checker", "ভিসা যাচাই।", "Free online Visa Checker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Visa Checker — जल्द आ रहा है।"],
["Passport Photo Maker", "পাসপোর্ট ছবি।", "Free online Passport Photo Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Passport Photo Maker — जल्द आ रहा है।"],
["Flight Time Calculator", "উড়ানের সময়।", "Free online Flight Time Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Flight Time Calculator — जल्द आ रहा है।"],
["Hotel Budget Calculator", "হোটেল বাজেট।", "Free online Hotel Budget Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Hotel Budget Calculator — जल्द आ रहा है।"],
["Language Translator", "ভাষা অনুবাদ।", "Free online Language Translator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Language Translator — जल्द आ रहा है।", "ai"],
["Phrasebook", "দরকারি বাক্য।", "Free online Phrasebook — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Phrasebook — जल्द आ रहा है।"],
["Weather Checker", "আবহাওয়া।", "Free online Weather Checker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Weather Checker — जल्द आ रहा है।"],
["Sunrise Calculator", "সূর্যোদয় হিসাব।", "Free online Sunrise Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Sunrise Calculator — जल्द आ रहा है।"],
["Sunset Calculator", "সূর্যাস্ত হিসাব।", "Free online Sunset Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Sunset Calculator — जल्द आ रहा है।"],
["Map Distance", "মানচিত্র দূরত্ব।", "Free online Map Distance — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Map Distance — जल्द आ रहा है।"],
["Route Planner", "পথ পরিকল্পনা।", "Free online Route Planner — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Route Planner — जल्द आ रहा है।"],
["Travel Checklist", "ভ্রমণ তালিকা।", "Free online Travel Checklist — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Travel Checklist — जल्द आ रहा है।"],
["Travel Journal", "ভ্রমণ ডায়েরি।", "Free online Travel Journal — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Travel Journal — जल्द आ रहा है।"],
["Photo Collage Maker", "ছবির কোলাজ।", "Free online Photo Collage Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Photo Collage Maker — जल्द आ रहा है।"],
["Travel Video Maker", "ভ্রমণ ভিডিও।", "Free online Travel Video Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Travel Video Maker — जल्द आ रहा है।"],
["Postcard Maker", "পোস্টকার্ড।", "Free online Postcard Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Postcard Maker — जल्द आ रहा है।"],
["Souvenir List", "উপহার তালিকা।", "Free online Souvenir List — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Souvenir List — जल्द आ रहा है।"],
["Emergency Contacts", "জরুরি নম্বর।", "Free online Emergency Contacts — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Emergency Contacts — जल्द आ रहा है।"],
["Shoe Size Converter", "জুতার মাপ।", "Free online Shoe Size Converter — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Shoe Size Converter — जल्द आ रहा है।"],
["Clothing Size Converter", "পোশাকের মাপ।", "Free online Clothing Size Converter — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Clothing Size Converter — जल्द आ रहा है।"],
["Driving Time Calculator", "গাড়ির সময়।", "Free online Driving Time Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Driving Time Calculator — जल्द आ रहा है।"],
["Toll Calculator", "টোল হিসাব।", "Free online Toll Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Toll Calculator — जल्द आ रहा है।"],
["Parking Cost Calculator", "পার্কিং খরচ।", "Free online Parking Cost Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Parking Cost Calculator — जल्द आ रहा है।"],
["Train Time Checker", "ট্রেনের সময়।", "Free online Train Time Checker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Train Time Checker — जल्द आ रहा है।"],
["Bus Schedule", "বাসের সময়।", "Free online Bus Schedule — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Bus Schedule — जल्द आ रहा है।"],
["Ferry Schedule", "ফেরির সময়।", "Free online Ferry Schedule — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Ferry Schedule — जल्द आ रहा है।"],
["Altitude Calculator", "উচ্চতা হিসাব।", "Free online Altitude Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Altitude Calculator — जल्द आ रहा है।"],
["Compass", "দিক নির্ণয়।", "Free online Compass — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Compass — जल्द आ रहा है।"],
["Coordinates Finder", "স্থানাঙ্ক খোঁজা।", "Free online Coordinates Finder — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Coordinates Finder — जल्द आ रहा है।"],
["Travel Insurance Calculator", "বীমা হিসাব।", "Free online Travel Insurance Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Travel Insurance Calculator — जल्द आ रहा है।"],
["Luggage Weight Checker", "মালের ওজন।", "Free online Luggage Weight Checker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Luggage Weight Checker — जल्द आ रहा है।"],
["Seat Map Viewer", "আসন মানচিত্র।", "Free online Seat Map Viewer — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Seat Map Viewer — जल्द आ रहा है।"],
["Holiday Calendar", "ছুটির ক্যালেন্ডার।", "Free online Holiday Calendar — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Holiday Calendar — जल्द आ रहा है।"]]},
{id:"food",tools:[
["Recipe Generator", "রেসিপি বানানো।", "Free online Recipe Generator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Recipe Generator — जल्द आ रहा है।", "ai"],
["Nutrition Calculator", "পুষ্টি হিসাব।", "Free online Nutrition Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Nutrition Calculator — जल्द आ रहा है।"],
["Ingredient Converter", "উপকরণ মাপ বদল।", "Free online Ingredient Converter — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Ingredient Converter — जल्द आ रहा है।"],
["Cup to Gram Converter", "কাপ থেকে গ্রাম।", "Free online Cup to Gram Converter — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Cup to Gram Converter — जल्द आ रहा है।"],
["Oven Temperature Converter", "ওভেন তাপমাত্রা।", "Free online Oven Temperature Converter — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Oven Temperature Converter — जल्द आ रहा है।"],
["Cooking Timer", "রান্নার টাইমার।", "Free online Cooking Timer — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Cooking Timer — जल्द आ रहा है।"],
["Grocery List Maker", "বাজারের তালিকা।", "Free online Grocery List Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Grocery List Maker — जल्द आ रहा है।"],
["Carb Counter", "শর্করা গোনা।", "Free online Carb Counter — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Carb Counter — जल्द आ रहा है।"],
["Sugar Calculator", "চিনির হিসাব।", "Free online Sugar Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Sugar Calculator — जल्द आ रहा है।"],
["Salt Calculator", "লবণের হিসাব।", "Free online Salt Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Salt Calculator — जल्द आ रहा है।"],
["Spice Level Checker", "ঝালের মাত্রা।", "Free online Spice Level Checker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Spice Level Checker — जल्द आ रहा है।"],
["Recipe Scaler", "পরিমাণ বাড়ানো-কমানো।", "Free online Recipe Scaler — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Recipe Scaler — जल्द आ रहा है।"],
["Serving Calculator", "পরিবেশন হিসাব।", "Free online Serving Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Serving Calculator — जल्द आ रहा है।"],
["Baking Calculator", "বেকিং হিসাব।", "Free online Baking Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Baking Calculator — जल्द आ रहा है।"],
["Yeast Calculator", "ইস্ট হিসাব।", "Free online Yeast Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Yeast Calculator — जल्द आ रहा है।"],
["Dough Calculator", "ময়দার হিসাব।", "Free online Dough Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Dough Calculator — जल्द आ रहा है।"],
["Rice Water Ratio", "চাল-পানির অনুপাত।", "Free online Rice Water Ratio — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Rice Water Ratio — जल्द आ रहा है।"],
["Tea Timer", "চায়ের টাইমার।", "Free online Tea Timer — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Tea Timer — जल्द आ रहा है।"],
["Coffee Ratio Calculator", "কফির অনুপাত।", "Free online Coffee Ratio Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Coffee Ratio Calculator — जल्द आ रहा है।"],
["Cocktail Recipe", "পানীয় রেসিপি।", "Free online Cocktail Recipe — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Cocktail Recipe — जल्द आ रहा है।"],
["Food Cost Calculator", "খাবারের খরচ।", "Free online Food Cost Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Food Cost Calculator — जल्द आ रहा है।"],
["Restaurant Bill Splitter", "বিল ভাগ।", "Free online Restaurant Bill Splitter — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Restaurant Bill Splitter — जल्द आ रहा है।"],
["Food Expiry Checker", "মেয়াদ যাচাই।", "Free online Food Expiry Checker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Food Expiry Checker — जल्द आ रहा है।"],
["Storage Guide", "সংরক্ষণ নির্দেশিকা।", "Free online Storage Guide — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Storage Guide — जल्द आ रहा है।"],
["Substitution Finder", "বিকল্প উপকরণ।", "Free online Substitution Finder — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Substitution Finder — जल्द आ रहा है।"],
["Allergy Checker", "অ্যালার্জি যাচাই।", "Free online Allergy Checker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Allergy Checker — जल्द आ रहा है।"],
["Vegetarian Recipe", "নিরামিষ রেসিপি।", "Free online Vegetarian Recipe — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Vegetarian Recipe — जल्द आ रहा है।"],
["Vegan Recipe", "ভেগান রেসিপি।", "Free online Vegan Recipe — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Vegan Recipe — जल्द आ रहा है।"],
["Keto Calculator", "কিটো হিসাব।", "Free online Keto Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Keto Calculator — जल्द आ रहा है।"],
["Weight Loss Planner", "ওজন কমানো।", "Free online Weight Loss Planner — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Weight Loss Planner — जल्द आ रहा है।"],
["Weight Gain Planner", "ওজন বাড়ানো।", "Free online Weight Gain Planner — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Weight Gain Planner — जल्द आ रहा है।"],
["Food Photo Editor", "খাবারের ছবি সাজানো।", "Free online Food Photo Editor — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Food Photo Editor — जल्द आ रहा है।"],
["Recipe Card Maker", "রেসিপি কার্ড।", "Free online Recipe Card Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Recipe Card Maker — जल्द आ रहा है।"],
["Cookbook Maker", "রান্নার বই।", "Free online Cookbook Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Cookbook Maker — जल्द आ रहा है।"],
["Shopping List", "কেনাকাটা তালিকা।", "Free online Shopping List — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Shopping List — जल्द आ रहा है।"],
["Pantry Tracker", "মজুত হিসাব।", "Free online Pantry Tracker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Pantry Tracker — जल्द आ रहा है।"],
["Leftover Recipe", "বেঁচে যাওয়া খাবার।", "Free online Leftover Recipe — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Leftover Recipe — जल्द आ रहा है।"],
["Random Recipe", "এলোমেলো রেসিপি।", "Free online Random Recipe — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Random Recipe — जल्द आ रहा है।"],
["Cuisine Explorer", "রান্নার ধরন।", "Free online Cuisine Explorer — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Cuisine Explorer — जल्द आ रहा है।"],
["Festival Recipe", "উৎসবের রান্না।", "Free online Festival Recipe — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Festival Recipe — जल्द आ रहा है।"],
["Kids Meal Planner", "বাচ্চাদের খাবার।", "Free online Kids Meal Planner — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Kids Meal Planner — जल्द आ रहा है।"]]},
{id:"gaming",tools:[
["Sensitivity Calculator", "সেনসিটিভিটি হিসাব।", "Free online Sensitivity Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Sensitivity Calculator — जल्द आ रहा है।"],
["DPI Calculator", "DPI হিসাব।", "Free online DPI Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन DPI Calculator — जल्द आ रहा है।"],
["FPS Counter", "ফ্রেম রেট গোনা।", "Free online FPS Counter — coming soon on ClipForge.", "मुफ़्त ऑनलाइन FPS Counter — जल्द आ रहा है।"],
["Ping Tester", "পিং যাচাই।", "Free online Ping Tester — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Ping Tester — जल्द आ रहा है।"],
["Clan Name Generator", "দলের নাম।", "Free online Clan Name Generator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Clan Name Generator — जल्द आ रहा है।"],
["Montage Maker", "মন্টাজ বানানো।", "Free online Montage Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Montage Maker — जल्द आ रहा है।"],
["Clip Trimmer", "ক্লিপ কাটা।", "Free online Clip Trimmer — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Clip Trimmer — जल्द आ रहा है।"],
["Slow Motion Maker", "স্লো মোশন।", "Free online Slow Motion Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Slow Motion Maker — जल्द आ रहा है।"],
["Outro Maker", "গেমিং আউট্রো।", "Free online Outro Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Outro Maker — जल्द आ रहा है।"],
["Overlay Maker", "স্ট্রিম ওভারলে।", "Free online Overlay Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Overlay Maker — जल्द आ रहा है।"],
["Webcam Frame Maker", "ক্যামেরা ফ্রেম।", "Free online Webcam Frame Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Webcam Frame Maker — जल्द आ रहा है।"],
["Alert Maker", "স্ট্রিম অ্যালার্ট।", "Free online Alert Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Alert Maker — जल्द आ रहा है।"],
["Emote Maker", "ইমোট বানানো।", "Free online Emote Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Emote Maker — जल्द आ रहा है।"],
["Badge Maker", "ব্যাজ বানানো।", "Free online Badge Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Badge Maker — जल्द आ रहा है।"],
["Rank Calculator", "র‍্যাংক হিসাব।", "Free online Rank Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Rank Calculator — जल्द आ रहा है।"],
["KD Calculator", "কিল-ডেথ হিসাব।", "Free online KD Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन KD Calculator — जल्द आ रहा है।"],
["Win Rate Calculator", "জয়ের হার।", "Free online Win Rate Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Win Rate Calculator — जल्द आ रहा है।"],
["XP Calculator", "অভিজ্ঞতা হিসাব।", "Free online XP Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन XP Calculator — जल्द आ रहा है।"],
["Level Calculator", "লেভেল হিসাব।", "Free online Level Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Level Calculator — जल्द आ रहा है।"],
["Damage Calculator", "ক্ষতির হিসাব।", "Free online Damage Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Damage Calculator — जल्द आ रहा है।"],
["Build Planner", "বিল্ড পরিকল্পনা।", "Free online Build Planner — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Build Planner — जल्द आ रहा है।"],
["Team Generator", "দল বানানো।", "Free online Team Generator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Team Generator — जल्द आ रहा है।"],
["Tournament Bracket", "টুর্নামেন্ট ছক।", "Free online Tournament Bracket — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Tournament Bracket — जल्द आ रहा है।"],
["Scoreboard Maker", "স্কোরবোর্ড।", "Free online Scoreboard Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Scoreboard Maker — जल्द आ रहा है।"],
["Leaderboard Maker", "লিডারবোর্ড।", "Free online Leaderboard Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Leaderboard Maker — जल्द आ रहा है।"],
["Random Character Picker", "চরিত্র বাছাই।", "Free online Random Character Picker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Random Character Picker — जल्द आ रहा है।"],
["Random Map Picker", "ম্যাপ বাছাই।", "Free online Random Map Picker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Random Map Picker — जल्द आ रहा है।"],
["Loot Generator", "লুট বানানো।", "Free online Loot Generator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Loot Generator — जल्द आ रहा है।"],
["Quest Generator", "মিশন বানানো।", "Free online Quest Generator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Quest Generator — जल्द आ रहा है।"],
["Name Tag Maker", "নামের ট্যাগ।", "Free online Name Tag Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Name Tag Maker — जल्द आ रहा है।"],
["Skin Preview", "স্কিন দেখা।", "Free online Skin Preview — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Skin Preview — जल्द आ रहा है।"],
["Crosshair Generator", "নিশানা বানানো।", "Free online Crosshair Generator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Crosshair Generator — जल्द आ रहा है।"],
["Mouse Test", "মাউস যাচাই।", "Free online Mouse Test — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Mouse Test — जल्द आ रहा है।"],
["Keyboard Test", "কিবোর্ড যাচাই।", "Free online Keyboard Test — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Keyboard Test — जल्द आ रहा है।"],
["Reaction Time Test", "প্রতিক্রিয়া যাচাই।", "Free online Reaction Time Test — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Reaction Time Test — जल्द आ रहा है।"],
["Aim Trainer", "নিশানা অনুশীলন।", "Free online Aim Trainer — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Aim Trainer — जल्द आ रहा है।"],
["Click Speed Test", "ক্লিক গতি।", "Free online Click Speed Test — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Click Speed Test — जल्द आ रहा है।"],
["Typing Speed Test", "টাইপিং গতি।", "Free online Typing Speed Test — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Typing Speed Test — जल्द आ रहा है।"],
["Memory Game", "স্মৃতির খেলা।", "Free online Memory Game — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Memory Game — जल्द आ रहा है।"],
["Puzzle Generator", "ধাঁধা বানানো।", "Free online Puzzle Generator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Puzzle Generator — जल्द आ रहा है।"]]},
{id:"wedding",tools:[
["Wedding Invitation Maker", "বিয়ের কার্ড।", "Free online Wedding Invitation Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Wedding Invitation Maker — जल्द आ रहा है।"],
["Birthday Invitation Maker", "জন্মদিনের কার্ড।", "Free online Birthday Invitation Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Birthday Invitation Maker — जल्द आ रहा है।"],
["Anniversary Video Maker", "বার্ষিকীর ভিডিও।", "Free online Anniversary Video Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Anniversary Video Maker — जल्द आ रहा है।"],
["Save the Date Maker", "তারিখ জানানো।", "Free online Save the Date Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Save the Date Maker — जल्द आ रहा है।"],
["RSVP Form Maker", "উপস্থিতি ফর্ম।", "Free online RSVP Form Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन RSVP Form Maker — जल्द आ रहा है।"],
["Guest List Maker", "অতিথি তালিকা।", "Free online Guest List Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Guest List Maker — जल्द आ रहा है।"],
["Seating Chart Maker", "আসন পরিকল্পনা।", "Free online Seating Chart Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Seating Chart Maker — जल्द आ रहा है।"],
["Wedding Planner", "বিয়ের পরিকল্পনা।", "Free online Wedding Planner — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Wedding Planner — जल्द आ रहा है।"],
["Countdown Timer", "দিন গোনা।", "Free online Countdown Timer — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Countdown Timer — जल्द आ रहा है।"],
["Place Card Maker", "নামের কার্ড।", "Free online Place Card Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Place Card Maker — जल्द आ रहा है।"],
["Thank You Card Maker", "ধন্যবাদ কার্ড।", "Free online Thank You Card Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Thank You Card Maker — जल्द आ रहा है।"],
["Photo Album Maker", "ছবির অ্যালবাম।", "Free online Photo Album Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Photo Album Maker — जल्द आ रहा है।"],
["Love Story Maker", "প্রেমের গল্প।", "Free online Love Story Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Love Story Maker — जल्द आ रहा है।"],
["Proposal Video Maker", "প্রস্তাব ভিডিও।", "Free online Proposal Video Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Proposal Video Maker — जल्द आ रहा है।"],
["Engagement Invitation", "বাগদান কার্ড।", "Free online Engagement Invitation — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Engagement Invitation — जल्द आ रहा है।"],
["Baby Shower Invitation", "শিশু অনুষ্ঠান কার্ড।", "Free online Baby Shower Invitation — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Baby Shower Invitation — जल्द आ रहा है।"],
["Graduation Invitation", "স্নাতক কার্ড।", "Free online Graduation Invitation — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Graduation Invitation — जल्द आ रहा है।"],
["Farewell Video Maker", "বিদায় ভিডিও।", "Free online Farewell Video Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Farewell Video Maker — जल्द आ रहा है।"],
["Welcome Banner Maker", "স্বাগত ব্যানার।", "Free online Welcome Banner Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Welcome Banner Maker — जल्द आ रहा है।"],
["Stage Backdrop Maker", "মঞ্চ সাজানো।", "Free online Stage Backdrop Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Stage Backdrop Maker — जल्द आ रहा है।"],
["Program Schedule Maker", "অনুষ্ঠানসূচি।", "Free online Program Schedule Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Program Schedule Maker — जल्द आ रहा है।"],
["Award Maker", "পুরস্কার বানানো।", "Free online Award Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Award Maker — जल्द आ रहा है।"],
["Trophy Design", "ট্রফি ডিজাইন।", "Free online Trophy Design — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Trophy Design — जल्द आ रहा है।"],
["Gift Tag Maker", "উপহার ট্যাগ।", "Free online Gift Tag Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Gift Tag Maker — जल्द आ रहा है।"],
["Gift List Maker", "উপহার তালিকা।", "Free online Gift List Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Gift List Maker — जल्द आ रहा है।"],
["Wish Generator", "শুভেচ্ছা বানানো।", "Free online Wish Generator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Wish Generator — जल्द आ रहा है।"],
["Birthday Wish Generator", "জন্মদিনের শুভেচ্ছা।", "Free online Birthday Wish Generator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Birthday Wish Generator — जल्द आ रहा है।"],
["Anniversary Wish", "বার্ষিকীর শুভেচ্ছা।", "Free online Anniversary Wish — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Anniversary Wish — जल्द आ रहा है।"],
["Eid Card Maker", "ঈদ কার্ড।", "Free online Eid Card Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Eid Card Maker — जल्द आ रहा है।"],
["Puja Card Maker", "পূজার কার্ড।", "Free online Puja Card Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Puja Card Maker — जल्द आ रहा है।"],
["Christmas Card Maker", "বড়দিনের কার্ড।", "Free online Christmas Card Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Christmas Card Maker — जल्द आ रहा है।"],
["New Year Card Maker", "নববর্ষের কার্ড।", "Free online New Year Card Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन New Year Card Maker — जल्द आ रहा है।"],
["Valentine Card Maker", "ভালোবাসার কার্ড।", "Free online Valentine Card Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Valentine Card Maker — जल्द आ रहा है।"],
["Mother's Day Card", "মা দিবসের কার্ড।", "Free online Mother's Day Card — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Mother's Day Card — जल्द आ रहा है।"],
["Father's Day Card", "বাবা দিবসের কার্ড।", "Free online Father's Day Card — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Father's Day Card — जल्द आ रहा है।"],
["Teacher's Day Card", "শিক্ষক দিবসের কার্ড।", "Free online Teacher's Day Card — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Teacher's Day Card — जल्द आ रहा है।"],
["Friendship Card Maker", "বন্ধুত্বের কার্ড।", "Free online Friendship Card Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Friendship Card Maker — जल्द आ रहा है।"],
["Get Well Card", "সুস্থতার কার্ড।", "Free online Get Well Card — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Get Well Card — जल्द आ रहा है।"],
["Sorry Card Maker", "ক্ষমার কার্ড।", "Free online Sorry Card Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Sorry Card Maker — जल्द आ रहा है।"],
["Congratulations Card", "অভিনন্দন কার্ড।", "Free online Congratulations Card — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Congratulations Card — जल्द आ रहा है।"],
["Good Luck Card", "শুভকামনা কার্ড।", "Free online Good Luck Card — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Good Luck Card — जल्द आ रहा है।"],
["Event Poster Maker", "অনুষ্ঠানের পোস্টার।", "Free online Event Poster Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Event Poster Maker — जल्द आ रहा है।"],
["Ticket Maker", "টিকিট বানানো।", "Free online Ticket Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Ticket Maker — जल्द आ रहा है।"]]},
{id:"kids",tools:[
["Drawing Pad", "আঁকার খাতা।", "Free online Drawing Pad — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Drawing Pad — जल्द आ रहा है।"],
["Handwriting Practice", "হাতের লেখা অনুশীলন।", "Free online Handwriting Practice — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Handwriting Practice — जल्द आ रहा है।"],
["Tracing Worksheet", "দাগ টানা অনুশীলন।", "Free online Tracing Worksheet — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Tracing Worksheet — जल्द आ रहा है।"],
["Dot to Dot Maker", "বিন্দু যোগ করা।", "Free online Dot to Dot Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Dot to Dot Maker — जल्द आ रहा है।"],
["Maze Generator", "গোলকধাঁধা।", "Free online Maze Generator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Maze Generator — जल्द आ रहा है।"],
["Puzzle Maker", "ধাঁধা বানানো।", "Free online Puzzle Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Puzzle Maker — जल्द आ रहा है।"],
["Sudoku for Kids", "বাচ্চাদের সুডোকু।", "Free online Sudoku for Kids — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Sudoku for Kids — जल्द आ रहा है।"],
["Math Worksheet", "গণিত অনুশীলন।", "Free online Math Worksheet — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Math Worksheet — जल्द आ रहा है।"],
["Addition Practice", "যোগ অনুশীলন।", "Free online Addition Practice — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Addition Practice — जल्द आ रहा है।"],
["Subtraction Practice", "বিয়োগ অনুশীলন।", "Free online Subtraction Practice — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Subtraction Practice — जल्द आ रहा है।"],
["Counting Game", "গোনার খেলা।", "Free online Counting Game — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Counting Game — जल्द आ रहा है।"],
["Shape Learner", "আকৃতি শেখা।", "Free online Shape Learner — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Shape Learner — जल्द आ रहा है।"],
["Color Learner", "রঙ শেখা।", "Free online Color Learner — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Color Learner — जल्द आ रहा है।"],
["Animal Sounds", "পশুর ডাক।", "Free online Animal Sounds — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Animal Sounds — जल्द आ रहा है।"],
["Bird Names", "পাখির নাম।", "Free online Bird Names — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Bird Names — जल्द आ रहा है।"],
["Fruit Names", "ফলের নাম।", "Free online Fruit Names — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Fruit Names — जल्द आ रहा है।"],
["Vegetable Names", "সবজির নাম।", "Free online Vegetable Names — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Vegetable Names — जल्द आ रहा है।"],
["Vehicle Names", "যানবাহনের নাম।", "Free online Vehicle Names — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Vehicle Names — जल्द आ रहा है।"],
["Body Parts Learner", "শরীরের অংশ।", "Free online Body Parts Learner — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Body Parts Learner — जल्द आ रहा है।"],
["Days of Week", "সপ্তাহের দিন।", "Free online Days of Week — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Days of Week — जल्द आ रहा है।"],
["Months Learner", "মাস শেখা।", "Free online Months Learner — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Months Learner — जल्द आ रहा है।"],
["Clock Learner", "ঘড়ি শেখা।", "Free online Clock Learner — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Clock Learner — जल्द आ रहा है।"],
["Money Learner", "টাকা শেখা।", "Free online Money Learner — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Money Learner — जल्द आ रहा है।"],
["Rhyme Generator", "ছড়া বানানো।", "Free online Rhyme Generator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Rhyme Generator — जल्द आ रहा है।"],
["Song Maker", "গান বানানো।", "Free online Song Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Song Maker — जल्द आ रहा है।"],
["Cartoon Maker", "কার্টুন বানানো।", "Free online Cartoon Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Cartoon Maker — जल्द आ रहा है।"],
["Mask Maker", "মুখোশ বানানো।", "Free online Mask Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Mask Maker — जल्द आ रहा है।"],
["Paper Craft Guide", "কাগজের কাজ।", "Free online Paper Craft Guide — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Paper Craft Guide — जल्द आ रहा है।"],
["Origami Guide", "অরিগামি।", "Free online Origami Guide — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Origami Guide — जल्द आ रहा है।"],
["Science Experiment", "বিজ্ঞান পরীক্ষা।", "Free online Science Experiment — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Science Experiment — जल्द आ रहा है।"],
["Quiz for Kids", "বাচ্চাদের কুইজ।", "Free online Quiz for Kids — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Quiz for Kids — जल्द आ रहा है।"],
["Matching Game", "মেলানোর খেলা।", "Free online Matching Game — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Matching Game — जल्द आ रहा है।"],
["Spot the Difference", "পার্থক্য খোঁজা।", "Free online Spot the Difference — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Spot the Difference — जल्द आ रहा है।"],
["Hidden Object Game", "লুকানো জিনিস।", "Free online Hidden Object Game — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Hidden Object Game — जल्द आ रहा है।"],
["Typing Game", "টাইপিং খেলা।", "Free online Typing Game — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Typing Game — जल्द आ रहा है।"],
["Spelling Game", "বানান খেলা।", "Free online Spelling Game — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Spelling Game — जल्द आ रहा है।"],
["Reading Practice", "পড়া অনুশীলন।", "Free online Reading Practice — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Reading Practice — जल्द आ रहा है।"],
["Phonics Learner", "ধ্বনি শেখা।", "Free online Phonics Learner — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Phonics Learner — जल्द आ रहा है।"],
["Reward Chart Maker", "পুরস্কার চার্ট।", "Free online Reward Chart Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Reward Chart Maker — जल्द आ रहा है।"],
["Chore Chart Maker", "কাজের চার্ট।", "Free online Chore Chart Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Chore Chart Maker — जल्द आ रहा है।"]]},
{id:"music",tools:[
["Online Piano", "অনলাইন পিয়ানো।", "Free online Online Piano — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Online Piano — जल्द आ रहा है।"],
["Online Guitar", "অনলাইন গিটার।", "Free online Online Guitar — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Online Guitar — जल्द आ रहा है।"],
["Online Drum Kit", "অনলাইন ড্রাম।", "Free online Online Drum Kit — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Online Drum Kit — जल्द आ रहा है।"],
["Guitar Tuner", "গিটার সুর করা।", "Free online Guitar Tuner — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Guitar Tuner — जल्द आ रहा है।"],
["Chord Finder", "কর্ড খোঁজা।", "Free online Chord Finder — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Chord Finder — जल्द आ रहा है।"],
["Chord Chart", "কর্ডের তালিকা।", "Free online Chord Chart — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Chord Chart — जल्द आ रहा है।"],
["Scale Finder", "স্কেল খোঁজা।", "Free online Scale Finder — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Scale Finder — जल्द आ रहा है।"],
["Tap Tempo", "চাপ দিয়ে তাল।", "Free online Tap Tempo — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Tap Tempo — जल्द आ रहा है।"],
["Pitch Detector", "স্বর চেনা।", "Free online Pitch Detector — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Pitch Detector — जल्द आ रहा है।"],
["Vocal Range Test", "গলার সীমা।", "Free online Vocal Range Test — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Vocal Range Test — जल्द आ रहा है।"],
["Ear Training", "কান অনুশীলন।", "Free online Ear Training — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Ear Training — जल्द आ रहा है।"],
["Interval Trainer", "স্বরের দূরত্ব।", "Free online Interval Trainer — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Interval Trainer — जल्द आ रहा है।"],
["Rhythm Trainer", "ছন্দ অনুশীলন।", "Free online Rhythm Trainer — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Rhythm Trainer — जल्द आ रहा है।"],
["Beat Maker", "বিট বানানো।", "Free online Beat Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Beat Maker — जल्द आ रहा है।"],
["Drum Machine", "ড্রাম মেশিন।", "Free online Drum Machine — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Drum Machine — जल्द आ रहा है।"],
["Sample Pad", "স্যাম্পল প্যাড।", "Free online Sample Pad — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Sample Pad — जल्द आ रहा है।"],
["Synthesizer", "সিন্থেসাইজার।", "Free online Synthesizer — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Synthesizer — जल्द आ रहा है।"],
["Nature Sounds", "প্রকৃতির শব্দ।", "Free online Nature Sounds — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Nature Sounds — जल्द आ रहा है।"],
["Meditation Music", "ধ্যানের সংগীত।", "Free online Meditation Music — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Meditation Music — जल्द आ रहा है।"],
["Sleep Music", "ঘুমের সংগীত।", "Free online Sleep Music — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Sleep Music — जल्द आ रहा है।"],
["Study Music", "পড়ার সংগীত।", "Free online Study Music — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Study Music — जल्द आ रहा है।"],
["Lyrics Finder", "গানের কথা খোঁজা।", "Free online Lyrics Finder — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Lyrics Finder — जल्द आ रहा है।"],
["Chord Transposer", "কর্ড বদলানো।", "Free online Chord Transposer — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Chord Transposer — जल्द आ रहा है।"],
["Capo Calculator", "ক্যাপো হিসাব।", "Free online Capo Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Capo Calculator — जल्द आ रहा है।"],
["Fretboard Diagram", "ফ্রেটবোর্ড ছবি।", "Free online Fretboard Diagram — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Fretboard Diagram — जल्द आ रहा है।"],
["Staff Paper Maker", "স্বরলিপি কাগজ।", "Free online Staff Paper Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Staff Paper Maker — जल्द आ रहा है।"],
["Sheet Music Maker", "স্বরলিপি বানানো।", "Free online Sheet Music Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Sheet Music Maker — जल्द आ रहा है।"],
["MIDI Player", "MIDI চালানো।", "Free online MIDI Player — coming soon on ClipForge.", "मुफ़्त ऑनलाइन MIDI Player — जल्द आ रहा है।"],
["MIDI Converter", "MIDI বদলানো।", "Free online MIDI Converter — coming soon on ClipForge.", "मुफ़्त ऑनलाइन MIDI Converter — जल्द आ रहा है।"],
["Audio Spectrum Analyzer", "শব্দ বিশ্লেষণ।", "Free online Audio Spectrum Analyzer — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Audio Spectrum Analyzer — जल्द आ रहा है।"],
["Decibel Meter", "শব্দের মাত্রা।", "Free online Decibel Meter — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Decibel Meter — जल्द आ रहा है।"],
["Frequency Generator", "কম্পাঙ্ক বানানো।", "Free online Frequency Generator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Frequency Generator — जल्द आ रहा है।"],
["Harmony Maker", "সুর মেলানো।", "Free online Harmony Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Harmony Maker — जल्द आ रहा है।"],
["Melody Generator", "সুর বানানো।", "Free online Melody Generator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Melody Generator — जल्द आ रहा है।"],
["Song Structure Planner", "গানের কাঠামো।", "Free online Song Structure Planner — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Song Structure Planner — जल्द आ रहा है।"],
["Rhyme Finder", "ছন্দ মেলানো।", "Free online Rhyme Finder — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Rhyme Finder — जल्द आ रहा है।"],
["Song Title Generator", "গানের নাম।", "Free online Song Title Generator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Song Title Generator — जल्द आ रहा है।"],
["Band Name Generator", "দলের নাম।", "Free online Band Name Generator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Band Name Generator — जल्द आ रहा है।"],
["Album Cover Maker", "অ্যালবাম কভার।", "Free online Album Cover Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Album Cover Maker — जल्द आ रहा है।"],
["Playlist Maker", "গানের তালিকা।", "Free online Playlist Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Playlist Maker — जल्द आ रहा है।"],
["Concert Poster Maker", "কনসার্ট পোস্টার।", "Free online Concert Poster Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Concert Poster Maker — जल्द आ रहा है।"]]},
{id:"home",tools:[
["Rent Calculator", "ভাড়ার হিসাব।", "Free online Rent Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Rent Calculator — जल्द आ रहा है।"],
["Property Value Calculator", "সম্পত্তির দাম।", "Free online Property Value Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Property Value Calculator — जल्द आ रहा है।"],
["Stamp Duty Calculator", "স্ট্যাম্প শুল্ক।", "Free online Stamp Duty Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Stamp Duty Calculator — जल्द आ रहा है।"],
["Registration Fee Calculator", "নিবন্ধন ফি।", "Free online Registration Fee Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Registration Fee Calculator — जल्द आ रहा है।"],
["Area Converter", "জমির মাপ বদল।", "Free online Area Converter — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Area Converter — जल्द आ रहा है।"],
["Square Feet Calculator", "বর্গফুট হিসাব।", "Free online Square Feet Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Square Feet Calculator — जल्द आ रहा है।"],
["Plot Size Calculator", "প্লটের মাপ।", "Free online Plot Size Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Plot Size Calculator — जल्द आ रहा है।"],
["Room Size Calculator", "ঘরের মাপ।", "Free online Room Size Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Room Size Calculator — जल्द आ रहा है।"],
["Paint Calculator", "রঙের পরিমাণ।", "Free online Paint Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Paint Calculator — जल्द आ रहा है।"],
["Tile Calculator", "টাইলসের হিসাব।", "Free online Tile Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Tile Calculator — जल्द आ रहा है।"],
["Flooring Calculator", "মেঝের হিসাব।", "Free online Flooring Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Flooring Calculator — जल्द आ रहा है।"],
["Concrete Calculator", "কংক্রিট হিসাব।", "Free online Concrete Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Concrete Calculator — जल्द आ रहा है।"],
["Brick Calculator", "ইটের হিসাব।", "Free online Brick Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Brick Calculator — जल्द आ रहा है।"],
["Cement Calculator", "সিমেন্ট হিসাব।", "Free online Cement Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Cement Calculator — जल्द आ रहा है।"],
["Sand Calculator", "বালির হিসাব।", "Free online Sand Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Sand Calculator — जल्द आ रहा है।"],
["Steel Calculator", "রডের হিসাব।", "Free online Steel Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Steel Calculator — जल्द आ रहा है।"],
["Construction Cost Calculator", "নির্মাণ খরচ।", "Free online Construction Cost Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Construction Cost Calculator — जल्द आ रहा है।"],
["Interior Design Planner", "সাজানোর পরিকল্পনা।", "Free online Interior Design Planner — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Interior Design Planner — जल्द आ रहा है।"],
["Room Planner", "ঘর সাজানো।", "Free online Room Planner — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Room Planner — जल्द आ रहा है।"],
["Floor Plan Maker", "নকশা বানানো।", "Free online Floor Plan Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Floor Plan Maker — जल्द आ रहा है।"],
["Furniture Planner", "আসবাব পরিকল্পনা।", "Free online Furniture Planner — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Furniture Planner — जल्द आ रहा है।"],
["Kitchen Planner", "রান্নাঘর পরিকল্পনা।", "Free online Kitchen Planner — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Kitchen Planner — जल्द आ रहा है।"],
["Bathroom Planner", "বাথরুম পরিকল্পনা।", "Free online Bathroom Planner — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Bathroom Planner — जल्द आ रहा है।"],
["Garden Planner", "বাগান পরিকল্পনা।", "Free online Garden Planner — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Garden Planner — जल्द आ रहा है।"],
["Wallpaper Calculator", "ওয়ালপেপার হিসাব।", "Free online Wallpaper Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Wallpaper Calculator — जल्द आ रहा है।"],
["Curtain Size Calculator", "পর্দার মাপ।", "Free online Curtain Size Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Curtain Size Calculator — जल्द आ रहा है।"],
["Carpet Calculator", "কার্পেট হিসাব।", "Free online Carpet Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Carpet Calculator — जल्द आ रहा है।"],
["Solar Panel Calculator", "সৌর প্যানেল।", "Free online Solar Panel Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Solar Panel Calculator — जल्द आ रहा है।"],
["AC Size Calculator", "এসির মাপ।", "Free online AC Size Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन AC Size Calculator — जल्द आ रहा है।"],
["Room Heater Calculator", "হিটার হিসাব।", "Free online Room Heater Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Room Heater Calculator — जल्द आ रहा है।"],
["Mortgage Calculator", "বন্ধক হিসাব।", "Free online Mortgage Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Mortgage Calculator — जल्द आ रहा है।"],
["Down Payment Calculator", "অগ্রিম টাকা।", "Free online Down Payment Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Down Payment Calculator — जल्द आ रहा है।"],
["Property Tax Calculator", "সম্পত্তি কর।", "Free online Property Tax Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Property Tax Calculator — जल्द आ रहा है।"],
["Rental Yield Calculator", "ভাড়ার আয়।", "Free online Rental Yield Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Rental Yield Calculator — जल्द आ रहा है।"],
["Moving Cost Calculator", "বাসা বদলের খরচ।", "Free online Moving Cost Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Moving Cost Calculator — जल्द आ रहा है।"],
["Home Inventory Tracker", "জিনিসের হিসাব।", "Free online Home Inventory Tracker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Home Inventory Tracker — जल्द आ रहा है।"],
["Maintenance Tracker", "রক্ষণাবেক্ষণ হিসাব।", "Free online Maintenance Tracker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Maintenance Tracker — जल्द आ रहा है।"],
["Renovation Budget", "সংস্কার বাজেট।", "Free online Renovation Budget — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Renovation Budget — जल्द आ रहा है।"],
["Paint Color Picker", "রঙ বাছাই।", "Free online Paint Color Picker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Paint Color Picker — जल्द आ रहा है।"],
["Wall Color Visualizer", "দেয়ালের রঙ দেখা।", "Free online Wall Color Visualizer — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Wall Color Visualizer — जल्द आ रहा है।"],
["Lighting Calculator", "আলোর হিসাব।", "Free online Lighting Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Lighting Calculator — जल्द आ रहा है।"],
["Ventilation Calculator", "বাতাস চলাচল।", "Free online Ventilation Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Ventilation Calculator — जल्द आ रहा है।"]]},
{id:"automobile",tools:[
["Trip Cost Calculator", "যাত্রার খরচ।", "Free online Trip Cost Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Trip Cost Calculator — जल्द आ रहा है।"],
["Travel Time Calculator", "যাত্রার সময়।", "Free online Travel Time Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Travel Time Calculator — जल्द आ रहा है।"],
["Tyre Size Calculator", "টায়ারের মাপ।", "Free online Tyre Size Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Tyre Size Calculator — जल्द आ रहा है।"],
["Tyre Pressure Guide", "টায়ারের চাপ।", "Free online Tyre Pressure Guide — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Tyre Pressure Guide — जल्द आ रहा है।"],
["Engine CC Calculator", "ইঞ্জিন ক্ষমতা।", "Free online Engine CC Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Engine CC Calculator — जल्द आ रहा है।"],
["Horsepower Converter", "শক্তি বদল।", "Free online Horsepower Converter — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Horsepower Converter — जल्द आ रहा है।"],
["Torque Converter", "টর্ক বদল।", "Free online Torque Converter — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Torque Converter — जल्द आ रहा है।"],
["Fuel Efficiency Converter", "জ্বালানি দক্ষতা।", "Free online Fuel Efficiency Converter — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Fuel Efficiency Converter — जल्द आ रहा है।"],
["Car Insurance Calculator", "বীমা হিসাব।", "Free online Car Insurance Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Car Insurance Calculator — जल्द आ रहा है।"],
["Depreciation Calculator", "মূল্য কমার হিসাব।", "Free online Depreciation Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Depreciation Calculator — जल्द आ रहा है।"],
["Resale Value Calculator", "বিক্রির দাম।", "Free online Resale Value Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Resale Value Calculator — जल्द आ रहा है।"],
["Service Reminder", "সার্ভিস মনে করানো।", "Free online Service Reminder — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Service Reminder — जल्द आ रहा है।"],
["Oil Change Tracker", "তেল বদল হিসাব।", "Free online Oil Change Tracker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Oil Change Tracker — जल्द आ रहा है।"],
["Battery Checker", "ব্যাটারি যাচাই।", "Free online Battery Checker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Battery Checker — जल्द आ रहा है।"],
["Number Plate Maker", "নম্বর প্লেট ডিজাইন।", "Free online Number Plate Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Number Plate Maker — जल्द आ रहा है।"],
["Car Color Visualizer", "গাড়ির রঙ দেখা।", "Free online Car Color Visualizer — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Car Color Visualizer — जल्द आ रहा है।"],
["Road Trip Planner", "সড়ক ভ্রমণ।", "Free online Road Trip Planner — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Road Trip Planner — जल्द आ रहा है।"],
["EV Range Calculator", "বৈদ্যুতিক গাড়ির সীমা।", "Free online EV Range Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन EV Range Calculator — जल्द आ रहा है।"],
["EV Charging Calculator", "চার্জিং হিসাব।", "Free online EV Charging Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन EV Charging Calculator — जल्द आ रहा है।"],
["Charging Cost Calculator", "চার্জের খরচ।", "Free online Charging Cost Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Charging Cost Calculator — जल्द आ रहा है।"],
["Bike Loan Calculator", "বাইকের ঋণ।", "Free online Bike Loan Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Bike Loan Calculator — जल्द आ रहा है।"],
["Bike Mileage Calculator", "বাইকের মাইলেজ।", "Free online Bike Mileage Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Bike Mileage Calculator — जल्द आ रहा है।"],
["Helmet Size Guide", "হেলমেটের মাপ।", "Free online Helmet Size Guide — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Helmet Size Guide — जल्द आ रहा है।"],
["Driving License Guide", "লাইসেন্স নির্দেশিকা।", "Free online Driving License Guide — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Driving License Guide — जल्द आ रहा है।"],
["Traffic Fine Checker", "জরিমানা যাচাই।", "Free online Traffic Fine Checker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Traffic Fine Checker — जल्द आ रहा है।"],
["Vehicle Tax Calculator", "যানবাহন কর।", "Free online Vehicle Tax Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Vehicle Tax Calculator — जल्द आ रहा है।"],
["RTO Code Finder", "RTO কোড খোঁজা।", "Free online RTO Code Finder — coming soon on ClipForge.", "मुफ़्त ऑनलाइन RTO Code Finder — जल्द आ रहा है।"],
["Pincode Finder", "পিনকোড খোঁজা।", "Free online Pincode Finder — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Pincode Finder — जल्द आ रहा है।"],
["Speedometer", "গতিমাপক।", "Free online Speedometer — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Speedometer — जल्द आ रहा है।"],
["GPS Coordinates", "স্থানাঙ্ক।", "Free online GPS Coordinates — coming soon on ClipForge.", "मुफ़्त ऑनलाइन GPS Coordinates — जल्द आ रहा है।"],
["Altitude Meter", "উচ্চতা মাপা।", "Free online Altitude Meter — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Altitude Meter — जल्द आ रहा है।"],
["Trip Journal", "যাত্রা ডায়েরি।", "Free online Trip Journal — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Trip Journal — जल्द आ रहा है।"],
["Fuel Log", "জ্বালানি হিসাব।", "Free online Fuel Log — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Fuel Log — जल्द आ रहा है।"],
["Car Wash Planner", "গাড়ি ধোয়া পরিকল্পনা।", "Free online Car Wash Planner — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Car Wash Planner — जल्द आ रहा है।"],
["Accessory Finder", "যন্ত্রাংশ খোঁজা।", "Free online Accessory Finder — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Accessory Finder — जल्द आ रहा है।"],
["Spare Parts Guide", "খুচরা যন্ত্রাংশ।", "Free online Spare Parts Guide — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Spare Parts Guide — जल्द आ रहा है।"],
["Driving Test Practice", "ড্রাইভিং অনুশীলন।", "Free online Driving Test Practice — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Driving Test Practice — जल्द आ रहा है।"]]},
{id:"fashion",tools:[
["Outfit Planner", "পোশাক পরিকল্পনা।", "Free online Outfit Planner — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Outfit Planner — जल्द आ रहा है।"],
["Color Combination Finder", "রঙ মেলানো।", "Free online Color Combination Finder — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Color Combination Finder — जल्द आ रहा है।"],
["Skin Tone Checker", "ত্বকের রঙ যাচাই।", "Free online Skin Tone Checker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Skin Tone Checker — जल्द आ रहा है।", "ai"],
["Makeup Shade Finder", "মেকআপ রঙ বাছাই।", "Free online Makeup Shade Finder — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Makeup Shade Finder — जल्द आ रहा है।", "ai"],
["Lipstick Shade Finder", "লিপস্টিক রঙ।", "Free online Lipstick Shade Finder — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Lipstick Shade Finder — जल्द आ रहा है।", "ai"],
["Hair Color Simulator", "চুলের রঙ দেখা।", "Free online Hair Color Simulator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Hair Color Simulator — जल्द आ रहा है।", "ai"],
["Hairstyle Preview", "চুলের স্টাইল দেখা।", "Free online Hairstyle Preview — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Hairstyle Preview — जल्द आ रहा है।", "ai"],
["Beard Style Preview", "দাড়ির স্টাইল।", "Free online Beard Style Preview — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Beard Style Preview — जल्द आ रहा है।", "ai"],
["Glasses Frame Preview", "চশমার ফ্রেম।", "Free online Glasses Frame Preview — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Glasses Frame Preview — जल्द आ रहा है।", "ai"],
["Sunglasses Preview", "রোদচশমা দেখা।", "Free online Sunglasses Preview — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Sunglasses Preview — जल्द आ रहा है।", "ai"],
["Jewelry Preview", "গহনা দেখা।", "Free online Jewelry Preview — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Jewelry Preview — जल्द आ रहा है।", "ai"],
["Watch Size Guide", "ঘড়ির মাপ।", "Free online Watch Size Guide — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Watch Size Guide — जल्द आ रहा है।"],
["Ring Size Calculator", "আংটির মাপ।", "Free online Ring Size Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Ring Size Calculator — जल्द आ रहा है।"],
["Bangle Size Guide", "চুড়ির মাপ।", "Free online Bangle Size Guide — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Bangle Size Guide — जल्द आ रहा है।"],
["Bra Size Calculator", "অন্তর্বাসের মাপ।", "Free online Bra Size Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Bra Size Calculator — जल्द आ रहा है।"],
["Body Shape Calculator", "শরীরের আকৃতি।", "Free online Body Shape Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Body Shape Calculator — जल्द आ रहा है।"],
["Face Shape Detector", "মুখের আকৃতি।", "Free online Face Shape Detector — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Face Shape Detector — जल्द आ रहा है।", "ai"],
["Photo Filter", "ছবির ফিল্টার।", "Free online Photo Filter — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Photo Filter — जल्द आ रहा है।"],
["Beauty Filter", "সৌন্দর্য ফিল্টার।", "Free online Beauty Filter — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Beauty Filter — जल्द आ रहा है।", "ai"],
["Skin Smoother", "ত্বক মসৃণ করা।", "Free online Skin Smoother — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Skin Smoother — जल्द आ रहा है।", "ai"],
["Teeth Whitener", "দাঁত সাদা করা।", "Free online Teeth Whitener — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Teeth Whitener — जल्द आ रहा है।", "ai"],
["Eye Color Changer", "চোখের রঙ বদল।", "Free online Eye Color Changer — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Eye Color Changer — जल्द आ रहा है।", "ai"],
["Hair Style Changer", "চুলের স্টাইল বদল।", "Free online Hair Style Changer — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Hair Style Changer — जल्द आ रहा है।", "ai"],
["Makeup Tutorial", "মেকআপ শেখা।", "Free online Makeup Tutorial — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Makeup Tutorial — जल्द आ रहा है।"],
["Skincare Routine Planner", "ত্বকের যত্ন।", "Free online Skincare Routine Planner — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Skincare Routine Planner — जल्द आ रहा है।"],
["Hair Care Planner", "চুলের যত্ন।", "Free online Hair Care Planner — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Hair Care Planner — जल्द आ रहा है।"],
["Nail Art Designer", "নখের ডিজাইন।", "Free online Nail Art Designer — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Nail Art Designer — जल्द आ रहा है।"],
["Mehndi Design Gallery", "মেহেদি ডিজাইন।", "Free online Mehndi Design Gallery — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Mehndi Design Gallery — जल्द आ रहा है।"],
["Tattoo Preview", "ট্যাটু দেখা।", "Free online Tattoo Preview — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Tattoo Preview — जल्द आ रहा है।", "ai"],
["Wardrobe Planner", "আলমারি পরিকল্পনা।", "Free online Wardrobe Planner — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Wardrobe Planner — जल्द आ रहा है।"],
["Capsule Wardrobe Maker", "সীমিত পোশাক সেট।", "Free online Capsule Wardrobe Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Capsule Wardrobe Maker — जल्द आ रहा है।"],
["Fashion Trend Checker", "ফ্যাশন ধারা।", "Free online Fashion Trend Checker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Fashion Trend Checker — जल्द आ रहा है।"],
["Season Color Palette", "ঋতুর রঙ।", "Free online Season Color Palette — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Season Color Palette — जल्द आ रहा है।"],
["Wedding Dress Preview", "বিয়ের পোশাক।", "Free online Wedding Dress Preview — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Wedding Dress Preview — जल्द आ रहा है।", "ai"],
["Saree Draping Guide", "শাড়ি পরা শেখা।", "Free online Saree Draping Guide — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Saree Draping Guide — जल्द आ रहा है।"],
["Kurta Size Guide", "কুর্তার মাপ।", "Free online Kurta Size Guide — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Kurta Size Guide — जल्द आ रहा है।"],
["Fabric Calculator", "কাপড়ের হিসাব।", "Free online Fabric Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Fabric Calculator — जल्द आ रहा है।"],
["Tailoring Measurement", "দর্জির মাপ।", "Free online Tailoring Measurement — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Tailoring Measurement — जल्द आ रहा है।"],
["Embroidery Pattern Maker", "সূচিকর্ম নকশা।", "Free online Embroidery Pattern Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Embroidery Pattern Maker — जल्द आ रहा है।"],
["Knitting Pattern Maker", "বুননের নকশা।", "Free online Knitting Pattern Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Knitting Pattern Maker — जल्द आ रहा है।"],
["Crochet Calculator", "ক্রোশে হিসাব।", "Free online Crochet Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Crochet Calculator — जल्द आ रहा है।"],
["Perfume Finder", "সুগন্ধি খোঁজা।", "Free online Perfume Finder — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Perfume Finder — जल्द आ रहा है।"],
["Skincare Ingredient Checker", "উপাদান যাচাই।", "Free online Skincare Ingredient Checker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Skincare Ingredient Checker — जल्द आ रहा है।", "ai"],
["Sunscreen Calculator", "সানস্ক্রিন হিসাব।", "Free online Sunscreen Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Sunscreen Calculator — जल्द आ रहा है।"],
["Hair Growth Tracker", "চুল বাড়ার হিসাব।", "Free online Hair Growth Tracker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Hair Growth Tracker — जल्द आ रहा है।"],
["Style Quiz", "স্টাইল যাচাই।", "Free online Style Quiz — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Style Quiz — जल्द आ रहा है।"]]},
{id:"sports",tools:[
["Fixture Maker", "ম্যাচসূচি বানানো।", "Free online Fixture Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Fixture Maker — जल्द आ रहा है।"],
["Points Table Maker", "পয়েন্ট তালিকা।", "Free online Points Table Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Points Table Maker — जल्द आ रहा है।"],
["Cricket Score Calculator", "ক্রিকেট স্কোর।", "Free online Cricket Score Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Cricket Score Calculator — जल्द आ रहा है।"],
["Run Rate Calculator", "রান রেট।", "Free online Run Rate Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Run Rate Calculator — जल्द आ रहा है।"],
["Net Run Rate Calculator", "নেট রান রেট।", "Free online Net Run Rate Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Net Run Rate Calculator — जल्द आ रहा है।"],
["Duckworth Lewis Calculator", "ডিএল হিসাব।", "Free online Duckworth Lewis Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Duckworth Lewis Calculator — जल्द आ रहा है।"],
["Batting Average Calculator", "ব্যাটিং গড়।", "Free online Batting Average Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Batting Average Calculator — जल्द आ रहा है।"],
["Bowling Average Calculator", "বোলিং গড়।", "Free online Bowling Average Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Bowling Average Calculator — जल्द आ रहा है।"],
["Strike Rate Calculator", "স্ট্রাইক রেট।", "Free online Strike Rate Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Strike Rate Calculator — जल्द आ रहा है।"],
["Football Score Tracker", "ফুটবল স্কোর।", "Free online Football Score Tracker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Football Score Tracker — जल्द आ रहा है।"],
["League Table Maker", "লিগ তালিকা।", "Free online League Table Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन League Table Maker — जल्द आ रहा है।"],
["Player Stats Tracker", "খেলোয়াড় পরিসংখ্যান।", "Free online Player Stats Tracker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Player Stats Tracker — जल्द आ रहा है।"],
["Fitness Test", "ফিটনেস যাচাই।", "Free online Fitness Test — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Fitness Test — जल्द आ रहा है।"],
["Marathon Calculator", "ম্যারাথন হিসাব।", "Free online Marathon Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Marathon Calculator — जल्द आ रहा है।"],
["Cycling Speed Calculator", "সাইকেল গতি।", "Free online Cycling Speed Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Cycling Speed Calculator — जल्द आ रहा है।"],
["Swimming Pace Calculator", "সাঁতারের গতি।", "Free online Swimming Pace Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Swimming Pace Calculator — जल्द आ रहा है।"],
["Training Schedule Maker", "অনুশীলন সূচি।", "Free online Training Schedule Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Training Schedule Maker — जल्द आ रहा है।"],
["Lap Timer", "ল্যাপ টাইমার।", "Free online Lap Timer — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Lap Timer — जल्द आ रहा है।"],
["Chess Clock", "দাবার ঘড়ি।", "Free online Chess Clock — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Chess Clock — जल्द आ रहा है।"],
["Chess Puzzle Generator", "দাবার ধাঁধা।", "Free online Chess Puzzle Generator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Chess Puzzle Generator — जल्द आ रहा है।"],
["Fantasy Team Builder", "ফ্যান্টাসি দল।", "Free online Fantasy Team Builder — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Fantasy Team Builder — जल्द आ रहा है।"],
["Player Comparison", "খেলোয়াড় তুলনা।", "Free online Player Comparison — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Player Comparison — जल्द आ रहा है।"],
["Match Predictor", "ম্যাচ অনুমান।", "Free online Match Predictor — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Match Predictor — जल्द आ रहा है।"],
["Toss Simulator", "টস করা।", "Free online Toss Simulator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Toss Simulator — जल्द आ रहा है।"],
["Random Team Picker", "দল বাছাই।", "Free online Random Team Picker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Random Team Picker — जल्द आ रहा है।"],
["Jersey Maker", "জার্সি ডিজাইন।", "Free online Jersey Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Jersey Maker — जल्द आ रहा है।"],
["Medal Design", "পদক ডিজাইন।", "Free online Medal Design — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Medal Design — जल्द आ रहा है।"],
["Registration Form Maker", "নিবন্ধন ফর্ম।", "Free online Registration Form Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Registration Form Maker — जल्द आ रहा है।"],
["Injury Tracker", "চোটের হিসাব।", "Free online Injury Tracker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Injury Tracker — जल्द आ रहा है।"],
["Recovery Planner", "সেরে ওঠার পরিকল্পনা।", "Free online Recovery Planner — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Recovery Planner — जल्द आ रहा है।"]]},
{id:"religion",tools:[
["Prayer Time Calculator", "নামাজের সময়।", "Free online Prayer Time Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Prayer Time Calculator — जल्द आ रहा है।"],
["Qibla Direction Finder", "কিবলার দিক।", "Free online Qibla Direction Finder — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Qibla Direction Finder — जल्द आ रहा है।"],
["Islamic Calendar", "হিজরি ক্যালেন্ডার।", "Free online Islamic Calendar — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Islamic Calendar — जल्द आ रहा है।"],
["Hijri Date Converter", "তারিখ বদল।", "Free online Hijri Date Converter — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Hijri Date Converter — जल्द आ रहा है।"],
["Ramadan Calendar", "রমজানের সূচি।", "Free online Ramadan Calendar — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Ramadan Calendar — जल्द आ रहा है।"],
["Zakat Calculator", "জাকাত হিসাব।", "Free online Zakat Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Zakat Calculator — जल्द आ रहा है।"],
["Quran Reader", "কুরআন পড়া।", "Free online Quran Reader — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Quran Reader — जल्द आ रहा है।"],
["Dua Collection", "দোয়ার সংগ্রহ।", "Free online Dua Collection — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Dua Collection — जल्द आ रहा है।"],
["Tasbih Counter", "তসবিহ গোনা।", "Free online Tasbih Counter — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Tasbih Counter — जल्द आ रहा है।"],
["Hindu Calendar", "হিন্দু পঞ্জিকা।", "Free online Hindu Calendar — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Hindu Calendar — जल्द आ रहा है।"],
["Panchang Calculator", "পঞ্জিকা হিসাব।", "Free online Panchang Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Panchang Calculator — जल्द आ रहा है।"],
["Tithi Calculator", "তিথি হিসাব।", "Free online Tithi Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Tithi Calculator — जल्द आ रहा है।"],
["Muhurat Finder", "শুভ সময়।", "Free online Muhurat Finder — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Muhurat Finder — जल्द आ रहा है।"],
["Kundli Generator", "কুণ্ডলী বানানো।", "Free online Kundli Generator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Kundli Generator — जल्द आ रहा है।"],
["Horoscope Generator", "রাশিফল।", "Free online Horoscope Generator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Horoscope Generator — जल्द आ रहा है।"],
["Daily Horoscope", "দৈনিক রাশিফল।", "Free online Daily Horoscope — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Daily Horoscope — जल्द आ रहा है।"],
["Love Compatibility", "প্রেমের মিল।", "Free online Love Compatibility — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Love Compatibility — जल्द आ रहा है।"],
["Name Numerology", "নামের সংখ্যা।", "Free online Name Numerology — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Name Numerology — जल्द आ रहा है।"],
["Lucky Number Finder", "ভাগ্য সংখ্যা।", "Free online Lucky Number Finder — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Lucky Number Finder — जल्द आ रहा है।"],
["Birth Chart Maker", "জন্মছক।", "Free online Birth Chart Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Birth Chart Maker — जल्द आ रहा है।"],
["Moon Phase Calculator", "চাঁদের দশা।", "Free online Moon Phase Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Moon Phase Calculator — जल्द आ रहा है।"],
["Festival Calendar", "উৎসবের ক্যালেন্ডার।", "Free online Festival Calendar — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Festival Calendar — जल्द आ रहा है।"],
["Eid Countdown", "ঈদের দিন গোনা।", "Free online Eid Countdown — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Eid Countdown — जल्द आ रहा है।"],
["Puja Countdown", "পূজার দিন গোনা।", "Free online Puja Countdown — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Puja Countdown — जल्द आ रहा है।"],
["Christmas Countdown", "বড়দিন গোনা।", "Free online Christmas Countdown — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Christmas Countdown — जल्द आ रहा है।"],
["Bible Reader", "বাইবেল পড়া।", "Free online Bible Reader — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Bible Reader — जल्द आ रहा है।"],
["Verse Generator", "বাণী বানানো।", "Free online Verse Generator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Verse Generator — जल्द आ रहा है।"],
["Mantra Counter", "মন্ত্র গোনা।", "Free online Mantra Counter — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Mantra Counter — जल्द आ रहा है।"],
["Yoga Planner", "যোগ পরিকল্পনা।", "Free online Yoga Planner — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Yoga Planner — जल्द आ रहा है।"],
["Fasting Tracker", "উপবাস হিসাব।", "Free online Fasting Tracker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Fasting Tracker — जल्द आ रहा है।"],
["Charity Calculator", "দানের হিসাব।", "Free online Charity Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Charity Calculator — जल्द आ रहा है।"],
["Temple Finder", "মন্দির খোঁজা।", "Free online Temple Finder — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Temple Finder — जल्द आ रहा है।"],
["Mosque Finder", "মসজিদ খোঁজা।", "Free online Mosque Finder — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Mosque Finder — जल्द आ रहा है।"],
["Church Finder", "গির্জা খোঁজা।", "Free online Church Finder — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Church Finder — जल्द आ रहा है।"],
["Pilgrimage Planner", "তীর্থ পরিকল্পনা।", "Free online Pilgrimage Planner — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Pilgrimage Planner — जल्द आ रहा है।"],
["Religious Quote Generator", "ধর্মীয় উক্তি।", "Free online Religious Quote Generator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Religious Quote Generator — जल्द आ रहा है।"],
["Greeting Card Maker", "শুভেচ্ছা কার্ড।", "Free online Greeting Card Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Greeting Card Maker — जल्द आ रहा है।"],
["Baby Name Finder", "শিশুর নাম।", "Free online Baby Name Finder — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Baby Name Finder — जल्द आ रहा है।"],
["Muslim Baby Names", "মুসলিম নাম।", "Free online Muslim Baby Names — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Muslim Baby Names — जल्द आ रहा है।"],
["Hindu Baby Names", "হিন্দু নাম।", "Free online Hindu Baby Names — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Hindu Baby Names — जल्द आ रहा है।"],
["Name Meaning Finder", "নামের অর্থ।", "Free online Name Meaning Finder — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Name Meaning Finder — जल्द आ रहा है।"],
["Wedding Date Finder", "বিয়ের তারিখ।", "Free online Wedding Date Finder — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Wedding Date Finder — जल्द आ रहा है।"],
["Auspicious Time Finder", "শুভ সময় খোঁজা।", "Free online Auspicious Time Finder — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Auspicious Time Finder — जल्द आ रहा है।"]]},
{id:"agriculture",tools:[
["Crop Calendar", "ফসলের ক্যালেন্ডার।", "Free online Crop Calendar — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Crop Calendar — जल्द आ रहा है।"],
["Sowing Date Calculator", "বীজ বোনার তারিখ।", "Free online Sowing Date Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Sowing Date Calculator — जल्द आ रहा है।"],
["Harvest Calculator", "ফসল তোলার হিসাব।", "Free online Harvest Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Harvest Calculator — जल्द आ रहा है।"],
["Fertilizer Calculator", "সারের হিসাব।", "Free online Fertilizer Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Fertilizer Calculator — जल्द आ रहा है।"],
["Seed Calculator", "বীজের পরিমাণ।", "Free online Seed Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Seed Calculator — जल्द आ रहा है।"],
["Irrigation Calculator", "সেচের হিসাব।", "Free online Irrigation Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Irrigation Calculator — जल्द आ रहा है।"],
["Water Requirement Calculator", "পানির প্রয়োজন।", "Free online Water Requirement Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Water Requirement Calculator — जल्द आ रहा है।"],
["Land Area Converter", "জমির মাপ বদল।", "Free online Land Area Converter — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Land Area Converter — जल्द आ रहा है।"],
["Bigha to Acre Converter", "বিঘা থেকে একর।", "Free online Bigha to Acre Converter — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Bigha to Acre Converter — जल्द आ रहा है।"],
["Yield Calculator", "ফলন হিসাব।", "Free online Yield Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Yield Calculator — जल्द आ रहा है।"],
["Cost Calculator", "খরচের হিসাব।", "Free online Cost Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Cost Calculator — जल्द आ रहा है।"],
["Market Price Checker", "বাজার দর।", "Free online Market Price Checker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Market Price Checker — जल्द आ रहा है।", "ai"],
["Weather Forecast", "আবহাওয়ার পূর্বাভাস।", "Free online Weather Forecast — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Weather Forecast — जल्द आ रहा है।", "ai"],
["Rainfall Tracker", "বৃষ্টি হিসাব।", "Free online Rainfall Tracker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Rainfall Tracker — जल्द आ रहा है।"],
["Soil Test Guide", "মাটি পরীক্ষা।", "Free online Soil Test Guide — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Soil Test Guide — जल्द आ रहा है।"],
["NPK Calculator", "সারের অনুপাত।", "Free online NPK Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन NPK Calculator — जल्द आ रहा है।"],
["Pesticide Calculator", "কীটনাশক হিসাব।", "Free online Pesticide Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Pesticide Calculator — जल्द आ रहा है।"],
["Spray Calculator", "স্প্রে হিসাব।", "Free online Spray Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Spray Calculator — जल्द आ रहा है।"],
["Plant Spacing Calculator", "গাছের দূরত্ব।", "Free online Plant Spacing Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Plant Spacing Calculator — जल्द आ रहा है।"],
["Tree Count Calculator", "গাছের সংখ্যা।", "Free online Tree Count Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Tree Count Calculator — जल्द आ रहा है।"],
["Greenhouse Planner", "গ্রিনহাউস পরিকল্পনা।", "Free online Greenhouse Planner — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Greenhouse Planner — जल्द आ रहा है।"],
["Crop Rotation Planner", "ফসল আবর্তন।", "Free online Crop Rotation Planner — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Crop Rotation Planner — जल्द आ रहा है।"],
["Organic Farming Guide", "জৈব চাষ।", "Free online Organic Farming Guide — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Organic Farming Guide — जल्द आ रहा है।"],
["Vegetable Garden Planner", "সবজি বাগান।", "Free online Vegetable Garden Planner — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Vegetable Garden Planner — जल्द आ रहा है।"],
["Fruit Garden Planner", "ফলের বাগান।", "Free online Fruit Garden Planner — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Fruit Garden Planner — जल्द आ रहा है।"],
["Flower Garden Planner", "ফুলের বাগান।", "Free online Flower Garden Planner — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Flower Garden Planner — जल्द आ रहा है।"],
["Livestock Feed Calculator", "পশু খাদ্য হিসাব।", "Free online Livestock Feed Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Livestock Feed Calculator — जल्द आ रहा है।"],
["Milk Yield Calculator", "দুধের হিসাব।", "Free online Milk Yield Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Milk Yield Calculator — जल्द आ रहा है।"],
["Egg Production Tracker", "ডিমের হিসাব।", "Free online Egg Production Tracker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Egg Production Tracker — जल्द आ रहा है।"],
["Fish Farming Calculator", "মাছ চাষ হিসাব।", "Free online Fish Farming Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Fish Farming Calculator — जल्द आ रहा है।"],
["Pond Size Calculator", "পুকুরের মাপ।", "Free online Pond Size Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Pond Size Calculator — जल्द आ रहा है।"],
["Poultry Calculator", "মুরগি পালন হিসাব।", "Free online Poultry Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Poultry Calculator — जल्द आ रहा है।"],
["Goat Farming Calculator", "ছাগল পালন।", "Free online Goat Farming Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Goat Farming Calculator — जल्द आ रहा है।"],
["Cow Farming Calculator", "গরু পালন।", "Free online Cow Farming Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Cow Farming Calculator — जल्द आ रहा है।"],
["Bee Farming Guide", "মৌমাছি পালন।", "Free online Bee Farming Guide — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Bee Farming Guide — जल्द आ रहा है।"],
["Mushroom Farming Guide", "মাশরুম চাষ।", "Free online Mushroom Farming Guide — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Mushroom Farming Guide — जल्द आ रहा है।"],
["Hydroponics Calculator", "হাইড্রোপনিক্স।", "Free online Hydroponics Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Hydroponics Calculator — जल्द आ रहा है।"],
["Drip Irrigation Calculator", "ড্রিপ সেচ।", "Free online Drip Irrigation Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Drip Irrigation Calculator — जल्द आ रहा है।"],
["Solar Pump Calculator", "সৌর পাম্প।", "Free online Solar Pump Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Solar Pump Calculator — जल्द आ रहा है।"],
["Tractor Cost Calculator", "ট্রাক্টর খরচ।", "Free online Tractor Cost Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Tractor Cost Calculator — जल्द आ रहा है।"],
["Harvester Cost Calculator", "হারভেস্টার খরচ।", "Free online Harvester Cost Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Harvester Cost Calculator — जल्द आ रहा है।"],
["Storage Calculator", "মজুত হিসাব।", "Free online Storage Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Storage Calculator — जल्द आ रहा है।"],
["Transport Cost Calculator", "পরিবহন খরচ।", "Free online Transport Cost Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Transport Cost Calculator — जल्द आ रहा है।"],
["Insurance Calculator", "ফসল বীমা।", "Free online Insurance Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Insurance Calculator — जल्द आ रहा है।"],
["Subsidy Checker", "ভর্তুকি যাচাই।", "Free online Subsidy Checker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Subsidy Checker — जल्द आ रहा है।"],
["Scheme Finder", "প্রকল্প খোঁজা।", "Free online Scheme Finder — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Scheme Finder — जल्द आ रहा है।"],
["Expert Advice", "বিশেষজ্ঞ পরামর্শ।", "Free online Expert Advice — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Expert Advice — जल्द आ रहा है।", "ai"],
["Farm Record Keeper", "খামারের হিসাব।", "Free online Farm Record Keeper — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Farm Record Keeper — जल्द आ रहा है।"]]},
{id:"career",tools:[
["CV Maker", "জীবনবৃত্তান্ত।", "Free online CV Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन CV Maker — जल्द आ रहा है।"],
["Cover Letter Maker", "কভার লেটার।", "Free online Cover Letter Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Cover Letter Maker — जल्द आ रहा है।"],
["Bio Data Maker", "বায়োডাটা।", "Free online Bio Data Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Bio Data Maker — जल्द आ रहा है।"],
["Portfolio Maker", "পোর্টফোলিও।", "Free online Portfolio Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Portfolio Maker — जल्द आ रहा है।"],
["LinkedIn Headline Generator", "হেডলাইন বানানো।", "Free online LinkedIn Headline Generator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन LinkedIn Headline Generator — जल्द आ रहा है।"],
["Photo Resizer", "ছবির মাপ বদল।", "Free online Photo Resizer — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Photo Resizer — जल्द आ रहा है।"],
["Take Home Salary Calculator", "হাতে পাওয়া বেতন।", "Free online Take Home Salary Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Take Home Salary Calculator — जल्द आ रहा है।"],
["Notice Period Calculator", "নোটিশ সময়।", "Free online Notice Period Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Notice Period Calculator — जल्द आ रहा है।"],
["Experience Calculator", "অভিজ্ঞতা হিসাব।", "Free online Experience Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Experience Calculator — जल्द आ रहा है।"],
["Interview Practice", "সাক্ষাৎকার অনুশীলন।", "Free online Interview Practice — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Interview Practice — जल्द आ रहा है।"],
["Aptitude Test Practice", "যোগ্যতা পরীক্ষা।", "Free online Aptitude Test Practice — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Aptitude Test Practice — जल्द आ रहा है।"],
["Typing Test", "টাইপিং যাচাই।", "Free online Typing Test — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Typing Test — जल्द आ रहा है।"],
["English Grammar Checker", "ব্যাকরণ যাচাই।", "Free online English Grammar Checker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन English Grammar Checker — जल्द आ रहा है।", "ai"],
["Job Search Planner", "চাকরি খোঁজা পরিকল্পনা।", "Free online Job Search Planner — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Job Search Planner — जल्द आ रहा है।"],
["Application Tracker", "আবেদন হিসাব।", "Free online Application Tracker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Application Tracker — जल्द आ रहा है।"],
["MCQ Practice", "প্রশ্ন অনুশীলন।", "Free online MCQ Practice — coming soon on ClipForge.", "मुफ़्त ऑनलाइन MCQ Practice — जल्द आ रहा है।"],
["Current Affairs Quiz", "সাম্প্রতিক কুইজ।", "Free online Current Affairs Quiz — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Current Affairs Quiz — जल्द आ रहा है।"],
["GK Quiz", "সাধারণ জ্ঞান।", "Free online GK Quiz — coming soon on ClipForge.", "मुफ़्त ऑनलाइन GK Quiz — जल्द आ रहा है।"],
["Math Practice", "গণিত অনুশীলন।", "Free online Math Practice — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Math Practice — जल्द आ रहा है।"],
["Reasoning Practice", "যুক্তি অনুশীলন।", "Free online Reasoning Practice — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Reasoning Practice — जल्द आ रहा है।"],
["Skill Certificate Maker", "দক্ষতা সার্টিফিকেট।", "Free online Skill Certificate Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Skill Certificate Maker — जल्द आ रहा है।"],
["Experience Letter Maker", "অভিজ্ঞতা পত্র।", "Free online Experience Letter Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Experience Letter Maker — जल्द आ रहा है।"],
["Offer Letter Maker", "নিয়োগপত্র।", "Free online Offer Letter Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Offer Letter Maker — जल्द आ रहा है।"],
["Relieving Letter Maker", "অব্যাহতি পত্র।", "Free online Relieving Letter Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Relieving Letter Maker — जल्द आ रहा है।"],
["Payslip Maker", "বেতনের স্লিপ।", "Free online Payslip Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Payslip Maker — जल्द आ रहा है।"],
["Leave Calculator", "ছুটির হিসাব।", "Free online Leave Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Leave Calculator — जल्द आ रहा है।"],
["Overtime Calculator", "অতিরিক্ত সময় হিসাব।", "Free online Overtime Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Overtime Calculator — जल्द आ रहा है।"],
["Shift Planner", "শিফট পরিকল্পনা।", "Free online Shift Planner — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Shift Planner — जल्द आ रहा है।"],
["Task Planner", "কাজের পরিকল্পনা।", "Free online Task Planner — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Task Planner — जल्द आ रहा है।"],
["Meeting Scheduler", "সভার সময়।", "Free online Meeting Scheduler — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Meeting Scheduler — जल्द आ रहा है।"],
["Time Tracker", "সময় হিসাব।", "Free online Time Tracker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Time Tracker — जल्द आ रहा है।"],
["Productivity Timer", "কাজের টাইমার।", "Free online Productivity Timer — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Productivity Timer — जल्द आ रहा है।"]]},
{id:"pets",tools:[
["Dog Age Calculator", "কুকুরের বয়স।", "Free online Dog Age Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Dog Age Calculator — जल्द आ रहा है।"],
["Cat Age Calculator", "বিড়ালের বয়স।", "Free online Cat Age Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Cat Age Calculator — जल्द आ रहा है।"],
["Pet Food Calculator", "খাবারের পরিমাণ।", "Free online Pet Food Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Pet Food Calculator — जल्द आ रहा है।"],
["Dog Calorie Calculator", "ক্যালোরি হিসাব।", "Free online Dog Calorie Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Dog Calorie Calculator — जल्द आ रहा है।"],
["Cat Calorie Calculator", "ক্যালোরি হিসাব।", "Free online Cat Calorie Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Cat Calorie Calculator — जल्द आ रहा है।"],
["Pet Weight Tracker", "ওজন হিসাব।", "Free online Pet Weight Tracker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Pet Weight Tracker — जल्द आ रहा है।"],
["Deworming Reminder", "কৃমির ওষুধ মনে করানো।", "Free online Deworming Reminder — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Deworming Reminder — जल्द आ रहा है।"],
["Vet Visit Planner", "ডাক্তার দেখানো পরিকল্পনা।", "Free online Vet Visit Planner — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Vet Visit Planner — जल्द आ रहा है।"],
["Pet Name Generator", "নাম বানানো।", "Free online Pet Name Generator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Pet Name Generator — जल्द आ रहा है।"],
["Dog Breed Finder", "জাত খোঁজা।", "Free online Dog Breed Finder — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Dog Breed Finder — जल्द आ रहा है।"],
["Cat Breed Finder", "জাত খোঁজা।", "Free online Cat Breed Finder — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Cat Breed Finder — जल्द आ रहा है।"],
["Pet Photo Editor", "ছবি সাজানো।", "Free online Pet Photo Editor — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Pet Photo Editor — जल्द आ रहा है।"],
["Pet Birthday Card", "জন্মদিনের কার্ড।", "Free online Pet Birthday Card — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Pet Birthday Card — जल्द आ रहा है।"],
["Lost Pet Poster", "হারানো পোষা পোস্টার।", "Free online Lost Pet Poster — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Lost Pet Poster — जल्द आ रहा है।"],
["Pet ID Tag Maker", "পরিচয় ট্যাগ।", "Free online Pet ID Tag Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Pet ID Tag Maker — जल्द आ रहा है।"],
["Training Planner", "প্রশিক্ষণ পরিকল্পনা।", "Free online Training Planner — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Training Planner — जल्द आ रहा है।"],
["Walk Tracker", "হাঁটার হিসাব।", "Free online Walk Tracker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Walk Tracker — जल्द आ रहा है।"],
["Feeding Schedule", "খাওয়ানোর সূচি।", "Free online Feeding Schedule — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Feeding Schedule — जल्द आ रहा है।"],
["Grooming Planner", "সাজানোর পরিকল্পনা।", "Free online Grooming Planner — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Grooming Planner — जल्द आ रहा है।"],
["Pet Expense Tracker", "খরচ হিসাব।", "Free online Pet Expense Tracker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Pet Expense Tracker — जल्द आ रहा है।"],
["Pet Insurance Calculator", "বীমা হিসাব।", "Free online Pet Insurance Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Pet Insurance Calculator — जल्द आ रहा है।"],
["Aquarium Calculator", "অ্যাকোয়ারিয়াম হিসাব।", "Free online Aquarium Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Aquarium Calculator — जल्द आ रहा है।"],
["Fish Tank Volume", "ট্যাংকের আয়তন।", "Free online Fish Tank Volume — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Fish Tank Volume — जल्द आ रहा है।"],
["Bird Cage Size Guide", "খাঁচার মাপ।", "Free online Bird Cage Size Guide — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Bird Cage Size Guide — जल्द आ रहा है।"],
["Rabbit Care Guide", "খরগোশ যত্ন।", "Free online Rabbit Care Guide — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Rabbit Care Guide — जल्द आ रहा है।"],
["Hamster Care Guide", "হ্যামস্টার যত্ন।", "Free online Hamster Care Guide — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Hamster Care Guide — जल्द आ रहा है।"],
["Turtle Care Guide", "কচ্ছপ যত্ন।", "Free online Turtle Care Guide — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Turtle Care Guide — जल्द आ रहा है।"],
["Horse Feed Calculator", "ঘোড়ার খাদ্য।", "Free online Horse Feed Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Horse Feed Calculator — जल्द आ रहा है।"],
["Cow Feed Calculator", "গরুর খাদ্য।", "Free online Cow Feed Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Cow Feed Calculator — जल्द आ रहा है।"],
["Goat Feed Calculator", "ছাগলের খাদ্য।", "Free online Goat Feed Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Goat Feed Calculator — जल्द आ रहा है।"],
["Chicken Feed Calculator", "মুরগির খাদ্য।", "Free online Chicken Feed Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Chicken Feed Calculator — जल्द आ रहा है।"],
["Pet Symptom Checker", "উপসর্গ যাচাই।", "Free online Pet Symptom Checker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Pet Symptom Checker — जल्द आ रहा है।", "ai"],
["Pet First Aid Guide", "প্রাথমিক চিকিৎসা।", "Free online Pet First Aid Guide — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Pet First Aid Guide — जल्द आ रहा है।"],
["Pet Adoption Form", "দত্তক ফর্ম।", "Free online Pet Adoption Form — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Pet Adoption Form — जल्द आ रहा है।"],
["Pet Sitting Planner", "দেখাশোনা পরিকল্পনা।", "Free online Pet Sitting Planner — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Pet Sitting Planner — जल्द आ रहा है।"],
["Travel with Pet Planner", "ভ্রমণ পরিকল্পনা।", "Free online Travel with Pet Planner — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Travel with Pet Planner — जल्द आ रहा है।"],
["Pet Friendly Hotel Finder", "হোটেল খোঁজা।", "Free online Pet Friendly Hotel Finder — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Pet Friendly Hotel Finder — जल्द आ रहा है।"],
["Dog Park Finder", "পার্ক খোঁজা।", "Free online Dog Park Finder — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Dog Park Finder — जल्द आ रहा है।"],
["Vet Finder", "ডাক্তার খোঁজা।", "Free online Vet Finder — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Vet Finder — जल्द आ रहा है।"],
["Pet Store Finder", "দোকান খোঁজা।", "Free online Pet Store Finder — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Pet Store Finder — जल्द आ रहा है।"],
["Pet Toy Maker", "খেলনা বানানো।", "Free online Pet Toy Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Pet Toy Maker — जल्द आ रहा है।"],
["DIY Pet Bed Guide", "বিছানা বানানো।", "Free online DIY Pet Bed Guide — coming soon on ClipForge.", "मुफ़्त ऑनलाइन DIY Pet Bed Guide — जल्द आ रहा है।"],
["Pet Costume Preview", "পোশাক দেখা।", "Free online Pet Costume Preview — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Pet Costume Preview — जल्द आ रहा है।"],
["Pet Meme Maker", "মিম বানানো।", "Free online Pet Meme Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Pet Meme Maker — जल्द आ रहा है।"],
["Pet Sticker Maker", "স্টিকার বানানো।", "Free online Pet Sticker Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Pet Sticker Maker — जल्द आ रहा है।"],
["Pet Avatar Maker", "অ্যাভাটার বানানো।", "Free online Pet Avatar Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Pet Avatar Maker — जल्द आ रहा है।"],
["Pet Collage Maker", "কোলাজ বানানো।", "Free online Pet Collage Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Pet Collage Maker — जल्द आ रहा है।"],
["Pet Video Maker", "ভিডিও বানানো।", "Free online Pet Video Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Pet Video Maker — जल्द आ रहा है।"],
["Pet Memorial Maker", "স্মৃতি বানানো।", "Free online Pet Memorial Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Pet Memorial Maker — जल्द आ रहा है।"]]},
{id:"environment",tools:[
["Rain Predictor", "বৃষ্টির অনুমান।", "Free online Rain Predictor — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Rain Predictor — जल्द आ रहा है।"],
["Humidity Checker", "আর্দ্রতা যাচাই।", "Free online Humidity Checker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Humidity Checker — जल्द आ रहा है।"],
["Wind Speed Calculator", "বাতাসের গতি।", "Free online Wind Speed Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Wind Speed Calculator — जल्द आ रहा है।"],
["Air Quality Checker", "বাতাসের মান।", "Free online Air Quality Checker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Air Quality Checker — जल्द आ रहा है।", "ai"],
["Pollution Tracker", "দূষণ হিসাব।", "Free online Pollution Tracker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Pollution Tracker — जल्द आ रहा है।"],
["Carbon Footprint Calculator", "কার্বন হিসাব।", "Free online Carbon Footprint Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Carbon Footprint Calculator — जल्द आ रहा है।"],
["Energy Saving Calculator", "শক্তি সাশ্রয়।", "Free online Energy Saving Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Energy Saving Calculator — जल्द आ रहा है।"],
["Water Usage Calculator", "পানির ব্যবহার।", "Free online Water Usage Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Water Usage Calculator — जल्द आ रहा है।"],
["Rainwater Harvesting Calculator", "বৃষ্টির পানি সংগ্রহ।", "Free online Rainwater Harvesting Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Rainwater Harvesting Calculator — जल्द आ रहा है।"],
["Tree Planting Planner", "গাছ লাগানো পরিকল্পনা।", "Free online Tree Planting Planner — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Tree Planting Planner — जल्द आ रहा है।"],
["Carbon Offset Calculator", "কার্বন পূরণ।", "Free online Carbon Offset Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Carbon Offset Calculator — जल्द आ रहा है।"],
["Recycling Guide", "পুনর্ব্যবহার নির্দেশিকা।", "Free online Recycling Guide — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Recycling Guide — जल्द आ रहा है।"],
["Waste Segregation Guide", "বর্জ্য আলাদা করা।", "Free online Waste Segregation Guide — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Waste Segregation Guide — जल्द आ रहा है।"],
["Compost Calculator", "কম্পোস্ট হিসাব।", "Free online Compost Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Compost Calculator — जल्द आ रहा है।"],
["Plant Watering Reminder", "পানি দেওয়া মনে করানো।", "Free online Plant Watering Reminder — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Plant Watering Reminder — जल्द आ रहा है।"],
["Tide Calculator", "জোয়ার-ভাটা।", "Free online Tide Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Tide Calculator — जल्द आ रहा है।"],
["Season Calendar", "ঋতুর ক্যালেন্ডার।", "Free online Season Calendar — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Season Calendar — जल्द आ रहा है।"],
["Climate Zone Finder", "জলবায়ু অঞ্চল।", "Free online Climate Zone Finder — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Climate Zone Finder — जल्द आ रहा है।"],
["Earthquake Tracker", "ভূমিকম্প হিসাব।", "Free online Earthquake Tracker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Earthquake Tracker — जल्द आ रहा है।"],
["Flood Risk Checker", "বন্যার ঝুঁকি।", "Free online Flood Risk Checker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Flood Risk Checker — जल्द आ रहा है।"],
["Cyclone Tracker", "ঘূর্ণিঝড় হিসাব।", "Free online Cyclone Tracker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Cyclone Tracker — जल्द आ रहा है।"],
["Heat Index Calculator", "তাপ সূচক।", "Free online Heat Index Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Heat Index Calculator — जल्द आ रहा है।"],
["Wind Chill Calculator", "বাতাসের ঠান্ডা।", "Free online Wind Chill Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Wind Chill Calculator — जल्द आ रहा है।"],
["Dew Point Calculator", "শিশির বিন্দু।", "Free online Dew Point Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Dew Point Calculator — जल्द आ रहा है।"],
["Pressure Converter", "চাপ বদল।", "Free online Pressure Converter — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Pressure Converter — जल्द आ रहा है।"],
["Area Calculator", "ক্ষেত্রফল হিসাব।", "Free online Area Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Area Calculator — जल्द आ रहा है।"],
["Volume Calculator", "আয়তন হিসাব।", "Free online Volume Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Volume Calculator — जल्द आ रहा है।"],
["Density Calculator", "ঘনত্ব হিসাব।", "Free online Density Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Density Calculator — जल्द आ रहा है।"],
["Speed Converter", "গতি বদল।", "Free online Speed Converter — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Speed Converter — जल्द आ रहा है।"],
["Energy Converter", "শক্তি বদল।", "Free online Energy Converter — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Energy Converter — जल्द आ रहा है।"],
["Power Calculator", "ক্ষমতা হিসাব।", "Free online Power Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Power Calculator — जल्द आ रहा है।"],
["Fuel Efficiency Calculator", "জ্বালানি দক্ষতা।", "Free online Fuel Efficiency Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Fuel Efficiency Calculator — जल्द आ रहा है।"],
["EV Savings Calculator", "বৈদ্যুতিক গাড়ি সাশ্রয়।", "Free online EV Savings Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन EV Savings Calculator — जल्द आ रहा है।"],
["LED Savings Calculator", "LED সাশ্রয়।", "Free online LED Savings Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन LED Savings Calculator — जल्द आ रहा है।"],
["AC Energy Calculator", "এসি শক্তি।", "Free online AC Energy Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन AC Energy Calculator — जल्द आ रहा है।"],
["Fridge Energy Calculator", "ফ্রিজ শক্তি।", "Free online Fridge Energy Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Fridge Energy Calculator — जल्द आ रहा है।"],
["Washing Machine Calculator", "ওয়াশিং মেশিন।", "Free online Washing Machine Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Washing Machine Calculator — जल्द आ रहा है।"],
["Water Heater Calculator", "পানি গরম।", "Free online Water Heater Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Water Heater Calculator — जल्द आ रहा है।"],
["Green Home Planner", "সবুজ বাড়ি।", "Free online Green Home Planner — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Green Home Planner — जल्द आ रहा है।"],
["Eco Score Calculator", "পরিবেশ স্কোর।", "Free online Eco Score Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Eco Score Calculator — जल्द आ रहा है।"]]},
{id:"legal",tools:[
["Rent Agreement Maker", "ভাড়া চুক্তি।", "Free online Rent Agreement Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Rent Agreement Maker — जल्द आ रहा है।"],
["Sale Deed Maker", "বিক্রয় দলিল।", "Free online Sale Deed Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Sale Deed Maker — जल्द आ रहा है।"],
["Gift Deed Maker", "দানপত্র।", "Free online Gift Deed Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Gift Deed Maker — जल्द आ रहा है।"],
["Will Maker", "উইল বানানো।", "Free online Will Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Will Maker — जल्द आ रहा है।"],
["Power of Attorney Maker", "পাওয়ার অব অ্যাটর্নি।", "Free online Power of Attorney Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Power of Attorney Maker — जल्द आ रहा है।"],
["Affidavit Maker", "হলফনামা।", "Free online Affidavit Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Affidavit Maker — जल्द आ रहा है।"],
["Complaint Letter Writer", "অভিযোগ পত্র।", "Free online Complaint Letter Writer — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Complaint Letter Writer — जल्द आ रहा है।"],
["Legal Notice Maker", "আইনি নোটিশ।", "Free online Legal Notice Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Legal Notice Maker — जल्द आ रहा है।"],
["RTI Application Maker", "তথ্য অধিকার আবেদন।", "Free online RTI Application Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन RTI Application Maker — जल्द आ रहा है।"],
["FIR Draft Maker", "এফআইআর খসড়া।", "Free online FIR Draft Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन FIR Draft Maker — जल्द आ रहा है।"],
["Police Complaint Maker", "থানায় অভিযোগ।", "Free online Police Complaint Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Police Complaint Maker — जल्द आ रहा है।"],
["Consumer Complaint Maker", "ভোক্তা অভিযোগ।", "Free online Consumer Complaint Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Consumer Complaint Maker — जल्द आ रहा है।"],
["Court Fee Calculator", "আদালত ফি।", "Free online Court Fee Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Court Fee Calculator — जल्द आ रहा है।"],
["Deadline Calculator", "সময়সীমা হিসাব।", "Free online Deadline Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Deadline Calculator — जल्द आ रहा है।"],
["Compensation Calculator", "ক্ষতিপূরণ হিসাব।", "Free online Compensation Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Compensation Calculator — जल्द आ रहा है।"],
["Maintenance Calculator", "ভরণপোষণ হিসাব।", "Free online Maintenance Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Maintenance Calculator — जल्द आ रहा है।"],
["Alimony Calculator", "খোরপোশ হিসাব।", "Free online Alimony Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Alimony Calculator — जल्द आ रहा है।"],
["Property Share Calculator", "সম্পত্তি ভাগ।", "Free online Property Share Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Property Share Calculator — जल्द आ रहा है।"],
["Inheritance Calculator", "উত্তরাধিকার হিসাব।", "Free online Inheritance Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Inheritance Calculator — जल्द आ रहा है।"],
["Document Scanner", "নথি স্ক্যান।", "Free online Document Scanner — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Document Scanner — जल्द आ रहा है।"],
["PDF Editor", "PDF সম্পাদনা।", "Free online PDF Editor — coming soon on ClipForge.", "मुफ़्त ऑनलाइन PDF Editor — जल्द आ रहा है।"],
["PDF Merger", "PDF জোড়া।", "Free online PDF Merger — coming soon on ClipForge.", "मुफ़्त ऑनलाइन PDF Merger — जल्द आ रहा है।"],
["PDF Splitter", "PDF কাটা।", "Free online PDF Splitter — coming soon on ClipForge.", "मुफ़्त ऑनलाइन PDF Splitter — जल्द आ रहा है।"],
["PDF to Word", "বদলানো।", "Free online PDF to Word — coming soon on ClipForge.", "मुफ़्त ऑनलाइन PDF to Word — जल्द आ रहा है।"],
["Word to PDF", "বদলানো।", "Free online Word to PDF — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Word to PDF — जल्द आ रहा है।"],
["Document Translator", "নথি অনুবাদ।", "Free online Document Translator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Document Translator — जल्द आ रहा है।", "ai"],
["Form Filler", "ফর্ম পূরণ।", "Free online Form Filler — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Form Filler — जल्द आ रहा है।"],
["Character Certificate Maker", "চরিত্র সনদ।", "Free online Character Certificate Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Character Certificate Maker — जल्द आ रहा है।"],
["Income Certificate Guide", "আয় সনদ।", "Free online Income Certificate Guide — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Income Certificate Guide — जल्द आ रहा है।"],
["Residence Certificate Guide", "বাসস্থান সনদ।", "Free online Residence Certificate Guide — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Residence Certificate Guide — जल्द आ रहा है।"],
["Birth Certificate Guide", "জন্ম সনদ।", "Free online Birth Certificate Guide — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Birth Certificate Guide — जल्द आ रहा है।"],
["Death Certificate Guide", "মৃত্যু সনদ।", "Free online Death Certificate Guide — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Death Certificate Guide — जल्द आ रहा है।"]]},
{id:"photography",tools:[
["Photo Editor", "ছবি সম্পাদনা।", "Free online Photo Editor — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Photo Editor — जल्द आ रहा है।"],
["Portrait Mode Maker", "পোর্ট্রেট মোড।", "Free online Portrait Mode Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Portrait Mode Maker — जल्द आ रहा है।"],
["Bokeh Effect Maker", "বোকেহ ইফেক্ট।", "Free online Bokeh Effect Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Bokeh Effect Maker — जल्द आ रहा है।"],
["HDR Photo Maker", "HDR ছবি।", "Free online HDR Photo Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन HDR Photo Maker — जल्द आ रहा है।"],
["Panorama Maker", "প্যানোরামা।", "Free online Panorama Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Panorama Maker — जल्द आ रहा है।"],
["Vintage Photo Maker", "পুরনো স্টাইল।", "Free online Vintage Photo Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Vintage Photo Maker — जल्द आ रहा है।"],
["Black and White Converter", "সাদা-কালো।", "Free online Black and White Converter — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Black and White Converter — जल्द आ रहा है।"],
["Sepia Effect", "সেপিয়া ইফেক্ট।", "Free online Sepia Effect — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Sepia Effect — जल्द आ रहा है।"],
["Color Splash Maker", "রঙের ছোঁয়া।", "Free online Color Splash Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Color Splash Maker — जल्द आ रहा है।"],
["Tilt Shift Maker", "মিনিয়েচার লুক।", "Free online Tilt Shift Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Tilt Shift Maker — जल्द आ रहा है।"],
["Double Exposure Maker", "দ্বৈত ছবি।", "Free online Double Exposure Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Double Exposure Maker — जल्द आ रहा है।"],
["Photo Blender", "ছবি মেশানো।", "Free online Photo Blender — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Photo Blender — जल्द आ रहा है।"],
["Face Retouch", "মুখ সাজানো।", "Free online Face Retouch — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Face Retouch — जल्द आ रहा है।", "ai"],
["Red Eye Remover", "লাল চোখ সরানো।", "Free online Red Eye Remover — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Red Eye Remover — जल्द आ रहा है।"],
["Exposure Calculator", "এক্সপোজার হিসাব।", "Free online Exposure Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Exposure Calculator — जल्द आ रहा है।"],
["Depth of Field Calculator", "ফোকাস গভীরতা।", "Free online Depth of Field Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Depth of Field Calculator — जल्द आ रहा है।"],
["Shutter Speed Calculator", "শাটার গতি।", "Free online Shutter Speed Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Shutter Speed Calculator — जल्द आ रहा है।"],
["Aperture Calculator", "অ্যাপারচার হিসাব।", "Free online Aperture Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Aperture Calculator — जल्द आ रहा है।"],
["ISO Guide", "ISO নির্দেশিকা।", "Free online ISO Guide — coming soon on ClipForge.", "मुफ़्त ऑनलाइन ISO Guide — जल्द आ रहा है।"],
["Golden Hour Calculator", "সোনালি সময়।", "Free online Golden Hour Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Golden Hour Calculator — जल्द आ रहा है।"],
["Blue Hour Calculator", "নীল সময়।", "Free online Blue Hour Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Blue Hour Calculator — जल्द आ रहा है।"],
["Sun Position Calculator", "সূর্যের অবস্থান।", "Free online Sun Position Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Sun Position Calculator — जल्द आ रहा है।"],
["EXIF Viewer", "ছবির তথ্য।", "Free online EXIF Viewer — coming soon on ClipForge.", "मुफ़्त ऑनलाइन EXIF Viewer — जल्द आ रहा है।"],
["Metadata Editor", "তথ্য সম্পাদনা।", "Free online Metadata Editor — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Metadata Editor — जल्द आ रहा है।"],
["Stop Motion Maker", "স্টপ মোশন।", "Free online Stop Motion Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Stop Motion Maker — जल्द आ रहा है।"],
["Light Painting Guide", "আলোর ছবি।", "Free online Light Painting Guide — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Light Painting Guide — जल्द आ रहा है।"],
["Composition Guide", "গঠন নির্দেশিকা।", "Free online Composition Guide — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Composition Guide — जल्द आ रहा है।"]]},
{id:"ecommerce",tools:[
["Product Description Generator", "বিবরণ বানানো।", "Free online Product Description Generator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Product Description Generator — जल्द आ रहा है।"],
["Price Calculator", "দাম হিসাব।", "Free online Price Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Price Calculator — जल्द आ रहा है।"],
["Shipping Cost Calculator", "পাঠানোর খরচ।", "Free online Shipping Cost Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Shipping Cost Calculator — जल्द आ रहा है।"],
["COD Calculator", "ক্যাশ অন ডেলিভারি।", "Free online COD Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन COD Calculator — जल्द आ रहा है।"],
["Offer Banner Maker", "অফার ব্যানার।", "Free online Offer Banner Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Offer Banner Maker — जल्द आ रहा है।"],
["Sale Poster Maker", "বিক্রির পোস্টার।", "Free online Sale Poster Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Sale Poster Maker — जल्द आ रहा है।"],
["Social Media Post Maker", "সোশ্যাল পোস্ট।", "Free online Social Media Post Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Social Media Post Maker — जल्द आ रहा है।"],
["Product Video Maker", "পণ্যের ভিডিও।", "Free online Product Video Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Product Video Maker — जल्द आ रहा है।"],
["Unboxing Video Editor", "আনবক্সিং ভিডিও।", "Free online Unboxing Video Editor — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Unboxing Video Editor — जल्द आ रहा है।"],
["Review Card Maker", "মতামত কার্ড।", "Free online Review Card Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Review Card Maker — जल्द आ रहा है।"],
["Packing Slip Maker", "প্যাকিং স্লিপ।", "Free online Packing Slip Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Packing Slip Maker — जल्द आ रहा है।"],
["Stock Alert", "মজুত সতর্কতা।", "Free online Stock Alert — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Stock Alert — जल्द आ रहा है।"],
["Order Tracker", "অর্ডার হিসাব।", "Free online Order Tracker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Order Tracker — जल्द आ रहा है।"],
["Customer List Maker", "ক্রেতা তালিকা।", "Free online Customer List Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Customer List Maker — जल्द आ रहा है।"],
["Sales Tracker", "বিক্রি হিসাব।", "Free online Sales Tracker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Sales Tracker — जल्द आ रहा है।"],
["Daily Sales Report", "দৈনিক বিক্রি।", "Free online Daily Sales Report — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Daily Sales Report — जल्द आ रहा है।"],
["Monthly Report Maker", "মাসিক রিপোর্ট।", "Free online Monthly Report Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Monthly Report Maker — जल्द आ रहा है।"],
["Ad Budget Calculator", "বিজ্ঞাপন বাজেট।", "Free online Ad Budget Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Ad Budget Calculator — जल्द आ रहा है।"],
["Conversion Rate Calculator", "রূপান্তর হার।", "Free online Conversion Rate Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Conversion Rate Calculator — जल्द आ रहा है।"],
["Cart Abandonment Calculator", "কার্ট ছাড়ার হার।", "Free online Cart Abandonment Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Cart Abandonment Calculator — जल्द आ रहा है।"],
["Average Order Value", "গড় অর্ডার মূল্য।", "Free online Average Order Value — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Average Order Value — जल्द आ रहा है।"],
["Customer Lifetime Value", "ক্রেতার মূল্য।", "Free online Customer Lifetime Value — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Customer Lifetime Value — जल्द आ रहा है।"],
["Shop Name Generator", "দোকানের নাম।", "Free online Shop Name Generator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Shop Name Generator — जल्द आ रहा है।"],
["Coupon Maker", "কুপন বানানো।", "Free online Coupon Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Coupon Maker — जल्द आ रहा है।"],
["Gift Card Maker", "উপহার কার্ড।", "Free online Gift Card Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Gift Card Maker — जल्द आ रहा है।"],
["Loyalty Card Maker", "আনুগত্য কার্ড।", "Free online Loyalty Card Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Loyalty Card Maker — जल्द आ रहा है।"],
["Feedback Form Maker", "মতামত ফর্ম।", "Free online Feedback Form Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Feedback Form Maker — जल्द आ रहा है।"],
["WhatsApp Catalog Maker", "হোয়াটসঅ্যাপ ক্যাটালগ।", "Free online WhatsApp Catalog Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन WhatsApp Catalog Maker — जल्द आ रहा है।"]]},
{id:"seo",tools:[
["Keyword Generator", "কীওয়ার্ড বানানো।", "Free online Keyword Generator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Keyword Generator — जल्द आ रहा है।"],
["Keyword Density Checker", "ঘনত্ব যাচাই।", "Free online Keyword Density Checker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Keyword Density Checker — जल्द आ रहा है।"],
["Meta Title Generator", "মেটা শিরোনাম।", "Free online Meta Title Generator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Meta Title Generator — जल्द आ रहा है।"],
["Meta Description Generator", "মেটা বর্ণনা।", "Free online Meta Description Generator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Meta Description Generator — जल्द आ रहा है।"],
["OG Tag Generator", "OG ট্যাগ।", "Free online OG Tag Generator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन OG Tag Generator — जल्द आ रहा है।"],
["Schema Generator", "স্কিমা বানানো।", "Free online Schema Generator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Schema Generator — जल्द आ रहा है।"],
["FAQ Schema Generator", "FAQ স্কিমা।", "Free online FAQ Schema Generator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन FAQ Schema Generator — जल्द आ रहा है।"],
["Breadcrumb Schema", "ব্রেডক্রাম্ব স্কিমা।", "Free online Breadcrumb Schema — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Breadcrumb Schema — जल्द आ रहा है।"],
["UTM Builder", "UTM লিংক।", "Free online UTM Builder — coming soon on ClipForge.", "मुफ़्त ऑनलाइन UTM Builder — जल्द आ रहा है।"],
["Backlink Checker", "ব্যাকলিংক যাচাই।", "Free online Backlink Checker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Backlink Checker — जल्द आ रहा है।"],
["Domain Age Checker", "ডোমেইন বয়স।", "Free online Domain Age Checker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Domain Age Checker — जल्द आ रहा है।"],
["Website Speed Checker", "ওয়েবসাইট গতি।", "Free online Website Speed Checker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Website Speed Checker — जल्द आ रहा है।"],
["Mobile Friendly Checker", "মোবাইল যাচাই।", "Free online Mobile Friendly Checker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Mobile Friendly Checker — जल्द आ रहा है।"],
["Readability Checker", "পাঠযোগ্যতা।", "Free online Readability Checker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Readability Checker — जल्द आ रहा है।"],
["Title Case Converter", "শিরোনাম হরফ।", "Free online Title Case Converter — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Title Case Converter — जल्द आ रहा है।"],
["Ad Copy Generator", "বিজ্ঞাপন লেখা।", "Free online Ad Copy Generator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Ad Copy Generator — जल्द आ रहा है।"],
["Email Subject Generator", "ইমেইল বিষয়।", "Free online Email Subject Generator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Email Subject Generator — जल्द आ रहा है।"],
["Blog Title Generator", "ব্লগ শিরোনাম।", "Free online Blog Title Generator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Blog Title Generator — जल्द आ रहा है।"],
["Color Palette Generator", "রঙের সেট।", "Free online Color Palette Generator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Color Palette Generator — जल्द आ रहा है।"],
["Font Pairing Finder", "ফন্ট মেলানো।", "Free online Font Pairing Finder — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Font Pairing Finder — जल्द आ रहा है।"],
["CTR Calculator", "ক্লিক হার।", "Free online CTR Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन CTR Calculator — जल्द आ रहा है।"],
["CPC Calculator", "ক্লিক খরচ।", "Free online CPC Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन CPC Calculator — जल्द आ रहा है।"],
["ROAS Calculator", "বিজ্ঞাপন ফল।", "Free online ROAS Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन ROAS Calculator — जल्द आ रहा है।"],
["Follower Growth Calculator", "অনুসারী বৃদ্ধি।", "Free online Follower Growth Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Follower Growth Calculator — जल्द आ रहा है।"],
["Campaign Planner", "প্রচারণা পরিকল্পনা।", "Free online Campaign Planner — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Campaign Planner — जल्द आ रहा है।"],
["Content Calendar Maker", "কনটেন্ট ক্যালেন্ডার।", "Free online Content Calendar Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Content Calendar Maker — जल्द आ रहा है।"],
["Competitor Analyzer", "প্রতিযোগী বিশ্লেষণ।", "Free online Competitor Analyzer — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Competitor Analyzer — जल्द आ रहा है।", "ai"]]},
{id:"parenting",tools:[
["Baby Growth Tracker", "বৃদ্ধি হিসাব।", "Free online Baby Growth Tracker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Baby Growth Tracker — जल्द आ रहा है।"],
["Height Predictor", "উচ্চতা অনুমান।", "Free online Height Predictor — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Height Predictor — जल्द आ रहा है।"],
["Feeding Tracker", "খাওয়ানো হিসাব।", "Free online Feeding Tracker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Feeding Tracker — जल्द आ रहा है।"],
["Sleep Tracker", "ঘুম হিসাব।", "Free online Sleep Tracker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Sleep Tracker — जल्द आ रहा है।"],
["Diaper Tracker", "ডায়াপার হিসাব।", "Free online Diaper Tracker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Diaper Tracker — जल्द आ रहा है।"],
["Fever Guide", "জ্বর নির্দেশিকা।", "Free online Fever Guide — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Fever Guide — जल्द आ रहा है।"],
["Teething Guide", "দাঁত ওঠা নির্দেশিকা।", "Free online Teething Guide — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Teething Guide — जल्द आ रहा है।"],
["Milestone Tracker", "ধাপ হিসাব।", "Free online Milestone Tracker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Milestone Tracker — जल्द आ रहा है।"],
["First Words Tracker", "প্রথম কথা।", "Free online First Words Tracker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन First Words Tracker — जल्द आ रहा है।"],
["Baby Photo Album", "ছবির অ্যালবাম।", "Free online Baby Photo Album — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Baby Photo Album — जल्द आ रहा है।"],
["Baby Collage Maker", "কোলাজ।", "Free online Baby Collage Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Baby Collage Maker — जल्द आ रहा है।"],
["Birth Announcement Maker", "জন্ম ঘোষণা।", "Free online Birth Announcement Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Birth Announcement Maker — जल्द आ रहा है।"],
["Birthday Card Maker", "জন্মদিনের কার্ড।", "Free online Birthday Card Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Birthday Card Maker — जल्द आ रहा है।"],
["School Admission Calculator", "ভর্তি বয়স।", "Free online School Admission Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन School Admission Calculator — जल्द आ रहा है।"],
["Height Chart Maker", "উচ্চতা চার্ট।", "Free online Height Chart Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Height Chart Maker — जल्द आ रहा है।"],
["Routine Planner", "রুটিন পরিকল্পনা।", "Free online Routine Planner — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Routine Planner — जल्द आ रहा है।"],
["Screen Time Tracker", "স্ক্রিন সময়।", "Free online Screen Time Tracker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Screen Time Tracker — जल्द आ रहा है।"],
["Reading Tracker", "পড়া হিসাব।", "Free online Reading Tracker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Reading Tracker — जल्द आ रहा है।"],
["Homework Planner", "বাড়ির কাজ।", "Free online Homework Planner — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Homework Planner — जल्द आ रहा है।"],
["Study Timer", "পড়ার টাইমার।", "Free online Study Timer — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Study Timer — जल्द आ रहा है।"],
["Alphabet Learner", "বর্ণমালা শেখা।", "Free online Alphabet Learner — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Alphabet Learner — जल्द आ रहा है।"],
["Number Learner", "সংখ্যা শেখা।", "Free online Number Learner — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Number Learner — जल्द आ रहा है।"],
["Memory Book Maker", "স্মৃতির বই।", "Free online Memory Book Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Memory Book Maker — जल्द आ रहा है।"]]},
{id:"diy",tools:[
["Card Maker", "কার্ড বানানো।", "Free online Card Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Card Maker — जल्द आ रहा है।"],
["Gift Box Maker", "উপহার বাক্স।", "Free online Gift Box Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Gift Box Maker — जल्द आ रहा है।"],
["Envelope Maker", "খাম বানানো।", "Free online Envelope Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Envelope Maker — जल्द आ रहा है।"],
["Bookmark Maker", "বুকমার্ক।", "Free online Bookmark Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Bookmark Maker — जल्द आ रहा है।"],
["Tag Maker", "ট্যাগ।", "Free online Tag Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Tag Maker — जल्द आ रहा है।"],
["Collage Maker", "কোলাজ।", "Free online Collage Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Collage Maker — जल्द आ रहा है।"],
["Scrapbook Maker", "স্ক্র্যাপবুক।", "Free online Scrapbook Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Scrapbook Maker — जल्द आ रहा है।"],
["Wall Art Maker", "দেয়াল সাজানো।", "Free online Wall Art Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Wall Art Maker — जल्द आ रहा है।"],
["Cross Stitch Pattern", "ক্রস স্টিচ।", "Free online Cross Stitch Pattern — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Cross Stitch Pattern — जल्द आ रहा है।"],
["Knitting Calculator", "বুনন হিসাব।", "Free online Knitting Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Knitting Calculator — जल्द आ रहा है।"],
["Sewing Pattern Maker", "সেলাই নকশা।", "Free online Sewing Pattern Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Sewing Pattern Maker — जल्द आ रहा है।"],
["Quilt Calculator", "কাঁথা হিসাব।", "Free online Quilt Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Quilt Calculator — जल्द आ रहा है।"],
["Bead Pattern Maker", "পুঁতি নকশা।", "Free online Bead Pattern Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Bead Pattern Maker — जल्द आ रहा है।"],
["Jewelry Designer", "গহনা ডিজাইন।", "Free online Jewelry Designer — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Jewelry Designer — जल्द आ रहा है।"],
["Bracelet Maker", "ব্রেসলেট।", "Free online Bracelet Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Bracelet Maker — जल्द आ रहा है।"],
["Necklace Designer", "হার ডিজাইন।", "Free online Necklace Designer — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Necklace Designer — जल्द आ रहा है।"],
["Candle Making Guide", "মোমবাতি বানানো।", "Free online Candle Making Guide — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Candle Making Guide — जल्द आ रहा है।"],
["Soap Making Guide", "সাবান বানানো।", "Free online Soap Making Guide — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Soap Making Guide — जल्द आ रहा है।"],
["Resin Art Guide", "রেজিন শিল্প।", "Free online Resin Art Guide — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Resin Art Guide — जल्द आ रहा है।"],
["Clay Art Guide", "মাটির কাজ।", "Free online Clay Art Guide — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Clay Art Guide — जल्द आ रहा है।"],
["Pottery Guide", "মৃৎশিল্প।", "Free online Pottery Guide — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Pottery Guide — जल्द आ रहा है।"],
["Woodwork Planner", "কাঠের কাজ।", "Free online Woodwork Planner — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Woodwork Planner — जल्द आ रहा है।"],
["Color Mixer", "রঙ মেশানো।", "Free online Color Mixer — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Color Mixer — जल्द आ रहा है।"],
["Pattern Generator", "নকশা বানানো।", "Free online Pattern Generator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Pattern Generator — जल्द आ रहा है।"],
["Mandala Maker", "মণ্ডল বানানো।", "Free online Mandala Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Mandala Maker — जल्द आ रहा है।"],
["Doodle Pad", "আঁকিবুঁকি।", "Free online Doodle Pad — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Doodle Pad — जल्द आ रहा है।"],
["Sketch Maker", "স্কেচ বানানো।", "Free online Sketch Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Sketch Maker — जल्द आ रहा है।"],
["Hand Lettering Guide", "হাতে লেখা।", "Free online Hand Lettering Guide — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Hand Lettering Guide — जल्द आ रहा है।"],
["Typography Maker", "টাইপোগ্রাফি।", "Free online Typography Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Typography Maker — जल्द आ रहा है।"],
["Icon Maker", "আইকন।", "Free online Icon Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Icon Maker — जल्द आ रहा है।"]]},
{id:"productivity",tools:[
["Focus Timer", "মনোযোগ টাইমার।", "Free online Focus Timer — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Focus Timer — जल्द आ रहा है।"],
["Alarm Clock", "অ্যালার্ম ঘড়ি।", "Free online Alarm Clock — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Alarm Clock — जल्द आ रहा है।"],
["Planner Maker", "পরিকল্পনাকারী।", "Free online Planner Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Planner Maker — जल्द आ रहा है।"],
["Progress Tracker", "অগ্রগতি হিসাব।", "Free online Progress Tracker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Progress Tracker — जल्द आ रहा है।"],
["Note Maker", "নোট বানানো।", "Free online Note Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Note Maker — जल्द आ रहा है।"],
["Sticky Notes", "স্টিকি নোট।", "Free online Sticky Notes — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Sticky Notes — जल्द आ रहा है।"],
["Mind Map Maker", "মাইন্ড ম্যাপ।", "Free online Mind Map Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Mind Map Maker — जल्द आ रहा है।"],
["Flowchart Maker", "ফ্লোচার্ট।", "Free online Flowchart Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Flowchart Maker — जल्द आ रहा है।"],
["Diagram Maker", "চিত্র বানানো।", "Free online Diagram Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Diagram Maker — जल्द आ रहा है।"],
["Whiteboard", "হোয়াইটবোর্ড।", "Free online Whiteboard — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Whiteboard — जल्द आ रहा है।"],
["Agenda Maker", "আলোচ্যসূচি।", "Free online Agenda Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Agenda Maker — जल्द आ रहा है।"],
["Presentation Maker", "প্রেজেন্টেশন।", "Free online Presentation Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Presentation Maker — जल्द आ रहा है।"],
["Slide Maker", "স্লাইড বানানো।", "Free online Slide Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Slide Maker — जल्द आ रहा है।"],
["Chart Maker", "চার্ট বানানো।", "Free online Chart Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Chart Maker — जल्द आ रहा है।"],
["Graph Maker", "গ্রাফ বানানো।", "Free online Graph Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Graph Maker — जल्द आ रहा है।"],
["Table Maker", "টেবিল বানানো।", "Free online Table Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Table Maker — जल्द आ रहा है।"],
["Spreadsheet Maker", "স্প্রেডশিট।", "Free online Spreadsheet Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Spreadsheet Maker — जल्द आ रहा है।"],
["Password Manager Guide", "পাসওয়ার্ড ব্যবস্থাপনা।", "Free online Password Manager Guide — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Password Manager Guide — जल्द आ रहा है।"],
["File Converter", "ফাইল বদল।", "Free online File Converter — coming soon on ClipForge.", "मुफ़्त ऑनलाइन File Converter — जल्द आ रहा है।"],
["OCR Tool", "ছবি থেকে লেখা।", "Free online OCR Tool — coming soon on ClipForge.", "मुफ़्त ऑनलाइन OCR Tool — जल्द आ रहा है।"],
["Spell Checker", "বানান যাচাই।", "Free online Spell Checker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Spell Checker — जल्द आ रहा है।"],
["Reading Time Calculator", "পড়ার সময়।", "Free online Reading Time Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Reading Time Calculator — जल्द आ रहा है।"]]},
{id:"entertainment",tools:[
["Comic Maker", "কমিকস।", "Free online Comic Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Comic Maker — जल्द आ रहा है।"],
["Joke Generator", "কৌতুক।", "Free online Joke Generator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Joke Generator — जल्द आ रहा है।"],
["Shayari Generator", "শায়েরি।", "Free online Shayari Generator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Shayari Generator — जल्द आ रहा है।"],
["Song Generator", "গান।", "Free online Song Generator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Song Generator — जल्द आ रहा है।"],
["Rap Generator", "র‍্যাপ।", "Free online Rap Generator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Rap Generator — जल्द आ रहा है।"],
["Nickname Generator", "ডাকনাম।", "Free online Nickname Generator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Nickname Generator — जल्द आ रहा है।"],
["Lottery Number Generator", "লটারি সংখ্যা।", "Free online Lottery Number Generator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Lottery Number Generator — जल्द आ रहा है।"],
["Love Calculator", "প্রেম হিসাব।", "Free online Love Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Love Calculator — जल्द आ रहा है।"],
["Friendship Calculator", "বন্ধুত্ব হিসাব।", "Free online Friendship Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Friendship Calculator — जल्द आ रहा है।"],
["Personality Test", "ব্যক্তিত্ব যাচাই।", "Free online Personality Test — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Personality Test — जल्द आ रहा है।"],
["IQ Test", "বুদ্ধি যাচাই।", "Free online IQ Test — coming soon on ClipForge.", "मुफ़्त ऑनलाइन IQ Test — जल्द आ रहा है।"],
["Trivia Generator", "সাধারণ জ্ঞান।", "Free online Trivia Generator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Trivia Generator — जल्द आ रहा है।"],
["Chess Puzzle", "দাবার ধাঁধা।", "Free online Chess Puzzle — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Chess Puzzle — जल्द आ रहा है।"],
["Reaction Test", "প্রতিক্রিয়া যাচাই।", "Free online Reaction Test — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Reaction Test — जल्द आ रहा है।"],
["Color Game", "রঙের খেলা।", "Free online Color Game — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Color Game — जल्द आ रहा है।"],
["Drawing Game", "আঁকার খেলা।", "Free online Drawing Game — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Drawing Game — जल्द आ रहा है।"],
["Music Maker", "সংগীত বানানো।", "Free online Music Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Music Maker — जल्द आ रहा है।"],
["Gender Swap Filter", "লিঙ্গ বদল ফিল্টার।", "Free online Gender Swap Filter — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Gender Swap Filter — जल्द आ रहा है।", "ai"],
["Cartoon Filter", "কার্টুন ফিল্টার।", "Free online Cartoon Filter — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Cartoon Filter — जल्द आ रहा है।"]]},
{id:"language",tools:[
["Bangla to English Translator", "বাংলা থেকে ইংরেজি।", "Free online Bangla to English Translator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Bangla to English Translator — जल्द आ रहा है।", "ai"],
["English to Bangla Translator", "ইংরেজি থেকে বাংলা।", "Free online English to Bangla Translator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन English to Bangla Translator — जल्द आ रहा है।", "ai"],
["Hindi to Bangla Translator", "হিন্দি থেকে বাংলা।", "Free online Hindi to Bangla Translator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Hindi to Bangla Translator — जल्द आ रहा है।", "ai"],
["Urdu Translator", "উর্দু অনুবাদ।", "Free online Urdu Translator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Urdu Translator — जल्द आ रहा है।", "ai"],
["Arabic Translator", "আরবি অনুবাদ।", "Free online Arabic Translator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Arabic Translator — जल्द आ रहा है।", "ai"],
["Unicode to Bijoy Converter", "ইউনিকোড থেকে বিজয়।", "Free online Unicode to Bijoy Converter — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Unicode to Bijoy Converter — जल्द आ रहा है।"],
["Bangla Keyboard", "বাংলা কিবোর্ড।", "Free online Bangla Keyboard — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Bangla Keyboard — जल्द आ रहा है।"],
["Hindi Keyboard", "হিন্দি কিবোর্ড।", "Free online Hindi Keyboard — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Hindi Keyboard — जल्द आ रहा है।"],
["Arabic Keyboard", "আরবি কিবোর্ড।", "Free online Arabic Keyboard — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Arabic Keyboard — जल्द आ रहा है।"],
["Bangla Dictionary", "বাংলা অভিধান।", "Free online Bangla Dictionary — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Bangla Dictionary — जल्द आ रहा है।"],
["English Dictionary", "ইংরেজি অভিধান।", "Free online English Dictionary — coming soon on ClipForge.", "मुफ़्त ऑनलाइन English Dictionary — जल्द आ रहा है।"],
["Synonym Finder", "সমার্থক শব্দ।", "Free online Synonym Finder — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Synonym Finder — जल्द आ रहा है।"],
["Antonym Finder", "বিপরীত শব্দ।", "Free online Antonym Finder — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Antonym Finder — जल्द आ रहा है।"],
["Word of the Day", "দিনের শব্দ।", "Free online Word of the Day — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Word of the Day — जल्द आ रहा है।"],
["Idiom Finder", "বাগধারা।", "Free online Idiom Finder — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Idiom Finder — जल्द आ रहा है।"],
["Proverb Collection", "প্রবাদ সংগ্রহ।", "Free online Proverb Collection — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Proverb Collection — जल्द आ रहा है।"],
["Quote Translator", "উক্তি অনুবাদ।", "Free online Quote Translator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Quote Translator — जल्द आ रहा है।", "ai"],
["Website Translator", "ওয়েবসাইট অনুবাদ।", "Free online Website Translator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Website Translator — जल्द आ रहा है।", "ai"],
["Image Translator", "ছবি অনুবাদ।", "Free online Image Translator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Image Translator — जल्द आ रहा है।", "ai"],
["Voice Translator", "গলা অনুবাদ।", "Free online Voice Translator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Voice Translator — जल्द आ रहा है।", "ai"],
["Language Detector", "ভাষা চেনা।", "Free online Language Detector — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Language Detector — जल्द आ रहा है।"],
["Transliteration Tool", "হরফ বদল।", "Free online Transliteration Tool — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Transliteration Tool — जल्द आ रहा है।"],
["Roman to Bangla", "রোমান থেকে বাংলা।", "Free online Roman to Bangla — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Roman to Bangla — जल्द आ रहा है।"],
["Number to Words", "সংখ্যা থেকে কথা।", "Free online Number to Words — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Number to Words — जल्द आ रहा है।"],
["Words to Number", "কথা থেকে সংখ্যা।", "Free online Words to Number — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Words to Number — जल्द आ रहा है।"],
["Date Translator", "তারিখ অনুবাদ।", "Free online Date Translator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Date Translator — जल्द आ रहा है।", "ai"],
["Currency in Words", "টাকা কথায়।", "Free online Currency in Words — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Currency in Words — जल्द आ रहा है।"],
["Story Writer", "গল্প।", "Free online Story Writer — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Story Writer — जल्द आ रहा है।"],
["Poem Writer", "কবিতা।", "Free online Poem Writer — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Poem Writer — जल्द आ रहा है।"]]},
{id:"math",tools:[
["Graphing Calculator", "গ্রাফ ক্যালকুলেটর।", "Free online Graphing Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Graphing Calculator — जल्द आ रहा है।"],
["Quadratic Solver", "দ্বিঘাত সমাধান।", "Free online Quadratic Solver — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Quadratic Solver — जल्द आ रहा है।"],
["Ratio Calculator", "অনুপাত হিসাব।", "Free online Ratio Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Ratio Calculator — जल्द आ रहा है।"],
["Proportion Calculator", "সমানুপাত।", "Free online Proportion Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Proportion Calculator — जल्द आ रहा है।"],
["Average Calculator", "গড় হিসাব।", "Free online Average Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Average Calculator — जल्द आ रहा है।"],
["Median Calculator", "মধ্যমা হিসাব।", "Free online Median Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Median Calculator — जल्द आ रहा है।"],
["Mode Calculator", "প্রচুরক হিসাব।", "Free online Mode Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Mode Calculator — जल्द आ रहा है।"],
["Standard Deviation Calculator", "বিচ্যুতি হিসাব।", "Free online Standard Deviation Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Standard Deviation Calculator — जल्द आ रहा है।"],
["Probability Calculator", "সম্ভাবনা হিসাব।", "Free online Probability Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Probability Calculator — जल्द आ रहा है।"],
["Permutation Calculator", "বিন্যাস হিসাব।", "Free online Permutation Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Permutation Calculator — जल्द आ रहा है।"],
["Combination Calculator", "সমাবেশ হিসাব।", "Free online Combination Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Combination Calculator — जल्द आ रहा है।"],
["Factorial Calculator", "ফ্যাক্টোরিয়াল।", "Free online Factorial Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Factorial Calculator — जल्द आ रहा है।"],
["Prime Number Checker", "মৌলিক সংখ্যা।", "Free online Prime Number Checker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Prime Number Checker — जल्द आ रहा है।"],
["GCD Calculator", "গসাগু।", "Free online GCD Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन GCD Calculator — जल्द आ रहा है।"],
["LCM Calculator", "লসাগু।", "Free online LCM Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन LCM Calculator — जल्द आ रहा है।"],
["Square Root Calculator", "বর্গমূল।", "Free online Square Root Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Square Root Calculator — जल्द आ रहा है।"],
["Cube Root Calculator", "ঘনমূল।", "Free online Cube Root Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Cube Root Calculator — जल्द आ रहा है।"],
["Log Calculator", "লগ হিসাব।", "Free online Log Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Log Calculator — जल्द आ रहा है।"],
["Trigonometry Calculator", "ত্রিকোণমিতি।", "Free online Trigonometry Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Trigonometry Calculator — जल्द आ रहा है।"],
["Perimeter Calculator", "পরিসীমা।", "Free online Perimeter Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Perimeter Calculator — जल्द आ रहा है।"],
["Surface Area Calculator", "পৃষ্ঠের ক্ষেত্রফল।", "Free online Surface Area Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Surface Area Calculator — जल्द आ रहा है।"],
["Pythagoras Calculator", "পিথাগোরাস।", "Free online Pythagoras Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Pythagoras Calculator — जल्द आ रहा है।"],
["Circle Calculator", "বৃত্ত হিসাব।", "Free online Circle Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Circle Calculator — जल्द आ रहा है।"],
["Triangle Calculator", "ত্রিভুজ হিসাব।", "Free online Triangle Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Triangle Calculator — जल्द आ रहा है।"],
["Velocity Calculator", "বেগ হিসাব।", "Free online Velocity Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Velocity Calculator — जल्द आ रहा है।"],
["Acceleration Calculator", "ত্বরণ হিসাব।", "Free online Acceleration Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Acceleration Calculator — जल्द आ रहा है।"],
["Force Calculator", "বল হিসাব।", "Free online Force Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Force Calculator — जल्द आ रहा है।"],
["Energy Calculator", "শক্তি হিসাব।", "Free online Energy Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Energy Calculator — जल्द आ रहा है।"],
["Ohm's Law Calculator", "ওহমের সূত্র।", "Free online Ohm's Law Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Ohm's Law Calculator — जल्द आ रहा है।"],
["Molar Mass Calculator", "মোলার ভর।", "Free online Molar Mass Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Molar Mass Calculator — जल्द आ रहा है।"],
["pH Calculator", "pH হিসাব।", "Free online pH Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन pH Calculator — जल्द आ रहा है।"],
["Length Converter", "দৈর্ঘ্য বদল।", "Free online Length Converter — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Length Converter — जल्द आ रहा है।"],
["Time Converter", "সময় বদল।", "Free online Time Converter — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Time Converter — जल्द आ रहा है।"],
["Data Converter", "ডেটা বদল।", "Free online Data Converter — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Data Converter — जल्द आ रहा है।"],
["Number Base Converter", "সংখ্যা পদ্ধতি বদল।", "Free online Number Base Converter — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Number Base Converter — जल्द आ रहा है।"]]},
{id:"news",tools:[
["News Headline Generator", "শিরোনাম বানানো।", "Free online News Headline Generator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन News Headline Generator — जल्द आ रहा है।"],
["Breaking News Banner Maker", "ব্রেকিং নিউজ ব্যানার।", "Free online Breaking News Banner Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Breaking News Banner Maker — जल्द आ रहा है।"],
["News Thumbnail Maker", "থাম্বনেইল।", "Free online News Thumbnail Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन News Thumbnail Maker — जल्द आ रहा है।"],
["Press Release Maker", "সংবাদ বিজ্ঞপ্তি।", "Free online Press Release Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Press Release Maker — जल्द आ रहा है।"],
["Interview Planner", "সাক্ষাৎকার পরিকল্পনা।", "Free online Interview Planner — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Interview Planner — जल्द आ रहा है।"],
["Audio Editor", "শব্দ সম্পাদনা।", "Free online Audio Editor — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Audio Editor — जल्द आ रहा है।"],
["Video Editor", "ভিডিও সম্পাদনা।", "Free online Video Editor — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Video Editor — जल्द आ रहा है।"],
["Subtitle Maker", "সাবটাইটেল।", "Free online Subtitle Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Subtitle Maker — जल्द आ रहा है।"],
["Caption Maker", "ক্যাপশন।", "Free online Caption Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Caption Maker — जल्द आ रहा है।"],
["Transcriber", "কথা থেকে লেখা।", "Free online Transcriber — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Transcriber — जल्द आ रहा है।", "ai"],
["Infographic Maker", "তথ্যচিত্র।", "Free online Infographic Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Infographic Maker — जल्द आ रहा है।"],
["Map Maker", "মানচিত্র।", "Free online Map Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Map Maker — जल्द आ रहा है।"],
["Timeline Maker", "সময়রেখা।", "Free online Timeline Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Timeline Maker — जल्द आ रहा है।"],
["Poll Maker", "জরিপ।", "Free online Poll Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Poll Maker — जल्द आ रहा है।"],
["Survey Maker", "সমীক্ষা।", "Free online Survey Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Survey Maker — जल्द आ रहा है।"],
["Fact Checker Guide", "তথ্য যাচাই।", "Free online Fact Checker Guide — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Fact Checker Guide — जल्द आ रहा है।"],
["Source Finder", "সূত্র খোঁজা।", "Free online Source Finder — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Source Finder — जल्द आ रहा है।"],
["Image Search", "ছবি খোঁজা।", "Free online Image Search — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Image Search — जल्द आ रहा है।"],
["Stock Photo Finder", "স্টক ছবি।", "Free online Stock Photo Finder — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Stock Photo Finder — जल्द आ रहा है।"],
["Stock Video Finder", "স্টক ভিডিও।", "Free online Stock Video Finder — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Stock Video Finder — जल्द आ रहा है।"],
["Music Finder", "সংগীত খোঁজা।", "Free online Music Finder — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Music Finder — जल्द आ रहा है।"],
["Sound Effect Finder", "শব্দ খোঁজা।", "Free online Sound Effect Finder — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Sound Effect Finder — जल्द आ रहा है।"],
["Magazine Cover Maker", "পত্রিকার প্রচ্ছদ।", "Free online Magazine Cover Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Magazine Cover Maker — जल्द आ रहा है।"],
["Newspaper Maker", "সংবাদপত্র।", "Free online Newspaper Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Newspaper Maker — जल्द आ रहा है।"],
["Newsletter Maker", "নিউজলেটার।", "Free online Newsletter Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Newsletter Maker — जल्द आ रहा है।"],
["Blog Writer", "ব্লগ লেখা।", "Free online Blog Writer — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Blog Writer — जल्द आ रहा है।"],
["Article Writer", "প্রবন্ধ।", "Free online Article Writer — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Article Writer — जल्द आ रहा है।"],
["Headline Analyzer", "শিরোনাম বিশ্লেষণ।", "Free online Headline Analyzer — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Headline Analyzer — जल्द आ रहा है।"],
["Social Media Planner", "সোশ্যাল পরিকল্পনা।", "Free online Social Media Planner — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Social Media Planner — जल्द आ रहा है।"],
["Content Calendar", "কনটেন্ট ক্যালেন্ডার।", "Free online Content Calendar — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Content Calendar — जल्द आ रहा है।"]]},
{id:"construction",tools:[
["Aggregate Calculator", "পাথর হিসাব।", "Free online Aggregate Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Aggregate Calculator — जल्द आ रहा है।"],
["Block Calculator", "ব্লক হিসাব।", "Free online Block Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Block Calculator — जल्द आ रहा है।"],
["Plaster Calculator", "প্লাস্টার হিসাব।", "Free online Plaster Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Plaster Calculator — जल्द आ रहा है।"],
["Rebar Calculator", "রডের ওজন।", "Free online Rebar Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Rebar Calculator — जल्द आ रहा है।"],
["Beam Calculator", "বিম হিসাব।", "Free online Beam Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Beam Calculator — जल्द आ रहा है।"],
["Column Calculator", "কলাম হিসাব।", "Free online Column Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Column Calculator — जल्द आ रहा है।"],
["Slab Calculator", "স্ল্যাব হিসাব।", "Free online Slab Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Slab Calculator — जल्द आ रहा है।"],
["Foundation Calculator", "ভিত্তি হিসাব।", "Free online Foundation Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Foundation Calculator — जल्द आ रहा है।"],
["Stair Calculator", "সিঁড়ি হিসাব।", "Free online Stair Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Stair Calculator — जल्द आ रहा है।"],
["Roof Calculator", "ছাদ হিসাব।", "Free online Roof Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Roof Calculator — जल्द आ रहा है।"],
["Wall Calculator", "দেয়াল হিসাব।", "Free online Wall Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Wall Calculator — जल्द आ रहा है।"],
["Excavation Calculator", "খনন হিসাব।", "Free online Excavation Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Excavation Calculator — जल्द आ रहा है।"],
["Cost Estimator", "খরচ অনুমান।", "Free online Cost Estimator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Cost Estimator — जल्द आ रहा है।"],
["Material Estimator", "উপকরণ অনুমান।", "Free online Material Estimator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Material Estimator — जल्द आ रहा है।"],
["Labour Cost Calculator", "শ্রম খরচ।", "Free online Labour Cost Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Labour Cost Calculator — जल्द आ रहा है।"],
["Project Planner", "প্রকল্প পরিকল্পনা।", "Free online Project Planner — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Project Planner — जल्द आ रहा है।"],
["Electrical Load Calculator", "বিদ্যুৎ লোড।", "Free online Electrical Load Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Electrical Load Calculator — जल्द आ रहा है।"],
["Wire Size Calculator", "তারের মাপ।", "Free online Wire Size Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Wire Size Calculator — जल्द आ रहा है।"],
["Pipe Size Calculator", "পাইপের মাপ।", "Free online Pipe Size Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Pipe Size Calculator — जल्द आ रहा है।"],
["Water Tank Calculator", "পানির ট্যাংক।", "Free online Water Tank Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Water Tank Calculator — जल्द आ रहा है।"],
["Septic Tank Calculator", "সেপটিক ট্যাংক।", "Free online Septic Tank Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Septic Tank Calculator — जल्द आ रहा है।"],
["Insulation Calculator", "তাপ রোধ।", "Free online Insulation Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Insulation Calculator — जल्द आ रहा है।"],
["Waterproofing Calculator", "পানি রোধ।", "Free online Waterproofing Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Waterproofing Calculator — जल्द आ रहा है।"],
["Renovation Calculator", "সংস্কার হিসাব।", "Free online Renovation Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Renovation Calculator — जल्द आ रहा है।"],
["Demolition Calculator", "ভাঙার হিসাব।", "Free online Demolition Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Demolition Calculator — जल्द आ रहा है।"],
["Safety Checklist", "নিরাপত্তা তালিকা।", "Free online Safety Checklist — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Safety Checklist — जल्द आ रहा है।"],
["Inspection Report Maker", "পরিদর্শন রিপোর্ট।", "Free online Inspection Report Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Inspection Report Maker — जल्द आ रहा है।"]]},
{id:"security",tools:[
["Password Strength Checker", "পাসওয়ার্ড শক্তি।", "Free online Password Strength Checker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Password Strength Checker — जल्द आ रहा है।"],
["PIN Generator", "পিন বানানো।", "Free online PIN Generator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन PIN Generator — जल्द आ रहा है।"],
["OTP Generator", "ওটিপি বানানো।", "Free online OTP Generator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन OTP Generator — जल्द आ रहा है।"],
["Hash Generator", "হ্যাশ বানানো।", "Free online Hash Generator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Hash Generator — जल्द आ रहा है।"],
["Text Encryptor", "লেখা গোপন।", "Free online Text Encryptor — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Text Encryptor — जल्द आ रहा है।"],
["Text Decryptor", "লেখা প্রকাশ।", "Free online Text Decryptor — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Text Decryptor — जल्द आ रहा है।"],
["File Encryptor", "ফাইল গোপন।", "Free online File Encryptor — coming soon on ClipForge.", "मुफ़्त ऑनलाइन File Encryptor — जल्द आ रहा है।"],
["Image Metadata Remover", "ছবির তথ্য সরানো।", "Free online Image Metadata Remover — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Image Metadata Remover — जल्द आ रहा है।"],
["PDF Password Remover Guide", "PDF পাসওয়ার্ড।", "Free online PDF Password Remover Guide — coming soon on ClipForge.", "मुफ़्त ऑनलाइन PDF Password Remover Guide — जल्द आ रहा है।"],
["IP Address Checker", "IP যাচাই।", "Free online IP Address Checker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन IP Address Checker — जल्द आ रहा है।"],
["VPN Guide", "VPN নির্দেশিকা।", "Free online VPN Guide — coming soon on ClipForge.", "मुफ़्त ऑनलाइन VPN Guide — जल्द आ रहा है।"],
["Browser Privacy Checker", "ব্রাউজার গোপনীয়তা।", "Free online Browser Privacy Checker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Browser Privacy Checker — जल्द आ रहा है।"],
["Cookie Checker", "কুকি যাচাই।", "Free online Cookie Checker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Cookie Checker — जल्द आ रहा है।"],
["Website Safety Checker", "ওয়েবসাইট নিরাপত্তা।", "Free online Website Safety Checker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Website Safety Checker — जल्द आ रहा है।"],
["Phishing Checker", "ফিশিং যাচাই।", "Free online Phishing Checker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Phishing Checker — जल्द आ रहा है।"],
["Email Validator", "ইমেইল যাচাই।", "Free online Email Validator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Email Validator — जल्द आ रहा है।"],
["Phone Validator", "ফোন যাচাই।", "Free online Phone Validator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Phone Validator — जल्द आ रहा है।"],
["Spam Checker", "স্প্যাম যাচাই।", "Free online Spam Checker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Spam Checker — जल्द आ रहा है।"],
["Virus Scanner Guide", "ভাইরাস যাচাই।", "Free online Virus Scanner Guide — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Virus Scanner Guide — जल्द आ रहा है।"],
["Data Breach Checker Guide", "তথ্য ফাঁস যাচাই।", "Free online Data Breach Checker Guide — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Data Breach Checker Guide — जल्द आ रहा है।"],
["Privacy Policy Generator", "গোপনীয়তা নীতি।", "Free online Privacy Policy Generator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Privacy Policy Generator — जल्द आ रहा है।"],
["Terms Generator", "শর্তাবলি।", "Free online Terms Generator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Terms Generator — जल्द आ रहा है।"],
["Cookie Policy Generator", "কুকি নীতি।", "Free online Cookie Policy Generator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Cookie Policy Generator — जल्द आ रहा है।"],
["Disclaimer Generator", "দায়মুক্তি।", "Free online Disclaimer Generator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Disclaimer Generator — जल्द आ रहा है।"],
["GDPR Checker", "GDPR যাচাই।", "Free online GDPR Checker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन GDPR Checker — जल्द आ रहा है।"],
["Consent Form Maker", "সম্মতি ফর্ম।", "Free online Consent Form Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Consent Form Maker — जल्द आ रहा है।"],
["Face Blur Tool", "মুখ ঝাপসা।", "Free online Face Blur Tool — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Face Blur Tool — जल्द आ रहा है।"],
["License Plate Blur", "নম্বর প্লেট ঝাপসা।", "Free online License Plate Blur — coming soon on ClipForge.", "मुफ़्त ऑनलाइन License Plate Blur — जल्द आ रहा है।"],
["Document Redactor", "তথ্য ঢাকা।", "Free online Document Redactor — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Document Redactor — जल्द आ रहा है।"],
["Screenshot Editor", "স্ক্রিনশট সম্পাদনা।", "Free online Screenshot Editor — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Screenshot Editor — जल्द आ रहा है।"],
["Anonymous Browser Guide", "বেনামি ব্রাউজার।", "Free online Anonymous Browser Guide — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Anonymous Browser Guide — जल्द आ रहा है।"],
["Secure Note Maker", "নিরাপদ নোট।", "Free online Secure Note Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Secure Note Maker — जल्द आ रहा है।"],
["Secret Message Maker", "গোপন বার্তা।", "Free online Secret Message Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Secret Message Maker — जल्द आ रहा है।"],
["Self Destruct Message", "নিজে মুছে যাওয়া বার্তা।", "Free online Self Destruct Message — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Self Destruct Message — जल्द आ रहा है।"],
["Random Name Generator", "এলোমেলো নাম।", "Free online Random Name Generator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Random Name Generator — जल्द आ रहा है।"],
["Fake Data Generator", "নমুনা তথ্য।", "Free online Fake Data Generator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Fake Data Generator — जल्द आ रहा है।"],
["Test Data Generator", "পরীক্ষার তথ্য।", "Free online Test Data Generator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Test Data Generator — जल्द आ रहा है।"]]},
{id:"logistics",tools:[
["Courier Cost Calculator", "কুরিয়ার খরচ।", "Free online Courier Cost Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Courier Cost Calculator — जल्द आ रहा है।"],
["Parcel Weight Calculator", "পার্সেল ওজন।", "Free online Parcel Weight Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Parcel Weight Calculator — जल्द आ रहा है।"],
["Volumetric Weight Calculator", "আয়তন ওজন।", "Free online Volumetric Weight Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Volumetric Weight Calculator — जल्द आ रहा है।"],
["Box Size Calculator", "বাক্সের মাপ।", "Free online Box Size Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Box Size Calculator — जल्द आ रहा है।"],
["Pallet Calculator", "প্যালেট হিসাব।", "Free online Pallet Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Pallet Calculator — जल्द आ रहा है।"],
["Container Calculator", "কন্টেইনার হিসাব।", "Free online Container Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Container Calculator — जल्द आ रहा है।"],
["Truck Load Calculator", "ট্রাক বোঝাই।", "Free online Truck Load Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Truck Load Calculator — जल्द आ रहा है।"],
["Delivery Time Calculator", "পৌঁছানোর সময়।", "Free online Delivery Time Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Delivery Time Calculator — जल्द आ रहा है।"],
["Tracking Number Generator", "ট্র্যাকিং নম্বর।", "Free online Tracking Number Generator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Tracking Number Generator — जल्द आ रहा है।"],
["Warehouse Planner", "গুদাম পরিকল্পনা।", "Free online Warehouse Planner — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Warehouse Planner — जल्द आ रहा है।"],
["Fleet Tracker", "যানবাহন হিসাব।", "Free online Fleet Tracker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Fleet Tracker — जल्द आ रहा है।"],
["Driver Schedule Maker", "চালক সূচি।", "Free online Driver Schedule Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Driver Schedule Maker — जल्द आ रहा है।"],
["Route Optimizer", "পথ সেরা করা।", "Free online Route Optimizer — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Route Optimizer — जल्द आ रहा है।"],
["GPS Coordinates Finder", "স্থানাঙ্ক।", "Free online GPS Coordinates Finder — coming soon on ClipForge.", "मुफ़्त ऑनलाइन GPS Coordinates Finder — जल्द आ रहा है।"],
["Address Formatter", "ঠিকানা সাজানো।", "Free online Address Formatter — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Address Formatter — जल्द आ रहा है।"],
["Customs Duty Calculator", "শুল্ক হিসাব।", "Free online Customs Duty Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Customs Duty Calculator — जल्द आ रहा है।"],
["Import Cost Calculator", "আমদানি খরচ।", "Free online Import Cost Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Import Cost Calculator — जल्द आ रहा है।"],
["Export Cost Calculator", "রপ্তানি খরচ।", "Free online Export Cost Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Export Cost Calculator — जल्द आ रहा है।"],
["Freight Calculator", "মালবাহী খরচ।", "Free online Freight Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Freight Calculator — जल्द आ रहा है।"],
["Air Freight Calculator", "বিমান মাল।", "Free online Air Freight Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Air Freight Calculator — जल्द आ रहा है।"],
["Sea Freight Calculator", "সমুদ্র মাল।", "Free online Sea Freight Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Sea Freight Calculator — जल्द आ रहा है।"],
["Rail Freight Calculator", "রেল মাল।", "Free online Rail Freight Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Rail Freight Calculator — जल्द आ रहा है।"],
["Bus Fare Calculator", "বাস ভাড়া।", "Free online Bus Fare Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Bus Fare Calculator — जल्द आ रहा है।"],
["Train Fare Calculator", "ট্রেন ভাড়া।", "Free online Train Fare Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Train Fare Calculator — जल्द आ रहा है।"],
["Taxi Fare Calculator", "ট্যাক্সি ভাড়া।", "Free online Taxi Fare Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Taxi Fare Calculator — जल्द आ रहा है।"],
["Auto Fare Calculator", "অটো ভাড়া।", "Free online Auto Fare Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Auto Fare Calculator — जल्द आ रहा है।"],
["Rickshaw Fare Guide", "রিকশা ভাড়া।", "Free online Rickshaw Fare Guide — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Rickshaw Fare Guide — जल्द आ रहा है।"]]},
{id:"government",tools:[
["Aadhaar Guide", "আধার নির্দেশিকা।", "Free online Aadhaar Guide — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Aadhaar Guide — जल्द आ रहा है।"],
["PAN Card Guide", "প্যান কার্ড।", "Free online PAN Card Guide — coming soon on ClipForge.", "मुफ़्त ऑनलाइन PAN Card Guide — जल्द आ रहा है।"],
["Voter ID Guide", "ভোটার কার্ড।", "Free online Voter ID Guide — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Voter ID Guide — जल्द आ रहा है।"],
["Passport Guide", "পাসপোর্ট।", "Free online Passport Guide — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Passport Guide — जल्द आ रहा है।"],
["Ration Card Guide", "রেশন কার্ড।", "Free online Ration Card Guide — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Ration Card Guide — जल्द आ रहा है।"],
["Caste Certificate Guide", "জাতি সনদ।", "Free online Caste Certificate Guide — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Caste Certificate Guide — जल्द आ रहा है।"],
["Character Certificate Guide", "চরিত্র সনদ।", "Free online Character Certificate Guide — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Character Certificate Guide — जल्द आ रहा है।"],
["Marriage Certificate Guide", "বিবাহ সনদ।", "Free online Marriage Certificate Guide — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Marriage Certificate Guide — जल्द आ रहा है।"],
["Land Record Guide", "জমির রেকর্ড।", "Free online Land Record Guide — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Land Record Guide — जल्द आ रहा है।"],
["Pension Calculator", "পেনশন।", "Free online Pension Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Pension Calculator — जल्द आ रहा है।"],
["IFSC Finder", "IFSC কোড।", "Free online IFSC Finder — coming soon on ClipForge.", "मुफ़्त ऑनलाइन IFSC Finder — जल्द आ रहा है।"],
["Bank Branch Finder", "ব্যাংক শাখা।", "Free online Bank Branch Finder — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Bank Branch Finder — जल्द आ रहा है।"],
["Post Office Finder", "ডাকঘর।", "Free online Post Office Finder — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Post Office Finder — जल्द आ रहा है।"],
["Police Station Finder", "থানা।", "Free online Police Station Finder — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Police Station Finder — जल्द आ रहा है।"],
["Hospital Finder", "হাসপাতাল।", "Free online Hospital Finder — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Hospital Finder — जल्द आ रहा है।"],
["School Finder", "স্কুল।", "Free online School Finder — coming soon on ClipForge.", "मुफ़्त ऑनलाइन School Finder — जल्द आ रहा है।"],
["College Finder", "কলেজ।", "Free online College Finder — coming soon on ClipForge.", "मुफ़्त ऑनलाइन College Finder — जल्द आ रहा है।"],
["Scholarship Finder", "বৃত্তি।", "Free online Scholarship Finder — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Scholarship Finder — जल्द आ रहा है।"],
["Job Notification Guide", "চাকরির খবর।", "Free online Job Notification Guide — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Job Notification Guide — जल्द आ रहा है।"],
["Exam Calendar", "পরীক্ষার ক্যালেন্ডার।", "Free online Exam Calendar — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Exam Calendar — जल्द आ रहा है।"],
["Result Checker Guide", "ফলাফল।", "Free online Result Checker Guide — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Result Checker Guide — जल्द आ रहा है।"],
["Admit Card Guide", "প্রবেশপত্র।", "Free online Admit Card Guide — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Admit Card Guide — जल्द आ रहा है।"],
["Application Form Maker", "আবেদন ফর্ম।", "Free online Application Form Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Application Form Maker — जल्द आ रहा है।"],
["Grievance Guide", "অভিযোগ নির্দেশিকা।", "Free online Grievance Guide — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Grievance Guide — जल्द आ रहा है।"]]},
{id:"nonprofit",tools:[
["Donation Calculator", "দান হিসাব।", "Free online Donation Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Donation Calculator — जल्द आ रहा है।"],
["Charity Planner", "দাতব্য পরিকল্পনা।", "Free online Charity Planner — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Charity Planner — जल्द आ रहा है।"],
["Fundraiser Planner", "তহবিল পরিকল্পনা।", "Free online Fundraiser Planner — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Fundraiser Planner — जल्द आ रहा है।"],
["Donation Receipt Maker", "দান রসিদ।", "Free online Donation Receipt Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Donation Receipt Maker — जल्द आ रहा है।"],
["Volunteer Planner", "স্বেচ্ছাসেবী পরিকল্পনা।", "Free online Volunteer Planner — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Volunteer Planner — जल्द आ रहा है।"],
["Volunteer Certificate Maker", "সার্টিফিকেট।", "Free online Volunteer Certificate Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Volunteer Certificate Maker — जल्द आ रहा है।"],
["Event Planner", "অনুষ্ঠান পরিকল্পনা।", "Free online Event Planner — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Event Planner — जल्द आ रहा है।"],
["Awareness Poster Maker", "সচেতনতা পোস্টার।", "Free online Awareness Poster Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Awareness Poster Maker — जल्द आ रहा है।"],
["Blood Donation Planner", "রক্তদান পরিকল্পনা।", "Free online Blood Donation Planner — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Blood Donation Planner — जल्द आ रहा है।"],
["Blood Group Finder", "রক্তের গ্রুপ।", "Free online Blood Group Finder — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Blood Group Finder — जल्द आ रहा है।"],
["Health Camp Planner", "স্বাস্থ্য শিবির।", "Free online Health Camp Planner — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Health Camp Planner — जल्द आ रहा है।"],
["Food Distribution Planner", "খাবার বিতরণ।", "Free online Food Distribution Planner — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Food Distribution Planner — जल्द आ रहा है।"],
["Clothing Drive Planner", "পোশাক সংগ্রহ।", "Free online Clothing Drive Planner — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Clothing Drive Planner — जल्द आ रहा है।"],
["Book Drive Planner", "বই সংগ্রহ।", "Free online Book Drive Planner — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Book Drive Planner — जल्द आ रहा है।"],
["Cleanliness Drive Planner", "পরিচ্ছন্নতা অভিযান।", "Free online Cleanliness Drive Planner — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Cleanliness Drive Planner — जल्द आ रहा है।"],
["Education Support Planner", "শিক্ষা সহায়তা।", "Free online Education Support Planner — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Education Support Planner — जल्द आ रहा है।"],
["Scholarship Planner", "বৃত্তি পরিকল্পনা।", "Free online Scholarship Planner — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Scholarship Planner — जल्द आ रहा है।"],
["Orphan Support Planner", "এতিম সহায়তা।", "Free online Orphan Support Planner — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Orphan Support Planner — जल्द आ रहा है।"],
["Elderly Care Planner", "বৃদ্ধ যত্ন।", "Free online Elderly Care Planner — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Elderly Care Planner — जल्द आ रहा है।"],
["Disability Support Guide", "প্রতিবন্ধী সহায়তা।", "Free online Disability Support Guide — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Disability Support Guide — जल्द आ रहा है।"],
["Women Empowerment Guide", "নারী ক্ষমতায়ন।", "Free online Women Empowerment Guide — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Women Empowerment Guide — जल्द आ रहा है।"],
["Child Protection Guide", "শিশু সুরক্ষা।", "Free online Child Protection Guide — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Child Protection Guide — जल्द आ रहा है।"],
["Disaster Relief Planner", "দুর্যোগ ত্রাণ।", "Free online Disaster Relief Planner — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Disaster Relief Planner — जल्द आ रहा है।"],
["Flood Relief Planner", "বন্যা ত্রাণ।", "Free online Flood Relief Planner — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Flood Relief Planner — जल्द आ रहा है।"],
["Winter Relief Planner", "শীত ত্রাণ।", "Free online Winter Relief Planner — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Winter Relief Planner — जल्द आ रहा है।"],
["Eid Gift Planner", "ঈদ উপহার।", "Free online Eid Gift Planner — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Eid Gift Planner — जल्द आ रहा है।"],
["Puja Gift Planner", "পূজা উপহার।", "Free online Puja Gift Planner — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Puja Gift Planner — जल्द आ रहा है।"],
["Ramadan Iftar Planner", "ইফতার পরিকল্পনা।", "Free online Ramadan Iftar Planner — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Ramadan Iftar Planner — जल्द आ रहा है।"],
["Community Kitchen Planner", "সামাজিক রান্নাঘর।", "Free online Community Kitchen Planner — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Community Kitchen Planner — जल्द आ रहा है।"],
["Shelter Planner", "আশ্রয় পরিকল্পনা।", "Free online Shelter Planner — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Shelter Planner — जल्द आ रहा है।"],
["NGO Registration Guide", "NGO নিবন্ধন।", "Free online NGO Registration Guide — coming soon on ClipForge.", "मुफ़्त ऑनलाइन NGO Registration Guide — जल्द आ रहा है।"],
["Trust Registration Guide", "ট্রাস্ট নিবন্ধন।", "Free online Trust Registration Guide — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Trust Registration Guide — जल्द आ रहा है।"],
["Society Registration Guide", "সমিতি নিবন্ধন।", "Free online Society Registration Guide — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Society Registration Guide — जल्द आ रहा है।"],
["Annual Report Maker", "বার্ষিক রিপোর্ট।", "Free online Annual Report Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Annual Report Maker — जल्द आ रहा है।"],
["Project Proposal Maker", "প্রকল্প প্রস্তাব।", "Free online Project Proposal Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Project Proposal Maker — जल्द आ रहा है।"],
["Donor List Maker", "দাতা তালিকা।", "Free online Donor List Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Donor List Maker — जल्द आ रहा है।"],
["Member List Maker", "সদস্য তালিকা।", "Free online Member List Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Member List Maker — जल्द आ रहा है।"]]},
{id:"hospitality",tools:[
["Recipe Cost Calculator", "রেসিপির খরচ।", "Free online Recipe Cost Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Recipe Cost Calculator — जल्द आ रहा है।"],
["Bill Generator", "বিল বানানো।", "Free online Bill Generator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Bill Generator — जल्द आ रहा है।"],
["Table Booking Planner", "টেবিল বুকিং।", "Free online Table Booking Planner — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Table Booking Planner — जल्द आ रहा है।"],
["Reservation Tracker", "সংরক্ষণ হিসাব।", "Free online Reservation Tracker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Reservation Tracker — जल्द आ रहा है।"],
["Kitchen Order Planner", "রান্নাঘর অর্ডার।", "Free online Kitchen Order Planner — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Kitchen Order Planner — जल्द आ रहा है।"],
["Ingredient Calculator", "উপকরণ হিসাব।", "Free online Ingredient Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Ingredient Calculator — जल्द आ रहा है।"],
["Portion Calculator", "পরিমাণ হিসাব।", "Free online Portion Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Portion Calculator — जल्द आ रहा है।"],
["Allergy Guide", "অ্যালার্জি নির্দেশিকা।", "Free online Allergy Guide — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Allergy Guide — जल्द आ रहा है।"],
["Staff Schedule Maker", "কর্মী সূচি।", "Free online Staff Schedule Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Staff Schedule Maker — जल्द आ रहा है।"],
["Utility Bill Calculator", "বিল হিসাব।", "Free online Utility Bill Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Utility Bill Calculator — जल्द आ रहा है।"],
["Room Tariff Calculator", "ঘরের ভাড়া।", "Free online Room Tariff Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Room Tariff Calculator — जल्द आ रहा है।"],
["Occupancy Calculator", "দখল হার।", "Free online Occupancy Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Occupancy Calculator — जल्द आ रहा है।"],
["Check-in Form Maker", "চেক-ইন ফর্ম।", "Free online Check-in Form Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Check-in Form Maker — जल्द आ रहा है।"],
["Festival Menu Maker", "উৎসব মেনু।", "Free online Festival Menu Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Festival Menu Maker — जल्द आ रहा है।"],
["Combo Offer Maker", "কম্বো অফার।", "Free online Combo Offer Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Combo Offer Maker — जल्द आ रहा है।"],
["QR Menu Maker", "QR মেনু।", "Free online QR Menu Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन QR Menu Maker — जल्द आ रहा है।"],
["WhatsApp Order Maker", "হোয়াটসঅ্যাপ অর্ডার।", "Free online WhatsApp Order Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन WhatsApp Order Maker — जल्द आ रहा है।"],
["Delivery Cost Calculator", "ডেলিভারি খরচ।", "Free online Delivery Cost Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Delivery Cost Calculator — जल्द आ रहा है।"]]},
{id:"banking",tools:[
["Education Loan Calculator", "শিক্ষা ঋণ।", "Free online Education Loan Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Education Loan Calculator — जल्द आ रहा है।"],
["Gold Loan Calculator", "সোনার ঋণ।", "Free online Gold Loan Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Gold Loan Calculator — जल्द आ रहा है।"],
["Simple Interest Calculator", "সরল সুদ।", "Free online Simple Interest Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Simple Interest Calculator — जल्द आ रहा है।"],
["Compound Interest Calculator", "চক্রবৃদ্ধি সুদ।", "Free online Compound Interest Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Compound Interest Calculator — जल्द आ रहा है।"],
["Exchange Rate Checker", "বিনিময় হার।", "Free online Exchange Rate Checker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Exchange Rate Checker — जल्द आ रहा है।"],
["ATM Finder", "ATM খোঁজা।", "Free online ATM Finder — coming soon on ClipForge.", "मुफ़्त ऑनलाइन ATM Finder — जल्द आ रहा है।"],
["Cheque Writer", "চেক লেখা।", "Free online Cheque Writer — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Cheque Writer — जल्द आ रहा है।"],
["Amount in Words", "টাকা কথায়।", "Free online Amount in Words — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Amount in Words — जल्द आ रहा है।"],
["Bank Statement Analyzer", "বিবরণী বিশ্লেষণ।", "Free online Bank Statement Analyzer — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Bank Statement Analyzer — जल्द आ रहा है।"],
["Savings Goal Calculator", "সঞ্চয় লক্ষ্য।", "Free online Savings Goal Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Savings Goal Calculator — जल्द आ रहा है।"],
["Credit Card Interest Calculator", "ক্রেডিট কার্ড সুদ।", "Free online Credit Card Interest Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Credit Card Interest Calculator — जल्द आ रहा है।"],
["Credit Score Guide", "ক্রেডিট স্কোর।", "Free online Credit Score Guide — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Credit Score Guide — जल्द आ रहा है।"],
["Insurance Premium Calculator", "বীমা প্রিমিয়াম।", "Free online Insurance Premium Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Insurance Premium Calculator — जल्द आ रहा है।"],
["Life Insurance Calculator", "জীবন বীমা।", "Free online Life Insurance Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Life Insurance Calculator — जल्द आ रहा है।"],
["Health Insurance Calculator", "স্বাস্থ্য বীমা।", "Free online Health Insurance Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Health Insurance Calculator — जल्द आ रहा है।"],
["Bike Insurance Calculator", "বাইক বীমা।", "Free online Bike Insurance Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Bike Insurance Calculator — जल्द आ रहा है।"],
["Crop Insurance Calculator", "ফসল বীমা।", "Free online Crop Insurance Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Crop Insurance Calculator — जल्द आ रहा है।"],
["Maturity Calculator", "মেয়াদপূর্তি হিসাব।", "Free online Maturity Calculator — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Maturity Calculator — जल्द आ रहा है।"],
["Nominee Guide", "মনোনীত ব্যক্তি নির্দেশিকা।", "Free online Nominee Guide — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Nominee Guide — जल्द आ रहा है।"],
["KYC Guide", "KYC নির্দেশিকা।", "Free online KYC Guide — coming soon on ClipForge.", "मुफ़्त ऑनलाइन KYC Guide — जल्द आ रहा है।"],
["Account Opening Guide", "হিসাব খোলা।", "Free online Account Opening Guide — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Account Opening Guide — जल्द आ रहा है।"],
["Loan Eligibility Checker", "ঋণ যোগ্যতা।", "Free online Loan Eligibility Checker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Loan Eligibility Checker — जल्द आ रहा है।"],
["EMI Schedule Maker", "কিস্তির সূচি।", "Free online EMI Schedule Maker — coming soon on ClipForge.", "मुफ़्त ऑनलाइन EMI Schedule Maker — जल्द आ रहा है।"],
["Financial Planner", "আর্থিক পরিকল্পনা।", "Free online Financial Planner — coming soon on ClipForge.", "मुफ़्त ऑनलाइन Financial Planner — जल्द आ रहा है।"]]}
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
