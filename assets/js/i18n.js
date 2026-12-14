// English / Romanian switch. English is written in the HTML; Romanian is applied by
// replacing visible text. The choice is kept in localStorage and applies on every page.
(function () {
  var RO = {
    // Shared
    'Grant per project': 'Grant pe proiect',
    '€25,000 – €200,000': '25.000 – 200.000 €',
    'Up to 90% of eligible costs': 'Până la 90% din costurile eligibile',
    'Bring advanced digital tools into your business, such as ERP, online sales, cloud services or automation.': 'Introduceți instrumente digitale avansate în firma dumneavoastră, de exemplu ERP, vânzări online, servicii cloud sau automatizare.',
    'Photo:': 'Foto:',
    'Skip to main content': 'Salt la conținutul principal',
    'Co-funded by the': 'Cofinanțat de',
    'European Union': 'Uniunea Europeană',
    'Bucharest-Ilfov Regional Programme 2021–2027': 'Programul Regional București-Ilfov 2021–2027',
    'Regional digitalisation grants': 'Granturi regionale pentru digitalizare',
    'Main': 'Principal',
    'How to apply': 'Cum aplicați',
    'Who can apply': 'Cine poate aplica',
    'How we evaluate': 'Cum evaluăm',
    'Get help': 'Ajutor',
    'Evaluator sign in': 'Autentificare evaluator',
    'This call': 'Acest apel',
    'Help': 'Ajutor',
    'Contact the helpdesk': 'Contactați biroul de asistență',
    'Common questions': 'Întrebări frecvente',
    'About this site': 'Despre acest site',
    'Accessibility statement': 'Declarație de accesibilitate',
    'Privacy and data protection': 'Confidențialitate și protecția datelor',
    'Cookies': 'Cookie-uri',
    'Co-funded by the European Union through the European Regional Development Fund. The views expressed are those of the programme and do not necessarily reflect those of the European Union.': 'Cofinanțat de Uniunea Europeană prin Fondul European de Dezvoltare Regională. Opiniile exprimate aparțin programului și nu reflectă neapărat poziția Uniunii Europene.',
    'Concept prototype': 'Prototip de concept',
    'Documents': 'Documente',
    'Related': 'Legături utile',
    'Contents': 'Cuprins',
    'Download': 'Descărcare',
    'External site': 'Site extern',

    // Titles
    'Digitalisation grants for SMEs in Bucharest and Ilfov · Digital BI': 'Granturi pentru digitalizarea IMM-urilor din București și Ilfov · Digital BI',
    'How applications are evaluated · Digital BI': 'Cum sunt evaluate cererile · Digital BI',
    'Evaluator dashboard · Digital BI': 'Panoul evaluatorului · Digital BI',
    'Evaluate DIG-2026-0417 · Digital BI': 'Evaluare DIG-2026-0417 · Digital BI',

    // Start page
    'Digitalisation grants for small and medium businesses': 'Granturi pentru digitalizarea întreprinderilor mici și mijlocii',
    'Apply for €25,000 to €200,000 to bring advanced digital tools into your business, such as ERP, online sales, cloud services or automation. The grant covers up to 90% of eligible costs.': 'Solicitați între 25.000 și 200.000 € pentru a introduce instrumente digitale avansate în firma dumneavoastră, de exemplu ERP, vânzări online, servicii cloud sau automatizare. Grantul acoperă până la 90% din costurile eligibile.',
    'Start your application': 'Începeți cererea',
    'Applications close at 23:59 on 31 March 2027.': 'Cererile se depun până la 31 martie 2027, ora 23:59.',
    'This call is part of the Bucharest-Ilfov Regional Programme 2021–2027, priority 1 “A more competitive region”. It is funded by the European Regional Development Fund and the national budget. The total budget is €25 million.': 'Apelul face parte din Programul Regional București-Ilfov 2021–2027, prioritatea 1 „O regiune mai competitivă”. Este finanțat din Fondul European de Dezvoltare Regională și de la bugetul de stat. Bugetul total este de 25 de milioane €.',
    'It is for companies that want to change how they work using digital technology, not just replace old computers. You will need to show where your company is today, what you want to change and how you will measure the result.': 'Apelul se adresează firmelor care vor să își schimbe modul de lucru cu ajutorul tehnologiei digitale, nu doar să înlocuiască calculatoarele vechi. Va trebui să arătați unde se află firma astăzi, ce doriți să schimbați și cum veți măsura rezultatul.',
    'Your company can apply if it:': 'Firma dumneavoastră poate aplica dacă:',
    'is a micro, small or medium enterprise registered in Romania, with its registered office in Bucharest or Ilfov': 'este o microîntreprindere, o întreprindere mică sau mijlocie înregistrată în România, cu sediul social în București sau Ilfov',
    'will carry out the project in Bucharest (any sector) or Ilfov county': 'va implementa proiectul în București (orice sector) sau în județul Ilfov',
    'has closed at least one full fiscal year and has not suspended its activity in that time': 'a încheiat cel puțin un exercițiu financiar complet și nu și-a suspendat activitatea în această perioadă',
    'can pay at least 10% of the eligible costs, plus any costs that are not eligible': 'poate plăti cel puțin 10% din costurile eligibile, plus eventualele costuri neeligibile',
    'has a digital maturity assessment, or will get one before applying': 'are o evaluare a maturității digitale sau o va obține înainte de depunere',
    'IT companies can apply too, as long as the project digitalises their own business rather than building products to sell.': 'Pot aplica și firmele IT, cu condiția ca proiectul să le digitalizeze propria activitate, nu să dezvolte produse pentru vânzare.',
    'The grant counts as de minimis aid. The total de minimis aid your company receives over 3 fiscal years must stay under €300,000.': 'Grantul este ajutor de minimis. Totalul ajutoarelor de minimis primite de firmă în 3 exerciții financiare trebuie să rămână sub 300.000 €.',
    'Large companies, NGOs and public bodies cannot apply for this call.': 'Întreprinderile mari, ONG-urile și instituțiile publice nu pot aplica la acest apel.',
    'What you can get': 'Ce puteți obține',
    'Grant': 'Grant',
    '€25,000 to €200,000 per project': 'Între 25.000 și 200.000 € pe proiect',
    'Share of costs covered': 'Partea din costuri acoperită',
    'Up to 90% of eligible costs. You pay at least 10%.': 'Până la 90% din costurile eligibile. Dumneavoastră plătiți cel puțin 10%.',
    'Project length': 'Durata proiectului',
    'Up to 24 months, finishing by 31 December 2029': 'Maximum 24 de luni, cu finalizare până la 31 decembrie 2029',
    'After the project': 'După proiect',
    'You must keep the systems in use for 3 years': 'Sistemele trebuie menținute în funcțiune 3 ani',
    'What the money can pay for': 'Ce se poate finanța',
    'business software such as ERP, CRM, accounting or stock management, including licences and setting it up': 'software de afaceri precum ERP, CRM, contabilitate sau gestiune stocuri, inclusiv licențe și implementare',
    'online shops, booking systems and other e-commerce tools': 'magazine online, sisteme de rezervări și alte instrumente de comerț electronic',
    'cloud services, data storage and cybersecurity': 'servicii cloud, stocare de date și securitate cibernetică',
    'process automation (RPA), connected sensors (IoT), data analysis and AI tools': 'automatizarea proceselor (RPA), senzori conectați (IoT), analiză de date și instrumente de inteligență artificială',
    'hardware that the new systems need to work, such as servers, scanners or terminals': 'echipamente necesare funcționării noilor sisteme, precum servere, scanere sau terminale',
    'moving your data into the new systems': 'migrarea datelor în noile sisteme',
    'training your staff to use them': 'instruirea personalului pentru utilizarea lor',
    'What it cannot pay for': 'Ce nu se poate finanța',
    'anything bought or started before you sign the funding contract': 'orice achiziție sau activitate începută înainte de semnarea contractului de finanțare',
    'laptops, phones or office software on their own, not as part of a wider solution': 'laptopuri, telefoane sau programe de birou cumpărate separat, nu ca parte a unei soluții mai ample',
    'purchases from companies linked to yours': 'achiziții de la firme legate de a dumneavoastră',
    'consultancy fees for writing the application': 'servicii de consultanță pentru scrierea cererii',
    'Check you can apply': 'Verificați dacă puteți aplica',
    'Answer the 5 questions': 'Răspundeți la cele 5 întrebări',
    'in the eligibility check': 'din verificarea eligibilității',
    'below.': 'de mai jos.',
    'Get a digital maturity assessment': 'Obțineți evaluarea maturității digitale',
    'A European Digital Innovation Hub (EDIH) can assess your company for free. The report shows your current level and is part of your application.': 'Un centru european de inovare digitală (EDIH) vă poate evalua firma gratuit. Raportul arată nivelul actual și face parte din cerere.',
    'Allow 1 to 2 weeks.': 'Durează 1–2 săptămâni.',
    'Write your digital transformation plan': 'Scrieți planul de transformare digitală',
    'Use the template in the applicant guide. Describe the problem, the solution you have chosen, the suppliers, the timeline and the results you expect.': 'Folosiți modelul din ghidul solicitantului. Descrieți problema, soluția aleasă, furnizorii, calendarul și rezultatele așteptate.',
    'Apply in MySMIS': 'Depuneți cererea în MySMIS',
    'Submit the application form, the plan, price offers and your latest financial statements.': 'Încărcați cererea de finanțare, planul, ofertele de preț și ultimele situații financiare.',
    'Evaluation and contract': 'Evaluare și contractare',
    '2 evaluators score your application separately. Applications that pass are funded in order of score until the budget is used. You get your full scorecard either way.': 'Doi evaluatori punctează cererea separat. Cererile care trec pragul sunt finanțate în ordinea punctajului, până la epuizarea bugetului. Primiți fișa completă de punctaj în orice caz.',
    'About 8 weeks from the closing date.': 'Aproximativ 8 săptămâni de la închiderea apelului.',
    'Check if you can apply': 'Verificați dacă puteți aplica',
    'This takes about a minute. Your answers are not saved.': 'Durează cam un minut. Răspunsurile nu sunt salvate.',
    'Is your company a small or medium enterprise with its registered office in Bucharest or Ilfov?': 'Firma dumneavoastră este IMM și are sediul social în București sau Ilfov?',
    'Yes': 'Da',
    'No': 'Nu',
    'Has your company closed at least one full fiscal year?': 'Firma a încheiat cel puțin un exercițiu financiar complet?',
    'Can your company pay at least 10% of the project costs?': 'Firma poate plăti cel puțin 10% din costurile proiectului?',
    'No or not sure': 'Nu sau nu știu sigur',
    'Will the project introduce new systems, such as ERP, online sales, cloud or automation?': 'Proiectul introduce sisteme noi, precum ERP, vânzări online, cloud sau automatizare?',
    'No, mainly new computers': 'Nu, în principal calculatoare noi',
    'Has your company received less than €100,000 de minimis aid in the last 3 years?': 'Firma a primit mai puțin de 100.000 € ajutor de minimis în ultimii 3 ani?',
    'Only micro, small and medium enterprises with their registered office in Bucharest or Ilfov can apply.': 'Pot aplica doar microîntreprinderile și IMM-urile cu sediul social în București sau Ilfov.',
    'You need one closed fiscal year. If yours closes soon, you can apply in the next call.': 'Aveți nevoie de un exercițiu financiar încheiat. Dacă al dumneavoastră se încheie curând, puteți aplica la următorul apel.',
    'You must pay at least 10% of eligible costs yourself, plus any costs that are not eligible.': 'Trebuie să plătiți din surse proprii cel puțin 10% din costurile eligibile, plus eventualele costuri neeligibile.',
    'The project must introduce new digital systems, not only replace computers or office software.': 'Proiectul trebuie să introducă sisteme digitale noi, nu doar să înlocuiască calculatoare sau programe de birou.',
    'The grant counts towards the €300,000 de minimis limit. Ask the helpdesk to check how much room you have left.': 'Grantul se include în plafonul de minimis de 300.000 €. Cereți biroului de asistență să verifice cât mai aveți disponibil.',
    'You can probably apply': 'Probabil puteți aplica',
    'Based on your answers, your company meets the basic conditions.': 'Pe baza răspunsurilor, firma îndeplinește condițiile de bază.',
    'You could get €25,000 to €200,000, up to 90% of eligible costs': 'Puteți obține între 25.000 și 200.000 €, până la 90% din costurile eligibile',
    'Next, book a free digital maturity assessment': 'Apoi, programați o evaluare gratuită a maturității digitale',
    'Then prepare your digital transformation plan': 'Pregătiți apoi planul de transformare digitală',
    'Read the applicant guide': 'Citiți ghidul solicitantului',
    'You may not be able to apply yet': 'Este posibil să nu puteți aplica încă',
    'if you are not sure.': 'dacă nu sunteți sigur.',
    'How applications are assessed': 'Cum sunt evaluate cererile',
    'Applications are scored out of 100 against a published grid with 4 criteria:': 'Cererile primesc până la 100 de puncte, pe baza unei grile publice cu 4 criterii:',
    'Criterion': 'Criteriu',
    'Points': 'Puncte',
    'Digital maturity and need': 'Maturitate digitală și nevoie',
    'Quality of the digital solution': 'Calitatea soluției digitale',
    'Financial capacity and budget': 'Capacitate financiară și buget',
    'Sustainability and horizontal principles': 'Sustenabilitate și principii orizontale',
    'You need at least 50 points to pass. You will see every score and the reason for it.': 'Aveți nevoie de cel puțin 50 de puncte. Veți vedea fiecare punctaj și motivul acordării lui.',
    'Read how applications are evaluated': 'Aflați cum sunt evaluate cererile',
    'What is a digital maturity assessment?': 'Ce este evaluarea maturității digitale?',
    'A short, standard questionnaire and interview that measures how your company uses digital technology today. European Digital Innovation Hubs do it for free. Your project is scored partly on how far it moves you up from this starting level.': 'Un chestionar standard scurt și un interviu care arată cum folosește firma tehnologia digitală astăzi. Centrele europene de inovare digitală o fac gratuit. Proiectul este punctat și în funcție de cât de mult vă ridică față de acest nivel de pornire.',
    'Can we use the grant just to buy new laptops?': 'Putem folosi grantul doar pentru laptopuri noi?',
    'No. Hardware is only eligible when the new systems need it. Replacing computers on its own does not count as digitalisation for this call.': 'Nu. Echipamentele sunt eligibile doar dacă noile sisteme au nevoie de ele. Simpla înlocuire a calculatoarelor nu este considerată digitalizare în acest apel.',
    'We are an IT company. Can we apply?': 'Suntem o firmă IT. Putem aplica?',
    'Yes, if the project digitalises how your own company works, for example a new ERP or CRM. You cannot use the grant to develop software to sell.': 'Da, dacă proiectul digitalizează modul de lucru al propriei firme, de exemplu un ERP sau CRM nou. Nu puteți folosi grantul pentru a dezvolta software destinat vânzării.',
    'Can we buy the software from a company we are linked to?': 'Putem cumpăra software-ul de la o firmă cu care suntem legați?',
    'No. Purchases from linked companies are not eligible. You need at least 2 offers from unrelated suppliers for each major item.': 'Nu. Achizițiile de la firme legate nu sunt eligibile. Aveți nevoie de cel puțin 2 oferte de la furnizori independenți pentru fiecare achiziție importantă.',
    'Can we start before the contract is signed?': 'Putem începe înainte de semnarea contractului?',
    'You can prepare, but any cost incurred before you sign the funding contract is not eligible.': 'Vă puteți pregăti, dar orice cost făcut înainte de semnarea contractului de finanțare nu este eligibil.',
    'Do subscriptions such as cloud software count?': 'Abonamentele, de exemplu software în cloud, sunt eligibile?',
    'Yes, for the length of the project. After that, you pay for them yourself to keep the systems running for 3 years.': 'Da, pe durata proiectului. După aceea le plătiți dumneavoastră, pentru a menține sistemele în funcțiune 3 ani.',
    'Helpdesk': 'Birou de asistență',
    'Telephone: +40 21 000 0000': 'Telefon: +40 21 000 0000',
    'Email:': 'E-mail:',
    'Monday to Friday, 9am to 5pm': 'Luni–vineri, 9:00–17:00',
    'We usually reply to emails within one working day. The helpdesk is free.': 'De obicei răspundem la e-mailuri într-o zi lucrătoare. Asistența este gratuită.',
    'Key dates': 'Date importante',
    'Call opened': 'Lansarea apelului',
    '1 December 2026': '1 decembrie 2026',
    'Applications close': 'Închiderea apelului',
    '31 March 2027, 23:59': '31 martie 2027, ora 23:59',
    'Results': 'Rezultate',
    'June 2027': 'iunie 2027',
    'Projects must finish by': 'Proiectele se finalizează până la',
    '31 December 2029': '31 decembrie 2029',
    'Applicant guide': 'Ghidul solicitantului',
    'List of eligible costs': 'Lista costurilor eligibile',
    'Scoring grid': 'Grila de punctaj',
    'Find a Digital Innovation Hub': 'Găsiți un centru de inovare digitală',
    'Digital transformation plan template': 'Model de plan de transformare digitală',
    'How applications are evaluated': 'Cum sunt evaluate cererile',

    // Evaluation guidance page
    'Digitalisation grants': 'Granturi pentru digitalizare',
    'Every full application is scored out of 100 by 2 evaluators working separately. This page sets out what they check and how they give points. The grid looks mainly at where your company starts, how well the digital solution fits the problem, and whether the business can pay for and keep it.': 'Fiecare cerere completă este punctată din 100 de doi evaluatori care lucrează separat. Această pagină arată ce verifică și cum acordă punctele. Grila urmărește în principal nivelul de pornire al firmei, cât de bine răspunde soluția digitală problemei și dacă firma o poate finanța și menține.',
    'Overview': 'Pe scurt',
    'Maximum score': 'Punctaj maxim',
    '100 points': '100 de puncte',
    'Pass mark': 'Prag minim',
    '50 points, with no zero on an eliminatory criterion': '50 de puncte, fără zero la un criteriu eliminatoriu',
    'Evaluators per application': 'Evaluatori pe cerere',
    '2, plus a third if their scores differ by more than 10 points': '2, plus un al treilea dacă punctajele diferă cu peste 10 puncte',
    'Time taken': 'Durată',
    'Up to 20 working days, not counting time to answer clarifications': 'Până la 20 de zile lucrătoare, fără timpul de răspuns la clarificări',
    'Stages': 'Etape',
    'Administrative check': 'Verificarea administrativă',
    'The secretariat checks the application is complete and signed.': 'Secretariatul verifică dacă cererea este completă și semnată.',
    '3 working days. Pass or fail.': '3 zile lucrătoare. Admis sau respins.',
    'Eligibility check': 'Verificarea eligibilității',
    'The secretariat checks the company, the project and the costs meet the rules of the call.': 'Secretariatul verifică dacă firma, proiectul și costurile respectă regulile apelului.',
    '5 working days. Pass or fail.': '5 zile lucrătoare. Admis sau respins.',
    'Technical and financial evaluation': 'Evaluarea tehnică și financiară',
    '2 evaluators score the application against the grid below. They cannot see each other’s scores until both have finished.': 'Doi evaluatori punctează cererea pe baza grilei de mai jos. Nu văd punctajul celuilalt până când amândoi termină.',
    '10 working days.': '10 zile lucrătoare.',
    'Clarifications': 'Clarificări',
    'If something is missing or unclear, we ask you before taking points away. You have 5 working days to reply, and we can ask up to twice.': 'Dacă ceva lipsește sau nu este clar, vă întrebăm înainte de a scădea puncte. Aveți 5 zile lucrătoare pentru răspuns și putem cere clarificări de cel mult două ori.',
    'Final score': 'Punctajul final',
    'The call manager checks both evaluations and confirms the final score, which is the average of the 2 scores.': 'Managerul apelului verifică ambele evaluări și confirmă punctajul final, care este media celor două punctaje.',
    '2 working days.': '2 zile lucrătoare.',
    'Result and appeal': 'Rezultat și contestație',
    'You get your full scorecard, including the reason for every score. You can appeal within 10 working days.': 'Primiți fișa completă de punctaj, cu motivarea fiecărui punctaj. Puteți depune contestație în 10 zile lucrătoare.',
    'The grid has 4 criteria and 16 sub-criteria. Open a sub-criterion to see how its points are given.': 'Grila are 4 criterii și 16 subcriterii. Deschideți un subcriteriu pentru a vedea cum se acordă punctele.',
    'Sub-criteria marked': 'Subcriteriile marcate',
    'Eliminatory': 'Eliminatoriu',
    'end the evaluation if they score 0.': 'încheie evaluarea dacă primesc 0 puncte.',
    'Option': 'Variantă',
    'Result': 'Rezultat',
    'Formula:': 'Formulă:',
    'Rules evaluators follow': 'Reguli pentru evaluatori',
    'Evidence only': 'Doar pe bază de dovezi',
    'Points are given only for what the application and its annexes show. A statement without supporting documents is treated as missing.': 'Punctele se acordă doar pentru ce arată cererea și anexele ei. O afirmație fără documente justificative este considerată lipsă.',
    'Working separately': 'Evaluare independentă',
    'Before opening an application, each evaluator signs a declaration that they have no conflict of interest and will keep the application confidential.': 'Înainte de a deschide o cerere, fiecare evaluator semnează o declarație că nu se află în conflict de interese și că păstrează confidențialitatea cererii.',
    'When scores differ': 'Când punctajele diferă',
    'If the 2 totals differ by more than 10 points, or they disagree on an eliminatory criterion, a third evaluator scores the application. The final score is the average of the 2 closest scores.': 'Dacă cele două totaluri diferă cu peste 10 puncte sau evaluatorii nu sunt de acord la un criteriu eliminatoriu, un al treilea evaluator punctează cererea. Punctajul final este media celor mai apropiate două punctaje.',
    'Equal scores': 'Punctaje egale',
    'If 2 applications have the same score, the one with more points on criterion A comes first. If they are still equal, the one submitted first comes first.': 'Dacă două cereri au același punctaj, este prima cea cu mai multe puncte la criteriul A. Dacă egalitatea se menține, este prima cererea depusă mai devreme.',
    'Worked example': 'Exemplu',
    'A furniture maker in Ilfov applying for €162,000 for an ERP system, an online shop and production tracking, scored by 2 evaluators.': 'Un producător de mobilă din Ilfov solicită 162.000 € pentru un sistem ERP, un magazin online și urmărirea producției. Cererea este punctată de doi evaluatori.',
    'Evaluator 1': 'Evaluator 1',
    'Evaluator 2': 'Evaluator 2',
    'Maximum': 'Maxim',
    'Total': 'Total',
    'The scores differ by 2 points, so no third evaluator is needed. The final score is 75.5, which is above the pass mark.': 'Punctajele diferă cu 2 puncte, deci nu este nevoie de un al treilea evaluator. Punctajul final este 75,5, peste pragul minim.',
    'PDF, 180 KB, 9 pages': 'PDF, 180 KB, 9 pagini',

    // Grid (criteria.js)
    'Does the company understand where it stands digitally, and will the project move it forward?': 'Știe firma unde se află din punct de vedere digital și o va duce proiectul mai departe?',
    'Progress in digital maturity': 'Progres în maturitatea digitală',
    'Compare the maturity level in the assessment with the level the project targets at the end.': 'Comparați nivelul de maturitate din evaluare cu nivelul țintit la finalul proiectului.',
    'Digital maturity assessment report (DMA)': 'Raportul de evaluare a maturității digitale (DMA)',
    'Moves up 2 or more maturity levels': 'Crește cu 2 sau mai multe niveluri de maturitate',
    'Moves up 1 maturity level': 'Crește cu 1 nivel de maturitate',
    'No change in maturity level': 'Nivelul de maturitate nu se schimbă',
    'Clear link between problem, solution and results': 'Legătură clară între problemă, soluție și rezultate',
    'The plan should name a business problem, show how the technology solves it and set results to measure.': 'Planul trebuie să numească o problemă a afacerii, să arate cum o rezolvă tehnologia și să stabilească rezultate măsurabile.',
    'Application form · Section 2, Digital transformation plan': 'Cererea de finanțare · Secțiunea 2, Planul de transformare digitală',
    'Clear and consistent throughout': 'Clară și coerentă de la un capăt la altul',
    'Partly consistent': 'Parțial coerentă',
    'Weak or missing': 'Slabă sau lipsă',
    'Is the solution well chosen, well planned and safe, and will staff be able to use it?': 'Este soluția bine aleasă, bine planificată și sigură, iar personalul o va putea folosi?',
    'Advanced digital technologies used': 'Tehnologii digitale avansate utilizate',
    'For example ERP, CRM, e-commerce, cloud services, process automation (RPA), IoT, data analytics or AI. Integrated systems count once each.': 'De exemplu ERP, CRM, comerț electronic, servicii cloud, automatizarea proceselor (RPA), IoT, analiză de date sau inteligență artificială. Sistemele integrate se numără o singură dată fiecare.',
    'Digital transformation plan · Annex 3 List of investments': 'Planul de transformare digitală · Anexa 3 Lista investițiilor',
    '3 or more technologies, integrated with each other': '3 sau mai multe tehnologii, integrate între ele',
    '2 technologies': '2 tehnologii',
    '1 technology': '1 tehnologie',
    'Only basic hardware or office software': 'Doar echipamente de bază sau programe de birou',
    'Implementation plan': 'Planul de implementare',
    'Look for milestones, a named integrator or supplier, data migration and a go-live date within 24 months.': 'Căutați etape intermediare, un integrator sau furnizor ales, migrarea datelor și o dată de punere în funcțiune în cel mult 24 de luni.',
    'Digital transformation plan · Section 4': 'Planul de transformare digitală · Secțiunea 4',
    'Detailed, with milestones and supplier chosen': 'Detaliat, cu etape și furnizor ales',
    'Outline only, milestones unclear': 'Doar schițat, etape neclare',
    'No usable plan': 'Fără un plan utilizabil',
    'Cybersecurity and data protection': 'Securitate cibernetică și protecția datelor',
    'Digital transformation plan · Section 5': 'Planul de transformare digitală · Secțiunea 5',
    'Documented measures (backups, access control, GDPR)': 'Măsuri documentate (copii de siguranță, control acces, GDPR)',
    'Some measures mentioned': 'Unele măsuri menționate',
    'Not addressed': 'Neabordat',
    'Digital skills training for staff': 'Instruirea personalului în competențe digitale',
    'Annex 3 · Training plan': 'Anexa 3 · Planul de instruire',
    'Half or more of staff trained': 'Jumătate sau mai mult din personal instruit',
    '20% to 49% of staff trained': 'Între 20% și 49% din personal instruit',
    'Less than 20% of staff trained': 'Sub 20% din personal instruit',
    'Measurable results': 'Rezultate măsurabile',
    'For example order processing time, share of online sales or stock errors, with a starting value and a target.': 'De exemplu timpul de procesare a comenzilor, ponderea vânzărilor online sau erorile de stoc, cu o valoare de pornire și o țintă.',
    'Application form · Indicators': 'Cererea de finanțare · Indicatori',
    'Starting values and targets for each result': 'Valori de pornire și ținte pentru fiecare rezultat',
    'Targets without starting values': 'Ținte fără valori de pornire',
    'No measurable results': 'Fără rezultate măsurabile',
    'Can the company pay its share and carry the project, and are costs justified?': 'Poate firma să își plătească partea și să susțină proiectul, iar costurile sunt justificate?',
    'All required annexes submitted and complete': 'Toate anexele obligatorii depuse și complete',
    'An annex submitted blank or incomplete counts as not submitted.': 'O anexă depusă goală sau incompletă este considerată nedepusă.',
    'Attached documents list': 'Lista documentelor atașate',
    'Yes, all complete': 'Da, toate complete',
    'Grant compared with turnover': 'Grantul raportat la cifra de afaceri',
    'Ratio between the grant requested and last year’s turnover.': 'Raportul dintre grantul solicitat și cifra de afaceri de anul trecut.',
    'Budget · Financial statements (ANAF)': 'Buget · Situații financiare (ANAF)',
    'r = Grant ÷ Turnover': 'r = Grant ÷ Cifra de afaceri',
    'Grant requested (€)': 'Grant solicitat (€)',
    'Turnover last year (€)': 'Cifra de afaceri anul trecut (€)',
    'Profitability rate': 'Rata profitabilității',
    'Net profit as a percentage of turnover, last closed fiscal year.': 'Profitul net ca procent din cifra de afaceri, ultimul exercițiu financiar încheiat.',
    'Financial statements (ANAF)': 'Situații financiare (ANAF)',
    'RP% = Net profit ÷ Turnover × 100': 'RP% = Profit net ÷ Cifra de afaceri × 100',
    'Net profit (€)': 'Profit net (€)',
    'Turnover (€)': 'Cifra de afaceri (€)',
    'General solvency ratio': 'Rata solvabilității generale',
    'Total assets divided by total liabilities.': 'Totalul activelor împărțit la totalul datoriilor.',
    'RSG = Total assets ÷ Total liabilities': 'RSG = Total active ÷ Total datorii',
    'Total assets (€)': 'Total active (€)',
    'Total liabilities (€)': 'Total datorii (€)',
    'Costs backed by price offers': 'Costuri justificate prin oferte de preț',
    'Each major item should have at least 2 comparable offers from unrelated suppliers.': 'Fiecare achiziție importantă trebuie să aibă cel puțin 2 oferte comparabile de la furnizori independenți.',
    'Annex 4 · Price offers': 'Anexa 4 · Oferte de preț',
    'All major items backed by 2 or more offers': 'Toate achizițiile importante au 2 sau mai multe oferte',
    'Some items backed': 'Doar unele achiziții au oferte',
    'Not backed': 'Fără oferte',
    'Own contribution above the minimum': 'Contribuție proprie peste minim',
    'The applicant must pay at least 10% of eligible costs. A higher share scores more.': 'Solicitantul trebuie să plătească cel puțin 10% din costurile eligibile. O contribuție mai mare primește mai multe puncte.',
    'Budget': 'Buget',
    'CS% = Own contribution ÷ Eligible costs × 100': 'CS% = Contribuție proprie ÷ Costuri eligibile × 100',
    'Own contribution (€)': 'Contribuție proprie (€)',
    'Total eligible costs (€)': 'Total costuri eligibile (€)',
    'Will the systems still be used after the project, and does the project respect EU principles?': 'Vor fi folosite sistemele și după proiect, iar proiectul respectă principiile UE?',
    'Systems kept running for 3 years': 'Sisteme menținute în funcțiune 3 ani',
    'Digital transformation plan · Section 6': 'Planul de transformare digitală · Secțiunea 6',
    'Maintenance contract and a named internal owner': 'Contract de mentenanță și un responsabil intern desemnat',
    'One of the two': 'Doar unul dintre ele',
    'Neither': 'Niciunul',
    'Energy-efficient and green IT': 'IT eficient energetic și ecologic',
    'Application form · Section 6, DNSH': 'Cererea de finanțare · Secțiunea 6, DNSH',
    'Concrete measures (cloud, efficient equipment, recycling)': 'Măsuri concrete (cloud, echipamente eficiente, reciclare)',
    'General commitment only': 'Doar un angajament general',
    'Equal opportunities and accessibility': 'Egalitate de șanse și accesibilitate',
    'Application form · Section 6': 'Cererea de finanțare · Secțiunea 6',
    'Concrete measures, for example accessible online services': 'Măsuri concrete, de exemplu servicii online accesibile',

    // Evaluator portal
    'Evaluator portal': 'Portalul evaluatorului',
    'Evaluator': 'Evaluator',
    'My evaluations': 'Evaluările mele',
    'Dashboard': 'Panou',
    'Reconciliation': 'Reconciliere',
    'Reports': 'Rapoarte',
    'Call PRBI/2026/P1': 'Apel PRBI/2026/P1',
    'Open menu': 'Deschide meniul',
    'Back to dashboard': 'Înapoi la panou',
    'Sample data': 'Date de exemplu',
    'Good morning, Elena': 'Bună dimineața, Elena',
    'Monday, 14 December 2026': 'Luni, 14 decembrie 2026',
    '4 evaluations due this week': '4 evaluări de finalizat săptămâna aceasta',
    'Search by SMIS code or applicant': 'Căutați după cod SMIS sau solicitant',
    'Assigned to me': 'Alocate mie',
    'In progress': 'În lucru',
    'Waiting for clarification': 'În așteptarea clarificărilor',
    'Submitted': 'Trimise',
    'My average score': 'Punctajul meu mediu',
    'Call average 64.2': 'Media apelului 64,2',
    'My queue': 'Lista mea',
    'All': 'Toate',
    'Not started': 'Neîncepută',
    'Clarification': 'Clarificare',
    'Application': 'Cerere',
    'Status': 'Stare',
    'Progress': 'Progres',
    'My score': 'Punctajul meu',
    'Due': 'Termen',
    'Sign declaration to start': 'Semnați declarația pentru a începe',
    'Due this week': 'Termene săptămâna aceasta',
    'Dec': 'dec.',
    'ERP, online shop and production tracking': 'ERP, magazin online și urmărirea producției',
    'Furniture': 'Mobilă',
    'Order portal and delivery routing': 'Portal de comenzi și rutarea livrărilor',
    'Food production': 'Producție alimentară',
    'Patient records and online booking': 'Fișe de pacient și programări online',
    'Health services': 'Servicii medicale',
    'Fleet tracking and warehouse scanning': 'Monitorizarea flotei și scanare în depozit',
    'Logistics': 'Logistică',
    'Print job automation (RPA)': 'Automatizarea comenzilor de tipar (RPA)',
    'Printing': 'Tipografie',
    'Farm sensors and cloud ERP': 'Senzori agricoli și ERP în cloud',
    'Agriculture': 'Agricultură',
    'Cloud BIM and secure file sharing': 'BIM în cloud și partajare securizată a fișierelor',
    'Architecture': 'Arhitectură',
    'Booking engine and CRM': 'Motor de rezervări și CRM',
    'Hospitality': 'Ospitalitate',
    'Machine monitoring (IoT) and MES': 'Monitorizarea utilajelor (IoT) și MES',
    'Manufacturing': 'Producție industrială',
    'Integrated ERP, online shop and production tracking': 'ERP integrat, magazin online și urmărirea producției',
    'Conflict-of-interest and confidentiality declaration signed 12 Dec 2026, 09:14': 'Declarația de conflict de interese și confidențialitate semnată la 12 dec. 2026, 09:14',
    'No conflict declared': 'Fără conflict de interese',
    'Evaluation criteria': 'Criterii de evaluare',
    'Digital need': 'Nevoie digitală',
    'Solution': 'Soluție',
    'Finances': 'Finanțe',
    'Sustainability': 'Sustenabilitate',
    'Evaluation justification': 'Justificarea evaluării',
    'Enter your justification…': 'Introduceți justificarea…',
    'Request clarification from applicant': 'Cereți clarificări solicitantului',
    'Clarification requested from applicant (click to undo)': 'Clarificări cerute solicitantului (clic pentru anulare)',
    'Changes saved automatically': 'Modificările se salvează automat',
    '✓ Saved': '✓ Salvat',
    'Saving…': 'Se salvează…',
    'Summary': 'Rezumat',
    'On track': 'Pe drumul bun',
    'Would be rejected': 'Ar fi respinsă',
    'Below pass mark': 'Sub pragul minim',
    '/ 100 points': '/ 100 puncte',
    'Pass mark 50': 'Prag minim 50',
    'Completed': 'Finalizate',
    'None': 'Niciuna',
    'Submit evaluation': 'Trimiteți evaluarea',
    'Evaluation submitted. Scores are locked until reconciliation (prototype, nothing is saved).': 'Evaluare trimisă. Punctajele sunt blocate până la reconciliere (prototip, nu se salvează nimic).',
    'Application documents': 'Documentele cererii',
    'Application form': 'Cererea de finanțare',
    'Digital transformation plan': 'Planul de transformare digitală',
    'Annex 3 · Investments and budget': 'Anexa 3 · Investiții și buget',
    'Financial statements 2025': 'Situații financiare 2025',
    'Filed with ANAF': 'Depuse la ANAF',
    'Price offers': 'Oferte de preț',
    'Digital maturity assessment': 'Evaluarea maturității digitale',
    'EDIH report, Oct 2026': 'Raport EDIH, oct. 2026',
    '← Previous': '← Înapoi',
    'Review and submit': 'Verificați și trimiteți',
    'Select the option that best matches the evidence in the application.': 'Alegeți varianta care corespunde cel mai bine dovezilor din cerere.',
    'Enter both figures': 'Introduceți ambele valori',
    'Formula': 'Formulă',
    '· rejection': '· respingere',
    'Assessment by the regional EDIH (Oct 2026) places the company at level 1, basic. The plan targets level 3, intermediate (DMA report p. 4; Plan §2).': 'Evaluarea făcută de EDIH-ul regional (oct. 2026) plasează firma la nivelul 1, de bază. Planul țintește nivelul 3, intermediar (raport DMA p. 4; Plan §2).',
    'Orders are taken by phone and tracked in spreadsheets; the plan links each problem to a module and a target (Plan §3, table 2).': 'Comenzile se preiau telefonic și se urmăresc în foi de calcul; planul leagă fiecare problemă de un modul și o țintă (Plan §3, tabelul 2).',
    'ERP and B2B/B2C online shop, integrated through the ERP stock module. Production tracking uses barcode scanners only, not IoT.': 'ERP și magazin online B2B/B2C, integrate prin modulul de stocuri al ERP-ului. Urmărirea producției folosește doar scanere de coduri de bare, nu IoT.',
    '18-month timeline with 6 milestones; implementation partner selected after 3 offers (Plan §5).': 'Calendar de 18 luni cu 6 etape; partenerul de implementare a fost ales după 3 oferte (Plan §5).',
    'Daily cloud backups and user roles described. No GDPR assessment for the online shop.': 'Sunt descrise copii de siguranță zilnice în cloud și roluri de utilizator. Lipsește evaluarea GDPR pentru magazinul online.',
    '14 of 22 staff to be trained on the ERP; training offer attached (Annex 3, line 9).': '14 din 22 de angajați vor fi instruiți pe ERP; oferta de instruire este atașată (Anexa 3, linia 9).',
    'All mandatory annexes uploaded, signed and complete.': 'Toate anexele obligatorii sunt încărcate, semnate și complete.',
    'Turnover from 2025 statements filed with ANAF.': 'Cifra de afaceri din situațiile pe 2025 depuse la ANAF.',
    'Net profit and turnover from 2025 statements.': 'Profitul net și cifra de afaceri din situațiile pe 2025.',
    'Balance sheet 2025.': 'Bilanțul 2025.',
    'Only 1 offer for the production scanners (€11,400). Asked for a second offer.': 'O singură ofertă pentru scanerele de producție (11.400 €). S-a cerut a doua ofertă.'
  };

  var PATTERNS = [
    [/^Step (\d)$/, function (m) { return 'Pasul ' + m[1]; }],
    [/^(\d\.\d) (.+) \(up to (\d+) points?\)$/, function (m) { return m[1] + ' ' + tr(m[2]) + ' (până la ' + m[3] + ' puncte)'; }],
    [/^\((\d+) points\)$/, function (m) { return '(' + m[1] + ' de puncte)'; }],
    [/^Next: (\d\.\d) (.+)$/, function (m) { return 'Următorul: ' + m[1] + ' ' + tr(m[2]); }],
    [/^Checked in: (.+)$/, function (m) { return 'Verificat în: ' + tr(m[1]); }],
    [/^Source: (.+)$/, function (m) { return 'Sursa: ' + tr(m[1]); }],
    [/^(Open|View) (DIG-[\d-]+)$/, function (m) { return (m[1] === 'Open' ? 'Deschide ' : 'Vezi ') + m[2]; }],
    [/^Due (\d+) Dec$/, function (m) { return 'Termen ' + m[1] + ' dec.'; }],
    [/^(\d+) Dec$/, function (m) { return m[1] + ' dec.'; }],
    [/^draft ([\d.]+)$/, function (m) { return 'ciornă ' + m[1].replace('.', ','); }],
    [/^(\d+) pending$/, function (m) { return m[1] + '\u00a0în\u00a0așteptare'; }],
    [/^(\d+) pages$/, function (m) { return m[1] + ' pagini'; }],
    [/^(PDF|DOCX), (.+), (\d+) pages$/, function (m) { return m[1] + ', ' + m[2] + ', ' + m[3] + ' pagini'; }],
    [/^(\d+) cost lines$/, function (m) { return m[1] + ' linii de cost'; }],
    [/^(\d+) offers$/, function (m) { return m[1] + ' oferte'; }],
    [/^(.*) → ([\d.]+) points$/, function (m) { return m[1] + ' → ' + m[2] + ' puncte'; }],
    [/^([A-D])\. (.+)$/, function (m) { return RO[m[2]] ? m[1] + '. ' + RO[m[2]] : null; }],
    [/^(\d\.\d) (.+)$/, function (m) { return RO[m[2]] ? m[1] + ' ' + RO[m[2]] : null; }],
    [/^(.+?) (·|→) (.+)$/, function (m) {
      var parts = m[0].split(/ (·|→) /), changed = false;
      var out = parts.map(function (p, i) { if (i % 2) return p; var t = tr(p); if (t !== p) changed = true; return t; });
      return changed ? out.join(' ') : null;
    }]
  ];

  function tr(s) {
    if (RO.hasOwnProperty(s)) return RO[s];
    for (var i = 0; i < PATTERNS.length; i++) {
      var m = s.match(PATTERNS[i][0]);
      if (m) { var r = PATTERNS[i][1](m); if (r != null) return r; }
    }
    return s;
  }

  var ATTRS = ['placeholder', 'aria-label', 'title', 'alt'];
  var SKIP = { SCRIPT: 1, STYLE: 1, NOSCRIPT: 1 };
  var busy = false;

  function trText(node) {
    var raw = node.nodeValue, core = raw.replace(/\s+/g, ' ').trim();
    if (!core || !/[A-Za-z]/.test(core)) return;
    var t = tr(core);
    if (t !== core) {
      var lead = /^\s/.test(raw) ? ' ' : '', trail = /\s$/.test(raw) ? ' ' : '';
      node.nodeValue = lead + t + trail;
    }
  }
  function trEl(el) {
    for (var i = 0; i < ATTRS.length; i++) {
      var v = el.getAttribute && el.getAttribute(ATTRS[i]);
      if (v) { var t = tr(v.replace(/\s+/g, ' ').trim()); if (t !== v) el.setAttribute(ATTRS[i], t); }
    }
    if (el.tagName === 'TEXTAREA' && el.value) { var tv = tr(el.value.trim()); if (tv !== el.value.trim()) el.value = tv; }
  }
  function walk(root) {
    if (root.nodeType === 3) { if (!root.parentNode || !SKIP[root.parentNode.nodeName]) trText(root); return; }
    if (root.nodeType !== 1 || SKIP[root.nodeName]) return;
    trEl(root);
    var w = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) { return n.nodeType === 1 && SKIP[n.nodeName] ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT; }
    });
    var n;
    while ((n = w.nextNode())) { if (n.nodeType === 3) trText(n); else trEl(n); }
  }
  function apply() {
    busy = true;
    document.documentElement.lang = 'ro';
    document.title = tr(document.title);
    walk(document.body);
    busy = false;
  }

  function getLang() {
    var q = /[?&]lang=(en|ro)\b/.exec(location.search);
    if (q) { try { localStorage.setItem('lang', q[1]); } catch (e) {} return q[1]; }
    try { return localStorage.getItem('lang') || 'en'; } catch (e) { return 'en'; }
  }
  var lang = getLang();

  function markSwitch() {
    var links = document.querySelectorAll('.lang a[lang]');
    for (var i = 0; i < links.length; i++) {
      var a = links[i];
      if (a.getAttribute('lang') === lang) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
      a.onclick = function (e) {
        e.preventDefault();
        var l = this.getAttribute('lang');
        if (l === lang) return;
        try { localStorage.setItem('lang', l); } catch (err) {}
        if (location.search.indexOf('lang=') > -1) location.search = location.search.replace(/lang=(en|ro)/, 'lang=' + l);
        else location.reload();
      };
    }
  }

  function start() {
    markSwitch();
    if (lang !== 'ro') return;
    apply();
    new MutationObserver(function (muts) {
      if (busy) return;
      busy = true;
      muts.forEach(function (m) {
        if (m.type === 'characterData') trText(m.target);
        else if (m.type === 'attributes') trEl(m.target);
        else m.addedNodes.forEach(walk);
      });
      busy = false;
    }).observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
