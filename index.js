const optionLetters = ["a", "b", "c", "d"];

const readingPassages = [
  {
    title: "Passage 1: The problem with constant notifications",
    paragraphs: [
      "In the past, students usually had to deal with a limited number of distractions while studying: noise from the street, conversations at home, or perhaps the temptation to watch television. Today, however, the situation is more complex. Smartphones, tablets, and laptops provide access to educational resources, but they also create a constant flow of notifications. A message from a friend, an update from a social network, or a short video recommendation can interrupt concentration in seconds.",
      "Some students believe that checking their phones briefly does not affect their performance. They argue that a quick reply or a short look at social media takes only a few seconds. However, researchers suggest that the real problem is not only the time spent on the distraction itself. After each interruption, the brain needs time to return to the original task. This process, known as attention switching, can make studying less efficient and more mentally tiring.",
      "Teachers have noticed similar effects in the classroom. Students who keep their phones on their desks often look at them even when they are not using them. The mere presence of a device can be enough to divide attention. For this reason, some schools have started asking students to place their phones in special boxes during exams or group activities. Although not all students like this rule, many admit that they participate more actively when their phones are out of reach.",
      "This does not mean technology should be avoided completely. Digital tools can support learning when used with a clear purpose. The challenge is to control technology instead of allowing it to control attention."
    ],
    questions: [
      q(1, "What is the main idea of the passage?", ["Students should stop using all technology permanently.", "Notifications and devices can reduce students' concentration.", "Teachers dislike smartphones because they are modern.", "Social media is more useful than traditional study methods."], "b"),
      q(2, "According to the text, why are brief interruptions a problem?", ["They always last more than one hour.", "They make students forget how to use technology.", "The brain needs time to focus again after each interruption.", "Teachers punish students immediately for using phones."], "c"),
      q(3, "What does \"the mere presence of a device\" suggest?", ["A device can distract students even if they are not actively using it.", "Students only get distracted when phones make loud sounds.", "Phones are useful only when placed on desks.", "Devices improve attention during exams."], "a"),
      q(4, "Why have some schools used special boxes for phones?", ["To sell students new phones after class.", "To prevent students from losing their devices.", "To help students focus during exams or activities.", "To teach students how phones are manufactured."], "c"),
      q(5, "What is the author's attitude toward technology?", ["Completely negative; technology should disappear.", "Balanced; technology can help if used with control.", "Confused; the author gives no clear opinion.", "Completely positive; technology never causes problems."], "b")
    ]
  },
  {
    title: "Passage 2: A different vacation policy",
    paragraphs: [
      "Many companies still measure employees' commitment by the number of hours they spend at the office. In these workplaces, arriving early and leaving late are often interpreted as signs of responsibility. However, some modern companies have begun to question whether time is the best way to evaluate work. They argue that results, creativity, and reliability are more important than simply being physically present.",
      "One company decided to test a flexible vacation policy. Instead of giving employees a fixed number of vacation days each year, the company allowed them to take time off whenever they needed it, as long as their work was completed and their managers were informed. At first, several executives worried that employees might abuse the system. They imagined people taking long vacations while leaving their teammates with unfinished projects.",
      "Surprisingly, this did not happen. Most employees were careful and responsible. In fact, some took fewer days off than before because they felt trusted and did not want to disappoint their teams. Managers also discovered that conversations about performance became more focused on completed tasks rather than hours spent at a desk.",
      "Nevertheless, the policy was not perfect. It worked best in teams with clear goals, good communication, and mature employees. In departments where responsibilities were poorly defined, confusion sometimes appeared. The company eventually concluded that flexibility can be powerful, but only when it is supported by trust, organization, and accountability."
    ],
    questions: [
      q(6, "What traditional idea does the passage question?", ["Employees should never take vacations.", "Office hours are the best measure of commitment.", "Managers should not communicate with workers.", "Creativity is not important in modern companies."], "b"),
      q(7, "Under the flexible vacation policy, employees could take time off if...", ["they informed their managers and completed their work.", "they promised to work every weekend.", "they had been at the company for ten years.", "they paid another employee to replace them."], "a"),
      q(8, "What did some executives fear at first?", ["Employees would refuse to take vacations.", "Employees would abuse the policy.", "Managers would stop evaluating results.", "The company would close immediately."], "b"),
      q(9, "What can be inferred from the passage?", ["Flexibility works better when teams are organized.", "Unlimited vacation policies always fail.", "Employees cannot be trusted under any circumstances.", "Time at a desk is the only valid measure of productivity."], "a"),
      q(10, "The word \"accountability\" is closest in meaning to...", ["entertainment", "responsibility", "confusion", "permission"], "b")
    ]
  },
  {
    title: "Passage 3: The train instead of the plane",
    paragraphs: [
      "When Daniel had to travel from Milan to Florence for a business presentation, his first idea was to take a short flight. Several colleagues agreed that flying would probably save time. However, after comparing schedules, Daniel realized that the total travel time was not as short as it seemed. He would have to arrive at the airport early, pass through security, wait for boarding, and then travel from the airport to the city center after landing.",
      "For that reason, Daniel decided to take the train. The journey itself was longer than the flight, but the station was close to his apartment, and the train arrived near his hotel. At first, he worried that he might waste valuable time. Instead, he found the experience surprisingly productive. He reviewed his presentation, answered emails, and had enough quiet time to organize his ideas.",
      "The trip also gave him an unexpected benefit. As the train moved through small towns and green fields, Daniel felt less stressed. He realized that traveling did not always have to be treated as an obstacle between two points. Sometimes, the journey itself could become useful.",
      "By the time he arrived in Florence, he felt prepared and calm. His presentation went well, and later he told his colleagues that choosing the slower option had actually helped him perform better."
    ],
    questions: [
      q(11, "Why did Daniel first consider taking a flight?", ["His hotel was inside the airport.", "His colleagues said flying would probably save time.", "He was afraid of trains.", "There were no trains to Florence."], "b"),
      q(12, "Why did Daniel finally choose the train?", ["The flight had been canceled.", "The train was closer to his apartment and hotel.", "His company forced him to travel by train.", "He wanted to avoid preparing his presentation."], "b"),
      q(13, "What did Daniel do during the train trip?", ["He slept and forgot his presentation.", "He reviewed his presentation and answered emails.", "He watched movies the whole time.", "He complained to the train staff."], "b"),
      q(14, "What can be understood from the passage?", ["The fastest option is always the best.", "Trains are never useful for business travelers.", "A slower trip can sometimes be more productive.", "Daniel missed his presentation because of the train."], "c"),
      q(15, "The phrase \"an obstacle between two points\" means...", ["something that helps people relax immediately", "something that gets in the way of reaching a destination", "something that makes a city more beautiful", "something that improves business presentations"], "b")
    ]
  },
  {
    title: "Passage 4: A formal complaint",
    paragraphs: [
      "Dear Customer Relations Department,",
      "I am writing to express my dissatisfaction with the laptop I purchased from your store on May 12th. The device was advertised as suitable for graphic design and video editing, which were the main reasons I chose this model. Unfortunately, the laptop has not performed as promised.",
      "The problems began on the first day. After installing the required design software, the laptop became extremely slow and restarted several times without warning. I read the user manual carefully, updated the operating system, and followed the troubleshooting instructions on your website. None of these steps solved the issue.",
      "I then contacted your technical support team. Although the representative was polite, the only solution offered was to restart the device again and remove some programs. This advice was not helpful, since the programs I installed were precisely the ones the laptop was advertised as being able to run.",
      "Over the past two weeks, I have sent three emails requesting either a replacement or a refund. I have received only automatic replies. Since the laptop is new and clearly does not meet the advertised standards, I am requesting a full refund. I expect a written response within seven business days.",
      "Sincerely, Rachel Morgan"
    ],
    questions: [
      q(16, "Why did Rachel choose that laptop?", ["It was the cheapest laptop in the store.", "It was advertised as suitable for design and video editing.", "A friend gave it to her for free.", "It came with free travel insurance."], "b"),
      q(17, "What problem did Rachel experience?", ["The laptop became slow and restarted unexpectedly.", "The laptop was delivered to the wrong address.", "The screen was physically broken.", "The laptop came without a charger."], "a"),
      q(18, "What did Rachel do before contacting technical support?", ["She bought another laptop.", "She returned the laptop immediately.", "She read instructions and tried troubleshooting steps.", "She deleted all her emails."], "c"),
      q(19, "Why was the support advice unhelpful?", ["The representative was rude and refused to speak.", "Rachel did not understand the instructions.", "The advice required removing programs the laptop was supposed to run.", "The store had already given Rachel a refund."], "c"),
      q(20, "What does Rachel request?", ["A full refund", "A discount on a phone", "A new user manual", "A free software course"], "a")
    ]
  }
];

