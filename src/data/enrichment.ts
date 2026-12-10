import type { FAQ } from "@/types";

/**
 * Extended educational content per speciality. Used by both the speciality page and
 * the treatment pages of that speciality. All text is general health information and
 * makes no claim about specific equipment or outcomes at KK Hospital.
 */
export interface Enrichment {
  deepDive: string[];
  lifestyle: string[];
  prepare: string[];
  myths: { myth: string; fact: string }[];
  urgent: string[];
  extraFaqs: FAQ[];
}

export const enrichment: Record<string, Enrichment> = {
  "cancer-surgery-treatment": {
    deepDive: [
      "Surgery is one of the oldest and most effective tools in cancer care, but it is rarely used alone. Before any operation, the team reviews your biopsy, scans and blood reports to understand what type of cancer it is, how far it has spread and whether surgery is the right first step. Sometimes medicines or radiation are advised before or after surgery to improve control of the disease.",
      "For cancers of the mouth, throat and neck, the surgeon also has to think about how you will speak, chew and swallow afterwards. That is why reconstruction and rehabilitation planning begin early, together with speech and swallowing support where needed. Good communication about goals and expectations is as important as the operation itself.",
    ],
    lifestyle: [
      "Stop all forms of tobacco, including chewing tobacco, gutkha and paan with tobacco. This is the single biggest step you can take.",
      "Limit alcohol, and avoid combining it with tobacco.",
      "Keep teeth and gums healthy and have sharp teeth or ill-fitting dentures corrected.",
      "Eat plenty of fruit, vegetables and whole grains, and stay physically active.",
      "Examine your mouth and neck in a mirror once a month and report any lump or non-healing sore.",
    ],
    prepare: [
      "Bring all biopsy, pathology, CT, MRI or PET-CT reports and films.",
      "Carry a list of current medicines and any known allergies.",
      "Note when each symptom began and whether it is changing.",
      "Bring a family member or friend who can listen and help remember the discussion.",
      "Write down your questions about surgery, recovery and follow-up.",
    ],
    myths: [
      { myth: "Surgery spreads cancer through the body.", fact: "A planned operation does not cause cancer to spread. Delaying a recommended treatment is far more risky." },
      { myth: "Only smokers get mouth and throat cancer.", fact: "Tobacco is the biggest risk factor, but chewing tobacco, areca nut, HPV infection and other causes also play a part." },
      { myth: "A painless ulcer is harmless.", fact: "Early cancers in the mouth are often painless. A sore that does not heal in about three weeks should always be examined." },
    ],
    urgent: ["Bleeding from the mouth, nose or throat that does not stop", "Sudden difficulty breathing or noisy breathing", "Unable to swallow liquids or saliva", "A rapidly growing neck swelling"],
    extraFaqs: [
      { q: "Is cancer surgery always followed by chemotherapy or radiotherapy?", a: "Not always. Whether further treatment is needed depends on the type, stage and the findings from the removed tissue. Your team will explain the plan after reviewing the pathology report." },
      { q: "How can I reduce the chance of cancer coming back?", a: "Regular follow-up visits, staying away from tobacco and alcohol, a balanced diet and reporting new symptoms early all help your doctors detect any change at an early stage." },
    ],
  },
  "ent-hearing": {
    deepDive: [
      "Ear, nose and throat problems are among the most common reasons people visit a hospital, and they affect everyday life directly: how well you hear, breathe, smell, speak and swallow. Many ENT conditions, such as sinusitis or ear infections, improve with medicines and simple care. Others, such as a deviated septum, tonsil problems or hearing loss, may need a closer look with an endoscope or hearing test.",
      "Children are especially prone to ear infections, blocked noses and tonsil trouble because of their smaller anatomy and frequent colds. A careful examination helps separate problems that will settle on their own from those that need treatment, and avoids unnecessary medicines.",
    ],
    lifestyle: [
      "Never insert cotton buds, pins or sticks into the ear canal.",
      "Keep ears dry after swimming or bathing, and dry them gently with a soft towel.",
      "Avoid prolonged exposure to loud music and use volume limits on headphones.",
      "Rinse the nose with saline during allergy season or after dusty exposure.",
      "Stay hydrated and avoid smoking, which irritates the nose and throat.",
    ],
    prepare: [
      "Note how long you have had the problem and whether it affects one or both sides.",
      "Bring previous audiogram, X-ray or CT sinus reports if available.",
      "List all medicines you are using, including ear and nasal drops.",
      "For children, mention fever, snoring, school performance and speech development.",
      "Avoid cleaning the ear on the day of the visit so the doctor sees it as it is.",
    ],
    myths: [
      { myth: "Ear drops can treat every ear problem.", fact: "The right drop depends on the cause. Using the wrong one, or using drops with a perforated eardrum, can make things worse." },
      { myth: "Cleaning ears with cotton buds is necessary.", fact: "Ears usually clean themselves. Buds often push wax deeper and can injure the canal." },
      { myth: "Hearing loss is a normal part of ageing that cannot be helped.", fact: "Many causes are treatable and hearing aids can make a major difference when fitted early." },
    ],
    urgent: ["Sudden loss of hearing in one or both ears", "Severe ear pain with discharge or facial weakness", "Heavy or repeated nosebleeds", "Difficulty breathing or a swollen throat"],
    extraFaqs: [
      { q: "When should a child be checked for hearing?", a: "If a child does not respond to sounds, speaks late, asks for repetition often or has repeated ear infections, a hearing assessment is a good idea." },
      { q: "Is surgery the only option for chronic sinus problems?", a: "No. Many people improve with medicines, nasal rinses and allergy control. Surgery is considered when these fail or when a structural problem is found." },
    ],
  },
  "laparoscopy-surgery": {
    deepDive: [
      "Laparoscopic, or keyhole, surgery uses a few small cuts and a thin camera to operate inside the abdomen. Compared with a large open incision, patients commonly have less visible scarring and may be able to return to routine activities sooner, although the exact benefit depends on the operation and the person.",
      "Not every condition is suited to a keyhole approach. Previous surgeries, the size and position of the problem and overall health all influence the decision. Your surgeon will explain whether laparoscopy is appropriate, what the alternatives are and what to expect before and after the procedure.",
    ],
    lifestyle: [
      "Eat smaller, regular meals with plenty of fibre and fluids.",
      "Limit fried, oily and heavily spiced food if you have gallstones or reflux.",
      "Maintain a healthy weight, which lowers the risk of hernia and gallstones.",
      "Avoid lifting heavy weights with a strained stomach if you have a hernia.",
      "Do not ignore recurring abdominal pain or a new swelling.",
    ],
    prepare: [
      "Bring ultrasound, CT or other scan reports related to the problem.",
      "Tell the team about previous operations and all medicines, especially blood thinners.",
      "Follow fasting instructions exactly if surgery is planned.",
      "Arrange for someone to accompany you on the day of the procedure.",
      "Plan some rest at home in the first days after surgery.",
    ],
    myths: [
      { myth: "Laparoscopy means no pain at all.", fact: "Discomfort is usually less than with open surgery, but some pain and shoulder-tip discomfort from the gas used are common and temporary." },
      { myth: "A hernia will heal on its own.", fact: "A hernia is a weakness in the muscle wall and usually does not close by itself. It needs assessment and often repair." },
      { myth: "Gallstones always need immediate surgery.", fact: "Stones without symptoms may only need observation. Surgery is advised mainly when they cause pain or complications." },
    ],
    urgent: ["Severe abdominal pain that is getting worse", "A hernia that becomes hard, painful or cannot be pushed back", "Persistent vomiting with a swollen abdomen", "Fever with yellowing of the eyes or skin"],
    extraFaqs: [
      { q: "How long is the hospital stay after keyhole surgery?", a: "It depends on the procedure and your recovery. Many patients go home within a short stay, but your surgeon will confirm the plan for you." },
      { q: "Can laparoscopic surgery be converted to open surgery?", a: "Occasionally the surgeon may need to switch to an open approach for safety. This is discussed with you in advance as part of consent." },
    ],
  },
  neurology: {
    deepDive: [
      "Neurology deals with the brain, spinal cord, nerves and muscles. Symptoms can be dramatic, such as sudden weakness or a seizure, or gradual, such as slowly worsening memory, tremor or numbness. Because the nervous system controls so many functions, careful history-taking and examination are often as valuable as scans.",
      "Time matters in some neurological conditions. A stroke, for instance, needs urgent hospital care within hours. Others, like migraine or neuropathy, are long-term conditions where steady treatment, trigger management and regular follow-up help people live better with fewer episodes.",
    ],
    lifestyle: [
      "Control blood pressure, blood sugar and cholesterol, which protect brain blood vessels.",
      "Sleep regularly for seven to eight hours and keep a fixed schedule.",
      "Walk or exercise for about 30 minutes most days.",
      "Keep a headache diary to identify migraine triggers.",
      "Avoid tobacco and limit alcohol.",
    ],
    prepare: [
      "Write down what happens during an episode, how long it lasts and what triggers it.",
      "If possible, bring a family member who has seen the episodes.",
      "Carry previous MRI, CT, EEG or nerve study reports.",
      "Bring all medicines and note any side effects.",
      "Record a short phone video of a seizure, tremor or unusual movement if safe to do so.",
    ],
    myths: [
      { myth: "Epilepsy is a mental illness or is contagious.", fact: "Epilepsy is a medical condition caused by abnormal electrical activity in the brain. It is not contagious and is usually well controlled with medicines." },
      { myth: "Headaches always mean a brain tumour.", fact: "Most headaches are tension-type or migraine. A doctor will look for warning features before advising scans." },
      { myth: "A stroke only happens to the elderly.", fact: "Stroke can occur at younger ages too, especially with high blood pressure, diabetes, smoking or heart rhythm problems." },
    ],
    urgent: ["Sudden weakness, facial droop or slurred speech", "Sudden severe headache unlike any before", "A seizure lasting more than five minutes", "Sudden loss of vision or loss of balance"],
    extraFaqs: [
      { q: "What should I do if someone has a seizure?", a: "Stay calm, move hard objects away, turn the person onto their side after the jerking stops and do not put anything in their mouth. Seek emergency help if it lasts over five minutes or repeats." },
      { q: "Can tingling and numbness in the feet be treated?", a: "Many causes are treatable, including diabetes, vitamin deficiency and nerve compression. A nerve and blood evaluation helps find the cause." },
    ],
  },
  "gynecology-obstetrics": {
    deepDive: [
      "Gynaecology looks after the health of the female reproductive system across life, from adolescence and menstrual concerns to family planning, fertility, menopause and pelvic conditions. Obstetrics covers care during pregnancy, delivery and the period after birth. Regular check-ups help detect problems early and give women space to ask questions they may hesitate to raise elsewhere.",
      "Pregnancy care is most effective when it begins early and continues steadily. Routine visits, blood tests, ultrasound scans and advice on nutrition and warning signs help the doctor monitor the mother and baby and plan the safest delivery. Every pregnancy is different, so plans are individualised.",
    ],
    lifestyle: [
      "Begin folic acid before pregnancy if you are planning, as advised by your doctor.",
      "Eat iron- and calcium-rich food and keep well hydrated.",
      "Stay moderately active; walking and gentle exercise suit most women.",
      "Do not take medicines in pregnancy without asking your doctor.",
      "Have regular cervical screening and breast awareness as advised for your age.",
    ],
    prepare: [
      "Note the first day of your last menstrual period and your cycle pattern.",
      "Bring previous scan reports, blood reports and any maternity records.",
      "List medicines, supplements and known allergies.",
      "Write down symptoms, including pain, bleeding and discharge.",
      "Feel free to bring a family member for support.",
    ],
    myths: [
      { myth: "Irregular periods are always normal.", fact: "Occasional variation is common, but persistent irregularity can point to hormonal issues such as PCOS or thyroid problems." },
      { myth: "Ultrasound scans harm the baby.", fact: "Diagnostic ultrasound used in pregnancy is considered safe when performed for medical reasons." },
      { myth: "A woman should eat for two during pregnancy.", fact: "Quality matters more than quantity. A balanced diet with a modest increase in calories is generally advised." },
    ],
    urgent: ["Heavy vaginal bleeding in pregnancy", "Severe abdominal pain or leaking of fluid", "Reduced or absent baby movements", "Severe headache with blurred vision or swelling in pregnancy"],
    extraFaqs: [
      { q: "How often should I visit during pregnancy?", a: "Your doctor will set a schedule, which is usually monthly at first and more frequent in later months, with extra visits if any concern arises." },
      { q: "When should I consult for difficulty in conceiving?", a: "Couples are generally advised to seek evaluation after a year of trying, or after six months if the woman is over 35, or sooner if there are known problems." },
    ],
  },
  orthopedics: {
    deepDive: [
      "Orthopaedics covers bones, joints, ligaments, tendons and muscles. Problems range from fractures and sports injuries to long-term conditions such as arthritis, back pain and osteoporosis. Many people live with joint or back pain for years before seeking help, although early assessment often prevents it from worsening.",
      "Treatment is not always surgical. Rest, medicines, exercises, braces and physiotherapy help many patients. When surgery such as fixation of a fracture or joint replacement is advised, rehabilitation after the operation is a key part of getting movement and strength back.",
    ],
    lifestyle: [
      "Keep a healthy weight to reduce stress on knees, hips and spine.",
      "Strengthen the muscles around joints with regular, guided exercise.",
      "Take calcium and vitamin D sources, and get morning sunlight.",
      "Use a firm chair and keep a neutral posture while sitting for long hours.",
      "Warm up before exercise and wear well-fitting footwear.",
    ],
    prepare: [
      "Bring previous X-ray, MRI or CT films and reports.",
      "Note which movements or activities trigger the pain.",
      "Wear loose clothing that lets the doctor examine the joint easily.",
      "List medicines, especially painkillers and blood thinners.",
      "After an injury, keep the limb supported and avoid pressing on the area.",
    ],
    myths: [
      { myth: "Rest is the best treatment for all joint pain.", fact: "Too much rest can weaken muscles. Guided movement and strengthening usually help recovery." },
      { myth: "Cracking joints cause arthritis.", fact: "Painless joint cracking is common and is not known to cause arthritis." },
      { myth: "Joint replacement is only for the very old.", fact: "The decision depends on pain, function and joint damage rather than age alone." },
    ],
    urgent: ["Deformity, severe swelling or inability to bear weight after injury", "Back pain with leg weakness or loss of bladder control", "A hot, red, swollen joint with fever", "Numbness in the limb after an injury"],
    extraFaqs: [
      { q: "How do I know if a bone is broken?", a: "Severe pain, swelling, deformity and being unable to use the limb suggest a fracture. An X-ray is needed for confirmation, so please get it examined promptly." },
      { q: "Can back pain be managed without surgery?", a: "Most back pain improves with medicines, activity modification and physiotherapy. Surgery is considered only for specific causes or when nerve damage is present." },
    ],
  },
  medicine: {
    deepDive: [
      "General and internal medicine is often the first point of contact for adults. A physician evaluates fever, infections, pain, weakness, breathlessness and long-term conditions such as diabetes, high blood pressure, thyroid disease and kidney, liver or heart-related problems, and decides whether further tests or a specialist are needed.",
      "Many chronic conditions are silent for years. Regular check-ups, simple tests and early treatment greatly reduce the risk of complications such as heart disease, stroke and kidney damage. A physician also helps coordinate care when more than one condition is present.",
    ],
    lifestyle: [
      "Aim for about 30 minutes of brisk walking on most days.",
      "Reduce salt, sugar and processed food; add vegetables and pulses.",
      "Check blood pressure and blood sugar regularly after the age of 30.",
      "Take prescribed medicines regularly without stopping on your own.",
      "Get adequate sleep and manage stress with relaxation or hobbies.",
    ],
    prepare: [
      "Carry all previous prescriptions, reports and discharge summaries.",
      "Note the pattern of fever, pain or other symptoms with dates.",
      "Mention allergies and past reactions to medicines.",
      "For tests such as fasting sugar, follow fasting instructions.",
      "Write down home blood pressure and sugar readings if you have them.",
    ],
    myths: [
      { myth: "Diabetes can be cured by stopping sweets.", fact: "Diet helps, but diabetes needs medical monitoring and often long-term medicines or insulin." },
      { myth: "Blood pressure medicines can be stopped when readings become normal.", fact: "Readings are normal because of the treatment. Stopping on your own can cause them to rise again." },
      { myth: "Antibiotics treat every fever.", fact: "Most fevers are viral and do not need antibiotics. Unnecessary use can cause resistance." },
    ],
    urgent: ["Chest pain or pressure with sweating", "Fever with severe headache, stiff neck or confusion", "Severe breathlessness", "Fainting, or very high or very low blood sugar"],
    extraFaqs: [
      { q: "How often should adults get a health check-up?", a: "Most healthy adults benefit from a basic check-up once a year, with more frequent monitoring if you have conditions such as diabetes or hypertension." },
      { q: "Is fever always a sign of serious illness?", a: "No. Fever is the body's response to infection. Seek care if it lasts more than three days, is very high or comes with warning signs." },
    ],
  },
  "chest-physician": {
    deepDive: [
      "Chest medicine, or pulmonology, deals with the lungs and breathing. Common concerns include asthma, long-standing cough, allergic breathlessness, COPD, tuberculosis and chest infections. Air pollution, smoking and seasonal changes can worsen symptoms, which is a particular concern for people living in busy urban areas.",
      "A breathing test called spirometry, a chest X-ray and sometimes sputum tests help identify the cause. With the right inhalers, medicines and trigger control, most people with asthma and many with COPD can reduce attacks and breathe more comfortably.",
    ],
    lifestyle: [
      "Do not smoke and avoid second-hand smoke.",
      "On high-pollution days, limit outdoor exercise and consider a well-fitted mask.",
      "Use inhalers exactly as taught and rinse the mouth after steroid inhalers.",
      "Keep bedding clean and reduce dust and mould at home.",
      "Take recommended vaccines such as influenza as advised by your doctor.",
    ],
    prepare: [
      "Bring previous chest X-rays, CT scans and breathing test reports.",
      "Note when the cough or breathlessness occurs, such as at night or in cold air.",
      "Carry your inhalers so technique can be checked.",
      "Mention any contact with someone who has tuberculosis.",
      "Tell the doctor about smoking history and occupational dust exposure.",
    ],
    myths: [
      { myth: "Inhalers are addictive and a last resort.", fact: "Inhalers deliver medicine directly to the lungs with a smaller dose and are a standard, safe first-line treatment for asthma." },
      { myth: "Tuberculosis only affects the lungs of poor people.", fact: "TB can affect anyone. Completing the full course of treatment is essential for cure." },
      { myth: "A cough that lasts weeks is just a cold.", fact: "A cough lasting more than three weeks needs evaluation." },
    ],
    urgent: ["Severe breathlessness at rest", "Blue lips or fingertips", "Coughing up blood", "Chest pain with breathlessness"],
    extraFaqs: [
      { q: "Is asthma curable?", a: "Asthma is a long-term condition, but it can be controlled very well. Many people lead normal, active lives with proper treatment." },
      { q: "When should I get tested for TB?", a: "A cough lasting over two to three weeks, fever, night sweats and weight loss are reasons for testing, particularly after contact with a TB patient." },
    ],
  },
  "skin-vd": {
    deepDive: [
      "Dermatology looks after skin, hair and nails, and also treats sexually transmitted and venereal conditions in a confidential setting. Skin problems such as acne, eczema, fungal infections, allergies and pigmentation are common, and they often affect confidence as much as comfort.",
      "Many skin problems need a diagnosis rather than guesswork. Treating a fungal rash with a steroid cream, for example, can make it worse. A dermatologist identifies the cause and recommends a routine of medicines, skin care and sun protection suited to your skin and lifestyle.",
    ],
    lifestyle: [
      "Use a broad-spectrum sunscreen on exposed skin when outdoors.",
      "Keep skin clean and dry, especially in skin folds during humid weather.",
      "Use a gentle cleanser and moisturiser if your skin is dry.",
      "Do not share towels, combs or razors.",
      "Avoid applying leftover creams or home remedies on new rashes.",
    ],
    prepare: [
      "Do not apply creams on the area on the day so the doctor can see it clearly.",
      "Note how long the problem has been present and what makes it better or worse.",
      "Bring all creams and tablets you have been using.",
      "Mention allergies, family history of skin disease and any new products used.",
      "For hair loss, mention recent illness, diet change or stress.",
    ],
    myths: [
      { myth: "Acne is caused by dirty skin.", fact: "Acne is driven mainly by hormones, oil production and inflammation. Excess scrubbing can worsen it." },
      { myth: "Steroid creams are safe for any rash.", fact: "Steroid creams used without advice can thin the skin and worsen infections such as ringworm." },
      { myth: "Fairness creams treat pigmentation safely.", fact: "Many contain strong ingredients. Pigmentation is best managed under a dermatologist's guidance." },
    ],
    urgent: ["Widespread rash with fever or blistering", "Swelling of lips or face after a medicine or insect bite", "Skin pain with rapid spread of redness", "A mole that bleeds or changes quickly"],
    extraFaqs: [
      { q: "Are consultations for sexually transmitted infections confidential?", a: "Doctors treat these concerns as private medical matters. You are encouraged to speak openly so that the right tests and treatment can be advised." },
      { q: "How long does acne treatment take to work?", a: "Most treatments take six to eight weeks to show clear benefit, so consistency matters." },
    ],
  },
  ophthalmology: {
    deepDive: [
      "Eye care covers vision testing, glasses, infections, allergies, dry eyes, cataract and long-term conditions such as glaucoma and diabetic eye disease. Some eye diseases cause no pain or early symptoms, which is why regular check-ups matter, particularly for people over 40 and for those with diabetes.",
      "Children also need eye checks. A child who sits too close to the screen, squints, rubs eyes often or struggles at school might simply need glasses, and identifying this early helps normal visual development.",
    ],
    lifestyle: [
      "Follow the 20-20-20 rule: every 20 minutes, look at something 20 feet away for 20 seconds.",
      "Wear sunglasses with UV protection outdoors.",
      "Do not rub itchy eyes and wash hands before touching them.",
      "Eat green leafy vegetables, carrots and fruit rich in vitamins.",
      "Control diabetes and blood pressure to protect the retina.",
    ],
    prepare: [
      "Bring existing glasses or contact lenses.",
      "Carry previous prescriptions and reports.",
      "Arrange a companion, since drops used for examination may blur vision for some hours.",
      "List all eye drops and medicines you use.",
      "Tell the doctor about diabetes, blood pressure and family history of glaucoma.",
    ],
    myths: [
      { myth: "Wearing glasses weakens the eyes.", fact: "Glasses correct focus and do not make the eyes dependent or weaker." },
      { myth: "Cataract must be 'ripe' before surgery.", fact: "Surgery timing depends on how much the cataract affects daily life, not on a particular stage." },
      { myth: "Using mobile screens permanently damages eyes.", fact: "Screens do cause strain and dryness, but taking breaks and blinking often reduces symptoms." },
    ],
    urgent: ["Sudden loss or sharp drop in vision", "Eye injury or chemical splash", "Severe eye pain with redness and headache", "New flashes of light or a curtain over vision"],
    extraFaqs: [
      { q: "How often should I get my eyes checked?", a: "Adults without problems may check every one to two years. People with diabetes, glaucoma history or those over 40 should follow the schedule their doctor advises." },
      { q: "Is red eye always an infection?", a: "No. Allergy, dryness, irritation or infection can all cause it. Examination helps choose the right drop and avoid misuse of steroid drops." },
    ],
  },
  "dental-surgery": {
    deepDive: [
      "Dental care protects more than your smile. Teeth and gums affect eating, speech and general health, and untreated gum disease is linked with problems elsewhere in the body, including diabetes control. Regular check-ups let the dentist find cavities and gum problems when they are small and simple to treat.",
      "Treatments range from fillings, cleaning and root canal treatment to extraction of damaged or impacted teeth, gum care and replacement of missing teeth. Dentists also guide families on children's dental habits and on tobacco-related mouth changes that need early attention.",
    ],
    lifestyle: [
      "Brush twice a day with a fluoride toothpaste for two minutes.",
      "Clean between teeth daily using floss or interdental brushes.",
      "Limit sugary snacks and sweet drinks, especially between meals.",
      "Replace your toothbrush every three months.",
      "Do not use tobacco, and see a dentist every six months.",
    ],
    prepare: [
      "Note which tooth hurts, when, and with what triggers such as hot, cold or biting.",
      "Bring previous dental X-rays or records if available.",
      "Mention medical conditions and medicines, especially blood thinners.",
      "Eat lightly before the visit and brush your teeth beforehand.",
      "Tell the dentist if you feel anxious so they can adapt the approach.",
    ],
    myths: [
      { myth: "Teeth cleaning weakens teeth.", fact: "Professional scaling removes plaque and tartar and does not damage healthy teeth." },
      { myth: "Bleeding gums mean you should stop brushing.", fact: "Bleeding usually signals gum inflammation and improves with proper cleaning and treatment." },
      { myth: "Baby teeth do not matter as they fall out.", fact: "They hold space for adult teeth and affect eating and speech, so they need care too." },
    ],
    urgent: ["Facial swelling with fever", "Severe toothache that disturbs sleep", "A knocked-out tooth after injury", "Bleeding that does not stop after extraction"],
    extraFaqs: [
      { q: "How can I reduce fear of dental treatment?", a: "Tell the dentist about your concerns. Explaining each step and using local anaesthesia make most procedures comfortable." },
      { q: "Is a root canal painful?", a: "It is carried out under local anaesthesia and is meant to relieve the pain caused by infection in the tooth." },
    ],
  },
  physiotherapy: {
    deepDive: [
      "Physiotherapy helps people recover movement, strength and independence after injury, surgery, stroke, or long-standing pain. Rather than relying on rest or medicines alone, it uses exercise, manual techniques, posture correction and, where suitable, therapeutic modalities to address the cause of the problem.",
      "A good programme is tailored: the therapist assesses your movement, sets realistic goals and teaches exercises you can continue at home. Regular practice between sessions is often the difference between short-term relief and lasting improvement.",
    ],
    lifestyle: [
      "Do your home exercises daily as taught, even when you feel better.",
      "Break up long periods of sitting with a short walk every hour.",
      "Set up your desk so the screen is at eye level and feet rest flat.",
      "Lift with your knees and keep loads close to your body.",
      "Increase activity gradually instead of attempting too much at once.",
    ],
    prepare: [
      "Wear comfortable clothes that allow free movement.",
      "Bring scan reports, surgeon's notes and any previous therapy records.",
      "Tell the therapist about your daily activities and goals.",
      "Mention any pain, dizziness or breathlessness during exercise.",
      "Plan regular visit timings so sessions are not missed.",
    ],
    myths: [
      { myth: "Physiotherapy is only massage.", fact: "It includes assessment, targeted exercises, education and other techniques designed for your condition." },
      { myth: "Exercise will worsen joint pain.", fact: "Properly guided exercise usually reduces pain and improves function over time." },
      { myth: "Rest is the best cure for back pain.", fact: "Staying gently active generally helps recovery more than prolonged bed rest." },
    ],
    urgent: ["Sudden weakness or numbness in limbs", "Loss of bladder or bowel control with back pain", "Chest pain or severe breathlessness during exercise", "Severe pain after a fall"],
    extraFaqs: [
      { q: "How many sessions will I need?", a: "It depends on the condition, how long it has been present and how consistently you practise. The therapist will review progress and give an estimate." },
      { q: "Can physiotherapy help after surgery?", a: "Yes. Post-operative rehabilitation helps restore movement and strength safely, following your surgeon's instructions." },
    ],
  },
  ultrasound: {
    deepDive: [
      "Ultrasound uses high-frequency sound waves to produce images of organs and tissues, with no radiation involved. It is commonly used to look at the abdomen, pelvis, thyroid and other soft tissues, and to monitor a pregnancy. Results help the treating doctor find the cause of symptoms and plan care.",
      "The scan is generally painless and quick. Preparation depends on the area being scanned, for example a full bladder for pelvic scans or fasting for some abdominal scans, so it is worth confirming instructions before you come.",
    ],
    lifestyle: [
      "Follow the preparation instructions for your scan exactly.",
      "Keep previous scan reports to allow comparison over time.",
      "Do not skip scheduled pregnancy scans advised by your doctor.",
      "Drink water as instructed if a full bladder is needed.",
      "Share the report with the doctor who referred you.",
    ],
    prepare: [
      "Bring the doctor's referral or prescription for the scan.",
      "Wear loose, two-piece clothing for easy access to the area.",
      "For abdominal scans, you may be asked to fast for several hours.",
      "For pelvic scans, you may need to drink water and hold a full bladder.",
      "Bring earlier scans to help the radiologist compare changes.",
    ],
    myths: [
      { myth: "Ultrasound uses radiation like X-rays.", fact: "It uses sound waves and no ionising radiation." },
      { myth: "A scan can tell everything about a disease.", fact: "Ultrasound is a useful tool, but sometimes other tests such as CT, MRI or blood tests are also needed." },
      { myth: "The report alone is enough without a doctor.", fact: "A report should always be interpreted by your treating doctor alongside your symptoms." },
    ],
    urgent: ["Severe abdominal pain", "Bleeding or severe pain in early pregnancy", "A sudden painful swelling", "Fever with pain in the right upper abdomen"],
    extraFaqs: [
      { q: "Is ultrasound safe during pregnancy?", a: "Diagnostic ultrasound is widely used in pregnancy and is considered safe when performed for medical reasons by trained professionals." },
      { q: "How long does a scan take?", a: "Most scans take about 15 to 30 minutes, depending on the area and the findings." },
    ],
  },
};

/** Generic 5-step patient journey shown on speciality pages. */
export const journeySteps = [
  { title: "Register and share your history", text: "Our front desk registers you and notes your symptoms, past illnesses, medicines and allergies. Bring old reports if you have them." },
  { title: "Meet the doctor", text: "The doctor listens, examines you and explains what the findings suggest in plain language." },
  { title: "Tests if needed", text: "Blood tests, scans or other investigations are advised only when they will help decide your care." },
  { title: "Agree on a plan", text: "You and the doctor discuss the options, expected benefits and any risks, and decide the next step together." },
  { title: "Follow up", text: "Review visits check how you are responding, and the plan is adjusted if required." },
];

export const defaultEnrichment: Enrichment = enrichment["medicine"];
export const getEnrichment = (slug: string): Enrichment => enrichment[slug] ?? defaultEnrichment;
