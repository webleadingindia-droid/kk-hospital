import type { Treatment } from "@/types";

export const treatmentsPart3: Treatment[] = [
  {
    slug: "arthritis-treatment",
    name: "Arthritis Treatment",
    speciality: "orthopedics",
    tagline: "Understand joint pain and stiffness, and the ways doctors help manage arthritis over the long term.",
    intro:
      "Arthritis is a common cause of joint pain, swelling and stiffness. There are many types, and the right approach depends on which type you have. An orthopaedic doctor can assess your joints and discuss options suited to you.",
    whatIs:
      "Arthritis means inflammation or wear of one or more joints. The two most common forms are osteoarthritis, caused by gradual wear of joint cartilage, and rheumatoid arthritis, in which the immune system affects the joint lining. Arthritis is usually a long-term condition that is managed rather than cured.",
    symptoms: [
      "Joint pain that worsens with activity or at the end of the day.",
      "Stiffness in the joints, especially in the morning or after sitting for long.",
      "Swelling, warmth or tenderness around a joint.",
      "Reduced range of movement or difficulty with daily tasks.",
      "A grinding or creaking feeling when the joint moves.",
      "Tiredness or general unwellness in some inflammatory types.",
    ],
    causes: [
      "Age-related wear of joint cartilage.",
      "Previous joint injury or fracture near a joint.",
      "Excess body weight, which adds load to knees and hips.",
      "Autoimmune conditions in which the body affects its own joints.",
      "Family history of arthritis.",
      "High uric acid levels, which can lead to gout.",
    ],
    diagnosis: [
      "Medical history and a physical examination of the affected joints.",
      "X-rays to look at joint space and bone changes.",
      "Blood tests to look for inflammation or specific markers when needed.",
      "Further imaging or joint fluid tests in selected cases.",
    ],
    options: [
      "Lifestyle measures such as weight management and gentle regular exercise.",
      "Physiotherapy to improve strength, flexibility and joint protection.",
      "Medicines prescribed by a doctor to ease pain or control inflammation.",
      "Hot or cold applications and supportive aids such as braces or walking sticks.",
      "Injections into the joint may be discussed in some situations.",
      "Surgery, including joint replacement, may be considered when other measures are not enough.",
    ],
    whenToConsult: [
      "Joint pain or stiffness that lasts more than a few weeks.",
      "A joint that is suddenly hot, red, swollen and very painful, especially with fever.",
      "Pain that disturbs sleep or limits daily activities.",
      "Visible change in the shape of a joint.",
    ],
    recovery: [
      "Arthritis is usually managed over the long term, and symptoms can vary from time to time.",
      "Regular exercise and healthy weight help protect the joints.",
      "Follow your doctor's advice on medicines and do not stop them on your own.",
      "Keep follow-up visits so the plan can be adjusted as needed.",
    ],
    faqs: [
      {
        q: "Can arthritis be cured?",
        a: "Most types of arthritis are long-term conditions. Treatment aims to reduce pain, protect joint function and improve quality of life.",
      },
      {
        q: "Is exercise safe if my joints hurt?",
        a: "Gentle, regular, low-impact activity is often helpful, but the right type and amount differ from person to person. Ask your doctor or physiotherapist.",
      },
      {
        q: "Will I need surgery?",
        a: "Many people are managed without surgery. Surgery is considered only when other approaches do not give enough relief and your doctor feels it is appropriate.",
      },
    ],
    related: ["knee-pain-treatment", "back-pain-treatment", "back-and-neck-pain-physiotherapy"],
  },
  {
    slug: "back-pain-treatment",
    name: "Back Pain Treatment",
    speciality: "orthopedics",
    tagline: "Learn why back pain happens, when it needs medical attention and how it is commonly managed.",
    intro:
      "Back pain is very common and often improves with time and simple measures. Sometimes it signals a problem that needs a doctor's attention. An orthopaedic consultation helps find the cause and plan care.",
    whatIs:
      "Back pain is discomfort in the upper, middle or lower back. It may come from muscles, ligaments, spinal discs, joints or nerves. It can be short-lived or last for months, and may spread to the buttock or leg.",
    symptoms: [
      "Dull, aching or sharp pain in the back.",
      "Pain that worsens with bending, lifting or sitting for long.",
      "Muscle stiffness or spasm in the back.",
      "Pain, tingling or numbness travelling down one leg.",
      "Difficulty standing straight or walking comfortably.",
    ],
    causes: [
      "Muscle or ligament strain from lifting or sudden movement.",
      "Poor posture, especially long hours of desk work.",
      "Disc problems such as a bulge or slip pressing on a nerve.",
      "Age-related wear of the spine.",
      "Low physical activity, weak core muscles or excess body weight.",
      "Less commonly, infection, fracture or other conditions of the spine.",
    ],
    diagnosis: [
      "Medical history and physical examination, including nerve and movement checks.",
      "X-rays to look at the bones of the spine.",
      "MRI or other imaging when nerve involvement or serious causes are suspected.",
      "Blood tests in selected cases.",
    ],
    options: [
      "Staying gently active rather than prolonged bed rest.",
      "Physiotherapy and guided exercises for the back and core.",
      "Medicines prescribed by a doctor for pain and muscle spasm.",
      "Posture correction and changes to workstation and lifting habits.",
      "Image-guided injections may be discussed in selected cases.",
      "Surgery is considered only for specific problems that do not improve or that affect nerve function.",
    ],
    whenToConsult: [
      "Back pain lasting more than a couple of weeks or getting worse.",
      "Pain going down the leg with numbness or weakness.",
      "Pain after a fall or injury, or with unexplained weight loss or fever.",
      "Seek urgent care for loss of bladder or bowel control, or numbness around the groin.",
    ],
    recovery: [
      "Most episodes of back pain settle over days to weeks with appropriate care.",
      "Return to normal activity gradually as advised.",
      "Regular exercise, good posture and healthy weight help reduce recurrence.",
      "Follow up if pain persists or new symptoms appear.",
    ],
    faqs: [
      {
        q: "Should I rest in bed with back pain?",
        a: "Short rest may help at first, but staying gently active generally supports recovery better than long bed rest. Follow your doctor's advice.",
      },
      {
        q: "Do I always need an MRI?",
        a: "No. Many cases are assessed with examination alone. Imaging is used when symptoms or findings suggest it will help guide care.",
      },
      {
        q: "Can back pain come back?",
        a: "It can. Staying active, strengthening the core and using good posture and lifting technique can lower the chance of recurrence.",
      },
    ],
    related: ["back-and-neck-pain-physiotherapy", "arthritis-treatment", "knee-pain-treatment"],
  },
  {
    slug: "diabetes-management",
    name: "Diabetes Management",
    speciality: "medicine",
    tagline: "Understand how diabetes is monitored and managed day to day to reduce the risk of complications.",
    intro:
      "Diabetes is a long-term condition that affects how the body uses sugar. It is managed, not cured, through lifestyle, regular monitoring and medical care. A physician can guide you on a plan that suits you.",
    whatIs:
      "Diabetes occurs when the body does not make enough insulin or cannot use it properly, leading to high blood sugar. Type 2 diabetes is the most common form; type 1 and gestational diabetes also occur. Over time, high sugar can affect the eyes, kidneys, nerves, feet and heart if not controlled.",
    symptoms: [
      "Increased thirst and frequent urination.",
      "Increased hunger with unexplained weight loss.",
      "Tiredness and weakness.",
      "Blurred vision.",
      "Slow-healing wounds or frequent infections.",
      "Tingling or numbness in the hands or feet.",
      "Some people have no symptoms and are found on a routine test.",
    ],
    causes: [
      "Family history of diabetes.",
      "Overweight or obesity, especially around the waist.",
      "Low physical activity and an unhealthy diet.",
      "Increasing age.",
      "History of diabetes during pregnancy or PCOS.",
      "Autoimmune causes in type 1 diabetes.",
    ],
    diagnosis: [
      "Fasting and post-meal blood glucose tests.",
      "HbA1c test, which reflects average sugar over about three months.",
      "Tests for complications such as kidney function, cholesterol and urine protein.",
      "Eye and foot examinations as advised by the doctor.",
    ],
    options: [
      "Healthy eating pattern and portion control, guided by a doctor or dietitian.",
      "Regular physical activity as suited to your health.",
      "Oral medicines or insulin prescribed and adjusted by a doctor.",
      "Home blood sugar monitoring where advised.",
      "Regular screening for eye, kidney, nerve and heart complications.",
      "Foot care and education about recognising low and high sugar levels.",
    ],
    whenToConsult: [
      "Symptoms such as excessive thirst, frequent urination or unexplained weight loss.",
      "Family history or other risk factors, for a screening test.",
      "Blood sugar readings that stay high or fluctuate.",
      "Seek urgent care for vomiting, drowsiness, confusion, fast breathing or fainting.",
    ],
    recovery: [
      "Diabetes needs lifelong management, and good control lowers the risk of complications.",
      "Take medicines as prescribed and do not change doses on your own.",
      "Keep regular check-ups and HbA1c monitoring.",
      "Look after your feet and report any wounds early.",
    ],
    faqs: [
      {
        q: "Can diabetes be cured?",
        a: "Diabetes is generally a lifelong condition that is managed. Good control through lifestyle and medical care helps people stay healthy.",
      },
      {
        q: "What is low blood sugar and why does it matter?",
        a: "Low sugar can cause sweating, shakiness, hunger or confusion and can become dangerous. Ask your doctor how to recognise and respond to it.",
      },
      {
        q: "How often should I get tested?",
        a: "Frequency depends on your treatment and control. Your doctor will advise on home monitoring, HbA1c and complication screening.",
      },
    ],
    related: ["hypertension-treatment", "fever-and-viral-infection-treatment", "stroke-care"],
  },
  {
    slug: "hypertension-treatment",
    name: "Hypertension (High Blood Pressure) Treatment",
    speciality: "medicine",
    tagline: "Learn why high blood pressure matters, how it is checked and how it is managed over time.",
    intro:
      "High blood pressure often causes no symptoms but can quietly strain the heart, brain, kidneys and eyes. Regular checks and consistent care help lower these risks. A physician can advise on monitoring and management.",
    whatIs:
      "Hypertension means the force of blood against the artery walls stays higher than normal. It is diagnosed from repeated readings rather than a single one. It is usually a long-term condition that is controlled rather than cured.",
    symptoms: [
      "Often no symptoms at all, which is why regular checks matter.",
      "Headache, sometimes at the back of the head.",
      "Dizziness or a feeling of lightheadedness.",
      "Palpitations or a pounding heartbeat.",
      "Very high readings may cause chest pain, breathlessness or vision changes.",
    ],
    causes: [
      "Family history of high blood pressure.",
      "High salt intake and an unhealthy diet.",
      "Overweight, low physical activity and stress.",
      "Smoking, tobacco use and excess alcohol.",
      "Increasing age, diabetes or kidney disease.",
      "Certain medicines or, rarely, hormonal causes.",
    ],
    diagnosis: [
      "Blood pressure measured correctly on more than one occasion.",
      "Home or 24-hour monitoring in some cases.",
      "Blood and urine tests to check kidney function, sugar and cholesterol.",
      "ECG or other tests to look for effects on the heart if needed.",
    ],
    options: [
      "Reducing salt, eating more fruits and vegetables and limiting processed food.",
      "Regular exercise and weight management.",
      "Stopping tobacco and limiting alcohol.",
      "Blood pressure medicines prescribed by a doctor, often needed long term.",
      "Home blood pressure monitoring and keeping a record for review.",
      "Managing related conditions such as diabetes and high cholesterol.",
    ],
    whenToConsult: [
      "Blood pressure readings that are repeatedly above the normal range.",
      "Risk factors such as family history, diabetes or kidney disease.",
      "Headache, dizziness or palpitations with high readings.",
      "Seek urgent care for chest pain, severe breathlessness, weakness on one side, slurred speech or confusion.",
    ],
    recovery: [
      "Blood pressure usually needs lifelong attention, and control lowers the risk of heart attack and stroke.",
      "Take medicines regularly and do not stop them even if you feel well.",
      "Keep regular follow-ups and home readings.",
      "Healthy diet, activity and sleep support control.",
    ],
    faqs: [
      {
        q: "Can I stop medicines once my pressure is normal?",
        a: "Normal readings usually mean the medicine is working. Do not stop or change treatment without speaking to your doctor.",
      },
      {
        q: "Does high blood pressure always cause symptoms?",
        a: "No. Many people feel normal, so regular measurement is the reliable way to know.",
      },
      {
        q: "How can I reduce salt in my diet?",
        a: "Limit pickles, papad, packaged snacks and added salt at the table, and prefer fresh home-cooked food. Your doctor or dietitian can give specific advice.",
      },
    ],
    related: ["diabetes-management", "stroke-care", "fever-and-viral-infection-treatment"],
  },
  {
    slug: "fever-and-viral-infection-treatment",
    name: "Fever & Viral Infection Treatment",
    speciality: "medicine",
    tagline: "Know what causes fever, how it is assessed and which warning signs need prompt medical care.",
    intro:
      "Fever is a sign that the body is fighting an illness, most often a viral infection. Many cases settle with rest and fluids, but some need testing and treatment. A doctor can help find the cause and advise on safe care.",
    whatIs:
      "Fever is a rise in body temperature above normal, usually from infection. Viral infections such as the common cold, influenza and dengue are common causes, but bacterial infections, malaria and typhoid can also cause fever. Treatment depends on the cause, which is why assessment matters.",
    symptoms: [
      "Raised body temperature with chills or sweating.",
      "Body aches, headache and tiredness.",
      "Sore throat, runny nose or cough.",
      "Loss of appetite and weakness.",
      "Rash, vomiting or loose stools in some infections.",
    ],
    causes: [
      "Viral infections such as influenza and the common cold.",
      "Mosquito-borne infections such as dengue and malaria.",
      "Bacterial infections of the throat, chest, urine or gut.",
      "Contaminated food or water leading to typhoid or gastroenteritis.",
      "Close contact with infected people, especially in crowded places.",
      "Weakened immunity, for example in young children, older adults or people with diabetes.",
    ],
    diagnosis: [
      "Medical history, temperature check and physical examination.",
      "Blood tests such as a complete blood count when indicated.",
      "Tests for specific infections such as dengue, malaria or typhoid based on symptoms.",
      "Urine tests or chest imaging if needed.",
    ],
    options: [
      "Rest and drinking plenty of fluids to prevent dehydration.",
      "Fever-lowering medicines advised by a doctor, used as directed.",
      "Antibiotics only when a bacterial infection is diagnosed, as they do not work on viruses.",
      "Specific treatment for conditions such as malaria or typhoid once confirmed.",
      "Light, nutritious food and hygiene measures to avoid spreading infection.",
      "Hospital care for people who are dehydrated or seriously unwell.",
    ],
    whenToConsult: [
      "Fever lasting more than two to three days or recurring.",
      "Fever in infants, older adults or people with other long-term illnesses.",
      "Rash, severe headache, persistent vomiting or signs of dehydration.",
      "Seek urgent care for breathlessness, confusion, stiff neck, seizures, bleeding or very drowsy behaviour.",
    ],
    recovery: [
      "Most viral fevers improve within a few days to a week with rest and fluids.",
      "Return to work or school once the fever has settled and you feel well.",
      "Complete any prescribed treatment as advised and avoid self-medicating with antibiotics.",
      "Return for review if fever returns or new symptoms appear.",
    ],
    faqs: [
      {
        q: "Do I need antibiotics for every fever?",
        a: "No. Most fevers are viral and antibiotics do not help. They are prescribed only when a doctor finds a bacterial cause.",
      },
      {
        q: "What temperature is dangerous?",
        a: "The number alone is not the only guide. Very high fever, fever in infants or fever with warning signs needs prompt medical attention.",
      },
      {
        q: "How can I prevent dengue and similar infections?",
        a: "Avoid stagnant water around the home, use mosquito protection, wash hands often and drink safe water.",
      },
    ],
    related: ["asthma-treatment", "chronic-cough-treatment", "ear-infection-treatment"],
  },
  {
    slug: "asthma-treatment",
    name: "Asthma Treatment",
    speciality: "chest-physician",
    tagline: "Understand asthma triggers, symptoms and how control is achieved with the right plan.",
    intro:
      "Asthma is a long-term lung condition that causes episodes of wheeze, cough and breathlessness. It can be controlled well with the right approach and regular review. A chest physician can assess your airways and plan care.",
    whatIs:
      "In asthma the airways become inflamed and sensitive, and they narrow when exposed to triggers. This causes wheezing, chest tightness and breathlessness that can vary through the day. Asthma is managed rather than cured, and symptoms can be kept under control for most people.",
    symptoms: [
      "Wheezing, a whistling sound while breathing out.",
      "Shortness of breath, often episodic.",
      "Chest tightness.",
      "Cough, particularly at night or early morning.",
      "Symptoms triggered by dust, smoke, cold air, exercise or infections.",
    ],
    causes: [
      "Family history of asthma or allergies.",
      "Allergens such as dust mites, pollen, mould and pet dander.",
      "Air pollution, smoke and strong fumes.",
      "Respiratory infections, especially in childhood.",
      "Exercise, cold air or changes in weather.",
      "Certain workplace exposures or medicines in some people.",
    ],
    diagnosis: [
      "Medical history of symptoms and triggers, and chest examination.",
      "Spirometry or peak flow measurement to check airflow.",
      "Allergy tests in selected cases.",
      "Chest X-ray to rule out other causes when needed.",
    ],
    options: [
      "Identifying and avoiding personal triggers where possible.",
      "Inhaled preventer medicines to keep airway inflammation under control, as prescribed.",
      "Inhaled quick-relief medicines for sudden symptoms, as prescribed.",
      "Learning correct inhaler technique, which strongly affects benefit.",
      "A written action plan on what to do when symptoms worsen.",
      "Vaccinations and regular review to adjust treatment.",
    ],
    whenToConsult: [
      "Recurrent wheeze, cough or breathlessness.",
      "Symptoms waking you at night or limiting activity.",
      "Needing your quick-relief inhaler more often than usual.",
      "Seek emergency care for severe breathlessness, difficulty speaking, blue lips or no relief from the reliever inhaler.",
    ],
    recovery: [
      "With a regular plan, most people with asthma lead active lives.",
      "Take preventer medicines as prescribed even when you feel well.",
      "Avoid smoke and known triggers, and keep follow-up visits.",
      "Keep your action plan and inhaler handy at all times.",
    ],
    faqs: [
      {
        q: "Can asthma be cured?",
        a: "Asthma is a long-term condition that is managed. Good control means few or no symptoms and normal daily activity.",
      },
      {
        q: "Are inhalers safe for long-term use?",
        a: "Inhaled medicines deliver treatment directly to the lungs and are widely used under medical supervision. Discuss any concerns with your doctor.",
      },
      {
        q: "Can I exercise with asthma?",
        a: "Most people can and should stay active. Ask your doctor how to prepare and what to do if symptoms occur during exercise.",
      },
    ],
    related: ["copd-treatment", "chronic-cough-treatment", "sinus-treatment"],
  },
  {
    slug: "copd-treatment",
    name: "COPD Treatment",
    speciality: "chest-physician",
    tagline: "Learn how chronic obstructive pulmonary disease is diagnosed and managed to ease breathing and prevent flare-ups.",
    intro:
      "COPD is a long-term lung condition that makes breathing progressively harder. It cannot be cured, but symptoms and flare-ups can be reduced with proper care. Stopping smoking is the most important step for smokers.",
    whatIs:
      "COPD includes chronic bronchitis and emphysema, in which the airways are narrowed and the lungs are damaged. This leads to persistent cough, phlegm and breathlessness. It is most often linked to smoking or long-term exposure to smoke and pollutants, and it is managed rather than cured.",
    symptoms: [
      "Breathlessness, first on exertion and later at rest.",
      "Long-standing cough, often with phlegm.",
      "Wheezing or chest tightness.",
      "Frequent chest infections.",
      "Tiredness and reduced ability to do daily activities.",
    ],
    causes: [
      "Smoking cigarettes or bidis, the leading cause.",
      "Long-term exposure to smoke from chulha, biomass or coal cooking fuel.",
      "Occupational dust, fumes and chemicals.",
      "Air pollution.",
      "Repeated childhood lung infections or untreated asthma.",
      "Rarely, an inherited deficiency of a protective protein.",
    ],
    diagnosis: [
      "Medical history including smoking and exposure history.",
      "Spirometry, the key breathing test to confirm COPD.",
      "Chest X-ray or CT scan to look at the lungs.",
      "Oxygen level checks and blood tests when needed.",
    ],
    options: [
      "Stopping smoking and avoiding smoke and pollutants.",
      "Inhaled medicines to open the airways, as prescribed by a doctor.",
      "Pulmonary rehabilitation with exercise and breathing training.",
      "Vaccinations such as influenza and pneumococcal, as advised.",
      "Treatment of flare-ups, which may include medicines or hospital care.",
      "Oxygen therapy for people with low oxygen levels, if prescribed.",
    ],
    whenToConsult: [
      "Cough or breathlessness lasting more than a few weeks, especially in smokers.",
      "Increase in phlegm, change in its colour or worsening breathlessness.",
      "Frequent chest infections.",
      "Seek emergency care for severe breathlessness, blue lips, confusion or chest pain.",
    ],
    recovery: [
      "COPD is lifelong, and lung damage already present does not reverse.",
      "Quitting smoking slows further decline.",
      "Use inhalers regularly and correctly, and keep follow-up visits.",
      "Stay active as advised and avoid people with respiratory infections where possible.",
    ],
    faqs: [
      {
        q: "Is COPD the same as asthma?",
        a: "No. Both cause breathlessness, but COPD is usually linked to smoke exposure and is largely persistent, while asthma tends to vary and is often allergic.",
      },
      {
        q: "Can COPD be cured?",
        a: "There is no cure, but treatment can ease symptoms, reduce flare-ups and improve activity levels.",
      },
      {
        q: "Does quitting smoking help if I already have COPD?",
        a: "Yes. It is the most effective way to slow further lung damage. Ask your doctor about support to quit.",
      },
    ],
    related: ["asthma-treatment", "chronic-cough-treatment", "fever-and-viral-infection-treatment"],
  },
  {
    slug: "chronic-cough-treatment",
    name: "Chronic Cough Treatment",
    speciality: "chest-physician",
    tagline: "Find out why a cough can linger for weeks and how doctors look for its cause.",
    intro:
      "A cough that lasts more than eight weeks in adults is called chronic and should not be ignored. It has many possible causes, from allergy to lung conditions. Treatment depends on finding the underlying reason.",
    whatIs:
      "Chronic cough is a cough that continues for more than eight weeks in adults, or about four weeks in children. It is a symptom, not a disease in itself. Common causes include asthma, postnasal drip, acid reflux, smoking-related lung disease and infections such as tuberculosis.",
    symptoms: [
      "Persistent cough lasting many weeks, dry or with phlegm.",
      "Throat irritation or a frequent urge to clear the throat.",
      "Wheeze or breathlessness in some people.",
      "Cough that worsens at night or on lying down.",
      "Fever, night sweats or weight loss, which need prompt review.",
      "Coughing up blood, which needs urgent medical attention.",
    ],
    causes: [
      "Asthma, including cough-variant asthma.",
      "Postnasal drip from allergy or sinus problems.",
      "Acid reflux reaching the throat.",
      "Smoking, COPD and air pollution.",
      "Infections such as tuberculosis or lingering post-viral cough.",
      "Side effects of certain medicines.",
    ],
    diagnosis: [
      "Detailed history of cough pattern, triggers, smoking and exposures.",
      "Chest examination and chest X-ray.",
      "Spirometry to check for asthma or COPD.",
      "Sputum tests, including for tuberculosis, when indicated.",
      "Further tests such as CT scan or sinus and reflux evaluation if needed.",
    ],
    options: [
      "Treating the underlying cause, which is the main approach.",
      "Medicines for asthma, allergy or reflux if these are found.",
      "Specific long-course treatment if tuberculosis is confirmed.",
      "Stopping smoking and avoiding smoke, dust and other irritants.",
      "Steam, fluids and throat-soothing measures as advised.",
      "Review of current medicines that may contribute to cough.",
    ],
    whenToConsult: [
      "Cough lasting more than three to four weeks.",
      "Cough with fever, night sweats, weight loss or loss of appetite.",
      "Cough with breathlessness, wheeze or chest pain.",
      "Seek urgent care if you cough up blood or have severe breathlessness.",
    ],
    recovery: [
      "Cough usually improves once its cause is treated, though this can take weeks.",
      "Complete the full course of any prescribed treatment.",
      "Avoid smoke and known triggers during recovery.",
      "Return for review if the cough persists or changes.",
    ],
    faqs: [
      {
        q: "Is a long-lasting cough always tuberculosis?",
        a: "No, but TB is one possible cause in India, so testing is often advised when cough persists. Many other conditions also cause chronic cough.",
      },
      {
        q: "Will cough syrup fix a chronic cough?",
        a: "Syrups may only ease symptoms briefly. Lasting relief needs the cause to be identified and treated by a doctor.",
      },
      {
        q: "Can reflux cause cough?",
        a: "Yes. Acid reaching the throat can trigger cough, sometimes without typical heartburn. A doctor can assess this.",
      },
    ],
    related: ["asthma-treatment", "copd-treatment", "sinus-treatment"],
  },
  {
    slug: "acne-treatment",
    name: "Acne Treatment",
    speciality: "skin-vd",
    tagline: "Learn what causes acne, how it is graded and why early medical advice helps prevent scarring.",
    intro:
      "Acne is a common skin condition that affects many teenagers and adults. It can be managed, and early treatment can reduce the chance of scars. Prescription medicines need a doctor's advice and supervision.",
    whatIs:
      "Acne occurs when hair follicles become blocked with oil and dead skin cells, sometimes with bacterial involvement and inflammation. It causes pimples, blackheads, whiteheads and, in more severe forms, painful nodules. It commonly appears on the face, chest and back and tends to come and go.",
    symptoms: [
      "Blackheads and whiteheads.",
      "Red pimples or pus-filled spots.",
      "Painful lumps or cysts under the skin in severe acne.",
      "Oily skin.",
      "Dark marks or scars left after spots heal.",
    ],
    causes: [
      "Hormonal changes during puberty, menstrual cycles or pregnancy.",
      "Excess oil production by the skin glands.",
      "Family history of acne.",
      "Conditions such as PCOS in some women.",
      "Certain cosmetics, oily products and some medicines.",
      "Stress and picking or squeezing spots can worsen it.",
    ],
    diagnosis: [
      "Examination of the skin by a dermatologist, usually enough to diagnose acne.",
      "Questions about skin care, medicines, menstrual history and family history.",
      "Hormone tests or other investigations in selected cases, such as suspected PCOS.",
      "Assessment of severity and any scarring to plan treatment.",
    ],
    options: [
      "Gentle face cleansing and avoiding harsh scrubbing.",
      "Creams or gels applied to the skin, as prescribed by a doctor.",
      "Oral medicines for moderate to severe acne, which must be prescribed and monitored by a doctor.",
      "Hormonal approaches for selected women, under medical supervision.",
      "Procedures for scars, which a dermatologist may discuss once acne is controlled.",
      "Avoiding self-medication, steroid creams and squeezing of spots.",
    ],
    whenToConsult: [
      "Acne that is painful, widespread or leaving scars.",
      "No improvement after a few weeks of basic skin care.",
      "Acne with irregular periods, excess hair growth or weight gain.",
      "Acne affecting your confidence or emotional well-being.",
    ],
    recovery: [
      "Acne treatment usually takes weeks to months before clear improvement is seen.",
      "Use medicines exactly as prescribed and keep follow-up visits.",
      "Avoid picking spots to reduce scarring and dark marks.",
      "Sun protection and a simple skin-care routine support healing.",
    ],
    faqs: [
      {
        q: "Does diet cause acne?",
        a: "Evidence is mixed. Some people notice flare-ups with certain foods, but a balanced diet is sensible. A doctor can advise on your case.",
      },
      {
        q: "Can I use medicines from friends or the internet?",
        a: "It is better not to. Many acne medicines are prescription-only and need supervision, and steroid creams can worsen acne.",
      },
      {
        q: "Will acne leave permanent scars?",
        a: "Not always. Early, appropriate treatment lowers the chance of scarring, and options exist for scars once acne is under control.",
      },
    ],
    related: ["eczema-treatment", "fungal-skin-infection-treatment", "pcos-treatment"],
  },
  {
    slug: "eczema-treatment",
    name: "Eczema Treatment",
    speciality: "skin-vd",
    tagline: "Understand eczema, its triggers and how skin care and medical treatment keep flare-ups under control.",
    intro:
      "Eczema is a long-term skin condition that causes dry, itchy and inflamed skin. It tends to flare and settle, and can be controlled with regular care. A dermatologist can identify the type and plan treatment.",
    whatIs:
      "Eczema, also called dermatitis, is a group of conditions in which the skin barrier is weak and easily irritated. Atopic eczema is common in children and often runs in families with allergy or asthma. It is not contagious and is usually managed rather than cured.",
    symptoms: [
      "Dry, rough skin.",
      "Intense itching, often worse at night.",
      "Red or darkened patches, sometimes with small bumps.",
      "Oozing, crusting or cracking of the skin in flares.",
      "Thickened skin from long-term scratching.",
    ],
    causes: [
      "Family history of eczema, asthma or allergies.",
      "A weak skin barrier that loses moisture easily.",
      "Irritants such as soaps, detergents and harsh chemicals.",
      "Allergens such as dust mites, pollen or certain fabrics.",
      "Dry weather, heat and sweating.",
      "Stress and, in some people, certain foods.",
    ],
    diagnosis: [
      "Clinical examination of the skin and its pattern of distribution.",
      "History of triggers, family allergies and previous skin problems.",
      "Patch or allergy tests when contact allergy is suspected.",
      "Skin scraping or biopsy in uncertain cases to exclude other conditions.",
    ],
    options: [
      "Regular moisturising to protect the skin barrier.",
      "Gentle, fragrance-free cleansers and avoiding known triggers.",
      "Anti-inflammatory creams or ointments prescribed by a doctor for flares.",
      "Medicines to ease itching, as advised by a doctor.",
      "Treatment of skin infection if it develops.",
      "Additional treatments for severe eczema, decided by a dermatologist.",
    ],
    whenToConsult: [
      "Eczema that disturbs sleep or daily life.",
      "Skin that is weeping, painful or showing signs of infection.",
      "No improvement with regular moisturising.",
      "Seek prompt care if eczema is accompanied by fever or rapidly spreading redness.",
    ],
    recovery: [
      "Eczema often improves with consistent care but can flare again.",
      "Moisturise daily, even when the skin looks clear.",
      "Use prescribed creams as directed and avoid long-term use without supervision.",
      "Keep nails short and avoid scratching to protect the skin.",
    ],
    faqs: [
      {
        q: "Is eczema contagious?",
        a: "No. It cannot spread from person to person.",
      },
      {
        q: "Will my child outgrow eczema?",
        a: "Many children improve as they grow, though some continue to have symptoms. Ongoing skin care helps either way.",
      },
      {
        q: "Are steroid creams safe?",
        a: "When prescribed and used as directed by a doctor, they are an important part of treatment. Avoid using them without medical advice.",
      },
    ],
    related: ["acne-treatment", "fungal-skin-infection-treatment", "asthma-treatment"],
  },
];