const grammarQuestions = [
  q(21, "If she ______ enough time tomorrow, she ______ the report.", ["has / will finish", "had / will finish", "had had / finishes", "has / would finish"], "a"),
  q(22, "If I ______ more confident, I ______ for that position.", ["am / would apply", "were / would apply", "had been / will apply", "was / will apply"], "b"),
  q(23, "If they ______ the instructions carefully, they ______ the mistake yesterday.", ["read / will avoid", "had read / would have avoided", "have read / avoided", "were reading / would avoid"], "b"),
  q(24, "If you ______ earlier, you ______ tired now.", ["slept / wouldn't have been", "sleep / won't be", "had slept / wouldn't be", "have slept / aren't"], "c"),
  q(25, "While I ______ the report, my computer ______.", ["wrote / was crashing", "was writing / crashed", "write / crashes", "was writing / was crashing"], "b"),
  q(26, "They ______ dinner when the guests ______.", ["had / were arriving", "were having / arrived", "have / arrived", "were having / arrive"], "b"),
  q(27, "She ______ the answer, but she is not sure how to explain it.", ["is knowing", "know", "knows", "knowing"], "c"),
  q(28, "My parents ______ a small apartment near the university.", ["owns", "are owning", "own", "owning"], "c"),
  q(29, "I ______ tea to coffee in the morning.", ["prefer", "am preferring", "preferring", "have prefer"], "a"),
  q(30, "Look at the traffic. We ______ late.", ["are being", "were", "are going to be", "have been"], "c"),
  q(31, "A: I thought you were staying home tonight. B: No, I ______ my classmates at the library.", ["met", "am meeting", "was meeting", "have met"], "b"),
  q(32, "She ______ be at home. Her lights are on and her car is outside.", ["can't", "must", "should have", "might have"], "b"),
  q(33, "He ______ be serious. That explanation makes no sense.", ["must", "might", "can't", "should"], "c"),
  q(34, "She ______ have missed the bus. I am not completely sure.", ["must", "might", "can't", "should"], "b"),
  q(35, "You ______ have checked the address before leaving.", ["may", "can't", "should", "are going to"], "c"),
  q(36, "How often ______ your sister study at night?", ["do", "does", "is", "are"], "b"),
  q(37, "My brother didn't ______ breakfast this morning.", ["ate", "eating", "eat", "eats"], "c"),
  q(38, "My father works ______ night twice a week.", ["in", "on", "at", "every"], "c"),
  q(39, "We usually visit our grandparents ______ Sundays.", ["in", "at", "on", "to"], "c"),
  q(40, "I went online ______ some information about the university.", ["find", "to find", "finding", "found"], "b"),
  q(41, "The documents ______ yesterday afternoon.", ["was sent", "were sent", "sent", "are sending"], "b"),
  q(42, "The new rules ______ next month.", ["will announce", "will be announced", "announced", "are announcing"], "b"),
  q(43, "My teacher told me ______ the assignment before midnight.", ["submit", "submitting", "to submit", "submitted"], "c"),
  q(44, "We're going to have a technician ______ the computer.", ["repaired", "repairs", "repairing", "repair"], "d"),
  q(45, "They had their house ______ last year.", ["paint", "painted", "paints", "painting"], "b"),
  q(46, "I have no idea where ______.", ["is she", "she is", "does she is", "she does"], "b"),
  q(47, "Do you know when the class ______?", ["starts", "does start", "start", "is start"], "a"),
  q(48, "Each of the students ______ responsible for bringing his or her materials.", ["are", "were", "is", "be"], "c"),
  q(49, "Charles and his sister live in different cities, but they call ______ every weekend.", ["themselves", "each other", "their", "them"], "b"),
  q(50, "We have full ______ in your ability to improve.", ["confidence", "confident", "approve", "sure"], "a")
];

