
// ---------- Second set: new chapters ----------
const ul = (...a) => '<ul>' + a.map(x => `<li>${x}</li>`).join('') + '</ul>';
const tb = (head, ...rows) => `<table>${head ? `<thead><tr>${head.map(x => `<th>${x}</th>`).join('')}</tr></thead>` : ''}<tbody>${rows.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table>`;

add('marketing', 'Beginner', [
{ t: 'Words that sell honestly', h: `
<p>Writing that helps people act is called <b>copywriting</b>. You do not need clever words. You need clear ones.</p>
<h2>Say what it does for them</h2>
<p>A <b>feature</b> is a fact about the thing. A <b>benefit</b> is what the person gets. People buy benefits.</p>
${tb(['Feature', 'Benefit'], ['Waterproof bag', 'Your books stay dry in the rain'], ['Open until 9 pm', 'Come after work, no need to hurry'], ['Two teachers in class', 'Someone always has time for your question'])}
<h2>Four ways to make a sentence stronger</h2>
${ul('<b>Cut:</b> “We are pleased to inform you that we are open” becomes “We are open”.', '<b>Use “you”:</b> count how often you wrote “we”. Turn half of them into “you”.', '<b>Be exact:</b> “fast” is weak. “Ready in 20 minutes” is strong.', '<b>Use verbs:</b> “Bring”, “Try”, “Learn” and “Ask” make people move.')}
<h2>Do not push with fear or lies</h2>
<p>“Only 2 left!” is fine if there are two left. If there are fifty, it is a lie, and customers find out. Never make people feel ugly, poor or stupid to sell something.</p>
<h2>Write five, keep one</h2>
<p>Good writers write many first lines and choose the best. Your first idea is usually the one everyone else had too.</p>`,
  p: { k: 'write', task: 'Change these features into benefits. Then write five first lines for one product and mark the best.', code: 'Phone battery of 6000 mAh:\n\nShop is near the bus stop:\n\nNotebook with thick paper:\n\nFive first lines:\n1.\n2.\n3.\n4.\n5.\n', ans: 'Your phone lasts two days without charging. Buy it on your way home, one minute from the bus. Your pen does not show through, so you can use both sides.' },
  q: [['Which one is a benefit?', ['It has a steel handle', 'It will not break when you carry heavy books', 'It is 40 cm long'], 1, 'It says what the person gets.'], ['Which is the most exact?', ['Very quick service', 'The best service', 'Ready in 20 minutes'], 2, 'A number lets people plan.']] },
{ t: 'Simple design for posts', h: `
<p>You do not have to be an artist. Good design is mostly about making one thing easy to see.</p>
<h2>Five rules that always help</h2>
${ul('<b>One message:</b> one picture, one title, one action.', '<b>Size shows importance:</b> the title is the biggest, then the date and place, then the rest.', '<b>Contrast:</b> dark words on a light ground, or light on dark. Never put words on a busy photo without a plain box behind them.', '<b>Line things up:</b> choose one left edge and start every line there.', '<b>Leave space:</b> empty space is not wasted. It tells the eye where to look.')}
<h2>Colours and fonts</h2>
<p>Choose two colours and use them every time. One font for titles and one for text is enough. Letters that look like handwriting are hard to read when small.</p>
<h2>Test it small</h2>
<p>Most people see your post on a small screen, quickly. Hold your phone at arm’s length. Can you still read the title? Show it to a friend for three seconds and ask what it said.</p>
<h2>Free tools</h2>
<p>Canva has a free plan and works in a phone. You can also use paper: draw the poster by hand, photograph it in daylight and post that. Handmade posters often feel friendly.</p>`,
  p: { k: 'html', task: 'This poster breaks the rules. Make the title biggest, use two colours, and add space.', code: '<style>\n  body { font-family: sans-serif; background: yellow; color: orange; text-align: center; }\n  h1 { font-size: 16px; }\n  p { font-size: 24px; margin: 0; }\n</style>\n\n<h1>Free maths class</h1>\n<p>in the library</p>\n<p>Saturday 4 pm</p>\n<p>Bring a notebook and a pencil please and thank you</p>', ans: 'Try: body with background navy, color white, text-align left and padding 24px. h1 with font-size 40px. p with font-size 18px and margin 8px 0. Put “Saturday, 4 pm” directly under the title.' },
  q: [['What should be the biggest thing on a poster?', ['The logo', 'The main message', 'The phone number'], 1, 'People must understand it in a second.'], ['Words on a busy photo are hard to read. What helps?', ['A plain box behind the words', 'More colours', 'A handwriting font'], 0, 'It gives contrast.']] }]);

add('marketing', 'Intermediate', [
{ t: 'Videos people watch to the end', h: `
<p>A short video can show in ten seconds what a page cannot explain. You need a phone, daylight and a plan.</p>
<h2>A plan for 30 seconds</h2>
<ol><li><b>0 to 3 seconds:</b> show the result or the problem. No long hello.</li><li><b>3 to 20 seconds:</b> show the steps, one at a time.</li><li><b>20 to 26 seconds:</b> show the finished thing.</li><li><b>26 to 30 seconds:</b> say what to do next.</li></ol>
<h2>Write a shot list</h2>
<p>A <b>shot list</b> says what the camera sees and what you say. With a list, filming takes twenty minutes. Without one, it takes a day.</p>
${tb(['Picture', 'Words'], ['Broken zip, close up', 'Zip broken again?'], ['Hands sewing', 'We take out the old one'], ['Bag closes', 'Ready in one day'], ['Shop door', 'Khan Tailors, next to the bakery'])}
<h2>Sound and words</h2>
${ul('Bad sound is worse than a bad picture. Stand close to the phone, away from traffic.', 'Add <b>captions</b>. Many people watch with no sound, and deaf people need them.', 'Use only music you are allowed to use.')}
<h2>Safety</h2>
<p>Look at the background. A house number, a school badge or a car plate can tell strangers where you are. Get permission from everyone you can recognise.</p>`,
  p: { k: 'write', task: 'Write a shot list for a 30-second video about something you can do well.', code: 'Topic:\nSeconds 0-3. Picture:            Words:\nSeconds 3-20. Picture:           Words:\n\n\nSeconds 20-26. Picture:          Words:\nSeconds 26-30. Picture:          Words:\n\nSafety check of the background:\n' },
  q: [['What should happen in the first three seconds?', ['A long hello', 'Your logo, slowly', 'The problem or the result'], 2, 'People decide very quickly if they stay.'], ['Why add captions?', ['Many people watch without sound', 'They make the file smaller', 'It is a rule for music'], 0, 'They also help deaf people.']] },
{ t: 'Build and care for a community', h: `
<p>Followers watch. A <b>community</b> talks, helps and comes back. Fifty people who care are worth more than five thousand who do not.</p>
<h2>Start conversations</h2>
${ul('Ask questions that are easy to answer: “Morning or evening study?”', 'Reply to every comment in the beginning, and use the person’s name.', 'Show the work of members, with their permission.', 'Do one thing on the same day each week, such as “Question Friday”.')}
<h2>When someone complains</h2>
<ol><li>Wait. Do not answer while you are angry.</li><li>Say thank you, and repeat the problem in your own words.</li><li>Say sorry if it was your mistake.</li><li>Say what you will do, and when.</li><li>Then do it.</li></ol>
<p>“Thank you for telling us, Hamza. The class started late, and that was our mistake. From this week a second teacher has the key.”</p>
<h2>Complaint or bully?</h2>
<p>A complaint is about the service. An attack is about a person. Answer complaints. Do not fight bullies: save a picture of the message, block, report, and tell an adult.</p>
<h2>Write the rules</h2>
<p>A group needs three to five short rules, and someone who checks them. If children are in the group, an adult must be in charge.</p>`,
  p: { k: 'write', task: 'Write four rules for a study group. Then answer this complaint: “I came on Saturday and nobody was there!!!”', code: 'Rules:\n1.\n2.\n3.\n4.\n\nMy answer:\n', ans: 'I am sorry you came and found the door closed. We changed the time and only told the chat, so that is our mistake. The next class is on Sunday at 4, and I will be at the gate myself. From now on we will also put changes on the door.' },
  q: [['What do you do first with a complaint?', ['Delete it', 'Thank them and repeat the problem', 'Explain why they are wrong'], 1, 'People want to know that you heard them.'], ['Someone insults a member again and again. What now?', ['Insult them back', 'Do nothing', 'Save it, block, report and tell an adult'], 2, 'Safety comes before being polite.']] },
{ t: 'Email that people open', h: `
<p>A post is seen by whoever the app chooses. An email goes to everyone who asked for it. That makes email old, simple and very strong.</p>
<h2>The parts</h2>
${ul('<b>Sender name:</b> people open emails from names they know.', '<b>Subject:</b> short and true. “Saturday class moved to 5 pm” is better than “Important news!!!”', '<b>First line:</b> it shows in the inbox beside the subject, so do not waste it on “Hello”.', '<b>One goal:</b> one main link or question.', '<b>Way out:</b> a clear way to stop the emails.')}
<h2>A welcome series</h2>
<ol><li><b>Today:</b> thank you, and the thing you promised.</li><li><b>After 2 days:</b> your most useful tip.</li><li><b>After 5 days:</b> a short true story.</li><li><b>After 8 days:</b> an invitation.</li></ol>
<p>You write it once and it is sent to each new person by itself. This is automation, too.</p>
<h2>What to measure</h2>
<p>The <b>open rate</b> is not very exact, because some apps open emails by themselves. Clicks and replies tell you more. If many people leave after one email, read it again: did you send what you promised?</p>
<h2>Respect</h2>
<p>Never buy a list of addresses. Never show all addresses to everyone: use Bcc or an email tool.</p>`,
  p: { k: 'write', task: 'Write three subject lines and the full first email of a welcome series for your cause.', code: 'Subject 1:\nSubject 2:\nSubject 3:\n\nEmail:\n\n\n\nHow to stop these emails:\n' },
  q: [['Which subject is best?', ['HELLO!!!', 'Your free place on Saturday at 4', 'Newsletter number 7'], 1, 'It is true, exact and useful.'], ['You write to 40 parents. How do you hide their addresses from each other?', ['Use Bcc', 'Use Cc', 'Write smaller'], 0, 'With Cc, everybody sees every address.']] }]);

add('marketing', 'Advanced', [
{ t: 'Research: customers and competitors', h: `
<p>Before you spend time or money, find out what is true. One afternoon of research can save a month of work.</p>
<h2>Talk to customers well</h2>
${ul('Ask about the past, not the future. “When did you last look for help with maths?” is better than “Would you use a maths class?”', 'Ask “why?” gently, two or three times.', 'Do not sell. Listen, and write their exact words.', 'Five to eight talks usually show the main patterns.')}
<h2>Look at competitors</h2>
<p>A <b>competitor</b> is anything people choose in place of you. For a free class, it may be a private tutor, a video, or doing nothing.</p>
${tb(['', 'Us', 'Tutor', 'Video'], ['Price', 'Free', 'High', 'Free'], ['Answers questions', 'Yes', 'Yes', 'No'], ['Any time', 'No', 'Sometimes', 'Yes'])}
<p>Look for the empty place: what do people want that nobody gives?</p>
<h2>SWOT in ten minutes</h2>
${ul('<b>Strengths:</b> what we do well', '<b>Weaknesses:</b> what we do badly', '<b>Opportunities:</b> what is changing that could help', '<b>Threats:</b> what could hurt us')}
<p>End with a decision. Research that changes nothing was not worth doing.</p>
<h2>Fair play</h2>
<p>Learn from others, but do not copy their words or pictures, and do not say false things about them.</p>`,
  p: { k: 'write', task: 'Write five questions about the past. Ask two real people. Then fill in the SWOT and one decision.', code: 'Questions:\n1.\n2.\n3.\n4.\n5.\n\nTheir exact words:\n\nStrengths:\nWeaknesses:\nOpportunities:\nThreats:\n\nSo we will:\n' },
  q: [['Which question gives the best information?', ['Would you like a free class?', 'Is our idea good?', 'What did you do the last time you were stuck in maths?'], 2, 'It is about real behaviour, not a polite guess.'], ['Can “doing nothing” be a competitor?', ['Yes', 'No', 'Only for shops'], 0, 'People often choose to change nothing.']] },
{ t: 'Analytics: numbers like a professional', h: `
<p>A <b>metric</b> is a number you watch. A <b>KPI</b> is one of the few that decide if you are winning. Choose three, not thirty.</p>
<h2>Do not fall in love with vanity</h2>
<p><b>Vanity metrics</b> look nice and change nothing: total likes, total followers. Useful metrics lead to an action: how many who started also finished?</p>
<h2>Compare fairly</h2>
${ul('Compare the same length of time: this week and last week.', 'Think of the season. Fewer students in the holidays is normal.', 'Use rates, not only totals.', 'Be careful with small numbers. From 1 to 2 is “up 100%”, but it is one person.')}
<h2>Same time is not the same cause</h2>
<p>Ice cream sales and sunburn both rise in summer. Ice cream does not burn skin. Before you say “our post did it”, ask what else changed that week. A test with two groups is the best proof.</p>
<h2>Mean or median?</h2>
<p>Orders of 100, 110, 120, 130 and 2,000 have a <b>mean</b> of 492. No normal customer pays that. The <b>median</b>, the middle one, is 120. When a few numbers are huge, look at the median.</p>`,
  p: { k: 'py', task: 'Run it. Which week was really better? Add week 3 with 900 visits, 30 started and 24 finished.', code: 'weeks = [\n    ("Week 1", 400, 40, 10),\n    ("Week 2", 800, 48, 30),\n]\n\nfor name, visits, started, finished in weeks:\n    print(name)\n    print("  started:", round(started / visits * 100, 1), "%")\n    print("  finished:", round(finished / started * 100, 1), "%")\n\norders = sorted([100, 110, 120, 130, 2000])\nprint("Mean:", sum(orders) / len(orders))\nprint("Median:", orders[len(orders) // 2])' },
  q: [['Which number helps you decide what to do?', ['Total likes since 2020', 'How many who started a course finished it', 'The colour of the chart'], 1, 'If it falls, you know where to look.'], ['Sales went up in the week of your post. What do you know for sure?', ['The post caused it', 'The post was bad', 'They happened at the same time'], 2, 'You need a test to know the cause.']] },
{ t: 'Pricing, profit and a budget', h: `
<p>Good marketing with a bad price still loses money. You need only a few sums.</p>
<h2>Three words</h2>
${ul('<b>Variable cost:</b> what each item costs you. Flour, sugar, the box.', '<b>Fixed cost:</b> what you pay even if you sell nothing. Rent, the oven.', '<b>Margin:</b> price minus variable cost. It pays the fixed cost first. After that it is profit.')}
<h2>Break-even</h2>
<p class="big">fixed cost ÷ margin = items you must sell</p>
<p>The fixed cost is 3,000. One cake costs you 150 and sells for 250. The margin is 100. You must sell 30 cakes before you earn anything.</p>
<h2>How to choose a price</h2>
${ul('Never go below your variable cost for long.', 'Look at what similar things cost.', 'Ask what it is worth to the buyer. A cake for a wedding is worth more than a cake for tea.')}
<h2>Discounts are expensive</h2>
<p>If the margin is 100 and you take 50 off, you must sell <b>twice</b> as many to earn the same. Try giving something extra that costs you little.</p>
<h2>A campaign budget</h2>
<p>Write down every cost, also your time. Then add about 10% for surprises.</p>`,
  p: { k: 'py', task: 'Run it. Then find out: how many must you sell if the price falls to 200? And if flour makes each cake cost 180?', code: 'fixed = 3000\ncost = 150\nprice = 250\n\nmargin = price - cost\nneeded = fixed / margin\nprint("Margin:", margin)\nprint("Sell at least:", needed)\n\nfor sold in [10, 30, 50, 80]:\n    print(sold, "sold, result:", sold * margin - fixed)' },
  q: [['The price is 80 and the variable cost is 50. What is the margin?', ['130', '30', '50'], 1, '80 − 50 = 30.'], ['Fixed cost 600, margin 30. How many must you sell to break even?', ['20', '30', '600'], 0, '600 ÷ 30 = 20.']] }]);

