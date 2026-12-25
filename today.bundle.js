// Brain & Mind Academy hub: today (loaded on demand)
(function () {
'use strict';
const {store, esc, nav, footer, viewer, waLink, SITE, app, fb, GAS_URL, loadLib, route, me, ready, siteHi, setSiteLang} = window.BMAHub;
// ---- Today: daily content (BMA's own words). Each entry: [English, Hindi] or [title, text, question] pairs. ----
const TD_LESSONS = {
  // For students: [title, lesson, question to think about] in English, then Hindi
  young: [
    ['Small steps count', 'You do not have to finish everything today. One page read, one sum solved, one kind word: small steps add up to big change over a month.', 'What is one small step you can take today?',
     'छोटे कदम भी मायने रखते हैं', 'आज सब कुछ खत्म करना ज़रूरी नहीं। एक पेज पढ़ना, एक सवाल हल करना, एक अच्छी बात कहना: एक महीने में छोटे कदम बड़ा बदलाव लाते हैं।', 'आज आप कौन-सा एक छोटा कदम उठा सकते हैं?'],
    ['Mistakes are teachers', 'Every mistake shows you what to learn next. Instead of "I am bad at this", try saying "I am not good at this yet."', 'What did a recent mistake teach you?',
     'गलतियाँ भी सिखाती हैं', 'हर गलती बताती है कि आगे क्या सीखना है। "मैं इसमें खराब हूँ" की जगह कहें "मैं अभी इसमें अच्छा नहीं हूँ, पर सीख रहा हूँ।"', 'हाल की किसी गलती ने आपको क्या सिखाया?'],
    ['Compare with yesterday', 'Someone will always be ahead of you and someone behind. The only fair comparison is with who you were yesterday.', 'In what way are you better than last month?',
     'कल के अपने आप से तुलना करें', 'कोई हमेशा आपसे आगे होगा और कोई पीछे। सही तुलना सिर्फ़ कल वाले अपने आप से है।', 'पिछले महीने से आप किस बात में बेहतर हुए हैं?'],
    ['Ask for help early', 'Asking for help is a skill, not a weakness. A doubt cleared today saves hours of worry before the exam.', 'Which doubt will you ask about this week?',
     'मदद जल्दी माँगें', 'मदद माँगना कमज़ोरी नहीं, एक हुनर है। आज साफ़ किया गया एक सवाल परीक्षा से पहले घंटों की चिंता बचाता है।', 'इस हफ़्ते आप कौन-सा सवाल पूछेंगे?'],
    ['Your phone, your choice', 'Apps are built to keep you scrolling. Decide before you open them: what do I want, and for how long?', 'Which app takes more time than you want it to?',
     'फ़ोन आपका, फ़ैसला आपका', 'ऐप्स इस तरह बनाए जाते हैं कि आप स्क्रॉल करते रहें। खोलने से पहले तय करें: मुझे क्या चाहिए और कितनी देर के लिए?', 'कौन-सा ऐप आपकी चाहत से ज़्यादा समय ले लेता है?'],
    ['Sleep is study time', 'While you sleep, your brain stores what you learned during the day. Eight hours of sleep often helps more than one extra hour of study at night.', 'What time will you sleep tonight?',
     'नींद भी पढ़ाई का हिस्सा है', 'सोते समय दिमाग दिन में सीखी बातों को सँभालकर रखता है। रात को एक घंटा और पढ़ने से अक्सर आठ घंटे की नींद ज़्यादा काम आती है।', 'आज रात आप कितने बजे सोएँगे?'],
    ['Be the friend you want', 'Good friends listen, keep secrets that are safe to keep, and stand up for you. Be that friend first.', 'Who could use a kind message from you today?',
     'वैसे दोस्त बनें जैसा दोस्त चाहते हैं', 'अच्छे दोस्त सुनते हैं, भरोसा निभाते हैं और साथ खड़े होते हैं। पहले खुद ऐसे दोस्त बनें।', 'आज किसे आपके एक प्यारे संदेश की ज़रूरत है?'],
    ['Feelings are messages', 'Anger, worry and sadness are not bad. They tell you something matters. Name the feeling first, then decide what to do.', 'What feeling did you notice most today?',
     'भावनाएँ संदेश देती हैं', 'गुस्सा, चिंता और उदासी बुरी नहीं हैं। ये बताती हैं कि कोई बात आपके लिए ज़रूरी है। पहले भावना का नाम लें, फिर तय करें कि क्या करना है।', 'आज आपने सबसे ज़्यादा कौन-सी भावना महसूस की?'],
    ['Respect has no gender', 'Cooking, crying, leading, fixing a bike: skills and feelings belong to everyone. Treat every person as an equal.', 'Where did you see respect for everyone today?',
     'सम्मान सबके लिए बराबर', 'खाना बनाना, रोना, नेतृत्व करना, साइकिल ठीक करना: हुनर और भावनाएँ सबकी होती हैं। हर इंसान को बराबर समझें।', 'आज आपने कहाँ सबके लिए सम्मान देखा?'],
    ['Water before worry', 'Tired, cranky, headache? Often you just need water, food or a short walk. Look after your body and your mind follows.', 'Have you had enough water today?',
     'चिंता से पहले पानी', 'थकान, चिड़चिड़ापन, सिरदर्द? अक्सर बस पानी, खाना या थोड़ी सैर चाहिए होती है। शरीर का ध्यान रखें, मन भी ठीक रहेगा।', 'क्या आज आपने पर्याप्त पानी पिया?'],
    ['Think before you post', 'Anything online can be copied and shared forever. Before posting, ask: would I be okay if my family and teacher saw this?', 'Is there anything online you would like to take down?',
     'पोस्ट करने से पहले सोचें', 'ऑनलाइन डाली गई हर चीज़ हमेशा के लिए कॉपी और शेयर हो सकती है। पोस्ट से पहले पूछें: क्या मेरे परिवार और टीचर इसे देखें तो मुझे ठीक लगेगा?', 'क्या ऑनलाइन कुछ ऐसा है जिसे आप हटाना चाहेंगे?'],
    ['Say no kindly', 'You can say no to things that feel wrong, even to friends. "No thanks, I am not into that" is a full answer.', 'What is something you find hard to say no to?',
     'प्यार से "ना" कहें', 'जो चीज़ गलत लगे उसे "ना" कह सकते हैं, दोस्तों को भी। "नहीं, धन्यवाद, मुझे ये पसंद नहीं" पूरा जवाब है।', 'किस बात को "ना" कहना आपको मुश्किल लगता है?'],
    ['Marks are not you', 'A test measures what you knew on one day. It does not measure your kindness, creativity or future.', 'What are you good at that no exam measures?',
     'नंबर आपकी पहचान नहीं', 'परीक्षा बस एक दिन की जानकारी नापती है। आपकी दयालुता, रचनात्मकता या भविष्य को नहीं।', 'आप किस चीज़ में अच्छे हैं जिसे कोई परीक्षा नहीं नापती?'],
    ['Start with the hard part', 'Do the subject you avoid first, when your mind is fresh. The rest of the day feels lighter.', 'Which subject will you start with tomorrow?',
     'मुश्किल काम पहले', 'जिस विषय से बचते हैं उसे पहले करें, जब दिमाग ताज़ा हो। बाकी दिन हल्का लगेगा।', 'कल आप किस विषय से शुरुआत करेंगे?'],
    ['Curiosity opens doors', 'Ask "why" and "how" about the world. Many careers began with one question someone could not stop thinking about.', 'What question keeps coming to your mind?',
     'जिज्ञासा नए रास्ते खोलती है', 'दुनिया के बारे में "क्यों" और "कैसे" पूछें। कई करियर एक ऐसे सवाल से शुरू हुए जिसे कोई भूल नहीं पाया।', 'कौन-सा सवाल बार-बार आपके मन में आता है?'],
    ['Talk to someone you trust', 'If something worries you a lot, telling one trusted adult makes it lighter. You do not have to carry it alone.', 'Who is a trusted adult you can talk to?',
     'किसी भरोसेमंद से बात करें', 'अगर कोई बात बहुत परेशान करे, तो किसी एक भरोसेमंद बड़े को बताने से बोझ हल्का होता है। अकेले सहने की ज़रूरत नहीं।', 'आप किस भरोसेमंद बड़े से बात कर सकते हैं?'],
    ['Kind words to yourself', 'Speak to yourself like you would to a good friend. "I tried my best today" helps more than "I am useless."', 'What kind thing can you say to yourself today?',
     'खुद से प्यार से बात करें', 'खुद से वैसे बात करें जैसे किसी अच्छे दोस्त से करते हैं। "मैंने आज पूरी कोशिश की" कहना "मैं बेकार हूँ" से ज़्यादा मदद करता है।', 'आज आप खुद से कौन-सी अच्छी बात कह सकते हैं?'],
    ['Move every hour', 'Sitting for hours makes you sleepy. Stand, stretch or walk for two minutes every hour of study.', 'How will you move your body today?',
     'हर घंटे थोड़ा हिलें', 'घंटों बैठने से नींद आने लगती है। पढ़ाई के हर घंटे में दो मिनट खड़े हों, स्ट्रेच करें या टहलें।', 'आज आप शरीर को कैसे चलाएँगे?'],
    ['Plan your day in 3', 'Write the three most important things for tomorrow tonight. You will wake up knowing where to start.', 'What are your three for tomorrow?',
     'दिन की योजना तीन कामों में', 'आज रात कल के तीन सबसे ज़रूरी काम लिख लें। सुबह उठते ही पता होगा कि कहाँ से शुरू करना है।', 'कल के आपके तीन काम कौन-से हैं?'],
    ['Thank someone', 'Saying thank you makes two people happier: the one who hears it and the one who says it.', 'Who will you thank today?',
     'किसी को धन्यवाद कहें', 'धन्यवाद कहने से दो लोग खुश होते हैं: सुनने वाला भी और कहने वाला भी।', 'आज आप किसे धन्यवाद कहेंगे?'],
    ['Bullying is never okay', 'If someone is being hurt, online or offline, tell an adult. Standing up or getting help is brave, not "snitching".', 'What would you do if you saw someone being bullied?',
     'धमकाना कभी ठीक नहीं', 'अगर किसी को ऑनलाइन या ऑफ़लाइन चोट पहुँचाई जा रही हो, तो किसी बड़े को बताएँ। साथ खड़े होना या मदद लेना बहादुरी है, चुगली नहीं।', 'अगर आप किसी को धमकाया जाता देखें तो क्या करेंगे?'],
    ['Eat a rainbow', 'Different coloured fruits and vegetables give your brain different nutrients. Try to add one more colour to your plate.', 'Which colour can you add to your plate today?',
     'थाली में इंद्रधनुष', 'अलग-अलग रंग के फल और सब्ज़ियाँ दिमाग को अलग पोषण देते हैं। अपनी थाली में एक और रंग जोड़ें।', 'आज आप थाली में कौन-सा रंग जोड़ सकते हैं?'],
    ['Breathe out longer', 'When you feel nervous, breathe in for 4 counts and out for 6. A longer breath out tells your body it is safe.', 'When could this breathing help you this week?',
     'साँस धीरे छोड़ें', 'घबराहट हो तो 4 गिनती तक साँस लें और 6 तक छोड़ें। लंबी साँस छोड़ने से शरीर को लगता है कि सब सुरक्षित है।', 'इस हफ़्ते यह साँस कब आपकी मदद कर सकती है?'],
    ['Your path is yours', 'Your friend’s career choice may not fit you. Choose by what you enjoy, what you are good at and what matters to you.', 'What do you enjoy so much you lose track of time?',
     'आपका रास्ता आपका है', 'दोस्त का करियर आपके लिए सही हो, ज़रूरी नहीं। वो चुनें जो आपको पसंद हो, जिसमें आप अच्छे हों और जो आपके लिए मायने रखे।', 'किस काम में आप समय भूल जाते हैं?'],
    ['Keep promises small', 'Promise yourself small things and keep them. Every kept promise builds self-trust.', 'What small promise will you keep today?',
     'छोटे वादे, पक्के वादे', 'खुद से छोटे वादे करें और निभाएँ। हर निभाया वादा खुद पर भरोसा बढ़ाता है।', 'आज आप खुद से कौन-सा छोटा वादा निभाएँगे?'],
    ['Listen to understand', 'Most people listen to reply. Try listening only to understand, then ask one question.', 'Who will you really listen to today?',
     'समझने के लिए सुनें', 'ज़्यादातर लोग जवाब देने के लिए सुनते हैं। सिर्फ़ समझने के लिए सुनें, फिर एक सवाल पूछें।', 'आज आप किसकी बात ध्यान से सुनेंगे?'],
    ['Rest is not laziness', 'Breaks, play and hobbies refill your energy. A rested mind learns faster.', 'What helps you feel rested?',
     'आराम आलस नहीं है', 'ब्रेक, खेल और शौक ऊर्जा लौटाते हैं। आराम किया हुआ दिमाग तेज़ी से सीखता है।', 'आपको किस चीज़ से आराम मिलता है?'],
    ['Safe secrets only', 'A surprise party is a safe secret. A secret that makes you scared or uncomfortable is not, and you should tell a trusted adult.', 'Do you know the difference between a safe and unsafe secret?',
     'सिर्फ़ सुरक्षित राज़ रखें', 'सरप्राइज़ पार्टी सुरक्षित राज़ है। जो राज़ आपको डराए या असहज करे, वो सुरक्षित नहीं; उसे किसी भरोसेमंद बड़े को बताएँ।', 'क्या आप सुरक्षित और असुरक्षित राज़ में फ़र्क जानते हैं?'],
    ['Finish one thing', 'Starting ten things and finishing none feels tiring. Finish one task fully, then move to the next.', 'What will you finish today?',
     'एक काम पूरा करें', 'दस काम शुरू करके एक भी पूरा न करना थका देता है। एक काम पूरा करें, फिर अगला।', 'आज आप क्या पूरा करेंगे?'],
    ['You are more than today', 'A bad day is just one day. Tomorrow is a fresh start, and you can begin again.', 'What would make tomorrow a little better?',
     'आप एक दिन से बढ़कर हैं', 'बुरा दिन बस एक दिन है। कल नई शुरुआत है, और आप फिर से शुरू कर सकते हैं।', 'कल को थोड़ा बेहतर क्या बनाएगा?']
  ],
  // For parents, teachers and adults
  grown: [
    ['Listen first, advise later', 'When a child shares a problem, they usually want to be heard before being fixed. Listen fully, then ask, "Do you want my advice or just my ear?"', 'When did you last just listen?',
     'पहले सुनें, सलाह बाद में', 'जब बच्चा कोई परेशानी बताता है, वो अक्सर पहले सुना जाना चाहता है। पूरा सुनें, फिर पूछें, "सलाह चाहिए या बस बात सुनूँ?"', 'आपने आख़िरी बार कब सिर्फ़ सुना था?'],
    ['Praise effort, not only results', 'Saying "you worked so hard" builds persistence. Praising only marks can make children afraid of trying hard things.', 'What effort can you praise today?',
     'नतीजे नहीं, मेहनत की तारीफ़', '"तुमने बहुत मेहनत की" कहने से हिम्मत बढ़ती है। सिर्फ़ नंबरों की तारीफ़ से बच्चे मुश्किल काम से डरने लगते हैं।', 'आज आप किस मेहनत की तारीफ़ कर सकते हैं?'],
    ['Children copy what they see', 'How you handle stress, phones and anger teaches more than any lecture. Show the habit you want to see.', 'Which habit of yours would you like your child to copy?',
     'बच्चे वही सीखते हैं जो देखते हैं', 'आप तनाव, फ़ोन और गुस्से को कैसे संभालते हैं, ये किसी भाषण से ज़्यादा सिखाता है। जो आदत चाहते हैं, वो खुद दिखाएँ।', 'आपकी कौन-सी आदत आप चाहेंगे कि बच्चा अपनाए?'],
    ['Ten minutes of full attention', 'Ten minutes a day with no phone, just your child and their topic, can mean more than a whole distracted evening.', 'When can you give ten phone-free minutes today?',
     'दस मिनट पूरा ध्यान', 'दिन के दस मिनट बिना फ़ोन, सिर्फ़ बच्चे और उसकी बात के साथ, पूरी बिखरी हुई शाम से ज़्यादा मायने रखते हैं।', 'आज आप दस मिनट बिना फ़ोन कब दे सकते हैं?'],
    ['Compare less, connect more', 'Comparing a child with cousins or classmates rarely motivates. It often makes them hide their struggles from you.', 'What makes your child unique?',
     'तुलना कम, जुड़ाव ज़्यादा', 'बच्चे की तुलना रिश्तेदारों या सहपाठियों से करने से शायद ही प्रेरणा मिलती है। अक्सर वो अपनी परेशानियाँ छुपाने लगते हैं।', 'आपके बच्चे को खास क्या बनाता है?'],
    ['Name the feeling', 'Helping a child name a feeling ("you seem disappointed") calms them faster than "don’t cry" or "it’s nothing".', 'What feeling did your child show today?',
     'भावना को नाम दें', 'भावना को नाम देने में मदद करना ("लगता है तुम निराश हो") "रोओ मत" या "कुछ नहीं हुआ" से जल्दी शांत करता है।', 'आज बच्चे ने कौन-सी भावना दिखाई?'],
    ['Boundaries with warmth', 'Clear rules given kindly make children feel safe. Explain the reason, stay calm and be consistent.', 'Which rule at home needs a clearer reason?',
     'प्यार के साथ सीमाएँ', 'प्यार से दिए गए साफ़ नियम बच्चों को सुरक्षित महसूस कराते हैं। कारण बताएँ, शांत रहें और नियम पर टिके रहें।', 'घर के किस नियम का कारण और साफ़ होना चाहिए?'],
    ['Sleep is the base', 'Tired children and adults argue more and learn less. Protect bedtime like you protect exam time.', 'What time does everyone at home sleep?',
     'नींद ही नींव है', 'थके बच्चे और बड़े ज़्यादा झगड़ते हैं और कम सीखते हैं। सोने के समय को परीक्षा के समय जितना ज़रूरी मानें।', 'घर में सब कितने बजे सोते हैं?'],
    ['Repair after a fight', 'Everyone loses their temper sometimes. What matters is coming back: "I shouted, I am sorry, let’s try again."', 'Is there a conversation you need to repair?',
     'झगड़े के बाद रिश्ता जोड़ें', 'कभी-कभी सबका गुस्सा निकल जाता है। ज़रूरी है वापस आना: "मैं चिल्लाया, माफ़ करना, चलो फिर से बात करें।"', 'क्या कोई बातचीत है जिसे सुधारना ज़रूरी है?'],
    ['Interest before career', 'Ask what your child enjoys and why before discussing careers. Interests that last often point to the right path.', 'What does your child talk about with excitement?',
     'करियर से पहले रुचि', 'करियर की बात से पहले पूछें कि बच्चे को क्या पसंद है और क्यों। लंबे समय तक बनी रुचि अक्सर सही रास्ता दिखाती है।', 'बच्चा किस बारे में उत्साह से बात करता है?'],
    ['Phones at the table', 'Meals without screens are some of the best talking time a family has. Start with one phone-free meal a day.', 'Which meal can be phone-free?',
     'खाने की मेज़ पर फ़ोन नहीं', 'बिना स्क्रीन का खाना परिवार की सबसे अच्छी बातचीत का समय है। दिन में एक खाना फ़ोन-मुक्त करके शुरू करें।', 'कौन-सा खाना फ़ोन-मुक्त हो सकता है?'],
    ['Look after yourself too', 'A tired, stressed adult cannot pour from an empty cup. Your rest, health and friendships matter for your family.', 'What is one thing you will do for yourself today?',
     'अपना भी ख्याल रखें', 'थका और तनाव में रहने वाला बड़ा खाली बर्तन से नहीं दे सकता। आपका आराम, सेहत और दोस्ती परिवार के लिए भी ज़रूरी हैं।', 'आज आप अपने लिए कौन-सा एक काम करेंगे?'],
    ['Ask open questions', '"How was school?" gets "fine". Try "What made you laugh today?" or "What was hard today?"', 'Which open question will you ask tonight?',
     'खुले सवाल पूछें', '"स्कूल कैसा रहा?" का जवाब होता है "ठीक"। पूछें "आज किस बात पर हँसी आई?" या "आज क्या मुश्किल लगा?"', 'आज रात आप कौन-सा खुला सवाल पूछेंगे?'],
    ['Mistakes are safe here', 'When children are not afraid of punishment for every mistake, they tell you the truth, including when they are in trouble.', 'How do you react when your child makes a mistake?',
     'यहाँ गलती करना सुरक्षित है', 'जब बच्चों को हर गलती पर सज़ा का डर नहीं होता, वो सच बताते हैं, मुश्किल में होने पर भी।', 'जब बच्चा गलती करता है तो आप कैसे प्रतिक्रिया देते हैं?'],
    ['Online safety is a talk, not a ban', 'Talk about strangers, privacy and what to do if something online feels wrong. A child who can tell you is safer than one who hides.', 'Does your child know they can tell you anything online?',
     'ऑनलाइन सुरक्षा: बातचीत, पाबंदी नहीं', 'अनजान लोगों, निजता और ऑनलाइन कुछ गलत लगने पर क्या करें, इस पर बात करें। जो बच्चा आपको बता सकता है, वो छुपाने वाले से ज़्यादा सुरक्षित है।', 'क्या बच्चा जानता है कि ऑनलाइन कुछ भी हो तो आपको बता सकता है?'],
    ['Same chores for all', 'When sons and daughters share the same chores, both learn independence and respect.', 'Are chores at home shared fairly?',
     'सबके लिए बराबर काम', 'जब बेटे और बेटियाँ घर के काम बराबर बाँटते हैं, दोनों आत्मनिर्भरता और सम्मान सीखते हैं।', 'क्या घर के काम बराबर बँटे हैं?'],
    ['Exam stress is real', 'Before exams, children need calm more than pressure. Keep food, sleep and reassurance steady.', 'What can make exam time calmer at home?',
     'परीक्षा का तनाव सच्चा है', 'परीक्षा से पहले बच्चों को दबाव से ज़्यादा शांति चाहिए। खाना, नींद और भरोसा बनाए रखें।', 'घर में परीक्षा का समय शांत कैसे बन सकता है?'],
    ['Notice the good', 'Catch your child being kind, honest or helpful and say so. What we notice grows.', 'What good thing did you notice today?',
     'अच्छाई पर ध्यान दें', 'जब बच्चा दयालु, ईमानदार या मददगार हो तो उसे बताएँ। जिस पर हम ध्यान देते हैं, वो बढ़ता है।', 'आज आपने कौन-सी अच्छी बात देखी?'],
    ['Signs to watch', 'Big changes in sleep, food, friends or mood lasting two weeks or more are a sign to talk, and to get help if needed.', 'Have you noticed any lasting change in someone at home?',
     'इन संकेतों पर ध्यान दें', 'नींद, खाने, दोस्तों या मूड में दो हफ़्ते या ज़्यादा चलने वाला बड़ा बदलाव बात करने का, और ज़रूरत हो तो मदद लेने का संकेत है।', 'क्या आपने घर में किसी में लंबा बदलाव देखा है?'],
    ['Let them choose', 'Small daily choices (which shirt, which subject first) build decision-making for the big choices later.', 'Which choice can you hand over to your child?',
     'उन्हें चुनने दें', 'रोज़ के छोटे फ़ैसले (कौन-सी कमीज़, कौन-सा विषय पहले) आगे के बड़े फ़ैसलों की तैयारी कराते हैं।', 'कौन-सा फ़ैसला आप बच्चे को सौंप सकते हैं?'],
    ['Calm voice, clear words', 'When things heat up, lower your voice and slow down. Shouting raises the other person’s voice too.', 'What helps you stay calm in an argument?',
     'शांत आवाज़, साफ़ शब्द', 'जब माहौल गरम हो, आवाज़ धीमी करें और धीरे बोलें। चिल्लाने से दूसरे की आवाज़ भी ऊँची हो जाती है।', 'बहस में शांत रहने में आपको क्या मदद करता है?'],
    ['A teacher’s word lasts', 'Students remember how a teacher made them feel for years. One encouraging line can change a year.', 'Which student needs your encouragement today?',
     'शिक्षक के शब्द याद रहते हैं', 'छात्र सालों तक याद रखते हैं कि शिक्षक ने उन्हें कैसा महसूस कराया। एक हौसला देने वाली बात पूरा साल बदल सकती है।', 'आज किस छात्र को आपके हौसले की ज़रूरत है?'],
    ['Money talk at home', 'Talking openly about saving and spending teaches children planning, and stops them feeling guilty about costs.', 'What money habit can you share with your child?',
     'घर में पैसों की बात', 'बचत और खर्च पर खुलकर बात करने से बच्चे योजना बनाना सीखते हैं, और खर्चों को लेकर अपराध-बोध नहीं होता।', 'कौन-सी पैसों की आदत आप बच्चे के साथ बाँट सकते हैं?'],
    ['Gratitude is contagious', 'Sharing one good thing from the day at dinner makes the whole family notice the good more often.', 'What was good in your family today?',
     'शुक्रगुज़ारी फैलती है', 'खाने पर दिन की एक अच्छी बात बाँटने से पूरा परिवार अच्छाई पर ज़्यादा ध्यान देने लगता है।', 'आज आपके परिवार में क्या अच्छा हुआ?'],
    ['Play is learning', 'Games, sport and free play build focus, teamwork and problem solving. They are not a waste of study time.', 'When did your family last play together?',
     'खेल भी सीखना है', 'खेल, स्पोर्ट्स और खुला खेल ध्यान, टीमवर्क और समस्या हल करना सिखाते हैं। ये पढ़ाई का समय बर्बाद नहीं करते।', 'आपके परिवार ने आख़िरी बार कब साथ खेला?'],
    ['Your stress is not their job', 'Children should not carry adult worries about money or relationships. Share what they need to know, kindly and simply.', 'Is there a worry you can lift off your child?',
     'आपका तनाव उनका बोझ नहीं', 'बच्चों को पैसे या रिश्तों की बड़ों वाली चिंता नहीं उठानी चाहिए। जितना ज़रूरी हो उतना, प्यार और सरलता से बताएँ।', 'क्या कोई चिंता है जो आप बच्चे से हटा सकते हैं?'],
    ['Small rituals, big bonds', 'A goodnight chat, a Sunday walk, a weekly treat: small repeated rituals make children feel secure.', 'What small ritual could your family start?',
     'छोटी रस्में, गहरे रिश्ते', 'सोने से पहले बातचीत, रविवार की सैर, हफ़्ते की कोई खास चीज़: छोटी दोहराई जाने वाली रस्में बच्चों को सुरक्षा देती हैं।', 'आपका परिवार कौन-सी छोटी रस्म शुरू कर सकता है?'],
    ['Ask for help is strength', 'Seeing a counsellor is like seeing a doctor for the mind. Early help prevents bigger problems.', 'Who could you talk to if things feel heavy?',
     'मदद लेना ताकत है', 'काउंसलर से मिलना मन के डॉक्टर से मिलने जैसा है। जल्दी मदद बड़ी परेशानियों से बचाती है।', 'अगर मन भारी लगे तो आप किससे बात कर सकते हैं?'],
    ['Celebrate progress', 'Mark small wins: a better grade, a habit kept, a hard talk done well. Progress noticed is progress repeated.', 'What small win can you celebrate this week?',
     'प्रगति का जश्न', 'छोटी जीत मनाएँ: बेहतर नंबर, निभाई गई आदत, अच्छी तरह की गई मुश्किल बात। जिस प्रगति पर ध्यान जाता है, वो दोहराई जाती है।', 'इस हफ़्ते आप कौन-सी छोटी जीत मना सकते हैं?'],
    ['Tomorrow is a fresh page', 'If today went badly, you can start again tomorrow. Children learn resilience from adults who begin again.', 'What will you do differently tomorrow?',
     'कल नया पन्ना है', 'अगर आज ठीक नहीं गया, तो कल फिर शुरू कर सकते हैं। बच्चे फिर से शुरुआत करने वाले बड़ों से हिम्मत सीखते हैं।', 'कल आप क्या अलग करेंगे?']
  ]
};
const TD_GRAT = [
  ['Who helped you today?', 'आज किसने आपकी मदद की?'], ['What made you smile today?', 'आज किस बात पर मुस्कान आई?'],
  ['What is something you are glad you have?', 'ऐसी कौन-सी चीज़ है जिसके होने से आप खुश हैं?'], ['What went better than you expected?', 'क्या उम्मीद से बेहतर हुआ?'],
  ['What did you learn today?', 'आज आपने क्या सीखा?'], ['Who are you thankful for, and why?', 'आप किसके शुक्रगुज़ार हैं, और क्यों?'],
  ['What small comfort did you enjoy today?', 'आज किस छोटे सुख का आनंद लिया?'], ['What did your body let you do today?', 'आज आपके शरीर ने आपको क्या करने दिया?'],
  ['What is a kind thing someone said or did?', 'किसी ने कौन-सी अच्छी बात कही या की?'], ['What is something beautiful you noticed?', 'आज आपने कौन-सी सुंदर चीज़ देखी?'],
  ['What are you proud of today?', 'आज आपको किस बात पर गर्व है?'], ['What made today easier?', 'आज के दिन को किस चीज़ ने आसान बनाया?'],
  ['Which food did you enjoy today?', 'आज कौन-सा खाना अच्छा लगा?'], ['What chance or opportunity do you have that others may not?', 'आपके पास ऐसा कौन-सा मौका है जो शायद दूसरों के पास न हो?']
];
const TD_PARENTQ = [
  ['What was the best part of your day?', 'आज का सबसे अच्छा हिस्सा क्या था?'], ['Who did you sit with at lunch?', 'खाने के समय किसके साथ बैठे?'],
  ['What made you laugh today?', 'आज किस बात पर हँसी आई?'], ['Was anything hard today?', 'क्या आज कुछ मुश्किल लगा?'],
  ['If you could learn any skill, what would it be?', 'अगर कोई भी हुनर सीख सकते, तो कौन-सा?'], ['Who is the kindest person in your class?', 'आपकी क्लास में सबसे दयालु कौन है?'],
  ['What is something you would like to try this month?', 'इस महीने आप क्या आज़माना चाहेंगे?'], ['What is one thing I could do to help you more?', 'मैं आपकी और कैसे मदद कर सकता/सकती हूँ?'],
  ['What did you learn today that surprised you?', 'आज ऐसा क्या सीखा जिससे हैरानी हुई?'], ['What do you like doing with me?', 'आपको मेरे साथ क्या करना अच्छा लगता है?'],
  ['Which subject feels easiest right now, and which feels hardest?', 'अभी कौन-सा विषय सबसे आसान और कौन-सा सबसे मुश्किल लगता है?'], ['If you had a free day, how would you spend it?', 'अगर पूरा दिन खाली होता, तो कैसे बिताते?'],
  ['What makes a good friend?', 'अच्छा दोस्त कैसा होता है?'], ['What are you looking forward to?', 'आप किस चीज़ का इंतज़ार कर रहे हैं?'],
  ['Is anyone at school being unkind to you or someone else?', 'क्या स्कूल में कोई आपके या किसी और के साथ बुरा बर्ताव कर रहा है?'], ['What is something online you enjoyed this week?', 'इस हफ़्ते ऑनलाइन क्या अच्छा लगा?'],
  ['What would you do if you were the principal for a day?', 'अगर एक दिन के लिए प्रिंसिपल होते तो क्या करते?'], ['What worry would you like to share?', 'कोई चिंता जो बाँटना चाहेंगे?'],
  ['What job looks interesting to you, and why?', 'कौन-सा काम आपको दिलचस्प लगता है, और क्यों?'], ['What is one thing you are proud of this week?', 'इस हफ़्ते किस एक बात पर आपको गर्व है?']
];
const TD_CLASSQ = [
  ['What is one thing that makes you feel calm?', 'कौन-सी एक चीज़ आपको शांत महसूस कराती है?'], ['Share a time someone was kind to you.', 'वो समय बताएँ जब किसी ने आपके साथ अच्छा किया।'],
  ['If you could invent anything, what would it be?', 'अगर कुछ भी आविष्कार कर सकते, तो क्या?'], ['What is a skill you learned outside school?', 'स्कूल के बाहर सीखा कोई हुनर बताएँ।'],
  ['What does respect look like in our class?', 'हमारी क्लास में सम्मान कैसा दिखता है?'], ['What helps you focus when studying?', 'पढ़ते समय ध्यान लगाने में क्या मदद करता है?'],
  ['Name one food that gives you energy.', 'एक खाना बताएँ जो आपको ऊर्जा देता है।'], ['What should you do if something online makes you uncomfortable?', 'अगर ऑनलाइन कुछ असहज लगे तो क्या करना चाहिए?'],
  ['Who is someone you admire, and why?', 'आप किसकी सराहना करते हैं, और क्यों?'], ['What is one way to help a new student feel welcome?', 'नए छात्र को अपनापन महसूस कराने का एक तरीका बताएँ।'],
  ['How do you cheer yourself up after a bad day?', 'बुरे दिन के बाद आप खुद को कैसे खुश करते हैं?'], ['What job would you like to try for one day?', 'एक दिन के लिए कौन-सा काम करके देखना चाहेंगे?'],
  ['What is one rule that keeps us safe?', 'एक नियम बताएँ जो हमें सुरक्षित रखता है।'], ['What are you thankful for this week?', 'इस हफ़्ते आप किस बात के लिए शुक्रगुज़ार हैं?'],
  ['How can we disagree without being unkind?', 'बिना बुरा बर्ताव किए असहमति कैसे जताएँ?'], ['What is your favourite way to move your body?', 'शरीर को चलाने का आपका पसंदीदा तरीका क्या है?']
];
const TD_MOOD = [
  ['Very low', 'बहुत उदास', '😞'], ['Low', 'उदास', '🙁'], ['Okay', 'ठीक-ठाक', '😐'], ['Good', 'अच्छा', '🙂'], ['Great', 'बहुत अच्छा', '😄']];
const TD_FEEL = [['calm', 'शांत'], ['happy', 'खुश'], ['tired', 'थका हुआ'], ['worried', 'चिंतित'], ['angry', 'गुस्से में'], ['lonely', 'अकेला'], ['excited', 'उत्साहित'], ['stressed', 'तनाव में'], ['bored', 'ऊबा हुआ'], ['grateful', 'शुक्रगुज़ार']];
const TD_HABITS = {
  young: [['Drink 8 glasses of water', '8 गिलास पानी'], ['Read for 20 minutes', '20 मिनट पढ़ना'], ['No phone after 10 pm', 'रात 10 बजे के बाद फ़ोन नहीं'], ['30 minutes of play or exercise', '30 मिनट खेल या व्यायाम'], ['Sleep by 10:30 pm', 'रात 10:30 तक सोना'], ['Revise today’s lessons', 'आज के पाठ दोहराना'], ['Eat a fruit', 'एक फल खाना']],
  grown: [['Drink 8 glasses of water', '8 गिलास पानी'], ['10 phone-free minutes with my child', 'बच्चे के साथ 10 मिनट बिना फ़ोन'], ['A 20-minute walk', '20 मिनट की सैर'], ['Sleep by 11 pm', 'रात 11 बजे तक सोना'], ['Phone-free meal', 'बिना फ़ोन का खाना'], ['5 minutes of quiet breathing', '5 मिनट शांत साँस'], ['Read 10 pages', '10 पेज पढ़ना']]
};

// Career of the day: [id, name, Hindi name, field, Hindi field, a degree route, one line, Hindi line]
const TD_CAREERS = [["ai", "AI & Machine Learning Engineer", "AI और मशीन लर्निंग इंजीनियर", "Technology & AI", "टेक्नोलॉजी और AI", "B.Tech CSE / AI & ML / Data Science", "AI/ML is India’s fastest-growing hiring segment in 2026;", "आप खुद AI बनाते हैं। यहाँ माँग सबसे तेज़ी से बढ़ रही है; हर साल नए मॉडल सीखते रहें।"], ["data", "Data Scientist / Data Analyst", "डेटा साइंटिस्ट / डेटा एनालिस्ट", "Technology & AI", "टेक्नोलॉजी और AI", "B.Sc Statistics / Data Science, IIT Madras BS in Data Science, B.Tech", "Big-data specialists are the fastest-growing job in global jobs reports for 2025.", "AI टूल जल्दी चार्ट और क्वेरी बना देते हैं; सही सवाल पूछने और नतीजे समझाने वाले विश्लेषक सबसे आगे रहते हैं।"], ["cyber", "Cybersecurity Specialist", "साइबर सुरक्षा विशेषज्ञ", "Technology & AI", "टेक्नोलॉजी और AI", "B.Tech CSE (Cybersecurity), B.Sc / BCA Cyber Security + industry security certifications", "Networks and cybersecurity is the second fastest-growing skill to 2030 (global jobs reports).", "हमलावर और रक्षक दोनों AI का उपयोग करते हैं। AI से होने वाले खतरों को पहचानने वाले विशेषज्ञों की भारी कमी है।"], ["soft", "Software / App Developer", "सॉफ़्टवेयर / ऐप डेवलपर", "Technology & AI", "टेक्नोलॉजी और AI", "B.Tech CSE / IT, BCA, B.Sc Computer Science", "Demand is shifting to high-value roles;", "AI साधारण कोड लिख देता है, इसलिए शुरुआती कोडिंग नौकरियाँ बदल रही हैं। डिज़ाइन, टेस्टिंग और समस्या-समाधान ज़्यादा अहम हो गए हैं।"], ["vlsi", "Semiconductor / Chip Design (VLSI) Engineer", "चिप डिज़ाइन (VLSI) इंजीनियर", "Engineering & Manufacturing", "इंजीनियरिंग और विनिर्माण", "B.Tech ECE / EEE, then M.Tech VLSI", "India’s semiconductor push is creating chip-design and fab roles;", "AI को चिप चाहिए, इसलिए चिप डिज़ाइनरों की माँग बढ़ रही है। AI टूल चिप डिज़ाइन को भी तेज़ करते हैं।"], ["robot", "Robotics & Automation Engineer", "रोबोटिक्स और ऑटोमेशन इंजीनियर", "Engineering & Manufacturing", "इंजीनियरिंग और विनिर्माण", "B.Tech Mechatronics / Robotics / Mechanical / ECE", "Robotics technician ranks among India’s fastest-growing jobs.", "AI रोबोट को समझदार बनाता है, इसलिए ज़्यादा फ़ैक्टरियाँ ऑटोमेशन अपना रही हैं। AI के साथ यह क्षेत्र भी बढ़ता है।"], ["ev", "EV & Renewable-Energy Engineer", "EV और नवीकरणीय ऊर्जा इंजीनियर", "Green & Sustainability", "हरित और टिकाऊ विकास", "B.Tech Electrical / Mechanical / Energy Engineering", "Renewable-energy and EV specialists are among the 15 fastest-growing jobs in global reports.", "AI बिजली की माँग का अनुमान लगाता है और बैटरी व ग्रिड संभालता है; डेटा समझने वाले इंजीनियर सबसे अच्छा करते हैं।"], ["civil", "Civil & Infrastructure Engineer (BIM)", "सिविल इंजीनियर / BIM", "Engineering & Manufacturing", "इंजीनियरिंग और विनिर्माण", "B.Tech Civil Engineering", "Infrastructure spending and smart cities keep demand steady;", "AI डिज़ाइन जाँच, योजना और साइट सुरक्षा में मदद करता है। साइट पर निर्णय और नेतृत्व इंसान का ही रहता है।"], ["mech", "Mechanical / Aerospace Engineer", "मैकेनिकल / एयरोस्पेस इंजीनियर", "Engineering & Manufacturing", "इंजीनियरिंग और विनिर्माण", "B.Tech Mechanical / Aerospace", "Manufacturing, aviation and space sectors are expanding hiring.", "AI आधारित सिमुलेशन और डिज़ाइन काम को तेज़ करते हैं; व्यावहारिक परीक्षण और विवेक ज़रूरी बने रहते हैं।"], ["ame", "Aircraft Maintenance Engineer / Drone Specialist", "विमान रखरखाव इंजीनियर / ड्रोन", "Aviation", "विमानन", "DGCA-approved AME licence course, B.Sc Aviation", "Aircraft maintenance engineer topped India’s 2025 rising-jobs lists.", "AI बताता है कि किस पुर्ज़े की मरम्मत कब चाहिए। हर विमान को अब भी लाइसेंसधारी इंजीनियर ही मंज़ूरी देते हैं।"], ["pilot", "Commercial Pilot", "कमर्शियल पायलट", "Aviation", "विमानन", "Commercial Pilot Licence (CPL) training", "Fleet expansion by Indian airlines is driving pilot demand;", "ऑटोपायलट और AI हर साल ज़्यादा मदद करते हैं, लेकिन एयरलाइनों को कॉकपिट में अब भी दो प्रशिक्षित पायलट चाहिए।"], ["doc", "Doctor (MBBS)", "डॉक्टर (MBBS)", "Healthcare & Life Sciences", "स्वास्थ्य और जीवन विज्ञान", "MBBS, then MD / MS specialisation", "Healthcare is among India’s fastest-growing sectors;", "AI स्कैन पढ़कर जल्दी निदान सुझाता है। फ़ैसले, जाँच और देखभाल डॉक्टर ही करते हैं।"], ["allied", "Allied Health (Lab, Radiography, Optometry, OT)", "एलाइड हेल्थ (लैब, रेडियोग्राफ़ी, ऑप्टोमेट्री, OT)", "Healthcare & Life Sciences", "स्वास्थ्य और जीवन विज्ञान", "B.Sc Medical Lab Technology, Radiography / Imaging, Optometry, Occupational Therapy", "Diagnostics and eye-care chains are expanding;", "AI लैब और इमेजिंग रिपोर्ट में मदद करता है। मरीज़ की हाथों से देखभाल को ऑटोमेट नहीं किया जा सकता।"], ["clin", "Clinical Research & Pharmacovigilance", "क्लिनिकल रिसर्च और फ़ार्माकोविजिलेंस", "Healthcare & Life Sciences", "स्वास्थ्य और जीवन विज्ञान", "B.Pharm, Pharm.D, B.Sc Life Sciences + PG Diploma in Clinical Research", "Named by recruiters as one of the fastest-growing healthcare areas in India in 2026.", "AI दवा खोज और सुरक्षा निगरानी तेज़ करता है; विज्ञान और डेटा दोनों जानने वालों की माँग है।"], ["bio", "Biotechnologist / Life-Science Researcher", "बायोटेक्नोलॉजिस्ट", "Healthcare & Life Sciences", "स्वास्थ्य और जीवन विज्ञान", "B.Tech / B.Sc Biotechnology, BS-MS (IISER)", "Biotech, genomics and bio-manufacturing are growing with government support.", "AI प्रोटीन की संरचना बताता है और शोध तेज़ करता है। कोडिंग जानने वाले जीवविज्ञानी आगे रहते हैं।"], ["psy", "Psychologist / Counsellor / Behavioural Therapist", "मनोवैज्ञानिक / बिहेवियरल थेरेपिस्ट", "People & Wellbeing", "लोग और कल्याण", "BA / B.Sc Psychology, MA / M.Sc", "Behavioural therapist is among India’s fastest-growing jobs;", "AI चैट ऐप थोड़ा सहारा देते हैं, लेकिन असली थेरेपी और संकट में प्रशिक्षित लोग ही चाहिए। AI को औज़ार की तरह उपयोग करें, विकल्प की तरह नहीं।"], ["teach", "Teacher / EdTech Specialist", "शिक्षक / एडटेक", "People & Wellbeing", "लोग और कल्याण", "4-year ITEP (integrated B.Ed) or a subject degree + B.Ed", "Educators are among the largest-growing job groups worldwide (global jobs reports);", "AI ट्यूटर अभ्यास और फ़ीडबैक देते हैं। शिक्षक मार्गदर्शन, प्रेरणा और मेंटरिंग की ओर बढ़ रहे हैं।"], ["ca", "Chartered Accountant", "चार्टर्ड अकाउंटेंट (CA)", "Finance & Commerce", "वित्त और वाणिज्य", "CA (ICAI) Foundation → Intermediate → Final, often with B.Com", "Steady demand from companies, GCCs and global firms;", "AI बहीखाता और साधारण ऑडिट करता है। टैक्स, रणनीति और धोखाधड़ी पर सलाह देने वाले CA की कीमत बढ़ती है।"], ["fin", "Financial Analyst / Fintech & Investment", "फ़ाइनेंशियल एनालिस्ट / फ़िनटेक", "Finance & Commerce", "वित्त और वाणिज्य", "B.Com (Hons), BBA Finance, B.Sc Economics", "Fintech engineers are among the three fastest-growing jobs in global reports.", "रोबो-सलाहकार और AI ट्रेडिंग टूल आम हैं; जोखिम आँकने और फ़ैसले समझाने वाले विश्लेषकों की माँग बनी रहती है।"], ["act", "Actuary / Risk & Compliance Analyst", "एक्चुअरी / जोखिम विशेषज्ञ", "Finance & Commerce", "वित्त और वाणिज्य", "B.Sc Actuarial Science / Statistics", "Insurance was India’s fastest-growing hiring sector in 2026 (Indian hiring data).", "AI ज़्यादा गणनाएँ करता है; नए जोखिम (जलवायु, साइबर, स्वास्थ्य) समझने वाले एक्चुअरी चाहिए।"], ["bank", "Banking & Insurance Professional", "बैंकिंग", "Finance & Commerce", "वित्त और वाणिज्य", "B.Com, BBA or any graduation", "Stable government and private jobs;", "चैटबॉट और AI सामान्य बैंकिंग व लोन जाँच संभालते हैं। काउंटर की नौकरियाँ घटेंगी; डिजिटल बैंकिंग, जोखिम और ग्राहक संबंध में भूमिकाएँ बढ़ेंगी।"], ["ent", "Entrepreneur / Startup Founder", "उद्यमी (एंटरप्रेन्योर)", "Business & Management", "व्यवसाय और प्रबंधन", "BBA, B.Tech, IPM, any degree + incubators and startup programmes", "India has one of the world’s largest startup ecosystems;", "AI टूल व्यवसाय शुरू करना सस्ता बनाते हैं: बाज़ार शोध, डिज़ाइन और मार्केटिंग महीनों के बजाय दिनों में।"], ["mkt", "Marketing & Brand / Digital Marketing Manager", "मार्केटिंग / ब्रांड मैनेजर", "Business & Management", "व्यवसाय और प्रबंधन", "BBA, BMS, B.Com", "Marketing strategist is on India’s 2026 rising-jobs lists;", "AI विज्ञापन लिखता है और ग्राहक चुनता है। लोगों और डेटा को समझने वाले मार्केटर काम की अगुवाई करते हैं।"], ["cons", "Management Consultant / Business Analyst", "मैनेजमेंट कंसल्टेंट", "Business & Management", "व्यवसाय और प्रबंधन", "BBA, B.Com, B.Tech, then MBA", "Business and growth skills are among the fastest-rising skill groups in 2026.", "AI विश्लेषण और स्लाइड का पहला मसौदा बनाता है; उलझी समस्याएँ सुलझाने और भरोसा जीतने वाले कंसल्टेंट कीमती रहते हैं।"], ["hr", "Human Resources & Talent Manager", "HR और टैलेंट मैनेजर", "Business & Management", "व्यवसाय और प्रबंधन", "BBA, BA Psychology", "Talent management is in the top-10 fastest-growing skills in global reports.", "AI CV छाँटता है और कर्मचारियों के सवालों के जवाब देता है। HR संस्कृति, निष्पक्षता और कठिन बातचीत पर ध्यान देता है।"], ["law", "Lawyer / Corporate Legal Advisor", "वकील", "Law & Public Service", "कानून और जन सेवा", "5-year BA LLB / BBA LLB (NLUs)", "Corporate, tech and IP law are growing fields.", "AI केस लॉ खोजता है और अनुबंध का मसौदा बनाता है। बहस, बातचीत और विवेक वाले वकील ज़रूरी रहते हैं।"], ["civ", "Civil Services Officer (IAS / IPS / IFS)", "सिविल सेवा (IAS/IPS आदि)", "Law & Public Service", "कानून और जन सेवा", "Any graduation", "Highly competitive;", "AI डेटा और सेवाओं में मदद करता है। अधिकारी ही फ़ैसले लेते हैं, टीम चलाते हैं और जनता के प्रति जवाबदेह रहते हैं।"], ["def", "Defence Officer (Army / Navy / Air Force)", "रक्षा अधिकारी", "Law & Public Service", "कानून और जन सेवा", "NDA after Class 12", "Respected, stable career;", "ड्रोन, AI निगरानी और साइबर युद्ध रक्षा को बदल रहे हैं; तकनीक समझने वाले अधिकारियों की कद्र है।"], ["ux", "UI/UX & Product Designer", "UI/UX डिज़ाइनर", "Design & Creative", "डिज़ाइन और रचनात्मक", "B.Des (IITs, NID, NIFT), Interaction / Communication Design", "Every digital product needs designers;", "AI जल्दी स्क्रीन बना देता है। उपयोगकर्ताओं को समझने और असली लोगों से परखने वाले डिज़ाइनरों की माँग बनी है।"], ["anim", "Animation, VFX & Game Designer", "एनीमेशन / VFX / गेम आर्टिस्ट", "Design & Creative", "डिज़ाइन और रचनात्मक", "B.Des Animation, B.Sc Animation & VFX, Game Design programmes", "India’s AVGC (animation, VFX, gaming, comics) sector is a government priority.", "AI एनीमेशन और इफ़ेक्ट्स तेज़ करता है; अपनी शैली और कहानी कहने वाले कलाकार अलग दिखते हैं।"], ["media", "Content Creator / Journalist / Digital Media", "कंटेंट क्रिएटर / पत्रकार", "Design & Creative", "डिज़ाइन और रचनात्मक", "BA Journalism & Mass Communication (BJMC), Media Studies", "Creators are among the fastest-growing roles in 2026;", "AI साधारण खबरें लिखता और वीडियो एडिट करता है। मौलिक रिपोर्टिंग, खोजी पत्रकारिता और भरोसेमंद आवाज़ की कीमत बढ़ती है।"], ["arch", "Architect", "आर्किटेक्ट", "Design & Creative", "डिज़ाइन और रचनात्मक", "B.Arch (5 years)", "Green building and urban design are growing specialisations.", "AI ड्राफ़्टिंग और विकल्पों में मदद करता है; आर्किटेक्ट अवधारणा, ग्राहक और साइट की वास्तविकता पर ध्यान देते हैं।"], ["fash", "Fashion / Interior Designer", "फ़ैशन / इंटीरियर डिज़ाइनर", "Design & Creative", "डिज़ाइन और रचनात्मक", "B.Des Fashion / Interior / Textile (NIFT, NID)", "Interior design consultant appears on 2026 city rising-job lists.", "AI ट्रेंड बताता है और नमूने बनाता है; मज़बूत निजी शैली और हुनर वाले डिज़ाइनर अलग दिखते हैं।"], ["envsci", "Environmental Scientist / Sustainability Analyst", "पर्यावरण वैज्ञानिक / सस्टेनेबिलिटी", "Green & Sustainability", "हरित और टिकाऊ विकास", "B.Sc Environmental Science, B.Tech Environmental Engineering", "Environmental stewardship entered the top-10 fastest-growing skills in global reports;", "AI जलवायु और प्रदूषण के मॉडल बनाता है; फ़ील्ड वर्क और डेटा दोनों जानने वाले वैज्ञानिकों की माँग है।"], ["agri", "Agri-Tech & Food Technologist", "एग्री-टेक और फ़ूड टेक्नोलॉजिस्ट", "Green & Sustainability", "हरित और टिकाऊ विकास", "B.Sc Agriculture, B.Tech Food Technology / Agricultural Engineering", "Farmworkers and food systems are among the largest-growing job groups in global reports;", "AI, सेंसर और ड्रोन खेती और खाद्य प्रसंस्करण को दिशा देते हैं; एग्री-टेक नौकरियाँ तेज़ी से बढ़ रही हैं।"], ["hosp", "Hospitality, Travel & Tourism Manager", "होटल और पर्यटन", "Hospitality & Services", "आतिथ्य और सेवाएँ", "BHM (NCHM institutes), BBA Tourism / Aviation Services", "Travel and hospitality led hiring rebounds in 2026;", "AI बुकिंग और चेक-इन संभालता है। मेहमान गर्मजोशी और निजी सेवा के लिए ही पैसे देते हैं।"], ["sport", "Sports Science / Fitness & Coaching", "स्पोर्ट्स साइंस", "Hospitality & Services", "आतिथ्य और सेवाएँ", "B.Sc Sports Science, BPEd, sports nutrition and coaching courses", "Sports analytics, fitness and sports medicine are growing with Khelo India and leagues.", "वियरेबल और AI प्रदर्शन मापते हैं; डेटा पढ़कर खिलाड़ियों को प्रेरित करने वाले कोच सबसे अच्छा करते हैं।"], ["music", "Musician / Performing Artist", "संगीतकार / परफ़ॉर्मर", "Design & Creative", "डिज़ाइन और रचनात्मक", "BA / BPA Music or Performing Arts, conservatory diplomas", "Digital platforms open new income streams;", "AI साधारण संगीत बना सकता है; लाइव प्रस्तुति, मौलिकता और श्रोताओं से जुड़ाव ज़्यादा मायने रखते हैं।"], ["scm", "Supply Chain & Logistics Manager", "सप्लाई चेन / लॉजिस्टिक्स मैनेजर", "Business & Management", "व्यवसाय और प्रबंधन", "BBA Logistics, B.Com", "E-commerce, manufacturing and quick commerce are expanding logistics roles.", "AI रास्ते और स्टॉक की योजना बनाता है; रुकावटें और सप्लायर संभालने वाले मैनेजर काम की अगुवाई करते हैं।"], ["social", "Social Worker / Development Professional", "सामाजिक कार्यकर्ता", "People & Wellbeing", "लोग और कल्याण", "BSW, BA Sociology / Social Work", "NGOs, CSR teams and public programmes need trained development professionals.", "AI ज़रूरतमंद लोगों को ढूँढने में मदद करता है; भरोसे और देखभाल का मानवीय काम ऑटोमेट नहीं हो सकता।"], ["pm", "Product Manager", "प्रोडक्ट मैनेजर", "Business & Management", "व्यवसाय और प्रबंधन", "B.Tech / BBA / B.Sc, then MBA", "Product roles grow wherever software and digital services grow;", "AI शोध और प्रोटोटाइप तेज़ करता है, और कई नए प्रोडक्ट AI प्रोडक्ट ही हैं। बढ़ती हुई भूमिका।"], ["pr", "Public Relations & Corporate Communications", "जनसंपर्क (PR) और कॉर्पोरेट कम्युनिकेशन", "Business & Management", "व्यवसाय और प्रबंधन", "BA Mass Communication / Journalism / English, BBA", "Brands, start-ups and governments need people who can explain them clearly online and in the news.", "AI प्रेस नोट का मसौदा बनाता है और मीडिया पर नज़र रखता है; साख, संबंध और संकट संभालना इंसान का काम रहता है।"], ["trans", "Translator / Interpreter / Language Expert", "अनुवादक / दुभाषिया", "Law & Public Service", "कानून और जन सेवा", "BA in a foreign language (French, German, Japanese, Spanish, Korean…), MA Translation Stud", "AI handles routine translation;", "मशीन अनुवाद रोज़मर्रा के पाठ संभालता है। कानूनी, चिकित्सा, साहित्यिक और लाइव अनुवाद के लिए विशेषज्ञ चाहिए।"], ["prof", "Professor / Researcher in a University", "प्रोफ़ेसर / शोधकर्ता", "People & Wellbeing", "लोग और कल्याण", "Bachelor’s and Master’s in your subject, then PhD", "Colleges need PhD teachers in every subject;", "AI शोध और मूल्यांकन में मदद करता है। छात्रों को राह दिखाने और मौलिक शोध करने वाले प्रोफ़ेसर ज़रूरी रहते हैं।"], ["techw", "Technical Writer / Content Strategist", "टेक्निकल राइटर / कंटेंट स्ट्रैटेजिस्ट", "Design & Creative", "डिज़ाइन और रचनात्मक", "Any degree (B.Tech, B.Sc, BA English)", "Software, medical-device and engineering firms need clear manuals and help guides;", "AI पहला मसौदा लिखता है; प्रोडक्ट समझने, सटीकता जाँचने और जानकारी व्यवस्थित करने वाले लेखक चाहिए।"], ["qa", "Software Tester / Quality Analyst", "सॉफ़्टवेयर टेस्टर / क्वालिटी एनालिस्ट", "Technology & AI", "टेक्नोलॉजी और AI", "B.Tech CSE / IT, BCA, B.Sc Computer Science", "Manual testing is shrinking;", "AI टेस्ट केस बनाता है; यह सोचने वाले कि चीज़ें कैसे टूट सकती हैं और जाँच को ऑटोमेट करने वाले टेस्टर कीमती हैं।"], ["chain", "Blockchain & Web3 Developer", "ब्लॉकचेन / वेब3 डेवलपर", "Technology & AI", "टेक्नोलॉजी और AI", "B.Tech CSE / IT, BCA", "A small, fast-changing field;", "AI और ब्लॉकचेन अक्सर सुरक्षा और भुगतान में साथ उपयोग होते हैं; छोटा लेकिन तकनीकी क्षेत्र।"], ["stat", "Statistician / Mathematician", "सांख्यिकीविद / गणितज्ञ", "Science & Research", "विज्ञान और शोध", "B.Stat / B.Math (ISI), B.Sc Mathematics / Statistics, BS-MS", "Statistics underpins AI, data science, public health and finance;", "सांख्यिकी AI की नींव है। AI मॉडल बनाने और जाँचने के लिए मज़बूत सांख्यिकीविद चाहिए।"], ["sportsdata", "Sports Data Analyst", "स्पोर्ट्स डेटा एनालिस्ट", "Science & Research", "विज्ञान और शोध", "B.Sc Statistics / Data Science, B.Tech, B.Sc Sports Science", "Cricket leagues, football clubs and fantasy-sports platforms hire analysts;", "खेलों में AI वीडियो विश्लेषण तेज़ी से बढ़ रहा है; डेटा से कोचिंग करने वाले विश्लेषक नए और कीमती हैं।"], ["forensic", "Forensic Scientist", "फ़ॉरेंसिक वैज्ञानिक", "Science & Research", "विज्ञान और शोध", "B.Sc / M.Sc Forensic Science", "New criminal laws require forensic evidence in serious cases, so state and central labs are expanding.", "AI उंगलियों के निशान, चेहरे और डिजिटल सबूत मिलाने में मदद करता है; विशेषज्ञ नतीजे जाँचते हैं और अदालत में गवाही देते हैं।"], ["astro", "Astrophysicist / Space & Physics Scientist", "खगोल भौतिकविद / अंतरिक्ष वैज्ञानिक", "Science & Research", "विज्ञान और शोध", "BS-MS (IISER, NISER), B.Sc Physics, B.Tech Engineering Physics", "ISRO missions and observatories need researchers;", "AI दूरबीन और उपग्रह का विशाल डेटा छाँटता है; कोडिंग जानने वाले भौतिकविद जल्दी खोज करते हैं।"], ["agron", "Agronomist / Agricultural Scientist", "कृषि वैज्ञानिक (एग्रोनॉमिस्ट)", "Green & Sustainability", "हरित और टिकाऊ विकास", "B.Sc (Hons) Agriculture / Horticulture, then M.Sc and PhD", "Climate-smart farming, crop science and agri-tech need trained scientists;", "AI और उपग्रह डेटा उपज और कीटों का अनुमान लगाते हैं; इन्हें खेत में उपयोग करने वाले वैज्ञानिकों की माँग है।"], ["foodsafe", "Food Safety Officer / Food Quality Analyst", "खाद्य सुरक्षा अधिकारी", "Green & Sustainability", "हरित और टिकाऊ विकास", "B.Sc / B.Tech Food Technology, B.Sc Chemistry or Microbiology", "Packaged and delivered food is booming;", "AI और सेंसर मिलावट जल्दी पकड़ते हैं; निरीक्षण और नियम लागू करने वाले अधिकारी अब भी ज़रूरी हैं।"], ["farm", "Modern Farmer / Agri-Entrepreneur", "आधुनिक किसान / कृषि उद्यमी", "Green & Sustainability", "हरित और टिकाऊ विकास", "B.Sc Agriculture, diploma in agri-business, or short Krishi Vigyan Kendra training", "Drones, organic farming, food processing and farmer producer companies are making farming a business.", "ड्रोन, मौसम ऐप और AI सलाह छोटे किसानों की कमाई बढ़ाते हैं; तकनीक समझने वाले किसान आगे हैं।"], ["director", "Film Director / Producer", "फ़िल्म निर्देशक / निर्माता", "Design & Creative", "डिज़ाइन और रचनात्मक", "BA / B.Sc Film Making, Mass Communication", "Streaming platforms and regional cinema have grown demand;", "AI एडिटिंग, इफ़ेक्ट्स और स्क्रिप्ट में मदद करता है; दृष्टि और कहानी निर्देशक की ही रहती है।"], ["rj", "Radio Jockey / Voice Artist / Anchor", "रेडियो जॉकी / वॉइस आर्टिस्ट", "Design & Creative", "डिज़ाइन और रचनात्मक", "BA Mass Communication, short voice and anchoring courses", "Podcasts, audiobooks and dubbing add work as FM radio grows slowly;", "AI आवाज़ें कुछ साधारण काम ले रही हैं; व्यक्तित्व, हास्य और स्थानीय जुड़ाव लोगों को सुनते रहने पर मजबूर करते हैं।"], ["actor", "Actor / Theatre Artist", "अभिनेता / रंगमंच कलाकार", "Design & Creative", "डिज़ाइन और रचनात्मक", "BA Theatre / Performing Arts", "OTT and regional content create roles, but income is uneven;", "डिजिटल डबल और AI आवाज़ें नए जोखिम हैं; लाइव रंगमंच और सच्चा अभिनय इंसान का ही रहता है।"], ["insurance", "Insurance & Wealth Advisor", "बीमा और वेल्थ सलाहकार", "Finance & Commerce", "वित्त और वाणिज्य", "B.Com, BBA, BBA (Banking & Insurance)", "More families are buying insurance and investing;", "AI पॉलिसी का दाम तय करता है और साधारण क्लेम निपटाता है; भरोसा बनाने और विकल्प समझाने वाले सलाहकार ज़रूरी हैं।"], ["ib", "Investment Banker", "इन्वेस्टमेंट बैंकर", "Finance & Commerce", "वित्त और वाणिज्य", "B.Com, BA Economics, B.Tech", "Deal-making and capital markets are active in India;", "AI वित्तीय मॉडल और शोध तेज़ करता है; विवेक और ग्राहक संबंध केंद्र में रहते हैं।"], ["cs", "Company Secretary", "कंपनी सेक्रेटरी", "Finance & Commerce", "वित्त और वाणिज्य", "CS course of ICSI (Executive and Professional), often with B.Com or LLB", "Every listed and large company needs a company secretary for law and governance.", "AI अनुपालन की तारीखें याद रखता है और फ़ाइलिंग का मसौदा बनाता है; कानूनी विवेक और शासन की सलाह इंसान की रहती है।"], ["police", "Police Officer (Sub-Inspector / DSP)", "पुलिस अधिकारी (SI / DSP)", "Law & Public Service", "कानून और जन सेवा", "Any graduate degree", "Police forces recruit every year;", "AI CCTV, अपराध के पैटर्न और साइबर मामलों में मदद करता है; अधिकारियों को इसे निष्पक्ष और कानूनी तरीके से उपयोग करना है।"], ["railway", "Railways & Government Jobs (SSC / RRB)", "रेलवे और सरकारी नौकरियाँ (SSC / RRB)", "Law & Public Service", "कानून और जन सेवा", "Class 12 or any graduate degree (depends on the post)", "Large, regular recruitment drives;", "रेलवे और दफ़्तर डिजिटल हो रहे हैं; कंप्यूटर कौशल परीक्षा और नौकरी दोनों में मदद करता है।"], ["judge", "Judge (Judicial Services)", "न्यायाधीश (न्यायिक सेवा)", "Law & Public Service", "कानून और जन सेवा", "5-year BA LLB or 3-year LLB after graduation", "Courts have many vacancies;", "AI अदालतों में रिकॉर्ड और अनुवाद में मदद करता है। न्याय करना इंसान की ही ज़िम्मेदारी है।"], ["politics", "Political Scientist / Policy Analyst", "राजनीति विज्ञानी / नीति विश्लेषक", "Law & Public Service", "कानून और जन सेवा", "BA (Hons) Political Science / Economics / Public Policy, MA, PhD", "Think-tanks, government, NGOs and consultancies hire policy researchers;", "AI सार्वजनिक डेटा और जनमत का विश्लेषण करता है; नीति के लिए समाज और नैतिकता समझने वाले लोग चाहिए।"], ["chef", "Chef / Culinary Artist", "शेफ़", "Hospitality & Services", "आतिथ्य और सेवाएँ", "B.Sc Hospitality & Hotel Administration, diploma in culinary arts", "Restaurants, cloud kitchens, hotels and cruise lines hire chefs;", "AI मेन्यू, ऑर्डर और स्टॉक में मदद करता है; खाना बनाना, स्वाद और रचनात्मकता इंसान की रहती है।"], ["cabin", "Cabin Crew / Flight Attendant", "केबिन क्रू / फ़्लाइट अटेंडेंट", "Aviation", "विमानन", "Class 12 plus cabin-crew training", "New planes on order for Indian airlines mean regular cabin-crew hiring.", "AI बुकिंग और चेक-इन संभालता है; विमान में सुरक्षा और देखभाल के लिए प्रशिक्षित लोग चाहिए।"], ["digmkt", "Digital Marketing & Social Media Analyst", "डिजिटल मार्केटिंग और सोशल मीडिया एनालिस्ट", "Business & Management", "व्यवसाय और प्रबंधन", "BBA / BMS / B.Com / BA Mass Communication plus digital marketing certificates", "Every business sells online;", "AI पोस्ट लिखता और विज्ञापन चलाता है; रणनीति बनाने और नतीजे पढ़ने वाले मार्केटर आगे रहते हैं।"], ["sales", "Sales & Business Development Manager", "सेल्स और बिज़नेस डेवलपमेंट मैनेजर", "Business & Management", "व्यवसाय और प्रबंधन", "BBA, B.Com, any degree", "Sales roles are plentiful in every sector and reward results;", "AI ग्राहक ढूँढता और ईमेल का मसौदा बनाता है; संबंध बनाने और सौदे पक्के करने वाले लोग ज़रूरी हैं।"], ["editor", "Editor / Photojournalist / TV News Producer", "संपादक / फ़ोटो पत्रकार / टीवी न्यूज़ प्रोड्यूसर", "Design & Creative", "डिज़ाइन और रचनात्मक", "BA Journalism & Mass Communication", "Digital news grows while print shrinks;", "AI साधारण पाठ लिखता और सुधारता है; तथ्य जाँचने और कहानी गढ़ने वाले संपादक पहले से ज़्यादा ज़रूरी हैं।"], ["dentist", "Dentist (BDS)", "दंत चिकित्सक (BDS)", "Healthcare & Life Sciences", "स्वास्थ्य और जीवन विज्ञान", "BDS (5 years with internship), then MDS", "Urban clinics are crowded;", "AI एक्स-रे पढ़ने और इलाज की योजना में मदद करता है; हाथ का काम दंत चिकित्सक ही करते हैं।"], ["pharm", "Pharmacist", "फ़ार्मासिस्ट", "Healthcare & Life Sciences", "स्वास्थ्य और जीवन विज्ञान", "D.Pharm, B.Pharm, Pharm.D", "India is the pharmacy of the world;", "AI दवाओं के आपसी असर जाँचता और स्टॉक संभालता है; फ़ार्मासिस्ट मरीज़ों को समझाते और सुरक्षा पक्की करते हैं।"], ["vet", "Veterinary Doctor", "पशु चिकित्सक", "Healthcare & Life Sciences", "स्वास्थ्य और जीवन विज्ञान", "B.V.Sc & A.H. (5.5 years), then M.V.Sc", "Pets, dairy and poultry need more vets;", "AI निदान और पशुधन स्वास्थ्य में मदद करता है; जानवरों को अब भी पशु चिकित्सक के हाथ और विवेक की ज़रूरत है।"], ["speech", "Speech-Language Pathologist & Audiologist", "स्पीच-लैंग्वेज पैथोलॉजिस्ट और ऑडियोलॉजिस्ट", "Healthcare & Life Sciences", "स्वास्थ्य और जीवन विज्ञान", "BASLP (4 years), MASLP", "Few trained professionals for a large need: children with speech delay, hearing loss and older adults.", "AI ऐप घर पर अभ्यास में मदद करते हैं; जाँच और थेरेपी के लिए प्रशिक्षित विशेषज्ञ चाहिए।"], ["nurse", "Nurse / Nurse Practitioner", "नर्स / नर्स प्रैक्टिशनर", "Healthcare & Life Sciences", "स्वास्थ्य और जीवन विज्ञान", "B.Sc Nursing (4 years), M.Sc Nursing", "Indian nurses are in demand in India and abroad;", "AI मरीज़ों पर नज़र रखता है और खतरे बताता है; नर्सिंग देखभाल को ऑटोमेट नहीं किया जा सकता।"], ["diet", "Dietitian / Nutritionist", "डाइटीशियन / पोषण विशेषज्ञ", "Healthcare & Life Sciences", "स्वास्थ्य और जीवन विज्ञान", "B.Sc Food & Nutrition / Home Science / Clinical Nutrition, M.Sc", "Lifestyle diseases such as diabetes are rising, and hospitals, gyms and apps hire nutrition experts.", "AI ऐप भोजन का हिसाब रखते हैं; बीमारी के अनुसार निजी योजना बनाने वाले डाइटीशियन की माँग है।"], ["physio", "Physiotherapist", "फ़िज़ियोथेरेपिस्ट", "Healthcare & Life Sciences", "स्वास्थ्य और जीवन विज्ञान", "BPT (4.5 years), MPT (sports, neuro, ortho)", "Sports, ageing and post-surgery care are growing;", "सेंसर और ऐप व्यायाम पर नज़र रखते हैं; निदान और हाथ से इलाज इंसान का काम रहता है।"], ["para", "Paramedic / Emergency Medical Technician", "पैरामेडिक / इमरजेंसी मेडिकल टेक्नीशियन", "Healthcare & Life Sciences", "स्वास्थ्य और जीवन विज्ञान", "B.Sc Emergency Medical Technology, Medical Lab / Radiology / OT technology", "Ambulance services (108) and trauma centres need trained responders.", "AI ट्राइएज और एम्बुलेंस के रास्ते में मदद करता है; आपात देखभाल के लिए मौके पर प्रशिक्षित लोग चाहिए।"], ["rehab", "Rehabilitation Counsellor / Special Educator", "पुनर्वास परामर्शदाता / विशेष शिक्षक", "People & Wellbeing", "लोग और कल्याण", "B.Ed Special Education, BA Psychology, diploma in Indian Sign Language", "Inclusive-education rules need special educators in every school;", "AI टूल (बोली से लेख, संकेत पहचान) दिव्यांगजनों की मदद करते हैं; प्रशिक्षित मानवीय सहयोग ज़रूरी रहता है।"], ["event", "Event Manager", "इवेंट मैनेजर", "Hospitality & Services", "आतिथ्य और सेवाएँ", "BBA / diploma in Event Management, Hotel Management", "Weddings, concerts, corporate and sports events are a growing industry;", "AI बजट और समय-सारणी में मदद करता है; उस दिन लोगों और अचानक आई परेशानियों को संभालना इंसान का काम है।"], ["fit", "Fitness Trainer / Yoga Teacher", "फ़िटनेस ट्रेनर / योग शिक्षक", "Hospitality & Services", "आतिथ्य और सेवाएँ", "B.Sc Yoga / Physical Education, certified trainer courses", "Fitness, yoga and wellness are growing in India and abroad;", "AI ऐप और वियरेबल वर्कआउट देते हैं; प्रेरित करने और सुरक्षित रखने वाले कोच सबसे अच्छा करते हैं।"], ["navy", "Merchant Navy Officer / Marine Engineer", "मर्चेंट नेवी अधिकारी / मरीन इंजीनियर", "Engineering & Manufacturing", "इंजीनियरिंग और विनिर्माण", "B.Sc Nautical Science, B.Tech Marine Engineering (DG Shipping-approved institutes)", "Global shipping needs officers;", "जहाज़ ज़्यादा स्मार्ट और स्वचालित हो रहे हैं; सिस्टम और सुरक्षा संभालने वाले अधिकारी ज़रूरी हैं।"], ["curator", "Museum Curator / Archaeologist / Heritage Expert", "संग्रहालय क्यूरेटर / पुरातत्वविद", "Science & Research", "विज्ञान और शोध", "BA History / Archaeology / Fine Arts, MA Museology or Archaeology", "A small field;", "AI संग्रहों को डिजिटल बनाने और सूचीबद्ध करने में मदद करता है; लोगों के लिए इतिहास को समझाना इंसान का काम है।"], ["athlete", "Professional Sportsperson", "पेशेवर खिलाड़ी", "Hospitality & Services", "आतिथ्य और सेवाएँ", "B.P.Ed or any degree alongside sport", "Khelo India, leagues and sports-quota jobs give more paths, but always keep a Plan B.", "AI और वियरेबल प्रशिक्षण और रिकवरी में मदद करते हैं; प्रतिभा और मेहनत ही नतीजे तय करते हैं।"]];

// ---- Today (#/today): daily tools. Everything is saved on this device only, unless the person shares it. ----
const TD = {timer: null, focus: null, breathe: null};
const tdLang = () => store.get('td-lang', siteHi() ? 'hi' : 'en') === 'hi';
const T2 = (en, hi) => tdLang() ? hi : en;
const tdKey = (d = new Date()) => { const z = new Date(d.getTime() - d.getTimezoneOffset() * 60000); return z.toISOString().slice(0, 10); };
const tdAgo = n => { const d = new Date(); d.setDate(d.getDate() - n); return tdKey(d); };
const tdDay = () => Math.floor((Date.now() - new Date(2026, 0, 1).getTime()) / 864e5);
const tdPick = (arr, salt = 0) => arr[((tdDay() + salt) % arr.length + arr.length) % arr.length];
const tdG = (k, d) => store.get('td-' + k, d), tdS = (k, v) => store.set('td-' + k, v);
const tdWho = () => { const v = viewer(); return v === 'parent' || v === 'teacher' ? v : 'student'; };
const TD_RISK = /suicid|kill\s*my\s*self|end\s*(my|this)\s*life|want\s*to\s*die|don'?t\s*want\s*to\s*live|self[\s-]*harm|hurt\s*my\s*self|cut\s*my\s*self|no\s*reason\s*to\s*live|marna\s*chah|mar\s*ja(u|un|na)|jeena\s*nahi|khud\s*ko\s*(nuksan|khatam)|आत्महत्या|मरना\s*चाह|मर\s*जा|जीना\s*नहीं|खुद\s*को\s*(नुकसान|खत्म)/i;
const tdBump = k => { const o = tdG(k, {}); o[tdKey()] = (o[tdKey()] || 0) + 1; tdS(k, o); };

// Which days had any activity (for streaks and badges)
function tdActive() {
  const days = new Set();
  ['mood', 'grat', 'sleep', 'calm', 'focus', 'lesson', 'pq', 'tally', 'cq'].forEach(k => Object.keys(tdG(k, {})).forEach(d => days.add(d)));
  Object.entries((tdG('habits', {done: {}}).done) || {}).forEach(([d, ids]) => { if (ids && ids.length) days.add(d); });
  Object.entries(tdG('tasks', {})).forEach(([d, l]) => { if (l && l.some(x => x.done)) days.add(d); });
  tdG('worry', []).forEach(w => w.date && days.add(w.date));
  tdG('diary', []).forEach(e => e.date && days.add(e.date));
  Object.entries(tdG('tpdone', {})).forEach(([d, l]) => { if (l && l.length) days.add(d); });
  return days;
}
function tdStreak(days) { let n = 0, i = days.has(tdKey()) ? 0 : 1; while (days.has(tdAgo(i))) { n++; i++; } return n; }
function tdLowMood() { const m = tdG('mood', {}); const last = Object.keys(m).sort().slice(-5); return last.filter(d => m[d].v <= 1).length >= 3; }
function tdSupport(strong) {
  const young = tdWho() === 'student';
  return `<section class="card safety tdsafe" role="alert"><h3>${strong ? T2('You matter. Please talk to someone now.', 'आप मायने रखते हैं। कृपया अभी किसी से बात करें।') : T2('It looks like a heavy few days', 'लगता है पिछले कुछ दिन भारी रहे हैं')}</h3>
    <p>${T2('You do not have to handle this alone. Talking helps.', 'आपको अकेले यह नहीं सहना है। बात करने से मदद मिलती है।')}</p><ul>
    <li>${T2('Tell a trusted adult or friend today', 'आज किसी भरोसेमंद बड़े या दोस्त को बताएँ')}${young ? T2(' (a parent, teacher or school counsellor)', ' (माता-पिता, टीचर या स्कूल काउंसलर)') : ''}.</li>
    <li>Tele-MANAS ${T2('(free, 24×7, confidential)', '(मुफ़्त, 24×7, गोपनीय)')}: <a href="tel:14416">14416</a> ${T2('or', 'या')} <a href="tel:18008914416">1800-891-4416</a></li>
    ${young ? `<li>CHILDLINE: <a href="tel:1098">1098</a></li>` : ''}<li>${T2('In danger right now? Call', 'अभी खतरा है? कॉल करें')} <a href="tel:112">112</a></li></ul>
    <p><button class="btn ghost" type="button" data-td="breathe">${T2('Try a 2-minute calm breath', '2 मिनट की शांत साँस आज़माएँ')}</button> <a class="btn ghost" href="${esc(waLink('Hello BMA, I would like to talk to a counsellor.'))}" target="_blank" rel="noopener">${T2('Talk to a BMA counsellor (paid session)', 'BMA काउंसलर से बात करें (सशुल्क सत्र)')}</a></p></section>`;
}

function todayPage() {
  if (window.BMASound) BMASound.setContext('browse');
  clearInterval(TD.focus && TD.focus.iv); clearInterval(TD.breathe && TD.breathe.iv);
  const who = tdWho(), days = tdActive(), streak = tdStreak(days), sunday = new Date().getDay() === 0;
  const date = new Date().toLocaleDateString(tdLang() ? 'hi-IN' : 'en-IN', {weekday: 'long', day: 'numeric', month: 'long'});
  const order = {student: ['mood', 'time', 'lesson', 'diary', 'grat', 'habits', 'study', 'calm', 'sleep', 'career', 'worry', 'parentq', 'classq'],
    parent: ['mood', 'lesson', 'parentq', 'diary', 'grat', 'habits', 'calm', 'sleep', 'worry', 'career', 'study', 'time', 'classq'],
    teacher: ['classq', 'lesson', 'mood', 'diary', 'grat', 'calm', 'habits', 'sleep', 'worry', 'career', 'study', 'time', 'parentq']}[who];
  const B = {mood: tdMoodCard, lesson: tdLessonCard, grat: tdGratCard, habits: tdHabitCard, study: tdStudyCard, calm: tdCalmCard, sleep: tdSleepCard,
    career: tdCareerCard, worry: tdWorryCard, parentq: tdParentCard, classq: tdClassCard, diary: tdDiaryCard, time: tdTimeCard};
  const shown = order.slice(0, 6), more = order.slice(6);
  const lowMood = tdLowMood();
  const badges = [[7, T2('7-day streak', '7 दिन लगातार')], [21, T2('21 days: a habit is forming', '21 दिन: आदत बन रही है')], [50, T2('50 days: amazing', '50 दिन: शानदार')]];
  const earned = tdG('badges', []);
  badges.forEach(([n]) => { if (streak >= n && !earned.includes(n)) earned.push(n); }); tdS('badges', earned);
  app.innerHTML = nav('today') + `<main class="calm today" lang="${tdLang() ? 'hi' : 'en'}"><section class="sec">
    <div class="tdhead"><div><p class="kicker">${esc(date)}</p><h1>${T2('Today', 'आज')}</h1><p class="lead">${T2('A few calm minutes for your mind, every day.', 'हर दिन, मन के लिए कुछ शांत मिनट।')}</p></div>
      <div class="tdctl"><div class="seg" role="group" aria-label="Language"><button type="button" data-tdlang="en" aria-pressed="${!tdLang()}">English</button><button type="button" data-tdlang="hi" aria-pressed="${tdLang()}">हिंदी</button></div>
      <div class="seg" role="group" aria-label="${T2('Who is using this?', 'कौन इस्तेमाल कर रहा है?')}">${[['student', 'Student', 'छात्र'], ['parent', 'Parent', 'अभिभावक'], ['teacher', 'Teacher', 'शिक्षक']].map(([k, e, h]) => `<button type="button" data-tdwho="${k}" aria-pressed="${who === k}">${T2(e, h)}</button>`).join('')}</div></div></div>
    <div class="tdstreak"><span class="tdfire" aria-hidden="true">🔥</span><b>${streak}</b> ${T2(streak === 1 ? 'day in a row' : 'days in a row', 'दिन लगातार')}
      ${badges.map(([n, l]) => `<span class="tdbadge${earned.includes(n) ? ' on' : ''}" title="${esc(l)}">${earned.includes(n) ? '🏅' : '○'} ${n}</span>`).join('')}
      <span class="small">${T2('Missed a day? No problem: today is a fresh start.', 'कोई दिन छूट गया? कोई बात नहीं: आज नई शुरुआत है।')}</span></div>
    ${lowMood ? tdSupport(false) : ''}<div id="tdalert"></div>
    ${sunday ? tdWeekCard(true) : ''}
    <div class="tdgrid">${shown.map(k => B[k]()).join('')}</div>
    <details class="tdmore"><summary>${T2('More daily tools', 'और रोज़ाना टूल')}</summary><div class="tdgrid">${more.map(k => B[k]()).join('')}</div></details>
    ${sunday ? '' : tdWeekCard(false)}
    ${tdPdfCard()}${tdMonthCard()}${tdSettingsCard()}
    <p class="bn">${T2('Everything you write here stays on this phone. Nothing is sent to BMA unless you choose to share it. These tools support wellbeing; they are not a medical diagnosis.', 'यहाँ लिखी हर बात इसी फ़ोन पर रहती है। जब तक आप खुद साझा न करें, BMA को कुछ नहीं भेजा जाता। ये टूल मन की देखभाल के लिए हैं, ये कोई मेडिकल जाँच नहीं हैं।')}</p>
  </section></main>` + footer();
  tdBind();
}

// ---------- cards ----------
const tdCard = (id, icon, title, body, cls = '') => `<section class="card tdcard ${cls}" id="td-${id}"><h3><span aria-hidden="true">${icon}</span> ${title}</h3>${body}</section>`;
function tdMoodCard() {
  const m = tdG('mood', {}), t = m[tdKey()];
  const strip = Array.from({length: 7}, (_, i) => tdAgo(6 - i)).map(d => `<span title="${d}">${m[d] ? TD_MOOD[m[d].v][2] : '·'}</span>`).join('');
  return tdCard('mood', '🌤️', T2('How are you feeling?', 'आप कैसा महसूस कर रहे हैं?'), `
    <div class="tdfaces" role="group" aria-label="${T2('Mood', 'मूड')}">${TD_MOOD.map((x, i) => `<button type="button" data-mood="${i}" aria-pressed="${t && t.v === i}" aria-label="${esc(T2(x[0], x[1]))}"><span aria-hidden="true">${x[2]}</span><small>${T2(x[0], x[1])}</small></button>`).join('')}</div>
    <div class="tdchips" role="group" aria-label="${T2('Words for the feeling', 'भावना के शब्द')}">${TD_FEEL.map(([e, h]) => `<button type="button" data-feel="${e}" aria-pressed="${!!(t && t.f && t.f.includes(e))}">${T2(e, h)}</button>`).join('')}</div>
    <label class="small">${T2('Anything on your mind? (optional)', 'मन में कुछ है? (ज़रूरी नहीं)')}<textarea id="tdmoodnote" rows="2" maxlength="400">${esc((t && t.note) || '')}</textarea></label>
    <p><button class="btn" type="button" data-td="moodsave">${t ? T2('Update', 'अपडेट करें') : T2('Save', 'सेव करें')}</button> <span class="tdok" id="tdmoodok"></span></p>
    <p class="small">${T2('Last 7 days', 'पिछले 7 दिन')}: <span class="tdstrip">${strip}</span></p>`);
}
function tdLessonCard() {
  const set = tdWho() === 'student' ? TD_LESSONS.young : TD_LESSONS.grown, L = tdPick(set), hi = tdLang(), read = tdG('lesson', {})[tdKey()];
  return tdCard('lesson', '💡', T2('Today’s life lesson', 'आज की जीवन सीख'), `<h4>${esc(hi ? L[3] : L[0])}</h4><p>${esc(hi ? L[4] : L[1])}</p>
    <p class="tdq"><b>${T2('Think about it', 'सोचिए')}:</b> ${esc(hi ? L[5] : L[2])}</p>
    <label class="small">${T2('Your thought (optional, private)', 'आपका विचार (ज़रूरी नहीं, निजी)')}<textarea id="tdreflect" rows="2" maxlength="400">${esc((read && read.note) || '')}</textarea></label>
    <p><button class="btn ghost" type="button" data-td="lessondone">${read ? '✓ ' + T2('Done for today', 'आज का हो गया') : T2('Mark as read', 'पढ़ लिया')}</button></p>`);
}
function tdGratCard() {
  const g = tdG('grat', {}), t = g[tdKey()] || ['', '', ''], P = tdPick(TD_GRAT, 3), n = Object.keys(g).length;
  const recent = Object.keys(g).sort().reverse().filter(d => d !== tdKey()).slice(0, 6);
  return tdCard('grat', '🙏', T2('Gratitude diary', 'शुक्रिया डायरी'), `<p class="tdq">${esc(T2(P[0], P[1]))}</p>
    ${[0, 1, 2].map(i => `<label class="sr-only" for="tdg${i}">${T2('Good thing', 'अच्छी बात')} ${i + 1}</label><input id="tdg${i}" class="tdin" maxlength="160" placeholder="${i + 1}. ${T2('Something good…', 'कुछ अच्छा…')}" value="${esc(t[i] || '')}">`).join('')}
    <p><button class="btn" type="button" data-td="gratsave">${T2('Save', 'सेव करें')}</button> <span class="tdok" id="tdgratok"></span></p>
    <p class="small">${T2('Days written', 'लिखे गए दिन')}: <b>${n}</b></p>
    ${recent.length ? `<details><summary>${T2('Look back', 'पीछे मुड़कर देखें')}</summary><ul class="tdlist">${recent.map(d => `<li><b>${esc(d.slice(5))}</b> ${g[d].filter(Boolean).map(esc).join(' · ')}</li>`).join('')}</ul></details>` : ''}`);
}
function tdHabitList() { const h = tdG('habits', null); if (h && h.list) return h; const set = tdWho() === 'student' ? TD_HABITS.young : TD_HABITS.grown; return {list: set.slice(0, 3).map((x, i) => ({id: 'h' + i, en: x[0], hi: x[1]})), done: {}}; }
function tdHabitStreak(h, id) { let n = 0, i = (h.done[tdKey()] || []).includes(id) ? 0 : 1; while ((h.done[tdAgo(i)] || []).includes(id)) { n++; i++; } return n; }
function tdHabitCard() {
  const h = tdHabitList(), today = h.done[tdKey()] || [], set = tdWho() === 'student' ? TD_HABITS.young : TD_HABITS.grown;
  const grid = id => Array.from({length: 14}, (_, i) => tdAgo(13 - i)).map(d => `<i class="${(h.done[d] || []).includes(id) ? 'on' : ''}" title="${d}"></i>`).join('');
  return tdCard('habits', '✅', T2('Habit tracker', 'आदत ट्रैकर'), `<ul class="tdhabits">${h.list.map(x => `<li><label><input type="checkbox" data-habit="${x.id}" ${today.includes(x.id) ? 'checked' : ''}> ${esc(tdLang() ? (x.hi || x.en) : x.en)}</label>
      <span class="tdhs">${tdHabitStreak(h, x.id)}🔥</span><span class="tdgridmini" aria-label="${T2('Last 14 days', 'पिछले 14 दिन')}">${grid(x.id)}</span><button class="link" type="button" data-habitdel="${x.id}" aria-label="${T2('Remove', 'हटाएँ')}">×</button></li>`).join('')}</ul>
    ${h.list.length < 7 ? `<div class="tdadd"><select id="tdhpre" aria-label="${T2('Pick a habit', 'आदत चुनें')}"><option value="">${T2('Add a habit…', 'आदत जोड़ें…')}</option>${set.filter(x => !h.list.some(y => y.en === x[0])).map(x => `<option value="${esc(x[0])}|${esc(x[1])}">${esc(T2(x[0], x[1]))}</option>`).join('')}<option value="__own">${T2('My own habit…', 'मेरी अपनी आदत…')}</option></select>
      <input id="tdhown" class="tdin" maxlength="60" placeholder="${T2('Type your habit', 'अपनी आदत लिखें')}" hidden><button class="btn ghost" type="button" data-td="habitadd">${T2('Add', 'जोड़ें')}</button></div>` : ''}
    <p class="small">${T2('Missed a day? Just tick today. Streaks start again, progress stays.', 'दिन छूट गया? आज टिक करें। सिलसिला फिर शुरू होगा, प्रगति बनी रहेगी।')}</p>`);
}
function tdStudyCard() {
  const tasks = tdG('tasks', {}), t = tasks[tdKey()] || [], y = (tasks[tdAgo(1)] || []).filter(x => !x.done && x.t);
  const ex = tdG('exam', null), left = ex && ex.date ? Math.ceil((new Date(ex.date + 'T00:00') - new Date(tdKey() + 'T00:00')) / 864e5) : null, fs = (tdG('focus', {})[tdKey()] || 0);
  return tdCard('study', '📚', T2('Study planner', 'पढ़ाई की योजना'), `<p class="small">${T2('Your three most important tasks today', 'आज के तीन सबसे ज़रूरी काम')}</p>
    <ul class="tdtasks">${[0, 1, 2].map(i => `<li><input type="checkbox" data-task="${i}" ${t[i] && t[i].done ? 'checked' : ''} aria-label="${T2('Done', 'पूरा')}"><input class="tdin" id="tdt${i}" maxlength="80" value="${esc((t[i] && t[i].t) || '')}" placeholder="${i + 1}."></li>`).join('')}</ul>
    <p><button class="btn ghost" type="button" data-td="tasksave">${T2('Save tasks', 'काम सेव करें')}</button>${y.length && !t.length ? ` <button class="link" type="button" data-td="carry">${T2('Bring unfinished tasks from yesterday', 'कल के अधूरे काम लाएँ')} (${y.length})</button>` : ''}</p>
    <div class="tdfocus"><b id="tdclock" aria-live="polite">25:00</b><span id="tdphase" class="small">${T2('Focus', 'ध्यान')}</span>
      <button class="btn" type="button" data-td="focus">${T2('Start', 'शुरू')}</button><button class="btn ghost" type="button" data-td="focusreset">${T2('Reset', 'रीसेट')}</button>
      <span class="small">${T2('25 minutes study, 5 minutes rest', '25 मिनट पढ़ाई, 5 मिनट आराम')} · ${T2('Today', 'आज')}: <b id="tdfs">${fs}</b></span></div>
    <div class="tdexam">${left != null ? `<p><b>${esc(ex.name)}</b>: ${left > 0 ? `<b>${left}</b> ${T2('days left', 'दिन बाकी')}` : left === 0 ? T2('today. All the best!', 'आज है। शुभकामनाएँ!') : T2('done', 'हो गया')}</p>` : ''}
      <details><summary>${left != null ? T2('Change exam', 'परीक्षा बदलें') : T2('Add an exam countdown', 'परीक्षा की उलटी गिनती जोड़ें')}</summary><div class="tdadd"><input id="tdexn" class="tdin" maxlength="40" placeholder="${T2('Exam name', 'परीक्षा का नाम')}" value="${esc((ex && ex.name) || '')}"><input id="tdexd" type="date" value="${esc((ex && ex.date) || '')}" aria-label="${T2('Exam date', 'परीक्षा की तारीख')}"><button class="btn ghost" type="button" data-td="examsave">${T2('Save', 'सेव')}</button></div></details></div>`);
}
function tdCalmCard() {
  const n = tdG('calm', {})[tdKey()] || 0;
  return tdCard('calm', '🫧', T2('2-minute calm moment', '2 मिनट का शांत पल'), `<div class="tdbreath"><div class="tdorb" id="tdorb" aria-hidden="true"></div><p id="tdcue" aria-live="polite">${T2('Breathe in for 4, out for 6.', '4 तक साँस लें, 6 तक छोड़ें।')}</p></div>
    <p><button class="btn" type="button" data-td="breathe">${T2('Start', 'शुरू करें')}</button> <span class="small">${n ? T2('Done today', 'आज किया') + ' ×' + n : ''}</span></p>
    <p class="small"><a href="learn.html#/music">${T2('Calm music and sounds', 'शांत संगीत और आवाज़ें')}</a></p>`);
}
function tdSleepCard() {
  const s = tdG('sleep', {}), t = s[tdKey()] || {}, young = tdWho() === 'student', need = young ? 8 : 7;
  const hrs = o => { if (!o || !o.bed || !o.wake) return null; const [a, b] = o.bed.split(':').map(Number), [c, d] = o.wake.split(':').map(Number); let m = (c * 60 + d) - (a * 60 + b); if (m <= 0) m += 1440; return Math.round(m / 6) / 10; };
  const week = Array.from({length: 7}, (_, i) => tdAgo(6 - i)), h = hrs(t);
  return tdCard('sleep', '🌙', T2('Sleep & screen time', 'नींद और स्क्रीन समय'), `<div class="tdadd"><label class="small">${T2('Slept at', 'सोए')}<input type="time" id="tdbed" value="${esc(t.bed || '')}"></label><label class="small">${T2('Woke at', 'उठे')}<input type="time" id="tdwake" value="${esc(t.wake || '')}"></label>
      <label class="small">${T2('Phone/screen hours (not study)', 'फ़ोन/स्क्रीन घंटे (पढ़ाई छोड़कर)')}<input type="number" id="tdscr" min="0" max="18" step="0.5" value="${t.screen != null ? esc(t.screen) : ''}"></label><button class="btn ghost" type="button" data-td="sleepsave">${T2('Save', 'सेव')}</button></div>
    ${h != null ? `<p>${T2('You slept', 'आप सोए')} <b>${h}</b> ${T2('hours', 'घंटे')}. ${h < need ? T2(`Aim for ${need}+ hours; try sleeping 30 minutes earlier tonight.`, `${need}+ घंटे का लक्ष्य रखें; आज रात 30 मिनट पहले सोने की कोशिश करें।`) : T2('Well rested.', 'अच्छा आराम हुआ।')}</p>` : ''}
    <div class="tdbars" aria-label="${T2('Sleep this week', 'इस हफ़्ते की नींद')}">${week.map(d => { const v = hrs(s[d]); return `<div title="${d}: ${v || '-'}h"><i style="height:${v ? Math.min(100, v * 9) : 2}%" class="${v && v < need ? 'low' : ''}"></i><small>${d.slice(8)}</small></div>`; }).join('')}</div>`);
}
function tdCareerCard() {
  const c = tdPick(TD_CAREERS, 11), hi = tdLang();
  return tdCard('career', '🧭', T2('Career of the day', 'आज का करियर'), `<h4>${esc(hi ? c[2] : c[1])}</h4><p class="small">${esc(hi ? c[4] : c[3])}</p><p>${esc(hi ? (c[7] || c[6]) : c[6])}</p>
    <p class="small"><b>${T2('One route', 'एक रास्ता')}:</b> ${esc(c[5])}</p><p><a class="btn ghost" href="careers/${esc(c[0])}.html">${T2('Read more', 'और पढ़ें')}</a> <a class="link" href="${SITE}">${T2('Find careers that fit you', 'अपने लिए सही करियर खोजें')}</a></p>`);
}
function tdWorryCard() {
  const W = tdG('worry', []).filter(w => !w.done).slice(-5);
  return tdCard('worry', '📦', T2('Worry box', 'चिंता का डिब्बा'), `<label class="small" for="tdworry">${T2('Write the worry down. Then choose: let it go, or make one small plan.', 'चिंता लिख दें। फिर चुनें: उसे जाने दें, या एक छोटी योजना बनाएँ।')}</label>
    <textarea id="tdworry" rows="2" maxlength="300"></textarea>
    <p><button class="btn ghost" type="button" data-td="letgo">${T2('Let it go', 'जाने दें')}</button> <button class="btn" type="button" data-td="plan">${T2('Make a small plan', 'छोटी योजना बनाएँ')}</button></p>
    <div id="tdplanbox" hidden><input id="tdstep" class="tdin" maxlength="120" placeholder="${T2('One small step I can take…', 'एक छोटा कदम जो मैं उठा सकता/सकती हूँ…')}"><input id="tdwhen" class="tdin" maxlength="40" placeholder="${T2('When?', 'कब?')}"><button class="btn" type="button" data-td="plansave">${T2('Save plan', 'योजना सेव करें')}</button></div>
    <p class="tdok" id="tdworryok" aria-live="polite"></p>
    ${W.length ? `<ul class="tdlist">${W.map(w => `<li><label><input type="checkbox" data-worrydone="${esc(w.id)}"> <b>${esc(w.step)}</b>${w.when ? ' · ' + esc(w.when) : ''}</label></li>`).join('')}</ul>` : ''}`);
}
function tdParentCard() {
  const Q = tdPick(TD_PARENTQ, tdG('pqskip', {})[tdKey()] || 0), done = tdG('pq', {})[tdKey()];
  return tdCard('parentq', '💬', T2('Ask your child tonight', 'आज रात बच्चे से पूछें'), `<p class="tdbig">“${esc(T2(Q[0], Q[1]))}”</p>
    <p class="small">${T2('Ask, then just listen. No advice unless they ask.', 'पूछें, फिर बस सुनें। जब तक वो न माँगें, सलाह न दें।')}</p>
    <p><button class="btn ghost" type="button" data-td="pqdone">${done ? '✓ ' + T2('Asked', 'पूछ लिया') : T2('I asked it', 'मैंने पूछा')}</button> <button class="link" type="button" data-td="pqnext">${T2('Another question', 'दूसरा सवाल')}</button></p>`);
}
function tdClassCard() {
  const Q = tdPick(TD_CLASSQ, tdG('cqskip', {})[tdKey()] || 0), tally = tdG('tally', {})[tdKey()] || [0, 0, 0, 0, 0], tot = tally.reduce((a, b) => a + b, 0);
  return tdCard('classq', '🏫', T2('For your class today', 'आज आपकी क्लास के लिए'), `<p class="small">${T2('Circle-time question', 'सर्कल टाइम सवाल')}</p><p class="tdbig">“${esc(T2(Q[0], Q[1]))}”</p>
    <p><button class="link" type="button" data-td="cqnext">${T2('Another question', 'दूसरा सवाल')}</button></p>
    <p class="small">${T2('Class mood count: students show a face, you tap. No names are saved.', 'क्लास मूड गिनती: छात्र चेहरा दिखाएँ, आप टैप करें। कोई नाम सेव नहीं होता।')}</p>
    <div class="tdfaces tally">${TD_MOOD.map((x, i) => `<button type="button" data-tally="${i}" aria-label="${esc(T2(x[0], x[1]))}"><span aria-hidden="true">${x[2]}</span><b>${tally[i]}</b></button>`).join('')}</div>
    <p class="small">${tot ? `${tot} ${T2('students', 'छात्र')} · ${T2('low or very low', 'उदास या बहुत उदास')}: <b>${tally[0] + tally[1]}</b>${(tally[0] + tally[1]) / tot >= 0.3 ? ' — ' + T2('consider a short calm activity or a check-in with the school counsellor.', 'एक छोटी शांत गतिविधि या स्कूल काउंसलर से बात पर विचार करें।') : ''}` : ''} <button class="link" type="button" data-td="tallyreset">${T2('Reset', 'रीसेट')}</button></p>`);
}

// ---------- weekly, monthly, settings ----------
function tdStats(n) {
  const days = Array.from({length: n}, (_, i) => tdAgo(i)), act = tdActive(), m = tdG('mood', {}), g = tdG('grat', {}), h = tdHabitList(), s = tdG('sleep', {}), f = tdG('focus', {}), l = tdG('lesson', {}), c = tdG('calm', {});
  const moods = days.map(d => m[d] && m[d].v).filter(v => v != null);
  const hrs = o => { if (!o || !o.bed || !o.wake) return null; const [a, b] = o.bed.split(':').map(Number), [x, y] = o.wake.split(':').map(Number); let q = (x * 60 + y) - (a * 60 + b); if (q <= 0) q += 1440; return q / 60; };
  const sl = days.map(d => hrs(s[d])).filter(v => v != null), possible = h.list.length * n;
  const hd = days.reduce((t, d) => t + ((h.done[d] || []).filter(id => h.list.some(x => x.id === id)).length), 0);
  return {n, active: days.filter(d => act.has(d)).length, mood: moods.length ? moods.reduce((a, b) => a + b, 0) / moods.length : null, moodDays: moods.length, low: moods.filter(v => v <= 1).length,
    grat: days.filter(d => g[d] && g[d].some(Boolean)).length, habits: possible ? Math.round(hd / possible * 100) : null, sleep: sl.length ? Math.round(sl.reduce((a, b) => a + b, 0) / sl.length * 10) / 10 : null,
    focus: days.reduce((t, d) => t + (f[d] || 0), 0), lessons: days.filter(d => l[d]).length, calm: days.reduce((t, d) => t + (c[d] || 0), 0)};
}
function tdStatText(st, en) {
  const M = st.mood == null ? '-' : TD_MOOD[Math.round(st.mood)][en ? 0 : 1];
  return [[en ? 'Days active' : 'सक्रिय दिन', `${st.active}/${st.n}`], [en ? 'Average mood' : 'औसत मूड', M + (st.low ? ` (${st.low} ${en ? 'low days' : 'उदास दिन'})` : '')],
    [en ? 'Gratitude days' : 'शुक्रिया वाले दिन', st.grat], [en ? 'Habits kept' : 'निभाई गई आदतें', st.habits == null ? '-' : st.habits + '%'], [en ? 'Average sleep' : 'औसत नींद', st.sleep == null ? '-' : st.sleep + (en ? ' h' : ' घंटे')],
    [en ? 'Focus sessions' : 'फ़ोकस सत्र', st.focus], [en ? 'Life lessons read' : 'पढ़ी गई सीख', st.lessons], [en ? 'Calm moments' : 'शांत पल', st.calm]];
}
function tdWeekCard(top) {
  const st = tdStats(7), rows = tdStatText(st, !tdLang());
  return `<section class="card tdweek${top ? ' tdtop' : ''}" id="td-week"><h3>📅 ${top ? T2('Your week in review', 'आपके हफ़्ते की झलक') : T2('This week so far', 'इस हफ़्ते अब तक')}</h3>
    <dl class="tddl">${rows.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}</dl>
    <p><button class="btn ghost" type="button" data-td="printweek">${T2('Print or save as PDF', 'प्रिंट करें या PDF सेव करें')}</button></p></section>`;
}
function tdMonthCard() {
  const st = tdStats(30), txt = tdStatText(st, true).map(([k, v]) => `${k}: ${v}`).join('\n');
  const msg = `Hello BMA, I would like a counsellor to review my last 30 days from the Today tools (paid review).\n\n${txt}\n\nUsing as: ${tdWho()}.`;
  return `<section class="card tdmonth"><h3>🗓️ ${T2('Monthly review with a counsellor', 'काउंसलर के साथ मासिक समीक्षा')}</h3>
    <p>${T2('Share your last 30 days (numbers only, not your diary) with a BMA counsellor and get personal guidance. This is a paid session; the fee is shared on WhatsApp.', 'अपने पिछले 30 दिनों के आँकड़े (डायरी नहीं, सिर्फ़ संख्याएँ) BMA काउंसलर से साझा करें और निजी मार्गदर्शन पाएँ। यह सशुल्क सत्र है; शुल्क WhatsApp पर बताया जाएगा।')}</p>
    <p class="small">${T2('Last 30 days', 'पिछले 30 दिन')}: ${st.active} ${T2('active days', 'सक्रिय दिन')} · ${T2('habits kept', 'आदतें')} ${st.habits == null ? '-' : st.habits + '%'} · ${T2('gratitude days', 'शुक्रिया वाले दिन')} ${st.grat}</p>
    <a class="btn" href="${esc(waLink(msg))}" target="_blank" rel="noopener">${T2('Request my monthly review', 'मेरी मासिक समीक्षा माँगें')}</a></section>`;
}
function tdSettingsCard() {
  return `<details class="card tdset"><summary><b>⚙️ ${T2('Daily reminder, backup and privacy', 'रोज़ का रिमाइंडर, बैकअप और निजता')}</b></summary>
    <h4>${T2('Daily reminder', 'रोज़ का रिमाइंडर')}</h4><p class="small">${T2('Adds a repeating reminder to your phone’s calendar.', 'आपके फ़ोन के कैलेंडर में रोज़ का रिमाइंडर जोड़ता है।')}</p>
    <div class="tdadd"><input type="time" id="tdremt" value="${esc(tdG('remind', '20:30'))}" aria-label="${T2('Reminder time', 'रिमाइंडर का समय')}"><button class="btn ghost" type="button" data-td="remind">${T2('Add to my calendar', 'मेरे कैलेंडर में जोड़ें')}</button></div>
    <h4>${T2('Backup', 'बैकअप')}</h4><p class="small">${T2('Your entries are saved only on this phone. Download a backup file to keep them safe or move them to a new phone.', 'आपकी एंट्री सिर्फ़ इस फ़ोन पर सेव हैं। उन्हें सुरक्षित रखने या नए फ़ोन पर ले जाने के लिए बैकअप फ़ाइल डाउनलोड करें।')}</p>
    <p><button class="btn ghost" type="button" data-td="backup">${T2('Download backup', 'बैकअप डाउनलोड करें')}</button> <label class="btn ghost">${T2('Restore from backup', 'बैकअप से वापस लाएँ')}<input type="file" id="tdrestore" accept=".json,application/json" hidden></label></p>
    <p><button class="link" type="button" data-td="wipe">${T2('Delete all my Today entries from this phone', 'इस फ़ोन से मेरी सारी "आज" एंट्री मिटाएँ')}</button></p><p class="tdok" id="tdsetok" aria-live="polite"></p></details>`;
}

// ---------- actions ----------
function tdFlash(id, t) { const e = document.getElementById(id); if (e) { e.textContent = t; setTimeout(() => { if (e.isConnected) e.textContent = ''; }, 2500); } }
function tdRisk(text) { if (TD_RISK.test(String(text || ''))) { const a = document.getElementById('tdalert'); if (a) { a.innerHTML = tdSupport(true); a.scrollIntoView({behavior: 'smooth', block: 'start'}); } return true; } return false; }
function tdRedraw(id) {
  const B = {mood: tdMoodCard, lesson: tdLessonCard, grat: tdGratCard, habits: tdHabitCard, study: tdStudyCard, calm: tdCalmCard, sleep: tdSleepCard, career: tdCareerCard, worry: tdWorryCard, parentq: tdParentCard, classq: tdClassCard, diary: tdDiaryCard, time: tdTimeCard};
  const el = document.getElementById('td-' + id); if (!el) return todayPage();
  const w = document.createElement('div'); w.innerHTML = B[id](); el.replaceWith(w.firstChild);
}
function tdIcs(time) {
  const [h, m] = time.split(':'), d = new Date(); d.setHours(+h, +m, 0, 0); if (d < new Date()) d.setDate(d.getDate() + 1);
  const p = n => String(n).padStart(2, '0'), dt = `${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}T${p(d.getHours())}${p(d.getMinutes())}00`;
  const url = location.href.split('#')[0] + '#/today';
  return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Brain & Mind Academy//Today//EN', 'BEGIN:VEVENT', 'UID:bma-today-' + Date.now() + '@brainmindacademy', 'DTSTAMP:' + dt, 'DTSTART:' + dt, 'DURATION:PT5M', 'RRULE:FREQ=DAILY',
    'SUMMARY:' + T2('BMA Today: 3 calm minutes', 'BMA आज: 3 शांत मिनट'), 'DESCRIPTION:' + url, 'URL:' + url, 'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:BMA Today', 'TRIGGER:PT0M', 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
}
function tdDownload(name, text, type) { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], {type})); a.download = name; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000); }
function tdBreathe() {
  const orb = document.getElementById('tdorb'), cue = document.getElementById('tdcue'); if (!orb) return;
  document.getElementById('td-calm').scrollIntoView({behavior: 'smooth', block: 'center'});
  clearInterval(TD.breathe && TD.breathe.iv);
  let t = 0; const total = 120, phase = s => { const c = s % 10; return c < 4 ? ['in', 4 - c] : ['out', 10 - c]; };
  const tick = () => {
    if (!orb.isConnected) return clearInterval(TD.breathe.iv);
    const [p, left] = phase(t); orb.className = 'tdorb ' + p;
    cue.textContent = (p === 'in' ? T2('Breathe in', 'साँस लें') : T2('Breathe out', 'साँस छोड़ें')) + ' … ' + left + ' · ' + Math.max(0, Math.ceil((total - t) / 60 * 10) / 10) + T2(' min left', ' मिनट बाकी');
    if (++t > total) { clearInterval(TD.breathe.iv); orb.className = 'tdorb'; cue.textContent = T2('Well done. Notice how you feel now.', 'बहुत बढ़िया। देखें अब कैसा महसूस हो रहा है।'); tdBump('calm'); }
  };
  TD.breathe = {iv: setInterval(tick, 1000)}; tick();
}
function tdFocusToggle(btn) {
  const F = TD.focus = TD.focus || {left: 1500, run: false, phase: 'focus', iv: null};
  const show = () => { const c = document.getElementById('tdclock'); if (!c) { clearInterval(F.iv); F.run = false; return; } c.textContent = `${String(Math.floor(F.left / 60)).padStart(2, '0')}:${String(F.left % 60).padStart(2, '0')}`; document.getElementById('tdphase').textContent = F.phase === 'focus' ? T2('Focus', 'ध्यान') : T2('Rest', 'आराम'); };
  if (F.run) { clearInterval(F.iv); F.run = false; btn.textContent = T2('Start', 'शुरू'); return; }
  F.run = true; btn.textContent = T2('Pause', 'रोकें');
  F.iv = setInterval(() => {
    F.left--; if (F.left <= 0) {
      if (F.phase === 'focus') { tdBump('focus'); const e = document.getElementById('tdfs'); if (e) e.textContent = tdG('focus', {})[tdKey()]; F.phase = 'rest'; F.left = 300; }
      else { F.phase = 'focus'; F.left = 1500; }
      try { navigator.vibrate && navigator.vibrate(300); } catch (e) {}
    }
    show();
  }, 1000); show();
}
function tdBind() {
  const root = document.querySelector('main.today'); if (!root) return;
  root.addEventListener('click', e => {
    const b = e.target.closest('button, [data-habit], [data-task], [data-worrydone]'); if (!b) return;
    if (b.dataset.tdlang) return setSiteLang(b.dataset.tdlang);
    if (b.dataset.tdwho) { store.set('viewer', b.dataset.tdwho); return todayPage(); }
    if (b.dataset.mood != null) { root.querySelectorAll('[data-mood]').forEach(x => x.setAttribute('aria-pressed', x === b)); TD.mood = +b.dataset.mood; return; }
    if (b.dataset.feel) { b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); return; }
    if (b.dataset.tally != null) { const o = tdG('tally', {}), t = o[tdKey()] || [0, 0, 0, 0, 0]; t[+b.dataset.tally]++; o[tdKey()] = t; tdS('tally', o); return tdRedraw('classq'); }
    if (b.dataset.habitdel) { const h = tdHabitList(); h.list = h.list.filter(x => x.id !== b.dataset.habitdel); tdS('habits', h); return tdRedraw('habits'); }
    const a = b.dataset.td; if (!a) return;
    if (a === 'moodsave') {
      const m = tdG('mood', {}), prev = m[tdKey()], v = TD.mood != null ? TD.mood : prev ? prev.v : null;
      if (v == null) return tdFlash('tdmoodok', T2('Tap a face first.', 'पहले एक चेहरा चुनें।'));
      const note = document.getElementById('tdmoodnote').value.trim();
      m[tdKey()] = {v, f: [...root.querySelectorAll('[data-feel][aria-pressed="true"]')].map(x => x.dataset.feel), note}; tdS('mood', m); TD.mood = null;
      if (!tdRisk(note) && tdLowMood() && !document.querySelector('.tdsafe')) { const al = document.getElementById('tdalert'); if (al) al.innerHTML = tdSupport(false); }
      tdRedraw('mood'); tdFlash('tdmoodok', '✓ ' + T2('Saved', 'सेव हो गया'));
    }
    else if (a === 'lessondone') { const l = tdG('lesson', {}), note = document.getElementById('tdreflect').value.trim(); l[tdKey()] = {note}; tdS('lesson', l); tdRisk(note); tdRedraw('lesson'); }
    else if (a === 'gratsave') { const g = tdG('grat', {}), v = [0, 1, 2].map(i => document.getElementById('tdg' + i).value.trim()); if (!v.some(Boolean)) return tdFlash('tdgratok', T2('Write at least one good thing.', 'कम से कम एक अच्छी बात लिखें।')); g[tdKey()] = v; tdS('grat', g); tdRedraw('grat'); tdFlash('tdgratok', '✓ ' + T2('Saved. Lovely!', 'सेव हो गया। बहुत अच्छे!')); }
    else if (a === 'habitadd') {
      const sel = document.getElementById('tdhpre'), own = document.getElementById('tdhown'), h = tdHabitList();
      if (sel.value === '__own' && own.hidden) { own.hidden = false; own.focus(); return; }
      let en, hi; if (sel.value && sel.value !== '__own') [en, hi] = sel.value.split('|'); else { en = hi = own.value.trim(); }
      if (!en) return; h.list.push({id: 'h' + Date.now().toString(36), en, hi}); tdS('habits', h); tdRedraw('habits');
    }
    else if (a === 'tasksave' || a === 'carry') {
      const tasks = tdG('tasks', {});
      tasks[tdKey()] = a === 'carry' ? (tasks[tdAgo(1)] || []).filter(x => !x.done && x.t).slice(0, 3).map(x => ({t: x.t, done: false})) : [0, 1, 2].map(i => ({t: document.getElementById('tdt' + i).value.trim(), done: !!(root.querySelector(`[data-task="${i}"]`) || {}).checked}));
      tdS('tasks', tasks); tdRedraw('study');
    }
    else if (a === 'focus') tdFocusToggle(b);
    else if (a === 'focusreset') { if (TD.focus) clearInterval(TD.focus.iv); TD.focus = null; tdRedraw('study'); }
    else if (a === 'examsave') { const n = document.getElementById('tdexn').value.trim(), d = document.getElementById('tdexd').value; tdS('exam', n && d ? {name: n, date: d} : null); tdRedraw('study'); }
    else if (a === 'breathe') tdBreathe();
    else if (a === 'sleepsave') { const s = tdG('sleep', {}), sc = document.getElementById('tdscr').value; s[tdKey()] = {bed: document.getElementById('tdbed').value, wake: document.getElementById('tdwake').value, screen: sc === '' ? null : +sc}; tdS('sleep', s); tdRedraw('sleep'); }
    else if (a === 'letgo' || a === 'plan') {
      const ta = document.getElementById('tdworry'), t = ta.value.trim(); if (!t) return tdFlash('tdworryok', T2('Write the worry first.', 'पहले चिंता लिखें।'));
      if (tdRisk(t)) return;
      if (a === 'letgo') { ta.classList.add('tdgone'); setTimeout(() => { ta.value = ''; ta.classList.remove('tdgone'); }, 900); const w = tdG('worry', []); w.push({id: 'w' + Date.now(), date: tdKey(), done: true, step: ''}); tdS('worry', w.slice(-200)); tdFlash('tdworryok', T2('Let go. Take a slow breath out.', 'जाने दिया। धीरे से साँस छोड़ें।')); }
      else { document.getElementById('tdplanbox').hidden = false; document.getElementById('tdstep').focus(); }
    }
    else if (a === 'plansave') { const step = document.getElementById('tdstep').value.trim(); if (!step) return; const w = tdG('worry', []); w.push({id: 'w' + Date.now(), date: tdKey(), step, when: document.getElementById('tdwhen').value.trim(), done: false}); tdS('worry', w.slice(-200)); tdRedraw('worry'); }
    else if (a === 'pqdone') { const o = tdG('pq', {}); o[tdKey()] = 1; tdS('pq', o); tdRedraw('parentq'); }
    else if (a === 'pqnext') { const o = tdG('pqskip', {}); o[tdKey()] = (o[tdKey()] || 0) + 1; tdS('pqskip', o); tdRedraw('parentq'); }
    else if (a === 'cqnext') { const o = tdG('cqskip', {}); o[tdKey()] = (o[tdKey()] || 0) + 1; tdS('cqskip', o); const c = tdG('cq', {}); c[tdKey()] = 1; tdS('cq', c); tdRedraw('classq'); }
    else if (a === 'tallyreset') { const o = tdG('tally', {}); delete o[tdKey()]; tdS('tally', o); tdRedraw('classq'); }
    else if (a === 'printweek') { document.body.classList.add('tdprint'); window.print(); setTimeout(() => document.body.classList.remove('tdprint'), 500); }
    else if (a === 'remind') { const t = document.getElementById('tdremt').value || '20:30'; tdS('remind', t); tdDownload('BMA-Today-reminder.ics', tdIcs(t), 'text/calendar'); tdFlash('tdsetok', T2('Open the downloaded file to add the reminder to your calendar.', 'डाउनलोड हुई फ़ाइल खोलकर रिमाइंडर कैलेंडर में जोड़ें।')); }
    else if (a === 'backup') { const o = {app: 'bma-today', saved: new Date().toISOString(), data: {}}; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k.startsWith('bma-life-td-')) o.data[k] = localStorage.getItem(k); } tdDownload('BMA-Today-backup-' + tdKey() + '.json', JSON.stringify(o), 'application/json'); }
    else if (a === 'wipe') {
      if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = T2('Tap again to delete everything (cannot be undone)', 'सब मिटाने के लिए फिर टैप करें (वापस नहीं आएगा)'); return; }
      const ks = []; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k.startsWith('bma-life-td-') && k !== 'bma-life-td-lang') ks.push(k); } ks.forEach(k => localStorage.removeItem(k)); todayPage();
    }
  });
  root.addEventListener('change', e => {
    const t = e.target;
    if (t.dataset.habit) { const h = tdHabitList(), d = h.done[tdKey()] || []; h.done[tdKey()] = t.checked ? [...new Set(d.concat(t.dataset.habit))] : d.filter(x => x !== t.dataset.habit); tdS('habits', h); tdRedraw('habits'); }
    else if (t.dataset.task) { const tasks = tdG('tasks', {}), l = tasks[tdKey()] || [0, 1, 2].map(i => ({t: (document.getElementById('tdt' + i) || {}).value || '', done: false})); if (l[+t.dataset.task]) l[+t.dataset.task].done = t.checked; tasks[tdKey()] = l; tdS('tasks', tasks); }
    else if (t.dataset.worrydone) { const w = tdG('worry', []); w.forEach(x => { if (x.id === t.dataset.worrydone) x.done = true; }); tdS('worry', w); tdRedraw('worry'); }
    else if (t.id === 'tdhpre') { const own = document.getElementById('tdhown'); if (own) own.hidden = t.value !== '__own'; }
    else if (t.id === 'tdrestore' && t.files[0]) {
      t.files[0].text().then(txt => { const o = JSON.parse(txt); if (!o || o.app !== 'bma-today' || !o.data) throw new Error('bad'); Object.entries(o.data).forEach(([k, v]) => { if (k.startsWith('bma-life-td-')) localStorage.setItem(k, v); }); todayPage(); })
        .catch(() => tdFlash('tdsetok', T2('That file is not a BMA Today backup.', 'यह BMA "आज" का बैकअप फ़ाइल नहीं है।')));
    }
  });
}