const listeningSituations = [
  {
    title: "Situation 1: A professor is asking Emma about her classmates.",
    lines: [
      "Professor: Emma, have you seen Adrian this morning?",
      "Emma: Yes, I saw him after chemistry class.",
      "Professor: Is he in the cafeteria now?",
      "Emma: No, he went to the library because he needed to print his lab report.",
      "Professor: And what about Lucia?",
      "Emma: Lucia went home early. She said she had a terrible headache."
    ],
    questions: [
      q(51, "Adrian is...", ["at home", "in the library", "in the cafeteria", "in chemistry class"], "b"),
      q(52, "Lucia...", ["went home early", "is printing a lab report", "is in the cafeteria", "is with Adrian"], "a")
    ]
  },
  {
    title: "Situation 2: Carla is asking Ben about his weekend.",
    lines: [
      "Carla: Ben, are you free this weekend?",
      "Ben: Not really. I work at my cousin's cafe on Saturdays.",
      "Carla: What about Sundays?",
      "Ben: I usually rest at home, but this Sunday I have to study for an economics test.",
      "Carla: So no movies this weekend?",
      "Ben: Probably not. Maybe next week."
    ],
    questions: [
      q(53, "On Saturdays, Ben...", ["works at his cousin's cafe", "studies economics", "goes to the movies", "visits Carla"], "a"),
      q(54, "This Sunday, Ben has to...", ["work at the cafe", "study for a test", "visit his cousin", "go to the movies"], "b")
    ]
  },
  {
    title: "Situation 3: Rosa and Liam are talking on the phone.",
    lines: [
      "Liam: Rosa, do you want to go shopping this afternoon?",
      "Rosa: I would love to, but I can't today.",
      "Liam: Are you busy with classes?",
      "Rosa: Not exactly. I have to finish a group presentation before tomorrow morning.",
      "Liam: What about Friday after class?",
      "Rosa: Friday works perfectly."
    ],
    questions: [
      q(55, "Rosa can't go shopping today because she...", ["does not like shopping", "has to finish a group presentation", "has a doctor's appointment", "is going to visit her family"], "b"),
      q(56, "Rosa agrees to go shopping...", ["today", "tomorrow morning", "on Friday after class", "next month"], "c")
    ]
  },
  {
    title: "Situation 4: Mark and Sofia are talking about exercise.",
    lines: [
      "Mark: Sofia, you seem less stressed lately.",
      "Sofia: I think it's because I started swimming twice a week after work.",
      "Mark: I usually just eat snacks when I'm stressed.",
      "Sofia: That might make you feel better for a moment, but exercise helps more in the long run.",
      "Mark: You're probably right. I might join a gym next month."
    ],
    questions: [
      q(57, "Sofia feels less stressed because she...", ["changed her job", "started swimming", "stopped working", "eats snacks"], "b"),
      q(58, "Mark might...", ["join a gym next month", "swim every morning", "stop talking to Sofia", "start a new job"], "a")
    ]
  },
  {
    title: "Situation 5: Anna is telling Carlos about her interview.",
    lines: [
      "Carlos: How was your interview this morning, Anna?",
      "Anna: It went well, but I arrived five minutes late.",
      "Carlos: What happened?",
      "Anna: The bus was delayed, so I took a taxi, but traffic was still heavy.",
      "Carlos: Did they seem annoyed?",
      "Anna: Not really. They said they understood.",
      "Carlos: Then you may still have a good chance."
    ],
    questions: [
      q(59, "Anna arrived late because...", ["she woke up late", "the bus was delayed and traffic was heavy", "she forgot the address", "the taxi driver got lost"], "b"),
      q(60, "Carlos thinks Anna...", ["definitely lost the opportunity", "may still have a good chance", "should not apply again", "arrived too early"], "b")
    ]
  },
  {
    title: "Situation 6: Freddie and Judy are talking about travel.",
    lines: [
      "Freddie: Judy, I'm thinking of visiting Canada next year.",
      "Judy: You should. I went there with my brother two years ago.",
      "Freddie: What did you like most?",
      "Judy: The mountains were beautiful, but what I remember most is how friendly the people were.",
      "Freddie: That sounds great. I've never been there before."
    ],
    questions: [
      q(61, "Freddie...", ["has visited Canada many times", "is considering visiting Canada", "went to Canada two years ago", "lives in Canada now"], "b"),
      q(62, "Judy remembers Canada mostly because of the...", ["food", "weather", "people", "hotels"], "c")
    ]
  },
  {
    title: "Situation 7: Victor is helping Maya with her phone.",
    lines: [
      "Maya: Victor, do you know how to turn off this phone?",
      "Victor: Let me see. Is it new?",
      "Maya: Yes, I bought it yesterday, and I'm still learning how it works.",
      "Victor: You need to press this side button for a few seconds.",
      "Maya: Oh, I thought that button was only for opening the camera.",
      "Victor: No, it has several functions."
    ],
    questions: [
      q(63, "Maya does not know how to...", ["buy a new phone", "turn off her phone", "call Victor", "take a picture"], "b"),
      q(64, "Victor says the side button...", ["is broken", "only opens the camera", "has several functions", "should never be used"], "c")
    ]
  },
  {
    title: "Situation 8: Paula is talking about a work trip.",
    lines: [
      "Peter: Paula, have you ever traveled abroad for work?",
      "Paula: Yes. I was sent to Bangkok last year to help open a new office.",
      "Peter: Was it difficult to adapt?",
      "Paula: A little. On my first day, I accidentally offended my hosts because I didn't take off my shoes before entering their home.",
      "Peter: I didn't know that custom.",
      "Paula: Yes, in many homes in Thailand, people are expected to remove their shoes."
    ],
    questions: [
      q(65, "Paula was sent to Bangkok...", ["to visit friends", "to help open a new office", "to teach English", "to study tourism"], "b"),
      q(66, "Paula offended her hosts because she...", ["asked them to remove their shoes", "took off her shoes too early", "did not take off her shoes", "refused to enter their home"], "c")
    ]
  },
  {
    title: "Situation 9: Adam is talking about his studies.",
    lines: [
      "Lisa: Adam, are you still studying economics?",
      "Adam: No, I changed my major last year. Now I'm studying education.",
      "Lisa: When do you expect to finish?",
      "Adam: If everything goes well, I'll finish when I'm a little older than twenty-five.",
      "Lisa: Are you worried about getting a job?",
      "Adam: A little, but honestly, I'm more worried about the economy."
    ],
    questions: [
      q(67, "Adam is studying...", ["history", "economics", "education", "nursing"], "c"),
      q(68, "Adam expects to finish his degree when he is...", ["exactly twenty", "a little older than twenty-five", "almost forty", "younger than eighteen"], "b"),
      q(69, "Adam is most worried about...", ["his parents", "the economy", "his classmates", "his university schedule"], "b")
    ]
  },
  {
    title: "Situation 10: Joe invites Jim to breakfast.",
    lines: [
      "Joe: Jim, do you want to get breakfast before work?",
      "Jim: I would like to, but I can't today.",
      "Joe: Do you have a meeting?",
      "Jim: No, I have to go home first. I forgot some important documents.",
      "Joe: Maybe tomorrow, then?",
      "Jim: Sure. Tomorrow is fine."
    ],
    questions: [
      q(70, "Jim can't go to breakfast today because he...", ["has to go home first", "does not like breakfast", "is going to a meeting", "is angry with Joe"], "a")
    ]
  }
];

