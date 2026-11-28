/* ============================================================
   MEP Plus 2 — more trade terms, three new sets and MEP site dialogues.
   Adds to window.CONTENT (VOCAB_SETS, ALL_WORDS, DIALOGUES, MEP_PLUS_SETS),
   window.PRON_AR (Arabic-script pronunciation) and window.EX_AR (example translations).
   Loaded after mep-plus.js, before app.js.
   ============================================================ */
(function () {
  const C = window.CONTENT; if (!C) return;
  const PA = window.PRON_AR = window.PRON_AR || {};
  const EX = window.EX_AR = window.EX_AR || {};

  // [en, ar, definition, example, Arabic pronunciation, Arabic example]
  const MORE = {
    hvac: { level: 'B1', words: [
      ['cooling coil', 'ملف التبريد', 'coil inside an AHU or FCU where chilled water cools the air', 'The cooling coil is dirty and needs cleaning.', 'كولِنْج كويْل', 'ملف التبريد متسخ ومحتاج تنظيف.'],
      ['air filter', 'فلتر الهواء', 'removes dust from the air before it enters the unit', 'Replace the air filters before air balancing.', 'إير فِلْتَر', 'غيّر فلاتر الهواء قبل موازنة الهواء.'],
      ['plenum', 'البلينوم / فراغ الهواء', 'box or ceiling space that collects and distributes air', 'The return air plenum is above the false ceiling.', 'پْليْنَم', 'بلينوم الهواء الراجع فوق السقف المعلق.'],
      ['flexible duct', 'دكت مرن', 'bendable duct that connects the main duct to a diffuser', 'Keep the flexible duct shorter than 1.5 metres.', 'فْلِكْسِبِل دَكْت', 'خلي الدكت المرن أقصر من متر ونص.'],
      ['volume control damper (VCD)', 'دامبر التحكم في الكمية', 'damper used to adjust the airflow in a branch', 'Install a VCD on every branch duct.', 'ڤوليوم كونْتْرول دامْپَر', 'ركّب دامبر تحكم على كل فرع دكت.'],
      ['energy recovery unit (ERU)', 'وحدة استرجاع الطاقة', 'unit that pre-cools fresh air using the exhaust air', 'The ERU on the roof reduces the cooling load.', 'إنَرْجي ريكَڤَري يونِت', 'وحدة استرجاع الطاقة على السطح بتقلل حمل التبريد.'],
      ['kitchen hood', 'هود المطبخ', 'canopy that extracts hot, greasy air from cooking', 'The kitchen hood exhaust needs a grease duct.', 'كِتْشِن هود', 'شفط هود المطبخ محتاج دكت دهون.'],
      ['package unit', 'وحدة باكيدج', 'all-in-one air conditioning unit, usually on the roof', 'The package units will be lifted by crane on Friday.', 'پاكِدْج يونِت', 'وحدات الباكيدج هتترفع بالونش يوم الجمعة.'],
      ['duct leakage test', 'اختبار تسريب الدكت', 'test that measures air leaking from a duct section', 'The duct leakage test passed at 2% leakage.', 'دَكْت ليكِدْج تِسْت', 'اختبار تسريب الدكت نجح بنسبة تسريب 2%.'],
      ['two-way valve', 'محبس ثنائي الاتجاه', 'motorised valve that controls chilled water flow to a coil', 'The two-way valve opens when the room gets warm.', 'تو-وِيْ ڤالْڤ', 'المحبس الثنائي بيفتح لما الأوضة تسخن.']
    ] },
    fire: { level: 'B1', words: [
      ['sidewall sprinkler', 'رشاش جانبي', 'sprinkler installed on a wall, spraying sideways', 'Use sidewall sprinklers in the hotel rooms.', 'سايْد-وول سْپْرِنْكْلَر', 'استخدم رشاشات جانبية في غرف الفندق.'],
      ['wet riser', 'رايزر مملوء', 'fire pipe that is always full of water under pressure', 'The wet riser serves floors 1 to 12.', 'وِت رايْزَر', 'الرايزر المملوء بيغذي الأدوار من 1 لـ 12.'],
      ['dry riser', 'رايزر جاف', 'empty fire pipe that the fire brigade fills when needed', 'The dry riser inlet is next to the main entrance.', 'دْراي رايْزَر', 'مدخل الرايزر الجاف جنب المدخل الرئيسي.'],
      ['deluge system', 'نظام الغمر', 'system with open heads that discharge water all at once', 'The transformer area is protected by a deluge system.', 'دِلْيوج سِسْتِم', 'منطقة المحولات محمية بنظام غمر.'],
      ['pre-action system', 'نظام التشغيل المسبق', 'dry sprinkler system that fills only after a detector activates', 'The server room has a pre-action system.', 'پْري-آكْشَن سِسْتِم', 'غرفة السيرفرات فيها نظام تشغيل مسبق.'],
      ['beam detector', 'كاشف شعاعي', 'smoke detector using a light beam across a large space', 'Install beam detectors in the warehouse.', 'بيم دِتِكْتَر', 'ركّب كواشف شعاعية في المخزن.'],
      ['addressable system', 'نظام معنون', 'fire alarm where each device has its own address', 'The addressable system shows the exact detector in alarm.', 'أدْرِسَبِل سِسْتِم', 'النظام المعنون بيوضح الكاشف بالظبط اللي عامل إنذار.'],
      ['fire extinguisher', 'طفاية حريق', 'portable device to put out a small fire', 'Check that every fire extinguisher has a valid tag.', 'فايَر إكْسْتِنْجْوِشَر', 'اتأكد إن كل طفاية عليها بطاقة سارية.'],
      ['inspector\'s test valve', 'محبس اختبار المفتش', 'valve used to simulate one sprinkler flowing', 'Open the inspector\'s test valve to test the flow switch.', 'إنْسْپِكْتَرز تِسْت ڤالْڤ', 'افتح محبس اختبار المفتش علشان تختبر حساس التدفق.'],
      ['design density', 'كثافة التصميم', 'water required per square metre of floor (mm/min)', 'The design density for this hazard is 8.1 mm/min.', 'دِزايْن دِنْسِتي', 'كثافة التصميم للخطورة دي 8.1 مم/دقيقة.']
    ] },
    plumbing: { level: 'B1', words: [
      ['ball valve', 'محبس كرة', 'quarter-turn valve with a ball inside', 'Install a ball valve before each water heater.', 'بول ڤالْڤ', 'ركّب محبس كرة قبل كل سخان.'],
      ['water meter', 'عداد المياه', 'device that measures water consumption', 'The water meter must be accessible for reading.', 'ووتَر ميتَر', 'عداد المياه لازم يكون سهل الوصول له للقراءة.'],
      ['expansion vessel', 'خزان تمدد', 'small tank that absorbs pressure changes in hot water', 'The expansion vessel prevents pressure from rising too much.', 'إكْسْپانْشَن ڤِسِل', 'خزان التمدد بيمنع الضغط إنه يعلى أوي.'],
      ['storm water drainage', 'صرف مياه الأمطار', 'pipes that carry rain water away from the building', 'Storm water drainage is separate from the sewer.', 'سْتورْم ووتَر دْريْنِدْج', 'صرف الأمطار منفصل عن الصرف الصحي.'],
      ['roof drain', 'صفاية سطح', 'drain that collects rain water on the roof', 'Protect the roof drains during the waterproofing works.', 'روف دْريْن', 'احمي صفايات السطح أثناء أعمال العزل.'],
      ['sump pump', 'طلمبة بيارة', 'pump that removes water collected in a pit', 'The sump pump starts automatically at high level.', 'سَمْپ پَمْپ', 'طلمبة البيارة بتشتغل أوتوماتيك عند المنسوب العالي.'],
      ['inspection chamber', 'غرفة تفتيش', 'small chamber giving access to underground drainage', 'Raise the inspection chamber cover to finished level.', 'إنْسْپِكْشَن تْشيْمْبَر', 'ارفع غطا غرفة التفتيش لمنسوب التشطيب.'],
      ['backflow preventer', 'مانع الارتداد', 'device that stops dirty water flowing back into clean water', 'A backflow preventer is required on the irrigation line.', 'باك-فْلو پْرِڤِنْتَر', 'مانع الارتداد مطلوب على خط الري.'],
      ['thermostatic mixing valve', 'محبس خلط حراري', 'valve that mixes hot and cold water to a safe temperature', 'Thermostatic mixing valves are required in the hospital.', 'ثِرْموسْتاتِك مِكْسِنْج ڤالْڤ', 'محابس الخلط الحراري مطلوبة في المستشفى.'],
      ['water hammer arrestor', 'مانع الطرق المائي', 'device that absorbs the shock when a valve closes quickly', 'Add a water hammer arrestor near the flush valves.', 'ووتَر هامَر أرِسْتَر', 'ضيف مانع طرق مائي جنب محابس الفلاش.']
    ] },
    electrical: { level: 'B1', words: [
      ['residual current device (RCD)', 'قاطع التسريب الأرضي', 'breaker that trips when current leaks to earth', 'Socket circuits in wet areas need an RCD.', 'رِزِدْيوال كَرَنْت دِڤايْس', 'دوائر البرايز في الأماكن المبلولة محتاجة قاطع تسريب.'],
      ['isolator', 'فاصل / عازل', 'switch used to disconnect equipment safely for maintenance', 'Install a local isolator next to each AC unit.', 'آيْسوليْتَر', 'ركّب فاصل جنب كل وحدة تكييف.'],
      ['motor control center (MCC)', 'مركز التحكم في المحركات', 'panel that feeds and controls many motors', 'The pumps are fed from the MCC in the plant room.', 'موتَر كونْتْرول سِنْتَر', 'الطلمبات متغذية من مركز التحكم في غرفة المعدات.'],
      ['contactor', 'كونتاكتور', 'electrically controlled switch for starting motors', 'The contactor coil is burnt and must be replaced.', 'كونْتاكْتَر', 'ملف الكونتاكتور محروق ولازم يتغير.'],
      ['cable gland', 'جلاند الكابل', 'fitting that fixes and seals a cable entering a panel', 'Use the correct size of cable gland for each cable.', 'كيْبِل جْلانْد', 'استخدم مقاس الجلاند الصح لكل كابل.'],
      ['cable schedule', 'جدول الكابلات', 'list of all cables with size, length and route', 'Update the cable schedule after the design change.', 'كيْبِل سْكِجول', 'حدّث جدول الكابلات بعد تغيير التصميم.'],
      ['earth pit', 'بئر الأرضي', 'pit with an electrode that connects the system to earth', 'The earth pit resistance must be below 1 ohm.', 'إرْث پِت', 'مقاومة بئر الأرضي لازم تكون أقل من 1 أوم.'],
      ['ring main unit (RMU)', 'وحدة الحلقة الرئيسية', 'medium-voltage switchgear feeding the transformer', 'The utility company will energise the RMU next week.', 'رِنْج مِيْن يونِت', 'شركة الكهربا هتكهرب وحدة الحلقة الأسبوع الجاي.'],
      ['power factor correction', 'تحسين معامل القدرة', 'capacitors that reduce wasted (reactive) power', 'The power factor correction panel improves PF to 0.95.', 'پاوَر فاكْتَر كورِكْشَن', 'لوحة تحسين معامل القدرة بترفعه لـ 0.95.'],
      ['tripping', 'فصل القاطع', 'when a breaker switches off automatically because of a fault', 'The breaker keeps tripping when the chiller starts.', 'تْرِپِنْج', 'القاطع بيفصل كل ما التشيلر يشتغل.']
    ] }
  };

  const NEW_SETS = [
    { id: 'elv', title: 'Low Current (ELV)', ar: 'التيار الخفيف', level: 'B1', words: [
      ['ELV (extra-low voltage)', 'التيار الخفيف', 'systems like CCTV, data, access control and fire alarm', 'The ELV contractor will start containment next week.', 'إي إل ڤي', 'مقاول التيار الخفيف هيبدأ المسارات الأسبوع الجاي.'],
      ['CCTV', 'كاميرات المراقبة', 'closed-circuit television: security cameras', 'Add two CCTV cameras at the car park entrance.', 'سي سي تي ڤي', 'ضيف كاميرتين مراقبة عند مدخل الجراج.'],
      ['IP camera', 'كاميرا شبكية', 'camera that sends video over the data network', 'Each IP camera is powered through the network cable (PoE).', 'آي پي كامِرا', 'كل كاميرا شبكية بتاخد كهربا من كابل الشبكة.'],
      ['NVR (network video recorder)', 'جهاز تسجيل الفيديو', 'device that records the video from IP cameras', 'The NVR stores 30 days of recordings.', 'إن ڤي آر', 'جهاز التسجيل بيخزن تسجيلات 30 يوم.'],
      ['access control', 'التحكم في الدخول', 'system that controls who can open which doors', 'Access control is required on all IT room doors.', 'آكْسِس كونْتْرول', 'التحكم في الدخول مطلوب على كل أبواب غرف الـ IT.'],
      ['card reader', 'قارئ الكروت', 'device that reads an access card to open a door', 'Mount the card reader 1.2 m above the floor.', 'كارْد ريدَر', 'ركّب قارئ الكروت على ارتفاع 1.2 متر من الأرض.'],
      ['magnetic lock', 'قفل مغناطيسي', 'lock held closed by an electromagnet', 'The magnetic locks must release when the fire alarm activates.', 'ماجْنِتِك لوك', 'الأقفال المغناطيسية لازم تفتح لما إنذار الحريق يشتغل.'],
      ['structured cabling', 'الكابلات المنظمة', 'standard data and voice cabling system for a building', 'The structured cabling uses Cat 6A cables.', 'سْتْراكْتْشَرْد كيْبْلِنْج', 'الكابلات المنظمة بتستخدم كابلات Cat 6A.'],
      ['data outlet', 'مخرج بيانات', 'wall socket for a network cable', 'Each workstation needs two data outlets.', 'دِيْتا أوتْلِت', 'كل مكتب محتاج مخرجين بيانات.'],
      ['patch panel', 'باتش بانل', 'panel in the rack where all data cables are terminated', 'Label every port on the patch panel.', 'پاتْش پانِل', 'اكتب ليبل على كل منفذ في الباتش بانل.'],
      ['network rack', 'كابينة الشبكة', 'metal cabinet that holds network equipment', 'The network rack needs a dedicated socket and earthing.', 'نِتْوِرْك راك', 'كابينة الشبكة محتاجة بريزة مخصوصة وأرضي.'],
      ['fiber optic cable', 'كابل ألياف ضوئية', 'cable that carries data as light over long distances', 'A fiber optic cable connects the two buildings.', 'فايْبَر أوپْتِك كيْبِل', 'كابل ألياف ضوئية بيربط المبنيين.'],
      ['public address (PA) system', 'نظام الإذاعة الداخلية', 'speakers for announcements and evacuation messages', 'The PA system broadcasts the evacuation message.', 'پَبْلِك أدْرِس سِسْتِم', 'نظام الإذاعة بيذيع رسالة الإخلاء.'],
      ['nurse call system', 'نظام نداء الممرضات', 'system patients use to call a nurse in a hospital', 'Test the nurse call system in every patient room.', 'نِرْس كول سِسْتِم', 'اختبر نظام نداء الممرضات في كل أوضة مريض.'],
      ['intercom', 'إنتركم', 'two-way speaking device at doors or between rooms', 'Visitors use the intercom at the main gate.', 'إنْتَرْكوم', 'الزوار بيستخدموا الإنتركم عند البوابة الرئيسية.']
    ] },
    { id: 'bim', title: 'Drawings & BIM Coordination', ar: 'الرسومات والتنسيق BIM', level: 'B2', words: [
      ['BIM model', 'نموذج BIM', '3D digital model of the building with all its systems', 'Update the BIM model before the coordination meeting.', 'بِم موديل', 'حدّث نموذج BIM قبل اجتماع التنسيق.'],
      ['clash detection', 'كشف التعارضات', 'checking the model automatically for elements that collide', 'Clash detection found 120 clashes between ducts and beams.', 'كْلاش دِتِكْشَن', 'كشف التعارضات لقى 120 تعارض بين الدكت والكمرات.'],
      ['level of development (LOD)', 'مستوى التطوير', 'how detailed and reliable a model element is', 'The contract requires LOD 400 for MEP elements.', 'لِڤِل أوڤ دِڤِلوپْمِنْت', 'العقد بيطلب مستوى تطوير 400 لعناصر الـ MEP.'],
      ['reflected ceiling plan (RCP)', 'مخطط السقف المنعكس', 'drawing of the ceiling showing lights, diffusers and detectors', 'Check the sprinkler positions on the RCP.', 'رِفْلِكْتِد سيلِنْج پْلان', 'راجع أماكن الرشاشات على مخطط السقف.'],
      ['combined services drawing (CSD)', 'رسمة الخدمات المجمعة', 'drawing showing all MEP services together in one area', 'Submit the CSD for the corridor ceiling.', 'كومْبايْنْد سِرْڤِسِز دْروينْج', 'قدّم رسمة الخدمات المجمعة لسقف الطرقة.'],
      ['builder\'s work drawing (BWD)', 'رسمة الأعمال المدنية', 'drawing showing openings and sleeves needed in walls and slabs', 'Issue the BWD before the slab is cast.', 'بيلْدَرز وِرْك دْروينْج', 'طلّع رسمة الفتحات قبل صب البلاطة.'],
      ['section', 'قطاع', 'drawing that shows a vertical cut through the building', 'Add a section through the corridor to show the levels.', 'سِكْشَن', 'ضيف قطاع في الطرقة يوضح المناسيب.'],
      ['elevation', 'واجهة', 'drawing of a wall or face seen from the front', 'The riser elevation shows all the valves.', 'إليڤيْشَن', 'واجهة الرايزر بتوضح كل المحابس.'],
      ['detail', 'تفصيلة', 'large-scale drawing of one small part', 'Refer to detail 5 for the pipe support.', 'ديتيْل', 'ارجع للتفصيلة 5 بخصوص دعامة الماسورة.'],
      ['legend', 'مفتاح الرموز', 'table explaining the symbols on a drawing', 'The legend is missing the new symbol for smoke dampers.', 'لِجِنْد', 'مفتاح الرموز ناقصه الرمز الجديد لدامبرات الدخان.'],
      ['title block', 'جدول البيانات', 'box on a drawing with the project name, number and revision', 'Check the revision in the title block.', 'تايْتِل بْلوك', 'راجع رقم المراجعة في جدول البيانات.'],
      ['revision cloud', 'سحابة التعديل', 'cloud shape around the part of a drawing that changed', 'Show every change inside a revision cloud.', 'رِڤيجَن كْلاوْد', 'وضّح كل تعديل جوه سحابة تعديل.'],
      ['issued for construction (IFC)', 'معتمد للتنفيذ', 'drawing status meaning it can be used to build', 'Do not install anything from drawings that are not IFC.', 'إيشود فور كَنْسْتْراكْشَن', 'متركّبش أي حاجة من رسومات مش معتمدة للتنفيذ.'],
      ['redline markup', 'تعليقات بالأحمر', 'changes marked by hand in red on a drawing', 'Send me the redline markups from site.', 'رِد-لايْن ماركْ-أپ', 'ابعتلي التعليقات الحمرا من الموقع.'],
      ['ceiling void', 'فراغ السقف', 'space between the slab and the false ceiling', 'The ceiling void is only 450 mm here.', 'سيلِنْج ڤويْد', 'فراغ السقف هنا 450 مم بس.']
    ] },
    { id: 'fm', title: 'Maintenance & Facility Management', ar: 'الصيانة وإدارة المرافق', level: 'B1', words: [
      ['preventive maintenance (PPM)', 'الصيانة الوقائية', 'planned maintenance done before equipment fails', 'The PPM schedule includes monthly filter cleaning.', 'پْرِڤِنْتِڤ مِيْنْتِنَنْس', 'جدول الصيانة الوقائية فيه تنظيف فلاتر شهري.'],
      ['corrective maintenance', 'الصيانة التصحيحية', 'repair work done after something breaks', 'Corrective maintenance took most of the week.', 'كورِكْتِڤ مِيْنْتِنَنْس', 'الصيانة التصحيحية خدت معظم الأسبوع.'],
      ['breakdown', 'عطل / توقف', 'sudden failure of equipment', 'The chiller breakdown stopped cooling in Block A.', 'بْريْك-داوْن', 'عطل التشيلر وقّف التبريد في المبنى A.'],
      ['work order', 'أمر شغل', 'document that tells a technician what job to do', 'Raise a work order for the leaking valve.', 'وِرْك أورْدَر', 'اعمل أمر شغل للمحبس اللي بيسرب.'],
      ['CMMS', 'نظام إدارة الصيانة', 'computer system that manages maintenance work and assets', 'All work orders are recorded in the CMMS.', 'سي إم إم إس', 'كل أوامر الشغل متسجلة في نظام إدارة الصيانة.'],
      ['spare parts', 'قطع الغيار', 'parts kept in store to replace broken ones', 'Keep spare belts for all the AHUs.', 'سْپير پارْتْس', 'خلي سيور احتياطي لكل وحدات مناولة الهواء.'],
      ['downtime', 'وقت التوقف', 'time when equipment is not working', 'We must keep the downtime below two hours.', 'داوْن-تايْم', 'لازم نخلي وقت التوقف أقل من ساعتين.'],
      ['vibration', 'اهتزاز', 'shaking of a machine, often a sign of a problem', 'High vibration on the pump means the bearing is worn.', 'ڤايْبْريْشَن', 'الاهتزاز العالي في الطلمبة معناه إن البلية بايظة.'],
      ['bearing', 'رولمان بلي', 'part that lets a shaft turn smoothly', 'Replace the motor bearings during the shutdown.', 'بيرِنْج', 'غيّر رولمان بلي الموتور أثناء التوقف.'],
      ['lubrication', 'تشحيم', 'adding grease or oil to reduce friction', 'Lubrication is done every three months.', 'لوبْريكيْشَن', 'التشحيم بيتعمل كل تلات شهور.'],
      ['overhaul', 'عمرة', 'complete check and repair of a machine', 'The generator needs an overhaul after 10,000 hours.', 'أوڤَرْهول', 'المولد محتاج عمرة بعد 10,000 ساعة.'],
      ['warranty', 'الضمان', 'promise by the supplier to repair defects for a period', 'The pumps are still under warranty.', 'وورَنْتي', 'الطلمبات لسه تحت الضمان.'],
      ['call-out', 'استدعاء طارئ', 'request for a technician to come urgently', 'We had three call-outs last night.', 'كول-أوت', 'كان عندنا تلات استدعاءات طارئة امبارح بالليل.'],
      ['asset register', 'سجل الأصول', 'list of all equipment with its details and location', 'Add the new pumps to the asset register.', 'آسِت رِجِسْتَر', 'ضيف الطلمبات الجديدة لسجل الأصول.'],
      ['service level agreement (SLA)', 'اتفاقية مستوى الخدمة', 'agreed response and repair times in a maintenance contract', 'The SLA requires a response within four hours.', 'سِرْڤِس لِڤِل أجْريمِنْت', 'اتفاقية الخدمة بتطلب استجابة خلال 4 ساعات.']
    ] }
  ];

  const toWord = (w, set, level) => ({ en: w[0], ar: w[1], def: w[2], ex: w[3], syn: '', ant: '', set, level });
  const learn = w => { if (!PA[w[0]]) PA[w[0]] = w[4]; if (!EX[w[0]]) EX[w[0]] = w[5]; };
  const all = Array.isArray(C.ALL_WORDS) ? C.ALL_WORDS : null;

  Object.entries(MORE).forEach(([id, x]) => {
    const set = C.VOCAB_SETS.find(s => s.id === id); if (!set) return;
    x.words.forEach(w => {
      if (set.words.some(e => e.en === w[0])) return;
      const word = toWord(w, id, x.level); set.words.push(word); if (all) all.push(word); learn(w);
    });
  });
  C.MEP_PLUS_SETS = C.MEP_PLUS_SETS || [];
  NEW_SETS.forEach(s => {
    if (C.VOCAB_SETS.some(x => x.id === s.id)) return;
    const words = s.words.map(w => { learn(w); return toWord(w, s.id, s.level); });
    C.VOCAB_SETS.push({ id: s.id, title: s.title, ar: s.ar, level: s.level, words });
    if (all) all.push(...words);
    C.MEP_PLUS_SETS.push(s.id);
  });

  /* ---------- MEP site dialogues (listening, Shadowing, tutor topics) ---------- */
  const DIALOGUES = [
    { id: 'mep-clash', level: 'B1', title: 'Solving a clash on site', ar: 'حل تعارض في الموقع', role: 'a site engineer from the HVAC subcontractor discussing a clash with the MEP engineer', lines: [
      ['A', 'Mohamed, we have a problem in the corridor on Level 3.', 'يا محمد، عندنا مشكلة في الطرقة في الدور التالت.'],
      ['B', 'What kind of problem?', 'مشكلة من أي نوع؟'],
      ['A', 'The main duct clashes with the sprinkler pipe. There isn\'t enough space for both.', 'الدكت الرئيسي متعارض مع ماسورة الرشاشات. مفيش مكان كفاية للاتنين.'],
      ['B', 'How much space do we have above the ceiling?', 'عندنا مكان قد إيه فوق السقف؟'],
      ['A', 'About 450 millimetres, and the duct is 400 deep.', 'حوالي 450 ملي، والدكت عمقه 400.'],
      ['B', 'OK. Can we change the duct to 800 by 300 and keep the same area?', 'تمام. ممكن نغيّر الدكت لـ 800 في 300 ونحافظ على نفس المساحة؟'],
      ['A', 'Yes, that should work. The sprinkler pipe can pass under the beam.', 'أيوه، ده ممكن ينفع. ماسورة الرشاشات تقدر تعدّي تحت الكمرة.'],
      ['B', 'Good. Please mark it on the drawing and I\'ll send an RFI to the consultant today.', 'كويس. علّم عليها في الرسمة، وأنا هبعت RFI للاستشاري النهارده.'],
      ['A', 'Should we stop work in that area until we get a reply?', 'نوقف الشغل في المنطقة دي لحد ما يجيلنا رد؟'],
      ['B', 'Yes, only in that corridor. Continue everywhere else.', 'أيوه، في الطرقة دي بس. كمّلوا في أي مكان تاني.']
    ] },
    { id: 'mep-inspection', level: 'B1', title: 'Inspection with the consultant', ar: 'استلام مع الاستشاري', role: 'a consultant inspector checking chilled water pipes before insulation', lines: [
      ['A', 'Good morning. I\'m here for the WIR on the chilled water pipes.', 'صباح الخير. أنا هنا علشان طلب استلام مواسير المياه المبردة.'],
      ['B', 'Good morning, Eng. Omar. Everything is ready. Here is the test sheet.', 'صباح الخير يا باشمهندس عمر. كل حاجة جاهزة. ده نموذج الاختبار.'],
      ['A', 'Was the pressure test done according to the ITP?', 'اختبار الضغط اتعمل حسب خطة الفحص؟'],
      ['B', 'Yes, at 15 bar for two hours, with no pressure drop.', 'أيوه، على 15 بار لمدة ساعتين، ومن غير أي هبوط في الضغط.'],
      ['A', 'Is the pressure gauge calibrated?', 'عداد الضغط متعاير؟'],
      ['B', 'Yes. The calibration certificate is attached.', 'أيوه. شهادة المعايرة مرفقة.'],
      ['A', 'These two supports are too far apart. The spacing should be 2.5 metres.', 'الدعامتين دول بعاد عن بعض أوي. المسافة المفروض تكون 2.5 متر.'],
      ['B', 'You\'re right. We will add one more support today.', 'عندك حق. هنضيف دعامة كمان النهارده.'],
      ['A', 'OK. I\'ll approve it as noted. You can start insulation after the extra support is fixed.', 'تمام. هعتمده بملاحظات. تقدر تبدأ العزل بعد ما الدعامة الزيادة تتركب.'],
      ['B', 'Thank you. I\'ll send you a photo when it\'s done.', 'شكراً. هبعتلك صورة لما تخلص.']
    ] },
    { id: 'mep-delay', level: 'B2', title: 'Explaining a delay to the project manager', ar: 'شرح تأخير لمدير المشروع', role: 'a project manager asking why the MEP works are behind schedule', lines: [
      ['A', 'The lookahead shows MEP is two weeks behind on Level 5. What happened?', 'جدول الأسابيع الجاية بيوضح إن الـ MEP متأخر أسبوعين في الدور الخامس. إيه اللي حصل؟'],
      ['B', 'There are two main reasons. First, the fan coil units arrived late.', 'فيه سببين رئيسيين. الأول، وحدات الفان كويل وصلت متأخرة.'],
      ['A', 'How late?', 'متأخرة قد إيه؟'],
      ['B', 'Ten days. They were a long-lead item, and the supplier had a problem with shipping.', 'عشر أيام. كانت من البنود طويلة التوريد، والمورّد كان عنده مشكلة في الشحن.'],
      ['A', 'And the second reason?', 'والسبب التاني؟'],
      ['B', 'We are still waiting for the consultant\'s reply to our RFI about the ceiling levels.', 'إحنا لسه مستنيين رد الاستشاري على الـ RFI بتاعنا بخصوص مناسيب السقف.'],
      ['A', 'Can we recover the time?', 'نقدر نعوّض الوقت؟'],
      ['B', 'Yes, if we add a second shift for two weeks. I\'ve prepared a recovery plan.', 'أيوه، لو زودنا وردية تانية لمدة أسبوعين. أنا جهزت خطة تعويض.'],
      ['A', 'Good. Send it to me today, and copy the planning team.', 'كويس. ابعتهالي النهارده، وحط فريق التخطيط في النسخة.'],
      ['B', 'Sure. I\'ll also send a delay notice for the RFI, to protect our position.', 'أكيد. وهبعت كمان إخطار تأخير بخصوص الـ RFI علشان نحمي موقفنا.']
    ] },
    { id: 'mep-startup', level: 'B2', title: 'Call with the chiller supplier', ar: 'مكالمة مع مورّد التشيلر', role: 'a chiller supplier\'s service engineer on the phone, planning the start-up', lines: [
      ['A', 'Hello, this is Mark from the chiller supplier. I\'m calling about the start-up.', 'ألو، أنا مارك من مورّد التشيلر. بتصل بخصوص التشغيل.'],
      ['B', 'Hi Mark. We would like to do it next Tuesday. Is that possible?', 'أهلاً يا مارك. عايزين نعمله الثلاثاء الجاي. ينفع؟'],
      ['A', 'Tuesday is fine. But are all the pre-commissioning checks complete?', 'الثلاثاء مناسب. بس كل فحوصات ما قبل التشغيل خلصت؟'],
      ['B', 'Almost. The system is flushed and filled. We are finishing the power cables now.', 'تقريباً. الشبكة اتغسلت واتملت. وبنخلّص كابلات الكهربا دلوقتي.'],
      ['A', 'Please make sure the flow switch is installed and wired.', 'من فضلك اتأكد إن حساس التدفق متركب ومتوصل.'],
      ['B', 'Yes, it is. Do you need anything else from our side?', 'أيوه، متركب. محتاج أي حاجة تانية من ناحيتنا؟'],
      ['A', 'Two technicians, a stable power supply and full load if possible.', 'فنيين اتنين، وكهربا مستقرة، وحمل كامل لو أمكن.'],
      ['B', 'Full load may be difficult because the building is not occupied yet.', 'الحمل الكامل ممكن يكون صعب علشان المبنى لسه مفيهوش ناس.'],
      ['A', 'No problem. We\'ll do the start-up now and the performance test later.', 'مفيش مشكلة. هنعمل التشغيل دلوقتي واختبار الأداء بعدين.'],
      ['B', 'Perfect. I\'ll send you a confirmation email with the site address.', 'تمام جداً. هبعتلك إيميل تأكيد فيه عنوان الموقع.']
    ] },
    { id: 'mep-safety', level: 'B1', title: 'Stopping unsafe work', ar: 'إيقاف شغل غير آمن', role: 'a foreman whose team is working at height without the right permit', lines: [
      ['A', 'Stop, please. Who is working on this scaffold?', 'استنوا من فضلكم. مين شغال على السقالة دي؟'],
      ['B', 'My team. We are installing the cable tray.', 'فريقي. بنركّب حامل الكابلات.'],
      ['A', 'The scaffold has a red tag. It is not safe to use.', 'السقالة عليها بطاقة حمرا. مش آمنة للاستخدام.'],
      ['B', 'Sorry, I didn\'t notice. The green one is on the other side.', 'آسف، ماخدتش بالي. السقالة الخضرا في الناحية التانية.'],
      ['A', 'Also, I don\'t see a permit to work for working at height.', 'وكمان، مش شايف تصريح عمل للعمل على ارتفاع.'],
      ['B', 'The supervisor has it in the site office.', 'المشرف معاه التصريح في مكتب الموقع.'],
      ['A', 'The permit must be at the work area. Please bring it here.', 'التصريح لازم يكون في مكان الشغل. هاته هنا من فضلك.'],
      ['B', 'OK. We will move to the safe scaffold and bring the permit.', 'تمام. هننقل على السقالة الآمنة ونجيب التصريح.'],
      ['A', 'Thank you. And everyone must wear a harness above 1.8 metres.', 'شكراً. وكل الناس لازم تلبس حزام أمان فوق 1.8 متر.']
    ] },
    { id: 'mep-handover', level: 'B2', title: 'Handover meeting with the client', ar: 'اجتماع التسليم مع العميل', role: 'the client\'s facility manager receiving the MEP systems at handover', lines: [
      ['A', 'Before we accept the building, I need to know the status of the MEP systems.', 'قبل ما نستلم المبنى، محتاج أعرف حالة أنظمة الـ MEP.'],
      ['B', 'All systems are tested and commissioned. The integrated systems test passed last week.', 'كل الأنظمة اتختبرت واتشغلت. الاختبار المتكامل نجح الأسبوع اللي فات.'],
      ['A', 'Are there any open snags?', 'فيه أي ملاحظات لسه مفتوحة؟'],
      ['B', 'Twelve minor snags, mostly painting and labels. We will close them within two weeks.', 'اتناشر ملاحظة بسيطة، معظمها دهانات وليبلات. هنقفلها خلال أسبوعين.'],
      ['A', 'What about the O&M manuals and as-built drawings?', 'وكتيبات التشغيل والصيانة والرسومات النهائية؟'],
      ['B', 'The O&M manuals are submitted. The as-built drawings will be ready by the end of the month.', 'كتيبات التشغيل اتقدمت. والرسومات النهائية هتجهز آخر الشهر.'],
      ['A', 'And training for my maintenance team?', 'والتدريب لفريق الصيانة بتاعي؟'],
      ['B', 'We planned three training sessions: HVAC, fire fighting and BMS.', 'خططنا لتلات جلسات تدريب: تكييف، ومكافحة حريق، و BMS.'],
      ['A', 'Good. Please also include the spare parts list and the warranty certificates.', 'كويس. من فضلك ضيف كمان قايمة قطع الغيار وشهادات الضمان.'],
      ['B', 'Of course. Everything will be in the handover file.', 'طبعاً. كل حاجة هتبقى في ملف التسليم.']
    ] },
    { id: 'mep-material', level: 'B1', title: 'Material delivery problem', ar: 'مشكلة في توريد المواد', role: 'a store keeper reporting a problem with a pipe delivery', lines: [
      ['A', 'Eng. Mohamed, the PPR pipes arrived, but there is a problem.', 'يا باشمهندس محمد، مواسير الـ PPR وصلت، بس فيه مشكلة.'],
      ['B', 'What\'s the problem?', 'إيه المشكلة؟'],
      ['A', 'The supplier sent PN 16, but the approved submittal says PN 20.', 'المورّد بعت PN 16، بس التقديم المعتمد بيقول PN 20.'],
      ['B', 'Don\'t accept them. Keep them separate and label them "rejected".', 'متستلمهاش. خليها لوحدها واكتب عليها "مرفوض".'],
      ['A', 'Should I sign the delivery note?', 'أمضي على إذن التسليم؟'],
      ['B', 'Sign it, but write "received for return — wrong pressure rating".', 'امضي، بس اكتب "مستلم للإرجاع — تصنيف ضغط غلط".'],
      ['A', 'OK. Will you call the supplier?', 'تمام. هتكلم المورّد؟'],
      ['B', 'Yes, I\'ll call him now and ask for the correct pipes by Thursday.', 'أيوه، هكلمه دلوقتي وأطلب المواسير الصح يوم الخميس.'],
      ['A', 'And the MIR? We planned it for tomorrow.', 'وطلب فحص المواد؟ كنا مخططينه بكرة.'],
      ['B', 'Postpone it. We will raise the MIR when the correct pipes arrive.', 'أجّله. هنقدّم طلب الفحص لما المواسير الصح توصل.']
    ] },
    { id: 'mep-complaint', level: 'B2', title: 'Client complaint: room too hot', ar: 'شكوى عميل: الأوضة حرّ', role: 'an office tenant complaining that his office is too hot', lines: [
      ['A', 'Hi, my office has been too hot for three days. It\'s 28 degrees!', 'أهلاً، مكتبي حرّ جداً من تلات أيام. الحرارة 28 درجة!'],
      ['B', 'I\'m sorry about that. Which room is it, please?', 'آسف جداً على كده. أي أوضة من فضلك؟'],
      ['A', 'Room 512, on the fifth floor.', 'أوضة 512، في الدور الخامس.'],
      ['B', 'Is the thermostat set to a low temperature?', 'الثرموستات مظبوط على درجة واطية؟'],
      ['A', 'Yes, it\'s set to 22, but nothing changes.', 'أيوه، مظبوط على 22، بس مفيش حاجة بتتغير.'],
      ['B', 'Is there any air coming out of the diffuser?', 'فيه هوا طالع من الدفيوزر؟'],
      ['A', 'Yes, but it isn\'t cold.', 'أيوه، بس مش ساقع.'],
      ['B', 'Then the two-way valve on the fan coil may be stuck. I\'ll raise a work order now.', 'يبقى غالباً المحبس الثنائي على الفان كويل علقان. هعمل أمر شغل دلوقتي.'],
      ['A', 'When will someone come?', 'حد هييجي إمتى؟'],
      ['B', 'A technician will be there within two hours. I\'ll call you when it\'s fixed.', 'فني هيكون عندك خلال ساعتين. وهكلمك لما تتصلّح.']
    ] }
  ];
  DIALOGUES.forEach(d => { if (!C.DIALOGUES.some(x => x.id === d.id)) C.DIALOGUES.push(d); });
})();