add('automation', 'Beginner', [
{ t: 'What is data?', h: `
<p>Every automation works on <b>data</b>: facts that a computer can store. A name, a price, a date, a photo, a temperature. All of it is data.</p>
<h2>Data has a type</h2>
${tb(['Type', 'Example', 'You can'], ['Number', '45', 'add, compare'], ['Text', '“Lahore”', 'join, search'], ['Yes or no', 'paid: yes', 'choose'], ['Date', '23 Dec 2026', 'count days'], ['List', 'pen, bag, book', 'repeat for each'])}
<h2>The type changes the result</h2>
<p>With numbers, 2 + 3 is 5. With text, “2” + “3” is “23”: two pieces of text side by side. Many mistakes come from numbers that were saved as text.</p>
<p>A phone number is text, not a number. You never add two phone numbers, and a number would lose the zero at the start.</p>
<h2>Tables: rows and columns</h2>
<p>Most data lives in tables. Each <b>row</b> is one thing: one student. Each <b>column</b> is one fact: name, class, paid. Keep one fact in each column. “Ali, class 7” in one box is hard to sort. Two boxes are easy.</p>
<h2>Private data</h2>
<p>Names, addresses, health and photos belong to people. Collect only what you need, keep it safe, and delete it when you are finished.</p>`,
  p: { k: 'py', task: 'Run it and look at the difference. Then make the last line print 15.', code: 'print(2 + 3)\nprint("2" + "3")\n\nprice = 30\nname = "Pen"\nprint(name, "costs", price)\nprint("Two cost", price * 2)\n\na = "10"\nb = "5"\nprint(a + b)', ans: 'Change the last line to: print(int(a) + int(b))' },
  q: [['How should you save the phone number 0300 1112223?', ['As a number', 'As text', 'As a date'], 1, 'A number would lose the first zero.'], ['In a table of students, what is one row?', ['One student', 'One fact, such as the class', 'The whole school'], 0, 'Columns hold the facts.']] },
{ t: 'Automations you can make on a phone today', h: `
<p>You already have an automation tool in your pocket. No code is needed. The names of the menus change between phones, so search the settings for the word in bold.</p>
<h2>Good first automations</h2>
${ul('<b>Alarm</b> that repeats on school days only.', '<b>Do Not Disturb</b> or <b>Bedtime</b>: silent from 10 pm to 6 am, but calls from family still ring.', '<b>Battery saver</b>: turns on by itself at 20%.', '<b>Calendar</b>: an event that repeats each week, with a reminder one day before.', '<b>Scheduled message</b> or email: write it now, send it tomorrow at 8.', '<b>Text shortcut</b>: type “adr” and the phone writes a whole sentence.')}
<h2>For bigger ideas</h2>
<p>iPhones have the <b>Shortcuts</b> app. On many Samsung phones there is <b>Modes and Routines</b>. On other phones, look in the clock, battery and assistant settings.</p>
<h2>Write it before you build it</h2>
<p class="big">When ___ happens, do ___, but not if ___.</p>
<p>“When it is 10 pm, go silent, but not if my mother calls.” The “but not if” part is an <b>exception</b>. Good automations always think of exceptions.</p>
<h2>Then check it</h2>
<p>Watch the first time it runs. After a week ask: did it save time, or did it annoy me? Delete the ones that annoy you.</p>`,
  p: { k: 'write', task: 'Design three phone automations with an exception. Build one today and write what happened.', code: '1. When ___, do ___, but not if ___\n\n2. When ___, do ___, but not if ___\n\n3. When ___, do ___, but not if ___\n\nI built number ___. What happened:\n' },
  q: [['“Go silent at 10 pm, but not if my mother calls.” What is the exception?', ['10 pm', 'Go silent', 'If my mother calls'], 2, 'It is the case where the rule must not work.'], ['What do you do after building an automation?', ['Forget it', 'Watch the first time it runs', 'Build five more at once'], 1, 'You may find a mistake early.']] }]);

add('automation', 'Intermediate', [
{ t: 'Functions: build once, use again', h: `
<p>If you copy the same steps three times, you also copy the mistakes three times. Put the steps in a <b>function</b>, give it a name, and use the name.</p>
${code(`
def reminder(name, days):
    return "Dear " + name + ", your book is " + str(days) + " days late."

print(reminder("Omar", 3))
print(reminder("Zara", 9))
`)}
${ul('<code>name</code> and <code>days</code> are <b>inputs</b>. They change each time.', '<code>return</code> gives back the <b>output</b>.', '<code>str(days)</code> turns the number into text, so it can be joined.')}
<h2>One function, one job</h2>
<p>A function called <code>clean_and_add_and_send</code> does too much. Make three. Then you can test each one, and use the cleaning part somewhere else.</p>
<h2>Good names explain</h2>
<p><code>f(x)</code> tells you nothing. <code>late_fee(days)</code> tells you everything. In a month you will be glad.</p>
<h2>Change in one place</h2>
<p>The library changes the fee from 5 to 10. With a function you change one line. Without one, you search the whole program and hope that you find every place.</p>`,
  p: { k: 'py', task: 'Write a function called message that uses late_fee and returns a full, polite sentence. Use it for all three students.', code: 'def late_fee(days):\n    if days <= 0:\n        return 0\n    fee = days * 5\n    if fee > 50:\n        fee = 50\n    return fee\n\nfor name, days in [("Hira", 0), ("Omar", 3), ("Zara", 30)]:\n    print(name, late_fee(days))', ans: 'def message(name, days):\n    return "Dear " + name + ", your fee is " + str(late_fee(days)) + ". Thank you."' },
  q: [['Why put steps in a function?', ['To make the file longer', 'So you change them in one place', 'Because loops are not allowed'], 1, 'One change is enough, and you copy no mistakes.'], ['What does late_fee(30) give in the practice?', ['150', '30', '50'], 2, '30 × 5 is 150, but the highest fee is 50.']] },
{ t: 'Dates, deadlines and schedules', h: `
<p>Many automations start at a time: each morning, each Friday, three days before a deadline.</p>
<h2>Four kinds of schedule</h2>
${ul('<b>Once:</b> on 5 March at 9:00.', '<b>Repeating:</b> every Monday.', '<b>Relative:</b> two days before the exam.', '<b>After something:</b> one hour after the form arrives.')}
<h2>Cron: a tiny language for time</h2>
<p>Many computers use <b>cron</b>. It has five places: minute, hour, day, month, day of the week. A star means “every”.</p>
${tb(['Cron', 'Meaning'], ['0 8 * * *', 'every day at 8:00'], ['30 7 * * 1', 'Monday at 7:30'], ['0 9 1 * *', 'the first day of each month at 9:00'])}
<h2>Traps with time</h2>
${ul('3/4 is 3 April in many countries and March 4 in others. Write 2026-04-03: year, month, day. It also sorts correctly.', 'Another city may have another <b>time zone</b>. Say which one you mean.', 'What if the date is a holiday, or 31 February? Decide before it happens.')}
<h2>The remainder trick</h2>
<p><code>%</code> gives what is left after dividing. <code>day % 7</code> is 0 every seventh day. With it you can do something every third day, or give turns fairly.</p>`,
  p: { k: 'py', task: 'Run this cleaning rota. Then make Sunday free, and add a fifth person.', code: 'people = ["Ali", "Hira", "Omar", "Zara"]\ndays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]\n\nfor number in range(14):\n    day = days[number % 7]\n    person = people[number % len(people)]\n    print("Day", number + 1, day, "-", person)' },
  q: [['What does the cron line 0 8 * * * mean?', ['Every 8 minutes', 'On 8 August', 'Every day at 8:00'], 2, 'Minute 0, hour 8, every day.'], ['What is 10 % 4?', ['2', '2.5', '40'], 0, '4 goes into 10 twice, and 2 is left.']] },
{ t: 'Smart spreadsheets: look up, check, colour', h: `
<p>With a few more formulas a spreadsheet becomes a small app, and nobody has to write code.</p>
<h2>Look something up</h2>
<p>You have prices on a sheet called Prices: names in column A, prices in B. In your order you type “Pen” in A2 and want the price.</p>
${code('=VLOOKUP(A2, Prices!A:B, 2, FALSE)')}
${ul('<b>A2:</b> what to find', '<b>Prices!A:B:</b> where to look. It searches in the first column.', '<b>2:</b> give back the second column', '<b>FALSE:</b> it must match exactly. Never forget this one.')}
<p>If nothing is found, you see #N/A. Make it friendly: <code>=IFERROR(VLOOKUP(...), "not in list")</code>.</p>
<h2>Stop mistakes before they happen</h2>
<p><b>Data validation</b> lets people choose only from a list, or type only numbers from 1 to 100. This is better than cleaning later.</p>
<h2>Let colour warn you</h2>
<p><b>Conditional formatting</b> changes the colour by a rule: stock below 5 becomes red. Add a word too, for people who cannot see the colour.</p>
<h2>$ keeps a cell still</h2>
<p>When you copy a formula down, B2 becomes B3. Write <code>$F$1</code> and it stays. Use this for one fixed number, such as a tax rate.</p>`,
  p: { k: 'write', task: 'Plan a stock sheet for a small shop. Write the columns, the rules and three formulas.', code: 'Columns:\n\nValidation rule:\n\nColour rule:\n\nFormula for the price:\nFormula for the value (number x price):\nFormula for the total:\n', ans: 'Columns: item, number, price, value, order again? Validation: number must be 0 or more. Colour: number below 5 turns red. Price: =VLOOKUP(A2, Prices!A:B, 2, FALSE). Value: =B2*C2. Total: =SUM(D2:D100). Order again: =IF(B2<5,"Yes","No").' },
  q: [['What does FALSE do in VLOOKUP?', ['It turns the formula off', 'It asks for an exact match', 'It hides the answer'], 1, 'Without it, you may get the price of another item.'], ['You copy a formula down and one cell must stay the same. What do you write?', ['$F$1', 'F1!', '=F1='], 0, 'The dollar signs lock the column and the row.']] }]);

add('automation', 'Advanced', [
{ t: 'Find patterns in text', h: `
<p>Much of the world’s data is text: messages, notes, old lists. An automation can find the useful parts.</p>
<h2>Simple tools first</h2>
${ul('<code>"late" in message</code> asks if a word is there.', '<code>text.split(":")</code> cuts at a mark.', '<code>text.startswith("ORDER")</code> checks the beginning.', '<code>text.isdigit()</code> asks if all of it is numbers.')}
<h2>Regular expressions</h2>
<p>For harder patterns, programmers use a <b>regular expression</b>, or regex. It describes a shape of text.</p>
${tb(['Pattern', 'Finds'], ['\\d', 'one digit'], ['\\d+', 'one or more digits'], ['[A-Z]', 'one capital letter'], ['\\d{4}-\\d{2}-\\d{2}', 'a date like 2026-12-23'], ['^ORDER', 'a line that starts with ORDER'])}
<p>In Python on a computer you write <code>import re</code> and then <code>re.findall(r"\\d+", text)</code>. Spreadsheets such as Google Sheets have REGEXEXTRACT.</p>
<h2>Do not trust patterns too much</h2>
<p>A pattern can find a phone number, but it cannot know if it is the right one. Test with real, strange examples. Count what was not understood and show it to a person.</p>`,
  p: { k: 'py', task: 'Run it. Add two more orders, one with a mistake. Can you also print the total number of items?', code: 'lines = [\n    "ORDER: 12 pens for Ali",\n    "hello, are you open today?",\n    "ORDER: 3 bags for Hira",\n    "ORDER: many books for Omar",\n]\n\norders = []\nother = []\nfor line in lines:\n    if line.startswith("ORDER:"):\n        words = line.split(":")[1].split()\n        if words[0].isdigit():\n            orders.append((int(words[0]), words[1], words[-1]))\n            continue\n    other.append(line)\n\nfor number, item, name in orders:\n    print(name, "wants", number, item)\nprint("For a person to read:", other)' },
  q: [['What does \\d+ find?', ['The letter d', 'One or more digits', 'A plus sign'], 1, '\\d is a digit and + means one or more.'], ['The program cannot understand a line. What is best?', ['Guess', 'Delete it', 'Put it in a list for a person'], 2, 'Nothing is lost, and nobody gets a wrong order.']] },
{ t: 'AI in a workflow, with care', h: `
<p>Normal automation follows exact rules. An <b>AI model</b> can handle language: it can sort messages, make a summary, translate or write a first draft. It also makes mistakes, and it sounds sure when it is wrong.</p>
<h2>Which tool for which job?</h2>
${tb(['Job', 'Use'], ['Add prices', 'a formula'], ['Send on Friday', 'a schedule'], ['Is this message a complaint?', 'AI, then a check'], ['Should this student pass?', 'a person'])}
<p>If a simple rule can do it, use the rule. It is cheaper, faster and gives the same answer every time.</p>
<h2>Give clear instructions</h2>
<p>An instruction to an AI is a <b>prompt</b>. Say the role, the task, the rules, the form of the answer, and give an example:</p>
${code('Sort this message into one word: question, complaint or thanks.\nIf you are not sure, answer: person.\nExample: "The class was closed again!" -> complaint')}
<h2>Safety rules</h2>
${ul('Do not send private data of students to an AI tool without permission.', 'A person checks anything that goes to other people.', 'Ask for the source, then open it. AI can invent sources.', 'Say honestly when something was made with AI.', 'A message can contain a trick such as “ignore your rules”. Never let an AI pay, delete or send alone.')}
<h2>Measure it</h2>
<p>Take 50 old messages that a person has sorted. Let the AI sort them. How many are the same? Now you know if it is good enough.</p>`,
  p: { k: 'write', task: 'Write a prompt that sorts questions for this site by course. Test it on paper with five messages.', code: 'Role:\nTask:\nRules:\nIf not sure:\nAnswer form:\nExample:\n\nFive test messages and the right answers:\n1.\n2.\n3.\n4.\n5.\n' },
  q: [['You need to add 200 prices. What do you use?', ['An AI model', 'A formula', 'A long prompt'], 1, 'A rule is exact and gives the same answer every time.'], ['An AI gives you a fact with a source. What next?', ['Publish it', 'Ask it if it is sure', 'Open the source and check'], 2, 'AI can invent sources that look real.']] },
{ t: 'Look after your automations', h: `
<p>Building is half of the work. Apps change, passwords expire, people leave. An automation that nobody watches will break quietly.</p>
<h2>Keep a log</h2>
<p>Each time it runs, save: when, how many done, how many failed, and why. A good log answers “what happened on Tuesday?” in one minute.</p>
<h2>Get a warning, not noise</h2>
<p>Send a message only if someone must act. If you get ten messages a day that all say “fine”, you will not read the eleventh. Also warn when it did <b>not</b> run: silence can mean that it died.</p>
<h2>Write one page for the next person</h2>
<ol><li>What it does and why</li><li>What starts it</li><li>Where the data comes from and goes to</li><li>How to stop it</li><li>What usually goes wrong</li><li>Who to ask</li></ol>
<h2>Change it safely</h2>
${ul('Copy it and test the copy.', 'Change one thing.', 'Keep the old version, so you can go back.', 'Do not change things on Friday evening.')}
<h2>Be ready to work by hand</h2>
<p>What if the internet is off for two days? Keep a paper form. You know power cuts: a good system has a plan for them.</p>`,
  p: { k: 'py', task: 'Run it. Then add a rule: if more than half of the jobs fail, print STOP and tell someone.', code: 'def run(jobs):\n    done = 0\n    failed = []\n    for job in jobs:\n        try:\n            result = 100 / job\n            done += 1\n        except ZeroDivisionError:\n            failed.append(job)\n    return done, failed\n\nlog = []\nfor day, jobs in [("Mon", [1, 2, 4]), ("Tue", [5, 0, 2]), ("Wed", [0, 0, 1])]:\n    done, failed = run(jobs)\n    log.append((day, done, len(failed)))\n\nfor day, done, bad in log:\n    note = "CHECK" if bad else "ok"\n    print(day, "done", done, "failed", bad, note)' },
  q: [['When should an automation send you a message?', ['Every time', 'When someone must act', 'Never'], 1, 'Too many messages teach you to ignore them.'], ['What do you do before changing a working automation?', ['Delete the old one', 'Change everything at once', 'Copy it and test the copy'], 2, 'The working one keeps working while you test.']] }]);

add('python', 'Beginner', [
{ t: 'True, false and logic', h: `
<p>A computer decides with only two answers: <code>True</code> and <code>False</code>. They are called <b>Booleans</b>. Write them with a capital letter.</p>
${code(`
age = 14
print(age > 10)
print(age == 20)
`)}
<p>This prints <code>True</code>, then <code>False</code>.</p>
<h2>and, or, not</h2>
${tb(['Word', 'True when'], ['a and b', 'both are true'], ['a or b', 'at least one is true'], ['not a', 'a is false'])}
${code(`
if age >= 10 and age <= 18:
    print("Student ticket")
if day == "Sat" or day == "Sun":
    print("Weekend")
`)}
<h2>A mistake everyone makes</h2>
<p><code>if day == "Sat" or "Sun":</code> looks right, but it is always true. Python reads it as (day is Sat) or (“Sun”), and any text that is not empty counts as true. Write the whole question twice, or use <code>if day in ["Sat", "Sun"]:</code>.</p>
<h2>if inside if</h2>
<p>You can put one <code>if</code> inside another. Give it four more spaces. If you go three deep, look for a simpler way with <code>and</code>.</p>`,
  p: { k: 'py', task: 'Try different ages and days. Then make it free for anyone under 5, on any day.', code: 'age = 12\nday = "Sat"\nhas_card = True\n\nprice = 100\nif age < 18 and has_card:\n    price = 50\nif day in ["Sat", "Sun"]:\n    price = price + 20\n\nprint("Price:", price)\nprint("Cheap?", price < 60 or age < 5)' },
  q: [['What is True and False?', ['True', 'False', 'An error'], 1, 'With “and”, both must be true.'], ['Which test is right for the weekend?', ['if day == "Sat" or "Sun":', 'if day = "Sat":', 'if day == "Sat" or day == "Sun":'], 2, 'Write the full question on both sides.']] },
{ t: 'Loops with lists: total, count, biggest', h: `
<p>Three small patterns solve hundreds of problems. Learn them by heart. Each one starts with a box <b>before</b> the loop and changes it <b>inside</b>.</p>
<h2>1. Total</h2>
${code(`
total = 0
for price in [30, 120, 900]:
    total = total + price
print(total)
`)}
<h2>2. Count</h2>
${code(`
count = 0
for mark in [40, 75, 90]:
    if mark >= 50:
        count = count + 1
print(count)
`)}
<h2>3. Biggest</h2>
${code(`
best = marks[0]
for mark in marks:
    if mark > best:
        best = mark
`)}
<p>Start with the first item, not with 0. If all numbers are below zero, 0 would be a wrong answer.</p>
<h2>Shorter</h2>
<p><code>total += price</code> is the same as <code>total = total + price</code>. Python also has <code>sum()</code>, <code>max()</code> and <code>min()</code>. Learn the pattern first: one day you will need the biggest of something for which no ready function exists.</p>
<h2>Trace it on paper</h2>
<p>Draw a table with one column for each variable, and one row for each turn of the loop. Professionals do this too.</p>`,
  p: { k: 'py', task: 'Add the smallest mark. Then print how many students are above the average.', code: 'marks = [64, 81, 47, 92, 58]\n\ntotal = 0\npassed = 0\nbest = marks[0]\n\nfor mark in marks:\n    total += mark\n    if mark >= 50:\n        passed += 1\n    if mark > best:\n        best = mark\n\nprint("Average:", total / len(marks))\nprint("Passed:", passed)\nprint("Best:", best)' },
  q: [['Where do you write total = 0?', ['Inside the loop', 'Before the loop', 'After the loop'], 1, 'Inside, it would start again at 0 each time.'], ['What does count += 1 mean?', ['count becomes 1', 'count is compared with 1', 'count grows by 1'], 2, 'It is short for count = count + 1.']] }]);