const hardTexts = {
  p1: {
    title: "Passage 1: The Rise of Urban Farming",
    type: "READING",
    text: `In recent years, urban farming has emerged as a revolutionary solution to food security challenges in cities around the world. Unlike traditional agriculture, which requires vast amounts of land, urban farming takes advantage of rooftops, empty lots, and even indoor spaces to grow fresh produce. Cities like Singapore, Detroit, and Tokyo have already embraced this movement, transforming unused spaces into thriving gardens.

The benefits of urban farming extend beyond simply producing food. Community gardens, for instance, have been shown to strengthen social bonds among residents who might otherwise never interact. Furthermore, locally grown food requires less transportation, which significantly reduces carbon emissions. Studies have also indicated that exposure to green spaces in urban environments can lower stress levels and improve mental well-being.

However, urban farming is not without its challenges. Initial setup costs can be prohibitively high, particularly for hydroponic systems that allow plants to grow without soil. Additionally, not all urban areas receive sufficient sunlight, which can limit the types of crops that can be cultivated. Critics also argue that urban farms can only supplement, never replace, conventional agriculture in feeding large populations.

Despite these obstacles, the urban farming movement continues to gain momentum. Governments in several countries have begun offering subsidies and tax incentives to encourage urban agriculture. As technology advances and costs decrease, it seems likely that fresh, locally grown produce will become an increasingly common feature of city life.`
  },
  p2: {
    title: "Passage 2: The Science of Sleep",
    type: "READING",
    text: `Sleep is often undervalued in modern society, with many people viewing it as a luxury rather than a biological necessity. However, decades of research have established that adequate sleep is essential for virtually every aspect of human functioning. During sleep, the brain undergoes critical processes, including memory consolidation, emotional regulation, and the removal of toxic waste products that accumulate during waking hours.

Sleep deprivation has been linked to a wide range of negative consequences. In the short term, even a single night of poor sleep can impair concentration, decision-making, and reaction times to a degree comparable to being legally drunk. Over the long term, chronic sleep loss is associated with increased risk of serious conditions, including cardiovascular disease, diabetes, obesity, and certain types of cancer.

Despite this knowledge, many people continue to sacrifice sleep in favor of work or entertainment. The rise of smartphones and other screen-based devices has made this problem worse, as the blue light emitted by screens interferes with the production of melatonin, the hormone that signals the body to prepare for sleep. Public health experts are increasingly calling for greater awareness about the importance of sleep hygiene.

One encouraging development is the growing recognition among employers that well-rested employees are more productive and creative. Some progressive companies have even introduced nap rooms and flexible schedules to allow workers to optimize their sleep. While this remains far from the norm, it suggests a gradual cultural shift toward treating sleep as the essential health practice it truly is.`
  },
  p3: {
    title: "Passage 3: Letter of Complaint",
    type: "READING",
    text: `Dear Ms. Thompson, Managing Director, Horizon Travel Agency

I am writing to express my profound dissatisfaction with the package holiday I purchased from your agency for the period of July 15th to July 22nd, traveling to Cancun, Mexico. I must inform you that the experience fell dramatically short of the standards advertised in your brochure and on your website.

Upon arrival at the hotel, my family and I discovered that the room we had been assigned was neither the ocean-view suite we had paid for nor of the quality described in your promotional materials. The room faced an internal courtyard, the air conditioning unit was malfunctioning, and there were visible signs of water damage on the ceiling. When I brought these issues to the attention of the hotel management, I was informed that no other rooms were available.

Furthermore, several of the excursions included in our package were canceled without prior notice or adequate explanation. The snorkeling trip and the cultural tour to nearby ruins, both of which were key reasons for my family's choice of this particular package, did not take place. No refund or alternative activity was offered.

I have attempted to resolve this matter by calling your customer service line on three separate occasions, but I have been placed on hold for extended periods and have yet to speak with anyone who could address my concerns. I therefore request a full refund of the excursion costs, as well as partial compensation for the inadequate accommodation provided. I expect a written response within ten business days.

Yours sincerely, Robert Greenfield`
  },
  p4: {
    title: "Passage 4: The Gig Economy",
    type: "READING",
    text: `The gig economy, characterized by short-term contracts and freelance work as opposed to permanent employment, has transformed the way millions of people around the world earn a living. Platforms such as Uber, Airbnb, Fiverr, and Upwork have made it easier than ever for individuals to offer their skills and resources on a flexible basis. Proponents argue that this model offers workers unprecedented freedom to choose when and how much they work, while critics contend that it strips away essential protections that traditional employment provides.

For workers, the gig economy presents both opportunities and risks. On the positive side, it allows people to pursue multiple income streams simultaneously, develop diverse skill sets, and maintain a degree of work-life balance that rigid nine-to-five schedules rarely permit. On the other hand, gig workers typically lack access to employer-sponsored benefits such as health insurance, paid leave, and retirement plans. Income can also be unpredictable, making financial planning extremely difficult.

From an economic perspective, the gig economy has helped drive innovation and created entirely new industries. However, it has also been associated with wage suppression in certain sectors and the erosion of labor rights that workers spent generations fighting to establish. Regulatory bodies in many countries are now grappling with how to adapt labor laws that were designed for a very different kind of workforce.

Ultimately, the rise of the gig economy reflects broader shifts in technology, globalization, and consumer expectations. Whether it represents progress or regression depends largely on one's perspective and circumstances.`
  },
  p5: {
    title: "Passage 5: A Surprising Discovery",
    type: "READING",
    text: `Elena Garcia had always considered herself a rational, practical person. She had little patience for what she called "sentimental nonsense," a category that, in her estimation, included antique shops, flea markets, and anything that smelled of dust and old paper. It was therefore deeply ironic that it was precisely in such a place, a cramped, chaotic bookshop tucked away in a narrow alley, that her life would change forever.

She had only gone in to escape a sudden downpour. While waiting for the rain to stop, her eyes fell upon a water-damaged notebook resting on a shelf between two volumes of forgotten poetry. Something about it made her reach out and open it. The handwriting inside was small and neat, and the language, though old-fashioned, was immediately recognizable as Spanish. The entries were dated between 1943 and 1947.

As Elena read, she felt the hairs on her arms stand up. The writer described growing up in a village she recognized, the same village where her grandmother had been born. More startling still, the writer's surname was Garcia. By the time the rain had stopped and a pale, watery sun had reappeared over the rooftops, Elena had not moved from the spot. She had entirely forgotten the world outside. She had found, against all probability, the diary of a relative she had never known existed.`
  },
  d1: {
    title: "Dialogue 1: Kate and David at the Office",
    type: "LISTENING",
    text: `Kate: Have you heard? The project deadline has been moved up to next Friday.
David: Seriously? That's only a week away. We haven't even finished the first draft of the report.
Kate: I know. Mr. Larsen called an emergency meeting for tomorrow morning at 8.
David: I suppose we'd better prepare some progress notes tonight then.
Kate: Exactly. And we might need to ask James and Priya to help us with the data section.`
  },
  d2: {
    title: "Dialogue 2: Travel Agent and Customer",
    type: "LISTENING",
    text: `Agent: Good afternoon. How can I assist you today?
Customer: Hi. I'm looking for a flight from Lima to Madrid, but I'm quite flexible with dates. The only condition is that I don't want any layovers longer than three hours.
Agent: I'm seeing an option departing on the 14th with a two-hour stopover in Bogota, and another on the 16th with a direct flight, though that one is considerably more expensive.
Customer: How much more expensive?
Agent: About $300 more. But the 14th option arrives at midnight, while the direct flight on the 16th lands at around 10 in the morning.
Customer: I think I'll go with the direct one. I'd rather arrive at a decent hour than save money and be exhausted.`
  },
  d3: {
    title: "Dialogue 3: Professor Williams and Student",
    type: "LISTENING",
    text: `Professor: I noticed you didn't submit your essay last Thursday. Is everything alright?
Student: I'm really sorry, Professor Williams. I had a family emergency and had to travel unexpectedly. I should have emailed you in advance.
Professor: I appreciate your honesty. Normally, late submissions receive a ten-point deduction per day. However, given the circumstances, I'm willing to make an exception if you can submit it by Monday.
Student: That's incredibly generous. I'll make sure it's on your desk first thing Monday morning.
Professor: One more thing. Make sure your essay addresses all four of the points outlined in the rubric. Last time, you missed the critical analysis section.`
  },
  d4: {
    title: "Dialogue 4: Laura and Tom - Job Interview Prep",
    type: "LISTENING",
    text: `Laura: You seem stressed. What's going on?
Tom: I have a job interview tomorrow, but I've been reading so many conflicting articles about how to prepare that now I'm more confused than ever.
Laura: What kind of role is it?
Tom: It's a project management position at a tech firm. I have the technical knowledge, but I'm worried about the behavioral questions, you know, the ones where they ask about past challenges.
Laura: Those are actually the easiest if you prepare properly. Use the STAR method: Situation, Task, Action, Result. Think of two or three specific examples from your past work and structure your answers around those.
Tom: That sounds manageable. What about the end of the interview when they ask if you have questions?
Laura: Always have two or three questions ready. Ask about the team culture, the biggest challenges in the role, or opportunities for professional development. Never say you have no questions.`
  },
  d5: {
    title: "Dialogue 5: Dr. Patel and Patient",
    type: "LISTENING",
    text: `Doctor: How are you feeling today, Mr. Okafor? You mentioned on the phone that you've been experiencing some discomfort.
Patient: Yes, I've had a persistent headache for about four days now, and I've also been feeling unusually tired, even when I get enough sleep.
Doctor: Have you been under any particular stress recently? Changes in diet, sleep patterns, or work demands?
Patient: Actually, yes. I started a new job about three weeks ago, and the hours are much longer than I'm used to. I've also been skipping meals quite often.
Doctor: My initial assessment is that you're likely experiencing stress-induced fatigue combined with the effects of irregular nutrition. I'd like to run some blood tests to rule out anything more serious.
Patient: Should I be worried?
Doctor: Not significantly, at this stage. I'd recommend at least seven to eight hours of sleep, regular meal times, and some light exercise such as walking. We'll review your results in a week.`
  },
  d6: {
    title: "Dialogue 6: Manager and Sarah - Report Review",
    type: "LISTENING",
    text: `Manager: Sarah, I've reviewed the quarterly report you submitted, and I have some concerns.
Sarah: Of course. I'd appreciate your feedback.
Manager: The financial analysis is excellent, probably the best I've seen from the team this quarter. However, the section on customer satisfaction feels rushed. The survey data is there, but there's very little interpretation or actionable insights.
Sarah: You're right. I ran out of time toward the end of the deadline.
Manager: I understand, but this is the section the executive team focuses on most. I'd like you to expand it by at least two pages with specific recommendations. Can you have a revised version ready by Thursday?
Sarah: Absolutely. I'll prioritize that section and add three specific recommendations based on the survey data.
Manager: Perfect. And one more thing, the formatting in the appendix needs to match the rest of the document. It's a minor detail, but it creates a more professional impression.`
  },
  d7: {
    title: "Dialogue 7: Ana and Marco - Thesis Topic",
    type: "LISTENING",
    text: `Ana: Have you decided on your thesis topic yet? The registration deadline is at the end of this month.
Marco: Not yet. I'm torn between two options. I could research the environmental impact of fast fashion, which feels very relevant today, or I could focus on the use of artificial intelligence in healthcare diagnostics, but that topic might be too technical for me.
Ana: What does your supervisor think?
Marco: Professor Castillo suggested I choose something I'm genuinely passionate about, since I'll be working on it for the next eighteen months. She also said the topic should have enough available literature for a proper literature review.
Marco: I found over 400 papers on fast fashion and environmental issues, but only about 50 specifically on AI diagnostics from the angle I was considering. That's making me lean toward fast fashion.
Ana: That sounds like the more practical choice, especially given the literature. And it connects with your background in environmental studies.`
  },
  d8: {
    title: "Dialogue 8: Michael and Patricia - Company Merger",
    type: "LISTENING",
    text: `Michael: I can't believe they're going ahead with the merger. Did you hear the announcement this morning?
Patricia: I did. Honestly, I saw it coming. The company has been underperforming for two years, and the board had to do something.
Michael: What worries me is job security. Mergers almost always lead to restructuring, and that usually means layoffs.
Patricia: That's a valid concern. But it can also mean new opportunities, bigger client base, more resources, potential promotions if the merged company expands its departments.
Michael: I just hope management is transparent about the transition process. Nothing creates panic like uncertainty.
Patricia: Agreed. I've already scheduled a meeting with my department head to ask about the plans for our team. I'd rather be proactive than sit and worry.
Michael: That's smart. Maybe I should do the same.`
  }
};

