/* ============================================================
   SiteSpeak Podcast — original episodes for Arab MEP engineers.
   Each line: [speaker, English, Arabic]. Host and guest are read in
   different accents. Quiz: [question, options, correct index].
   Loaded after content.js, before app.js.
   ============================================================ */
window.PODCAST = {
  hosts: { H: { name: 'Sarah', voice: 'en-GB' }, G: { name: 'Guest', voice: 'en-US' } },
  episodes: [
    {
      id: 'pc1', n: 1, level: 'B1', title: 'A Day in the Life of an MEP Engineer', ar: 'يوم في حياة مهندس MEP', guest: 'Omar, Site MEP Engineer',
      lines: [
        ['H', 'Hello and welcome to the SiteSpeak Podcast. I\'m Sarah. Today my guest is Omar, an MEP engineer on a hospital project in Riyadh. Welcome, Omar!', 'أهلاً بكم في بودكاست SiteSpeak. أنا سارة. ضيفي اليوم عمر، مهندس MEP في مشروع مستشفى في الرياض. أهلاً بك يا عمر!'],
        ['G', 'Thanks, Sarah. Happy to be here.', 'شكراً يا سارة. يسعدني أن أكون هنا.'],
        ['H', 'So, what time does your day start?', 'حسناً، في أي ساعة يبدأ يومك؟'],
        ['G', 'I usually arrive on site at six thirty. The first thing I do is check the daily plan with the foremen.', 'عادةً أصل إلى الموقع في السادسة والنصف. أول ما أفعله هو مراجعة خطة اليوم مع رؤساء العمال.'],
        ['H', 'And then?', 'ثم ماذا؟'],
        ['G', 'At seven we have a short toolbox talk about safety. After that, I walk around the floors and check the installation.', 'في السابعة نعقد اجتماع توعية قصيراً عن السلامة. بعد ذلك أتجول في الطوابق وأتابع أعمال التركيب.'],
        ['H', 'What do you look for when you walk around?', 'عمّ تبحث أثناء تجولك؟'],
        ['G', 'Mostly quality and progress. For example, are the pipe supports at the right spacing? Is the ductwork sealed? Are we on schedule?', 'غالباً الجودة ونسبة الإنجاز. مثلاً: هل دعامات المواسير على المسافات الصحيحة؟ هل مجاري الهواء محكمة الإغلاق؟ هل نسير وفق الجدول الزمني؟'],
        ['H', 'Do you use English a lot during the day?', 'هل تستخدم الإنجليزية كثيراً خلال اليوم؟'],
        ['G', 'All the time. The consultant, the main contractor and most of the documents are in English. Even with workers from different countries, English is our common language.', 'طوال الوقت. الاستشاري والمقاول الرئيسي ومعظم المستندات باللغة الإنجليزية. وحتى مع العمال من دول مختلفة، الإنجليزية هي لغتنا المشتركة.'],
        ['H', 'What is the hardest part of your job?', 'ما أصعب جزء في عملك؟'],
        ['G', 'Coordination. Every trade wants the same space in the ceiling, so we need to agree before we install anything.', 'التنسيق. كل تخصص يريد المساحة نفسها في السقف، لذلك يجب أن نتفق قبل تركيب أي شيء.'],
        ['H', 'Any advice for engineers who want to improve their English?', 'هل لديك نصيحة للمهندسين الذين يريدون تحسين لغتهم الإنجليزية؟'],
        ['G', 'Yes. Learn the phrases you need every day, and don\'t be afraid of mistakes. Speak slowly and clearly, and people will understand you.', 'نعم. تعلّم العبارات التي تحتاجها كل يوم، ولا تخف من الخطأ. تحدّث ببطء ووضوح، وسيفهمك الناس.'],
        ['H', 'Great advice. Thank you, Omar, and thank you all for listening. See you in the next episode!', 'نصيحة ممتازة. شكراً يا عمر، وشكراً لكم جميعاً على الاستماع. نراكم في الحلقة القادمة!']
      ],
      words: ['foreman', 'toolbox talk', 'pipe support', 'coordination', 'on schedule'],
      q: [
        ['What time does Omar arrive on site?', ['At 6:30', 'At 7:00', 'At 8:00'], 0],
        ['What happens at seven o\'clock?', ['A design review', 'A safety toolbox talk', 'Lunch'], 1],
        ['What is the hardest part of his job?', ['Writing reports', 'Coordination between trades', 'Driving to site'], 1]
      ]
    },
    {
      id: 'pc2', n: 2, level: 'B1', title: 'How to Speak Up in Coordination Meetings', ar: 'كيف تتحدث بثقة في اجتماعات التنسيق', guest: 'Lina, MEP Coordinator',
      lines: [
        ['H', 'Welcome back to the SiteSpeak Podcast. Today we\'re talking about meetings, and my guest is Lina, an MEP coordinator. Hi, Lina!', 'أهلاً بكم مجدداً في بودكاست SiteSpeak. نتحدث اليوم عن الاجتماعات، وضيفتي لينا، منسقة MEP. أهلاً يا لينا!'],
        ['G', 'Hi, Sarah. Thanks for having me.', 'أهلاً يا سارة. شكراً على الاستضافة.'],
        ['H', 'Many engineers stay quiet in meetings. Why do you think that happens?', 'كثير من المهندسين يلتزمون الصمت في الاجتماعات. لماذا يحدث ذلك في رأيك؟'],
        ['G', 'They know the technical answer, but they worry about their English. So they wait, and the meeting moves on.', 'هم يعرفون الإجابة الفنية، لكنهم قلقون بشأن لغتهم الإنجليزية. فينتظرون، ويمضي الاجتماع.'],
        ['H', 'So how can they join the discussion?', 'إذن كيف يمكنهم المشاركة في النقاش؟'],
        ['G', 'Use short, ready phrases. For example: "Can I add something here?" or "From the MEP side, we have a clash with the beam."', 'استخدم عبارات قصيرة جاهزة. مثلاً: "هل يمكنني إضافة شيء هنا؟" أو "من جهة الـ MEP، لدينا تعارض مع الجسر."'],
        ['H', 'What if you don\'t agree with someone?', 'وماذا لو لم تكن موافقاً على رأي أحدهم؟'],
        ['G', 'Be polite but clear. Say: "I see your point, but this will affect the ceiling height." Always give the reason.', 'كن مهذباً لكن واضحاً. قل: "أفهم وجهة نظرك، لكن هذا سيؤثر على ارتفاع السقف." واذكر السبب دائماً.'],
        ['H', 'And when you didn\'t understand something?', 'وعندما لا تفهم شيئاً؟'],
        ['G', 'Just ask: "Sorry, could you repeat that?" or "Do you mean the duct on grid line C?" Asking is professional, not weak.', 'اسأل ببساطة: "عذراً، هل يمكنك أن تعيد ذلك؟" أو "هل تقصد مجرى الهواء على المحور C؟" السؤال احترافية وليس ضعفاً.'],
        ['H', 'How should we finish a point in a meeting?', 'كيف ينبغي أن نختم نقطة في الاجتماع؟'],
        ['G', 'Confirm the action: "So we will issue the revised drawing by Thursday, right?" This avoids confusion later.', 'أكّد الإجراء المطلوب: "إذن سنُصدر المخطط المعدّل بحلول يوم الخميس، صحيح؟" هذا يمنع الالتباس لاحقاً.'],
        ['H', 'Very practical. Thank you, Lina!', 'عملي جداً. شكراً يا لينا!'],
        ['G', 'My pleasure. Good luck in your next meeting, everyone!', 'العفو. بالتوفيق للجميع في اجتماعكم القادم!']
      ],
      words: ['clash', 'beam', 'ceiling height', 'grid line', 'revised drawing'],
      q: [
        ['Why do many engineers stay quiet in meetings?', ['They don\'t know the answer', 'They worry about their English', 'They are tired'], 1],
        ['What should you do when you disagree?', ['Stay quiet', 'Be polite and give the reason', 'Leave the meeting'], 1],
        ['How should you finish a point?', ['Confirm the action and the date', 'Change the subject', 'Send an email next week'], 0]
      ]
    },
    {
      id: 'pc3', n: 3, level: 'B2', title: 'Chiller Start-up Day', ar: 'يوم تشغيل التشيلر', guest: 'Khaled, Commissioning Engineer',
      lines: [
        ['H', 'Welcome to the SiteSpeak Podcast. Today\'s guest is Khaled, a commissioning engineer. Khaled, what happens on a chiller start-up day?', 'أهلاً بكم في بودكاست SiteSpeak. ضيف اليوم خالد، مهندس تشغيل واختبار. يا خالد، ماذا يحدث في يوم تشغيل التشيلر؟'],
        ['G', 'It\'s a big day! But the real work happens before it. We complete all the pre-commissioning checks first.', 'إنه يوم كبير! لكن العمل الحقيقي يحدث قبله. نُنهي أولاً جميع فحوصات ما قبل التشغيل.'],
        ['H', 'What kind of checks?', 'أي نوع من الفحوصات؟'],
        ['G', 'The chilled water system must be flushed and filled, the power supply must be ready, and all valves must be in the right position.', 'يجب أن تكون شبكة المياه المبردة قد غُسلت ومُلئت، وأن تكون الكهرباء جاهزة، وأن تكون جميع المحابس في الوضع الصحيح.'],
        ['H', 'Who attends the start-up?', 'من يحضر التشغيل؟'],
        ['G', 'The chiller vendor, our team, and usually the consultant. The vendor\'s engineer is the one who actually starts the machine.', 'مورّد التشيلر وفريقنا، وغالباً الاستشاري. ومهندس المورّد هو من يشغّل الآلة فعلياً.'],
        ['H', 'What do you measure once it\'s running?', 'ماذا تقيسون بعد أن يعمل؟'],
        ['G', 'Supply and return temperatures, flow rate, pressures, and the electrical current. We compare everything with the design values.', 'درجات حرارة الإمداد والرجوع، ومعدل التدفق، والضغوط، والتيار الكهربائي. ونقارن كل شيء بالقيم التصميمية.'],
        ['H', 'And if a value is outside the range?', 'وإذا خرجت قيمة عن المدى المسموح؟'],
        ['G', 'We stop, find the cause and record it. For example, low flow often means a strainer is blocked or a valve is half closed.', 'نتوقف، ونبحث عن السبب، ونسجّله. مثلاً، ضعف التدفق يعني غالباً أن المصفاة مسدودة أو أن محبساً نصف مغلق.'],
        ['H', 'How important is the paperwork?', 'ما مدى أهمية الأوراق والمستندات؟'],
        ['G', 'Very important. If it isn\'t written on a signed test sheet, for the client it didn\'t happen.', 'مهمة جداً. إذا لم يُكتب على نموذج اختبار موقّع، فهو بالنسبة للعميل لم يحدث.'],
        ['H', 'That\'s a great rule. Thank you, Khaled!', 'قاعدة ممتازة. شكراً يا خالد!'],
        ['G', 'Thank you. And remember: preparation is ninety percent of commissioning.', 'شكراً لكِ. وتذكّروا: التحضير هو تسعون في المئة من التشغيل والاختبار.']
      ],
      words: ['pre-commissioning', 'flushed', 'vendor', 'supply and return temperature', 'strainer'],
      q: [
        ['What must happen before start-up day?', ['Pre-commissioning checks', 'The handover', 'The final payment'], 0],
        ['Who actually starts the chiller?', ['The consultant', 'The vendor\'s engineer', 'The client'], 1],
        ['What can low flow mean?', ['The chiller is too big', 'A blocked strainer or a half-closed valve', 'High voltage'], 1]
      ]
    },
    {
      id: 'pc4', n: 4, level: 'B2', title: 'When Things Go Wrong: NCRs', ar: 'عندما تسوء الأمور: تقارير عدم المطابقة', guest: 'Huda, QA/QC Manager',
      lines: [
        ['H', 'Today on the SiteSpeak Podcast we\'re talking about a word nobody likes: NCR. My guest is Huda, a QA/QC manager. Welcome, Huda.', 'نتحدث اليوم في بودكاست SiteSpeak عن كلمة لا يحبها أحد: NCR. ضيفتي هدى، مديرة الجودة QA/QC. أهلاً يا هدى.'],
        ['G', 'Thank you. And don\'t worry, an NCR is not the end of the world!', 'شكراً. ولا تقلقوا، الـ NCR ليس نهاية العالم!'],
        ['H', 'First, what exactly is an NCR?', 'أولاً، ما هو الـ NCR بالضبط؟'],
        ['G', 'A non-conformance report. The consultant issues it when the work does not match the approved drawings, specifications or method statement.', 'تقرير عدم مطابقة. يصدره الاستشاري عندما لا يطابق العمل الرسومات أو المواصفات أو طريقة التنفيذ المعتمدة.'],
        ['H', 'What is the first thing to do when you receive one?', 'ما أول ما يجب فعله عندما يصلك أحدها؟'],
        ['G', 'Stay calm and read it carefully. Then go to site and see the problem yourself, with photos.', 'ابقَ هادئاً واقرأه بعناية. ثم انزل إلى الموقع وعاين المشكلة بنفسك، والتقط صوراً لها.'],
        ['H', 'And how do you reply?', 'وكيف تردّ عليه؟'],
        ['G', 'A good reply has three parts: the root cause, the corrective action, and the preventive action.', 'الرد الجيد يتكون من ثلاثة أجزاء: السبب الجذري، والإجراء التصحيحي، والإجراء الوقائي.'],
        ['H', 'Can you give an example?', 'هل يمكنك أن تعطينا مثالاً؟'],
        ['G', 'Sure. Root cause: the insulation joints were not taped. Corrective action: re-tape all joints by Monday. Preventive action: a toolbox talk and a QC check before every inspection.', 'بالتأكيد. السبب الجذري: لم تُلصق وصلات العزل بالشريط. الإجراء التصحيحي: إعادة لصق جميع الوصلات بحلول يوم الاثنين. الإجراء الوقائي: اجتماع توعية وفحص جودة قبل كل استلام.'],
        ['H', 'What mistakes do engineers make in their replies?', 'ما الأخطاء التي يقع فيها المهندسون في ردودهم؟'],
        ['G', 'They blame someone else, or they write long stories. Be short, be honest, and give dates.', 'يلومون شخصاً آخر، أو يكتبون قصصاً طويلة. كن مختصراً وصادقاً، واذكر التواريخ.'],
        ['H', 'Short, honest, with dates. Thank you, Huda!', 'مختصر، وصادق، ومع التواريخ. شكراً يا هدى!'],
        ['G', 'You\'re welcome. Close your NCRs quickly, and your consultant will trust you more.', 'العفو. أغلقوا تقارير الـ NCR بسرعة، وسيثق بكم الاستشاري أكثر.']
      ],
      words: ['non-conformance report (NCR)', 'root cause', 'corrective action', 'preventive action', 'insulation joint'],
      q: [
        ['When is an NCR issued?', ['When work does not match the approved documents', 'When the project finishes early', 'When the client pays'], 0],
        ['What are the three parts of a good reply?', ['Price, time and scope', 'Root cause, corrective action, preventive action', 'Drawings, photos and emails'], 1],
        ['What is a common mistake in replies?', ['Giving dates', 'Being short', 'Blaming someone else'], 2]
      ]
    },
    {
      id: 'pc5', n: 5, level: 'B1', title: 'Safety First: The Toolbox Talk', ar: 'السلامة أولاً: اجتماع التوعية', guest: 'Yousef, HSE Officer',
      lines: [
        ['H', 'Welcome to the SiteSpeak Podcast. My guest today is Yousef, an HSE officer. Yousef, why is the morning toolbox talk so important?', 'أهلاً بكم في بودكاست SiteSpeak. ضيفي اليوم يوسف، مسؤول الصحة والسلامة والبيئة. يا يوسف، لماذا يُعدّ اجتماع التوعية الصباحي مهماً إلى هذا الحد؟'],
        ['G', 'Because every day on site is different. The toolbox talk tells the team about today\'s hazards before they start work.', 'لأن كل يوم في الموقع مختلف. اجتماع التوعية يعرّف الفريق بمخاطر اليوم قبل أن يبدأ العمل.'],
        ['H', 'How long should it be?', 'كم ينبغي أن تكون مدته؟'],
        ['G', 'Ten to fifteen minutes. Short and clear. If it\'s too long, people stop listening.', 'من عشر إلى خمس عشرة دقيقة. قصير وواضح. إذا طال كثيراً، يتوقف الناس عن الإصغاء.'],
        ['H', 'What topics do you cover?', 'ما المواضيع التي تتناولونها؟'],
        ['G', 'Today\'s activities, for example working at height or hot works, the permits we need, and any near miss from yesterday.', 'أنشطة اليوم، مثل العمل على ارتفاع أو الأعمال الساخنة، والتصاريح التي نحتاجها، وأي حادث وشيك وقع بالأمس.'],
        ['H', 'Many workers don\'t speak English well. How do you handle that?', 'كثير من العمال لا يتحدثون الإنجليزية جيداً. كيف تتعامل مع ذلك؟'],
        ['G', 'I use simple words and short sentences, and I show the PPE and the tools with my hands. Sometimes a foreman translates.', 'أستخدم كلمات بسيطة وجملاً قصيرة، وأُشير بيديّ إلى معدات الوقاية الشخصية والأدوات. وأحياناً يترجم أحد رؤساء العمال.'],
        ['H', 'Can you give us a simple sentence engineers can use?', 'هل يمكنك أن تعطينا جملة بسيطة يستخدمها المهندسون؟'],
        ['G', 'Of course: "Stop. This area is not safe. Wear your harness before you go up."', 'بالطبع: "توقف. هذه المنطقة غير آمنة. ارتدِ حزام الأمان قبل أن تصعد."'],
        ['H', 'And at the end of the talk?', 'وفي نهاية الاجتماع؟'],
        ['G', 'Everyone signs the attendance sheet, and I ask one or two questions to check they understood.', 'يوقّع الجميع على كشف الحضور، وأطرح سؤالاً أو سؤالين لأتأكد أنهم فهموا.'],
        ['H', 'Thank you, Yousef. Stay safe, everyone!', 'شكراً يا يوسف. حافظوا على سلامتكم جميعاً!']
      ],
      words: ['hazard', 'permit', 'near miss', 'PPE', 'attendance sheet'],
      q: [
        ['How long should a toolbox talk be?', ['10 to 15 minutes', 'One hour', '2 minutes'], 0],
        ['What does Yousef do when workers don\'t speak English well?', ['He cancels the talk', 'He uses simple words and shows things with his hands', 'He sends an email'], 1],
        ['What happens at the end of the talk?', ['Everyone goes home', 'Everyone signs the attendance sheet', 'They have lunch'], 1]
      ]
    },
    {
      id: 'pc6', n: 6, level: 'B2', title: 'Interview Tips for MEP Engineers', ar: 'نصائح مقابلات العمل لمهندسي MEP', guest: 'Rania, Engineering Recruiter',
      lines: [
        ['H', 'Welcome to the SiteSpeak Podcast. Today we\'re talking about job interviews with Rania, a recruiter for engineering companies. Hi, Rania!', 'أهلاً بكم في بودكاست SiteSpeak. نتحدث اليوم عن مقابلات العمل مع رانيا، مسؤولة توظيف في شركات هندسية. أهلاً يا رانيا!'],
        ['G', 'Hi, Sarah. I love this topic!', 'أهلاً يا سارة. أحب هذا الموضوع كثيراً!'],
        ['H', 'What is the first question in most interviews?', 'ما أول سؤال في معظم المقابلات؟'],
        ['G', '"Tell me about yourself." Many engineers start from university. Don\'t do that. Start with your current role and your best project.', '"حدّثني عن نفسك." كثير من المهندسين يبدؤون من الجامعة. لا تفعل ذلك. ابدأ بوظيفتك الحالية وأفضل مشروع عملت فيه.'],
        ['H', 'Can you give an example?', 'هل يمكنك أن تعطينا مثالاً؟'],
        ['G', '"I\'m an MEP engineer with ten years of experience. Currently, I manage the HVAC and fire fighting works on a two-hundred-bed hospital."', '"أنا مهندس MEP لديّ عشر سنوات من الخبرة. أدير حالياً أعمال التكييف ومكافحة الحريق في مستشفى سعته مئتا سرير."'],
        ['H', 'That sounds strong. What about technical questions?', 'يبدو هذا قوياً. وماذا عن الأسئلة الفنية؟'],
        ['G', 'Use real examples from your projects. Explain the problem, what you did, and the result. Numbers help a lot.', 'استخدم أمثلة حقيقية من مشاريعك. اشرح المشكلة، وما فعلته، والنتيجة. الأرقام تساعد كثيراً.'],
        ['H', 'What if they ask about a weakness?', 'وماذا لو سألوا عن نقطة ضعف؟'],
        ['G', 'Be honest, and show how you are improving. For example: "My English presentations were weak, so now I practice every day."', 'كن صادقاً، ووضّح كيف تتحسن. مثلاً: "كانت عروضي التقديمية بالإنجليزية ضعيفة، لذلك أتدرّب الآن كل يوم."'],
        ['H', 'Any final tip?', 'هل من نصيحة أخيرة؟'],
        ['G', 'Always prepare one or two questions for them, like: "What are the biggest challenges on this project?" It shows real interest.', 'حضّر دائماً سؤالاً أو سؤالين لهم، مثل: "ما أكبر التحديات في هذا المشروع؟" هذا يُظهر اهتماماً حقيقياً.'],
        ['H', 'Thank you, Rania. And good luck to everyone in their next interview!', 'شكراً يا رانيا. وبالتوفيق للجميع في مقابلتهم القادمة!']
      ],
      words: ['current role', 'experience', 'weakness', 'challenge', 'result'],
      q: [
        ['How should you start "Tell me about yourself"?', ['With your university', 'With your current role and best project', 'With your hobbies'], 1],
        ['What helps a lot when you answer technical questions?', ['Numbers and real examples', 'Long stories', 'Speaking fast'], 0],
        ['What should you prepare at the end?', ['A question for them', 'Your salary slip', 'A joke'], 0]
      ]
    }
  ]
};