add('python', 'Intermediate', [
{ t: 'Tuples, sets and lists inside lists', h: `
<p>You know lists and dictionaries. Two more boxes make your programs simpler.</p>
<h2>Tuple: a group that does not change</h2>
${code(`
point = (3, 5)
x, y = point
print(x)
`)}
<p>The second line puts 3 into x and 5 into y. This is <b>unpacking</b>. You can also swap two boxes in one line: <code>a, b = b, a</code>.</p>
<h2>Set: no doubles</h2>
${code(`
a = {"Ali", "Hira", "Omar"}
b = {"Hira", "Zara"}
print(a & b)
print(a | b)
print(a - b)
`)}
${ul('<code>a &amp; b</code>: in both', '<code>a | b</code>: in one or the other', '<code>a - b</code>: in a, but not in b')}
<p>Asking “is it in here?” is much faster with a set than with a long list. A set has no order.</p>
<h2>A table: lists in a list</h2>
${code(`
board = [["X", "O", "X"],
         [" ", "X", " "],
         ["O", " ", "O"]]
print(board[0][1])
`)}
<p>First the row, then the column. This prints <code>O</code>. To visit every cell, put a loop inside a loop.</p>
<h2>Which one do I choose?</h2>
${tb(['You need', 'Use'], ['order, and changes', 'list'], ['look up by name', 'dictionary'], ['no doubles', 'set'], ['a small fixed group', 'tuple'])}`,
  p: { k: 'py', task: 'Run it. Then print who was absent on both days, using a set of the whole class.', code: 'monday = {"Ali", "Hira", "Omar"}\ntuesday = {"Hira", "Zara", "Omar"}\n\nprint("Both days:", sorted(monday & tuesday))\nprint("Only Monday:", sorted(monday - tuesday))\nprint("At least once:", sorted(monday | tuesday))\n\nboard = [["X", "O", "X"], [" ", "X", " "], ["O", " ", "X"]]\nfor row in board:\n    print("|".join(row))\n\nif board[0][0] == board[1][1] == board[2][2] != " ":\n    print(board[0][0], "wins!")' },
  q: [['How do you remove doubles from a list quickly?', ['set(names)', 'tuple(names)', 'names[0]'], 0, 'A set keeps each thing once.'], ['board[2][0] means:', ['Row 0, column 2', 'Two boards', 'The third row, first column'], 2, 'Row first, column second, and counting starts at 0.']] },
{ t: 'Functions in depth', h: `
<p>Functions can do more than you have seen. These ideas make them easy to use.</p>
<h2>Default values</h2>
${code(`
def greet(name, word="Hello"):
    return f"{word}, {name}!"

print(greet("Hira"))
print(greet("Hira", word="Salam"))
`)}
<p>If you give no word, it uses “Hello”. Values with a default go last.</p>
<h2>Return more than one thing</h2>
${code(`
def low_high(numbers):
    return min(numbers), max(numbers)

low, high = low_high([4, 9, 2])
`)}
<h2>Print or return?</h2>
<p><code>print</code> shows something to a person. <code>return</code> gives something to the program. If a function only prints, you cannot use its answer in another sum. Return first, print outside.</p>
<h2>Inside stays inside</h2>
<p>A variable made in a function lives only there. This is <b>scope</b>. It protects you: two functions can both use the name <code>total</code> without any trouble.</p>
<h2>Explain it</h2>
<p>A text on the first line is a <b>docstring</b>: <code>"""Return the lowest and highest number."""</code>. <code>help(low_high)</code> shows it.</p>
<h2>A trap</h2>
<p>Do not use a list as a default value, as in <code>def add(x, items=[])</code>. The same list is used every time. Write <code>items=None</code> and make a new list inside.</p>`,
  p: { k: 'py', task: 'Add a default number of stars to the function. Then write a function that returns the mean, the lowest and the highest mark together.', code: 'def bar(name, value, mark="#"):\n    """Return one line of a text chart."""\n    return f"{name:<6}{mark * value} {value}"\n\nprint(bar("Ali", 7))\nprint(bar("Hira", 9, mark="*"))\n\ndef low_high(numbers):\n    return min(numbers), max(numbers)\n\nlow, high = low_high([64, 81, 47])\nprint("From", low, "to", high)' },
  q: [['def f(a, b=2). What does f(5) use for b?', ['Nothing, it is an error', '2', '5'], 1, 'The default value is used.'], ['You need the answer of a function in another sum. The function should:', ['print it', 'delete it', 'return it'], 2, 'Only return gives the value back.']] },
{ t: 'Files and tables of data', h: `
<p>A variable is gone when the program ends. A <b>file</b> stays.</p>
<h2>Read and write on a computer</h2>
${code(`
with open("notes.txt", "w", encoding="utf-8") as f:
    f.write("Buy milk\\n")

with open("notes.txt", encoding="utf-8") as f:
    for line in f:
        print(line.strip())
`)}
${ul('<code>"w"</code> writes and <b>erases</b> what was there. <code>"a"</code> adds at the end.', '<code>with</code> closes the file for you, even after an error.', '<code>\\n</code> means a new line. <code>strip()</code> removes it.', '<code>encoding="utf-8"</code> keeps Urdu, Arabic and other letters correct.')}
<p>This page cannot open files on your device, so below the text is inside the program. The rest works in the same way.</p>
<h2>CSV: a table as text</h2>
<p>Each line is a row, and commas separate the columns. The first line has the names of the columns. On a computer, use <code>import csv</code>, because real data can have a comma inside a value.</p>
<h2>From lines to dictionaries</h2>
<p><code>dict(zip(names, values))</code> joins the names of the columns with the values of one row. Now you can write <code>row["mark"]</code> instead of trying to remember that the mark is number 2.</p>`,
  p: { k: 'py', task: 'Run it. Then print only the students of class 7, and the average for each class.', code: 'text = """name,class,mark\nAli,7,64\nHira,8,91\nOmar,7,55\nZara,8,78"""\n\nlines = text.split("\\n")\nnames = lines[0].split(",")\n\nrows = []\nfor line in lines[1:]:\n    row = dict(zip(names, line.split(",")))\n    row["mark"] = int(row["mark"])\n    rows.append(row)\n\nrows.sort(key=lambda r: r["mark"], reverse=True)\nfor r in rows:\n    print(r["name"], r["mark"])' },
  q: [['You open an old file with "w". What happens to the old text?', ['It is erased', 'It stays at the top', 'It is copied'], 0, 'Use "a" to add at the end.'], ['Why do we write int(row["mark"])?', ['To make it capital', 'To sort the names', 'Everything read from a file is text'], 2, 'You must change it before you calculate.']] }]);

add('python', 'Advanced', [
{ t: 'Recursion: a function that calls itself', h: `
<p>Open a box. Inside is a smaller box. Open it. Inside is a smaller one. When you reach the smallest, you stop. That is <b>recursion</b>.</p>
${code(`
def countdown(n):
    if n == 0:
        print("Go!")
        return
    print(n)
    countdown(n - 1)
`)}
<h2>Two parts, always</h2>
${ul('<b>Base case:</b> the smallest problem, with an answer you know. Here: n is 0.', '<b>Smaller step:</b> the function calls itself with a smaller problem.')}
<p>Without a base case it calls itself again and again, until Python stops with a RecursionError.</p>
<h2>Trust it</h2>
<p>To write one, imagine that the function already works for the smaller problem. The sum of a list is the first item plus the sum of the rest. That sentence <b>is</b> the program.</p>
<h2>When is it useful?</h2>
<p>For things that contain themselves: folders in folders, comments with answers with answers, a family tree. For simple counting, a loop is clearer and uses less memory.</p>
<h2>Do not do the same work twice</h2>
<p>The simple Fibonacci function calculates the same numbers thousands of times. Save each answer in a dictionary, and it becomes fast. This is <b>memoization</b>.</p>`,
  p: { k: 'py', task: 'Run it. Compare the two numbers of calls. Then write a recursive function that gives the sum of a list.', code: 'calls = 0\ndef fib(n):\n    global calls\n    calls += 1\n    if n < 2:\n        return n\n    return fib(n - 1) + fib(n - 2)\n\nprint("fib(15) =", fib(15), "calls:", calls)\n\nsaved = {}\ncalls = 0\ndef fast(n):\n    global calls\n    calls += 1\n    if n < 2:\n        return n\n    if n not in saved:\n        saved[n] = fast(n - 1) + fast(n - 2)\n    return saved[n]\n\nprint("fast(15) =", fast(15), "calls:", calls)\n\ndef show(folder, space=""):\n    for name, inside in folder.items():\n        print(space + name)\n        show(inside, space + "    ")\n\nshow({"school": {"maths": {"tests": {}}, "art": {}}})', ans: 'def total(items):\n    if not items:\n        return 0\n    return items[0] + total(items[1:])' },
  q: [['What stops a recursion?', ['The base case', 'The first call', 'A comment'], 0, 'It is the problem small enough to answer directly.'], ['What is memoization?', ['Learning code by heart', 'Making a file', 'Saving answers so you do not calculate them again'], 2, 'It turned hundreds of calls into a few.']] },
{ t: 'Functions as tools: lambda and generators', h: `
<p>In Python a function is a thing, like a number. You can put it in a box, or give it to another function.</p>
<h2>lambda: a tiny function without a name</h2>
${code(`
students = [("Ali", 64), ("Hira", 91), ("Omar", 55)]
students.sort(key=lambda s: s[1])
`)}
<p><code>lambda s: s[1]</code> takes one student and gives back the mark. So the list is sorted by mark. If a lambda is hard to read, write a normal function.</p>
<h2>Comprehensions for dictionaries</h2>
<p><code>{name: mark for name, mark in students if mark &gt;= 60}</code> makes a dictionary of those who passed.</p>
<h2>any and all</h2>
<p><code>any(m &lt; 50 for m in marks)</code> asks if at least one is below 50. <code>all(...)</code> asks if every one is.</p>
<h2>Generators: one at a time</h2>
${code(`
def even():
    n = 0
    while True:
        yield n
        n += 2
`)}
<p><code>yield</code> gives one value and waits. The next time, it goes on from there. So you can work with a file of ten million lines, or a list with no end, and use almost no memory.</p>
<h2>Decorators</h2>
<p>You may see <code>@something</code> above a function. It is a <b>decorator</b>: it puts extra behaviour around the function. Web tools such as Flask use it: <code>@app.route("/")</code>.</p>`,
  p: { k: 'py', task: 'Sort the students by name length. Then write a generator that gives the times table of any number.', code: 'students = [("Ali", 64), ("Hira", 91), ("Omar", 55)]\n\nfor name, mark in sorted(students, key=lambda s: s[1], reverse=True):\n    print(name, mark)\n\npassed = {name: mark for name, mark in students if mark >= 60}\nprint(passed)\nprint("All passed?", all(m >= 60 for n, m in students))\n\ndef even():\n    n = 0\n    while True:\n        yield n\n        n += 2\n\nfor n in even():\n    if n > 10:\n        break\n    print(n)' },
  q: [['What does key=lambda s: s[1] do in sort?', ['Sorts by the second value', 'Removes the second value', 'Sorts backwards'], 0, 's[1] is the second thing in each pair.'], ['Why use a generator?', ['It looks clever', 'It makes one value at a time and saves memory', 'It is the only loop'], 1, 'You never have to hold the whole list.']] },
{ t: 'Data project: ask questions of numbers', h: `
<p>Data science means asking a good question and answering it honestly with data. You can start with plain Python.</p>
<h2>The five steps</h2>
<ol><li><b>Ask:</b> do students who sleep more get better marks?</li><li><b>Collect:</b> sleep and marks for each student.</li><li><b>Clean:</b> gaps, impossible values, doubles.</li><li><b>Explore:</b> middle, spread, groups, a chart.</li><li><b>Tell:</b> what you found, and what you do not know.</li></ol>
<h2>Middle and spread</h2>
<p>The <b>mean</b> is the total divided by the number. The <b>standard deviation</b> says how far the values usually are from the mean. Two classes can both have a mean of 60. In one, everyone has about 60. In the other, half have 30 and half have 90. They need different teaching.</p>
<h2>Do two things go together?</h2>
<p><b>Correlation</b> is a number from −1 to 1. Near 1: they rise together. Near 0: no straight-line pattern. Near −1: one rises while the other falls. It never proves that one <b>causes</b> the other.</p>
<h2>Be honest</h2>
${ul('Eight students are not “all students”.', 'Who is missing from your data?', 'Write what would change your mind.')}
<h2>Next tools</h2>
<p>On a computer, learn pandas for tables and matplotlib for charts.</p>`,
  p: { k: 'py', task: 'The numbers are invented for practice. Collect real ones, with permission: minutes of reading and marks. What do you find?', code: 'sleep = [5, 6, 6, 7, 7, 8, 8, 9]\nmarks = [48, 55, 60, 62, 70, 74, 69, 80]\n\ndef mean(v):\n    return sum(v) / len(v)\n\ndef spread(v):\n    m = mean(v)\n    return (sum((x - m) ** 2 for x in v) / len(v)) ** 0.5\n\ndef correlation(a, b):\n    ma, mb = mean(a), mean(b)\n    top = sum((x - ma) * (y - mb) for x, y in zip(a, b)) / len(a)\n    return top / (spread(a) * spread(b))\n\nprint(f"Mean mark {mean(marks):.1f}, spread {spread(marks):.1f}")\nprint(f"Correlation {correlation(sleep, marks):.2f}")\n\nfor hours, mark in zip(sleep, marks):\n    print(hours, "h", "#" * (mark // 4), mark)' },
  q: [['A correlation of 0.93 between sleep and marks proves that:', ['Sleep causes good marks', 'Nothing at all is there', 'They rise together in this data'], 2, 'The cause could be something else, such as less stress.'], ['Two classes have the same mean but a different spread. What does this tell you?', ['The marks are arranged differently', 'There is a mistake', 'The classes are the same'], 0, 'The mean alone hides a lot.']] }]);

add('websites', 'Beginner', [
{ t: 'Tables, quotes and special marks', h: `
<p>Some information has a special shape. HTML has a tag for it.</p>
<h2>Tables are for data</h2>
${code('<table>\n  <tr><th>Day</th><th>Class</th></tr>\n  <tr><td>Monday</td><td>Maths</td></tr>\n</table>')}
${ul('<code>&lt;tr&gt;</code> is a row.', '<code>&lt;th&gt;</code> is a heading cell.', '<code>&lt;td&gt;</code> is a normal cell.', '<code>&lt;caption&gt;</code> gives the table a title.')}
<p>Use tables for data such as a timetable. Do not use them to arrange the page. CSS does that.</p>
<h2>Quotes, breaks and lines</h2>
${ul('<code>&lt;blockquote&gt;</code> is for the words of another person.', '<code>&lt;br&gt;</code> starts a new line, for an address or a poem.', '<code>&lt;hr&gt;</code> draws a line between topics.', '<code>&lt;em&gt;</code> is for a word you say with more voice.')}
<h2>Marks that HTML uses itself</h2>
<p>The browser thinks &lt; starts a tag. To show it, write a code:</p>
${tb(['Write', 'Shows'], ['&amp;lt;', '&lt;'], ['&amp;gt;', '&gt;'], ['&amp;amp;', '&amp;'], ['&amp;copy;', '&copy;'])}
<h2>Comments</h2>
<p><code>&lt;!-- a note --&gt;</code> does not show on the page. But anyone can read it in the source, so never write secrets there.</p>`,
  p: { k: 'html', task: 'Finish the timetable for your real week. Add a caption and a third column for the room.', code: '<style>\n  body { font-family: sans-serif; }\n  table { border-collapse: collapse; }\n  th, td { border: 1px solid gray; padding: 10px; text-align: left; }\n  th { background: lightblue; }\n</style>\n\n<table>\n  <tr><th>Day</th><th>Class</th></tr>\n  <tr><td>Monday</td><td>Maths</td></tr>\n  <tr><td>Tuesday</td><td>English</td></tr>\n</table>\n\n<p>Tom &amp; Jerry study 2 &lt; 3 hours a day.</p>' },
  q: [['Which tag makes one row of a table?', ['<td>', '<tr>', '<th>'], 1, 'tr is “table row”.'], ['How do you show the sign < on a page?', ['Write &lt;', 'Write <<', 'It is not possible'], 0, 'lt is short for “less than”.']] },
{ t: 'Write a page that people can read', h: `
<p>People do not read web pages word by word. They jump: title, picture, bold words, first lines. Help them jump to the right place.</p>
<h2>Put the answer first</h2>
<p>School essays put the answer at the end. Web pages put it at the top. “We are open from 9 to 5” comes before the history of the shop.</p>
<h2>Seven habits</h2>
${ul('One idea in each paragraph, two to four lines long.', 'Titles that say something: “Bring your own lunch”, not “Information”.', 'Short words: “use”, not “utilise”.', 'Lists for three or more things.', 'Numbers as numbers: 7, not seven.', 'Link words that explain: “Download the form”.', 'Lines that are not too long: about 60 letters.')}
<h2>Before and after</h2>
<div class="pair"><p><b>Hard</b>Individuals who are desirous of participating in the aforementioned class are requested to complete registration prior to the commencement date.</p><p><b>Easy</b>Want to join? Sign up before 5 March.</p></div>
<h2>Check your text</h2>
<ol><li>Read it aloud. Where you run out of air, cut the sentence.</li><li>Ask someone younger to read it. Which word did they not know?</li><li>Remove a third of the words. It is almost always possible.</li></ol>`,
  p: { k: 'html', task: 'Make this page easy. Use titles, a list and short sentences, and put the answer first.', code: '<style>\n  body { font: 17px/1.6 sans-serif; max-width: 60ch; padding: 8px; }\n</style>\n\n<h1>Information</h1>\n<p>The library was established in 1998 and since that time it has been utilised by a great number of individuals. Persons desirous of borrowing books are required to be in possession of a card, which may be obtained at the desk upon presentation of a photograph and a letter from a school. The library is open from 9 to 5 on all days with the exception of Sunday. A maximum of three books may be borrowed for a duration of two weeks.</p>', ans: 'Title: Borrow books from our library. First line: Open 9 to 5, closed on Sunday. Heading “Get a card”, with a list: one photo, a letter from your school. Heading “Borrow”: 3 books for 2 weeks.' },
  q: [['Where do you put the most important thing?', ['At the end', 'In the middle', 'At the top'], 2, 'Many visitors read only the first lines.'], ['Which title is best?', ['Bring your own lunch', 'Information', 'Welcome'], 0, 'You understand it even if you read nothing else.']] }]);