const hardQuestionRows = [
  qr("READING", "p1", "What is the main purpose of urban farming, according to the text?", ["To replace all conventional agriculture globally", "To address food security problems in cities", "To reduce the number of traditional farmers", "To promote indoor plant decoration"], "b"),
  qr("READING", "p1", "What is NOT mentioned as a benefit of urban farming in the passage?", ["Strengthening community relationships", "Reducing transportation-related carbon emissions", "Improving mental well-being through green spaces", "Eliminating the need for government funding"], "d"),
  qr("READING", "p1", "Which statement best describes the challenges of urban farming?", ["Urban farms are completely unable to grow food in cities", "There are no financial challenges involved", "High costs and limited sunlight are among the main difficulties", "Critics fully support urban farming as a replacement for traditional agriculture"], "c"),
  qr("READING", "p1", "What does the word 'supplement' mean as used in the third paragraph?", ["Replace entirely", "Compete with aggressively", "Add to or support without replacing", "Destroy completely"], "c"),
  qr("READING", "p1", "What can be inferred about the future of urban farming based on the final paragraph?", ["Urban farming will soon disappear due to high costs", "Governments are actively discouraging urban farming", "Urban farming is likely to become more widespread as technology improves", "Urban farming will completely replace all other food production"], "c"),
  qr("READING", "p2", "According to the text, which process occurs during sleep?", ["The brain stops all activity to rest completely", "The body produces large amounts of adrenaline", "The brain consolidates memories and removes toxic waste", "The digestive system shuts down entirely"], "c"),
  qr("READING", "p2", "What does the passage compare a single night of poor sleep to?", ["Experiencing extreme emotional distress", "Being legally impaired by alcohol consumption", "Suffering from a serious cardiovascular event", "Running a marathon without prior training"], "b"),
  qr("READING", "p2", "How do smartphones negatively affect sleep, according to the text?", ["They make people feel anxious and unable to relax", "They emit blue light that disrupts melatonin production", "They encourage people to work excessively late", "They replace the function of traditional alarm clocks"], "b"),
  qr("READING", "p2", "What does 'sleep hygiene' most likely mean in paragraph three?", ["The physical cleanliness of sleeping environments", "Habits and practices that promote consistent quality sleep", "Medical treatments specifically for sleep disorders", "The scientific study of bacteria found on bedding"], "b"),
  qr("READING", "p2", "What cultural shift does the final paragraph describe?", ["Employees are demanding even longer working hours", "Companies are beginning to recognize employee sleep as part of productivity", "Employers are eliminating nap rooms to reduce costs", "Flexible work schedules have proven to be ineffective"], "b"),
  qr("READING", "p3", "What is the primary purpose of Robert's letter?", ["To thank the agency for an excellent vacation", "To request information about future travel packages", "To formally complain about a deeply disappointing holiday experience", "To ask for a brochure to be sent by mail"], "c"),
  qr("READING", "p3", "Which of the following is true about the hotel room Robert received?", ["It had a perfect view of the ocean as promised", "It had functioning air conditioning but disappointing views", "It did not match what had been advertised or paid for", "The hotel promptly offered a better room as replacement"], "c"),
  qr("READING", "p3", "What happened to the excursions included in the package?", ["They were rescheduled for a later date", "They were canceled but replaced with alternative activities", "They took place but were poorly organized", "They were canceled with no refund or alternative offered"], "d"),
  qr("READING", "p3", "What does Robert Greenfield specifically request in his letter?", ["A free holiday package next year as compensation", "A complete refund for the entire trip including flights", "Reimbursement for excursions and partial compensation for accommodation", "An apology letter from the hotel manager"], "c"),
  qr("READING", "p4", "What primarily characterizes the gig economy?", ["Long-term, stable employment contracts with full benefits", "Government-funded work programs for citizens", "Freelance and short-term contract work arrangements", "Large corporations hiring thousands of permanent staff"], "c"),
  qr("READING", "p4", "According to the passage, what is a key disadvantage for gig workers?", ["They must work more than 40 hours per week", "They cannot develop new professional skills", "They lack benefits such as health insurance and paid leave", "They are forbidden from working for multiple clients"], "c"),
  qr("READING", "p4", "What challenge do regulatory bodies face regarding the gig economy?", ["Determining how to market gig platforms to new users", "Adapting labor laws designed for traditional employment models", "Encouraging more companies to adopt permanent hiring", "Training gig workers to use digital platforms efficiently"], "b"),
  qr("READING", "p4", "What does 'wage suppression' most likely mean in paragraph three?", ["A significant increase in the minimum wage for all workers", "A reduction or artificial limitation of workers' pay levels", "The elimination of wages in favor of a barter system", "A government program designed to regulate worker salaries"], "b"),
  qr("READING", "p5", "What can be inferred about Elena's character at the beginning of the story?", ["She was deeply passionate about history and old books", "She was a sentimental person who enjoyed antiques", "She was practical and had little interest in sentimental things", "She visited bookshops frequently as part of her routine"], "c"),
  qr("READING", "p5", "Why was Elena's discovery described as 'against all probability'?", ["Because diaries from that period are extremely rare", "Because she had not expected to find a relative's diary by chance in a random bookshop", "Because the bookshop was known for selling counterfeit antiques", "Because she did not speak the language the diary was written in"], "b"),
  qr("GRAMMAR", null, "If I ______ you, I ______ that job offer immediately.", ["were - would accept", "am - will accept", "had been - would accept", "was - will accept"], "a"),
  qr("GRAMMAR", null, "By the time she arrived at the station, the train ______ already ______.", ["has - left", "had - left", "was - leaving", "have - left"], "b"),
  qr("GRAMMAR", null, "She suggested ______ to the new Italian restaurant downtown.", ["to go", "going", "go", "gone"], "b"),
  qr("GRAMMAR", null, "The documentary ______ by the time we got home.", ["has already finished", "already finished", "had already finished", "was already finishing"], "c"),
  qr("GRAMMAR", null, "He ______ on the phone for two hours when his battery died.", ["talked", "was talking", "had been talking", "has talked"], "c"),
  qr("GRAMMAR", null, "______ I known about the traffic, I would have left earlier.", ["If", "Had", "Should", "Were"], "b"),
  qr("GRAMMAR", null, "The new policy ______ by the board of directors next Monday.", ["will announce", "announces", "will be announced", "is announcing"], "c"),
  qr("GRAMMAR", null, "She works in marketing, ______?", ["doesn't she", "does she", "isn't she", "wasn't she"], "a"),
  qr("GRAMMAR", null, "Neither the manager nor the employees ______ aware of the new regulation.", ["was", "were", "has been", "is"], "b"),
  qr("GRAMMAR", null, "I'd rather you ______ smoke inside the building.", ["don't", "didn't", "won't", "hadn't"], "b"),
  qr("GRAMMAR", null, "The scientist ______ research was published last year received an international award.", ["whose", "which", "whom", "who"], "a"),
  qr("GRAMMAR", null, "Despite ______ hard all year, she didn't get the promotion she deserved.", ["working", "to work", "worked", "having work"], "a"),
  qr("GRAMMAR", null, "By 2035, renewable energy ______ fossil fuels as the primary energy source in many countries.", ["will replace", "will have replaced", "is replacing", "replaces"], "b"),
  qr("GRAMMAR", null, "He asked me ______ I had finished the report yet.", ["that", "if", "whether or not", "both b and c are correct"], "d"),
  qr("GRAMMAR", null, "The more you practice speaking, ______ you become at it.", ["the more better", "the best", "the better", "better"], "c"),
  qr("GRAMMAR", null, "It's high time we ______ a decision about this matter.", ["make", "made", "will make", "have made"], "b"),
  qr("GRAMMAR", null, "Not only ______ late, but he also forgot to bring the documents.", ["he arrived", "arrived he", "did he arrive", "he did arrive"], "c"),
  qr("GRAMMAR", null, "She ______ the project for three weeks before she finally asked for help.", ["has been working on", "had been working on", "was working on", "worked on"], "b"),
  qr("GRAMMAR", null, "The residents ______ to pay higher taxes if the government doesn't find another solution.", ["will be forced", "would be forced", "are forcing", "force"], "a"),
  qr("GRAMMAR", null, "I wish I ______ more time to finish reading that novel.", ["have", "had", "will have", "would have"], "b"),
  qr("GRAMMAR", null, "You ______ told me about the meeting earlier. I completely missed it.", ["should have", "must have", "could", "might"], "a"),
  qr("GRAMMAR", null, "The exhibition ______ thousands of visitors since it opened last month.", ["attracted", "has attracted", "had attracted", "is attracting"], "b"),
  qr("GRAMMAR", null, "______ his lack of experience, he performed exceptionally well in the interview.", ["Despite of", "In spite of", "Although", "Even though"], "b"),
  qr("GRAMMAR", null, "It was only after she ______ the message that she realized her mistake.", ["sends", "sent", "had sent", "was sending"], "c"),
  qr("GRAMMAR", null, "The committee is considering ______ the deadline for all applications.", ["to extend", "extending", "extend", "extended"], "b"),
  qr("GRAMMAR", null, "She's the kind of person ______ never gives up, no matter how difficult things get.", ["which", "whom", "who", "whose"], "c"),
  qr("GRAMMAR", null, "If the weather ______ better yesterday, we ______ to the beach.", ["was - would go", "had been - would have gone", "were - would have gone", "had been - would go"], "b"),
  qr("GRAMMAR", null, "They insisted ______ for the meal, even though we had planned to share the cost.", ["to pay", "on paying", "pay", "that pay"], "b"),
  qr("GRAMMAR", null, "The building was so badly damaged ______ it had to be demolished.", ["that", "as", "which", "so"], "a"),
  qr("GRAMMAR", null, "______ the instructions carefully before attempting to assemble the furniture.", ["Read", "Reading", "To read", "Having read"], "a"),
  qr("GRAMMAR", null, "The proposal ______ by the committee before the conference begins.", ["will review", "reviews", "will have been reviewed", "is reviewing"], "c"),
  qr("LISTENING", "d1", "Why does David react with surprise to Kate's news?", ["Because the project was just assigned to the team", "Because the deadline has been moved forward and they are not prepared", "Because Mr. Larsen has canceled the entire project", "Because James and Priya have already finished their work"], "b"),
  qr("LISTENING", "d2", "What is the customer's only condition when looking for a flight?", ["The flight must be completely direct with no layovers at all", "Any layover must not exceed three hours in duration", "The flight must depart on the 14th of the month", "The ticket price must be under $300"], "b"),
  qr("LISTENING", "d2", "Why does the customer choose the more expensive flight option?", ["Because it departs at an earlier time", "Because it has a shorter layover", "Because it arrives at a more reasonable hour of the day", "Because it is the only option that meets the condition"], "c"),
  qr("LISTENING", "d3", "What was the student's reason for not submitting the essay on time?", ["The student forgot about the deadline", "The student had a family emergency requiring unexpected travel", "The student had technical difficulties with online submission", "The student needed more time to conduct research"], "b"),
  qr("LISTENING", "d3", "What does Professor Williams normally do with late submissions?", ["Refuse to accept them under any circumstances", "Deduct ten points for each day the work is late", "Automatically assign the student a failing grade", "Offer all students a standard one-week extension"], "b"),
  qr("LISTENING", "d3", "What specific advice does the professor give at the end of the conversation?", ["To completely rewrite the introduction", "To use more academic sources", "To ensure the essay covers all four points in the rubric", "To submit the essay electronically"], "c"),
  qr("LISTENING", "d4", "What is Tom most concerned about regarding his upcoming interview?", ["His lack of technical knowledge for the role", "Answering behavioral questions about past challenges effectively", "The length and structure of the interview process", "Negotiating a suitable salary"], "b"),
  qr("LISTENING", "d4", "What does Laura recommend Tom do when asked behavioral questions?", ["Speak freely and honestly without any set structure", "Focus exclusively on his single most impressive achievement", "Use the STAR method with specific, well-prepared examples", "Research the company's history and mention it in every answer"], "c"),
  qr("LISTENING", "d4", "According to Laura, what should Tom avoid doing at the end of the interview?", ["Asking any questions about salary or compensation", "Asking about the culture and dynamics of the team", "Telling the interviewer that he has no questions to ask", "Asking about opportunities for professional development"], "c"),
  qr("LISTENING", "d5", "For how long has the patient been experiencing headaches?", ["For approximately one full week", "For about two days", "For about four days", "Since starting his new job three weeks ago"], "c"),
  qr("LISTENING", "d5", "What does the doctor believe is most likely causing the patient's symptoms?", ["A serious underlying medical condition requiring urgent treatment", "A viral infection from the new workplace", "A combination of stress and irregular nutrition habits", "A chronic lack of physical exercise"], "c"),
  qr("LISTENING", "d5", "What does the doctor recommend the patient do? (Choose the most complete answer)", ["Take prescribed medication and rest completely for a week", "Sleep adequately, maintain regular meal times, and do light exercise", "Immediately reduce his working hours", "Completely change his diet and take vitamins"], "b"),
  qr("LISTENING", "d6", "Which aspect of Sarah's quarterly report does the manager specifically praise?", ["The customer satisfaction section and its depth of analysis", "The formatting and visual presentation of the appendix", "The financial analysis, which he calls the best of the quarter", "The methodology used for collecting survey data"], "c"),
  qr("LISTENING", "d6", "Why was the customer satisfaction section of the report incomplete?", ["Sarah did not have access to the full survey data", "Sarah ran out of time as the deadline approached", "Sarah disagreed with the executive team's approach", "Sarah misunderstood what the section was expected to include"], "b"),
  qr("LISTENING", "d6", "What does the manager ask Sarah to complete by Thursday?", ["A complete rewrite of the entire quarterly report", "An additional new section focusing on financial analysis", "An expanded customer satisfaction section with specific recommendations", "A full reformatting of the document throughout"], "c"),
  qr("LISTENING", "d7", "Why is Marco hesitant about the AI diagnostics topic for his thesis?", ["His supervisor specifically advised him not to choose it", "He personally finds the subject matter uninteresting", "It might be too technically complex for his expertise level", "There is virtually no academic literature available on the subject"], "c"),
  qr("LISTENING", "d7", "What advice did Professor Castillo give Marco about choosing a thesis topic?", ["To choose the most popular trending research topic", "To select something he is passionate about with sufficient literature", "To avoid environmental topics as they are considered overdone", "To consult with multiple other professors before deciding"], "b"),
  qr("LISTENING", "d7", "What is the main reason Marco is leaning toward the fast fashion topic?", ["Professor Castillo specifically recommended it", "It is considerably easier to write about", "There is significantly more academic literature available on it", "It requires far less time to research"], "c"),
  qr("LISTENING", "d8", "What is Michael's primary concern about the company merger?", ["The company's ongoing poor financial performance", "Potentially losing his job as a result of restructuring and layoffs", "The decision-making process of the board of directors", "Changes that may occur in the company's client base"], "b"),
  qr("LISTENING", "d8", "How does Patricia decide to proactively address her concerns about the merger?", ["She immediately starts looking for a new job elsewhere", "She asks Michael for his advice on what to do", "She schedules a meeting with her department head to discuss team plans", "She attends the board's official announcement meeting"], "c")
];

