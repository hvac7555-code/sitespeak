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
      ['cooling coil', 'ملف التبريد', 'coil inside an AHU or FCU where chilled water cools the air', 'The cooling coil is dirty and needs cleaning.', 'كولِنْج كويْل', 'ملف التبريد متسخ ويحتاج إلى تنظيف.'],
      ['air filter', 'فلتر الهواء', 'removes dust from the air before it enters the unit', 'Replace the air filters before air balancing.', 'إير فِلْتَر', 'استبدل فلاتر الهواء قبل موازنة الهواء.'],
      ['plenum', 'البلينوم / فراغ الهواء', 'box or ceiling space that collects and distributes air', 'The return air plenum is above the false ceiling.', 'پْليْنَم', 'يقع بلينوم الهواء الراجع فوق السقف المعلق.'],
      ['flexible duct', 'دكت مرن', 'bendable duct that connects the main duct to a diffuser', 'Keep the flexible duct shorter than 1.5 metres.', 'فْلِكْسِبِل دَكْت', 'اجعل الدكت المرن أقصر من متر ونصف.'],
      ['volume control damper (VCD)', 'دامبر التحكم في الكمية', 'damper used to adjust the airflow in a branch', 'Install a VCD on every branch duct.', 'ڤوليوم كونْتْرول دامْپَر', 'ركّب دامبر تحكم في الكمية (VCD) على كل دكت فرعي.'],
      ['energy recovery unit (ERU)', 'وحدة استرجاع الطاقة', 'unit that pre-cools fresh air using the exhaust air', 'The ERU on the roof reduces the cooling load.', 'إنَرْجي ريكَڤَري يونِت', 'تقلل وحدة استرجاع الطاقة الموجودة على السطح حمل التبريد.'],
      ['kitchen hood', 'هود المطبخ', 'canopy that extracts hot, greasy air from cooking', 'The kitchen hood exhaust needs a grease duct.', 'كِتْشِن هود', 'يحتاج سحب هواء هود المطبخ إلى دكت مخصص للدهون.'],
      ['package unit', 'وحدة باكيدج', 'all-in-one air conditioning unit, usually on the roof', 'The package units will be lifted by crane on Friday.', 'پاكِدْج يونِت', 'ستُرفع وحدات الباكيدج بالرافعة يوم الجمعة.'],
      ['duct leakage test', 'اختبار تسريب الدكت', 'test that measures air leaking from a duct section', 'The duct leakage test passed at 2% leakage.', 'دَكْت ليكِدْج تِسْت', 'نجح اختبار تسريب الدكت بنسبة تسريب 2%.'],
      ['two-way valve', 'محبس ثنائي الاتجاه', 'motorised valve that controls chilled water flow to a coil', 'The two-way valve opens when the room gets warm.', 'تو-وِيْ ڤالْڤ', 'يفتح المحبس الثنائي عندما ترتفع حرارة الغرفة.']
    ] },
    fire: { level: 'B1', words: [
      ['sidewall sprinkler', 'رشاش جانبي', 'sprinkler installed on a wall, spraying sideways', 'Use sidewall sprinklers in the hotel rooms.', 'سايْد-وول سْپْرِنْكْلَر', 'استخدم رشاشات جانبية في غرف الفندق.'],
      ['wet riser', 'رايزر مملوء', 'fire pipe that is always full of water under pressure', 'The wet riser serves floors 1 to 12.', 'وِت رايْزَر', 'يغذي الرايزر المملوء الطوابق من 1 إلى 12.'],
      ['dry riser', 'رايزر جاف', 'empty fire pipe that the fire brigade fills when needed', 'The dry riser inlet is next to the main entrance.', 'دْراي رايْزَر', 'مدخل الرايزر الجاف بجوار المدخل الرئيسي.'],
      ['deluge system', 'نظام الغمر', 'system with open heads that discharge water all at once', 'The transformer area is protected by a deluge system.', 'دِلْيوج سِسْتِم', 'منطقة المحولات محمية بنظام غمر.'],
      ['pre-action system', 'نظام التشغيل المسبق', 'dry sprinkler system that fills only after a detector activates', 'The server room has a pre-action system.', 'پْري-آكْشَن سِسْتِم', 'في غرفة الخوادم نظام تشغيل مسبق.'],
      ['beam detector', 'كاشف شعاعي', 'smoke detector using a light beam across a large space', 'Install beam detectors in the warehouse.', 'بيم دِتِكْتَر', 'ركّب كواشف شعاعية في المخزن.'],
      ['addressable system', 'نظام معنون', 'fire alarm where each device has its own address', 'The addressable system shows the exact detector in alarm.', 'أدْرِسَبِل سِسْتِم', 'يُظهر النظام المعنون الكاشف المحدد الذي أطلق الإنذار.'],
      ['fire extinguisher', 'طفاية حريق', 'portable device to put out a small fire', 'Check that every fire extinguisher has a valid tag.', 'فايَر إكْسْتِنْجْوِشَر', 'تأكد من أن كل طفاية حريق عليها بطاقة سارية.'],
      ['inspector\'s test valve', 'محبس اختبار المفتش', 'valve used to simulate one sprinkler flowing', 'Open the inspector\'s test valve to test the flow switch.', 'إنْسْپِكْتَرز تِسْت ڤالْڤ', 'افتح محبس اختبار المفتش لاختبار مفتاح التدفق.'],
      ['design density', 'كثافة التصميم', 'water required per square metre of floor (mm/min)', 'The design density for this hazard is 8.1 mm/min.', 'دِزايْن دِنْسِتي', 'كثافة التصميم لهذه الخطورة 8.1 مم/دقيقة.']
    ] },
    plumbing: { level: 'B1', words: [
      ['ball valve', 'محبس كرة', 'quarter-turn valve with a ball inside', 'Install a ball valve before each water heater.', 'بول ڤالْڤ', 'ركّب محبس كرة قبل كل سخان مياه.'],
      ['water meter', 'عداد المياه', 'device that measures water consumption', 'The water meter must be accessible for reading.', 'ووتَر ميتَر', 'يجب أن يكون الوصول إلى عداد المياه سهلاً لقراءته.'],
      ['expansion vessel', 'خزان تمدد', 'small tank that absorbs pressure changes in hot water', 'The expansion vessel prevents pressure from rising too much.', 'إكْسْپانْشَن ڤِسِل', 'يمنع خزان التمدد ارتفاع الضغط أكثر من اللازم.'],
      ['storm water drainage', 'صرف مياه الأمطار', 'pipes that carry rain water away from the building', 'Storm water drainage is separate from the sewer.', 'سْتورْم ووتَر دْريْنِدْج', 'صرف مياه الأمطار منفصل عن الصرف الصحي.'],
      ['roof drain', 'مصرف السطح', 'drain that collects rain water on the roof', 'Protect the roof drains during the waterproofing works.', 'روف دْريْن', 'احمِ مصارف السطح أثناء أعمال العزل المائي.'],
      ['sump pump', 'مضخة البيارة (مضخة تصريف)', 'pump that removes water collected in a pit', 'The sump pump starts automatically at high level.', 'سَمْپ پَمْپ', 'تعمل مضخة البيارة تلقائياً عند المنسوب العالي.'],
      ['inspection chamber', 'غرفة تفتيش', 'small chamber giving access to underground drainage', 'Raise the inspection chamber cover to finished level.', 'إنْسْپِكْشَن تْشيْمْبَر', 'ارفع غطاء غرفة التفتيش إلى منسوب التشطيب.'],
      ['backflow preventer', 'مانع الارتداد', 'device that stops dirty water flowing back into clean water', 'A backflow preventer is required on the irrigation line.', 'باك-فْلو پْرِڤِنْتَر', 'مانع الارتداد مطلوب على خط الري.'],
      ['thermostatic mixing valve', 'محبس خلط حراري', 'valve that mixes hot and cold water to a safe temperature', 'Thermostatic mixing valves are required in the hospital.', 'ثِرْموسْتاتِك مِكْسِنْج ڤالْڤ', 'محابس الخلط الحراري مطلوبة في المستشفى.'],
      ['water hammer arrestor', 'مانع الطرق المائي', 'device that absorbs the shock when a valve closes quickly', 'Add a water hammer arrestor near the flush valves.', 'ووتَر هامَر أرِسْتَر', 'أضف مانع طرق مائي بالقرب من محابس الفلاش.']
    ] },
    electrical: { level: 'B1', words: [
      ['residual current device (RCD)', 'قاطع التسريب الأرضي', 'breaker that trips when current leaks to earth', 'Socket circuits in wet areas need an RCD.', 'رِزِدْيوال كَرَنْت دِڤايْس', 'تحتاج دوائر المقابس في الأماكن الرطبة إلى قاطع تسريب أرضي.'],
      ['isolator', 'فاصل / عازل', 'switch used to disconnect equipment safely for maintenance', 'Install a local isolator next to each AC unit.', 'آيْسوليْتَر', 'ركّب فاصلاً محلياً بجوار كل وحدة تكييف.'],
      ['motor control center (MCC)', 'مركز التحكم في المحركات', 'panel that feeds and controls many motors', 'The pumps are fed from the MCC in the plant room.', 'موتَر كونْتْرول سِنْتَر', 'تُغذّى المضخات من مركز التحكم في المحركات (MCC) في غرفة المعدات.'],
      ['contactor', 'كونتاكتور', 'electrically controlled switch for starting motors', 'The contactor coil is burnt and must be replaced.', 'كونْتاكْتَر', 'ملف الكونتاكتور محترق ويجب استبداله.'],
      ['cable gland', 'جلاند الكابل', 'fitting that fixes and seals a cable entering a panel', 'Use the correct size of cable gland for each cable.', 'كيْبِل جْلانْد', 'استخدم المقاس الصحيح للجلاند لكل كابل.'],
      ['cable schedule', 'جدول الكابلات', 'list of all cables with size, length and route', 'Update the cable schedule after the design change.', 'كيْبِل سْكِجول', 'حدّث جدول الكابلات بعد تغيير التصميم.'],
      ['earth pit', 'بئر التأريض', 'pit with an electrode that connects the system to earth', 'The earth pit resistance must be below 1 ohm.', 'إرْث پِت', 'يجب أن تكون مقاومة بئر التأريض أقل من 1 أوم.'],
      ['ring main unit (RMU)', 'وحدة الحلقة الرئيسية', 'medium-voltage switchgear feeding the transformer', 'The utility company will energise the RMU next week.', 'رِنْج مِيْن يونِت', 'ستقوم شركة الكهرباء بتوصيل التيار إلى وحدة الحلقة الرئيسية الأسبوع المقبل.'],
      ['power factor correction', 'تحسين معامل القدرة', 'capacitors that reduce wasted (reactive) power', 'The power factor correction panel improves PF to 0.95.', 'پاوَر فاكْتَر كورِكْشَن', 'ترفع لوحة تحسين معامل القدرة المعاملَ إلى 0.95.'],
      ['tripping', 'فصل القاطع', 'when a breaker switches off automatically because of a fault', 'The breaker keeps tripping when the chiller starts.', 'تْرِپِنْج', 'يفصل القاطع باستمرار كلما بدأ التشيلر العمل.']
    ] }
  };

  const NEW_SETS = [
    { id: 'elv', title: 'Low Current (ELV)', ar: 'التيار الخفيف', level: 'B1', words: [
      ['ELV (extra-low voltage)', 'التيار الخفيف', 'systems like CCTV, data, access control and fire alarm', 'The ELV contractor will start containment next week.', 'إي إل ڤي', 'سيبدأ مقاول التيار الخفيف تركيب المسارات الأسبوع المقبل.'],
      ['CCTV', 'كاميرات المراقبة', 'closed-circuit television: security cameras', 'Add two CCTV cameras at the car park entrance.', 'سي سي تي ڤي', 'أضف كاميرتي مراقبة عند مدخل موقف السيارات.'],
      ['IP camera', 'كاميرا شبكية', 'camera that sends video over the data network', 'Each IP camera is powered through the network cable (PoE).', 'آي پي كامِرا', 'تتغذى كل كاميرا شبكية بالكهرباء عبر كابل الشبكة (PoE).'],
      ['NVR (network video recorder)', 'جهاز تسجيل الفيديو', 'device that records the video from IP cameras', 'The NVR stores 30 days of recordings.', 'إن ڤي آر', 'يخزّن جهاز التسجيل تسجيلات 30 يوماً.'],
      ['access control', 'التحكم في الدخول', 'system that controls who can open which doors', 'Access control is required on all IT room doors.', 'آكْسِس كونْتْرول', 'التحكم في الدخول مطلوب على جميع أبواب غرف تقنية المعلومات (IT).'],
      ['card reader', 'قارئ البطاقات', 'device that reads an access card to open a door', 'Mount the card reader 1.2 m above the floor.', 'كارْد ريدَر', 'ركّب قارئ البطاقات على ارتفاع 1.2 متر من الأرضية.'],
      ['magnetic lock', 'قفل مغناطيسي', 'lock held closed by an electromagnet', 'The magnetic locks must release when the fire alarm activates.', 'ماجْنِتِك لوك', 'يجب أن تنفتح الأقفال المغناطيسية عند تفعيل إنذار الحريق.'],
      ['structured cabling', 'الكابلات المنظمة', 'standard data and voice cabling system for a building', 'The structured cabling uses Cat 6A cables.', 'سْتْراكْتْشَرْد كيْبْلِنْج', 'تستخدم الكابلات المنظمة كابلات Cat 6A.'],
      ['data outlet', 'مخرج بيانات', 'wall socket for a network cable', 'Each workstation needs two data outlets.', 'دِيْتا أوتْلِت', 'تحتاج كل محطة عمل إلى مخرجَي بيانات.'],
      ['patch panel', 'باتش بانل', 'panel in the rack where all data cables are terminated', 'Label every port on the patch panel.', 'پاتْش پانِل', 'ضع ملصقاً تعريفياً على كل منفذ في الباتش بانل.'],
      ['network rack', 'كابينة الشبكة', 'metal cabinet that holds network equipment', 'The network rack needs a dedicated socket and earthing.', 'نِتْوِرْك راك', 'تحتاج كابينة الشبكة إلى مقبس مخصص وتأريض.'],
      ['fiber optic cable', 'كابل ألياف ضوئية', 'cable that carries data as light over long distances', 'A fiber optic cable connects the two buildings.', 'فايْبَر أوپْتِك كيْبِل', 'يربط كابل ألياف ضوئية بين المبنيين.'],
      ['public address (PA) system', 'نظام الإذاعة الداخلية', 'speakers for announcements and evacuation messages', 'The PA system broadcasts the evacuation message.', 'پَبْلِك أدْرِس سِسْتِم', 'يبث نظام الإذاعة الداخلية رسالة الإخلاء.'],
      ['nurse call system', 'نظام نداء الممرضات', 'system patients use to call a nurse in a hospital', 'Test the nurse call system in every patient room.', 'نِرْس كول سِسْتِم', 'اختبر نظام نداء الممرضات في كل غرفة مريض.'],
      ['intercom', 'إنتركم', 'two-way speaking device at doors or between rooms', 'Visitors use the intercom at the main gate.', 'إنْتَرْكوم', 'يستخدم الزوار الإنتركم عند البوابة الرئيسية.']
    ] },
    { id: 'bim', title: 'Drawings & BIM Coordination', ar: 'الرسومات والتنسيق BIM', level: 'B2', words: [
      ['BIM model', 'نموذج BIM', '3D digital model of the building with all its systems', 'Update the BIM model before the coordination meeting.', 'بِم موديل', 'حدّث نموذج BIM قبل اجتماع التنسيق.'],
      ['clash detection', 'كشف التعارضات', 'checking the model automatically for elements that collide', 'Clash detection found 120 clashes between ducts and beams.', 'كْلاش دِتِكْشَن', 'رصد كشف التعارضات 120 تعارضاً بين الدكت والكمرات.'],
      ['level of development (LOD)', 'مستوى التطوير', 'how detailed and reliable a model element is', 'The contract requires LOD 400 for MEP elements.', 'لِڤِل أوڤ دِڤِلوپْمِنْت', 'يشترط العقد مستوى تطوير LOD 400 لعناصر MEP.'],
      ['reflected ceiling plan (RCP)', 'مخطط السقف المنعكس', 'drawing of the ceiling showing lights, diffusers and detectors', 'Check the sprinkler positions on the RCP.', 'رِفْلِكْتِد سيلِنْج پْلان', 'راجع مواقع الرشاشات على مخطط السقف المنعكس.'],
      ['combined services drawing (CSD)', 'رسم الخدمات المجمعة', 'drawing showing all MEP services together in one area', 'Submit the CSD for the corridor ceiling.', 'كومْبايْنْد سِرْڤِسِز دْروينْج', 'قدّم رسم الخدمات المجمعة لسقف الممر.'],
      ['builder\'s work drawing (BWD)', 'رسم الأعمال المدنية', 'drawing showing openings and sleeves needed in walls and slabs', 'Issue the BWD before the slab is cast.', 'بيلْدَرز وِرْك دْروينْج', 'أصدر رسم الأعمال المدنية (الفتحات) قبل صب البلاطة.'],
      ['section', 'قطاع', 'drawing that shows a vertical cut through the building', 'Add a section through the corridor to show the levels.', 'سِكْشَن', 'أضف قطاعاً عبر الممر يوضح المناسيب.'],
      ['elevation', 'واجهة', 'drawing of a wall or face seen from the front', 'The riser elevation shows all the valves.', 'إليڤيْشَن', 'توضح واجهة الرايزر جميع المحابس.'],
      ['detail', 'تفصيلة', 'large-scale drawing of one small part', 'Refer to detail 5 for the pipe support.', 'ديتيْل', 'ارجع إلى التفصيلة 5 بخصوص دعامة الأنبوب.'],
      ['legend', 'مفتاح الرموز', 'table explaining the symbols on a drawing', 'The legend is missing the new symbol for smoke dampers.', 'لِجِنْد', 'لا يتضمن مفتاح الرموز الرمز الجديد لدامبرات الدخان.'],
      ['title block', 'جدول البيانات', 'box on a drawing with the project name, number and revision', 'Check the revision in the title block.', 'تايْتِل بْلوك', 'راجع رقم المراجعة في جدول البيانات.'],
      ['revision cloud', 'سحابة التعديل', 'cloud shape around the part of a drawing that changed', 'Show every change inside a revision cloud.', 'رِڤيجَن كْلاوْد', 'وضّح كل تعديل داخل سحابة تعديل.'],
      ['issued for construction (IFC)', 'معتمد للتنفيذ', 'drawing status meaning it can be used to build', 'Do not install anything from drawings that are not IFC.', 'إيشود فور كَنْسْتْراكْشَن', 'لا تركّب أي شيء من رسومات غير معتمدة للتنفيذ.'],
      ['redline markup', 'تعليقات بالأحمر', 'changes marked by hand in red on a drawing', 'Send me the redline markups from site.', 'رِد-لايْن ماركْ-أپ', 'أرسل لي التعليقات الحمراء من الموقع.'],
      ['ceiling void', 'فراغ السقف', 'space between the slab and the false ceiling', 'The ceiling void is only 450 mm here.', 'سيلِنْج ڤويْد', 'فراغ السقف هنا 450 مم فقط.']
    ] },
    { id: 'fm', title: 'Maintenance & Facility Management', ar: 'الصيانة وإدارة المرافق', level: 'B1', words: [
      ['preventive maintenance (PPM)', 'الصيانة الوقائية', 'planned maintenance done before equipment fails', 'The PPM schedule includes monthly filter cleaning.', 'پْرِڤِنْتِڤ مِيْنْتِنَنْس', 'يتضمن جدول الصيانة الوقائية تنظيف الفلاتر شهرياً.'],
      ['corrective maintenance', 'الصيانة التصحيحية', 'repair work done after something breaks', 'Corrective maintenance took most of the week.', 'كورِكْتِڤ مِيْنْتِنَنْس', 'استغرقت الصيانة التصحيحية معظم الأسبوع.'],
      ['breakdown', 'عطل / توقف', 'sudden failure of equipment', 'The chiller breakdown stopped cooling in Block A.', 'بْريْك-داوْن', 'أدى عطل التشيلر إلى توقف التبريد في المبنى A.'],
      ['work order', 'أمر عمل', 'document that tells a technician what job to do', 'Raise a work order for the leaking valve.', 'وِرْك أورْدَر', 'أصدر أمر عمل للمحبس الذي يسرّب.'],
      ['CMMS', 'نظام إدارة الصيانة', 'computer system that manages maintenance work and assets', 'All work orders are recorded in the CMMS.', 'سي إم إم إس', 'تُسجَّل جميع أوامر العمل في نظام إدارة الصيانة.'],
      ['spare parts', 'قطع الغيار', 'parts kept in store to replace broken ones', 'Keep spare belts for all the AHUs.', 'سْپير پارْتْس', 'احتفظ بسيور احتياطية لجميع وحدات مناولة الهواء.'],
      ['downtime', 'وقت التوقف', 'time when equipment is not working', 'We must keep the downtime below two hours.', 'داوْن-تايْم', 'يجب أن نحافظ على وقت التوقف أقل من ساعتين.'],
      ['vibration', 'اهتزاز', 'shaking of a machine, often a sign of a problem', 'High vibration on the pump means the bearing is worn.', 'ڤايْبْريْشَن', 'يعني الاهتزاز العالي في المضخة أن الرولمان متآكل.'],
      ['bearing', 'رولمان بلي', 'part that lets a shaft turn smoothly', 'Replace the motor bearings during the shutdown.', 'بيرِنْج', 'استبدل رولمان بلي المحرك أثناء فترة التوقف.'],
      ['lubrication', 'تشحيم', 'adding grease or oil to reduce friction', 'Lubrication is done every three months.', 'لوبْريكيْشَن', 'يُجرى التشحيم كل ثلاثة أشهر.'],
      ['overhaul', 'عَمرة / إصلاح شامل', 'complete check and repair of a machine', 'The generator needs an overhaul after 10,000 hours.', 'أوڤَرْهول', 'يحتاج المولد إلى عَمرة بعد 10,000 ساعة.'],
      ['warranty', 'الضمان', 'promise by the supplier to repair defects for a period', 'The pumps are still under warranty.', 'وورَنْتي', 'لا تزال المضخات تحت الضمان.'],
      ['call-out', 'استدعاء طارئ', 'request for a technician to come urgently', 'We had three call-outs last night.', 'كول-أوت', 'تلقينا ثلاثة استدعاءات طارئة ليلة أمس.'],
      ['asset register', 'سجل الأصول', 'list of all equipment with its details and location', 'Add the new pumps to the asset register.', 'آسِت رِجِسْتَر', 'أضف المضخات الجديدة إلى سجل الأصول.'],
      ['service level agreement (SLA)', 'اتفاقية مستوى الخدمة', 'agreed response and repair times in a maintenance contract', 'The SLA requires a response within four hours.', 'سِرْڤِس لِڤِل أجْريمِنْت', 'تشترط اتفاقية مستوى الخدمة الاستجابة خلال أربع ساعات.']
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
      ['A', 'Mohamed, we have a problem in the corridor on Level 3.', 'يا محمد، لدينا مشكلة في الممر في الطابق الثالث.'],
      ['B', 'What kind of problem?', 'ما نوع المشكلة؟'],
      ['A', 'The main duct clashes with the sprinkler pipe. There isn\'t enough space for both.', 'يتعارض الدكت الرئيسي مع أنبوب الرشاشات. لا توجد مساحة كافية لكليهما.'],
      ['B', 'How much space do we have above the ceiling?', 'ما المساحة المتاحة لدينا فوق السقف؟'],
      ['A', 'About 450 millimetres, and the duct is 400 deep.', 'حوالي 450 مليمتراً، وعمق الدكت 400.'],
      ['B', 'OK. Can we change the duct to 800 by 300 and keep the same area?', 'حسناً. هل يمكننا تغيير الدكت إلى 800 × 300 مع الحفاظ على المساحة نفسها؟'],
      ['A', 'Yes, that should work. The sprinkler pipe can pass under the beam.', 'نعم، يُفترض أن ينجح ذلك. ويمكن لأنبوب الرشاشات أن يمر تحت الكمرة.'],
      ['B', 'Good. Please mark it on the drawing and I\'ll send an RFI to the consultant today.', 'جيد. من فضلك حدّد ذلك على الرسم، وسأرسل طلب استيضاح (RFI) إلى الاستشاري اليوم.'],
      ['A', 'Should we stop work in that area until we get a reply?', 'هل نوقف العمل في تلك المنطقة حتى يصلنا الرد؟'],
      ['B', 'Yes, only in that corridor. Continue everywhere else.', 'نعم، في ذلك الممر فقط. واصلوا العمل في جميع الأماكن الأخرى.']
    ] },
    { id: 'mep-inspection', level: 'B1', title: 'Inspection with the consultant', ar: 'استلام مع الاستشاري', role: 'a consultant inspector checking chilled water pipes before insulation', lines: [
      ['A', 'Good morning. I\'m here for the WIR on the chilled water pipes.', 'صباح الخير. أنا هنا من أجل طلب استلام (WIR) أنابيب المياه المبردة.'],
      ['B', 'Good morning, Eng. Omar. Everything is ready. Here is the test sheet.', 'صباح الخير يا مهندس عمر. كل شيء جاهز. هذا نموذج الاختبار.'],
      ['A', 'Was the pressure test done according to the ITP?', 'هل أُجري اختبار الضغط وفق خطة الفحص والاختبار (ITP)؟'],
      ['B', 'Yes, at 15 bar for two hours, with no pressure drop.', 'نعم، عند 15 بار لمدة ساعتين، دون أي انخفاض في الضغط.'],
      ['A', 'Is the pressure gauge calibrated?', 'هل مقياس الضغط معايَر؟'],
      ['B', 'Yes. The calibration certificate is attached.', 'نعم. شهادة المعايرة مرفقة.'],
      ['A', 'These two supports are too far apart. The spacing should be 2.5 metres.', 'هاتان الدعامتان متباعدتان أكثر من اللازم. يجب أن تكون المسافة 2.5 متر.'],
      ['B', 'You\'re right. We will add one more support today.', 'معك حق. سنضيف دعامة أخرى اليوم.'],
      ['A', 'OK. I\'ll approve it as noted. You can start insulation after the extra support is fixed.', 'حسناً. سأعتمده بملاحظات. يمكنك بدء العزل بعد تركيب الدعامة الإضافية.'],
      ['B', 'Thank you. I\'ll send you a photo when it\'s done.', 'شكراً. سأرسل لك صورة عند الانتهاء.']
    ] },
    { id: 'mep-delay', level: 'B2', title: 'Explaining a delay to the project manager', ar: 'شرح تأخير لمدير المشروع', role: 'a project manager asking why the MEP works are behind schedule', lines: [
      ['A', 'The lookahead shows MEP is two weeks behind on Level 5. What happened?', 'يُظهر جدول الأسابيع القادمة أن أعمال MEP متأخرة أسبوعين في الطابق الخامس. ماذا حدث؟'],
      ['B', 'There are two main reasons. First, the fan coil units arrived late.', 'هناك سببان رئيسيان. الأول أن وحدات الفان كويل وصلت متأخرة.'],
      ['A', 'How late?', 'كم تأخرت؟'],
      ['B', 'Ten days. They were a long-lead item, and the supplier had a problem with shipping.', 'عشرة أيام. كانت من البنود طويلة مدة التوريد، وواجه المورّد مشكلة في الشحن.'],
      ['A', 'And the second reason?', 'والسبب الثاني؟'],
      ['B', 'We are still waiting for the consultant\'s reply to our RFI about the ceiling levels.', 'ما زلنا ننتظر رد الاستشاري على طلب الاستيضاح (RFI) الخاص بنا بشأن مناسيب السقف.'],
      ['A', 'Can we recover the time?', 'هل يمكننا تعويض الوقت؟'],
      ['B', 'Yes, if we add a second shift for two weeks. I\'ve prepared a recovery plan.', 'نعم، إذا أضفنا وردية ثانية لمدة أسبوعين. لقد أعددت خطة تعويض.'],
      ['A', 'Good. Send it to me today, and copy the planning team.', 'جيد. أرسلها إليّ اليوم، وأضف فريق التخطيط إلى النسخة.'],
      ['B', 'Sure. I\'ll also send a delay notice for the RFI, to protect our position.', 'بالتأكيد. وسأرسل أيضاً إخطار تأخير بشأن طلب الاستيضاح (RFI) لحماية موقفنا.']
    ] },
    { id: 'mep-startup', level: 'B2', title: 'Call with the chiller supplier', ar: 'مكالمة مع مورّد التشيلر', role: 'a chiller supplier\'s service engineer on the phone, planning the start-up', lines: [
      ['A', 'Hello, this is Mark from the chiller supplier. I\'m calling about the start-up.', 'مرحباً، معك مارك من مورّد التشيلر. أتصل بخصوص التشغيل الأول.'],
      ['B', 'Hi Mark. We would like to do it next Tuesday. Is that possible?', 'أهلاً يا مارك. نود إجراءه يوم الثلاثاء القادم. هل هذا ممكن؟'],
      ['A', 'Tuesday is fine. But are all the pre-commissioning checks complete?', 'الثلاثاء مناسب. لكن هل اكتملت جميع فحوصات ما قبل التشغيل؟'],
      ['B', 'Almost. The system is flushed and filled. We are finishing the power cables now.', 'تقريباً. تم غسل الشبكة وملؤها. ونحن ننهي كابلات الكهرباء الآن.'],
      ['A', 'Please make sure the flow switch is installed and wired.', 'من فضلك تأكد من تركيب مفتاح التدفق وتوصيله.'],
      ['B', 'Yes, it is. Do you need anything else from our side?', 'نعم، إنه مركّب. هل تحتاج إلى أي شيء آخر من جانبنا؟'],
      ['A', 'Two technicians, a stable power supply and full load if possible.', 'فنيان اثنان، وتغذية كهربائية مستقرة، وحمل كامل إن أمكن.'],
      ['B', 'Full load may be difficult because the building is not occupied yet.', 'قد يكون الحمل الكامل صعباً لأن المبنى غير مشغول بعد.'],
      ['A', 'No problem. We\'ll do the start-up now and the performance test later.', 'لا مشكلة. سنجري التشغيل الأول الآن واختبار الأداء لاحقاً.'],
      ['B', 'Perfect. I\'ll send you a confirmation email with the site address.', 'ممتاز. سأرسل لك بريداً إلكترونياً للتأكيد يتضمن عنوان الموقع.']
    ] },
    { id: 'mep-safety', level: 'B1', title: 'Stopping unsafe work', ar: 'إيقاف عمل غير آمن', role: 'a foreman whose team is working at height without the right permit', lines: [
      ['A', 'Stop, please. Who is working on this scaffold?', 'توقفوا من فضلكم. من يعمل على هذه السقالة؟'],
      ['B', 'My team. We are installing the cable tray.', 'فريقي. نحن نركّب حامل الكابلات.'],
      ['A', 'The scaffold has a red tag. It is not safe to use.', 'على السقالة بطاقة حمراء. إنها غير آمنة للاستخدام.'],
      ['B', 'Sorry, I didn\'t notice. The green one is on the other side.', 'آسف، لم ألاحظ ذلك. السقالة ذات البطاقة الخضراء في الجهة الأخرى.'],
      ['A', 'Also, I don\'t see a permit to work for working at height.', 'وأيضاً، لا أرى تصريح عمل للعمل على ارتفاع.'],
      ['B', 'The supervisor has it in the site office.', 'التصريح مع المشرف في مكتب الموقع.'],
      ['A', 'The permit must be at the work area. Please bring it here.', 'يجب أن يكون التصريح في منطقة العمل. أحضره إلى هنا من فضلك.'],
      ['B', 'OK. We will move to the safe scaffold and bring the permit.', 'حسناً. سننتقل إلى السقالة الآمنة ونحضر التصريح.'],
      ['A', 'Thank you. And everyone must wear a harness above 1.8 metres.', 'شكراً. ويجب على الجميع ارتداء حزام الأمان فوق ارتفاع 1.8 متر.']
    ] },
    { id: 'mep-handover', level: 'B2', title: 'Handover meeting with the client', ar: 'اجتماع التسليم مع العميل', role: 'the client\'s facility manager receiving the MEP systems at handover', lines: [
      ['A', 'Before we accept the building, I need to know the status of the MEP systems.', 'قبل أن نستلم المبنى، أحتاج إلى معرفة حالة أنظمة MEP.'],
      ['B', 'All systems are tested and commissioned. The integrated systems test passed last week.', 'جميع الأنظمة مختبَرة ومشغَّلة. وقد نجح الاختبار المتكامل للأنظمة الأسبوع الماضي.'],
      ['A', 'Are there any open snags?', 'هل توجد أي ملاحظات مفتوحة؟'],
      ['B', 'Twelve minor snags, mostly painting and labels. We will close them within two weeks.', 'اثنتا عشرة ملاحظة بسيطة، معظمها في الدهانات والملصقات التعريفية. سنغلقها خلال أسبوعين.'],
      ['A', 'What about the O&M manuals and as-built drawings?', 'وماذا عن كتيبات التشغيل والصيانة والرسومات النهائية (As-built)؟'],
      ['B', 'The O&M manuals are submitted. The as-built drawings will be ready by the end of the month.', 'قُدِّمت كتيبات التشغيل والصيانة. وستكون الرسومات النهائية جاهزة بنهاية الشهر.'],
      ['A', 'And training for my maintenance team?', 'وماذا عن تدريب فريق الصيانة لديّ؟'],
      ['B', 'We planned three training sessions: HVAC, fire fighting and BMS.', 'خططنا لثلاث جلسات تدريب: التكييف، ومكافحة الحريق، ونظام BMS.'],
      ['A', 'Good. Please also include the spare parts list and the warranty certificates.', 'جيد. من فضلك أضف أيضاً قائمة قطع الغيار وشهادات الضمان.'],
      ['B', 'Of course. Everything will be in the handover file.', 'بالطبع. سيكون كل شيء في ملف التسليم.']
    ] },
    { id: 'mep-material', level: 'B1', title: 'Material delivery problem', ar: 'مشكلة في توريد المواد', role: 'a store keeper reporting a problem with a pipe delivery', lines: [
      ['A', 'Eng. Mohamed, the PPR pipes arrived, but there is a problem.', 'يا مهندس محمد، وصلت أنابيب PPR، لكن هناك مشكلة.'],
      ['B', 'What\'s the problem?', 'ما المشكلة؟'],
      ['A', 'The supplier sent PN 16, but the approved submittal says PN 20.', 'أرسل المورّد PN 16، لكن التقديم المعتمد ينص على PN 20.'],
      ['B', 'Don\'t accept them. Keep them separate and label them "rejected".', 'لا تستلمها. ضعها منفصلة واكتب عليها "مرفوض".'],
      ['A', 'Should I sign the delivery note?', 'هل أوقّع على إذن التسليم؟'],
      ['B', 'Sign it, but write "received for return — wrong pressure rating".', 'وقّعه، لكن اكتب "مستلم للإرجاع — تصنيف ضغط خاطئ".'],
      ['A', 'OK. Will you call the supplier?', 'حسناً. هل ستتصل بالمورّد؟'],
      ['B', 'Yes, I\'ll call him now and ask for the correct pipes by Thursday.', 'نعم، سأتصل به الآن وأطلب الأنابيب الصحيحة بحلول يوم الخميس.'],
      ['A', 'And the MIR? We planned it for tomorrow.', 'وماذا عن طلب فحص المواد (MIR)؟ كنا قد خططنا له غداً.'],
      ['B', 'Postpone it. We will raise the MIR when the correct pipes arrive.', 'أجّله. سنقدّم طلب فحص المواد عند وصول الأنابيب الصحيحة.']
    ] },
    { id: 'mep-complaint', level: 'B2', title: 'Client complaint: room too hot', ar: 'شكوى عميل: الغرفة حارة جداً', role: 'an office tenant complaining that his office is too hot', lines: [
      ['A', 'Hi, my office has been too hot for three days. It\'s 28 degrees!', 'مرحباً، مكتبي حار جداً منذ ثلاثة أيام. الحرارة 28 درجة!'],
      ['B', 'I\'m sorry about that. Which room is it, please?', 'أنا آسف لذلك. أي غرفة من فضلك؟'],
      ['A', 'Room 512, on the fifth floor.', 'الغرفة 512، في الطابق الخامس.'],
      ['B', 'Is the thermostat set to a low temperature?', 'هل الثرموستات مضبوط على درجة حرارة منخفضة؟'],
      ['A', 'Yes, it\'s set to 22, but nothing changes.', 'نعم، مضبوط على 22، لكن لا شيء يتغير.'],
      ['B', 'Is there any air coming out of the diffuser?', 'هل يخرج أي هواء من الدفيوزر؟'],
      ['A', 'Yes, but it isn\'t cold.', 'نعم، لكنه ليس بارداً.'],
      ['B', 'Then the two-way valve on the fan coil may be stuck. I\'ll raise a work order now.', 'إذن ربما يكون المحبس الثنائي في الفان كويل عالقاً. سأصدر أمر عمل الآن.'],
      ['A', 'When will someone come?', 'متى سيأتي أحد؟'],
      ['B', 'A technician will be there within two hours. I\'ll call you when it\'s fixed.', 'سيصل إليك فني خلال ساعتين. وسأتصل بك عند إصلاح العطل.']
    ] }
  ];
  DIALOGUES.forEach(d => { if (!C.DIALOGUES.some(x => x.id === d.id)) C.DIALOGUES.push(d); });
})();
