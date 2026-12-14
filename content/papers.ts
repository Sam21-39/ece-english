import type { Paper } from './types';

// Final written exams (MAKAUT end-semester pattern; subject name comes from content/site.ts). Questions only: the answer key is kept outside this repo.
const A = { title: 'Group A (Very Short Answer Type Questions)', instructions: String.raw`Answer all questions. Each question carries 1 mark. For multiple-choice questions, write the correct option. $1 \times 10 = 10$` };
const B = { title: 'Group B (Short Answer Type Questions)', instructions: String.raw`Answer any three of the following. Each question carries 5 marks. $5 \times 3 = 15$` };
const C = { title: 'Group C (Long Answer Type Questions)', instructions: String.raw`Answer any three of the following. Each question carries 15 marks; marks for each part are shown in brackets. $15 \times 3 = 45$` };
const q = (marks: number) => (text: string) => ({ text, marks });
const a = q(1), b = q(5), c = q(15);

// Reading passages (original). Paragraph breaks are real newlines; Tex renders them with white-space: pre-line.
const passage1 = String.raw`Read the following passage carefully and answer the questions that follow.

In many villages of the Sundarbans, electricity from the main grid arrives late or not at all. Long distances, wide rivers and frequent cyclones make it costly to carry power lines across the islands. For years, families depended on kerosene lamps, which give poor light and fill small rooms with smoke. Today a quieter change is taking place: solar micro-grids.

A micro-grid is a small, local power system that can work on its own. In a typical village set-up, solar panels are mounted on the roof of a community building or on a raised platform. During the day the panels convert sunlight into direct current. A charge controller protects a bank of batteries from overcharging, and an inverter converts the stored direct current into alternating current at 230 volts, so that ordinary fans, lights and mobile chargers can be used. Short low-voltage lines then carry this power to a few dozen houses and shops nearby.

The benefits are easy to see. Children can study after sunset, small shops stay open longer and health centres can keep vaccines cool. Because the power is generated close to where it is used, very little energy is lost in long transmission lines.

However, micro-grids are not free from problems. Batteries are expensive and wear out after a few years. Cloudy days during the monsoon reduce generation, so users must learn to limit their demand. Most importantly, a micro-grid needs local people who can keep the panels clean, read the meters and repair simple faults. Where villagers have been trained and a small monthly fee is collected for maintenance, the systems have run well for many years. Where nobody takes ownership, they often fall silent within a short time. Technology, it seems, succeeds only when the community makes it its own.`;

const passage2 = String.raw`Read the following passage carefully and answer the questions that follow.

Every year millions of mobile phones, laptops, chargers and television sets reach the end of their useful life. Together they form electronic waste, or e-waste, one of the fastest-growing kinds of waste in the world. India, with its huge and rising number of phone users, now produces a very large quantity of it.

E-waste is unusual because it is both valuable and dangerous. A discarded circuit board contains copper, silver, gold and other metals that can be recovered and used again. At the same time, many devices contain lead, mercury and cadmium, which can damage the brain, kidneys and lungs if they enter the air, soil or water.

In many Indian cities, most e-waste is handled not by authorised recyclers but by small informal workshops. Workers, often without gloves or masks, break open devices by hand, burn plastic-coated wires in the open to get at the copper, and dip circuit boards in acid to remove precious metals. The leftover acid is frequently poured into drains. These methods recover only part of the metal and expose workers and nearby families to toxic fumes and liquids.

Indian rules on e-waste now make manufacturers responsible for collecting and safely recycling the products they sell. This idea is known as extended producer responsibility. Authorised recyclers use shredders, magnetic separators and controlled chemical processes, which recover more material with far less harm.

Laws alone, however, cannot solve the problem. Consumers keep old phones in drawers or sell them to the first scrap dealer who comes to the door. Repairing devices instead of replacing them, donating working equipment and handing over dead gadgets only at authorised collection points are simple habits that can make a real difference. Engineers, too, can help by designing products that are easier to repair, upgrade and take apart.`;