function qr(section, passageId, prompt, options, answer) {
  return { section, passageId, prompt, options, answer };
}

function buildHardExam() {
  const numberedRows = hardQuestionRows.map((row, index) => q(index + 1, row.prompt, row.options, row.answer));
  const rowByQuestion = new Map(numberedRows.map((question, index) => [question.number, hardQuestionRows[index]]));
  const hardReading = ["p1", "p2", "p3", "p4", "p5"].map((id) => ({
    title: hardTexts[id].title,
    paragraphs: hardTexts[id].text.split(/\n\n+/),
    questions: numberedRows.filter((question) => rowByQuestion.get(question.number).passageId === id)
  }));
  const hardGrammar = numberedRows.filter((question) => rowByQuestion.get(question.number).section === "GRAMMAR");
  const hardListening = ["d1", "d2", "d3", "d4", "d5", "d6", "d7", "d8"].map((id) => ({
    title: hardTexts[id].title,
    lines: hardTexts[id].text.split("\n"),
    questions: numberedRows.filter((question) => rowByQuestion.get(question.number).passageId === id)
  }));

  return {
    id: "hard",
    label: "Simulacro dificil",
    badge: "Nivel mas alto",
    description: "Textos mas largos, gramatica avanzada y listening con preguntas de inferencia.",
    readingPassages: hardReading,
    grammarQuestions: hardGrammar,
    listeningSituations: hardListening
  };
}