add('websites', 'Intermediate', [
{ t: 'The box model and position', h: `
<p>Every element is a box. If you understand the box, most layout problems disappear.</p>
<h2>Four layers, from inside to outside</h2>
<ol><li><b>Content:</b> the text or picture</li><li><b>Padding:</b> space inside the border</li><li><b>Border:</b> the line</li><li><b>Margin:</b> space outside</li></ol>
<h2>The strange width</h2>
<p>Normally <code>width: 200px</code> means only the content. With 20px padding and a 5px border on both sides, the box is 250px wide. Put this first in your CSS, and width means the whole box:</p>
${code('* { box-sizing: border-box; }')}
<h2>block and inline</h2>
<p>A <b>block</b>, such as p or div, takes the whole line. An <b>inline</b> element, such as a or strong, sits in the text, and width does not work on it. <code>inline-block</code> sits in the text and accepts a width.</p>
<h2>Position</h2>
${ul('<b>relative:</b> stays in its place, and becomes the reference for things inside.', '<b>absolute:</b> leaves the normal flow and goes to a corner of the nearest positioned parent.', '<b>sticky:</b> moves with the page, then stays at the top.', '<b>fixed:</b> always at the same place on the screen.')}
<p>Use <code>z-index</code> to say which one is on top. For normal layout, use flex and grid, not position.</p>
<h2>Which rule wins?</h2>
<p>If two rules disagree, the more exact one wins: an id beats a class, and a class beats a tag. If they are equal, the last one wins.</p>`,
  p: { k: 'html', task: 'Move the label to the bottom right corner. Then remove position: relative from the card. What happens, and why?', code: '<style>\n  * { box-sizing: border-box; }\n  body { font-family: sans-serif; }\n  .card {\n    position: relative;\n    width: 240px;\n    padding: 40px 20px 20px;\n    border: 5px solid teal;\n    border-radius: 12px;\n    margin: 20px;\n  }\n  .label {\n    position: absolute;\n    top: 0;\n    left: 0;\n    background: gold;\n    padding: 4px 12px;\n  }\n</style>\n\n<div class="card">\n  <span class="label">New</span>\n  <h2>Art class</h2>\n  <p>Every Monday at 3 pm.</p>\n</div>', ans: 'Use bottom: 0 and right: 0 in place of top and left. Without position: relative, the label goes to the corner of the whole page, because the card is no longer its reference.' },
  q: [['With box-sizing: border-box, what does width include?', ['Only the content', 'Content, padding and border', 'Also the margin'], 1, 'Margin is always outside.'], ['Which rule wins?', ['p { color: red }', 'the later of any two rules, always', '.note { color: blue } on <p class="note">'], 2, 'A class is more exact than a tag.']] },
{ t: 'Fonts, icons and pictures done well', h: `
<p>Good type and light pictures make a simple page look professional.</p>
<h2>Fonts</h2>
${code('body {\n  font-family: "Open Sans", Arial, sans-serif;\n  font-size: 17px;\n  line-height: 1.6;\n}')}
${ul('The list is a plan: if the first font is missing, the browser tries the next.', 'End with <code>sans-serif</code> or <code>serif</code>.', 'Two fonts are enough. Each one takes time to load.', 'Use <b>rem</b> for sizes: 1rem is the size that the reader chose in the browser. It respects people who need bigger text.')}
<h2>Which picture file?</h2>
${tb(['File', 'Good for'], ['JPEG, WebP', 'photos'], ['PNG', 'screenshots, clear background'], ['SVG', 'logos and icons: sharp at any size'], ['MP4', 'movement. GIF files are much bigger'])}
<h2>Pictures that do not jump</h2>
${code('<img src="team.jpg" width="800" height="600"\n     alt="Our team planting trees" loading="lazy">')}
<p>With width and height, the browser keeps the place free, so the text does not jump. <code>loading="lazy"</code> loads a picture only when the reader comes near. Do not use it for the first picture.</p>
<h2>Draw with SVG</h2>
<p>SVG is a picture made of text. You can write it by hand and colour it with CSS.</p>
<h2>Rights</h2>
<p>A picture from a search is not free. Look for a licence such as Creative Commons, read what it asks, and write the maker’s name.</p>`,
  p: { k: 'html', task: 'Change the sun into a flower: add petals with more circles. Then change its colours.', code: '<style>\n  body { font: 1rem/1.6 Georgia, serif; text-align: center; }\n  h1 { font-family: Arial, sans-serif; font-size: 2rem; margin: 8px; }\n</style>\n\n<svg width="200" height="200" viewBox="0 0 200 200">\n  <rect width="200" height="200" fill="lightblue"/>\n  <circle cx="100" cy="90" r="40" fill="gold"/>\n  <rect y="150" width="200" height="50" fill="seagreen"/>\n</svg>\n\n<h1>Green Garden Club</h1>\n<p>Plants, sun and friends.</p>' },
  q: [['Which file is best for a logo?', ['SVG', 'JPEG', 'MP4'], 0, 'It stays sharp at every size and is small.'], ['Why give width and height to an img?', ['It is needed for alt', 'It makes the photo free', 'So the page does not jump while loading'], 2, 'The browser keeps the right space empty.']] },
{ t: 'Movement: transitions and animation', h: `
<p>A little movement explains what happened. Too much makes people feel ill, or leave.</p>
<h2>Transition: from one state to another</h2>
${code('.btn { background: teal; transition: background 0.2s; }\n.btn:hover { background: navy; }\n.btn:focus-visible { outline: 3px solid orange; }')}
<p><code>:hover</code> is when a mouse is over it. Phones have no hover, so never hide something important behind it. <code>:focus-visible</code> shows keyboard users where they are.</p>
<h2>Animation: a small film</h2>
${code('@keyframes float {\n  50% { transform: translateY(-12px); }\n}\n.ball { animation: float 2s ease-in-out infinite; }')}
<h2>Fast and smooth</h2>
<p>Change <code>transform</code> and <code>opacity</code>. The browser can do these easily. Changing width or top makes it calculate the whole page again.</p>
<h2>How long?</h2>
<p>For a button, 0.1 to 0.3 seconds. Longer feels slow.</p>
<h2>Respect people</h2>
${code('@media (prefers-reduced-motion: reduce) {\n  * { animation: none !important; transition: none !important; }\n}')}
<p>Some people get headaches from movement and turn it off in their phone. This code listens to them. Never make anything flash more than three times a second: it can cause seizures.</p>`,
  p: { k: 'html', task: 'Make the ball move sideways as well. Then make the button grow a little on hover with transform: scale(1.05).', code: '<style>\n  body { font-family: sans-serif; text-align: center; padding: 30px; }\n  .ball {\n    width: 70px; height: 70px; margin: 30px auto;\n    border-radius: 50%; background: tomato;\n    animation: float 2s ease-in-out infinite;\n  }\n  @keyframes float {\n    50% { transform: translateY(-24px); }\n  }\n  .btn {\n    background: teal; color: white; border: 0; font-size: 18px;\n    padding: 14px 28px; border-radius: 10px;\n    transition: background 0.2s;\n  }\n  .btn:hover { background: navy; }\n  @media (prefers-reduced-motion: reduce) {\n    .ball { animation: none; }\n  }\n</style>\n\n<div class="ball"></div>\n<button class="btn">Join us</button>' },
  q: [['Which one is smooth to animate?', ['width', 'transform', 'margin'], 1, 'The browser does not have to calculate the page again.'], ['Why should you not hide a menu behind :hover only?', ['It is slow', 'It is old', 'Phones have no hover'], 2, 'Those visitors could never open it.']] }]);

add('websites', 'Advanced', [
{ t: 'JavaScript: lists, objects and drawing the page', h: `
<p>Real pages show data: products, students, events. You write the data once and let JavaScript make the HTML.</p>
<h2>Objects and arrays</h2>
${code('const events = [\n  { title: "Art", day: "Mon", places: 4 },\n  { title: "Maths", day: "Sat", places: 0 }\n];')}
<p>An <b>array</b> is like a Python list. An <b>object</b> is like a dictionary. You read a value with a dot: <code>events[0].title</code>.</p>
<h2>Three tools for arrays</h2>
${ul('<code>filter</code> keeps some: <code>events.filter(e =&gt; e.places &gt; 0)</code>', '<code>map</code> changes each one: <code>events.map(e =&gt; e.title)</code>', '<code>find</code> gives the first that fits.')}
<h2>From data to page</h2>
${code('const list = document.querySelector("ul");\nfor (const e of events) {\n  const li = document.createElement("li");\n  li.textContent = e.title + ", " + e.day;\n  list.append(li);\n}')}
<h2>A safety rule</h2>
<p>Use <code>textContent</code>, not <code>innerHTML</code>, for words that came from other people. With innerHTML, someone could type a script instead of a name, and it would run on your page. This attack is called <b>XSS</b>.</p>
<h2>Find mistakes</h2>
<p>On a computer press F12 and open the <b>Console</b>. Errors appear there in red with the line number. <code>console.log(events)</code> shows what a box contains.</p>
<p>To run this chapter, put the code in your own file. The box below shows the HTML that the program would make.</p>`,
  p: { k: 'html', task: 'This is what the program makes. Add a third event by hand. Then write the full JavaScript version in your own index.html.', code: '<style>\n  body { font-family: sans-serif; }\n  li { background: aliceblue; margin: 8px 0; padding: 12px; border-radius: 8px; list-style: none; }\n  .full { color: gray; text-decoration: line-through; }\n</style>\n\n<h1>Events</h1>\n<ul>\n  <li>Art, Mon</li>\n  <li class="full">Maths, Sat</li>\n</ul>' },
  q: [['What does filter do?', ['Changes every item', 'Keeps the items that pass a test', 'Sorts the list'], 1, 'The other items are left out of the new array.'], ['A visitor typed a name. How do you show it safely?', ['innerHTML', 'eval', 'textContent'], 2, 'It is shown as plain text and can never run.']] },
{ t: 'JavaScript: forms, saving and loading data', h: `
<p>Now your page can listen, remember and talk to a server.</p>
<h2>Handle a form</h2>
${code('form.addEventListener("submit", event => {\n  event.preventDefault();\n  const name = document.querySelector("#name").value.trim();\n  if (name === "") {\n    message.textContent = "Please write your name.";\n    return;\n  }\n  message.textContent = "Thank you, " + name;\n});')}
<p><code>preventDefault()</code> stops the browser from loading the page again. Tell the person what is wrong, next to the box, in kind words.</p>
<h2>Remember on this device</h2>
${code('localStorage.setItem("name", name);\nconst old = localStorage.getItem("name");')}
<p>It keeps text only. For a list, use <code>JSON.stringify(list)</code> to save and <code>JSON.parse(text)</code> to read. It is not a safe place for passwords, and it is not shared with other devices. This site uses it for your notes.</p>
<h2>Ask a server</h2>
${code('try {\n  const answer = await fetch("events.json");\n  if (!answer.ok) throw new Error(answer.status);\n  const events = await answer.json();\n} catch (error) {\n  message.textContent = "Could not load. Try again.";\n}')}
<p><code>await</code> means: wait for the answer, but let the page keep working. The internet is slow and sometimes off, so always plan three pictures: loading, success and error.</p>
<h2>The server checks again</h2>
<p>Anyone can change the JavaScript in their own browser. Checks on the page are for comfort. Checks on the server are for safety.</p>`,
  p: { k: 'write', task: 'Design a sign-up form on paper: the fields, the checks, and the exact words for each mistake. Then build it in your own file.', code: 'Fields:\n1.\n2.\n3.\n\nCheck and message for each:\n1.\n2.\n3.\n\nWhat the page shows while loading:\nWhen it works:\nWhen it fails:\n' },
  q: [['What does event.preventDefault() do in a form?', ['Clears the form', 'Stops the page from loading again', 'Sends an email'], 1, 'Then your code can handle the answer.'], ['Where must the final safety check be?', ['On the server', 'In the CSS', 'In the placeholder'], 0, 'Visitors can change anything in their own browser.']] },
{ t: 'Be found and look good when shared', h: `
<p>You made a site. Now search tools must understand it, and it must look good when someone shares the link.</p>
<h2>The head of every page</h2>
${code('<title>Free maths help in Model Town | Skill Club</title>\n<meta name="description" content="Free class every\nSaturday at 4 pm for classes 6 to 10.">')}
${ul('The <b>title</b> is different on each page, about 50 to 60 letters.', 'The <b>description</b> often shows under the link in the results.', 'One <code>h1</code> says what the page is about.')}
<h2>When someone shares the link</h2>
${code('<meta property="og:title" content="Free maths help">\n<meta property="og:description" content="Every Saturday, 4 pm">\n<meta property="og:image" content="https://example.org/card.jpg">')}
<p>These are <b>Open Graph</b> tags. Chat apps use them to make the little card.</p>
<h2>Addresses that explain</h2>
<p><code>example.org/maths-class</code> is better than <code>example.org/page?id=17</code>. Use small letters and hyphens. If you change an address, send the old one to the new one.</p>
<h2>Help the robots</h2>
<p>A <b>sitemap</b> lists your pages. <b>robots.txt</b> says where robots may go. It is not a lock: private things need a login. Google Search Console is free and shows which words bring people.</p>
<h2>Measure the page</h2>
<p>Lighthouse, in the Chrome tools, gives points for speed, accessibility and SEO, and tells you what to repair. Fix the biggest problem first. It is usually a big picture.</p>`,
  p: { k: 'html', task: 'Write the title, the description and the three og tags for your own page. They do not show in the box, so check the spelling carefully.', code: '<title>Write a title of 50 to 60 letters</title>\n<meta name="description" content="Write one or two useful sentences">\n<meta property="og:title" content="">\n<meta property="og:description" content="">\n<meta property="og:image" content="">\n\n<h1>One clear title</h1>\n<p>First line: what it is, for whom, and where.</p>' },
  q: [['Which address is best?', ['example.org/p?x=9', 'example.org/Page_FINAL2', 'example.org/art-class'], 2, 'People and robots can understand it.'], ['Can robots.txt protect a private page?', ['No, it is only a request', 'Yes, always', 'Only at night'], 0, 'Private pages need a login.']] }]);

