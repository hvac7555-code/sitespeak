/* ============================================================
   SiteSpeak Podcast — episodes 7 to 12.
   Same format as podcast.js: [speaker, English, Arabic]; quiz [question, options, correct index].
   Loaded after podcast.js, before app.js.
   ============================================================ */
(function () {
  const P = window.PODCAST; if (!P) return;
  const MORE = [
    {
      id: 'pc7', n: 7, level: 'B1', title: 'Writing Better Site Emails', ar: 'كيف تكتب رسائل بريد إلكتروني أفضل في الموقع', guest: 'Nadia, Document Controller',
      lines: [
        ['H', 'Welcome to the SiteSpeak Podcast. Today we\'re talking about emails, and my guest is Nadia, a document controller. Hi, Nadia!', 'أهلاً بكم في بودكاست SiteSpeak. نتحدث اليوم عن رسائل البريد الإلكتروني، وضيفتي نادية، مسؤولة ضبط المستندات. أهلاً يا نادية!'],
        ['G', 'Hi, Sarah. I read hundreds of site emails every week, so I have a lot to say!', 'أهلاً يا سارة. أقرأ مئات الرسائل من الموقع كل أسبوع، لذلك لديّ الكثير لأقوله!'],
        ['H', 'What is the most common mistake you see?', 'ما الخطأ الأكثر شيوعاً الذي ترينه؟'],
        ['G', 'A bad subject line. "Problem" or "Urgent" tells me nothing. Write the topic, the location and the reference number.', 'سطر الموضوع السيئ. كلمة "مشكلة" أو "عاجل" لا تخبرني بشيء. اكتب الموضوع، والمكان، والرقم المرجعي.'],
        ['H', 'Can you give us a good example?', 'هل يمكنك أن تعطينا مثالاً جيداً؟'],
        ['G', '"RFI-045: Duct clash with beam, Level 3 corridor." Now everyone knows what the email is about.', '"RFI-045: تعارض مجرى هواء مع جسر، ممر الطابق الثالث." الآن يعرف الجميع موضوع الرسالة.'],
        ['H', 'What about the body of the email?', 'وماذا عن نص الرسالة؟'],
        ['G', 'Put the main point in the first line. Then give the details in short points. Finish with a clear request and a date.', 'ضع النقطة الرئيسية في السطر الأول. ثم اذكر التفاصيل في نقاط قصيرة. واختم بطلب واضح وتاريخ.'],
        ['H', 'Many engineers write very long sentences. Is that a problem?', 'كثير من المهندسين يكتبون جملاً طويلة جداً. هل هذه مشكلة؟'],
        ['G', 'Yes. One idea, one sentence. Short sentences are clearer and you make fewer mistakes.', 'نعم. فكرة واحدة في جملة واحدة. الجمل القصيرة أوضح، وتقلّ فيها أخطاؤك.'],
        ['H', 'And how do you ask for something politely?', 'وكيف تطلب شيئاً بأدب؟'],
        ['G', 'Use "Could you please…" or "We would appreciate it if…". And always say "Thank you in advance".', 'استخدم "هل يمكنك من فضلك…" أو "نكون ممتنين لو…". وقل دائماً "شكراً مقدماً".'],
        ['H', 'Last tip?', 'آخر نصيحة؟'],
        ['G', 'Read your email once before you send it. Check the attachments, the names and the dates. It takes thirty seconds.', 'اقرأ رسالتك مرة واحدة قبل أن ترسلها. راجع المرفقات والأسماء والتواريخ. الأمر يستغرق ثلاثين ثانية.'],
        ['H', 'Thank you, Nadia. Great advice for everyone on site!', 'شكراً يا نادية. نصائح ممتازة لكل من في الموقع!']
      ],
      words: ['subject line', 'reference number', 'attachment', 'request', 'thank you in advance'],
      q: [
        ['What should a good subject line include?', ['Only the word "Urgent"', 'The topic, location and reference number', 'Your full name'], 1],
        ['Where should you put the main point?', ['In the first line', 'At the end', 'In the attachment'], 0],
        ['What does Nadia say about sentences?', ['Long sentences are more professional', 'One idea, one sentence', 'Use as many details as possible'], 1]
      ]
    },
    {
      id: 'pc8', n: 8, level: 'B2', title: 'Value Engineering: Saving Without Losing Quality', ar: 'الهندسة القيمية: التوفير دون التنازل عن الجودة', guest: 'Tariq, MEP Design Manager',
      lines: [
        ['H', 'Welcome back to the SiteSpeak Podcast. Today\'s topic is value engineering, with Tariq, an MEP design manager. Tariq, what does value engineering mean?', 'أهلاً بكم مجدداً في بودكاست SiteSpeak. موضوع اليوم هو الهندسة القيمية، مع طارق، مدير تصميم MEP. يا طارق، ما معنى الهندسة القيمية؟'],
        ['G', 'It means getting the same function and quality for a lower cost. It is not just "cheaper materials".', 'تعني أن تحقق الوظيفة نفسها والجودة نفسها بتكلفة أقل. وليست مجرد "مواد أرخص".'],
        ['H', 'Can you give an example from a real project?', 'هل يمكنك أن تعطينا مثالاً من مشروع حقيقي؟'],
        ['G', 'On one hotel, we replaced many small split units with a central chilled water system. The equipment cost more, but the energy cost dropped a lot.', 'في أحد الفنادق، استبدلنا كثيراً من وحدات السبليت الصغيرة بنظام مياه مبردة مركزي. كانت المعدات أغلى، لكن تكلفة الطاقة انخفضت كثيراً.'],
        ['H', 'So you look at the whole life cost, not only the price today.', 'إذن تنظرون إلى تكلفة دورة الحياة كاملة، وليس إلى سعر اليوم فقط.'],
        ['G', 'Exactly. Maintenance, energy and replacement are often bigger than the first cost.', 'تماماً. الصيانة والطاقة والاستبدال غالباً ما تكون أكبر من التكلفة الأولية.'],
        ['H', 'How do you present a value engineering proposal to the client?', 'كيف تقدّم مقترح هندسة قيمية للعميل؟'],
        ['G', 'In three parts: the current design, the proposed alternative, and the savings in cost and time. And I always mention the risks.', 'في ثلاثة أجزاء: التصميم الحالي، والبديل المقترح، والتوفير في التكلفة والوقت. وأذكر المخاطر دائماً.'],
        ['H', 'Why mention the risks?', 'لماذا تذكر المخاطر؟'],
        ['G', 'Because the client will find them anyway. If you are honest, they trust your proposal more.', 'لأن العميل سيكتشفها على أي حال. وعندما تكون صادقاً، يثق بمقترحك أكثر.'],
        ['H', 'What English phrases help in these meetings?', 'ما العبارات الإنجليزية التي تساعد في هذه الاجتماعات؟'],
        ['G', '"We propose an alternative that…", "This would reduce the cost by about fifteen percent", and "The main risk is…, but we can mitigate it by…".', '"نقترح بديلاً…"، و"هذا سيخفض التكلفة بنحو خمسة عشر في المئة"، و"الخطر الرئيسي هو…، لكن يمكننا الحد منه عن طريق…".'],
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
      id: 'pc9', n: 9, level: 'B2', title: 'BIM Coordination: From Clashes to Solutions', ar: 'تنسيق BIM: من التعارضات إلى الحلول', guest: 'Ziad, BIM Coordinator',
      lines: [
        ['H', 'Hello and welcome to the SiteSpeak Podcast. My guest today is Ziad, a BIM coordinator. Ziad, what does your day look like?', 'أهلاً بكم في بودكاست SiteSpeak. ضيفي اليوم زياد، منسق BIM. يا زياد، كيف يبدو يومك؟'],
        ['G', 'I combine the models from all the trades, run clash detection, and then we solve the clashes together in a meeting.', 'أدمج النماذج من جميع التخصصات، وأشغّل كشف التعارضات، ثم نحلّ التعارضات معاً في اجتماع.'],
        ['H', 'How many clashes do you usually find?', 'كم تعارضاً تجد عادةً؟'],
        ['G', 'On a big floor, sometimes more than a thousand at the start. But many of them are the same problem repeated.', 'في طابق كبير، أحياناً أكثر من ألف في البداية. لكن كثيراً منها هو المشكلة نفسها متكررة.'],
        ['H', 'So how do you organise them?', 'إذن كيف تنظمها؟'],
        ['G', 'We group them by area and by trade, and we agree on priorities. Gravity pipes first, then large ducts, then everything else.', 'نجمعها حسب المنطقة وحسب التخصص، ونتفق على الأولويات. مواسير الصرف بالانحدار أولاً، ثم مجاري الهواء الكبيرة، ثم كل شيء آخر.'],
        ['H', 'Why do gravity pipes come first?', 'لماذا تأتي مواسير الانحدار أولاً؟'],
        ['G', 'Because they need a slope. You can\'t easily move them up or down like a duct or a cable tray.', 'لأنها تحتاج إلى ميل. لا يمكنك رفعها أو خفضها بسهولة مثل مجرى الهواء أو حامل الكابلات.'],
        ['H', 'What language do you use in the coordination meeting?', 'ما اللغة التي تستخدمونها في اجتماع التنسيق؟'],
        ['G', 'Clear and simple English. For example: "Can you lower the duct by one hundred millimetres?" or "Can we reroute the pipe along grid line four?"', 'إنجليزية واضحة وبسيطة. مثلاً: "هل يمكنك خفض مجرى الهواء مئة مليمتر؟" أو "هل يمكننا تغيير مسار الماسورة على المحور أربعة؟"'],
        ['H', 'And when nobody can move?', 'وعندما لا يستطيع أحد التحرك؟'],
        ['G', 'Then we raise an RFI to the designer, with a screenshot of the model and a proposed solution.', 'عندها نرسل RFI إلى المصمم، مع لقطة شاشة من النموذج وحل مقترح.'],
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
      id: 'pc10', n: 10, level: 'B2', title: 'Getting Civil Defense Approval', ar: 'كيف تحصل على موافقة الدفاع المدني', guest: 'Fahad, Fire Protection Engineer',
      lines: [
        ['H', 'Welcome to the SiteSpeak Podcast. Today we\'re talking about fire safety approvals with Fahad, a fire protection engineer. Hi, Fahad.', 'أهلاً بكم في بودكاست SiteSpeak. نتحدث اليوم عن موافقات السلامة من الحريق مع فهد، مهندس الحماية من الحريق. أهلاً يا فهد.'],
        ['G', 'Hi, Sarah. This is a topic that makes many engineers nervous!', 'أهلاً يا سارة. هذا موضوع يقلق كثيراً من المهندسين!'],
        ['H', 'Why is the civil defense inspection so important?', 'لماذا يُعدّ تفتيش الدفاع المدني مهماً إلى هذا الحد؟'],
        ['G', 'Without their approval, the building can\'t be occupied. So any delay here delays the whole project.', 'من دون موافقتهم، لا يمكن إشغال المبنى. لذلك فأي تأخير هنا يؤخر المشروع كله.'],
        ['H', 'How do you prepare for it?', 'كيف تستعد له؟'],
        ['G', 'We do our own full test first, with the cause and effect matrix. Every detector, every damper, every door release.', 'نجري اختباراً كاملاً بأنفسنا أولاً، باستخدام مصفوفة السبب والنتيجة. كل كاشف، وكل مخمد، وكل آلية لفتح الأبواب.'],
        ['H', 'What do the inspectors usually check?', 'ماذا يفحص المفتشون عادةً؟'],
        ['G', 'Fire pumps on automatic, alarm sounders in every area, smoke extract fans, stair pressurization, and emergency lighting.', 'مضخات الحريق على الوضع الآلي، وصفارات الإنذار في كل منطقة، ومراوح شفط الدخان، وضغط السلالم، وإنارة الطوارئ.'],
        ['H', 'What is the most common reason for failing?', 'ما السبب الأكثر شيوعاً للرسوب؟'],
        ['G', 'Interfaces. Each system works alone, but they don\'t work together. For example, the lifts don\'t return to the ground floor in alarm.', 'الربط بين الأنظمة. كل نظام يعمل منفرداً، لكنها لا تعمل معاً. مثلاً، المصاعد لا تعود إلى الطابق الأرضي عند الإنذار.'],
        ['H', 'And how should the engineer speak with the inspector?', 'وكيف ينبغي أن يتحدث المهندس مع المفتش؟'],
        ['G', 'Be calm and honest. If something fails, say: "Noted. We will fix it and ask for a re-inspection." Never argue during the test.', 'كن هادئاً وصادقاً. إذا فشل شيء، قل: "تم التسجيل. سنصلحه ونطلب إعادة التفتيش." ولا تجادل أبداً أثناء الاختبار.'],
        ['H', 'Calm, honest and prepared. Thank you, Fahad!', 'هادئ، وصادق، ومستعد. شكراً يا فهد!']
      ],
      words: ['civil defense', 'cause and effect matrix', 'interface', 'smoke extract', 're-inspection'],
      q: [
        ['Why is civil defense approval so important?', ['The building can\'t be occupied without it', 'It reduces the cost', 'It replaces the handover'], 0],
        ['What is the most common reason for failing?', ['Paint colour', 'Interfaces between systems', 'Too many detectors'], 1],
        ['What should you do if something fails during the test?', ['Argue with the inspector', 'Note it, fix it and ask for re-inspection', 'Stop the test and leave'], 1]
      ]
    },
    {
      id: 'pc11', n: 11, level: 'B1', title: 'Speaking Clearly on the Phone', ar: 'كيف تتحدث بوضوح في الهاتف', guest: 'Mona, Communication Trainer',
      lines: [
        ['H', 'Welcome to the SiteSpeak Podcast. Phone calls in English can be difficult. My guest is Mona, a communication trainer. Hi, Mona!', 'أهلاً بكم في بودكاست SiteSpeak. قد تكون المكالمات بالإنجليزية صعبة. ضيفتي منى، مدربة تواصل. أهلاً يا منى!'],
        ['G', 'Hi, Sarah. Yes, on the phone you can\'t see faces or hands, so everything depends on your voice.', 'أهلاً يا سارة. نعم، في الهاتف لا ترى الوجوه ولا الأيدي، لذلك يعتمد كل شيء على صوتك.'],
        ['H', 'How should we start a work call?', 'كيف نبدأ مكالمة عمل؟'],
        ['G', 'Say your name, your company and the reason for the call. "Hello, this is Mohamed from ABC Contracting. I\'m calling about the pump delivery."', 'اذكر اسمك، وشركتك، وسبب المكالمة. "مرحباً، معك محمد من شركة ABC للمقاولات. أتصل بخصوص توريد المضخات."'],
        ['H', 'What if you don\'t understand the other person?', 'وماذا لو لم تفهم الشخص الآخر؟'],
        ['G', 'Never pretend. Say: "Sorry, the line is not very clear. Could you repeat that, please?" Nobody will judge you.', 'لا تتظاهر بالفهم أبداً. قل: "عذراً، الخط ليس واضحاً جداً. هل يمكنك أن تعيد ذلك من فضلك؟" لن يحكم عليك أحد.'],
        ['H', 'Numbers and dates are very important in our work. Any tips?', 'الأرقام والتواريخ مهمة جداً في عملنا. هل من نصائح؟'],
        ['G', 'Repeat them back. "So that\'s fifteen, one five, on Thursday the twentieth?" Fifteen and fifty sound very similar on the phone.', 'أعِد قراءتها على الطرف الآخر. "إذن هي خمسة عشر، واحد خمسة، يوم الخميس العشرين؟" فالرقمان خمسة عشر وخمسون يتشابهان كثيراً في الهاتف.'],
        ['H', 'What about spelling names or codes?', 'وماذا عن تهجئة الأسماء أو الرموز؟'],
        ['G', 'Use simple words: "A for Alpha, B for Bravo". It looks funny, but it prevents mistakes.', 'استخدم كلمات بسيطة: "A كما في Alpha، وB كما في Bravo". يبدو الأمر طريفاً، لكنه يمنع الأخطاء.'],
        ['H', 'And how do we end the call?', 'وكيف ننهي المكالمة؟'],
        ['G', 'Summarise the action: "So you will send the pumps on Thursday, and I\'ll confirm the access." Then send a short email to confirm.', 'لخّص الإجراء المطلوب: "إذن سترسل المضخات يوم الخميس، وسأؤكد أنا ترتيبات الدخول." ثم أرسل رسالة بريد إلكتروني قصيرة للتأكيد.'],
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
      id: 'pc12', n: 12, level: 'B2', title: 'From Engineer to Manager', ar: 'من مهندس إلى مدير', guest: 'Adel, Project Director',
      lines: [
        ['H', 'Welcome to the last episode of this season of the SiteSpeak Podcast. My guest is Adel, a project director. Adel, how did you move from engineer to manager?', 'أهلاً بكم في الحلقة الأخيرة من هذا الموسم من بودكاست SiteSpeak. ضيفي عادل، مدير مشروعات. يا عادل، كيف انتقلت من مهندس إلى مدير؟'],
        ['G', 'Slowly! The biggest change was that my job became communication, not calculations.', 'ببطء! أكبر تغيير كان أن عملي أصبح تواصلاً، لا حسابات.'],
        ['H', 'What do you mean exactly?', 'ماذا تقصد بالضبط؟'],
        ['G', 'As a manager, I spend most of my day in meetings, on calls and writing reports. My English became more important than my technical skills.', 'بصفتي مديراً، أقضي معظم يومي في الاجتماعات والمكالمات وكتابة التقارير. أصبحت لغتي الإنجليزية أهم من مهاراتي الفنية.'],
        ['H', 'Which skill should engineers develop first?', 'ما المهارة التي ينبغي أن يطوّرها المهندسون أولاً؟'],
        ['G', 'Presenting. Being able to explain a problem in two minutes, clearly, to a client who is not an engineer.', 'العرض والتقديم. أن تستطيع شرح مشكلة في دقيقتين، بوضوح، لعميل ليس مهندساً.'],
        ['H', 'How can they practise that?', 'كيف يمكنهم التدرّب على ذلك؟'],
        ['G', 'Record yourself explaining your work, then listen. It feels strange at first, but it\'s the fastest way to improve.', 'سجّل نفسك وأنت تشرح عملك، ثم استمع. يبدو الأمر غريباً في البداية، لكنه أسرع طريقة للتحسن.'],
        ['H', 'What about giving bad news to a client?', 'وماذا عن إبلاغ العميل بخبر سيئ؟'],
        ['G', 'Give it early, give the reason, and always bring a plan. "We have a two-week delay because of X. Here is our recovery plan."', 'أبلغه مبكراً، واذكر السبب، وقدّم خطة دائماً. "لدينا تأخير أسبوعين بسبب كذا. وهذه خطتنا لتعويض التأخير."'],
        ['H', 'Any final advice for our listeners?', 'هل من نصيحة أخيرة لمستمعينا؟'],
        ['G', 'Practise a little every day. Ten minutes of real speaking is better than two hours of reading grammar.', 'تدرّب قليلاً كل يوم. عشر دقائق من التحدث الفعلي أفضل من ساعتين من قراءة القواعد.'],
        ['H', 'Thank you, Adel, and thank you all for listening. See you next season!', 'شكراً يا عادل، وشكراً لكم جميعاً على الاستماع. نراكم في الموسم القادم!']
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