const exams = [
  {
    id: "base",
    label: "Simulacro base",
    badge: "Placement realista",
    description: "El examen original de 70 preguntas con reading, grammar y listening.",
    readingPassages,
    grammarQuestions,
    listeningSituations
  },
  buildHardExam()
];

let currentExam = exams.find((exam) => exam.id === localStorage.getItem("placement-selected-exam")) || exams[0];
let allQuestions = getAllQuestions(currentExam);

let hasGraded = false;

function q(number, prompt, options, answer) {
  return { number, prompt, options, answer };
}

function getAllQuestions(exam) {
  return [
    ...exam.readingPassages.flatMap((passage) => passage.questions),
    ...exam.grammarQuestions,
    ...exam.listeningSituations.flatMap((situation) => situation.questions)
  ];
}

function answersKey() {
  return `placement-answers-${currentExam.id}`;
}

function getSavedAnswers() {
  try {
    return JSON.parse(localStorage.getItem(answersKey())) || {};
  } catch {
    return {};
  }
}

function saveAnswer(number, value) {
  const answers = getSavedAnswers();
  answers[number] = value;
  localStorage.setItem(answersKey(), JSON.stringify(answers));
}

function countSavedAnswers(examId) {
  try {
    return Object.keys(JSON.parse(localStorage.getItem(`placement-answers-${examId}`)) || {}).length;
  } catch {
    return 0;
  }
}

function createElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text) element.textContent = text;
  return element;
}

function renderExam() {
  const content = document.querySelector("#exam-content");
  content.innerHTML = "";
  document.querySelector("#result").hidden = true;
  hasGraded = false;
  updateHero();
  renderExamPicker();
  content.appendChild(renderReading());
  content.appendChild(renderGrammar());
  content.appendChild(renderListening());
  restoreSavedAnswers();
}

function updateHero() {
  document.querySelector(".eyebrow").textContent = currentExam.badge;
  document.querySelector("#exam-title").textContent = currentExam.label;
  document.querySelector(".hero-copy").textContent = currentExam.description;
  document.querySelector(".score-preview span").textContent = allQuestions.length;
}

function renderExamPicker() {
  const picker = document.querySelector("#exam-picker");
  const savedAnswers = getSavedAnswers();
  picker.innerHTML = "";

  exams.forEach((exam) => {
    const button = createElement("button", `exam-choice${exam.id === currentExam.id ? " active" : ""}`);
    const examQuestions = getAllQuestions(exam);
    const answered = countSavedAnswers(exam.id);
    button.type = "button";
    button.dataset.exam = exam.id;
    button.innerHTML = `
      <span>${exam.label}</span>
      <small>${answered}/${examQuestions.length} respondidas</small>
    `;
    button.addEventListener("click", () => selectExam(exam.id));
    picker.appendChild(button);
  });

  if (Object.keys(savedAnswers).length > 0) {
    const note = createElement("p", "save-note", "Tus respuestas de este examen se guardan automaticamente en este navegador.");
    picker.appendChild(note);
  }
}