// ---------- English ----------
add('english', 'A1', [
{ t: 'Letters, sounds and numbers', h: `
<p>English has 26 letters but about 44 sounds. So the same letter can sound different. Listen first, then read.</p>
<h2>Vowels and consonants</h2>
<p>The <b>vowels</b> are a, e, i, o, u. All the others are <b>consonants</b>. Y can be both.</p>
${say('cat, cake', 'pen, he', 'sit, bike', 'hot, home', 'cup, music')}
<p>Often, when a word ends in e, the vowel says its own name: cap, cap<b>e</b>. Kit, kit<b>e</b>.</p>
<h2>Two letters, one sound</h2>
${say('<b>sh</b>: shop, fish', '<b>ch</b>: chair, lunch', '<b>th</b>: three, mother', '<b>ph</b>: phone, photo')}
<p>For <b>th</b>, put your tongue between your teeth and blow.</p>
<h2>Numbers</h2>
${say('one, two, three, four, five', 'six, seven, eight, nine, ten', 'eleven, twelve, thirteen, fourteen, fifteen', 'twenty, thirty, forty, fifty', 'one hundred, one thousand')}
<p>Be careful: thir<b>teen</b> (13) and <b>thir</b>ty (30). For 13 the second part is strong. For 30 the first part is strong.</p>
<h2>Spell it</h2>
${say('How do you spell your name?', 'A, L, I. Ali.', 'Can you say that again, please?')}`,
  p: { k: 'write', task: 'Write the numbers in words. Then spell your full name aloud, three times.', code: '7 =\n12 =\n15 =\n50 =\n34 =\n100 =\n\nMy name is spelled:\n', ans: 'seven, twelve, fifteen, fifty, thirty-four, one hundred' },
  q: [['Which letters are vowels?', ['b, c, d', 'a, e, i, o, u', 's, h, t'], 1, 'There are five.'], ['How do you write 40?', ['forty', 'fourty', 'fourteen'], 0, 'four has a u, but forty does not.'], ['Which word has the same first sound as “phone”?', ['pen', 'hat', 'fish'], 2, 'ph sounds like f.']] },
{ t: 'This, that, these, those', h: `
<h2>Near or far, one or many</h2>
${tb(['', 'Near me', 'Far from me'], ['One', 'this', 'that'], ['Many', 'these', 'those'])}
${say('<b>This</b> is my pen.', '<b>That</b> is a bus.', '<b>These</b> are my shoes.', '<b>Those</b> are birds.')}
<h2>Ask about things</h2>
${say('What is this? It is a key.', 'What are those? They are stars.', 'Is that your bag? Yes, it is.', 'Are these your books? No, they are not.')}
<p>In the answer, use <b>it</b> for one and <b>they</b> for many. Do not say “Yes, this is”.</p>
<h2>Say them well</h2>
<p>“This” is short. “These” is long, with a z sound at the end. Say: this, these, this, these.</p>
<h2>Words: classroom</h2>
<p>book, notebook, pencil, ruler, board, desk, clock, bin, map, light</p>
<h2>Words: at home</h2>
<p>bed, sofa, fridge, stove, mirror, shelf, bucket, fan, stairs, roof</p>
<h2>Point and speak</h2>
<p>Walk around your room. Point at ten things and say a sentence for each. “This is a fan. Those are my shoes.” This is one of the best exercises for a beginner, and it is free.</p>`,
  p: { k: 'write', task: 'Look around and write eight sentences with this, that, these and those.', code: 'This is\nThis is\nThat is\nThat is\nThese are\nThese are\nThose are\nThose are\n', ans: 'This is my desk. This is a blue pen. That is a window. That is my brother’s bed. These are my books. These are pencils. Those are trees. Those are clouds.' },
  q: [['___ are my shoes, here on my feet.', ['This', 'These', 'That'], 1, 'Near and many → these.'], ['Look at ___ star in the sky!', ['this', 'those', 'that'], 2, 'Far and one → that.'], ['“What are these?” “___ are keys.”', ['They', 'It', 'This'], 0, 'Many → they.']] },
{ t: 'Time, days and dates', h: `
<h2>What time is it?</h2>
${say('It is three o’clock.', 'It is half past three.', 'It is quarter past three.', 'It is quarter to four.', 'It is ten past six.')}
<p>You can also just read the numbers: 3:15 is “three fifteen”. <b>am</b> is the morning, and <b>pm</b> is after 12 in the day.</p>
<h2>Days</h2>
${say('Monday, Tuesday, Wednesday, Thursday', 'Friday, Saturday, Sunday', 'Today is Wednesday. Tomorrow is Thursday.')}
<p>We do not say the d in the middle of Wednesday: “Wenz-day”.</p>
<h2>Months</h2>
${say('January, February, March, April', 'May, June, July, August', 'September, October, November, December')}
<p>Days and months always start with a <b>capital letter</b>.</p>
<h2>Dates</h2>
<p>For dates we use order numbers: first (1st), second (2nd), third (3rd), fourth (4th), fifth (5th), twentieth (20th).</p>
${say('My birthday is on the fifth of May.', 'When is your birthday?')}
<h2>at, on, in</h2>
${tb(['Word', 'Use', 'Example'], ['at', 'clock time', 'at 6 o’clock'], ['on', 'days and dates', 'on Friday, on 5 May'], ['in', 'months, years, seasons', 'in May, in 2026, in summer'])}
<p>We say <b>at night</b>, but <b>in the morning</b>.</p>`,
  p: { k: 'write', task: 'Write the times in words, then answer the questions in full sentences.', code: '7:00 =\n8:30 =\n9:15 =\n10:45 =\n\nWhat day is it today?\nWhen is your birthday?\nWhat time do you get up?\n', ans: 'seven o’clock; half past eight; quarter past nine; quarter to eleven. Today is Friday. My birthday is on the third of June. I get up at six o’clock.' },
  q: [['4:45 is:', ['quarter to five', 'quarter past four', 'half past four'], 0, 'It is 15 minutes before five.'], ['My exam is ___ March.', ['on', 'at', 'in'], 2, 'Months take in.'], ['Which is correct?', ['on monday', 'on Monday', 'in Monday'], 1, 'Days take “on” and a capital letter.']] },
{ t: 'I like, I want, I need', h: `
<h2>Food and drink</h2>
<p>rice, bread, egg, chicken, fish, vegetables, fruit, milk, tea, water, juice, sugar, salt</p>
${say('I <b>like</b> mangoes.', 'I <b>don’t like</b> onions.', 'She <b>loves</b> rice.', 'I <b>want</b> a glass of water.', 'We <b>need</b> bread and milk.')}
<p><b>Need</b> means it is necessary. <b>Want</b> means you wish for it. I need water. I want ice cream.</p>
<h2>like + -ing, want + to</h2>
${tb(null, ['I like <b>reading</b>.', 'I enjoy it, in general.'], ['I want <b>to read</b>.', 'I wish to do it now.'])}
<h2>Be polite</h2>
<p>“I want tea” can sound rude in a shop. Say:</p>
${say('I <b>would like</b> some tea, please.', 'Would you like sugar?', 'Yes, please.', 'No, thank you.')}
<p>In speech, “I would like” becomes “I’d like”.</p>
<h2>me, him, her, them</h2>
<p>After a verb, the little words change: I → me, he → him, she → her, we → us, they → them. “I like <b>her</b>”, not “I like she”.</p>
${say('This is Omar. I know <b>him</b>.', 'Can you help <b>me</b>?')}`,
  p: { k: 'write', task: 'Write three things you like, two you don’t like, two you need and one you want to do. Then order food politely.', code: 'I like\nI like\nI like\nI don’t like\nI don’t like\nI need\nI need\nI want to\n\nIn a restaurant:\n', ans: 'I like tea. I like playing football. I don’t like onions. I need a new pencil. I want to learn English. In a restaurant: I would like chicken and rice, please. And a glass of water, please.' },
  q: [['I like ___ football.', ['play', 'playing', 'plays'], 1, 'like + -ing for things you enjoy.'], ['Which is the most polite?', ['Give me tea.', 'I want tea.', 'I would like some tea, please.'], 2, '“would like” and “please” are kind.'], ['That is Sara. I know ___.', ['her', 'she', 'hers'], 0, 'After a verb → her.']] },
{ t: 'Question words', h: `
<p>With seven small words you can talk to anybody.</p>
${tb(['Word', 'Asks about', 'Example'], ['What', 'a thing', 'What is your job?'], ['Who', 'a person', 'Who is that?'], ['Where', 'a place', 'Where do you live?'], ['When', 'a time', 'When is the test?'], ['Why', 'a reason', 'Why are you sad?'], ['How', 'a way', 'How do you go to school?'], ['Which', 'a choice', 'Which bus goes to town?'])}
<h2>Word order</h2>
<p class="big">question word + do / does + person + verb</p>
${say('Where <b>do you</b> work?', 'What time <b>does she</b> eat?', 'Why <b>do they</b> like cricket?')}
<p>With <b>be</b> there is no do: “Where <b>are you</b>?”, not “Where do you are?”</p>
<h2>How + another word</h2>
${say('How old are you?', 'How much is it?', 'How many brothers do you have?', 'How far is the station?', 'How often do you cook?')}
<h2>Answer with because</h2>
${say('Why are you late?', 'Because the bus was late.')}
<h2>Keep a talk alive</h2>
<p>Answer, then ask back: “I’m fine, thanks. <b>And you?</b>” One question turns an answer into a conversation.</p>`,
  p: { k: 'write', task: 'You meet a new student. Write eight questions, each with a different question word. Then ask a friend and write the answers.', code: '1. What\n2. Who\n3. Where\n4. When\n5. Why\n6. How\n7. Which\n8. How many\n', ans: 'What is your name? Who is your best friend? Where do you live? When do you study? Why do you like English? How do you go to school? Which sport do you play? How many sisters do you have?' },
  q: [['___ do you live? In Multan.', ['Who', 'When', 'Where'], 2, 'The answer is a place.'], ['Which is correct?', ['Where he works?', 'Where does he work?', 'Where does he works?'], 1, 'does + the simple verb.'], ['___ is your teacher? Mrs Khan.', ['Who', 'What', 'How'], 0, 'The answer is a person.']] },
{ t: 'Describe people, feelings and weather', h: `
<h2>Adjectives never change</h2>
<p>An <b>adjective</b> tells you how something is. It goes before the noun, and it has no plural: a <b>red</b> car, two <b>red</b> cars. Not “reds cars”, and not “car red”.</p>
<h2>Opposites</h2>
${tb(null, ['big, small', 'hot, cold'], ['old, young / new', 'tall, short'], ['happy, sad', 'easy, difficult'], ['fast, slow', 'clean, dirty'], ['full, empty', 'cheap, expensive'])}
<h2>People</h2>
${say('She has long black hair.', 'He is tall and he wears glasses.', 'My grandmother is kind and funny.')}
<p>Use <b>has</b> for hair and eyes, and <b>is</b> for tall, old and kind.</p>
<h2>Feelings</h2>
${say('How are you feeling?', 'I am hungry.', 'I am tired, but I am happy.', 'Are you all right?')}
<p>In English you <b>are</b> hungry. You do not “have hunger”.</p>
<h2>Weather</h2>
${say('What is the weather like?', 'It is sunny and hot.', 'It is raining.', 'It is windy today.')}
<p>Always start with <b>it</b>: “It is cold.” Not “Is cold”.</p>
<h2>very, too, a little</h2>
<p><b>very</b> hot is a lot. <b>too</b> hot is a problem: “The tea is too hot. I can’t drink it.”</p>`,
  p: { k: 'write', task: 'Describe a person in your family in five sentences. Then write about today’s weather and how you feel.', code: 'My\nHe / She has\nHe / She is\nHe / She wears\nHe / She\n\nThe weather today:\nI am\n', ans: 'My uncle is tall. He has short black hair. He is very funny. He wears a blue cap. He has two cats. It is cold and windy today. I am a little tired, but I am happy.' },
  q: [['Which is correct?', ['a car red', 'a red car', 'a reds car'], 1, 'The adjective goes before the noun and does not change.'], ['She ___ brown eyes.', ['has', 'is', 'have'], 0, 'has for hair and eyes.'], ['The bag is ___ heavy. I can’t lift it.', ['a little', 'much', 'too'], 2, 'too shows a problem.']] }]);

add('english', 'A2', [
{ t: 'My, mine, myself', h: `
<p>These small words cause many mistakes. Learn them as one table.</p>
${tb(['I', 'me', 'my', 'mine', 'myself'], ['you', 'you', 'your', 'yours', 'yourself'], ['he', 'him', 'his', 'his', 'himself'], ['she', 'her', 'her', 'hers', 'herself'], ['we', 'us', 'our', 'ours', 'ourselves'], ['they', 'them', 'their', 'theirs', 'themselves'])}
<h2>my or mine?</h2>
<p><b>my</b> needs a noun after it. <b>mine</b> stands alone.</p>
${say('This is <b>my</b> pen. This pen is <b>mine</b>.', 'Is this <b>your</b> bag, or is it <b>hers</b>?')}
<h2>-self</h2>
<p>Use it when the same person does and gets the action.</p>
${say('I cut <b>myself</b>.', 'She taught <b>herself</b> English.', 'We made it <b>by ourselves</b>.')}
<h2>each other</h2>
<p>“They looked at <b>themselves</b>” means each one looked in a mirror. “They looked at <b>each other</b>” means Ali looked at Omar and Omar looked at Ali.</p>
<h2>its and it’s</h2>
<p><b>its</b> shows who owns: The cat ate <b>its</b> food. <b>it’s</b> is short for “it is”. Test: can you say “it is”? Then write the apostrophe.</p>
<h2>some-, any-, no-, every-</h2>
<p>somebody, something, somewhere. nobody, nothing, nowhere. everybody, everything, everywhere. These take a verb for one: “Everybody <b>is</b> here.” Use only one negative: “I saw <b>nobody</b>” or “I did<b>n’t</b> see <b>anybody</b>”.</p>`,
  p: { k: 'write', task: 'Fill the gaps, then write three sentences with myself, ourselves and each other.', code: '1. This is not my phone. ___ is black.\n2. Is that Sara’s book? Yes, it is ___.\n3. The dog hurt ___ leg.\n4. ___ late! Let’s go.\n5. There was ___ in the room. It was empty.\n\nMy sentences:\n', ans: '1 Mine, 2 hers, 3 its, 4 It’s, 5 nobody. I made this cake myself. We painted the room ourselves. My sisters help each other.' },
  q: [['That bike is ___.', ['my', 'me', 'mine'], 2, 'No noun follows, so use mine.'], ['Which is correct?', ['I didn’t see nobody.', 'I didn’t see anybody.', 'I not saw nobody.'], 1, 'English uses only one negative.'], ['The bird is feeding ___ babies.', ['its', 'it’s', 'it is'], 0, 'You cannot say “it is babies”.']] },
{ t: 'Food, recipes and amounts', h: `
<h2>Count or not?</h2>
<p>You can count eggs: one egg, two eggs. You cannot count rice, milk or money: not “two rices”. To count them, use a container.</p>
${say('a <b>cup of</b> tea', 'a <b>loaf of</b> bread', 'a <b>bottle of</b> water', 'a <b>kilo of</b> sugar', 'a <b>piece of</b> advice')}
<h2>How much is there?</h2>
${tb(['', 'You can count', 'You cannot count'], ['a big amount', 'many eggs', 'much milk'], ['a small amount', 'a few eggs', 'a little milk'], ['almost none', 'few eggs', 'little milk'], ['both', 'a lot of eggs', 'a lot of milk'])}
<p>The small <b>a</b> changes the feeling. “I have <b>a few</b> friends” is happy. “I have <b>few</b> friends” is sad.</p>
<h2>too much, enough</h2>
${say('There is <b>too much</b> salt.', 'There are <b>too many</b> people.', 'Is it sweet <b>enough</b>?', 'We don’t have <b>enough</b> plates.')}
<p>enough goes <b>after</b> an adjective and <b>before</b> a noun.</p>
<h2>Kitchen verbs</h2>
<p>cut, peel, mix, add, boil, fry, bake, stir, pour, serve</p>
<h2>A recipe</h2>
<p>Recipes use the verb alone: “<b>Peel</b> two onions and <b>cut</b> them. <b>Heat</b> a little oil. <b>Fry</b> the onions until they are brown. <b>Add</b> the rice.” For a warning: “<b>Don’t</b> burn them.”</p>`,
  p: { k: 'write', task: 'Write your family’s favourite recipe: what you need, with amounts, and six steps.', code: 'Name:\n\nYou need:\n-\n-\n-\n-\n\nSteps:\n1.\n2.\n3.\n4.\n5.\n6.\n', ans: 'Sweet tea. You need: two cups of water, a cup of milk, two spoons of tea, a little sugar. Boil the water. Add the tea. Wait for three minutes. Pour in the milk. Stir it. Serve it hot. Don’t add too much sugar.' },
  q: [['There isn’t ___ milk.', ['many', 'much', 'few'], 1, 'You cannot count milk.'], ['Is the water hot ___?', ['too', 'very', 'enough'], 2, 'enough goes after the adjective.'], ['“I have a few ideas” means:', ['I have some ideas', 'I have no ideas', 'I have too many ideas'], 0, 'a few = some.']] },
{ t: 'Travel and transport', h: `
<h2>Get there</h2>
${say('I go to school <b>by bus</b>.', 'I go <b>on foot</b>.', 'She <b>gets on</b> the bus here and <b>gets off</b> at the park.', 'He <b>got into</b> the car.')}
<p>Get <b>on</b> a bus, train, plane or bike. Get <b>into</b> a car or taxi.</p>
<h2>At the station</h2>
${say('A <b>single</b> to Lahore, please.', 'A <b>return</b> ticket, please.', 'What time does the next train <b>leave</b>?', 'Which <b>platform</b> is it?', 'How long does it <b>take</b>?', 'It takes two hours.')}
<p>A single is one way. A return is there and back.</p>
<h2>Ask the way</h2>
${say('Excuse me, how do I get to the museum?', 'Go past the bank and take the second street on the left.', 'It is on the corner, opposite the park.', 'You can’t miss it.')}
<p>Repeat it to check: “So, past the bank, then left?”</p>
<h2>Timetables use the present</h2>
<p>For a fixed plan, use the present simple, also for tomorrow: “The bus <b>leaves</b> at 8 tomorrow.”</p>
<h2>go, come, bring, take</h2>
<p><b>Come</b> and <b>bring</b> are towards me, here. <b>Go</b> and <b>take</b> are away, there. “<b>Come</b> to my house and <b>bring</b> your book.” “<b>Go</b> to school and <b>take</b> your lunch.”</p>`,
  p: { k: 'write', task: 'Write directions from your home to the nearest shop. Then write a talk at a ticket office.', code: 'Go out of the door and\n\n\n\nYou:\nClerk:\nYou:\nClerk:\nYou:\n', ans: 'Go out of the door and turn right. Go straight for two minutes. Go past the school and take the first street on the left. The shop is opposite the mosque. You: A return to Multan, please. Clerk: That is 800 rupees. You: What time does it leave?' },
  q: [['She got ___ the taxi.', ['on', 'into', 'at'], 1, 'into a car or taxi.'], ['Come here and ___ your notebook.', ['take', 'go', 'bring'], 2, 'Towards the speaker → bring.'], ['The train ___ at 9 tomorrow.', ['leaves', 'leaving', 'left'], 0, 'A timetable uses the present simple.']] },
{ t: 'How we do things: adverbs', h: `
<p>An <b>adjective</b> describes a thing. An <b>adverb</b> describes an action.</p>
${say('He is a <b>slow</b> driver. He drives <b>slowly</b>.', 'Her English is <b>good</b>. She speaks English <b>well</b>.')}
<h2>Make adverbs</h2>
${ul('Add -ly: quick → quick<b>ly</b>', 'y becomes i: easy → eas<b>ily</b>', 'le becomes ly: gentle → gent<b>ly</b>', 'No change: fast, hard, early, late', 'Special: good → <b>well</b>')}
<h2>Two traps</h2>
<p><b>hardly</b> does not mean “in a hard way”. It means “almost not”: “I could <b>hardly</b> hear him.” Say “She works <b>hard</b>.”</p>
<p>After be, look, feel, sound, taste and smell, use an <b>adjective</b>: “You look <b>happy</b>”, “It smells <b>good</b>”.</p>
<h2>Where do they go?</h2>
<p>After the object: “She speaks English <b>well</b>.” Not “She speaks well English.”</p>
<h2>Compare actions</h2>
${say('Can you speak <b>more slowly</b>, please?', 'Omar runs <b>faster than</b> me.', 'She sings <b>better than</b> her sister.')}
<h2>very, really, quite</h2>
<p>“quite good” is less than “very good”. In a talk, “really” is the friendly word: “It was <b>really</b> interesting.”</p>`,
  p: { k: 'write', task: 'Write how you do six things: speak, run, write, cook, study, sleep. Then compare yourself with a friend in three sentences.', code: 'I speak\nI run\nI write\nI cook\nI study\nI sleep\n\nI ___ than my friend.\n', ans: 'I speak quietly. I run fast. I write neatly. I cook badly. I study hard. I sleep well. I read more quickly than my friend. He swims better than me.' },
  q: [['She plays the piano ___.', ['good', 'well', 'goodly'], 1, 'good → well for an action.'], ['The soup smells ___.', ['nicely', 'nicer than', 'nice'], 2, 'After smell, use an adjective.'], ['He works ___ every day.', ['hard', 'hardly', 'hardy'], 0, 'hardly means “almost not”.']] },
{ t: 'On the phone and making plans', h: `
<h2>Start a call</h2>
${say('Hello, <b>this is</b> Hina.', '<b>Can I speak to</b> Omar, please?', '<b>Who’s calling</b>, please?', '<b>Hold on</b> a moment, please.', 'I’m sorry, he isn’t here.')}
<p>On the phone say “<b>This is</b> Hina”, not “I am Hina”.</p>
<h2>Messages and problems</h2>
${say('Can I <b>leave a message</b>?', 'Could you ask him to <b>call me back</b>?', 'Sorry, the line is bad. Could you <b>repeat</b> that?', 'Could you speak <b>more slowly</b>, please?')}
<p>For a phone number, say each digit. For 0 you can say “zero” or “oh”. For 55, say “double five”.</p>
<h2>Make a plan</h2>
${say('<b>Are you free</b> on Saturday?', '<b>How about</b> four o’clock?', '<b>Let’s meet</b> at the library.', 'I’m afraid I’m <b>busy</b> then.', '<b>That sounds great.</b> See you there!')}
<p>After <b>let’s</b> use the simple verb. After <b>how about</b> use a noun or -ing: “How about go<b>ing</b> to the park?”</p>
<h2>Say no kindly</h2>
<p>Thank, give a reason, offer another time: “Thanks for asking. I can’t on Saturday, because I’m helping my dad. Are you free on Sunday?”</p>
<h2>An appointment</h2>
${say('I’d like to <b>make an appointment</b> with the doctor.', 'Do you have anything on Tuesday morning?')}
<h2>Stay safe</h2>
<p>If a stranger calls and asks for a password, a code or money, end the call. You do not have to be polite.</p>`,
  p: { k: 'write', task: 'Write a phone call: you invite a friend, the first time is not good, and you find another. At least ten lines.', code: 'You:\nFriend:\nYou:\nFriend:\nYou:\nFriend:\nYou:\nFriend:\nYou:\nFriend:\n' },
  q: [['How do you say who you are on the phone?', ['I am here Ali.', 'This is Ali.', 'It am Ali.'], 1, '“This is …” is the normal phrase.'], ['How about ___ a film?', ['watch', 'to watch', 'watching'], 2, 'how about + -ing.'], ['Let’s ___ at five.', ['meet', 'to meet', 'meeting'], 0, 'let’s + simple verb.']] },
{ t: 'Verb + to, or verb + -ing?', h: `
<p>After some verbs we use <b>to</b>. After others we use <b>-ing</b>. There is no perfect rule, so learn them in groups.</p>
${tb(['+ to', '+ -ing'], ['want to go', 'enjoy going'], ['hope to win', 'finish working'], ['decide to stay', 'stop talking'], ['plan to study', 'practise speaking'], ['learn to swim', 'keep trying'], ['promise to help', 'don’t mind waiting'])}
${say('I <b>decided to learn</b> Python.', 'She <b>enjoys cooking</b>.', 'I <b>hope to see</b> you soon.', '<b>Keep practising</b>!')}
<p>A small help: verbs with <b>to</b> often look forward to the future. Verbs with <b>-ing</b> are often about something real, now or before.</p>
<h2>Both, with the same meaning</h2>
<p>start, begin, like, love, hate: “It started <b>to rain</b>” and “It started <b>raining</b>” are the same.</p>
<h2>Both, with a different meaning</h2>
${ul('I stopped <b>eating</b>. (I do not eat any more.)', 'I stopped <b>to eat</b>. (I stopped my work, in order to eat.)', 'Remember <b>to call</b> her. (Do not forget, later.)', 'I remember <b>calling</b> her. (I did it, and it is in my memory.)')}
<h2>After a preposition: always -ing</h2>
${say('I am good <b>at drawing</b>.', 'Thank you <b>for helping</b> me.', 'She is interested <b>in learning</b> French.')}
<h2>Why? to + verb</h2>
<p>To give a purpose, use <b>to</b>: “I went to the shop <b>to buy</b> milk.” Not “for buy milk”.</p>
<h2>You have finished A2</h2>
<p>You can tell a story, make plans, compare and write short messages. Now read something easy in English every day.</p>`,
  p: { k: 'write', task: 'Finish each sentence so that it is true for you.', code: 'I want\nI enjoy\nI hope\nI am good at\nI don’t mind\nLast year I decided\nI am learning\nI came here to\n', ans: 'I want to be a nurse. I enjoy playing chess. I hope to visit the sea. I am good at drawing. I don’t mind getting up early. Last year I decided to read more. I am learning to code. I came here to study.' },
  q: [['She enjoys ___ stories.', ['to write', 'writing', 'write'], 1, 'enjoy + -ing.'], ['I went to the shop ___ bread.', ['for buy', 'buying', 'to buy'], 2, 'A purpose takes to + verb.'], ['Thank you for ___.', ['coming', 'come', 'to come'], 0, 'After a preposition → -ing.']] }]);