// ---- Guided diary: journeys of reflective questions (BMA's own words). Each step: [English, Hindi, tag?] ----
const TD_JOURNEYS = [
  {id: 'know', icon: '🪞', en: 'Know yourself', hi: 'खुद को जानें', who: 'all', steps: [
    ['What three words would your best friend use to describe you?', 'आपका सबसे अच्छा दोस्त आपको तीन शब्दों में कैसे बताएगा?'],
    ['Which of those words feels most true, and why?', 'इनमें से कौन-सा शब्द सबसे सच लगता है, और क्यों?'],
    ['When do you feel most like yourself?', 'आप सबसे ज़्यादा "खुद जैसे" कब महसूस करते हैं?'],
    ['What do people often misunderstand about you?', 'लोग अक्सर आपके बारे में क्या गलत समझते हैं?'],
    ['What do you wish more people knew about you?', 'आप चाहते हैं कि लोग आपके बारे में क्या जानें?']]},
  {id: 'strengths', icon: '💪', en: 'Hidden strengths', hi: 'छुपी हुई ताकतें', who: 'all', steps: [
    ['Describe a time you solved a problem, big or small.', 'वो समय बताएँ जब आपने कोई समस्या हल की, बड़ी या छोटी।', 'strength'],
    ['What do people come to you for help with?', 'लोग आपसे किस बात में मदद माँगते हैं?', 'strength'],
    ['What did you do recently that you were quietly proud of?', 'हाल में आपने क्या किया जिस पर मन ही मन गर्व हुआ?', 'strength'],
    ['What comes easily to you that seems hard for others?', 'कौन-सी चीज़ आपको आसान लगती है पर दूसरों को मुश्किल?', 'strength']]},
  {id: 'values', icon: '🧭', en: 'What really matters', hi: 'जो सच में मायने रखता है', who: 'all', steps: [
    ['If you had one free day with no rules, how would you spend it?', 'अगर बिना किसी नियम का एक खाली दिन मिले, तो कैसे बिताएँगे?', 'value'],
    ['Who do you admire, and what exactly do you admire about them?', 'आप किसकी सराहना करते हैं, और उनकी कौन-सी बात?', 'value'],
    ['What makes you angry because it feels unfair?', 'कौन-सी बात आपको गुस्सा दिलाती है क्योंकि वो अन्याय लगती है?', 'value'],
    ['What would you never give up, even for a lot of money?', 'बहुत पैसों के बदले भी आप क्या कभी नहीं छोड़ेंगे?', 'value']]},
  {id: 'energy', icon: '🔋', en: 'Energy givers and drains', hi: 'ऊर्जा देने और लेने वाली बातें', who: 'all', steps: [
    ['Which activities make time fly for you?', 'किन कामों में आपको समय का पता ही नहीं चलता?', 'give'],
    ['Which people leave you feeling lighter after you meet them?', 'किन लोगों से मिलकर आप हल्का महसूस करते हैं?', 'give'],
    ['What drains your energy most in a normal week?', 'एक आम हफ़्ते में आपकी ऊर्जा सबसे ज़्यादा क्या खत्म करता है?', 'drain'],
    ['What is one drain you could reduce, even a little?', 'ऐसी कौन-सी एक चीज़ है जिसे आप थोड़ा भी कम कर सकते हैं?', 'plan']]},
  {id: 'best', icon: '🌟', en: 'My best day', hi: 'मेरा सबसे अच्छा दिन', who: 'all', steps: [
    ['Describe one of the best days of your life. Where were you, and who was there?', 'अपनी ज़िंदगी के सबसे अच्छे दिनों में से एक बताएँ। आप कहाँ थे, कौन साथ था?', 'give'],
    ['What exactly made it so good?', 'उसे इतना अच्छा किस बात ने बनाया?', 'value'],
    ['How could you bring a small piece of that day into this week?', 'उस दिन का एक छोटा हिस्सा इस हफ़्ते में कैसे ला सकते हैं?', 'plan']]},
  {id: 'worries', icon: '🌧️', en: 'Hidden worries', hi: 'मन की छुपी चिंताएँ', who: 'all', steps: [
    ['What has been on your mind that you have not said out loud?', 'मन में क्या चल रहा है जो आपने किसी से कहा नहीं?', 'worry'],
    ['What is the worst that could happen, and how likely is it really?', 'सबसे बुरा क्या हो सकता है, और असल में उसकी कितनी संभावना है?', 'worry'],
    ['What would you tell a close friend who had this worry?', 'अगर किसी करीबी दोस्त को यही चिंता होती, तो आप उससे क्या कहते?'],
    ['Who could help you with it, and what is one small first step?', 'इसमें कौन मदद कर सकता है, और पहला छोटा कदम क्या है?', 'plan']]},
  {id: 'future', icon: '✉️', en: 'Letter to future me', hi: 'भविष्य के मुझे चिट्ठी', who: 'all', steps: [
    ['Imagine yourself five years from now on a good day. What are you doing?', 'पाँच साल बाद के एक अच्छे दिन की कल्पना करें। आप क्या कर रहे हैं?', 'value'],
    ['What will future you want to thank you for?', 'भविष्य के आप, आज के आपको किस बात के लिए धन्यवाद देंगे?', 'value'],
    ['Write one short line to your future self.', 'भविष्य के खुद को एक छोटी पंक्ति लिखें।'],
    ['What is one step this month towards that future?', 'उस भविष्य की ओर इस महीने एक कदम क्या होगा?', 'plan']]},
  {id: 'people', icon: '🤝', en: 'People in my life', hi: 'मेरी ज़िंदगी के लोग', who: 'all', steps: [
    ['Who do you feel safe and accepted with, and why?', 'किसके साथ आप सुरक्षित और अपनापन महसूस करते हैं, और क्यों?', 'give'],
    ['Is there a relationship you would like to make better? What would better look like?', 'क्या कोई रिश्ता है जिसे आप बेहतर बनाना चाहेंगे? बेहतर कैसा दिखेगा?'],
    ['Is there something you want to say to someone but have not? Write it here; it will not be sent.', 'क्या किसी से कुछ कहना है जो कह नहीं पाए? यहाँ लिखें; यह भेजा नहीं जाएगा।', 'worry']]},
  {id: 'parent', icon: '🏡', en: 'Me as a parent', hi: 'अभिभावक के रूप में मैं', who: 'parent', steps: [
    ['What do you love most about your child right now?', 'अभी आपको अपने बच्चे की कौन-सी बात सबसे ज़्यादा पसंद है?', 'strength'],
    ['When did you last feel proud as a parent?', 'अभिभावक के रूप में आपको आख़िरी बार गर्व कब महसूस हुआ?', 'strength'],
    ['What do you want your child to remember about their childhood?', 'आप चाहते हैं कि बच्चा अपने बचपन के बारे में क्या याद रखे?', 'value'],
    ['Which pattern from your own childhood do you want to keep, and which to change?', 'अपने बचपन की कौन-सी बात आप रखना चाहते हैं, और कौन-सी बदलना?', 'value']]},
  {id: 'teacher', icon: '🍎', en: 'Me as a teacher', hi: 'शिक्षक के रूप में मैं', who: 'teacher', steps: [
    ['Which moment this year reminded you why you teach?', 'इस साल किस पल ने याद दिलाया कि आप क्यों पढ़ाते हैं?', 'value'],
    ['Which student surprised you, and what did you learn from them?', 'किस छात्र ने आपको हैरान किया, और आपने उससे क्या सीखा?', 'strength'],
    ['What part of your work drains you most?', 'आपके काम का कौन-सा हिस्सा सबसे ज़्यादा थकाता है?', 'drain'],
    ['What support would make next week easier?', 'अगले हफ़्ते को आसान बनाने के लिए क्या मदद चाहिए?', 'plan']]}
];
// Go-deeper follow-ups, offered after an answer
const TD_DEEPER = [
  ['Tell me more. What happened next?', 'थोड़ा और बताएँ। फिर क्या हुआ?'],
  ['How did that feel?', 'उस समय कैसा महसूस हुआ?'],
  ['What does this show about what you care about?', 'इससे पता चलता है कि आपको किस चीज़ की परवाह है?'],
  ['What did you learn about yourself here?', 'इससे आपने अपने बारे में क्या सीखा?'],
  ['Why do you think that matters to you?', 'आपको क्या लगता है, यह आपके लिए क्यों ज़रूरी है?']
];
// Deep question of the day for free writing
const TD_DEEPQ = [
  ['What is something you are slowly getting better at?', 'किस चीज़ में आप धीरे-धीरे बेहतर हो रहे हैं?'],
  ['What would you do if you were not afraid of what others think?', 'अगर दूसरों की राय का डर न होता, तो आप क्या करते?'],
  ['When did you last feel truly calm? What was around you?', 'आख़िरी बार आप सच में शांत कब महसूस किए? आसपास क्या था?'],
  ['What is a small thing that always cheers you up?', 'कौन-सी छोटी चीज़ हमेशा आपका मन खुश कर देती है?'],
  ['What advice would you give your younger self?', 'आप अपने छोटे रूप को क्या सलाह देंगे?'],
  ['What are you curious about lately?', 'आजकल आप किस बारे में जानने को उत्सुक हैं?'],
  ['Which choice are you glad you made this year?', 'इस साल किस फ़ैसले से आप खुश हैं?'],
  ['What does a good life look like to you?', 'आपके लिए अच्छी ज़िंदगी कैसी दिखती है?'],
  ['What is something you have never told anyone you are proud of?', 'ऐसी कौन-सी बात है जिस पर आपको गर्व है पर किसी को नहीं बताया?'],
  ['What would you like to stop doing, and what would you like to start?', 'आप क्या करना बंद करना चाहेंगे, और क्या शुरू करना?']
];
// Words that hint at strengths, values and feelings (English, Hinglish, Hindi). Patterns are matched on lowercase text.
const TD_LEX = {
  strength: {
    'Kindness': ['help', 'kind', 'care', 'support', 'share', 'comfort', 'madad', 'मदद', 'दया', 'ख्याल'],
    'Courage': ['brave', 'courage', 'scared but', 'afraid but', 'faced', 'stood up', 'himmat', 'हिम्मत', 'डर के बावजूद'],
    'Persistence': ['kept trying', 'practice', 'practis', 'again and again', 'did not give up', "didn't give up", 'hard work', 'mehnat', 'मेहनत', 'हार नहीं'],
    'Creativity': ['idea', 'creat', 'design', 'drew', 'draw', 'paint', 'invent', 'made a', 'banaya', 'बनाया', 'कल्पना', 'चित्र'],
    'Curiosity': ['learn', 'curious', 'wonder', 'discover', 'explore', 'research', 'seekh', 'सीख', 'जानना'],
    'Leadership': ['led', 'lead', 'organis', 'organiz', 'captain', 'team', 'in charge', 'निभाई ज़िम्मेदारी', 'नेतृत्व', 'टीम'],
    'Humour': ['laugh', 'funny', 'joke', 'smile', 'hasi', 'हँस', 'मज़ा'],
    'Fairness': ['fair', 'equal', 'justice', 'right thing', 'nyay', 'न्याय', 'बराबर'],
    'Problem solving': ['solved', 'solve', 'fixed', 'figured out', 'found a way', 'solution', 'हल किया', 'तरीका निकाला'],
    'Gratitude': ['thank', 'grateful', 'blessed', 'shukr', 'शुक्र', 'आभार', 'धन्यवाद']
  },
  value: {
    'Family': ['family', 'mum', 'mom', 'mother', 'dad', 'father', 'parents', 'brother', 'sister', 'maa', 'papa', 'mummy', 'nani', 'dadi', 'परिवार', 'माँ', 'पापा', 'भाई', 'बहन'],
    'Friendship': ['friend', 'dost', 'दोस्त', 'yaar'],
    'Learning & growth': ['learn', 'grow', 'improve', 'better at', 'study', 'knowledge', 'सीख', 'पढ़', 'बेहतर'],
    'Freedom': ['freedom', 'free to', 'my own', 'choose', 'independ', 'आज़ादी', 'अपनी मर्ज़ी'],
    'Helping others': ['help others', 'helping', 'serve', 'service', 'make a difference', 'seva', 'सेवा', 'दूसरों की मदद'],
    'Achievement': ['win', 'won', 'marks', 'rank', 'topper', 'success', 'achieve', 'goal', 'जीत', 'सफल', 'नंबर'],
    'Creativity': ['music', 'art', 'dance', 'write', 'sing', 'create', 'संगीत', 'कला', 'नाच', 'गाना'],
    'Health': ['health', 'fit', 'exercise', 'sport', 'sleep', 'yoga', 'सेहत', 'खेल', 'योग'],
    'Faith & peace': ['god', 'pray', 'prayer', 'pooja', 'puja', 'temple', 'peace', 'calm', 'भगवान', 'पूजा', 'शांति'],
    'Security': ['money', 'job', 'safe', 'secure', 'stable', 'पैसा', 'नौकरी', 'सुरक्षित'],
    'Nature': ['nature', 'trees', 'garden', 'mountain', 'sea', 'river', 'animal', 'प्रकृति', 'पेड़', 'पहाड़', 'जानवर'],
    'Honesty': ['honest', 'truth', 'trust', 'sach', 'सच', 'ईमानदार', 'भरोसा'],
    'Respect': ['respect', 'dignity', 'izzat', 'इज़्ज़त', 'सम्मान']
  },
  feel: {
    'Joy': ['happy', 'joy', 'excited', 'fun', 'khush', 'खुश', 'मज़ा', 'आनंद'],
    'Calm': ['calm', 'peace', 'relaxed', 'light', 'शांत', 'सुकून', 'हल्का'],
    'Pride': ['proud', 'garv', 'गर्व'],
    'Love': ['love', 'pyaar', 'प्यार', 'अपनापन'],
    'Worry': ['worry', 'worried', 'anxious', 'nervous', 'tension', 'chinta', 'चिंता', 'घबराहट', 'डर'],
    'Sadness': ['sad', 'cry', 'hurt', 'alone', 'lonely', 'udaas', 'उदास', 'अकेला', 'दुख'],
    'Anger': ['angry', 'anger', 'annoyed', 'frustrat', 'gussa', 'गुस्सा', 'चिढ़'],
    'Tiredness': ['tired', 'exhausted', 'drained', 'thak', 'थक']
  }
};
const TD_STOP = new Set('the a an and or but if so to of in on at for with from by is am are was were be been being i me my mine you your we our they them their he she it its this that these those there here what when where who why how do did does done not no yes very really just also too can could would should will about into than then because as more most some any all much many one two three get got have has had make made feel felt like time day today people thing things think know want go went good bad say said tell told new still even want way'.split(' '));