const passage3 = String.raw`Read the following passage carefully and answer the questions that follow.

When you watch a video on your phone, the data travels for most of its journey not as electricity but as light. Deep under the roads and even under the oceans run optical fibres, the hidden highways of the internet.

An optical fibre is a thread of very pure glass, about as thin as a human hair. It has two parts: a central core and a surrounding layer called the cladding. The core has a slightly higher refractive index than the cladding. When light travelling along the core strikes the boundary at an angle greater than the critical angle, it is reflected completely back into the core. This effect, called total internal reflection, keeps the light trapped inside the fibre even when the fibre bends gently.

At the sending end, a laser or a light-emitting diode is switched on and off at very high speed, so that digital data is carried as a stream of light pulses. At the receiving end, a photodiode converts the pulses back into electrical signals.

Optical fibres have clear advantages over copper wires. They can carry far more data, and their losses are so low that a signal can travel tens of kilometres before it needs to be amplified. Since they carry light and not electric current, they are not affected by electromagnetic interference from motors or power lines. They are also light in weight and difficult to tap secretly. Huge undersea cables built from such fibres link India with other countries through landing stations at cities such as Mumbai and Chennai.

Fibres do have limitations. Glass is fragile, joining two fibres needs special machines and skilled technicians, and laying new cables is costly. For this reason, the last short stretch to many homes is still covered by copper wire or by wireless links.`;

