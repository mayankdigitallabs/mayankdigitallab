insert into countries (code, name, currency, default_grade_system) values
  ('uk', 'United Kingdom', 'GBP', 'UK National Curriculum'),
  ('us', 'United States', 'USD', 'US Grade System'),
  ('ca', 'Canada', 'CAD', 'Canadian Provincial'),
  ('uae', 'United Arab Emirates', 'AED', 'British/IB/American'),
  ('au', 'Australia', 'AUD', 'Australian Curriculum')
  on conflict (code) do nothing;

insert into stages (country_code, stage_key, title, sort) values
  ('uk','primary','Primary',1),('uk','secondary','Secondary',2),('uk','senior','Senior',3),('uk','exam_prep','Exam Prep',4),
  ('us','primary','Elementary',1),('us','secondary','Middle School',2),('us','senior','High School',3),('us','exam_prep','Exam Prep',4),
  ('ca','primary','Primary',1),('ca','secondary','Secondary',2),('ca','senior','Senior',3),('ca','exam_prep','Exam Prep',4),
  ('uae','primary','Primary',1),('uae','secondary','Secondary',2),('uae','senior','Senior',3),('uae','exam_prep','Exam Prep',4),
  ('au','primary','Primary',1),('au','secondary','Secondary',2),('au','senior','Senior',3),('au','exam_prep','Exam Prep',4);

insert into grade_buckets (country_code, label, sort, stage_key) values
  ('uk','Year 1',1,'primary'),('uk','Year 2',2,'primary'),('uk','Year 3',3,'primary'),('uk','Year 4',4,'primary'),('uk','Year 5',5,'primary'),('uk','Year 6',6,'primary'),
  ('uk','Year 7',7,'secondary'),('uk','Year 8',8,'secondary'),('uk','Year 9',9,'secondary'),('uk','Year 10',10,'secondary'),('uk','Year 11',11,'secondary'),
  ('uk','Year 12',12,'senior'),('uk','Year 13',13,'senior'),('uk','Exam Prep',14,'exam_prep'),

  ('au','Year 2',1,'primary'),('au','Year 3',2,'primary'),('au','Year 4',3,'primary'),('au','Year 5',4,'primary'),('au','Year 6',5,'primary'),
  ('au','Year 7',6,'secondary'),('au','Year 8',7,'secondary'),('au','Year 9',8,'secondary'),('au','Year 10',9,'secondary'),
  ('au','Year 11',10,'senior'),('au','Year 12',11,'senior'),('au','NAPLAN',12,'exam_prep'),('au','ATAR',13,'exam_prep'),

  ('us','Elementary (K-5)',1,'primary'),('us','Middle School (6-8)',2,'secondary'),('us','High School (9-12)',3,'senior'),
  ('us','SAT',4,'exam_prep'),('us','ACT',5,'exam_prep'),('us','AP',6,'exam_prep'),

  ('ca','Grades 1-6',1,'primary'),('ca','Grades 7-9',2,'secondary'),('ca','Grades 10-12',3,'senior'),
  ('ca','Provincial Exams',4,'exam_prep'),('ca','University Prep',5,'exam_prep'),

  ('uae','British Primary',1,'primary'),('uae','British Secondary',2,'secondary'),('uae','IB MYP',3,'secondary'),('uae','IB DP',4,'senior'),
  ('uae','American K-12',5,'senior'),('uae','IGCSE',6,'exam_prep'),('uae','A-Levels',7,'exam_prep'),('uae','IB DP',8,'exam_prep'),('uae','SAT',9,'exam_prep');