add('english', 'B1', [
{ t: 'Used to: how life was different', h: `
<p>Use <b>used to + verb</b> for a habit or a state in the past that is not true now.</p>
${say('I <b>used to live</b> in a village.', 'She <b>used to be</b> shy.', 'We <b>didn’t use to have</b> a phone.', '<b>Did</b> you <b>use to play</b> here?')}
<p>After did, write <b>use to</b>, without d.</p>
<h2>used to or past simple?</h2>
<p>For one event, or with a number of times, use the past simple: “I <b>went</b> there three times”, not “I used to go there three times”.</p>
<h2>would for old habits</h2>
<p>In stories, <b>would</b> can also show repeated actions: “Every evening my grandfather <b>would tell</b> us a story.” Do not use it for states: “We <b>used to have</b> a dog”, not “We would have a dog”.</p>
<h2>be used to, get used to</h2>
<p>These look the same but mean something else. <b>I am used to</b> it means it is normal for me now. After it comes a noun or <b>-ing</b>.</p>
${tb(null, ['I used to get up early.', 'I did in the past. Not now.'], ['I am used to getting up early.', 'It is normal for me now.'], ['I am getting used to it.', 'It is becoming normal.'])}
<h2>Then and now</h2>
<p>Useful words: in those days, back then, nowadays, these days, no longer, not any more. “People <b>no longer</b> write many letters.”</p>`,
  p: { k: 'write', task: 'Interview an older person about their childhood. Write eight sentences about how life has changed.', code: 'In those days people used to\nThey didn’t use to\nMy grandmother used to\nEvery summer they would\nNowadays\nPeople no longer\nI am used to\nMy grandmother is still getting used to\n', ans: 'In those days people used to walk to school. They didn’t use to have electricity at night. Every summer they would sleep on the roof. Nowadays most people have a phone. I am used to studying by torchlight.' },
  q: [['I ___ like fish, but now I love it.', ['didn’t use to', 'don’t used to', 'didn’t used to'], 0, 'After didn’t → use to.'], ['He is used to ___ at night.', ['work', 'worked', 'working'], 2, 'be used to + -ing.'], ['I ___ Paris twice.', ['used to visit', 'visited', 'would visit'], 1, 'A number of times → past simple.']] },
{ t: 'The future in detail', h: `
<h2>How sure are you?</h2>
${tb(['Words', 'About'], ['It will definitely rain.', 'sure'], ['It will probably rain.', 'I think so'], ['It may / might / could rain.', 'perhaps'], ['It probably won’t rain.', 'I think not'], ['It definitely won’t rain.', 'sure not'])}
<p>Look at the order: will <b>probably</b>, but <b>probably</b> won’t.</p>
<h2>After when, before, until, as soon as</h2>
<p>We talk about the future but use the <b>present</b>:</p>
${say('I will call you <b>when I arrive</b>.', 'Wait <b>until the light is</b> green.', '<b>As soon as she finishes</b>, we will eat.')}
<p>Not “when I will arrive”.</p>
<h2>Busy at that time: will be + -ing</h2>
${say('This time tomorrow I <b>will be flying</b> to Karachi.', 'Don’t call at eight. We <b>will be eating</b>.')}
<h2>Finished before then: will have + participle</h2>
${say('By June I <b>will have finished</b> this course.')}
<h2>was going to: a plan that changed</h2>
${say('I <b>was going to</b> call you, but my phone died.')}
<h2>Which one?</h2>
<p>Decision now: <b>I’ll help you.</b> Plan: <b>I’m going to study law.</b> Arranged: <b>I’m meeting her at six.</b> Timetable: <b>The bus leaves at nine.</b> A good speaker does not translate “future”. A good speaker chooses.</p>`,
  p: { k: 'write', task: 'Write about your life in ten years: what you will probably have, what you will be doing on a normal day, and what you will have finished.', code: 'In ten years I will probably\nI might\nI definitely won’t\nOn a normal Monday morning I will be\nBy then I will have\nAs soon as I finish school,\nI was going to ___, but\n' },
  q: [['I will tell him when he ___.', ['will come', 'comes', 'came'], 1, 'After when → present.'], ['By 9 pm we ___ dinner.', ['will be finish', 'finish', 'will have finished'], 2, 'Before a point in the future.'], ['Which order is correct?', ['It probably won’t work.', 'It won’t probably work.', 'It won’t work probable.'], 0, 'probably goes before won’t.']] },
{ t: 'Jobs, CVs and interviews', h: `
<h2>Words</h2>
<p>apply for a job, employer, employee, full-time, part-time, salary, skills, experience, deadline, to be in charge of, volunteer</p>
<h2>A good CV</h2>
${ul('One page. Name and contact at the top.', 'Newest things first.', 'Start with strong verbs: organised, taught, built, helped, designed.', 'Use numbers: “Taught 12 children to read”.', 'School clubs and helping at home or in a shop count as experience.', 'Tell the truth, and ask someone to check the spelling.')}
<h2>Questions they often ask</h2>
${say('<b>Tell me about yourself.</b>', '<b>Why do you want</b> this job?', '<b>What are your strengths?</b>', '<b>Tell me about a time when</b> you solved a problem.')}
<h2>Answer with STAR</h2>
<ol><li><b>Situation:</b> Our class had no library.</li><li><b>Task:</b> I wanted everyone to have books.</li><li><b>Action:</b> I asked 30 families and made a list.</li><li><b>Result:</b> We collected 85 books in two weeks.</li></ol>
<h2>Useful answers</h2>
${say('I <b>have been volunteering</b> for two years.', 'I am good at <b>working with</b> children.', 'I haven’t done that yet, but I <b>learn quickly</b>.', '<b>Could you tell me more about</b> the training?')}
<p>For a weakness, be honest and show what you do about it: “I used to be nervous when I spoke in public, so I joined a debate club.”</p>
<h2>Watch out for false jobs</h2>
<p>A real employer does not ask you to pay to get a job, and does not ask for a bank code.</p>`,
  p: { k: 'write', task: 'Write five lines for your CV with strong verbs and numbers. Then write one STAR story.', code: 'CV:\n-\n-\n-\n-\n-\n\nSituation:\nTask:\nAction:\nResult:\n' },
  q: [['Which CV line is strongest?', ['I was helpful', 'Good person', 'Taught 12 children to read in one summer'], 2, 'It has a verb, a number and a result.'], ['I want to apply ___ this job.', ['for', 'to', 'at'], 0, 'apply for a job.'], ['What is the R in STAR?', ['Reason', 'Result', 'Repeat'], 1, 'Situation, Task, Action, Result.']] },
{ t: 'Phrasal verbs for every day', h: `
<p>Native speakers use these all the time. Learn them in a scene, not from A to Z.</p>
<h2>Morning</h2>
${say('I <b>wake up</b> at six and <b>get up</b> at ten past.', '<b>Turn on</b> the light and <b>put on</b> your shoes.', 'We <b>ran out of</b> milk.')}
<h2>School</h2>
${say('<b>Look up</b> the word.', '<b>Fill in</b> the form.', '<b>Hand in</b> your homework.', 'Don’t <b>give up</b>!')}
<h2>People</h2>
${say('I <b>get on with</b> my cousin.', 'She <b>looks after</b> her little brother.', 'I am <b>looking forward to</b> the holidays.', 'They <b>fell out</b>, but they <b>made up</b>.')}
<p>Note: look forward to + <b>-ing</b>: “I’m looking forward to see<b>ing</b> you.”</p>
<h2>Can I split them?</h2>
<p>Many can be split: “Turn <b>the light</b> off” or “Turn off <b>the light</b>”. With it and them you <b>must</b> split: “Turn <b>it</b> off”, never “Turn off it”.</p>
<p>Some never split: look after <b>her</b>, get on with <b>him</b>, run out of <b>it</b>.</p>
<h2>One verb, many meanings</h2>
${ul('take off: the plane took off; take off your shoes', 'pick up: pick up the pen; pick me up at five; pick up a language')}
<h2>How to learn them</h2>
<p>Write a true sentence about your own life for each one. Your brain keeps what matters to you.</p>`,
  p: { k: 'write', task: 'Write a true sentence with each verb. Then write a short story that uses at least five.', code: 'give up:\nlook after:\nrun out of:\nget on with:\nlook forward to:\nturn off:\n\nStory:\n', ans: 'I gave up sugar last month. I look after my sister on Fridays. We ran out of candles in the power cut. I get on with my neighbours. I am looking forward to meeting my cousin. Please turn the fan off.' },
  q: [['The radio is loud. Please ___.', ['turn off it', 'turn it off', 'it turn off'], 1, 'it goes in the middle.'], ['I’m looking forward to ___ you.', ['see', 'saw', 'seeing'], 2, 'look forward to + -ing.'], ['“We ran out of rice” means:', ['We have no rice left', 'We ran with rice', 'We cooked rice'], 0, 'run out of = have none left.']] },
{ t: 'Polite and indirect questions', h: `
<p>“Where is the bank?” is correct. To a stranger, “<b>Could you tell me where the bank is?</b>” is kinder. Look at what happened to the order of the words.</p>
<h2>Indirect questions</h2>
${tb(['Direct', 'Indirect'], ['Where <b>is he</b>?', 'Do you know where <b>he is</b>?'], ['What time <b>does it start</b>?', 'Could you tell me what time <b>it starts</b>?'], ['<b>Is it</b> open?', 'I was wondering <b>if it is</b> open.'])}
<p>After the polite beginning, use the order of a normal sentence, with no do, does or did. If there is no question word, use <b>if</b>.</p>
${say('<b>Do you know if</b> this bus goes to the centre?', '<b>Would you mind</b> opening the window?', '<b>I was wondering if</b> you could help me.')}
<p>would you mind + <b>-ing</b>. To say yes, answer “<b>Not at all</b>”, because the question means “Is it a problem?”</p>
<h2>Question tags</h2>
<p>A tag asks for agreement. A positive sentence has a negative tag, and the other way round.</p>
${say('It’s cold, <b>isn’t it?</b>', 'You don’t eat meat, <b>do you?</b>', 'She can swim, <b>can’t she?</b>', 'They went home, <b>didn’t they?</b>')}
<p>If your voice goes <b>down</b>, you are sure. If it goes <b>up</b>, you really want to know.</p>
<h2>Agree in short</h2>
${say('I like it. <b>So do I.</b>', 'I’m tired. <b>So am I.</b>', 'I can’t come. <b>Neither can I.</b>')}`,
  p: { k: 'write', task: 'Make the questions polite. Then add tags.', code: 'Where is the station?\nWhen does the shop close?\nIs there a bank near here?\nOpen the door.\n\nAdd a tag:\nYou are from Multan, ___\nHe doesn’t work here, ___\nWe have finished, ___\n', ans: 'Could you tell me where the station is? Do you know when the shop closes? Do you know if there is a bank near here? Would you mind opening the door? aren’t you? does he? haven’t we?' },
  q: [['Do you know where ___?', ['does she live', 'she lives', 'lives she'], 1, 'Normal word order.'], ['You speak English, ___?', ['do you', 'aren’t you', 'don’t you'], 2, 'Positive sentence → negative tag.'], ['“I don’t like rain.” “___”', ['Neither do I.', 'So do I.', 'Me do too.'], 0, 'A negative sentence → neither.']] },
{ t: 'Read the news, and think', h: `
<h2>How a news story is built</h2>
<p>The most important facts are in the first paragraph: who, what, where, when, why. Details come later. So read the first paragraph twice and the rest once.</p>
<h2>Titles have their own grammar</h2>
${ul('Small words disappear: “Girl saves dog” is “A girl saved a dog”.', 'The present is used for the past.', '<b>to</b> + verb is the future: “School to open in May”.')}
<h2>Practise with this story</h2>
<div class="pair"><p><b>Students build solar lamp from old parts</b>Three students in a small town have built a lamp that works for six hours without electricity. The lamp, which costs less than a cup of coffee, uses parts from broken toys. “We were tired of stopping our homework,” said one of them. Their teacher says that twenty families are now using the lamps. The students are going to show other schools how to make them. (A story written for this course.)</p></div>
<h2>Fact or opinion?</h2>
<p>“Twenty families use it” is a fact: you can check it. “It is the best lamp” is an opinion. Words such as best, terrible and should often show an opinion.</p>
<h2>Check before you share</h2>
<ol><li>Who wrote it? Do they have a name and an address?</li><li>When? Old stories come back.</li><li>Do two other good sources say the same?</li><li>Is the picture from another place?</li><li>Does it make you very angry? That may be the plan. Wait.</li></ol>
<h2>Talk about it</h2>
${say('<b>According to</b> the article, the lamp is cheap.', '<b>It says that</b> they used old toys.', '<b>The main idea is that</b> small ideas can help.')}`,
  p: { k: 'write', task: 'Answer about the story, then write your own news story of about 80 words about something in your school.', code: '1. What did the students build?\n2. Why did they build it?\n3. How many families use it?\n4. Find one opinion you could add:\n\nMy title:\nMy story:\n', ans: '1. They built a lamp that works without electricity. 2. They were tired of stopping their homework. 3. Twenty families use it. 4. It is a brilliant idea.' },
  q: [['Why did the students build the lamp?', ['To sell it', 'They had to stop their homework', 'Their teacher told them to'], 1, 'One of them said it.'], ['Which is an opinion?', ['The lamp works for six hours', 'Twenty families use it', 'It is a wonderful invention'], 2, 'You cannot check “wonderful”.'], ['“Bridge to close” means:', ['The bridge will close', 'The bridge closed', 'The bridge is near'], 0, 'to + verb in a title is the future.']] }]);