const papers: Paper[] = [
  {
    id: 'paper-1',
    title: 'Final exam 1',
    minutes: 180,
    fullMarks: 70,
    sections: [
      { ...A, questions: [
        a(String.raw`Choose the correct article: He is ___ honest engineer. (a) a (b) an (c) the (d) no article`),
        a(String.raw`The word closest in meaning to "meticulous" is (a) careless (b) careful and precise (c) quick (d) noisy`),
        a(String.raw`The word opposite in meaning to "transparent" is (a) clear (b) opaque (c) bright (d) visible`),
        a(String.raw`Give one word for: a person who can speak many languages.`),
        a(String.raw`Fill in the blank with the correct preposition: She is good ___ mathematics. (a) in (b) at (c) on (d) with`),
        a(String.raw`Choose the correctly spelt word: (a) accomodation (b) accommodation (c) acommodation (d) accommadation`),
        a(String.raw`Change into the passive voice: The technician repaired the router.`),
        a(String.raw`Write the meaning of the idiom "to burn the midnight oil".`),
        a(String.raw`Neither the manager nor the clerks ___ present at the meeting. (a) was (b) were (c) is (d) has been`),
        a(String.raw`If it rains tomorrow, the match ___ cancelled. (a) is (b) will be (c) would be (d) had been`),
      ] },
      { ...B, questions: [
        b(String.raw`The Wi-Fi in your college hostel has not been working for the last three days. Write an e-mail (about 120 words) to the college IT helpdesk reporting the problem and requesting quick action.`),
        b(String.raw`As the Training and Placement Officer of your college, write a memo to all final-year ECE students informing them about compulsory soft-skills training sessions to be held next week.`),
        b(String.raw`Write a paragraph (about 150 words) on "The mobile phone in a student's life".`),
        b(String.raw`Describe, in the passive voice, the process of soldering an electronic component onto a printed circuit board.`),
        b(String.raw`Write a short note on group discussion: its purpose, what the examiners look for and the common mistakes candidates should avoid.`),
      ] },
      { ...C, questions: [
        c(passage1 + String.raw`

(a) Answer the following questions in your own words: (i) Why is it difficult to bring grid electricity to the islands of the Sundarbans? (ii) What are the functions of the charge controller and the inverter in a solar micro-grid? (iii) Mention two benefits of micro-grids stated in the passage. (iv) According to the passage, what decides whether a micro-grid succeeds or fails? (2 marks each) [8] (b) Write a summary of the passage in about 80 words and give it a suitable title. [7]`),
        c(String.raw`(a) Your locality has been suffering from frequent power cuts and low voltage for a month. Write a letter to the Assistant Engineer of your local electricity supply office describing the problem and requesting action. [8] (b) Write a cover letter applying for a six-week summer internship at an electronics manufacturing company in Kolkata. [7]`),
        c(String.raw`(a) As the student secretary of the ECE department, write a report for your college magazine on a two-day workshop on robotics and Arduino held in your college. [10] (b) Write an abstract (about 100 words) for a project report titled "Arduino-based automatic street-light controller". The project uses a light-dependent resistor (LDR) to switch street lights on at dusk and off at dawn, saving electricity. [5]`),
        c(String.raw`(a) You are taking part in a group discussion on the topic "Mobile phones should be banned in college classrooms". Write out what you would say: an opening statement, your main points for or against, a response to one opposing view and a conclusion. [8] (b) Your team has to give a ten-minute presentation on your mini-project to the department. Explain how you would prepare and deliver it, mentioning structure, slide design, body language and handling questions. [7]`),
        c(String.raw`(a) Do as directed: (i) The students are building a robot. (Change into the passive voice) (ii) The teacher said, "Submit your projects by Friday." (Change into indirect speech) (iii) He worked hard. He failed the test. (Combine using "although") (iv) Only an engineer can solve this problem. (Rewrite using "none but") Correct the following sentences: (v) He do not know the answer. (vi) Each of the students have a laptop. (vii) I am knowing him since 2020. [7] (b) A survey of 200 first-year students asked how they travel to college. 80 students come by bus, 50 by metro, 30 by bicycle, 24 walk and the remaining 16 ride their own motorcycles. Write a paragraph (about 150 words) presenting and interpreting this information. [8]`),
      ] },
    ],
  },
  {
    id: 'paper-2',
    title: 'Final exam 2',
    minutes: 180,
    fullMarks: 70,
    sections: [
      { ...A, questions: [
        a(String.raw`The word closest in meaning to "abundant" is (a) scarce (b) plentiful (c) empty (d) costly`),
        a(String.raw`The word opposite in meaning to "expand" is (a) contract (b) enlarge (c) extend (d) spread`),
        a(String.raw`Choose the correct article: She studies at ___ university near her home. (a) a (b) an (c) the (d) no article`),
        a(String.raw`Give one word for: a list of items to be discussed at a meeting.`),
        a(String.raw`Fill in the blank with the correct preposition: He has been working in this company ___ 2022. (a) for (b) from (c) since (d) by`),
        a(String.raw`Choose the correctly spelt word: (a) recieve (b) receive (c) receeve (d) riceive`),
        a(String.raw`Change into indirect speech: He said, "I am tired."`),
        a(String.raw`Write the meaning of the idiom "a blessing in disguise".`),
        a(String.raw`She ___ the report when the power went off. (a) writes (b) was writing (c) has written (d) is writing`),
        a(String.raw`Add a suitable question tag: You have submitted the assignment, ___?`),
      ] },
      { ...B, questions: [
        b(String.raw`You could not submit your laboratory report on time because you were ill. Write an e-mail (about 120 words) to your course teacher explaining this and requesting an extension.`),
        b(String.raw`As the Head of the ECE Department, write a memo to the laboratory staff and students about new safety rules to be followed in the electronics laboratory.`),
        b(String.raw`Write a paragraph (about 150 words) on "The importance of punctuality".`),
        b(String.raw`Describe the process by which drinking water is purified in a domestic reverse osmosis (RO) water purifier.`),
        b(String.raw`Write a short note on how a candidate should prepare for a job interview and conduct himself or herself during it.`),
      ] },
      { ...C, questions: [
        c(passage2 + String.raw`

(a) Answer the following questions in your own words: (i) Why is e-waste described as "both valuable and dangerous"? (ii) Describe two unsafe methods used by informal workshops. (iii) What is meant by extended producer responsibility? (iv) Give the meanings of "discarded" and "authorised" as used in the passage. (2 marks each) [8] (b) Make notes on the passage using headings and sub-headings, with a suitable title. [7]`),
        c(String.raw`(a) Loudspeakers and sound boxes are played late into the night near your college, disturbing students during the examination season. Write a letter to the editor of an English daily drawing attention to this problem. [8] (b) Prepare a curriculum vitae (CV) for a fresh B.Tech (ECE) graduate applying for the post of Graduate Engineer Trainee in a power company. [7]`),
        c(String.raw`(a) As a reporter for your college magazine, write a report on a blood donation camp organised by the NSS unit of your college. [10] (b) Write an abstract (about 100 words) for a seminar paper titled "Smart irrigation using soil-moisture sensors". The system measures the moisture in the soil and switches a water pump on only when the soil is dry, saving water and electricity. [5]`),
        c(String.raw`(a) Write a dialogue (at least eight exchanges) between an interviewer and a candidate at a campus interview for the post of Graduate Engineer Trainee in a power company. [8] (b) You are the initiator of a group discussion on "Online classes can replace classroom teaching". Write the opening remarks you would make and the summary you would give at the end. [7]`),
        c(String.raw`(a) Do as directed: (i) Somebody has stolen my bicycle. (Change into the passive voice) (ii) He said to me, "Where are you going?" (Change into indirect speech) (iii) He is too weak to walk. (Rewrite using "so ... that") (iv) Iron is more useful than any other metal. (Change into the superlative degree) Correct the following sentences: (v) She is senior than me. (vi) The furnitures in the lab are new. (vii) One of my friend is an engineer. [7] (b) The electricity consumption of a college hostel in the first six months of a year was as follows: January 4200 units, February 4000 units, March 5100 units, April 6800 units, May 7900 units and June 7200 units. Write a paragraph (about 150 words) describing the trend and suggesting likely reasons for it. [8]`),
      ] },
    ],
  },
  {
    id: 'paper-3',
    title: 'Final exam 3',
    minutes: 180,
    fullMarks: 70,
    sections: [
      { ...A, questions: [
        a(String.raw`The word closest in meaning to "candid" is (a) frank (b) secret (c) rude (d) shy`),
        a(String.raw`The word opposite in meaning to "scarce" is (a) rare (b) plentiful (c) small (d) short`),
        a(String.raw`Choose the correct article: ___ Ganga is a holy river. (a) A (b) An (c) The (d) no article`),
        a(String.raw`Give one word for: a speech made without any preparation.`),
        a(String.raw`Fill in the blank with the correct preposition: He is fond ___ music. (a) for (b) of (c) with (d) in`),
        a(String.raw`Choose the correctly spelt word: (a) maintainance (b) maintenence (c) maintenance (d) mantenance`),
        a(String.raw`Change into the passive voice: Who wrote this program?`),
        a(String.raw`Write the meaning of the idiom "to call it a day".`),
        a(String.raw`Change into indirect speech: She said to me, "Please close the door."`),
        a(String.raw`In which word is the letter "k" silent? (a) knot (b) kite (c) kettle (d) bank`),
      ] },
      { ...B, questions: [
        b(String.raw`You have received an offer of a summer internship from a company. Write an e-mail (about 120 words) to its HR department accepting the offer and asking which documents you should bring on the joining day.`),
        b(String.raw`As the warden of your college hostel, write a memo to all residents informing them that the water supply will be shut down for a day for cleaning of the overhead tanks.`),
        b(String.raw`Write a paragraph (about 150 words) on "Why every engineer should learn to write well".`),
        b(String.raw`Describe the procedure of a laboratory experiment to verify Ohm's law using a resistor, a battery, a rheostat, an ammeter and a voltmeter.`),
        b(String.raw`Write a short note on the importance of correct pronunciation and word stress in professional communication, with examples.`),
      ] },
      { ...C, questions: [
        c(passage3 + String.raw`

(a) Answer the following questions in your own words: (i) What are the two parts of an optical fibre, and how do they differ? (ii) Explain how light is kept inside the fibre. (iii) Mention any three advantages of optical fibres over copper wires. (iv) Why is copper wire or a wireless link still used for the last stretch to many homes? (2 marks each) [8] (b) Write a summary of the passage in about 80 words and give it a suitable title. [7]`),
        c(String.raw`(a) Write a letter to the Principal of your college seeking permission and support for an industrial visit by sixty second-semester students to a thermal power station. [8] (b) Write a cover letter applying for the post of Junior Telecom Engineer advertised in a newspaper by a telecommunications company. [7]`),
        c(String.raw`(a) A short circuit caused a small fire in your college computer laboratory last week. As a member of the inquiry committee, write a report on the incident, its causes and your recommendations. [10] (b) Write an abstract (about 100 words) for a project report titled "Water-level indicator for overhead tanks". The device uses probes at different heights in the tank and lights LEDs to show the water level, with a buzzer when the tank is full. [5]`),
        c(String.raw`(a) Prepare a slide-by-slide outline (six to eight slides) of a ten-minute presentation on "Electric vehicles in India: promise and problems", with a short speaker's note for each slide. [8] (b) Write suitable answers to three interview questions: "Tell us about yourself", "Why should we hire you?" and "Where do you see yourself in five years?" [7]`),
        c(String.raw`(a) Do as directed: (i) Open the window. (Change into the passive voice) (ii) She said, "I have finished my homework." (Change into indirect speech) (iii) He was ill. He could not attend the seminar. (Combine using "because") (iv) Everybody loves a good teacher. (Change into an interrogative sentence) Correct the following sentences: (v) Please explain me the circuit. (vi) He has returned back from Delhi. (vii) The informations given are wrong. [7] (b) In a survey of 150 first-year students about daily screen time on phones, 15 students reported less than two hours, 45 reported two to four hours, 60 reported four to six hours and 30 reported more than six hours. Write a paragraph (about 150 words) presenting this information and commenting on what it shows. [8]`),
      ] },
    ],
  },
];

export default papers;