insert into subjects (country_code, stage_key, slug, title, available_in_buckets, seo_title, seo_desc, page_content) values
  ('uk','primary','maths','Maths','["Year 1","Year 2","Year 3","Year 4","Year 5","Year 6"]','UK Maths Tutoring','Primary maths aligned to the UK curriculum.','## What we cover\n- Number sense\n- Fractions\n- Problem solving'),
  ('uk','primary','english','English','["Year 1","Year 2","Year 3","Year 4","Year 5","Year 6"]','UK English Tutoring','Reading, writing, and comprehension support.','## Skills\n- Reading fluency\n- Writing structure'),
  ('uk','secondary','science','Science','["Year 7","Year 8","Year 9","Year 10","Year 11"]','UK Science Tutoring','Integrated science tutoring and exam prep.','## Modules\n- Biology\n- Chemistry\n- Physics'),
  ('uk','senior','chemistry','Chemistry','["Year 12","Year 13"]','A-Level Chemistry','Advanced chemistry support.','## Topics\n- Organic chemistry\n- Rates and equilibria'),
  ('uk','senior','biology','Biology','["Year 12","Year 13"]','A-Level Biology','Senior biology tutoring.','## Topics\n- Genetics\n- Physiology'),
  ('uk','secondary','coding','Coding','["Year 7","Year 8","Year 9"]','UK Coding Tutoring','Coding fundamentals and projects.','## Languages\n- Python\n- Web basics'),

  ('au','primary','maths','Maths','["Year 2","Year 3","Year 4","Year 5","Year 6"]','AU Maths Tutoring','Maths aligned to Australian Curriculum.','## Coverage\n- Number\n- Measurement'),
  ('au','primary','english','English','["Year 2","Year 3","Year 4","Year 5","Year 6"]','AU English Tutoring','Reading and writing support.','## Coverage\n- Comprehension\n- Writing'),
  ('au','secondary','science','Science','["Year 7","Year 8","Year 9","Year 10"]','AU Science Tutoring','Science foundations and labs.','## Coverage\n- Biology\n- Chemistry\n- Physics'),
  ('au','secondary','coding','Coding','["Year 7","Year 8","Year 9"]','AU Coding Tutoring','Programming and STEM projects.','## Projects\n- Games\n- Robotics'),
  ('au','senior','chemistry','Chemistry','["Year 11","Year 12"]','ATAR Chemistry','Senior chemistry for ATAR.','## Topics\n- Stoichiometry\n- Thermodynamics'),
  ('au','senior','physics','Physics','["Year 11","Year 12"]','ATAR Physics','Senior physics for ATAR.','## Topics\n- Mechanics\n- Waves'),

  ('us','primary','math','Math','["Elementary (K-5)"]','US Math Tutoring','Elementary math mastery.','## Focus\n- Arithmetic\n- Word problems'),
  ('us','primary','english','English','["Elementary (K-5)"]','US English Tutoring','Reading and writing foundations.','## Focus\n- Phonics\n- Writing'),
  ('us','secondary','science','Science','["Middle School (6-8)"]','US Science Tutoring','Middle school science support.','## Focus\n- Earth science\n- Biology'),
  ('us','senior','algebra','Algebra','["High School (9-12)"]','High School Algebra','Algebra I/II tutoring.','## Focus\n- Functions\n- Equations'),
  ('us','senior','chemistry','Chemistry','["High School (9-12)"]','High School Chemistry','Chemistry tutoring for HS.','## Focus\n- Bonds\n- Reactions'),

  ('ca','primary','maths','Maths','["Grades 1-6"]','Canada Maths Tutoring','Primary maths support.','## Coverage\n- Number\n- Geometry'),
  ('ca','primary','english','English','["Grades 1-6"]','Canada English Tutoring','Reading and writing.','## Coverage\n- Comprehension\n- Writing'),
  ('ca','secondary','science','Science','["Grades 7-9"]','Canada Science Tutoring','Science tutoring.','## Coverage\n- Biology\n- Chemistry'),
  ('ca','senior','biology','Biology','["Grades 10-12"]','Canada Biology Tutoring','Senior biology.','## Topics\n- Cells\n- Genetics'),

  ('uae','primary','maths','Maths','["British Primary"]','UAE Maths Tutoring','Maths across curricula.','## Coverage\n- Number\n- Geometry'),
  ('uae','primary','english','English','["British Primary"]','UAE English Tutoring','Reading and writing.','## Coverage\n- Phonics\n- Writing'),
  ('uae','secondary','science','Science','["British Secondary","IB MYP"]','UAE Science Tutoring','Science tutoring.','## Coverage\n- Biology\n- Chemistry'),
  ('uae','senior','chemistry','Chemistry','["IB DP","American K-12"]','UAE Chemistry Tutoring','Senior chemistry.','## Topics\n- Organic\n- Equilibrium');

insert into exams (country_code, slug, title, description, page_content) values
  ('uk','11-plus','11+','11+ exam preparation.','## 11+ Prep\n- Reasoning\n- Maths\n- English'),
  ('uk','gcse','GCSE','GCSE preparation and revision.','## GCSE Prep\n- Subject mastery\n- Exam strategy'),
  ('uk','a-levels','A-Levels','A-Level preparation.','## A-Level Prep\n- Deep subject practice'),
  ('au','naplan','NAPLAN','NAPLAN preparation and practice.','## NAPLAN Prep\n- Literacy\n- Numeracy'),
  ('au','atar','ATAR','ATAR prep and revision.','## ATAR Prep\n- Scaling\n- Revision plans'),
  ('us','sat','SAT','SAT prep and mock exams.','## SAT Prep\n- Reading\n- Maths'),
  ('us','act','ACT','ACT preparation.','## ACT Prep\n- Timing\n- Strategy'),
  ('us','ap','AP','AP subject prep.','## AP Prep\n- Subject content\n- Exams'),
  ('ca','provincial','Provincial Exams','Provincial exam preparation.','## Provincial Prep\n- Core subjects'),
  ('ca','university','University Prep','University readiness.','## University Prep\n- Essay writing\n- Applications'),
  ('uae','igcse','IGCSE','IGCSE prep.','## IGCSE Prep\n- Subject support'),
  ('uae','a-levels','A-Levels','A-Level prep.','## A-Level Prep\n- Exam strategy'),
  ('uae','ib-dp','IB DP','IB DP prep.','## IB DP Prep\n- HL/SL support'),
  ('uae','sat','SAT','SAT prep.','## SAT Prep\n- Reading\n- Maths');