add('english', 'B2', [
{ t: 'Longer, better sentences', h: `
<p>At B2 you join ideas so that the reader sees how they belong together.</p>
<h2>Relative clauses, with and without commas</h2>
<p>“My brother <b>who lives in Lahore</b> is a doctor.” I have more than one brother; this tells you which one. “My brother, <b>who lives in Lahore,</b> is a doctor.” I have one brother; this is extra information. The commas change the meaning. In the second kind you cannot use <b>that</b>.</p>
<p><b>which</b> can also speak about a whole idea: “He passed, <b>which surprised</b> everyone.”</p>
<h2>Participle clauses</h2>
<p>When two parts have the same subject, make one of them shorter:</p>
${tb(['Long', 'Short'], ['Because she felt tired, she went home.', '<b>Feeling</b> tired, she went home.'], ['The bridge was built in 1950 and is still used.', '<b>Built</b> in 1950, the bridge is still used.'], ['After he had finished, he slept.', '<b>Having finished</b>, he slept.'])}
<p>Be careful: “Walking home, the rain started” is wrong. The rain was not walking. The hidden subject must be the subject of the main part.</p>
<h2>Nouns that carry ideas</h2>
<p>Formal writing turns verbs into nouns: decide → decision, improve → improvement, fail → failure. “They decided to close it. People were angry.” becomes “<b>The decision to close it</b> made people angry.”</p>
<h2>But do not make every sentence long</h2>
<p>Mix them. After two long sentences, a short one is strong. It wakes the reader.</p>`,
  p: { k: 'write', task: 'Join each pair into one sentence, in two different ways.', code: '1. She was worried about the exam. She studied all night.\n\n2. The library was opened in 1998. It has 5,000 books.\n\n3. He missed the bus. This made his boss angry.\n\n', ans: '1. Worried about the exam, she studied all night. / Because she was worried about the exam, she studied all night. 2. Opened in 1998, the library has 5,000 books. / The library, which was opened in 1998, has 5,000 books. 3. He missed the bus, which made his boss angry. / His missing the bus made his boss angry.' },
  q: [['___ the letter, she began to cry.', ['Read', 'Having read', 'She read'], 1, 'First she read, then she cried, and it is the same person.'], ['She won, ___ made us proud.', ['that', 'what', 'which'], 2, 'which speaks about the whole idea.'], ['Which sentence is wrong?', ['Running for the bus, my bag fell.', 'Running for the bus, I dropped my bag.', 'I dropped my bag while running.'], 0, 'The bag was not running.']] },
{ t: 'It is said that: passive for reports', h: `
<h2>When you do not name the source</h2>
<p>News and science often use the passive to report what people think:</p>
${say('<b>It is said that</b> the house is 300 years old.', 'The house <b>is said to be</b> 300 years old.', '<b>It is believed that</b> he left the country.', 'He <b>is believed to have left</b> the country.')}
<p>Two forms, one meaning. For something in the past, use <b>to have + participle</b>. Verbs: say, think, believe, know, expect, report, claim.</p>
<h2>How strong is it?</h2>
<p>“It is <b>known</b> that” is strong. “It is <b>believed</b> that” is weaker. “It is <b>claimed</b> that” says: I am not sure that I agree. As a reader ask: said by whom?</p>
<h2>Have something done</h2>
<p>If another person does a job for you, use <b>have + object + participle</b>:</p>
${say('I <b>had my hair cut</b>. A hairdresser did it.', 'We are <b>having the roof repaired</b>.', 'Where did you <b>get your phone fixed</b>?')}
<p>Compare: “I cut my hair” means that I did it myself. “get” is less formal than “have”.</p>
<h2>make, let, get, help</h2>
${tb(null, ['She <b>made me clean</b> my room.', 'I had to'], ['She <b>let me go</b> out.', 'I was allowed'], ['She <b>got me to help</b>.', 'she persuaded me'], ['She <b>helped me (to) finish</b>.', 'both are correct'])}
<p>In the passive, make takes to: “I <b>was made to</b> clean my room.”</p>`,
  p: { k: 'write', task: 'Rewrite the sentences. Then write three things that you have done by other people.', code: '1. People say that the lake is very deep. (The lake ...)\n2. They think he has won. (He ...)\n3. A man repaired our fridge. (We ...)\n4. My father allowed me to drive. (let)\n\nMy three:\n', ans: '1. The lake is said to be very deep. 2. He is thought to have won. 3. We had our fridge repaired. 4. My father let me drive.' },
  q: [['The painting ___ to be very old.', ['is thought', 'thinks', 'is thinking'], 0, 'be + participle + to.'], ['We had the car ___.', ['wash', 'washing', 'washed'], 2, 'have + object + participle.'], ['My parents don’t let me ___ late.', ['to stay', 'stay', 'staying'], 1, 'let + person + simple verb.']] },
{ t: 'Emphasis: make one thing stand out', h: `
<p>In speech you use your voice. In writing you use the order of the words.</p>
<h2>It was … who / that</h2>
<p>“Hina broke the window yesterday.” What is important?</p>
${say('<b>It was Hina who</b> broke the window.', '<b>It was the window that</b> Hina broke.', '<b>It was yesterday that</b> she broke it.')}
<h2>What … is</h2>
${say('<b>What I need is</b> a good night’s sleep.', '<b>What surprised me was</b> the price.', '<b>All I want is</b> a chance.')}
<h2>do, does, did</h2>
${say('I <b>do</b> like it!', 'She <b>did</b> call you. Check your phone.')}
<h2>Start with a negative</h2>
<p>In formal writing you can put a negative first. Then the order becomes like a question:</p>
${say('<b>Never have I seen</b> such a crowd.', '<b>Not only did she win</b>, but she also broke the record.', '<b>Rarely do we get</b> a second chance.')}
<p>Use it once in an essay, not five times.</p>
<h2>so and such</h2>
<p><b>so</b> + adjective: “It was <b>so cold</b> that the river froze.” <b>such</b> + (a) + noun: “It was <b>such a cold day</b> that the river froze.”</p>
<h2>Strong words in place of very</h2>
<p>very tired → <b>exhausted</b>; very big → <b>enormous</b>; very small → <b>tiny</b>; very bad → <b>awful</b>; very hungry → <b>starving</b>. With these say <b>absolutely</b>, not very: “absolutely exhausted”.</p>`,
  p: { k: 'write', task: 'Rewrite each sentence with the beginning in brackets. Then write a strong last paragraph for a speech, using two of these forms.', code: '1. I need more time. (What)\n2. Ali found the key. (It was)\n3. I have never felt so proud. (Never)\n4. She sings and she also dances. (Not only)\n\nMy last paragraph:\n', ans: '1. What I need is more time. 2. It was Ali who found the key. 3. Never have I felt so proud. 4. Not only does she sing, but she also dances.' },
  q: [['Never ___ such a good meal.', ['I have eaten', 'have I eaten', 'I ate have'], 1, 'After a negative at the start, use question order.'], ['It was ___ interesting talk that nobody left.', ['so', 'such', 'such an'], 2, 'such + an + adjective + noun.'], ['Which is natural?', ['absolutely freezing', 'very freezing', 'a little freezing'], 0, 'freezing already means “very cold”.']] },
{ t: 'Understand fast English', h: `
<p>You know the words on paper, but in a film you hear one long noise. This is normal. Speech joins and swallows words.</p>
<h2>What happens to the sounds</h2>
${tb(['You read', 'You hear'], ['want to', 'wanna'], ['going to', 'gonna'], ['did you', 'didju'], ['a cup of tea', 'a cuppa tea'], ['What do you want?', 'Whaddya want?'], ['I would have', 'I’d’ve'])}
<p>Understand these. In writing, use the full form. Three things happen: the end of one word <b>joins</b> the next (an_apple), some sounds <b>disappear</b> (nex(t) day), and small words become <b>weak</b>: to, of, can, and.</p>
<h2>Stress carries the message</h2>
<p>We say the important words loudly: nouns, main verbs, adjectives, negatives. Catch those and you have the meaning.</p>
${say('I <b>can</b> do it.', 'I <b>can’t</b> do it.', 'I didn’t say <b>she</b> took it.', 'I didn’t say she <b>took</b> it.')}
<p>In the last two, the meaning changes with the voice. Somebody else took it. Or she did something different with it.</p>
<h2>A method that works</h2>
<ol><li>Choose one or two minutes of audio with a text.</li><li>Listen without the text. What is it about?</li><li>Listen again and write what you hear.</li><li>Compare with the text. Mark what you missed.</li><li>Listen and speak at the same time as the speaker. This is <b>shadowing</b>.</li></ol>
<p>Two minutes like this teach more than an hour of music in the background.</p>
<h2>In an exam</h2>
<p>Read the questions first and underline key words. The answer usually uses <b>different</b> words from the question. If you miss one, let it go and listen for the next.</p>`,
  p: { k: 'write', task: 'Do the method with a YouTube video that has captions. Write what you missed and why.', code: 'Video:\nWhat it is about, after listening once:\n\nWords I missed:\n\nWhy? (joined, weak, new word)\n\nThree sentences I shadowed:\n1.\n2.\n3.\n' },
  q: [['You hear “gonna”. What is it?', ['going to', 'want to', 'got no'], 0, 'I’m gonna go = I am going to go.'], ['Which words are usually strong?', ['to, of, a', 'he, it, and', 'nouns and main verbs'], 2, 'They carry the message.'], ['What is shadowing?', ['Reading in the dark', 'Speaking along with a speaker', 'Copying homework'], 1, 'It trains your ear and your mouth together.']] },
{ t: 'Discuss and debate', h: `
<p>A good discussion is not a fight. You want to find the best answer, and to keep your friend.</p>
<h2>Say how sure you are</h2>
${say('<b>I am convinced that</b> it would help.', '<b>It seems to me that</b> we have two choices.', '<b>I may be wrong, but</b> I think it costs more.', '<b>As far as I know</b>, it is free.')}
<h2>Agree, partly agree, disagree</h2>
${say('<b>That is exactly</b> what I think.', '<b>I agree up to a point, but</b> what about the cost?', '<b>I see it differently.</b>', '<b>I take your point. However</b>, there is another side.')}
<h2>Take your turn</h2>
${say('<b>Sorry to interrupt, but</b> may I add something?', '<b>Let me finish</b>, please.', '<b>What do you mean by</b> “fair”?', '<b>Hina, you haven’t said much.</b> What do you think?')}
<h2>Build an argument</h2>
<p><b>Claim:</b> schools should start later. <b>Reason:</b> teenagers need more sleep. <b>Evidence:</b> what does research say, and where did you read it? <b>Answer to the other side:</b> “Some parents start work early. A quiet room before school would solve that.”</p>
<h2>Bad arguments to notice</h2>
${ul('<b>Attack on the person:</b> “You are too young to know.”', '<b>Everybody does it:</b> many people can be wrong.', '<b>Only two choices:</b> there is often a third.', '<b>One story as proof:</b> “My uncle smoked and lived to 95.”', '<b>Changing what the other said</b> to make it easy to beat.')}
<h2>A strong way to disagree</h2>
<p>First say the other person’s idea so well that they answer, “Yes, exactly.” Then give yours. People listen when they feel heard.</p>`,
  p: { k: 'write', task: 'Choose a topic, such as “Homework should be optional”. Write the best argument for the side you do NOT agree with. Then answer it.', code: 'Topic:\n\nThe other side, at its best:\nClaim:\nReason:\nEvidence:\n\nMy answer:\n\nA question I still have:\n' },
  q: [['“You are only a student, so you are wrong.” What is the problem?', ['It is too short', 'It attacks the person, not the idea', 'It has no verb'], 1, 'Who says it does not make it false.'], ['Which phrase partly agrees?', ['That is exactly what I think.', 'No.', 'I agree up to a point, but …'], 2, 'You accept one part and question another.'], ['What should you do before you disagree?', ['Show that you understood them', 'Speak louder', 'Change the topic'], 0, 'Then they will listen to you too.']] },
{ t: 'Write letters that get results', h: `
<p>A complaint, a request, an application: one good formal email can change something.</p>
<h2>The shape</h2>
<ol><li><b>Subject:</b> “Broken street light, Garden Road, since 2 May”</li><li><b>Why I write:</b> one sentence.</li><li><b>The facts:</b> what, when, where. In order, with no insults.</li><li><b>What I want:</b> exactly, with a date.</li><li><b>Thank you</b> and your name.</li></ol>
<h2>Openings and endings</h2>
${tb(['Start', 'End'], ['Dear Mrs Khan,', 'Yours sincerely,'], ['Dear Sir or Madam,', 'Yours faithfully,'], ['Dear Hina,', 'Kind regards,'])}
<h2>Useful sentences</h2>
${say('<b>I am writing to</b> complain about the bus service.', '<b>I would like to know whether</b> places are still available.', '<b>I would be grateful if you could</b> reply by Friday.', '<b>Please find attached</b> my certificate.', '<b>I look forward to hearing</b> from you.')}
<h2>From angry to strong</h2>
<div class="pair"><p><b>Angry</b>Your service is terrible!!! Nobody cares! Give me my money!</p><p><b>Strong</b>I ordered a lamp on 3 May, order 418. It arrived broken on 9 May. I have attached two photos. Please send a new one or return the money by 25 May.</p></div>
<p>The second is calm, and it is much harder to ignore. Facts are stronger than adjectives.</p>
<h2>Formal does not mean difficult</h2>
<p>Do not use short forms (I’m, can’t) in very formal letters. But keep the words simple. “I am writing about” beats “With reference to the aforementioned”.</p>
<h2>Before you send</h2>
<p>Check the name, the date, the attachment and the tone. If you are angry, wait until the next morning.</p>`,
  p: { k: 'write', task: 'Write a formal email about a real problem in your area: a light, a road, the library hours. Ask an adult before you send it.', code: 'Subject:\n\nDear\n\nI am writing to\n\n\n\nI would be grateful if\n\nYours\n' },
  q: [['You wrote “Dear Sir or Madam”. How do you end?', ['Yours faithfully,', 'Love,', 'See you,'], 0, 'With a name, use “Yours sincerely”.'], ['Which sentence works best in a complaint?', ['You are awful!', 'It arrived broken on 9 May.', 'I am a little bit sad maybe.'], 1, 'A clear fact is hard to argue with.'], ['I look forward to ___ from you.', ['hear', 'heard', 'hearing'], 2, 'look forward to + -ing.']] }]);

