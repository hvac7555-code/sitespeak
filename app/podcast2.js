/* ============================================================
   SiteSpeak Podcast — episodes 7 to 12.
   Same format as podcast.js: [speaker, English, Arabic]; quiz [question, options, correct index].
   Loaded after podcast.js, before app.js.
   ============================================================ */
(function () {
  const P = window.PODCAST; if (!P) return;
  const MORE = [
    {
      id: 'pc7', n: 7, level: 'B1', title: 'Writing Better Site Emails', ar: 'إزاي تكتب إيميلات موقع أحسن', guest: 'Nadia, Document Controller',
      lines: [
        ['H', 'Welcome to the SiteSpeak Podcast. Today we\'re talking about emails, and my guest is Nadia, a document controller. Hi, Nadia!', 'أهلاً بيكم في بودكاست SiteSpeak. النهارده بنتكلم عن الإيميلات، وضيفتي نادية، مسؤولة ضبط المستندات. أهلاً يا نادية!'],
        ['G', 'Hi, Sarah. I read hundreds of site emails every week, so I have a lot to say!', 'أهلاً يا سارة. أنا بقرا مئات الإيميلات من الموقع كل أسبوع، فعندي كلام كتير!'],
        ['H', 'What is the most common mistake you see?', 'إيه أكتر غلطة بتشوفيها؟'],
        ['G', 'A bad subject line. "Problem" or "Urgent" tells me nothing. Write the topic, the location and the reference number.', 'عنوان الإيميل. كلمة "مشكلة" أو "عاجل" مش بتقولي أي حاجة. اكتب الموضوع، والمكان، والرقم المرجعي.'],
        ['H', 'Can you give us a good example?', 'ممكن مثال كويس؟'],
        ['G', '"RFI-045: Duct clash with beam, Level 3 corridor." Now everyone knows what the email is about.', '"RFI-045: تعارض دكت مع كمرة، طرقة الدور التالت." كده الكل عارف الإيميل عن إيه.'],
        ['H', 'What about the body of the email?', 'وبالنسبة لنص الإيميل؟'],
        ['G', 'Put the main point in the first line. Then give the details in short points. Finish with a clear request and a date.', 'حط النقطة الأساسية في أول سطر. بعدين التفاصيل في نقط قصيرة. واقفل بطلب واضح وتاريخ.'],
        ['H', 'Many engineers write very long sentences. Is that a problem?', 'مهندسين كتير بيكتبوا جمل طويلة جداً. دي مشكلة؟'],
        ['G', 'Yes. One idea, one sentence. Short sentences are clearer and you make fewer mistakes.', 'أيوه. فكرة واحدة في جملة واحدة. الجمل القصيرة أوضح، وأخطاؤك بتقل.'],
        ['H', 'And how do you ask for something politely?', 'وإزاي تطلب حاجة بأدب؟'],
        ['G', 'Use "Could you please…" or "We would appreciate it if…". And always say "Thank you in advance".', 'استخدم "ممكن من فضلك…" أو "نكون ممتنين لو…". ودايماً قول "شكراً مقدماً".'],
        ['H', 'Last tip?', 'آخر نصيحة؟'],
        ['G', 'Read your email once before you send it. Check the attachments, the names and the dates. It takes thirty seconds.', 'اقرا الإيميل مرة قبل ما تبعته. راجع المرفقات والأسامي والتواريخ. ده بياخد تلاتين ثانية.'],
        ['H', 'Thank you, Nadia. Great advice for everyone on site!', 'شكراً يا نادية. نصايح ممتازة لكل اللي في الموقع!']
      ],
      words: ['subject line', 'reference number', 'attachment', 'request', 'thank you in advance'],
      q: [
        ['What should a good subject line include?', ['Only the word "Urgent"', 'The topic, location and reference number', 'Your full name'], 1],
        ['Where should you put the main point?', ['In the first line', 'At the end', 'In the attachment'], 0],
        ['What does Nadia say about sentences?', ['Long sentences are more professional', 'One idea, one sentence', 'Use as many details as possible'], 1]
      ]
    },
    {
      id: 'pc8', n: 8, level: 'B2', title: 'Value Engineering: Saving Without Losing Quality', ar: 'الهندسة القيمية: توفير من غير ما الجودة تقل', guest: 'Tariq, MEP Design Manager',
      lines: [
        ['H', 'Welcome back to the SiteSpeak Podcast. Today\'s topic is value engineering, with Tariq, an MEP design manager. Tariq, what does value engineering mean?', 'أهلاً بيكم تاني في بودكاست SiteSpeak. موضوع النهارده الهندسة القيمية، مع طارق، مدير تصميم MEP. يا طارق، يعني إيه هندسة قيمية؟'],
        ['G', 'It means getting the same function and quality for a lower cost. It is not just "cheaper materials".', 'معناها إنك تحقق نفس الوظيفة ونفس الجودة بتكلفة أقل. مش مجرد "مواد أرخص".'],
        ['H', 'Can you give an example from a real project?', 'ممكن مثال من مشروع حقيقي؟'],
        ['G', 'On one hotel, we replaced many small split units with a central chilled water system. The equipment cost more, but the energy cost dropped a lot.', 'في فندق، غيّرنا وحدات سبليت صغيرة كتير بنظام مياه مبردة مركزي. المعدات كانت أغلى، بس تكلفة الطاقة نزلت جداً.'],
        ['H', 'So you look at the whole life cost, not only the price today.', 'يعني بتبصوا على التكلفة طول عمر المبنى، مش السعر النهارده بس.'],
        ['G', 'Exactly. Maintenance, energy and replacement are often bigger than the first cost.', 'بالظبط. الصيانة والطاقة والاستبدال غالباً أكبر من التكلفة الأولى.'],
        ['H', 'How do you present a value engineering proposal to the client?', 'إزاي بتقدم مقترح هندسة قيمية للعميل؟'],
        ['G', 'In three parts: the current design, the proposed alternative, and the savings in cost and time. And I always mention the risks.', 'في تلات أجزاء: التصميم الحالي، والبديل المقترح، والتوفير في التكلفة والوقت. ودايماً بذكر المخاطر.'],
        ['H', 'Why mention the risks?', 'ليه تذكر المخاطر؟'],
        ['G', 'Because the client will find them anyway. If you are honest, they trust your proposal more.', 'لأن العميل هيلاقيها كده كده. لما تبقى صريح، بيثقوا في مقترحك أكتر.'],
        ['H', 'What English phrases help in these meetings?', 'إيه الجمل الإنجليزي اللي بتساعد في الاجتماعات دي؟'],
        ['G', '"We propose an alternative that…", "This would reduce the cost by about fifteen percent", and "The main risk is…, but we can mitigate it by…".', '"بنقترح بديل…"، "ده هيقلل التكلفة حوالي خمستاشر في المية"، و"الخطر الأساسي هو…، بس نقدر نقلله عن طريق…".'],
        ['H', 'Very useful. Thank you, Tariq!', 'مفيد جداً. شكراً يا طارق!']
      ],
      words: ['value engineering', 'whole life cost', 'alternative', 'savings', 'mitigate'],
      q: [
        ['What is value engineering?', ['Using the cheapest materials', 'The same function and quality for a lower cost', 'Changing the contractor'], 1],
        ['What can be bigger than the first cost?', ['Maintenance, energy and replacement', 'The design fee', 'The site office'], 0],
        ['Why does Tariq always mention the risks?', ['Because the client will trust the proposal more', 'Because it is required by law', 'To make the proposal longer'], 0]
      ]
    },
    {
      id: 'pc9', n: 9, level: 'B2', title: 'BIM Coordination: From Clashes to Solutions', ar: 'تنسيق BIM: من التعارضات للحلول', guest: 'Ziad, BIM Coordinator',
      lines: [
        ['H', 'Hello and welcome to the SiteSpeak Podcast. My guest today is Ziad, a BIM coordinator. Ziad, what does your day look like?', 'أهلاً بيكم في بودكاست SiteSpeak. ضيفي النهارده زياد، منسق BIM. يا زياد، يومك شكله إيه؟'],
        ['G', 'I combine the models from all the trades, run clash detection, and then we solve the clashes together in a meeting.', 'بجمّع النماذج من كل التخصصات، وأشغّل كشف التعارضات، وبعدين بنحل التعارضات مع بعض في اجتماع.'],
        ['H', 'How many clashes do you usually find?', 'عادةً بتلاقي كام تعارض؟'],
        ['G', 'On a big floor, sometimes more than a thousand at the start. But many of them are the same problem repeated.', 'في دور كبير، ساعات أكتر من ألف في الأول. بس كتير منهم نفس المشكلة متكررة.'],
        ['H', 'So how do you organise them?', 'طيب بتنظمهم إزاي؟'],
        ['G', 'We group them by area and by trade, and we agree on priorities. Gravity pipes first, then large ducts, then everything else.', 'بنجمّعهم حسب المنطقة والتخصص، ونتفق على الأولويات. مواسير الصرف بالانحدار الأول، بعدين الدكت الكبير، بعدين أي حاجة تانية.'],
        ['H', 'Why do gravity pipes come first?', 'ليه مواسير الانحدار ليها الأولوية؟'],
        ['G', 'Because they need a slope. You can\'t easily move them up or down like a duct or a cable tray.', 'لأنها محتاجة ميل. مش سهل تطلّعها أو تنزّلها زي الدكت أو حامل الكابلات.'],
        ['H', 'What language do you use in the coordination meeting?', 'بتستخدموا أنهي لغة في اجتماع التنسيق؟'],
        ['G', 'Clear and simple English. For example: "Can you lower the duct by one hundred millimetres?" or "Can we reroute the pipe along grid line four?"', 'إنجليزي واضح وبسيط. مثلاً: "ممكن تنزّل الدكت مية ملي؟" أو "ممكن نغيّر مسار الماسورة على المحور أربعة؟"'],
        ['H', 'And when nobody can move?', 'ولو محدش يقدر يتحرك؟'],
        ['G', 'Then we raise an RFI to the designer, with a screenshot of the model and a proposed solution.', 'ساعتها بنبعت RFI للمصمم، مع صورة من النموذج وحل مقترح.'],
        ['H', 'Great. Thank you, Ziad!', 'ممتاز. شكراً يا زياد!']
      ],
      words: ['clash detection', 'priority', 'gravity pipe', 'reroute', 'screenshot'],
      q: [
        ['What does Ziad do first?', ['Combines the models and runs clash detection', 'Visits the client', 'Writes the BOQ'], 0],
        ['Which services come first in the priorities?', ['Cable trays', 'Gravity pipes', 'Lighting'], 1],
        ['What does an RFI to the designer include?', ['Only the problem', 'A screenshot and a proposed solution', 'The invoice'], 1]
      ]
    },
    {
      id: 'pc10', n: 10, level: 'B2', title: 'Getting Civil Defense Approval', ar: 'إزاي تاخد موافقة الدفاع المدني', guest: 'Fahad, Fire Protection Engineer',
      lines: [
        ['H', 'Welcome to the SiteSpeak Podcast. Today we\'re talking about fire safety approvals with Fahad, a fire protection engineer. Hi, Fahad.', 'أهلاً بيكم في بودكاست SiteSpeak. النهارده بنتكلم عن موافقات السلامة من الحريق مع فهد، مهندس حماية من الحريق. أهلاً يا فهد.'],
        ['G', 'Hi, Sarah. This is a topic that makes many engineers nervous!', 'أهلاً يا سارة. ده موضوع بيقلق مهندسين كتير!'],
        ['H', 'Why is the civil defense inspection so important?', 'ليه تفتيش الدفاع المدني مهم كده؟'],
        ['G', 'Without their approval, the building can\'t be occupied. So any delay here delays the whole project.', 'من غير موافقتهم، المبنى ميتسكنش. فأي تأخير هنا بيأخر المشروع كله.'],
        ['H', 'How do you prepare for it?', 'بتحضّر لها إزاي؟'],
        ['G', 'We do our own full test first, with the cause and effect matrix. Every detector, every damper, every door release.', 'بنعمل اختبار كامل بنفسنا الأول، بمصفوفة السبب والنتيجة. كل كاشف، وكل دامبر، وكل فتح باب.'],
        ['H', 'What do the inspectors usually check?', 'المفتشين عادةً بيراجعوا إيه؟'],
        ['G', 'Fire pumps on automatic, alarm sounders in every area, smoke extract fans, stair pressurization, and emergency lighting.', 'طلمبات الحريق على الأوتوماتيك، وصفارات الإنذار في كل مكان، ومراوح شفط الدخان، وضغط السلالم، وإنارة الطوارئ.'],
        ['H', 'What is the most common reason for failing?', 'إيه أشهر سبب للرسوب؟'],
        ['G', 'Interfaces. Each system works alone, but they don\'t work together. For example, the lifts don\'t return to the ground floor in alarm.', 'الربط بين الأنظمة. كل نظام شغال لوحده، بس مش شغالين مع بعض. مثلاً، المصاعد مش بترجع للدور الأرضي وقت الإنذار.'],
        ['H', 'And how should the engineer speak with the inspector?', 'والمهندس يتكلم مع المفتش إزاي؟'],
        ['G', 'Be calm and honest. If something fails, say: "Noted. We will fix it and ask for a re-inspection." Never argue during the test.', 'خليك هادي وصريح. لو حاجة فشلت، قول: "تمام. هنصلحها ونطلب إعادة تفتيش." ومتجادلش أبداً أثناء الاختبار.'],
        ['H', 'Calm, honest and prepared. Thank you, Fahad!', 'هادي، صريح، ومحضّر. شكراً يا فهد!']
      ],
      words: ['civil defense', 'cause and effect matrix', 'interface', 'smoke extract', 're-inspection'],
      q: [
        ['Why is civil defense approval so important?', ['The building can\'t be occupied without it', 'It reduces the cost', 'It replaces the handover'], 0],
        ['What is the most common reason for failing?', ['Paint colour', 'Interfaces between systems', 'Too many detectors'], 1],
        ['What should you do if something fails during the test?', ['Argue with the inspector', 'Note it, fix it and ask for re-inspection', 'Stop the test and leave'], 1]
      ]
    },
    {
      id: 'pc11', n: 11, level: 'B1', title: 'Speaking Clearly on the Phone', ar: 'إزاي تتكلم بوضوح في التليفون', guest: 'Mona, Communication Trainer',
      lines: [
        ['H', 'Welcome to the SiteSpeak Podcast. Phone calls in English can be difficult. My guest is Mona, a communication trainer. Hi, Mona!', 'أهلاً بيكم في بودكاست SiteSpeak. المكالمات بالإنجليزي ممكن تكون صعبة. ضيفتي منى، مدربة تواصل. أهلاً يا منى!'],
        ['G', 'Hi, Sarah. Yes, on the phone you can\'t see faces or hands, so everything depends on your voice.', 'أهلاً يا سارة. أيوه، في التليفون مش بتشوف وشوش ولا إيدين، فكل حاجة بتعتمد على صوتك.'],
        ['H', 'How should we start a work call?', 'نبدأ مكالمة شغل إزاي؟'],
        ['G', 'Say your name, your company and the reason for the call. "Hello, this is Mohamed from ABC Contracting. I\'m calling about the pump delivery."', 'قول اسمك، وشركتك، وسبب المكالمة. "ألو، أنا محمد من شركة ABC للمقاولات. بتصل بخصوص توريد الطلمبات."'],
        ['H', 'What if you don\'t understand the other person?', 'ولو مش فاهم الشخص التاني؟'],
        ['G', 'Never pretend. Say: "Sorry, the line is not very clear. Could you repeat that, please?" Nobody will judge you.', 'متعملش إنك فاهم. قول: "آسف، الخط مش واضح. ممكن تعيد من فضلك؟" محدش هيحكم عليك.'],
        ['H', 'Numbers and dates are very important in our work. Any tips?', 'الأرقام والتواريخ مهمة جداً في شغلنا. فيه نصايح؟'],
        ['G', 'Repeat them back. "So that\'s fifteen, one five, on Thursday the twentieth?" Fifteen and fifty sound very similar on the phone.', 'كرّرها تاني. "يعني خمستاشر، واحد خمسة، يوم الخميس عشرين؟" خمستاشر وخمسين بيتسمعوا شبه بعض جداً في التليفون.'],
        ['H', 'What about spelling names or codes?', 'وتهجية الأسامي أو الأكواد؟'],
        ['G', 'Use simple words: "A for Alpha, B for Bravo". It looks funny, but it prevents mistakes.', 'استخدم كلمات بسيطة: "A زي Alpha، B زي Bravo". شكلها غريب، بس بتمنع الأخطاء.'],
        ['H', 'And how do we end the call?', 'ونقفل المكالمة إزاي؟'],
        ['G', 'Summarise the action: "So you will send the pumps on Thursday, and I\'ll confirm the access." Then send a short email to confirm.', 'لخّص المطلوب: "يعني هتبعت الطلمبات يوم الخميس، وأنا هأكد على الدخول." وبعدين ابعت إيميل قصير للتأكيد.'],
        ['H', 'Perfect. Thank you, Mona!', 'ممتاز. شكراً يا منى!']
      ],
      words: ['reason for the call', 'repeat back', 'the line is not clear', 'spell', 'summarise'],
      q: [
        ['How should you start a work call?', ['With your name, company and reason for the call', 'With a joke', 'With the price'], 0],
        ['Why should you repeat numbers back?', ['To be polite', 'Because numbers like fifteen and fifty sound similar', 'To make the call longer'], 1],
        ['What should you do after the call?', ['Nothing', 'Send a short email to confirm', 'Call again tomorrow'], 1]
      ]
    },
    {
      id: 'pc12', n: 12, level: 'B2', title: 'From Engineer to Manager', ar: 'من مهندس لمدير', guest: 'Adel, Project Director',
      lines: [
        ['H', 'Welcome to the last episode of this season of the SiteSpeak Podcast. My guest is Adel, a project director. Adel, how did you move from engineer to manager?', 'أهلاً بيكم في آخر حلقة من الموسم ده من بودكاست SiteSpeak. ضيفي عادل، مدير مشروعات. يا عادل، انتقلت من مهندس لمدير إزاي؟'],
        ['G', 'Slowly! The biggest change was that my job became communication, not calculations.', 'بالراحة! أكبر تغيير كان إن شغلي بقى تواصل، مش حسابات.'],
        ['H', 'What do you mean exactly?', 'تقصد إيه بالظبط؟'],
        ['G', 'As a manager, I spend most of my day in meetings, on calls and writing reports. My English became more important than my technical skills.', 'كمدير، بقضي معظم يومي في اجتماعات، ومكالمات، وكتابة تقارير. الإنجليزي بتاعي بقى أهم من مهاراتي الفنية.'],
        ['H', 'Which skill should engineers develop first?', 'أنهي مهارة المهندسين يطوروها الأول؟'],
        ['G', 'Presenting. Being able to explain a problem in two minutes, clearly, to a client who is not an engineer.', 'العرض. إنك تقدر تشرح مشكلة في دقيقتين، بوضوح، لعميل مش مهندس.'],
        ['H', 'How can they practise that?', 'يتمرنوا على ده إزاي؟'],
        ['G', 'Record yourself explaining your work, then listen. It feels strange at first, but it\'s the fastest way to improve.', 'سجّل صوتك وانت بتشرح شغلك، وبعدين اسمع. الإحساس غريب في الأول، بس دي أسرع طريقة تتحسن.'],
        ['H', 'What about giving bad news to a client?', 'وبالنسبة لإنك تقول خبر وحش لعميل؟'],
        ['G', 'Give it early, give the reason, and always bring a plan. "We have a two-week delay because of X. Here is our recovery plan."', 'قوله بدري، وقول السبب، ودايماً معاك خطة. "عندنا تأخير أسبوعين بسبب كذا. ودي خطة التعويض بتاعتنا."'],
        ['H', 'Any final advice for our listeners?', 'نصيحة أخيرة لمستمعينا؟'],
        ['G', 'Practise a little every day. Ten minutes of real speaking is better than two hours of reading grammar.', 'اتمرّن شوية كل يوم. عشر دقايق كلام حقيقي أحسن من ساعتين قراءة قواعد.'],
        ['H', 'Thank you, Adel, and thank you all for listening. See you next season!', 'شكراً يا عادل، وشكراً ليكم على الاستماع. نشوفكم الموسم الجاي!']
      ],
      words: ['communication', 'presenting', 'bad news', 'recovery plan', 'practise'],
      q: [
        ['What was the biggest change for Adel as a manager?', ['His job became communication', 'He did more calculations', 'He stopped going to meetings'], 0],
        ['Which skill should engineers develop first?', ['Drawing', 'Presenting', 'Typing'], 1],
        ['How should you give bad news to a client?', ['Late and without details', 'Early, with the reason and a plan', 'Only by email'], 1]
      ]
    }
  ];
  MORE.forEach(ep => { if (!P.episodes.some(e => e.id === ep.id)) P.episodes.push(ep); });
})();