insert into programs (country_code, slug, title, summary, features) values
  ('uk','primary-confidence','Primary Confidence','Build core literacy and numeracy skills.','["Weekly tutoring","Homework review","Progress reports"]'),
  ('uk','secondary-boost','Secondary Boost','Curriculum-aligned tutoring for KS3/KS4.','["Exam prep","Study systems","Skill gap support"]'),
  ('uk','senior-mastery','Senior Mastery','Advanced A-Level support.','["Subject mastery","Revision plans","Mock exams"]'),
  ('au','primary-confidence','Primary Confidence','Foundational skills for Years 2-6.','["Weekly tutoring","Homework review","Progress reports"]'),
  ('au','secondary-boost','Secondary Boost','Support for Years 7-10.','["Assessment prep","Study skills","Skill gap support"]'),
  ('au','senior-mastery','Senior Mastery','ATAR-focused tutoring.','["Exam strategy","Revision plans","Mock exams"]'),
  ('us','elementary-confidence','Elementary Confidence','Foundations for K-5.','["Reading fluency","Math confidence","Progress reports"]'),
  ('us','middle-school-boost','Middle School Boost','Support for Grades 6-8.','["Subject tutoring","Study habits","Assessments"]'),
  ('us','high-school-mastery','High School Mastery','Advanced tutoring for Grades 9-12.','["Exam prep","AP support","College readiness"]'),
  ('ca','primary-confidence','Primary Confidence','Grades 1-6 support.','["Foundations","Homework support","Reports"]'),
  ('ca','secondary-boost','Secondary Boost','Grades 7-9 support.','["Assessment prep","Study skills","Tutoring"]'),
  ('ca','senior-mastery','Senior Mastery','Grades 10-12 support.','["Exam prep","University readiness","Revision"]'),
  ('uae','primary-confidence','Primary Confidence','British/IB/American foundations.','["Weekly tutoring","Homework review","Progress reports"]'),
  ('uae','secondary-boost','Secondary Boost','Secondary tutoring across curricula.','["Exam prep","Study systems","Skill support"]'),
  ('uae','senior-mastery','Senior Mastery','Senior exam readiness.','["IGCSE/IB prep","Revision plans","Mock exams"]');

insert into pricing_plans (country_code, audience, name, price_label, description, features, cta_label) values
  ('uk','parent','Starter','GBP 49/session','Ideal for steady progress.','["1 session/week","Monthly report","Tutor matching"]','Choose Starter'),
  ('uk','student','Momentum','GBP 79/session','Build confidence quickly.','["2 sessions/week","Weekly report","Exam strategy"]','Choose Momentum'),
  ('uk','both','Accelerate','GBP 99/session','Fast-track outcomes.','["3 sessions/week","Priority scheduling","Custom practice"]','Choose Accelerate'),

  ('au','parent','Starter','$59/session','Ideal for steady progress.','["1 session/week","Monthly report","Tutor matching"]','Choose Starter'),
  ('au','student','Momentum','$89/session','Build confidence quickly.','["2 sessions/week","Weekly report","Exam strategy"]','Choose Momentum'),
  ('au','both','Accelerate','$119/session','Fast-track outcomes.','["3 sessions/week","Priority scheduling","Custom practice"]','Choose Accelerate'),

  ('us','parent','Starter','$55/session','Ideal for steady progress.','["1 session/week","Monthly report","Tutor matching"]','Choose Starter'),
  ('us','student','Momentum','$85/session','Build confidence quickly.','["2 sessions/week","Weekly report","Exam strategy"]','Choose Momentum'),
  ('us','both','Accelerate','$110/session','Fast-track outcomes.','["3 sessions/week","Priority scheduling","Custom practice"]','Choose Accelerate'),

  ('ca','parent','Starter','$57/session','Ideal for steady progress.','["1 session/week","Monthly report","Tutor matching"]','Choose Starter'),
  ('ca','student','Momentum','$87/session','Build confidence quickly.','["2 sessions/week","Weekly report","Exam strategy"]','Choose Momentum'),
  ('ca','both','Accelerate','$115/session','Fast-track outcomes.','["3 sessions/week","Priority scheduling","Custom practice"]','Choose Accelerate'),

  ('uae','parent','Starter','AED 220/session','Ideal for steady progress.','["1 session/week","Monthly report","Tutor matching"]','Choose Starter'),
  ('uae','student','Momentum','AED 320/session','Build confidence quickly.','["2 sessions/week","Weekly report","Exam strategy"]','Choose Momentum'),
  ('uae','both','Accelerate','AED 420/session','Fast-track outcomes.','["3 sessions/week","Priority scheduling","Custom practice"]','Choose Accelerate');