function selectExam(examId) {
  const nextExam = exams.find((exam) => exam.id === examId);
  if (!nextExam || nextExam.id === currentExam.id) return;
  window.speechSynthesis?.cancel();
  currentExam = nextExam;
  allQuestions = getAllQuestions(currentExam);
  localStorage.setItem("placement-selected-exam", currentExam.id);
  renderExam();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function restoreSavedAnswers() {
  const answers = getSavedAnswers();
  Object.entries(answers).forEach(([number, value]) => {
    const input = document.querySelector(`input[name="q${number}"][value="${value}"]`);
    if (!input) return;
    input.checked = true;
    input.closest(".option").classList.add("selected");
  });
}

function renderPartHeader(title, description) {
  const header = createElement("header", "part-header");
  header.appendChild(createElement("h2", "", title));
  header.appendChild(createElement("p", "", description));
  return header;
}

function renderReading() {
  const section = createElement("section", "part");
  section.id = "reading";
  section.appendChild(renderPartHeader("Part I - Reading", "Lee cada texto y marca la alternativa correcta."));

  currentExam.readingPassages.forEach((passage) => {
    const article = createElement("article", "passage");
    article.appendChild(createElement("h3", "", passage.title));

    const textBlock = createElement("div", "passage-text");
    passage.paragraphs.forEach((paragraph) => textBlock.appendChild(createElement("p", "", paragraph)));
    article.appendChild(textBlock);
    article.appendChild(renderQuestionList(passage.questions));
    section.appendChild(article);
  });

  return section;
}

function renderGrammar() {
  const section = createElement("section", "part");
  section.id = "grammar";
  section.appendChild(renderPartHeader("Part II - Grammar", "Completa cada oracion con la opcion correcta."));

  const group = createElement("article", "grammar-group");
  group.appendChild(renderQuestionList(currentExam.grammarQuestions));
  section.appendChild(group);
  return section;
}

function renderListening() {
  const section = createElement("section", "part");
  section.id = "listening";
  section.appendChild(renderPartHeader("Part III - Listening in Text", "Escucha cada dialogo como audio. Cada situacion permite maximo dos reproducciones."));

  currentExam.listeningSituations.forEach((situation, index) => {
    const article = createElement("article", "listening-situation");
    article.appendChild(createElement("h3", "", situation.title));
    article.appendChild(renderAudioControls(situation, index));
    article.appendChild(renderTranscript(situation.lines));
    article.appendChild(renderQuestionList(situation.questions));
    section.appendChild(article);
  });

  return section;
}

function renderAudioControls(situation, index) {
  const row = createElement("div", "audio-row");
  const button = createElement("button", "audio-button", "Escuchar dialogo");
  const counter = createElement("span", "play-count", "0 de 2 reproducciones");
  let plays = 0;

  button.type = "button";

  if (!("speechSynthesis" in window)) {
    button.disabled = true;
    button.textContent = "Audio no disponible";
    counter.textContent = "Tu navegador no soporta voz sintetica.";
  }

  button.addEventListener("click", () => {
    if (plays >= 2) return;
    plays += 1;
    counter.textContent = `${plays} de 2 reproducciones`;
    button.disabled = plays >= 2;
    speakDialogue(situation.lines.join(". "), index);
  });

  row.append(button, counter);
  return row;
}

function renderTranscript(lines) {
  const details = createElement("details", "transcript");
  details.appendChild(createElement("summary", "", "Ver dialogo escrito"));
  const body = createElement("div", "transcript-lines");
  lines.forEach((line) => body.appendChild(createElement("p", "", line)));
  details.appendChild(body);
  return details;
}

function renderQuestionList(questions) {
  const list = createElement("div", "question-list");
  questions.forEach((question) => list.appendChild(renderQuestion(question)));
  return list;
}

function renderQuestion(question) {
  const card = createElement("fieldset", "question-card");
  card.dataset.question = question.number;
  card.dataset.answer = question.answer;

  const legend = createElement("legend", "question-title");
  legend.appendChild(createElement("span", "question-number", `${question.number}.`));
  legend.appendChild(createElement("span", "", question.prompt));
  card.appendChild(legend);

  const options = createElement("div", "options");
  question.options.forEach((option, index) => {
    const letter = optionLetters[index];
    const label = createElement("label", "option");
    label.dataset.value = letter;

    const input = document.createElement("input");
    input.type = "radio";
    input.name = `q${question.number}`;
    input.value = letter;

    label.appendChild(input);
    label.appendChild(createElement("span", "", `${letter}) ${option}`));
    options.appendChild(label);
  });

  card.appendChild(options);
  return card;
}

function speakDialogue(text, voiceOffset) {
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  const voices = window.speechSynthesis.getVoices().filter((voice) => voice.lang.startsWith("en"));
  utterance.voice = voices[voiceOffset % Math.max(voices.length, 1)] || null;
  utterance.lang = utterance.voice?.lang || "en-US";
  utterance.rate = 0.92;
  utterance.pitch = 1;
  window.speechSynthesis.speak(utterance);
}

function updateSelectedOption(target) {
  if (target.type !== "radio") return;
  if (hasGraded) clearGradeFeedback();
  saveAnswer(target.name.replace("q", ""), target.value);
  const card = target.closest(".question-card");
  card.classList.remove("unanswered");
  card.querySelectorAll(".option").forEach((option) => option.classList.remove("selected"));
  target.closest(".option").classList.add("selected");
  renderExamPicker();
}

function gradeExam(event) {
  event.preventDefault();
  window.speechSynthesis?.cancel();
  hasGraded = true;

  const form = event.currentTarget;
  const data = new FormData(form);
  const selections = {};
  let correct = 0;
  let unanswered = 0;

  document.querySelectorAll(".question-card").forEach((card) => {
    const number = card.dataset.question;
    const answer = card.dataset.answer;
    const selected = data.get(`q${number}`);
    selections[number] = selected || "";
    card.classList.toggle("unanswered", !selected);

    if (!selected) unanswered += 1;
    if (selected === answer) correct += 1;

    card.querySelectorAll(".option").forEach((option) => {
      option.classList.remove("correct", "incorrect");
      if (option.dataset.value === answer) option.classList.add("correct");
      if (selected && option.dataset.value === selected && selected !== answer) {
        option.classList.add("incorrect");
      }
    });
  });

  const percentage = Math.round((correct / allQuestions.length) * 100);
  showResult(correct, allQuestions.length, percentage, unanswered, selections);
}

function clearGradeFeedback() {
  hasGraded = false;
  document.querySelector("#result").hidden = true;
  document.querySelectorAll(".question-card").forEach((card) => {
    card.classList.remove("unanswered");
    card.querySelectorAll(".option").forEach((option) => {
      option.classList.remove("correct", "incorrect");
    });
  });
}

function showResult(correct, total, percentage, unanswered, selections) {
  const result = document.querySelector("#result");
  const pendingText = unanswered
    ? `<p class="warning">Tienes ${unanswered} pregunta${unanswered === 1 ? "" : "s"} sin responder. Se cuenta como incorrecta.</p>`
    : "<p>Respondiste todas las preguntas.</p>";

  result.hidden = false;
  result.innerHTML = `
    <div>
      <h2>Resultado</h2>
      <p class="score-line">${correct} de ${total} correctas (${percentage}%)</p>
      ${pendingText}
    </div>
    <div class="result-actions">
      <button class="secondary-button" type="button" id="review-button">Revisar arriba</button>
      <button class="secondary-button" type="button" id="reset-button">Nuevo intento</button>
    </div>
    ${renderAnswerKey(selections)}
  `;

  document.querySelector("#review-button").addEventListener("click", () => {
    document.querySelector("#reading").scrollIntoView({ behavior: "smooth", block: "start" });
  });
  document.querySelector("#reset-button").addEventListener("click", resetCurrentExam);

  result.scrollIntoView({ behavior: "smooth", block: "center" });
}

function renderAnswerKey(selections) {
  const rows = allQuestions.map((question) => {
    const selected = selections[question.number];
    const selectedText = selected ? `${selected}) ${question.options[optionLetters.indexOf(selected)]}` : "Sin respuesta";
    const correctText = `${question.answer}) ${question.options[optionLetters.indexOf(question.answer)]}`;
    const status = selected === question.answer ? "Correcta" : "Incorrecta";
    return `
      <li class="${selected === question.answer ? "answer-ok" : "answer-bad"}">
        <strong>${question.number}. ${status}</strong>
        <span class="answer-question">${question.prompt}</span>
        <span>Tu respuesta: ${selectedText}</span>
        <span>Respuesta correcta: ${correctText}</span>
      </li>
    `;
  }).join("");

  return `
    <details class="answer-key" open>
      <summary>Ver respuestas del examen</summary>
      <ol>${rows}</ol>
    </details>
  `;
}

function resetCurrentExam() {
  localStorage.removeItem(answersKey());
  renderExam();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.addEventListener("DOMContentLoaded", () => {
  renderExam();
  document.querySelector("#exam-form").addEventListener("change", (event) => updateSelectedOption(event.target));
  document.querySelector("#exam-form").addEventListener("submit", gradeExam);

  if ("speechSynthesis" in window) {
    window.speechSynthesis.onvoiceschanged = () => window.speechSynthesis.getVoices();
  }
});