// ---- Guided diary (inside Today) + PDF downloads for every Today tool, blank and filled. All data stays on the device. ----
const tdDiary = () => tdG('diary', []);
const tdJ = id => TD_JOURNEYS.find(j => j.id === id);
const tdJourneys = () => { const w = tdWho(); return TD_JOURNEYS.filter(j => j.who === 'all' || j.who === w); };
function tdDiaryCard() {
  const D = tdDiary(), Q = tdPick(TD_DEEPQ, 5), done = id => D.filter(e => e.j === id).length;
  return tdCard('diary', '📔', T2('Guided diary', 'गाइडेड डायरी'), `<p class="small">${T2('Gentle questions, one at a time, to help you discover your strengths, what matters to you and what is on your mind.', 'एक-एक करके हल्के सवाल, जो आपकी ताकतें, आपके लिए ज़रूरी बातें और मन की बातें खोजने में मदद करते हैं।')}</p>
    <p class="tdq"><b>${T2('Today’s deep question', 'आज का गहरा सवाल')}:</b> ${esc(T2(Q[0], Q[1]))}</p>
    <textarea id="tdfree" rows="3" maxlength="2000" aria-label="${T2('Your answer', 'आपका जवाब')}"></textarea>
    <p><button class="btn" type="button" data-td="freesave">${T2('Save to my diary', 'डायरी में सेव करें')}</button> <span class="tdok" id="tdfreeok"></span></p>
    <p class="small"><b>${T2('Diary journeys', 'डायरी यात्राएँ')}</b></p><div class="tdjlist">${tdJourneys().map(j => `<button type="button" class="tdj" data-journey="${j.id}"><span aria-hidden="true">${j.icon}</span> ${esc(T2(j.en, j.hi))}${done(j.id) ? ` <small>✓${done(j.id)}</small>` : ''}</button>`).join('')}</div>
    <p><button class="btn ghost" type="button" data-td="insights">${T2('What my diary reveals', 'मेरी डायरी क्या बताती है')}</button> <span class="small">${D.length} ${T2('entries', 'एंट्री')}</span></p>`);
}
function tdShell(inner) {
  app.innerHTML = nav('today') + `<main class="calm today" lang="${tdLang() ? 'hi' : 'en'}"><section class="sec narrow"><p><button class="link" type="button" data-td="back">← ${T2('Back to Today', 'आज पर वापस')}</button></p><div id="tdalert"></div>${inner}</section></main>` + footer();
  const root = document.querySelector('main.today');
  root.addEventListener('click', e => { const b = e.target.closest('button'); if (b && b.dataset.td === 'back') { todayPage(); scrollTo(0, 0); } });
  return root;
}
// ---- journey: one question at a time ----
function tdJourney(id, step = 0) {
  const j = tdJ(id); if (!j) return todayPage();
  const dr = tdG('draft', {}); if (!dr[id]) dr[id] = {a: []}; tdS('draft', dr);
  const S = j.steps[step], a = dr[id].a[step] || {}, deep = TD_DEEPER[(step + id.length) % TD_DEEPER.length], last = step === j.steps.length - 1;
  const root = tdShell(`<p class="kicker">${j.icon} ${esc(T2(j.en, j.hi))} · ${T2('Question', 'सवाल')} ${step + 1} ${T2('of', 'में से')} ${j.steps.length}</p>
    <div class="tdprog"><i style="width:${Math.round((step + 1) / j.steps.length * 100)}%"></i></div>
    <h2 class="tdjq">${esc(T2(S[0], S[1]))}</h2>
    <textarea id="tdja" rows="6" maxlength="3000" aria-label="${T2('Your answer', 'आपका जवाब')}">${esc(a.text || '')}</textarea>
    <p class="small">${T2('Write freely. There are no right or wrong answers, and nobody else sees this.', 'खुलकर लिखें। कोई सही या गलत जवाब नहीं है, और इसे कोई और नहीं देखता।')}</p>
    <div id="tddeep" ${a.deep ? '' : 'hidden'}><p class="tdq"><b>${T2('Go deeper', 'और गहराई में')}:</b> ${esc(T2(deep[0], deep[1]))}</p><textarea id="tdjd" rows="4" maxlength="2000" aria-label="${T2('Go deeper', 'और गहराई में')}">${esc(a.deep || '')}</textarea></div>
    <p class="tdnav">${step ? `<button class="btn ghost" type="button" data-js="prev">${T2('Back', 'पीछे')}</button>` : ''}<button class="btn ghost" type="button" data-js="deep" ${a.deep ? 'hidden' : ''}>${T2('Go deeper', 'और गहराई में')}</button>
      <button class="btn" type="button" data-js="next">${last ? T2('Finish and save', 'पूरा करें और सेव करें') : T2('Next', 'आगे')}</button> <button class="link" type="button" data-js="skip">${T2('Skip this question', 'यह सवाल छोड़ें')}</button></p>`);
  const keep = () => { const d = tdG('draft', {}); d[id] = d[id] || {a: []}; d[id].a[step] = {q: T2(S[0], S[1]), tag: S[2] || '', text: document.getElementById('tdja').value.trim(), deep: (document.getElementById('tdjd') || {}).value ? document.getElementById('tdjd').value.trim() : '', dq: T2(deep[0], deep[1])}; tdS('draft', d); return d[id].a[step]; };
  root.addEventListener('input', () => keep());
  root.addEventListener('click', e => {
    const b = e.target.closest('[data-js]'); if (!b) return; const act = b.dataset.js, cur = keep();
    if (act === 'deep') { document.getElementById('tddeep').hidden = false; b.hidden = true; document.getElementById('tdjd').focus(); return; }
    if ((act === 'next' || act === 'deep') && tdRisk(cur.text + ' ' + cur.deep)) return;
    if (act === 'prev') return tdJourney(id, step - 1);
    if (act === 'skip' || act === 'next') { if (!last) return tdJourney(id, step + 1); return tdJourneyDone(id); }
  });
  setTimeout(() => { const t = document.getElementById('tdja'); if (t) t.focus(); }, 50);
}
function tdJourneyDone(id) {
  const d = tdG('draft', {}), j = tdJ(id), a = ((d[id] || {}).a || []).filter(x => x && (x.text || x.deep));
  if (!a.length) { delete d[id]; tdS('draft', d); return todayPage(); }
  const entry = {id: 'e' + Date.now().toString(36), date: tdKey(), j: id, title: T2(j.en, j.hi), a};
  const D = tdDiary(); D.push(entry); tdS('diary', D.slice(-500)); delete d[id]; tdS('draft', d);
  const found = tdAnalyse([entry]);
  const root = tdShell(`<h2>${j.icon} ${T2('Saved to your diary', 'आपकी डायरी में सेव हो गया')}</h2>
    <p>${T2('Thank you for taking time to reflect. Here is what we noticed in your words:', 'सोचने के लिए समय निकालने का धन्यवाद। आपके शब्दों में हमने यह देखा:')}</p>${tdFoundHtml(found)}
    <p><button class="btn" type="button" data-pdf="entry" data-id="${entry.id}">${T2('Download this entry (PDF)', 'यह एंट्री डाउनलोड करें (PDF)')}</button> <button class="btn ghost" type="button" data-td="insights2">${T2('What my diary reveals', 'मेरी डायरी क्या बताती है')}</button></p>`);
  root.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.td === 'insights2') tdInsights(); });
}
// ---- insights from the person's own words ----
function tdTexts(entries) {
  const out = [];
  entries.forEach(e => e.a.forEach(x => { [x.text, x.deep].filter(Boolean).forEach(t => out.push({t, tag: x.tag || '', q: x.q, date: e.date})); }));
  return out;
}
function tdMatch(text, pats) { const s = text.toLowerCase(); return pats.some(p => /[a-z]/.test(p[0]) ? new RegExp('(^|[^a-z])' + p.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i').test(s) : s.includes(p)); }
function tdAnalyse(entries, extra = []) {
  const T = tdTexts(entries).concat(extra), res = {strength: {}, value: {}, feel: {}, give: [], drain: [], plan: [], words: {}};
  T.forEach(x => {
    ['strength', 'value', 'feel'].forEach(k => Object.entries(TD_LEX[k]).forEach(([name, pats]) => { if (tdMatch(x.t, pats)) { const o = res[k][name] = res[k][name] || {n: 0, ex: ''}; o.n++; if (!o.ex || x.tag === k) o.ex = x.t; } }));
    if (x.tag === 'strength') { /* answers to strength questions count even without key words */ const o = res.strength['Your own words'] = res.strength['Your own words'] || {n: 0, ex: ''}; o.n++; o.ex = x.t; }
    if (x.tag === 'give' || x.tag === 'drain' || x.tag === 'plan') res[x.tag].push(x.t);
    (x.t.toLowerCase().match(/[a-z]{4,}|[\u0900-\u097f]{3,}/g) || []).forEach(w => { if (!TD_STOP.has(w)) res.words[w] = (res.words[w] || 0) + 1; });
  });
  return res;
}
const tdTop = (o, n = 5) => Object.entries(o).filter(([k]) => k !== 'Your own words').sort((a, b) => b[1].n - a[1].n).slice(0, n);
const tdNames = {Kindness: 'दयालुता', Courage: 'हिम्मत', Persistence: 'लगन', Creativity: 'रचनात्मकता', Curiosity: 'जिज्ञासा', Leadership: 'नेतृत्व', Humour: 'हँसमुख स्वभाव', Fairness: 'न्यायप्रियता', 'Problem solving': 'समस्या हल करना', Gratitude: 'शुक्रगुज़ारी',
  Family: 'परिवार', Friendship: 'दोस्ती', 'Learning & growth': 'सीखना और आगे बढ़ना', Freedom: 'आज़ादी', 'Helping others': 'दूसरों की मदद', Achievement: 'उपलब्धि', Health: 'सेहत', 'Faith & peace': 'आस्था और शांति', Security: 'सुरक्षा', Nature: 'प्रकृति', Honesty: 'ईमानदारी', Respect: 'सम्मान',
  Joy: 'खुशी', Calm: 'शांति', Pride: 'गर्व', Love: 'प्यार', Worry: 'चिंता', Sadness: 'उदासी', Anger: 'गुस्सा', Tiredness: 'थकान'};
const tdNm = k => tdLang() ? (tdNames[k] || k) : k;
const tdSnip = t => { t = String(t).replace(/\s+/g, ' ').trim(); return t.length > 110 ? t.slice(0, 107) + '…' : t; };
function tdFoundHtml(r, full) {
  const sec = (title, items, cls) => items.length ? `<div class="tdins ${cls}"><h3>${title}</h3><ul>${items.map(([k, o]) => `<li><b>${esc(tdNm(k))}</b>${full ? ` <small>×${o.n}</small>` : ''}${o.ex ? `<span>“${esc(tdSnip(o.ex))}”</span>` : ''}</li>`).join('')}</ul></div>` : '';
  const list = (title, arr, cls) => arr.length ? `<div class="tdins ${cls}"><h3>${title}</h3><ul>${arr.slice(-6).map(t => `<li><span>${esc(tdSnip(t))}</span></li>`).join('')}</ul></div>` : '';
  const html = sec(T2('Strengths that show up', 'दिखने वाली ताकतें'), tdTop(r.strength), 'st') + sec(T2('What matters to you', 'आपके लिए क्या मायने रखता है'), tdTop(r.value), 'va') + sec(T2('Feelings you write about', 'जिन भावनाओं के बारे में आप लिखते हैं'), tdTop(r.feel, 4), 'fe')
    + list(T2('What gives you energy', 'आपको ऊर्जा क्या देता है'), r.give, 'gi') + list(T2('What drains you', 'आपकी ऊर्जा क्या खत्म करता है'), r.drain, 'dr') + list(T2('Your own next steps', 'आपके अपने अगले कदम'), r.plan, 'pl');
  return html || `<p class="small">${T2('Keep writing: patterns appear after a few entries.', 'लिखते रहें: कुछ एंट्री के बाद पैटर्न दिखने लगते हैं।')}</p>`;
}
function tdExtraTexts() {
  const g = tdG('grat', {}), m = tdG('mood', {}), l = tdG('lesson', {}), out = [];
  Object.entries(g).forEach(([d, v]) => v.filter(Boolean).forEach(t => out.push({t, tag: 'give', date: d, q: 'Gratitude'})));
  Object.entries(m).forEach(([d, v]) => v.note && out.push({t: v.note, tag: '', date: d, q: 'Mood note'}));
  Object.entries(l).forEach(([d, v]) => v.note && out.push({t: v.note, tag: '', date: d, q: 'Lesson'}));
  return out;
}
function tdInsights() {
  const D = tdDiary(), r = tdAnalyse(D, tdExtraTexts());
  const words = Object.entries(r.words).filter(([, n]) => n >= 2).sort((a, b) => b[1] - a[1]).slice(0, 10);
  const msg = 'Hello BMA, I would like to talk to a counsellor about my guided diary (paid session).\n\nStrengths that show up: ' + tdTop(r.strength).map(x => x[0]).join(', ') + '\nWhat matters to me: ' + tdTop(r.value).map(x => x[0]).join(', ') + '\nFeelings I write about: ' + tdTop(r.feel, 4).map(x => x[0]).join(', ');
  const root = tdShell(`<h1>${T2('What your diary reveals', 'आपकी डायरी क्या बताती है')}</h1>
    <p class="lead">${T2('Patterns from your own words in your diary, gratitude notes and reflections.', 'आपकी डायरी, शुक्रिया नोट्स और विचारों में आपके अपने शब्दों से बने पैटर्न।')}</p>
    <div class="tdinsgrid">${tdFoundHtml(r, true)}</div>
    ${words.length ? `<div class="tdins"><h3>${T2('Things you keep coming back to', 'जिन बातों पर आप बार-बार लौटते हैं')}</h3><p class="tdchips">${words.map(([w, n]) => `<span class="chip">${esc(w)} <small>×${n}</small></span>`).join(' ')}</p></div>` : ''}
    <p class="bn">${T2('These are patterns from your words, not a test result or diagnosis. A counsellor can help you explore them.', 'ये आपके शब्दों के पैटर्न हैं, कोई टेस्ट रिज़ल्ट या जाँच नहीं। काउंसलर इन्हें समझने में मदद कर सकते हैं।')}</p>
    <p><button class="btn" type="button" data-pdf="insights">${T2('Download as PDF', 'PDF डाउनलोड करें')}</button> <a class="btn ghost" href="${esc(waLink(msg))}" target="_blank" rel="noopener">${T2('Explore this with a BMA counsellor (paid)', 'BMA काउंसलर के साथ समझें (सशुल्क)')}</a></p>
    <p class="small">${T2('Sharing sends only the names of your strengths, values and feelings, never your diary text.', 'साझा करने पर सिर्फ़ ताकतों, मूल्यों और भावनाओं के नाम जाते हैं, डायरी का लिखा हुआ कभी नहीं।')}</p>
    <h2>${T2('Your entries', 'आपकी एंट्री')}</h2>${D.length ? `<ul class="tdentries">${D.slice().reverse().map(e => `<li><b>${esc(e.date)}</b> · ${esc(e.title)} <button class="link" type="button" data-pdf="entry" data-id="${e.id}">PDF</button> <button class="link" type="button" data-del="${e.id}">${T2('Delete', 'मिटाएँ')}</button><details><summary>${T2('Read', 'पढ़ें')}</summary>${e.a.map(x => `<p><b>${esc(x.q)}</b><br>${esc(x.text)}${x.deep ? `<br><i>${esc(x.dq || '')}</i><br>${esc(x.deep)}` : ''}</p>`).join('')}</details></li>`).join('')}</ul>` : `<p class="small">${T2('No entries yet.', 'अभी कोई एंट्री नहीं।')}</p>`}`);
  root.addEventListener('click', e => { const b = e.target.closest('[data-del]'); if (!b) return; if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = T2('Tap again to delete', 'मिटाने के लिए फिर टैप करें'); return; } tdS('diary', tdDiary().filter(x => x.id !== b.dataset.del)); tdInsights(); });
}

// ---------- PDFs (blank and filled). Each block is drawn as an image so Hindi prints correctly. ----------
const tdLines = n => `<div class="plines">${'<i></i>'.repeat(n)}</div>`;
function tdPdfBlocks(kind, id) {
  const B = [], H = (t, body) => B.push(`<section class="card pblock"><h3>${t}</h3>${body}</section>`), days = n => Array.from({length: n}, (_, i) => tdAgo(n - 1 - i));
  const faces = TD_MOOD.map(x => `<span class="pface">${x[2]}<small>${esc(T2(x[0], x[1]))}</small></span>`).join('');
  const lesson = () => { const L = tdPick(tdWho() === 'student' ? TD_LESSONS.young : TD_LESSONS.grown), hi = tdLang(); return `<h4>${esc(hi ? L[3] : L[0])}</h4><p>${esc(hi ? L[4] : L[1])}</p><p><b>${T2('Think about it', 'सोचिए')}:</b> ${esc(hi ? L[5] : L[2])}</p>`; };
  if (kind === 'blank-daily') {
    H(T2('Date', 'तारीख') + ': ____________', `<p>${T2('How am I feeling? (circle one)', 'मैं कैसा महसूस कर रहा/रही हूँ? (एक पर गोला लगाएँ)')}</p><p class="pfaces">${faces}</p><p class="small">${TD_FEEL.map(f => T2(f[0], f[1])).join(' · ')}</p>${tdLines(2)}`);
    H('🙏 ' + T2('Three good things today', 'आज की तीन अच्छी बातें'), `<p>1.</p>${tdLines(1)}<p>2.</p>${tdLines(1)}<p>3.</p>${tdLines(1)}`);
    H('💡 ' + T2('Today’s life lesson', 'आज की जीवन सीख'), lesson() + tdLines(2));
    H('✅ ' + T2('My habits today', 'आज की मेरी आदतें'), `<table class="ptbl">${tdHabitList().list.concat([{en: '', hi: ''}, {en: '', hi: ''}]).slice(0, 6).map(x => `<tr><td class="pbox">☐</td><td>${esc(tdLang() ? x.hi || x.en : x.en) || '______________________'}</td></tr>`).join('')}</table>`);
    H('📚 ' + T2('Top 3 tasks', 'तीन ज़रूरी काम'), `<p>☐ 1. ____________________________</p><p>☐ 2. ____________________________</p><p>☐ 3. ____________________________</p>`);
    H('🌙 ' + T2('Sleep and screen', 'नींद और स्क्रीन'), `<p>${T2('Slept at', 'सोए')} ______ · ${T2('Woke at', 'उठे')} ______ · ${T2('Screen hours', 'स्क्रीन घंटे')} ______</p>`);
    H('📦 ' + T2('Worry box', 'चिंता का डिब्बा'), `<p>${T2('My worry', 'मेरी चिंता')}:</p>${tdLines(2)}<p>${T2('One small step', 'एक छोटा कदम')}: ____________________ ${T2('When', 'कब')}: ________</p>`);
  }
  if (kind === 'blank-habits') {
    const hl = tdHabitList().list.concat(Array(7).fill({en: ''})).slice(0, 8);
    H('✅ ' + T2('Habit tracker: one month', 'आदत ट्रैकर: एक महीना') + ' — ' + T2('Month', 'महीना') + ': ________', `<table class="ptbl pgrid"><tr><th>${T2('Habit', 'आदत')}</th>${Array.from({length: 31}, (_, i) => `<th>${i + 1}</th>`).join('')}</tr>${hl.map(x => `<tr><td>${esc(tdLang() ? x.hi || x.en : x.en)}</td>${'<td></td>'.repeat(31)}</tr>`).join('')}</table>`);
  }
  if (kind === 'blank-week') {
    H('🌙 ' + T2('Weekly sleep, screen and mood log', 'साप्ताहिक नींद, स्क्रीन और मूड लॉग'), `<table class="ptbl"><tr><th>${T2('Day', 'दिन')}</th><th>${T2('Slept at', 'सोए')}</th><th>${T2('Woke at', 'उठे')}</th><th>${T2('Hours', 'घंटे')}</th><th>${T2('Screen hours', 'स्क्रीन')}</th><th>${T2('Mood (1–5)', 'मूड (1–5)')}</th></tr>${['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(d => `<tr><td>${d}</td><td></td><td></td><td></td><td></td><td></td></tr>`).join('')}</table>`);
    H('🙏 ' + T2('Gratitude for the week', 'हफ़्ते की शुक्रिया'), ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(d => `<p><b>${d}</b></p>${tdLines(1)}`).join(''));
  }
  if (kind === 'blank-study') {
    H('📚 ' + T2('Study planner for the week', 'हफ़्ते की पढ़ाई की योजना'), `<table class="ptbl"><tr><th>${T2('Day', 'दिन')}</th><th>${T2('Task 1', 'काम 1')}</th><th>${T2('Task 2', 'काम 2')}</th><th>${T2('Task 3', 'काम 3')}</th><th>${T2('Focus sessions', 'फ़ोकस सत्र')}</th></tr>${['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(d => `<tr><td>${d}</td><td></td><td></td><td></td><td>○ ○ ○ ○</td></tr>`).join('')}</table>
      <p>${T2('Exam', 'परीक्षा')}: ____________ ${T2('Date', 'तारीख')}: ________ ${T2('Days left', 'दिन बाकी')}: ____</p>`);
  }
  if (kind === 'blank-parent') H('💬 ' + T2('Conversation starters to ask your child', 'बच्चे से पूछने के सवाल'), `<ul class="pchk">${TD_PARENTQ.map(q => `<li>☐ ${esc(T2(q[0], q[1]))}</li>`).join('')}</ul>`);
  if (kind === 'blank-teacher') {
    H('🏫 ' + T2('Class mood count', 'क्लास मूड गिनती') + ' — ' + T2('Class', 'क्लास') + ': ______ ' + T2('Date', 'तारीख') + ': ______', `<table class="ptbl"><tr>${TD_MOOD.map(x => `<th>${x[2]} ${esc(T2(x[0], x[1]))}</th>`).join('')}</tr><tr>${'<td style="height:60px"></td>'.repeat(5)}</tr></table>`);
    H(T2('Circle-time questions', 'सर्कल टाइम सवाल'), `<ul class="pchk">${TD_CLASSQ.map(q => `<li>☐ ${esc(T2(q[0], q[1]))}</li>`).join('')}</ul>`);
  }
  if (kind === 'blank-diary' || kind === 'blank-journey') {
    (kind === 'blank-journey' ? [tdJ(id)] : tdJourneys()).forEach(j => j.steps.forEach((s, i) => H(`${j.icon} ${esc(T2(j.en, j.hi))} · ${i + 1}/${j.steps.length}`, `<p><b>${esc(T2(s[0], s[1]))}</b></p>${tdLines(5)}`)));
  }
  if (kind === 'filled' ) {
    const n = +id || 7, ds = days(n), m = tdG('mood', {}), g = tdG('grat', {}), h = tdHabitList(), s = tdG('sleep', {}), l = tdG('lesson', {}), t = tdG('tasks', {}), st = tdStats(n);
    H(T2(`My last ${n} days`, `मेरे पिछले ${n} दिन`), `<dl class="tddl">${tdStatText(st, !tdLang()).map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}</dl>`);
    const md = ds.filter(d => m[d]); if (md.length) H('🌤️ ' + T2('Mood', 'मूड'), `<table class="ptbl">${md.map(d => `<tr><td>${d}</td><td>${TD_MOOD[m[d].v][2]} ${esc(T2(TD_MOOD[m[d].v][0], TD_MOOD[m[d].v][1]))}</td><td>${esc((m[d].f || []).map(f => { const x = TD_FEEL.find(y => y[0] === f); return x ? T2(x[0], x[1]) : f; }).join(', '))}</td><td>${esc(m[d].note || '')}</td></tr>`).join('')}</table>`);
    const gd = ds.filter(d => g[d] && g[d].some(Boolean)); if (gd.length) H('🙏 ' + T2('Gratitude diary', 'शुक्रिया डायरी'), gd.map(d => `<p><b>${d}</b>: ${g[d].filter(Boolean).map(esc).join(' · ')}</p>`).join(''));
    H('✅ ' + T2('Habits', 'आदतें'), `<table class="ptbl pgrid"><tr><th></th>${ds.map(d => `<th>${d.slice(8)}</th>`).join('')}</tr>${h.list.map(x => `<tr><td>${esc(tdLang() ? x.hi || x.en : x.en)}</td>${ds.map(d => `<td>${(h.done[d] || []).includes(x.id) ? '✓' : ''}</td>`).join('')}</tr>`).join('')}</table>`);
    const ld = ds.filter(d => l[d]); if (ld.length) H('💡 ' + T2('Life lessons and my thoughts', 'जीवन सीख और मेरे विचार'), ld.map(d => `<p><b>${d}</b>${l[d].note ? ': ' + esc(l[d].note) : ' ✓'}</p>`).join(''));
    const td = ds.filter(d => t[d] && t[d].some(x => x.t)); if (td.length) H('📚 ' + T2('Tasks', 'काम'), td.map(d => `<p><b>${d}</b>: ${t[d].filter(x => x.t).map(x => (x.done ? '✓ ' : '☐ ') + esc(x.t)).join(' · ')}</p>`).join(''));
    const sd = ds.filter(d => s[d] && (s[d].bed || s[d].screen != null)); if (sd.length) H('🌙 ' + T2('Sleep and screen', 'नींद और स्क्रीन'), `<table class="ptbl"><tr><th>${T2('Day', 'दिन')}</th><th>${T2('Slept', 'सोए')}</th><th>${T2('Woke', 'उठे')}</th><th>${T2('Screen h', 'स्क्रीन')}</th></tr>${sd.map(d => `<tr><td>${d}</td><td>${esc(s[d].bed || '')}</td><td>${esc(s[d].wake || '')}</td><td>${s[d].screen != null ? esc(s[d].screen) : ''}</td></tr>`).join('')}</table>`);
    const W = tdG('worry', []).filter(w => w.step && ds.includes(w.date)); if (W.length) H('📦 ' + T2('My small plans', 'मेरी छोटी योजनाएँ'), W.map(w => `<p>${w.done ? '✓' : '☐'} ${esc(w.step)}${w.when ? ' · ' + esc(w.when) : ''}</p>`).join(''));
    const D = tdDiary().filter(e => ds.includes(e.date)); D.forEach(e => H('📔 ' + esc(e.date + ' · ' + e.title), e.a.map(x => `<p><b>${esc(x.q)}</b><br>${esc(x.text)}${x.deep ? `<br><i>${esc(x.dq || '')}</i><br>${esc(x.deep)}` : ''}</p>`).join('')));
  }
  if (kind === 'entry') { const e = tdDiary().find(x => x.id === id); if (e) e.a.forEach((x, i) => H(`📔 ${esc(e.title)} · ${esc(e.date)} · ${i + 1}/${e.a.length}`, `<p><b>${esc(x.q)}</b></p><p>${esc(x.text)}</p>${x.deep ? `<p><i>${esc(x.dq || '')}</i></p><p>${esc(x.deep)}</p>` : ''}`)); }
  if (kind === 'insights') { const r = tdAnalyse(tdDiary(), tdExtraTexts()); B.push(`<section class="card pblock"><h3>${T2('What my diary reveals', 'मेरी डायरी क्या बताती है')}</h3><div class="tdinsgrid">${tdFoundHtml(r, true)}</div><p class="small">${T2('Patterns from my own words, not a test result or diagnosis.', 'मेरे अपने शब्दों के पैटर्न, कोई टेस्ट रिज़ल्ट या जाँच नहीं।')}</p></section>`); }
  if (kind.startsWith('time-')) return tpPdfBlocks(kind);
  return B;
}
const TD_PDF_NAMES = {'blank-daily': ['Daily page', 'रोज़ का पन्ना'], 'blank-habits': ['Monthly habit tracker', 'मासिक आदत ट्रैकर'], 'blank-week': ['Weekly sleep, mood and gratitude log', 'साप्ताहिक लॉग'], 'blank-study': ['Weekly study planner', 'साप्ताहिक पढ़ाई योजना'],
  'blank-parent': ['Conversation starters', 'बातचीत के सवाल'], 'blank-teacher': ['Class sheet', 'क्लास शीट'], 'blank-diary': ['Guided diary (all journeys)', 'गाइडेड डायरी (सभी यात्राएँ)'], 'blank-journey': ['Guided diary journey', 'डायरी यात्रा'],
  filled: ['My Today pages', 'मेरे "आज" के पन्ने'], entry: ['My diary entry', 'मेरी डायरी एंट्री'], insights: ['What my diary reveals', 'मेरी डायरी क्या बताती है'], 'time-blank': ['Weekly timetable (blank)', 'साप्ताहिक टाइमटेबल (खाली)'], 'time-filled': ['My weekly timetable', 'मेरा साप्ताहिक टाइमटेबल']};
async function tdPdf(kind, id, btn) {
  const blocks = tdPdfBlocks(kind, id); if (!blocks.length) return;
  const title = T2(...TD_PDF_NAMES[kind]) + (kind === 'blank-journey' ? ': ' + T2(tdJ(id).en, tdJ(id).hi) : kind === 'filled' ? ' (' + (id || 7) + T2(' days)', ' दिन)') : '');
  const old = btn ? btn.textContent : ''; if (btn) { btn.disabled = true; btn.textContent = T2('Preparing PDF…', 'PDF बन रही है…'); }
  const W = 794, H = 1123, M = 40, CW = W - 2 * M, TOP = 50, BOT = 50; let wrap;
  try {
    await loadLib('html2canvas', 'https:' + '//cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js');
    await loadLib('jspdf', 'https:' + '//cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js');
    wrap = document.createElement('div'); wrap.className = 'pdfwrap tdpdf';
    wrap.innerHTML = `<section class="card pblock phead"><p class="pbrand">Brain &amp; Mind Academy</p><h2>${esc(title)}</h2><p class="small">${kind.startsWith('blank') ? T2('Print and fill in by hand.', 'प्रिंट करें और हाथ से भरें।') : T2('Private: from my own entries on', 'निजी: मेरी अपनी एंट्री से,') + ' ' + new Date().toLocaleDateString(tdLang() ? 'hi-IN' : 'en-IN', {day: 'numeric', month: 'long', year: 'numeric'})}</p></section>` + blocks.join('');
    document.body.append(wrap);
    const pdf = new window.jspdf.jsPDF({unit: 'px', format: [W, H], hotfixes: ['px_scaling'], compress: true});
    const frame = pg => { pdf.setFontSize(9); pdf.setTextColor(100, 116, 139); pdf.text('Brain & Mind Academy  |  Today', M, 30); pdf.text('Page ' + pg, W - M, H - 22, {align: 'right'}); pdf.text('Tele-MANAS 14416  |  WhatsApp +91 98387 93949', M, H - 22); };
    let y = TOP, pg = 1; frame(1);
    for (const b of [...wrap.children]) {
      const cv = await html2canvas(b, {scale: 2, backgroundColor: '#ffffff', useCORS: true, logging: false, windowWidth: 900});
      const full = cv.height / cv.width * CW, maxH = H - TOP - BOT, h = Math.min(full, maxH), w = full > maxH ? CW * maxH / full : CW;
      if (y + h > H - BOT) { pdf.addPage([W, H]); pg++; frame(pg); y = TOP; }
      pdf.addImage(cv.toDataURL('image/jpeg', 0.9), 'JPEG', M, y, w, h, undefined, 'FAST');
      y += h + 12; cv.width = cv.height = 0; await new Promise(r => setTimeout(r, 0));
    }
    const url = URL.createObjectURL(pdf.output('blob')), a = document.createElement('a');
    a.href = url; a.download = ('BMA Today - ' + TD_PDF_NAMES[kind][0] + (kind === 'blank-journey' ? ' - ' + tdJ(id).en : '') + ' - ' + tdKey() + '.pdf').replace(/[^\w .&()-]+/g, '');
    document.body.append(a); a.click(); setTimeout(() => { URL.revokeObjectURL(url); a.remove(); }, 2000);
    if (btn) btn.textContent = T2('PDF downloaded ✓', 'PDF डाउनलोड हो गई ✓');
  } catch (e) { if (btn) btn.textContent = T2('Could not make the PDF. Check your internet and try again.', 'PDF नहीं बन पाई। इंटरनेट देखकर फिर कोशिश करें।'); }
  finally { if (wrap) wrap.remove(); if (btn) setTimeout(() => { if (btn.isConnected) { btn.disabled = false; btn.textContent = old; } }, 3000); }
}
function tdPdfCard() {
  const who = tdWho(), b = (k, l, id = '') => `<button class="btn ghost sm" type="button" data-pdf="${k}" data-id="${id}">${l}</button>`;
  return `<section class="card tdpdfs" id="td-pdfs"><h3>📄 ${T2('Download as PDF', 'PDF डाउनलोड करें')}</h3>
    <p class="small"><b>${T2('Blank sheets to print', 'प्रिंट करने के लिए खाली शीट')}</b></p><p class="tdbtns">${b('blank-daily', T2('Daily page', 'रोज़ का पन्ना'))}${b('blank-habits', T2('Monthly habit tracker', 'मासिक आदत ट्रैकर'))}${b('blank-week', T2('Weekly log', 'साप्ताहिक लॉग'))}${b('blank-study', T2('Study planner', 'पढ़ाई योजना'))}${b('blank-diary', T2('Guided diary', 'गाइडेड डायरी'))}${b('time-blank', T2('Weekly timetable', 'साप्ताहिक टाइमटेबल'))}${who !== 'student' ? b('blank-parent', T2('Conversation starters', 'बातचीत के सवाल')) : ''}${who === 'teacher' ? b('blank-teacher', T2('Class sheet', 'क्लास शीट')) : ''}</p>
    <p class="small"><b>${T2('My filled pages', 'मेरे भरे हुए पन्ने')}</b></p><p class="tdbtns">${b('filled', T2('Last 7 days', 'पिछले 7 दिन'), 7)}${b('filled', T2('Last 30 days', 'पिछले 30 दिन'), 30)}${b('insights', T2('What my diary reveals', 'मेरी डायरी क्या बताती है'))}${tpPlan() ? b('time-filled', T2('My timetable', 'मेरा टाइमटेबल')) : ''}</p>
    <p class="small">${T2('Filled pages include your private entries. Keep the file somewhere safe.', 'भरे हुए पन्नों में आपकी निजी एंट्री होती हैं। फ़ाइल सुरक्षित जगह रखें।')}</p></section>`;
}
// one listener for every PDF button and journey button, on any Today screen
document.addEventListener('click', e => {
  const p = e.target.closest('[data-pdf]'); if (p && document.querySelector('main.today')) { e.preventDefault(); tdPdf(p.dataset.pdf, p.dataset.id, p); return; }
  const j = e.target.closest('[data-journey]'); if (j && document.querySelector('main.today')) { tdJourney(j.dataset.journey, 0); scrollTo(0, 0); return; }
  const b = e.target.closest('[data-td]'); if (!b || !document.querySelector('main.today')) return;
  if (b.dataset.td === 'insights') { tdInsights(); scrollTo(0, 0); }
  if (b.dataset.td === 'freesave') {
    const t = document.getElementById('tdfree').value.trim(); if (!t) return tdFlash('tdfreeok', T2('Write something first.', 'पहले कुछ लिखें।'));
    const Q = tdPick(TD_DEEPQ, 5), D = tdDiary(); D.push({id: 'e' + Date.now().toString(36), date: tdKey(), j: 'free', title: T2('Free writing', 'खुला लेखन'), a: [{q: T2(Q[0], Q[1]), tag: '', text: t}]}); tdS('diary', D.slice(-500));
    document.getElementById('tdfree').value = ''; if (!tdRisk(t)) tdFlash('tdfreeok', '✓ ' + T2('Saved to your diary', 'डायरी में सेव हो गया'));
  }
});

// ---- Time planner (inside Today): routine setup, auto study timetable, today's blocks, time audit, priority sorter, suggestions. ----
const TP_DAYS = [['Mon', 'सोम'], ['Tue', 'मंगल'], ['Wed', 'बुध'], ['Thu', 'गुरु'], ['Fri', 'शुक्र'], ['Sat', 'शनि'], ['Sun', 'रवि']];
const tpMin = s => { const [h, m] = String(s || '0:0').split(':').map(Number); return (h || 0) * 60 + (m || 0); };
const tpFmt = n => { n = ((n % 1440) + 1440) % 1440; const h = Math.floor(n / 60), m = n % 60; return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`; };
const tpDow = (d = new Date()) => (d.getDay() + 6) % 7; // 0 = Monday
const TP_DEF = {wake: '06:00', sleep: '22:30', schoolDays: [0, 1, 2, 3, 4, 5], schoolStart: '07:30', schoolEnd: '13:30', travel: 30, coaching: [], focus: 'evening', weekday: 3, weekend: 5, freeDay: 6, play: 45};
const tp = () => Object.assign({}, TP_DEF, tdG('tp', {}));
const TP_COL = {study: '#2E7D7A', revise: '#1d4ed8', school: '#94a3b8', coaching: '#a78bfa', play: '#3aa76d', meal: '#f5a524', rest: '#d9822b', review: '#0b1f3a', travel: '#cbd5e1'};
const TP_TIPS = [
  ['Do the hardest subject first, when your mind is fresh.', 'सबसे कठिन विषय पहले पढ़ें, जब दिमाग ताज़ा हो।'],
  ['Keep your phone in another room while you study. Out of sight, out of mind.', 'पढ़ते समय फ़ोन दूसरे कमरे में रखें। नज़र से दूर, मन से दूर।'],
  ['If a task takes less than 2 minutes, do it now.', 'अगर कोई काम 2 मिनट से कम का है, तो अभी कर लें।'],
  ['Plan tomorrow tonight: write your top three tasks before bed.', 'कल की योजना आज रात बनाएँ: सोने से पहले तीन ज़रूरी काम लिखें।'],
  ['Study in 50-minute blocks with a 10-minute break. Stand up and drink water in the break.', '50 मिनट पढ़ें, 10 मिनट का ब्रेक लें। ब्रेक में खड़े हों और पानी पिएँ।'],
  ['Revise within 24 hours of learning something new; you will remember much more.', 'नया सीखने के 24 घंटे के अंदर दोहराएँ; बहुत ज़्यादा याद रहेगा।'],
  ['Mix subjects across the week rather than one subject all day.', 'पूरे दिन एक विषय की जगह हफ़्ते भर विषयों को मिलाकर पढ़ें।'],
  ['Practise old question papers under exam timing in the last month.', 'आख़िरी महीने में पुराने प्रश्नपत्र परीक्षा के समय में हल करें।'],
  ['Keep one evening a week free. Rest is part of the plan.', 'हफ़्ते में एक शाम खाली रखें। आराम भी योजना का हिस्सा है।'],
  ['Do a 20-minute weekly review every Sunday: what worked, what to change.', 'हर रविवार 20 मिनट की समीक्षा करें: क्या काम आया, क्या बदलें।'],
  ['Say no to things that do not fit your goals this week, kindly.', 'जो चीज़ें इस हफ़्ते के लक्ष्यों में फिट न हों, उन्हें प्यार से ना कहें।'],
  ['Batch small tasks (messages, bag packing, notes) into one 15-minute slot.', 'छोटे काम (मैसेज, बैग पैक करना, नोट्स) एक 15 मिनट में एक साथ करें।']
];
// ---------- build the week ----------
function tpBusy(c, d) {
  const B = [], wake = tpMin(c.wake), sleep = tpMin(c.sleep);
  const add = (s, e, type, label) => { if (e > s) B.push({s, e, type, label}); };
  add(wake, wake + 30, 'meal', '@wake');
  if (c.schoolDays.includes(d)) { const s = tpMin(c.schoolStart), e = tpMin(c.schoolEnd); add(s - c.travel, s, 'travel', '@travel'); add(s, e, 'school', '@school'); add(e, e + c.travel, 'travel', '@travel'); add(e + c.travel, e + c.travel + 45, 'meal', '@lunch'); }
  else add(13 * 60 + 30, 14 * 60 + 15, 'meal', '@lunch');
  (c.coaching || []).forEach(k => { if ((k.days || []).includes(d)) add(tpMin(k.start), tpMin(k.end), 'coaching', k.label || '@coaching'); });
  add(20 * 60 + 15, 20 * 60 + 45, 'meal', '@dinner');
  add(sleep - 30, sleep, 'rest', '@wind');
  return B.sort((a, b) => a.s - b.s);
}
function tpFree(c, d, busy) {
  const out = []; let t = tpMin(c.wake) + 30; const end = tpMin(c.sleep) - 30;
  busy.forEach(b => { if (b.s > t) out.push([t, Math.min(b.s, end)]); t = Math.max(t, b.e); }); if (end > t) out.push([t, end]);
  return out.filter(([s, e]) => e - s >= 25);
}
function tpWeights(subs) {
  const now = new Date(tdKey() + 'T00:00');
  return subs.map(s => { let w = +s.diff || 2; if (s.exam) { const days = (new Date(s.exam + 'T00:00') - now) / 864e5; if (days >= 0 && days < 30) w *= 2; else if (days >= 0 && days < 60) w *= 1.5; } return {name: s.name, w, left: 0}; });
}
function tpBuild() {
  const c = tp(), subs = (tdG('tpsubs', []) || []).filter(s => s.name);
  const W = tpWeights(subs.length ? subs : [{name: '@study', diff: 2}]); let issues = [];
  const days = TP_DAYS.map((_, d) => {
    const busy = tpBusy(c, d), free = tpFree(c, d, busy), blocks = busy.map(b => ({...b}));
    const light = d === c.freeDay, target = Math.round((c.schoolDays.includes(d) ? c.weekday : c.weekend) * (light ? 0.5 : 1) * 60);
    // play/exercise first: the first free slot after 16:00, or the last free slot
    let slots = free.map(x => x.slice());
    const pi = slots.findIndex(([s, e]) => s >= 16 * 60 && e - s >= c.play) >= 0 ? slots.findIndex(([s, e]) => s >= 16 * 60 && e - s >= c.play) : slots.findIndex(([s, e]) => e - s >= c.play);
    if (pi >= 0) { const [s] = slots[pi]; blocks.push({s, e: s + c.play, type: 'play', label: '@play'}); slots[pi][0] = s + c.play + 5; }
    if (d === 6) { const ri = slots.findIndex(([s, e]) => e - s >= 25); if (ri >= 0) { const [s] = slots[ri]; blocks.push({s, e: s + 20, type: 'review', label: '@review'}); slots[ri][0] = s + 25; } }
    if (c.focus === 'evening') slots.reverse();
    let got = 0, first = true;
    for (const sl of slots) {
      let [s, e] = sl;
      if (c.focus === 'evening') { while (e - s >= 30 && got < target) { const len = Math.min(50, e - s, target - got); if (len < 25) break; const st = e - len; blocks.push({s: st, e, type: 'study', label: tpPick(W, first)}); first = false; got += len; e = st - 10; } }
      else { while (e - s >= 30 && got < target) { const len = Math.min(50, e - s, target - got); if (len < 25) break; blocks.push({s, e: s + len, type: 'study', label: tpPick(W, first)}); first = false; got += len; s += len + 10; } }
      if (got >= target) break;
    }
    if (got < target - 20) issues.push([d, Math.round((target - got) / 6) / 10]);
    blocks.sort((a, b) => a.s - b.s);
    // the last study block of the day revises what was learned in school
    const lastStudy = [...blocks].reverse().find(b => b.type === 'study'); if (lastStudy && c.schoolDays.includes(d)) { lastStudy.type = 'revise'; lastStudy.label = '@revise'; }
    return {d, blocks: blocks.map((b, i) => ({...b, id: d + '-' + i + '-' + b.s})), study: got};
  });
  const plan = {made: tdKey(), days, issues};
  tdS('tpplan', plan); return plan;
}
function tpPick(W, first) {
  if (!W.length) return '@study';
  W.forEach(x => { x.left += x.w; });
  const pool = first ? [...W].sort((a, b) => b.w - a.w).slice(0, Math.max(1, Math.ceil(W.length / 2))) : W;
  const best = pool.reduce((a, b) => (b.left > a.left ? b : a)); best.left -= W.reduce((t, x) => t + x.w, 0); return best.name;
}
const tpPlan = () => tdG('tpplan', null);
const TP_LAB = {wake: ['Wake up, breakfast', 'उठना, नाश्ता'], travel: ['Travel', 'आना-जाना'], school: ['School / college', 'स्कूल / कॉलेज'], lunch: ['Lunch and rest', 'खाना और आराम'], dinner: ['Dinner with family', 'परिवार के साथ खाना'],
  wind: ['Wind down: no screens', 'सोने की तैयारी: स्क्रीन नहीं'], play: ['Play / exercise / outdoors', 'खेल / व्यायाम / बाहर'], review: ['Weekly review and plan next week', 'हफ़्ते की समीक्षा और अगले हफ़्ते की योजना'], revise: ['Revise today’s lessons', 'आज के पाठ दोहराएँ'], coaching: ['Coaching', 'कोचिंग'], study: ['Study', 'पढ़ाई']};
const tpLab = b => { const l = String(b.label || ''); return l[0] === '@' && TP_LAB[l.slice(1)] ? T2(...TP_LAB[l.slice(1)]) : l; };
// ---------- suggestions ----------
function tpSuggest() {
  const c = tp(), plan = tpPlan(), a = tdG('tpaudit', null), subs = tdG('tpsubs', []), out = [], young = tdWho() === 'student';
  const sleepH = ((tpMin(c.wake) - tpMin(c.sleep) + 1440) % 1440) / 60;
  if (sleepH < (young ? 8 : 7)) out.push(T2(`You plan about ${sleepH} hours of sleep. Aim for ${young ? 8 : 7}+: try sleeping 30 minutes earlier.`, `आप लगभग ${sleepH} घंटे सोने की योजना बना रहे हैं। ${young ? 8 : 7}+ घंटे का लक्ष्य रखें: 30 मिनट पहले सोने की कोशिश करें।`));
  if (plan && plan.issues.length) plan.issues.forEach(([d, h]) => out.push(T2(`${TP_DAYS[d][0]} is very full: about ${h} study hours did not fit. Lower the target for that day or move coaching if you can.`, `${TP_DAYS[d][1]} बहुत भरा है: लगभग ${h} घंटे की पढ़ाई फिट नहीं हुई। उस दिन का लक्ष्य कम करें या हो सके तो कोचिंग खिसकाएँ।`)));
  if (c.weekday > 5 && young) out.push(T2('More than 5 hours of self-study on school days is hard to keep up. Quality beats quantity: 3–4 focused hours is a strong plan.', 'स्कूल वाले दिनों में 5 घंटे से ज़्यादा खुद की पढ़ाई बनाए रखना मुश्किल है। गुणवत्ता मात्रा से बेहतर है: 3–4 घंटे ध्यान से पढ़ना अच्छी योजना है।'));
  subs.filter(s => s.exam).forEach(s => { const days = Math.ceil((new Date(s.exam + 'T00:00') - new Date(tdKey() + 'T00:00')) / 864e5); if (days >= 0 && days <= 30) out.push(T2(`${s.name} exam in ${days} days: switch to revision and timed practice papers; it now gets extra time in your plan.`, `${s.name} की परीक्षा ${days} दिन में: अब दोहराई और समय पर प्रश्नपत्र हल करें; योजना में इसे ज़्यादा समय मिला है।`)); });
  if (a) {
    if ((a.phone || 0) >= 3) out.push(T2(`About ${a.phone} hours a day go to phone or screens (not study). Cutting just one hour gives you 7 extra hours a week.`, `रोज़ लगभग ${a.phone} घंटे फ़ोन या स्क्रीन पर जाते हैं (पढ़ाई छोड़कर)। सिर्फ़ एक घंटा कम करने से हफ़्ते में 7 घंटे बचते हैं।`));
    if ((a.play || 0) < 0.5) out.push(T2('Almost no time for play or exercise. Even 30 minutes a day improves focus and mood.', 'खेल या व्यायाम के लिए लगभग समय नहीं। रोज़ सिर्फ़ 30 मिनट भी ध्यान और मूड सुधारते हैं।'));
    if ((a.family || 0) < 0.5) out.push(T2('Little time with family. One phone-free meal together a day helps everyone.', 'परिवार के साथ कम समय। रोज़ एक बिना फ़ोन का खाना साथ में सबकी मदद करता है।'));
    if ((a.travel || 0) >= 2) out.push(T2('Long travel time: use it for listening revision, flashcards or rest instead of scrolling.', 'आने-जाने में ज़्यादा समय: स्क्रॉल करने की जगह सुनकर दोहराई, फ़्लैशकार्ड या आराम करें।'));
  }
  const M = tdG('tpmatrix', []).filter(x => !x.done);
  if (M.filter(x => x.u && x.i).length >= 4) out.push(T2('Many tasks are both urgent and important. Plan them earlier next time so fewer become emergencies.', 'कई काम ज़रूरी और जल्दी दोनों हैं। अगली बार पहले से योजना बनाएँ ताकि कम काम आपात बनें।'));
  out.push(T2(...tdPick(TP_TIPS, 2)));
  return out;
}
// ---------- Today card ----------
function tdTimeCard() {
  const plan = tpPlan(), d = tpDow(), done = tdG('tpdone', {})[tdKey()] || [];
  const today = plan ? plan.days[d].blocks.filter(b => ['study', 'revise', 'play', 'review'].includes(b.type)) : [];
  return tdCard('time', '⏰', T2('Time planner', 'समय योजना'), plan ? `<p class="small">${T2('Today’s plan', 'आज की योजना')} (${T2(...TP_DAYS[d])})</p>
    <ul class="tpday">${today.map(b => `<li style="--c:${TP_COL[b.type]}"><label><input type="checkbox" data-tpdone="${b.id}" ${done.includes(b.id) ? 'checked' : ''}> <b>${tpFmt(b.s)}–${tpFmt(b.e)}</b> ${esc(tpLab(b))}</label></li>`).join('') || `<li>${T2('A free day. Enjoy it!', 'आज खाली दिन है। आनंद लें!')}</li>`}</ul>
    <p class="small">${today.length ? `${done.filter(id => today.some(b => b.id === id)).length}/${today.length} ${T2('done', 'पूरे')}` : ''}</p>
    <p><button class="btn ghost" type="button" data-tp="open">${T2('Open my week planner', 'मेरी साप्ताहिक योजना खोलें')}</button></p>`
    : `<p>${T2('Tell us your routine and subjects, and we will build a balanced weekly study timetable with breaks, play and sleep built in.', 'अपनी दिनचर्या और विषय बताएँ, और हम ब्रेक, खेल और नींद के साथ एक संतुलित साप्ताहिक पढ़ाई का टाइमटेबल बनाएँगे।')}</p>
    <p><button class="btn" type="button" data-tp="open">${T2('Plan my week', 'मेरा हफ़्ता प्लान करें')}</button></p>`);
}
// ---------- planner screen ----------
function tpPage(tab = 'plan') {
  const tabs = [['plan', T2('My week', 'मेरा हफ़्ता')], ['setup', T2('My routine', 'मेरी दिनचर्या')], ['audit', T2('Where does my time go?', 'मेरा समय कहाँ जाता है?')], ['matrix', T2('What to do first', 'पहले क्या करें')], ['tips', T2('Suggestions', 'सुझाव')]];
  const root = tdShell(`<h1>⏰ ${T2('Time planner', 'समय योजना')}</h1><nav class="admtabs tptabs">${tabs.map(([k, l]) => `<button type="button" class="admtab${k === tab ? ' on' : ''}" data-tptab="${k}" aria-pressed="${k === tab}">${l}</button>`).join('')}</nav><div id="tppane"></div>`);
  ({plan: tpPlanView, setup: tpSetupView, audit: tpAuditView, matrix: tpMatrixView, tips: tpTipsView})[tab](document.getElementById('tppane'));
  root.addEventListener('click', e => { const b = e.target.closest('[data-tptab]'); if (b) tpPage(b.dataset.tptab); });
}
function tpPlanView(P) {
  let plan = tpPlan(); if (!plan) return tpSetupView(P, true);
  const sel = tpPlanView.day != null ? tpPlanView.day : tpDow(), day = plan.days[sel], done = tdG('tpdone', {});
  const tot = plan.days.reduce((t, x) => t + x.study, 0);
  P.innerHTML = `<p class="small">${T2('Study planned this week', 'इस हफ़्ते की पढ़ाई')}: <b>${Math.round(tot / 6) / 10} ${T2('hours', 'घंटे')}</b> · ${T2('made on', 'बनाई गई')} ${esc(plan.made)}</p>
    <div class="seg tpdays" role="group">${TP_DAYS.map((x, i) => `<button type="button" data-tpday="${i}" aria-pressed="${i === sel}">${T2(...x)}</button>`).join('')}</div>
    <ul class="tplist">${day.blocks.map(b => `<li style="--c:${TP_COL[b.type]}" class="tp-${b.type}"><b>${tpFmt(b.s)}–${tpFmt(b.e)}</b> <span>${esc(tpLab(b))}</span></li>`).join('')}</ul>
    <div class="tplegend">${[['study', T2('Study', 'पढ़ाई')], ['revise', T2('Revise', 'दोहराई')], ['play', T2('Play', 'खेल')], ['school', T2('School', 'स्कूल')], ['coaching', T2('Coaching', 'कोचिंग')], ['rest', T2('Rest', 'आराम')]].map(([k, l]) => `<span><i style="background:${TP_COL[k]}"></i>${l}</span>`).join('')}</div>
    <p class="tdbtns"><button class="btn" type="button" data-tp="rebuild">${T2('Make a new plan', 'नई योजना बनाएँ')}</button> <button class="btn ghost" type="button" data-pdf="time-filled">${T2('Download my timetable (PDF)', 'मेरा टाइमटेबल डाउनलोड करें (PDF)')}</button> <button class="btn ghost" type="button" data-pdf="time-blank">${T2('Blank timetable (PDF)', 'खाली टाइमटेबल (PDF)')}</button></p>
    <div class="tdins"><h3>${T2('Suggestions for you', 'आपके लिए सुझाव')}</h3><ul>${tpSuggest().slice(0, 4).map(s => `<li>${esc(s)}</li>`).join('')}</ul></div>`;
  P.onclick = e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.tpday) { tpPlanView.day = +b.dataset.tpday; tpPlanView(P); } if (b.dataset.tp === 'rebuild') { tpBuild(); tpPlanView(P); } };
}
function tpSetupView(P, first) {
  const c = tp(), subs = tdG('tpsubs', []), chk = (arr, i) => arr.includes(i) ? 'checked' : '';
  const sub = (s = {}, i) => `<div class="tdadd tpsub"><input class="tdin" name="sn" maxlength="30" placeholder="${T2('Subject', 'विषय')} ${i + 1}" value="${esc(s.name || '')}"><label class="small">${T2('How hard for you?', 'आपके लिए कितना कठिन?')} <select name="sd">${[[1, T2('Easy', 'आसान')], [2, T2('Medium', 'मध्यम')], [3, T2('Hard', 'कठिन')]].map(([v, l]) => `<option value="${v}" ${(+s.diff || 2) === v ? 'selected' : ''}>${l}</option>`).join('')}</select></label><label class="small">${T2('Exam date (optional)', 'परीक्षा की तारीख (वैकल्पिक)')} <input type="date" name="se" value="${esc(s.exam || '')}"></label></div>`;
  P.innerHTML = `${first ? `<p class="lead">${T2('Answer a few questions about your routine. We will build a balanced timetable you can change any time.', 'अपनी दिनचर्या के बारे में कुछ सवालों के जवाब दें। हम एक संतुलित टाइमटेबल बनाएँगे जिसे आप कभी भी बदल सकते हैं।')}</p>` : ''}
    <form id="tpform" class="tpform">
      <fieldset><legend>${T2('Sleep', 'नींद')}</legend><div class="tdadd"><label class="small">${T2('I wake up at', 'मैं उठता/उठती हूँ')} <input type="time" name="wake" value="${c.wake}"></label><label class="small">${T2('I sleep at', 'मैं सोता/सोती हूँ')} <input type="time" name="sleep" value="${c.sleep}"></label></div></fieldset>
      <fieldset><legend>${T2('School or college', 'स्कूल या कॉलेज')}</legend><p class="tpdaychk">${TP_DAYS.map((x, i) => `<label><input type="checkbox" name="sday" value="${i}" ${chk(c.schoolDays, i)}> ${T2(...x)}</label>`).join('')}</p>
        <div class="tdadd"><label class="small">${T2('Starts', 'शुरू')} <input type="time" name="ss" value="${c.schoolStart}"></label><label class="small">${T2('Ends', 'खत्म')} <input type="time" name="se2" value="${c.schoolEnd}"></label><label class="small">${T2('Travel each way (minutes)', 'एक तरफ़ का आना-जाना (मिनट)')} <input type="number" name="tr" min="0" max="120" value="${c.travel}"></label></div></fieldset>
      <fieldset><legend>${T2('Coaching or tuition (optional)', 'कोचिंग या ट्यूशन (वैकल्पिक)')}</legend>${[0, 1].map(k => { const x = (c.coaching || [])[k] || {}; return `<div class="tdadd"><input class="tdin" name="cl${k}" maxlength="30" placeholder="${T2('Name, e.g. Maths tuition', 'नाम, जैसे गणित ट्यूशन')}" value="${esc(x.label || '')}"><input type="time" name="cs${k}" value="${esc(x.start || '')}" aria-label="${T2('Starts', 'शुरू')}"><input type="time" name="ce${k}" value="${esc(x.end || '')}" aria-label="${T2('Ends', 'खत्म')}"></div><p class="tpdaychk">${TP_DAYS.map((y, i) => `<label><input type="checkbox" name="cd${k}" value="${i}" ${chk(x.days || [], i)}> ${T2(...y)}</label>`).join('')}</p>`; }).join('')}</fieldset>
      <fieldset><legend>${T2('Study goals', 'पढ़ाई के लक्ष्य')}</legend><div class="tdadd"><label class="small">${T2('Self-study hours on school days', 'स्कूल वाले दिनों में खुद पढ़ने के घंटे')} <input type="number" name="wd" min="0" max="10" step="0.5" value="${c.weekday}"></label><label class="small">${T2('On holidays / weekends', 'छुट्टी / वीकेंड पर')} <input type="number" name="we" min="0" max="12" step="0.5" value="${c.weekend}"></label></div>
        <div class="tdadd"><label class="small">${T2('I focus best in the', 'मेरा ध्यान सबसे अच्छा लगता है')} <select name="fo"><option value="morning" ${c.focus === 'morning' ? 'selected' : ''}>${T2('morning', 'सुबह')}</option><option value="evening" ${c.focus === 'evening' ? 'selected' : ''}>${T2('evening', 'शाम')}</option></select></label>
        <label class="small">${T2('Lighter day', 'हल्का दिन')} <select name="fd">${TP_DAYS.map((x, i) => `<option value="${i}" ${c.freeDay === i ? 'selected' : ''}>${T2(...x)}</option>`).join('')}</select></label><label class="small">${T2('Play / exercise (minutes a day)', 'खेल / व्यायाम (रोज़ मिनट)')} <input type="number" name="pl" min="15" max="120" step="15" value="${c.play}"></label></div></fieldset>
      <fieldset><legend>${T2('My subjects', 'मेरे विषय')}</legend>${Array.from({length: 7}, (_, i) => sub(subs[i], i)).join('')}</fieldset>
      <p><button class="btn" type="submit">${T2('Build my timetable', 'मेरा टाइमटेबल बनाएँ')}</button></p></form>`;
  P.querySelector('#tpform').onsubmit = e => {
    e.preventDefault(); const F = e.target, all = n => [...F.querySelectorAll(`[name="${n}"]:checked`)].map(x => +x.value);
    tdS('tp', {wake: F.wake.value || '06:00', sleep: F.sleep.value || '22:30', schoolDays: all('sday'), schoolStart: F.ss.value || '07:30', schoolEnd: F.se2.value || '13:30', travel: +F.tr.value || 0,
      coaching: [0, 1].map(k => ({label: F['cl' + k].value.trim(), start: F['cs' + k].value, end: F['ce' + k].value, days: all('cd' + k)})).filter(x => x.start && x.end && x.days.length),
      weekday: +F.wd.value || 0, weekend: +F.we.value || 0, focus: F.fo.value, freeDay: +F.fd.value, play: +F.pl.value || 45});
    const names = [...F.querySelectorAll('[name=sn]')], diffs = [...F.querySelectorAll('[name=sd]')], ex = [...F.querySelectorAll('[name=se]')];
    tdS('tpsubs', names.map((n, i) => ({name: n.value.trim(), diff: +diffs[i].value, exam: ex[i].value})).filter(x => x.name));
    tpBuild(); tpPlanView.day = tpDow(); tpPage('plan'); scrollTo(0, 0);
  };
}
const TP_AUD = [['sleep', 'Sleep', 'नींद', 8], ['school', 'School / college + travel', 'स्कूल / कॉलेज + आना-जाना', 7], ['study', 'Self-study and homework', 'खुद की पढ़ाई और होमवर्क', 2], ['coaching', 'Coaching / tuition', 'कोचिंग / ट्यूशन', 1], ['phone', 'Phone / screens (not study)', 'फ़ोन / स्क्रीन (पढ़ाई छोड़कर)', 3], ['play', 'Play / exercise', 'खेल / व्यायाम', 0.5], ['family', 'Family and meals', 'परिवार और खाना', 1.5], ['travel', 'Other travel', 'अन्य आना-जाना', 0.5], ['chores', 'Chores and getting ready', 'घर के काम और तैयार होना', 1]];
function tpAuditView(P) {
  const a = Object.assign(Object.fromEntries(TP_AUD.map(x => [x[0], x[3]])), tdG('tpaudit', {}));
  const draw = () => {
    const tot = TP_AUD.reduce((t, x) => t + (+a[x[0]] || 0), 0), left = Math.round((24 - tot) * 10) / 10;
    P.querySelector('#tpaudbar').innerHTML = TP_AUD.map(x => `<i title="${esc(T2(x[1], x[2]))}" style="flex:${+a[x[0]] || 0};background:${['#0b1f3a', '#94a3b8', '#2E7D7A', '#a78bfa', '#d9822b', '#3aa76d', '#f5a524', '#cbd5e1', '#64748b'][TP_AUD.indexOf(x)]}"></i>`).join('') + (left > 0 ? `<i style="flex:${left};background:#eef2f3"></i>` : '');
    P.querySelector('#tpaudtot').innerHTML = left >= 0 ? `${T2('Unplanned time left', 'बचा हुआ बिना योजना का समय')}: <b>${left} ${T2('hours', 'घंटे')}</b>` : `<span class="err">${T2('That adds up to more than 24 hours. Please check.', 'यह 24 घंटे से ज़्यादा है। कृपया जाँचें।')}</span>`;
  };
  P.innerHTML = `<p class="lead">${T2('Think about a normal school day. Roughly how many hours go to each?', 'एक आम स्कूल वाले दिन के बारे में सोचें। हर चीज़ में लगभग कितने घंटे जाते हैं?')}</p>
    <div class="tpaud">${TP_AUD.map(x => `<label><span>${esc(T2(x[1], x[2]))}</span><input type="range" min="0" max="${x[0] === 'sleep' || x[0] === 'school' ? 12 : 8}" step="0.5" data-aud="${x[0]}" value="${a[x[0]]}"><b id="tpv-${x[0]}">${a[x[0]]}</b></label>`).join('')}</div>
    <div class="tpaudbar" id="tpaudbar"></div><p id="tpaudtot"></p>
    <p><button class="btn" type="button" data-tpaud="save">${T2('Save and get suggestions', 'सेव करें और सुझाव पाएँ')}</button></p><div id="tpaudout"></div>`;
  P.oninput = e => { const r = e.target.closest('[data-aud]'); if (!r) return; a[r.dataset.aud] = +r.value; P.querySelector('#tpv-' + r.dataset.aud).textContent = r.value; draw(); };
  P.onclick = e => { if (!e.target.closest('[data-tpaud]')) return; tdS('tpaudit', a); P.querySelector('#tpaudout').innerHTML = `<div class="tdins"><h3>${T2('Suggestions for you', 'आपके लिए सुझाव')}</h3><ul>${tpSuggest().map(s => `<li>${esc(s)}</li>`).join('')}</ul></div>`; };
  draw();
}
function tpMatrixView(P) {
  const M = tdG('tpmatrix', []), q = (u, i) => M.filter(x => !x.done && !!x.u === u && !!x.i === i);
  const Q = [[true, true, T2('Do it now', 'अभी करें'), T2('Urgent and important', 'जल्दी और ज़रूरी'), 'q1'], [false, true, T2('Plan a time for it', 'इसका समय तय करें'), T2('Important, not urgent', 'ज़रूरी, पर जल्दी नहीं'), 'q2'], [true, false, T2('Ask for help or do it quickly', 'मदद लें या जल्दी निपटाएँ'), T2('Urgent, not important', 'जल्दी, पर ज़रूरी नहीं'), 'q3'], [false, false, T2('Drop it or do it later', 'छोड़ दें या बाद में'), T2('Neither', 'दोनों नहीं'), 'q4']];
  P.innerHTML = `<p class="lead">${T2('Too much to do? Sort your tasks to see what really comes first.', 'बहुत सारे काम? छाँटें और देखें कि सच में पहले क्या करना है।')}</p>
    <form id="tpmx" class="tdadd"><input class="tdin" name="t" maxlength="80" placeholder="${T2('A task, e.g. finish science project', 'एक काम, जैसे साइंस प्रोजेक्ट पूरा करना')}" required><label class="small"><input type="checkbox" name="u"> ${T2('Urgent (due soon)', 'जल्दी (जल्द देना है)')}</label><label class="small"><input type="checkbox" name="i"> ${T2('Important (matters for my goals)', 'ज़रूरी (मेरे लक्ष्यों के लिए अहम)')}</label><button class="btn" type="submit">${T2('Add', 'जोड़ें')}</button></form>
    <div class="tpmatrix">${Q.map(([u, i, h, s, cls]) => `<div class="tpq ${cls}"><h3>${h}</h3><p class="small">${s}</p><ul>${q(u, i).map(x => `<li><label><input type="checkbox" data-mxdone="${x.id}"> ${esc(x.t)}</label></li>`).join('') || '<li class="small">—</li>'}</ul></div>`).join('')}</div>
    <p class="small">${T2('Tick a task when it is done. Spend most of your time in "Plan a time for it": that is where good results come from.', 'काम पूरा होने पर टिक करें। ज़्यादा समय "इसका समय तय करें" में लगाएँ: अच्छे नतीजे वहीं से आते हैं।')}</p>`;
  P.querySelector('#tpmx').onsubmit = e => { e.preventDefault(); const F = e.target; M.push({id: 'm' + Date.now().toString(36), t: F.t.value.trim(), u: F.u.checked, i: F.i.checked, done: false}); tdS('tpmatrix', M.slice(-100)); tpMatrixView(P); };
  P.onchange = e => { const c = e.target.closest('[data-mxdone]'); if (!c) return; M.forEach(x => { if (x.id === c.dataset.mxdone) x.done = true; }); tdS('tpmatrix', M); tpMatrixView(P); };
}
function tpTipsView(P) {
  P.innerHTML = `<div class="tdins"><h3>${T2('Based on your plan', 'आपकी योजना के आधार पर')}</h3><ul>${tpSuggest().map(s => `<li>${esc(s)}</li>`).join('')}</ul></div>
    <div class="tdins"><h3>${T2('Time habits that work', 'समय की अच्छी आदतें')}</h3><ul>${TP_TIPS.map(t => `<li>${esc(T2(t[0], t[1]))}</li>`).join('')}</ul></div>
    <p><a class="btn ghost" href="${esc(waLink('Hello BMA, I would like help with my study timetable and time management (paid session).'))}" target="_blank" rel="noopener">${T2('Get a personal study plan from a BMA counsellor (paid)', 'BMA काउंसलर से निजी पढ़ाई योजना पाएँ (सशुल्क)')}</a></p>`;
}
// PDF blocks for the timetable
function tpPdfBlocks(kind) {
  const B = [], plan = tpPlan();
  if (kind === 'time-blank') {
    const rows = []; for (let h = 5; h <= 22; h++) rows.push(`<tr><td>${String(h).padStart(2, '0')}:00</td>${'<td></td>'.repeat(7)}</tr>`);
    B.push(`<section class="card pblock"><h3>⏰ ${T2('My weekly timetable', 'मेरा साप्ताहिक टाइमटेबल')} — ${T2('Week of', 'हफ़्ता')}: ________</h3><table class="ptbl ptime"><tr><th></th>${TP_DAYS.map(x => `<th>${T2(...x)}</th>`).join('')}</tr>${rows.join('')}</table></section>`);
    B.push(`<section class="card pblock"><h3>${T2('My subjects and goals', 'मेरे विषय और लक्ष्य')}</h3><table class="ptbl"><tr><th>${T2('Subject', 'विषय')}</th><th>${T2('Hours this week', 'इस हफ़्ते के घंटे')}</th><th>${T2('Exam date', 'परीक्षा की तारीख')}</th><th>${T2('Done', 'पूरा')}</th></tr>${'<tr><td style="height:26px"></td><td></td><td></td><td></td></tr>'.repeat(7)}</table></section>`);
  }
  if (kind === 'time-filled' && plan) {
    plan.days.forEach((d, i) => { if (i % 2 === 0) { const two = plan.days.slice(i, i + 2); B.push(`<section class="card pblock"><div class="p2col">${two.map(x => `<div><h3>${T2(...TP_DAYS[x.d])}</h3><table class="ptbl">${x.blocks.map(b => `<tr><td style="border-left:5px solid ${TP_COL[b.type]};white-space:nowrap">${tpFmt(b.s)}–${tpFmt(b.e)}</td><td>${esc(tpLab(b))}</td><td class="pbox">☐</td></tr>`).join('')}</table></div>`).join('')}</div></section>`); } });
    B.push(`<section class="card pblock"><h3>${T2('Suggestions for you', 'आपके लिए सुझाव')}</h3><ul>${tpSuggest().map(s => `<li>${esc(s)}</li>`).join('')}</ul></section>`);
  }
  return B;
}
document.addEventListener('click', e => {
  if (!document.querySelector('main.today')) return;
  const b = e.target.closest('[data-tp]'); if (b && b.dataset.tp === 'open') { tpPage(tpPlan() ? 'plan' : 'setup'); scrollTo(0, 0); }
});
document.addEventListener('change', e => {
  const c = e.target.closest('[data-tpdone]'); if (!c) return;
  const o = tdG('tpdone', {}), l = o[tdKey()] || []; o[tdKey()] = c.checked ? [...new Set(l.concat(c.dataset.tpdone))] : l.filter(x => x !== c.dataset.tpdone); tdS('tpdone', o);
  if (document.getElementById('td-time')) tdRedraw('time');
});

window.todayPage = todayPage;
})();