insert into tutors (country_code, name, bio, subjects) values
  ('uk','Dr. Amira Khan','Senior Maths mentor with 12 years of tutoring.','["Maths","Physics"]'),
  ('au','Lucas Chen','English coach specialising in writing.','["English","Essay Writing"]'),
  ('us','Sophie Patel','Science tutor focusing on chemistry and biology.','["Chemistry","Biology"]'),
  ('ca','Ethan Rodriguez','STEM instructor and coding mentor.','["Coding","Maths"]'),
  ('uae','Noura Ali','IB specialist across sciences.','["Biology","Chemistry"]'),
  ('uk','James Carter','A-Level physics specialist.','["Physics","Maths"]');

insert into blog_posts (country_code, title, slug, excerpt, content, published_at, status) values
  ('uk','How to prepare for GCSEs','gcse-prep-guide','A clear roadmap for GCSE success.','## GCSE prep\nBuild a weekly schedule and practice past papers.',now() - interval '10 days','published'),
  ('uk','11+ interview tips','11-plus-interview','Practice questions and confidence tips.','## 11+ interviews\nFocus on calm delivery.',now() - interval '20 days','published'),
  ('uk','Top study habits','study-habits','Small habits that lead to big gains.','## Habits\nConsistency beats cramming.',now() - interval '30 days','published'),
  ('uk','A-Level revision template','a-level-template','Plan your revision effectively.','## Template\nUse weekly cycles.',null,'draft'),
  ('uk','Primary reading boosters','reading-boosters','Simple reading routines.','## Reading\n10 minutes daily.',null,'draft'),

  ('au','NAPLAN readiness checklist','naplan-checklist','What to cover before NAPLAN.','## Checklist\nLiteracy + numeracy.',now() - interval '12 days','published'),
  ('au','ATAR planning guide','atar-planning','Build an ATAR strategy.','## ATAR\nPlan your subjects.',now() - interval '22 days','published'),
  ('au','Maths anxiety tips','maths-anxiety','Reduce maths anxiety with routines.','## Tips\nShort, consistent practice.',now() - interval '32 days','published'),
  ('au','Holiday study sprint','holiday-sprint','Use breaks to catch up.','## Sprint\n2-week plan.',null,'draft'),
  ('au','Essay writing basics','essay-basics','Improve essay structure.','## Essay\nPlan first.',null,'draft'),

  ('us','SAT vocabulary plan','sat-vocab','A simple SAT vocab routine.','## SAT vocab\nDaily review.',now() - interval '8 days','published'),
  ('us','ACT timing strategy','act-timing','Beat the ACT clock.','## Timing\nPractice pacing.',now() - interval '18 days','published'),
  ('us','AP study schedule','ap-schedule','Build an AP study calendar.','## AP schedule\nWeekly plan.',now() - interval '28 days','published'),
  ('us','College essay help','college-essay','Start your essay early.','## Essay\nOutline first.',null,'draft'),
  ('us','Summer learning plan','summer-learning','Keep skills sharp.','## Summer\nLight practice.',null,'draft'),

  ('ca','Provincial exam prep','provincial-prep','Prepare for provincial exams.','## Provincial\nPast papers.',now() - interval '15 days','published'),
  ('ca','University readiness','university-readiness','How to plan for university.','## University\nPlan early.',now() - interval '25 days','published'),
  ('ca','Maths skill gaps','maths-gaps','Close common maths gaps.','## Gaps\nDiagnostic practice.',now() - interval '35 days','published'),
  ('ca','Science lab reports','lab-reports','Improve lab report writing.','## Reports\nStructure matters.',null,'draft'),
  ('ca','Study routines','study-routines','Create consistent routines.','## Routine\nDaily blocks.',null,'draft'),

  ('uae','IGCSE preparation','igcse-prep','Plan ahead for IGCSE.','## IGCSE\nPast papers.',now() - interval '14 days','published'),
  ('uae','IB DP workload tips','ib-dp-workload','Manage IB DP workload.','## IB DP\nBalance HL/SL.',now() - interval '24 days','published'),
  ('uae','SAT prep in the UAE','sat-uae','SAT prep advice.','## SAT\nPractice tests.',now() - interval '34 days','published'),
  ('uae','A-Level note taking','a-level-notes','Better note taking for A-Levels.','## Notes\nUse summaries.',null,'draft'),
  ('uae','Science revision plans','science-revision','Plan science revision.','## Revision\nTopic cycles.',null,'draft');