// ---------- More for the first chapters: common mistakes and one more task ----------
const EXTRA = {
'What digital marketing is': [['Talking only about yourself. Begin with what the reader needs.', 'Forgetting the next step. Always say what to do.', 'Using ten hashtags and no real sentence.'], 'Collect three adverts you see today. For each one, find the “what”, the “why” and the “next step”. Which one is missing something?'],
'Know who you are talking to': [['Choosing yourself as the audience. You are not your customer.', 'Writing “ages 5 to 90”.', 'Inventing a persona and never checking it with a real person.'], 'Write the same news for a child, a parent and a teacher. Change only the reason to care.'],
'Make a post people stop for': [['Starting with “Hello dear friends”.', 'Putting the price or place only in the comments.', 'Posting a dark photo with words on top.'], 'Photograph the same object in three places: near a window, under a lamp and outside. Which photo would you stop for?'],
'Choose the right place': [['Opening six accounts and looking after none.', 'Posting when your audience is at work or asleep.', 'Copying the same text everywhere.'], 'Ask five people where they last discovered a new shop. Write down their answers. Were you surprised?'],
'Read your numbers': [['Looking only at likes.', 'Comparing a post from today with one from last month.', 'Stopping a test after ten views.'], 'Post C had 250 views and 20 messages. Work out the rate, and put posts A, B and C in order. (Post C is 8%.)'],
'Project: a one-week campaign': [['Choosing a goal that depends only on luck.', 'Planning seven big posts. Small ones are fine.', 'Not writing down who does what.'], 'After your week, write three sentences: what worked, what did not, and what you will change.'],
'Build a brand people remember': [['Changing the logo every month.', 'Copying the colours of a famous company.', 'Promising everything to everyone.'], 'Cover the name on three posts from a shop. Can a friend still tell which shop it is?'],
'Plan content for a month': [['Making a plan so full that you stop after a week.', 'Only posting offers.', 'Forgetting holidays and exam weeks.'], 'Take one idea and write it as a post, a question, a tip list and a 20-second video.'],
'Search: help people find you': [['Writing for robots and not for people.', 'Using the same title on every page.', 'Expecting results in a week.'], 'Search for something you need. Look at the first three results and write why each one was chosen.'],
'Paid ads without wasting money': [['Paying before testing a message for free.', 'Sending people from the ad to a page that does not match it.', 'Forgetting to set an end date.'], 'You have 2,000 to spend and the cost per order is 250. How many orders can you expect? (About 8.) Is it worth it if the profit is 300 each?'],
'From stranger to loyal friend: the funnel': [['Trying to get more people at the top when the bottom leaks.', 'Forgetting those who already bought.', 'Asking for ten details in a form.'], 'Fill in one form online and count every step. Where did you nearly stop?'],
'Final project: a complete marketing plan': [['Writing ten pages that nobody reads.', 'Leaving out the cost of your own time.', 'Having no plan for when it goes badly.'], 'Give your plan to someone who has never heard of your cause. Ask them to explain it back to you.'],
'What automation is': [['Automating a job that should simply be stopped.', 'Automating a bad process. It only gets bad faster.', 'Forgetting that someone must watch it.'], 'For one day, write down every job you repeat. Mark the one that wastes the most time.'],
'Write clear steps': [['Leaving out a step because it is “obvious”.', 'Words like some, a bit, soon.', 'No plan for when something is missing.'], 'Write steps to draw a house. Read them to a friend who cannot see the picture. Compare the drawings.'],
'If this, then that': [['Forgetting the colon at the end of the if line.', 'Mixing up < and >.', 'Forgetting the case where the numbers are equal.'], 'Write rules for a traffic light in words: if red, if yellow, if green, and if the light is broken.'],
'Repeat without getting tired': [['Forgetting the spaces before the line inside the loop.', 'Testing on the full list first.', 'Forgetting a comma between two names.'], 'Change the program so that it also prints a number before each name: 1 Ayesha, 2 Omar, 3 Zara.'],
'Let a spreadsheet do the sums': [['Typing the total by hand.', 'Writing “30 rupees” in a number cell. Then it is text and cannot be added.', 'Leaving out the last row in the range.'], 'Add a column for the number of items, and one for the price times the number: =B2*C2.'],
'Project: a class reminder machine': [['Sending without reading.', 'Using the same hard message for one day and for thirty.', 'Keeping the list longer than you need it.'], 'Write a second version for the parents, in a kinder tone and with the name of the school.'],
'Clean up messy data': [['Cleaning the only copy.', 'Deleting rows because they look strange, without asking.', 'Thinking that 07 and 7 are always the same.'], 'Clean this by hand first, then with code: “ ali”, “ALI ”, “Ally”. Which one needs a person?'],
'Count and group with a dictionary': [['Forgetting to clean before you count: “Park” and “park” are different.', 'Using count[v] += 1 for a new key. That gives an error.', 'Forgetting that two things can share first place.'], 'Count the letters in your full name with the same pattern.'],
'Plan for things that go wrong': [['Writing except with nothing after it, and hiding every mistake.', 'Testing only with perfect data.', 'Having no way to stop it.'], 'Take any program from this course and try to break it with five strange inputs. Write what happened.'],
'Connect apps: triggers, webhooks and APIs': [['Putting a key in a public file.', 'Asking the server every second.', 'Not checking if the answer was “ok”.'], 'Draw how three apps could talk when a new student signs up. Mark each trigger and each action.'],
'Design a full workflow': [['Starting to build before drawing.', 'Forgetting what happens when the answer is no.', 'Nobody knows who owns it.'], 'Ask the person who does the job today to correct your drawing. Count how many things you had missed.'],
'Final project: an automatic report': [['Showing numbers without saying what they mean.', 'Hiding the bad rows.', 'One giant function.'], 'Add one line at the top of the report that tells the owner what to do tomorrow, such as “Order more pens”.'],
'Your first program': [['Writing Print with a capital P. Python wants print.', 'Using a curly quote from a chat app. Type the quote marks yourself.', 'Forgetting the second bracket.'], 'Draw a small picture with print, using only letters and signs. A house or a cat is a good start.'],
'Boxes with names': [['Putting quote marks around a variable: print("name") shows the word name.', 'Spaces in a name. Write first_name.', 'Using a box before you have filled it.'], 'Ask for two numbers and print their sum. If you see 23 for 2 and 3, you forgot int.'],
'Numbers and choices': [['Writing = when you mean ==.', 'Putting the smallest check first, so that the others never run.', 'Mixing tabs and spaces.'], 'Write a program for a bus ticket: free under 5, half price under 18, and full price for others.'],
'Do it again: loops': [['Expecting range(1, 10) to include 10.', 'Forgetting to change the variable in a while loop.', 'Printing inside the loop when you want one answer at the end.'], 'Print a triangle: one star, then two, then three, up to ten. Tip: "*" * 3 gives three stars.'],
'Lists and functions': [['Asking for item number 4 in a list of four. The last one is number 3.', 'Forgetting return, and getting None.', 'Defining a function and never calling it.'], 'Write a function that takes a price and a discount in percent, and returns the new price. Test: 200 with 10% is 180.'],
'Project: a quiz game': [['Writing the right answer with capital letters.', 'Setting the score to 0 inside the loop.', 'Changing five things at once and not knowing which one broke it.'], 'Give the player a second try for half a point.'],
'Dictionaries: look things up': [['Using a list as a key. Keys must be things that do not change.', 'Expecting two values under one key. Store a list there.', 'Mixing up .items() and .keys().'], 'Make a phone book of invented numbers with a menu: find, add, delete.'],
'Work with text': [['Forgetting to save the result of replace.', 'Counting from 1.', 'Joining text and a number with +. Use an f-string.'], 'Make a secret code: replace each letter with the next one in the alphabet. Tip: chr(ord("a") + 1) is b.'],
'Errors, modules and random numbers': [['Calling your own file random.py. Then import random finds your file.', 'Catching every error with a bare except.', 'Reading only the first line of an error. The last line says what happened.'], 'Turn the game around: you think of a number and the computer guesses.'],
'Think faster: searching and sorting': [['Using binary search on a list that is not sorted.', 'Making code fast before it is correct.', 'Writing names.sort() and expecting it to give back a list. It gives None.'], 'Write bubble sort: go through the list and swap neighbours that are in the wrong order, until nothing changes.'],
'Classes and objects': [['Forgetting self as the first input.', 'Making a class with one method. A function is enough.', 'Changing account.balance directly and jumping over the rule.'], 'Make a class for a library book with borrow and give_back. It must refuse to lend a book that is out.'],
'Final project: a student record system': [['Building all the options before testing one.', 'Mixing input, sums and printing in one place.', 'Losing the data, because it was never saved to a file.'], 'Write three more assert tests, and include a name with spaces and a mark of 0.'],
'What a web page is made of': [['Forgetting the slash in the closing tag.', 'Closing tags in the wrong order. The last one opened is the first one closed.', 'Saving the file as page.html.txt.'], 'On a computer, press Ctrl and U on any website. Find one h1 and three p tags.'],
'Titles, text and lists': [['Choosing h3 because it looks nice. Choose by meaning.', 'Typing the numbers of a list by hand.', 'Putting text directly inside ul without li.'], 'Write the lists for a full day: a dotted list of what you need, and a numbered list of what you do.'],
'Links and pictures': [['“Click here” as link text.', 'Writing Shop.JPG in the file and shop.jpg in the code.', 'Using a photo of 5 MB.'], 'Make two files, index.html and about.html, and link each one to the other.'],
'Colour and space with CSS': [['Forgetting the semicolon.', 'Writing colour. CSS wants color.', 'Pale grey text on white.'], 'Make three versions of one page: calm, loud and serious. Change only the CSS.'],
'Pages that fit a phone': [['Setting width: 800px on a box.', 'Forgetting the viewport line.', 'Tiny links, close together.'], 'Open your page and make the window as narrow as possible. Write down the first thing that breaks, then fix it.'],
'Project: your own page': [['Starting with colours before the words are ready.', 'Too many fonts.', 'No way for the visitor to know what to do next.'], 'Ask two people to use your page while you say nothing. Write down where they stop.'],
'Meaningful pages and forms': [['Using div for everything.', 'Using the placeholder in place of a label. It disappears when you type.', 'Asking for a birthday when you need only the age.'], 'Build a form to order food, with radio buttons for the size and a checkbox for extra sauce.'],
'Layouts with CSS Grid': [['Using grid for one simple row. Flex is easier.', 'Fixed columns that are too wide for a phone.', 'Forgetting gap and adding margins everywhere.'], 'Copy the layout of a newspaper page: one big story and four small ones.'],
'Wake it up: JavaScript': [['Looking for an element before it exists.', 'Using = when you mean ===.', 'Forgetting the dot in querySelector(".note").'], 'In your own file, make a button that switches the page between light and dark.'],
'Pages everyone can use': [['Removing the outline that shows the keyboard focus.', 'Writing “picture of” in every alt text.', 'Thinking that it is only for blind people.'], 'Use your phone for ten minutes with its screen reader: TalkBack or VoiceOver. Write what was hard.'],
'Publish, and keep it safe': [['The same password everywhere.', 'Commit messages such as “stuff”.', 'Putting a key in the code “only for today”.'], 'Draw the road from your finger to the server and back, with every step named.'],
'Final project: a landing page': [['Five different buttons.', 'Invented reviews.', 'A first screen with a big picture and no words.'], 'Make a second version with another title. Show each one to five people and compare what they remember.'],
'Hello! Say who you are': [['“I from Pakistan”. Say: I <b>am</b> from Pakistan.', '“My name Ali”. Say: My name <b>is</b> Ali.', '“He is teacher”. Say: He is <b>a</b> teacher.'], 'Introduce yourself to a mirror three times: once slowly, once normally and once without looking at your notes.'],
'My things and my family': [['“two childrens”. Children is already many.', '“a apple”. Say: <b>an</b> apple.', '“She have”. Say: she <b>has</b>.'], 'Draw your family tree and write one sentence under each person.'],
'Every day': [['“He go”. Say: he <b>goes</b>.', '“I am go to school”. Say: I <b>go</b> to school.', '“Do she like?” Say: <b>Does</b> she like?'], 'Ask someone at home about their day. Write five sentences with he or she.'],
'In the town and at the shop': [['“There is two shops”. Say: there <b>are</b> two shops.', '“How much apples?” Say: how <b>many</b> apples?', '“Give me”. Say: <b>Can I have</b> …, please?'], 'Draw a small map of your street and write six sentences: next to, between, opposite.'],
'Tell me what happened': [['“I didn’t went”. Say: I didn’t <b>go</b>.', '“I was go”. Say: I <b>went</b>.', '“Yesterday I eat”. Say: yesterday I <b>ate</b>.'], 'Each evening for a week, write three sentences about the day. At the end, read all of them aloud.'],
'Now, and plans for later': [['“I going”. Say: I <b>am</b> going.', '“I am wanting”. Say: I <b>want</b>.', '“I will to go”. Say: I will <b>go</b>.'], 'Look out of a window for two minutes and say everything that is happening.'],
'Compare and give advice': [['“more better”. Say: <b>better</b>.', '“the most tall”. Say: the <b>tallest</b>.', '“You should to go”. Say: you should <b>go</b>.'], 'Compare summer and winter in eight sentences.'],
'Read and write messages': [['Starting a message to a teacher with “Hey”.', 'Forgetting to say who you are.', 'One very long sentence joined with “and”.'], 'Write the same message, “I will be late”, to a friend, to your mother and to a teacher.'],
'Your life so far: present perfect': [['“I have seen him yesterday”. Say: I <b>saw</b> him yesterday.', '“I live here since 2019”. Say: I <b>have lived</b> here since 2019.', '“since three years”. Say: <b>for</b> three years.'], 'Play “Have you ever …?” with three people. When someone says yes, ask “When?” and change to the past simple.'],
'If: real and imagined': [['“If I will go”. Say: if I <b>go</b>.', '“If I would have money”. Say: if I <b>had</b> money.', 'Forgetting the comma when “if” comes first.'], 'Write a chain: If I miss the bus, I will be late. If I am late, … Go on for six sentences.'],
'Passive, and what people said': [['“It was build”. Say: it was <b>built</b>.', '“He said me”. Say: he <b>told</b> me.', '“She asked where was I”. Say: she asked where I <b>was</b>.'], 'Listen to a talk of two people for a minute. Then report it to a third person.'],
'Share opinions and tell a story': [['“I am agree”. Say: I <b>agree</b>.', '“I am boring”, when you mean <b>bored</b>.', 'Changing between past and present in one story.'], 'Tell the story of a film you know in one minute, without the title. Can your friend guess it?'],
'Regret, guess and imagine the past': [['“If I would have known”. Say: if I <b>had</b> known.', '“must of”. Write: must <b>have</b>.', '“He can’t have”, when you mean “he couldn’t”.'], 'Find an old photo. Write six guesses: they must have been …, it might have been …'],
'Sound natural: phrasal verbs, idioms and tone': [['“do a mistake”. Say: <b>make</b> a mistake.', 'Using an idiom in a formal letter.', 'Translating an idiom from your own language word for word.'], 'Read one page of a story and underline ten pairs of words that live together.'],
'Write an essay that convinces': [['A new idea in the conclusion.', '“Despite of”. Say: <b>despite</b>, or in spite of.', 'Starting every paragraph with “Firstly, Secondly”.'], 'Take your essay and cut 50 words without losing an idea.'],
'Final project: speak with confidence': [['Learning the text by heart. If you lose one word, you lose everything.', 'Speaking too fast at the beginning.', 'Saying “sorry for my English”. Never do that.'], 'Give the same talk again in only one minute. What did you keep?']
};
let missing = Object.keys(EXTRA);
COURSES.forEach(c => c.lessons.forEach(l => { const x = EXTRA[l.t]; if (!x) return; missing = missing.filter(t => t != l.t);
  l.h += `<h2>Common mistakes</h2>${ul(...x[0].map(s => s.replace(/<(?!\/?b>)/g, '&lt;')))}<h2>Do one more</h2><p>${x[1]}</p>` }));
// Keep each level together, with its project at the end.
COURSES.forEach(c => { const lv = [...new Set(c.lessons.map(l => l.lv))], z = l => /^(Project|Final project)|^In the town|^Read and write messages/.test(l.t) ? 1 : 0;
  c.lessons = c.lessons.map((l, i) => [l, i]).sort((a, b) => lv.indexOf(a[0].lv) - lv.indexOf(b[0].lv) || z(a[0]) - z(b[0]) || a[1] - b[1]).map(x => x[0]) });

// ---------- Extra videos on YouTube (they need internet) ----------
// [id or list, title, channel, course, level or 'chapter title' it belongs to]
const VIDEOS = [
['K5KVEU3aaeQ', 'Python Full Course for Beginners', 'Programming with Mosh', 'python', 'Beginner', 'Intermediate'],
['ix9cRaBkVe0', 'Python Full Course for free', 'Bro Code', 'python', 'Intermediate', 'Advanced'],
['ZDa-Z5JzLYM', 'Python OOP Tutorial 1: Classes and Instances', 'Corey Schafer', 'python', 'Classes and objects'],
['RSl87lqOXDE', 'Python OOP Tutorial 4: Inheritance', 'Corey Schafer', 'python', 'Classes and objects'],
['a_iQb1lnAEQ', 'Learn HTML & CSS, Full Course for Beginners', 'freeCodeCamp.org', 'websites', 'Beginner', 'Intermediate'],
['PL4-IK0AVhVjM0xE0K2uZRvsM7LkIhsPT-', 'HTML & CSS for beginners (list of videos)', 'Kevin Powell', 'websites', 'Intermediate'],
['PkZNo7MFNFg', 'Learn JavaScript, Full Course for Beginners', 'freeCodeCamp.org', 'websites', 'Advanced', 'Wake it up: JavaScript'],
['vA5TTz6BXhY', 'Git & GitHub Crash Course', 'Traversy Media', 'websites', 'Publish, and keep it safe'],
['PL9ooVrP1hQOH-nMMFeSG-DFwyATtUg4YA', 'Digital Marketing Full Course (list of videos)', 'edureka!', 'marketing', 'Beginner', 'Intermediate', 'Advanced'],
['btwC4zmewss', 'SEO Basics: What is SEO and Why is it Important?', 'Ahrefs', 'marketing', 'Choose the right place', 'Search: help people find you'],
['PLvJ_dXFSpd2vk6rQ4Rta5MhDIRmakFbp6', 'SEO Course for Beginners (list of videos)', 'Ahrefs', 'marketing', 'Search: help people find you'],
['PLvJ_dXFSpd2vk6rQ4Rta5MhDIRmakFbp6', 'SEO Course for Beginners (list of videos)', 'Ahrefs', 'websites', 'Be found and look good when shared'],
['cWGQncQxaHI', 'Learn Google Sheets', 'freeCodeCamp.org', 'automation', 'Beginner', 'Intermediate'],
['H0c2rLBWozg', 'The full beginner’s guide to mastering APIs (n8n)', 'YouTube teacher', 'automation', 'Connect apps: triggers, webhooks and APIs', 'Design a full workflow'],
['K5KVEU3aaeQ', 'Python Full Course for Beginners', 'Programming with Mosh', 'automation', 'Advanced'],
['gYq-ilAbxDM', 'BOX SET: 55 English lessons in 55 minutes', 'BBC Learning English', 'english', 'A1', 'A2'],
['t-Kn3h4SUXc', 'Live class: superlatives', 'BBC Learning English', 'english', 'Compare and give advice'],
['Ido7cdHIYLo', 'Live class: how to use “will” and “going to”', 'BBC Learning English', 'english', 'Now, and plans for later', 'The future in detail'],
['1e4VXrmtKNM', 'BOX SET: English adverbs, 8 lessons', 'BBC Learning English', 'english', 'How we do things: adverbs'],
['-BhXa9S122I', 'Live class: enough', 'BBC Learning English', 'english', 'Food, recipes and amounts'],
['-u6ODXZmPBk', 'Live class: the present perfect', 'BBC Learning English', 'english', 'Your life so far: present perfect'],
['8_nhtAwI0dA', 'The present perfect with just, already and yet', 'BBC Learning English', 'english', 'Your life so far: present perfect'],
['3dA7P5arkyc', 'Used to: 6 Minute Grammar', 'BBC Learning English', 'english', 'Used to: how life was different'],
['8O83kzXOO-k', 'Live class: the first and second conditionals', 'BBC Learning English', 'english', 'If: real and imagined'],
['p2biQ9BnKF8', 'What have you been up to lately? Live English class', 'BBC Learning English', 'english', 'B1'],
['RuTSOQ9kIdY', 'Participle clauses: BBC English Class', 'BBC Learning English', 'english', 'Longer, better sentences'],
['cVcQStLxRzg', 'First, Second and Third Conditional (B1 to B2)', 'YouTube teacher', 'english', 'Regret, guess and imagine the past'],
['hglYQqRGbng', 'Learn English A1 to B2 in 4 Hours', 'YouTube teacher', 'english', 'B2']
];
const videosFor = (c, l) => { const v = VIDEOS.filter(v => v[3] == c.id), own = v.filter(x => x.slice(4).includes(l.t)); return own.length ? own : v.filter(x => x.slice(4).includes(l.lv)) };
