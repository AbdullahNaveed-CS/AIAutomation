// Skill Up Youth: all course text lives here.
// Each lesson: t = title, h = the reading, p = practice, q = quiz [question, options, right option (0 = first), why]
// Practice kinds: py = Python box, html = web page box, write = notes box
const code = s => '<pre><code>' + s.trim().replace(/&/g, '&amp;').replace(/</g, '&lt;') + '</code></pre>';

const COURSES = [
{ id: 'marketing', name: 'Digital marketing', colour: '#ff7d69',
  about: 'Tell people about a shop, a school event or a good cause, using a phone.',
  end: 'You finish with a one-week plan for a real shop, event or cause.',
  lessons: [
  { t: 'What digital marketing is', h: `
<p>Marketing means helping the right people find something they need. <b>Digital</b> marketing does it with phones and computers: messages, posts, videos, websites and search.</p>
<p>Think of Sana, who sells homemade biscuits. If she only tells her neighbours, ten people know. If she shares one good photo in a local group, many more can find out.</p>
<h2>Every good message answers three questions</h2>
<ul><li><b>What is it?</b> Fresh homemade biscuits.</li><li><b>Why should I care?</b> They are baked the same morning.</li><li><b>What do I do next?</b> Send a message before 6 pm to order.</li></ul>
<p>The last one is called a <b>call to action</b>. Without it, people may like your post and then do nothing.</p>
<h2>Marketing must be true</h2>
<p>Never promise something that is not real. If people feel tricked once, they stop trusting you, and trust is hard to win back.</p>`,
    p: { k: 'write', task: 'Pick a small shop near you. Answer the three questions for it, one line each.', code: 'What is it?\n\nWhy should people care?\n\nWhat should they do next?\n' },
    q: [['What is a call to action?', ['A phone call to a customer', 'The part that says what to do next', 'The name of the shop'], 1, 'It tells people the next step, such as “send a message to order”.'],
        ['Sana’s biscuits were baked yesterday. What should she write?', ['Baked this morning', 'The best in the world', 'Baked yesterday, still crisp'], 2, 'It is true, and it still sounds good. Honest messages keep trust.']] },
  { t: 'Know who you are talking to', h: `
<p>The people you want to reach are your <b>audience</b>. “Everybody” is not an audience. A message for everybody usually feels like it is for nobody.</p>
<h2>Draw one person</h2>
<p>Imagine one real customer and write down a few facts. Marketers call this a <b>persona</b>.</p>
<ul><li><b>Who:</b> Bilal, 15, a student</li><li><b>Wants:</b> to pass his maths exam</li><li><b>Problem:</b> tuition costs too much</li><li><b>Where he looks:</b> his class group chat</li></ul>
<p>Now you know what to say and where to say it: “Free maths help, Saturday at 4” in the class chat.</p>
<h2>Same thing, different message</h2>
<p>A free maths class can be offered to two people in two ways. To Bilal: “Stuck on algebra? Bring your questions.” To his mother: “Free, safe maths class near the school, ends at 5 pm.” The class did not change. The reason to care did.</p>
<p>You do not have to guess. Ask three people what they need, and listen for the words they use.</p>`,
    p: { k: 'write', task: 'Write a persona for one person who would like the shop you picked in chapter 1.', code: 'Name and age:\n\nWhat do they want?\n\nWhat is their problem?\n\nWhere do they look for things?\n' },
    q: [['Which is the clearest audience?', ['Everyone with a phone', 'People', 'Class 9 students near the school who need maths help'], 2, 'It is specific, so you know what to say and where to say it.'],
        ['What is the best way to learn what your audience needs?', ['Ask a few of them', 'Guess', 'Copy another shop'], 0, 'Three short talks teach you more than a long guess.']] },
  { t: 'Make a post people stop for', h: `
<p>People scroll quickly. Your post has a moment to earn a look. A good post has four parts:</p>
<ol><li><b>Hook:</b> the first line. Ask a question or name a problem.</li><li><b>Picture:</b> one clear thing, close up.</li><li><b>Details:</b> what, when, where, price.</li><li><b>Call to action:</b> what to do next.</li></ol>
<h2>Before and after</h2>
<div class="pair"><p><b>Weak</b>We are happy to announce that our shop now has many items available. Thank you.</p><p><b>Strong</b>School bag torn? We fix zips and straps in one day. Bring it to Khan Tailors, next to the bakery, before Friday.</p></div>
<h2>Better photos with any phone</h2>
<ul><li>Stand near a window or outside in the shade. Daylight is free.</li><li>Wipe the lens with a soft cloth.</li><li>Move closer. Do not use zoom.</li><li>Clear away anything that is not part of the story.</li></ul>
<p>Use your own photos. Ask before you post a picture of someone, and ask a parent before you post a picture of a child.</p>`,
    p: { k: 'write', task: 'Write one post with all four parts. For the picture, describe the photo you would take.', code: 'Hook:\n\nPicture:\n\nDetails:\n\nCall to action:\n' },
    q: [['Which is the best hook?', ['Hello everyone', 'School bag torn?', 'Our shop has many items'], 1, 'It names a problem that the reader may have right now.'],
        ['How can you get a better photo for free?', ['Use daylight', 'Zoom in a lot', 'Add many stickers'], 0, 'Daylight makes colours clear. Zoom makes most phone photos blurry.']] },
  { t: 'Choose the right place', h: `
<p>A <b>channel</b> is a place where you share your message. You do not need all of them. Choose the one or two your audience already uses.</p>
<ul><li><b>Group chats:</b> best for neighbours and classmates. Quick and personal.</li><li><b>Photo and video apps:</b> best for food, clothes, art, before-and-after.</li><li><b>Search and maps:</b> best when someone needs a thing now, like “cycle repair near me”.</li><li><b>Email:</b> best for people who asked for news from you.</li><li><b>A website:</b> your own home, where all the details stay in one place.</li></ul>
<h2>How people find you by searching</h2>
<p>Search tools match the words people type with the words on a page. So use the customer’s words. Write “cycle repair in Model Town”, not “two-wheel solutions”. This is the start of <b>SEO</b>, which means search engine optimisation.</p>
<h2>Stay safe</h2>
<ul><li>Many apps have a minimum age, often 13. Use an adult’s account with their permission if you are younger.</li><li>Never post your home address, school timetable or passwords.</li><li>Do not send the same message again and again. That is spam.</li></ul>`,
    p: { k: 'write', task: 'Choose two channels for your shop. Say why each one fits. Then write five words a customer might search for.', code: 'Channel 1, and why:\n\nChannel 2, and why:\n\nFive search words:\n' },
    q: [['Someone’s cycle breaks today. Where will they probably look?', ['An email newsletter', 'Search or maps', 'A poster from last year'], 1, 'They need help now, so they search for it.'],
        ['Which words help a page get found?', ['Words customers really type', 'Long, difficult words', 'The same word 50 times'], 0, 'Search matches real words. Repeating one word many times looks like spam.']] },
  { t: 'Read your numbers', h: `
<p>After you post, look at what happened. Numbers tell you what to do again and what to change.</p>
<ul><li><b>Reach:</b> how many people saw it.</li><li><b>Clicks or messages:</b> how many did something.</li><li><b>Orders:</b> how many did the thing you wanted.</li></ul>
<h2>Work out the rate</h2>
<p>The <b>rate</b> lets you compare fairly. Divide the people who acted by the people who saw it, then multiply by 100.</p>
<p class="big">10 messages ÷ 200 views × 100 = 5%</p>
<div class="pair"><p><b>Post A</b>400 views, 8 messages. That is 2%.</p><p><b>Post B</b>100 views, 6 messages. That is 6%.</p></div>
<p>More people saw post A, but post B worked better on the people who saw it. A smart next step is to show post B to more people.</p>
<h2>Change one thing at a time</h2>
<p>If you change the photo, the words and the time together, you will not know which one helped. Change only the photo, post again, and compare. This is called an <b>A/B test</b>.</p>`,
    p: { k: 'py', task: 'This small program works out the rate. Press Run. Then change the two numbers and run it again.', code: 'views = 200\nmessages = 10\n\nrate = messages / views * 100\nprint("Rate:", rate, "%")' },
    q: [['A post has 300 views and 12 messages. What is the rate?', ['12%', '25%', '4%'], 2, '12 ÷ 300 × 100 = 4%.'],
        ['In an A/B test, how many things do you change?', ['One', 'Three', 'Everything'], 0, 'Then you know what made the difference.']] },
  { t: 'Project: a one-week campaign', h: `
<p>A <b>campaign</b> is a group of messages with one goal. Now you will plan one for a real shop, event or cause.</p>
<h2>Start with one goal you can count</h2>
<p>“Get famous” cannot be counted. “Get 15 students to the Saturday class” can.</p>
<h2>An example week</h2>
<ol class="days"><li><b>Monday</b>Ask a question: “What is the hardest part of maths?”</li><li><b>Tuesday</b>Give one useful tip, with a photo.</li><li><b>Wednesday</b>Tell people about the class: day, time, place.</li><li><b>Thursday</b>Show who is teaching, with their permission.</li><li><b>Friday</b>Remind people: “Tomorrow at 4. Bring a notebook.”</li><li><b>Saturday</b>Hold the class. Count who came.</li><li><b>Sunday</b>Say thank you. Write down what worked.</li></ol>
<p>See how only some days ask for something. The others help people first. That is why they keep reading.</p>
<h2>Check before you post</h2>
<ul><li>Is everything true?</li><li>Do I have permission for each photo?</li><li>Are the day, time and place correct?</li><li>Is there one clear next step?</li></ul>`,
    p: { k: 'write', task: 'Plan your own week. Show it to the shop owner or a teacher and ask what they would change.', code: 'My goal, with a number:\n\nMy audience:\n\nMonday:\nTuesday:\nWednesday:\nThursday:\nFriday:\nSaturday:\nSunday:\n\nHow I will count the result:\n' },
    q: [['Which goal can you count?', ['Become popular', 'Get 15 students to the class', 'Make good posts'], 1, 'On Saturday you can count and know if you reached it.'],
        ['Why not ask people to buy or join every day?', ['It costs more', 'Apps do not allow it', 'People get tired and stop reading'], 2, 'Help people first. Then they listen when you ask.']] }
]},

{ id: 'automation', name: 'Automation', colour: '#ffcb47',
  about: 'Let a phone or computer do the boring, repeated jobs for you.',
  end: 'You finish with a program that writes reminder messages for a whole class.',
  lessons: [
  { t: 'What automation is', h: `
<p><b>Automation</b> means a machine does a job by itself after you set it up once. An alarm clock is automation. You set it one time, and it wakes you every morning.</p>
<h2>Every automation has two parts</h2>
<div class="pair"><p><b>Trigger</b>The thing that starts it. “It is 6:30 am.”</p><p><b>Action</b>The thing it does. “Ring the bell.”</p></div>
<p>Here are more you may know:</p>
<ul><li>Water tank is full → the pump switches off.</li><li>Battery drops to 20% → the phone shows a warning.</li><li>Someone presses the lift button → the lift comes.</li></ul>
<h2>Which jobs are good to automate?</h2>
<p>Look for a job that is <b>repeated</b>, has the <b>same steps</b> each time, and does not need feelings or careful judgement. Sending the same reminder each Friday is a good one. Comforting a sad friend is not.</p>`,
    p: { k: 'write', task: 'Look around your home or school. Write three automations you can find, each with its trigger and action.', code: '1. When ... then ...\n\n2. When ... then ...\n\n3. When ... then ...\n' },
    q: [['“When the tank is full, the pump stops.” What is the trigger?', ['The pump stops', 'The tank is full', 'The water'], 1, 'The trigger starts the automation. Stopping the pump is the action.'],
        ['Which job is best to automate?', ['Choosing a gift for your mother', 'Settling an argument', 'Sending the same reminder every Friday'], 2, 'It repeats, and the steps are always the same.']] },
  { t: 'Write clear steps', h: `
<p>A computer does exactly what you say, not what you mean. So first learn to write clear steps. A list of clear steps is called an <b>algorithm</b>.</p>
<h2>Making tea, for a computer</h2>
<div class="pair"><p><b>Not clear</b>Make some tea.</p><p><b>Clear</b>Put 1 cup of water in the pot. Heat until it boils. Add 1 spoon of tea. Wait 3 minutes. Pour through a strainer.</p></div>
<h2>Three tests for good steps</h2>
<ul><li><b>Order:</b> do the steps still work if two are swapped? If not, the order matters.</li><li><b>Exact:</b> “some” and “a while” are not exact. “1 cup” and “3 minutes” are.</li><li><b>What if:</b> what if there is no water? Good steps say what to do when something goes wrong.</li></ul>
<h2>Test it on a friend</h2>
<p>Read your steps to a friend who must do exactly what you say. Every time they get confused, you have found a <b>bug</b>: a mistake in the steps. Finding bugs is normal. Everyone who writes programs does it every day.</p>`,
    p: { k: 'write', task: 'Write steps to pack a school bag for tomorrow. Include one “what if”. Then test them on a friend.', code: '1.\n2.\n3.\n4.\n5.\n\nWhat if:\n' },
    q: [['Which step is clear enough for a computer?', ['Wait 3 minutes', 'Wait a while', 'Wait until it feels right'], 0, 'A computer can count 3 minutes. It does not know what “a while” means.'],
        ['What is a bug?', ['A virus', 'A mistake in the steps', 'A slow computer'], 1, 'You find bugs by testing, then you fix them.']] },
  { t: 'If this, then that', h: `
<p>Automations make choices with <b>if</b>. If something is true, do one thing. If not, do another.</p>
<p>Here is a real program, written in a language called Python. Read it aloud. It is almost English.</p>
${code(`
battery = 15

if battery < 20:
    print("Low battery. Please charge.")
else:
    print("Battery is fine.")
`)}
<ul><li><code>battery = 15</code> saves the number 15 with a name.</li><li><code>&lt;</code> means “is less than”. <code>&gt;</code> means “is more than”.</li><li><code>print</code> shows a message on the screen.</li><li>The spaces at the start of a line matter. They show which lines belong to the <code>if</code>.</li></ul>
<p>You do not need to know Python yet. In this course you only read, run and change small programs. The Python course teaches it from the start.</p>`,
    p: { k: 'py', task: 'Press Run. Then change 15 to 80 and run it again. Can you make the warning start at 30 instead of 20?', code: 'battery = 15\n\nif battery < 20:\n    print("Low battery. Please charge.")\nelse:\n    print("Battery is fine.")' },
    q: [['If battery is 50, what does the program show?', ['Low battery. Please charge.', 'Nothing', 'Battery is fine.'], 2, '50 is not less than 20, so the else part runs.'],
        ['What does < mean?', ['Is less than', 'Is equal to', 'Is more than'], 0, 'The small, pointed end faces the smaller number.']] },
  { t: 'Repeat without getting tired', h: `
<p>Writing one message is easy. Writing fifty is boring, and people make mistakes when they are bored. A <b>loop</b> repeats a job for every item in a list.</p>
${code(`
students = ["Ayesha", "Omar", "Zara"]

for name in students:
    print("Hello", name)
`)}
<p>The program takes the first name, does the job, then takes the next name, until the list ends.</p>
<p>Three names or three thousand, the program is the same length. This is the real power of automation.</p>
<h2>Be careful with power</h2>
<p>A loop also repeats your mistakes. If one word is wrong, it is wrong in every message. So always test with two or three names first, check the result, and only then use the full list.</p>`,
    p: { k: 'py', task: 'Run it. Add two friends to the list. Then change the message to invite them to a study group.', code: 'students = ["Ayesha", "Omar", "Zara"]\n\nfor name in students:\n    print("Hello", name)' },
    q: [['The list has 5 names. How many times does the loop run?', ['1', '5', '10'], 1, 'Once for each item in the list.'],
        ['What should you do before using a loop on 500 people?', ['Test it on two or three', 'Send it straight away', 'Make the message longer'], 0, 'A small test finds the mistake before it is repeated 500 times.']] },
  { t: 'Let a spreadsheet do the sums', h: `
<p>A <b>spreadsheet</b> is a table that can calculate. Free ones include Google Sheets and LibreOffice Calc. Each box is a <b>cell</b>, named by its column letter and row number, like B2.</p>
<table><thead><tr><th></th><th>A</th><th>B</th></tr></thead><tbody><tr><th>1</th><td>Item</td><td>Price</td></tr><tr><th>2</th><td>Pen</td><td>30</td></tr><tr><th>3</th><td>Notebook</td><td>120</td></tr><tr><th>4</th><td>Bag</td><td>900</td></tr><tr><th>5</th><td>Total</td><td>=SUM(B2:B4)</td></tr></tbody></table>
<p>Cell B5 shows <b>1050</b>. Change the price of the bag and the total changes by itself. The trigger is your change. The action is the new sum.</p>
<h2>Four formulas to start with</h2>
<ul><li><code>=SUM(B2:B4)</code> adds the cells from B2 to B4.</li><li><code>=AVERAGE(B2:B4)</code> finds the average.</li><li><code>=MAX(B2:B4)</code> finds the largest.</li><li><code>=IF(B2&gt;100,"Costly","Cheap")</code> makes a choice, like chapter 3.</li></ul>
<p>Every formula starts with <code>=</code>. If you forget it, you only get text.</p>`,
    p: { k: 'write', task: 'On paper or in a spreadsheet, list five things your family buys and their prices. Write the formulas for the total and the average.', code: 'Items and prices:\n\nFormula for the total:\n\nFormula for the average:\n' },
    q: [['What does every formula start with?', ['+', '=', '#'], 1, 'The equals sign tells the spreadsheet to calculate.'],
        ['Which formula adds B2, B3 and B4?', ['=SUM(B2:B4)', '=MAX(B2:B4)', 'SUM B2 B4'], 0, 'The two dots mean “from here to here”.']] },
  { t: 'Project: a class reminder machine', h: `
<p>Your teacher wants to remind students who have not returned a library book. She has a list. You will build a program that writes every message.</p>
<h2>Plan first</h2>
<ul><li><b>Trigger:</b> the teacher presses Run.</li><li><b>Look at:</b> each student and the number of days late.</li><li><b>If</b> days late is more than 0, write a reminder.</li><li><b>Else</b> do nothing.</li></ul>
<p>This program uses everything from the course: clear steps, a choice and a loop. Each student has a name and a number, so the loop takes both together.</p>
<h2>After you build it</h2>
<p>Read each message before anyone sends it. A person should always check an automation that speaks to other people. Be kind in the words too: a student may be late because they were ill.</p>
<h2>Where to go next</h2>
<p>Do the Python course to write programs like this from nothing. On your phone, look for the built-in tools that run routines, such as turning on silent mode at school time.</p>`,
    p: { k: 'py', task: 'Run it. Then: add two students, make the message friendlier, and add a different message for more than 7 days late.', code: 'students = [\n    ("Ayesha", 0),\n    ("Omar", 3),\n    ("Zara", 9),\n]\n\ncount = 0\nfor name, days in students:\n    if days > 0:\n        print("Dear", name + ", your book is", days, "days late.")\n        count = count + 1\n\nprint("Messages written:", count)' },
    q: [['Why does Ayesha get no message?', ['Her name is first', 'Her days late is 0', 'The program has a bug'], 1, '0 is not more than 0, so the if part is skipped.'],
        ['Who should check the messages before they are sent?', ['Nobody', 'The computer', 'A person'], 2, 'Computers follow steps. People notice when something is unkind or wrong.']] }
]},

{ id: 'python', name: 'Python', colour: '#5fd0c3',
  about: 'Learn a real programming language. You write and run code on this page.',
  end: 'You finish with your own quiz game that keeps score.',
  lessons: [
  { t: 'Your first program', h: `
<p>A <b>program</b> is a list of instructions for a computer. <b>Python</b> is a language for writing them. Beginners like it because it reads almost like English. Scientists and big companies use it too.</p>
${code('print("Hello, world!")')}
<ul><li><code>print</code> means “show this on the screen”.</li><li>The brackets <code>( )</code> hold what you want to show.</li><li>The quote marks <code>" "</code> say “this is text”. Text is called a <b>string</b>.</li></ul>
<p>Python runs one line at a time, from top to bottom.</p>
<h2>When you see an error</h2>
<p>You will see errors. Everyone does. An error is a clue, not a punishment. Read the line number, go to that line, and look for a missing quote mark or bracket.</p>
<h2>Notes for people</h2>
<p>A line that starts with <code>#</code> is a <b>comment</b>. Python skips it. Use comments to explain your code to a friend, or to yourself next week.</p>`,
    p: { k: 'py', task: 'Press Run. Change the text to your own name. Then remove one quote mark, run it, and read the error. Put it back.', code: '# My first program\nprint("Hello, world!")\nprint("I am learning Python.")' },
    q: [['What does print do?', ['Shows something on the screen', 'Uses a paper printer', 'Saves a file'], 0, 'In Python, print shows text or numbers on the screen.'],
        ['What is wrong with print("Hello)', ['Nothing', 'A quote mark is missing', 'Hello is not allowed'], 1, 'Text needs a quote mark at both ends.']] },
  { t: 'Boxes with names', h: `
<p>A <b>variable</b> is a name for something you want to remember. Think of a box with a label.</p>
${code(`
name = "Hira"
age = 13
print(name, "is", age)
`)}
<p>The <code>=</code> sign puts the thing on the right into the box on the left. Text needs quote marks. Numbers do not.</p>
<h2>Asking a question</h2>
<p><code>input</code> stops the program and waits for someone to type.</p>
${code(`
name = input("What is your name? ")
print("Welcome,", name)
`)}
<h2>A trap to remember</h2>
<p><code>input</code> always gives you text, even if the person types a number. To do maths, change it to a whole number with <code>int</code>:</p>
${code(`
age = int(input("How old are you? "))
print("Next year you will be", age + 1)
`)}`,
    p: { k: 'py', task: 'Run it and answer the questions. Then add a third question of your own and use the answer in a sentence.', code: 'name = input("What is your name? ")\nage = int(input("How old are you? "))\n\nprint("Welcome,", name)\nprint("Next year you will be", age + 1)' },
    q: [['Which line is correct?', ['city = Lahore', '"Lahore" = city', 'city = "Lahore"'], 2, 'The name goes on the left, and text needs quote marks.'],
        ['Why do we write int(input(...))?', ['To turn the typed text into a number', 'To make it faster', 'To hide the answer'], 0, 'input always gives text. int changes it into a whole number.']] },
  { t: 'Numbers and choices', h: `
<p>Python is a strong calculator. <code>+</code> adds, <code>-</code> takes away, <code>*</code> multiplies and <code>/</code> divides.</p>
<h2>Making a choice</h2>
${code(`
marks = 72

if marks >= 80:
    print("Excellent")
elif marks >= 50:
    print("Pass")
else:
    print("Try again, you can do it")
`)}
<p>Python checks from the top and stops at the first true line. <code>elif</code> is short for “else if”.</p>
<ul><li><code>&gt;=</code> means more than or equal to</li><li><code>&lt;=</code> means less than or equal to</li><li><code>==</code> means is equal to</li><li><code>!=</code> means is not equal to</li></ul>
<p>One <code>=</code> puts something in a box. Two <code>==</code> asks a question: are these the same?</p>
<h2>Do not forget</h2>
<p>End the <code>if</code> line with a colon <code>:</code> and start the next line with four spaces. Python uses the spaces to know what is inside the <code>if</code>.</p>`,
    p: { k: 'py', task: 'Run it with 72, 95, 50 and 20. Then add one more level for marks of 65 or more.', code: 'marks = 72\n\nif marks >= 80:\n    print("Excellent")\nelif marks >= 50:\n    print("Pass")\nelse:\n    print("Try again, you can do it")' },
    q: [['marks is 80. What does the program print?', ['Pass', 'Excellent', 'Both'], 1, '80 is equal to 80, so the first check is true and Python stops there.'],
        ['Which one asks “are these equal?”', ['==', '=', '!='], 0, 'One equals sign saves a value. Two compare.']] },
  { t: 'Do it again: loops', h: `
<p>A <b>loop</b> repeats code, so you do not have to write it again.</p>
${code(`
for number in range(1, 6):
    print(number)
`)}
<p>This prints 1, 2, 3, 4, 5. <code>range(1, 6)</code> starts at 1 and stops <b>before</b> 6. Almost everyone gets this wrong at first.</p>
<h2>A times table in two lines</h2>
${code(`
for n in range(1, 11):
    print(7, "x", n, "=", 7 * n)
`)}
<h2>Repeat until something changes</h2>
<p>A <code>while</code> loop goes on as long as something is true.</p>
${code(`
count = 3
while count > 0:
    print(count)
    count = count - 1
print("Go!")
`)}
<p>If you forget the line <code>count = count - 1</code>, the loop never ends. On this page, a program that runs too long is stopped for you.</p>`,
    p: { k: 'py', task: 'Run it. Change the program to print the 9 times table. Then make it go up to 20.', code: 'table = 7\n\nfor n in range(1, 11):\n    print(table, "x", n, "=", table * n)' },
    q: [['What does range(1, 4) give?', ['1, 2, 3', '1, 2, 3, 4', '4 only'], 0, 'It stops before the last number.'],
        ['What happens if a while loop’s test is always true?', ['It runs once', 'It is skipped', 'It never stops by itself'], 2, 'Something inside the loop must change so that it can end.']] },
  { t: 'Lists and functions', h: `
<p>A <b>list</b> keeps many things in one box, in order.</p>
${code(`
fruits = ["mango", "apple", "banana"]
print(fruits[0])
fruits.append("orange")
print(len(fruits))
`)}
<p>Python counts from <b>0</b>, so <code>fruits[0]</code> is mango. <code>append</code> adds to the end. <code>len</code> tells you how many there are: now 4.</p>
<h2>Make your own command</h2>
<p>A <b>function</b> is a small machine. You give it something, it does a job, and it can give something back.</p>
${code(`
def area(length, width):
    return length * width

print(area(5, 3))
print(area(10, 2))
`)}
<p><code>def</code> makes the function. <code>return</code> sends the answer back. This prints 15, then 20. You write the job once and use it whenever you need it.</p>`,
    p: { k: 'py', task: 'Run it. Add two more marks to the list. Then write a function called highest that returns max(numbers).', code: 'def average(numbers):\n    return sum(numbers) / len(numbers)\n\nmarks = [60, 75, 90]\nmarks.append(55)\n\nprint("Marks:", marks)\nprint("Average:", average(marks))' },
    q: [['fruits = ["mango", "apple"]. What is fruits[1]?', ['mango', 'apple', 'An error'], 1, 'Counting starts at 0, so 1 is the second item.'],
        ['What does return do?', ['Sends the answer back', 'Starts the program again', 'Deletes the function'], 0, 'The answer goes back to the place where you used the function.']] },
  { t: 'Project: a quiz game', h: `
<p>You now know enough to build a real game. It will ask questions, check the answers and keep score.</p>
<h2>The plan</h2>
<ol><li>Keep questions and answers in a list.</li><li>Loop through the list.</li><li>Ask each question with <code>input</code>.</li><li>If the answer matches, add 1 to the score.</li><li>Show the score at the end.</li></ol>
<h2>One new trick</h2>
<p>A player may type “Paris”, “paris” or “ PARIS ”. We want all three to be correct. <code>.strip()</code> removes extra spaces, and <code>.lower()</code> makes every letter small.</p>
${code(`
reply = "  PARIS "
print(reply.strip().lower())
`)}
<p>This prints <code>paris</code>. Write your answers in small letters so that they match.</p>
<h2>Running Python outside this page</h2>
<p>On a computer, install Python from python.org while you have internet. After that it works without internet. Save your code in a file such as <code>quiz.py</code>, and send it to your friends.</p>`,
    p: { k: 'py', task: 'Play the game. Then make it yours: add three questions, and print a special message for a full score.', code: 'questions = [\n    ("What is the capital of France? ", "paris"),\n    ("How many legs does a spider have? ", "8"),\n    ("Which planet do we live on? ", "earth"),\n]\n\nscore = 0\nfor question, answer in questions:\n    reply = input(question)\n    if reply.strip().lower() == answer:\n        print("Correct!")\n        score = score + 1\n    else:\n        print("Not this time. It is", answer)\n\nprint("Your score:", score, "out of", len(questions))' },
    q: [['Why do we use .lower()?', ['To make the score lower', 'So “Paris” and “paris” both match', 'To print small text'], 1, 'Python sees capital and small letters as different.'],
        ['Where does score = 0 belong?', ['Before the loop', 'Inside the loop', 'After the loop'], 0, 'Inside the loop, the score would go back to 0 for every question.']] }
]},

{ id: 'websites', name: 'Website building', colour: '#8db4ff',
  about: 'Make a web page with HTML and CSS, and watch it change as you type.',
  end: 'You finish with a page about yourself, a shop or a school club.',
  lessons: [
  { t: 'What a web page is made of', h: `
<p>Every web page is a text file. Your browser reads it and draws the page. Two languages do most of the work:</p>
<div class="pair"><p><b>HTML</b>What is on the page: titles, text, pictures, links.</p><p><b>CSS</b>How it looks: colours, sizes, spaces.</p></div>
<p>If a page were a house, HTML would be the walls and doors, and CSS would be the paint.</p>
<h2>Tags</h2>
<p>HTML uses <b>tags</b>. Most come in pairs: one opens, one closes. The closing tag has a <code>/</code>.</p>
${code('<h1>My first page</h1>\n<p>I made this myself.</p>')}
<ul><li><code>&lt;h1&gt;</code> is the main title. Use one on each page.</li><li><code>&lt;p&gt;</code> is a paragraph, a block of text.</li></ul>
<p>The tags do not show on the page. They tell the browser what each piece of text <b>is</b>.</p>`,
    p: { k: 'html', task: 'Change the title and the text. Add a second paragraph. The page below changes as you type.', code: '<h1>My first page</h1>\n<p>I made this myself.</p>' },
    q: [['Which tag closes a paragraph?', ['<p>', '<p/>', '</p>'], 2, 'The slash comes before the letter.'],
        ['What does CSS control?', ['How the page looks', 'The internet speed', 'The words on the page'], 0, 'HTML holds the content. CSS gives it colour, size and space.']] },
  { t: 'Titles, text and lists', h: `
<p>People look over a page before they read it. Titles and lists help them find what they need.</p>
<h2>Titles have levels</h2>
<p><code>&lt;h1&gt;</code> is the biggest, then <code>&lt;h2&gt;</code>, then <code>&lt;h3&gt;</code>. Choose by meaning, not by size: h2 is a part of the page, and h3 is a part inside that.</p>
<h2>Two kinds of list</h2>
${code('<ul>\n  <li>Pens</li>\n  <li>Books</li>\n</ul>\n\n<ol>\n  <li>Wash your hands</li>\n  <li>Mix the dough</li>\n</ol>')}
<ul><li><code>&lt;ul&gt;</code> makes dots. Use it when the order does not matter.</li><li><code>&lt;ol&gt;</code> makes numbers. Use it for steps.</li><li><code>&lt;li&gt;</code> is one item in either list.</li></ul>
<p>To make a word strong, put it inside <code>&lt;strong&gt;</code>. If everything is strong, nothing is, so use it rarely.</p>`,
    p: { k: 'html', task: 'Turn this into your favourite recipe. Add one more ingredient and one more step.', code: '<h1>Lemon water</h1>\n<p>A cold drink for <strong>hot days</strong>.</p>\n\n<h2>You need</h2>\n<ul>\n  <li>1 lemon</li>\n  <li>Cold water</li>\n</ul>\n\n<h2>Steps</h2>\n<ol>\n  <li>Squeeze the lemon.</li>\n  <li>Add the water and stir.</li>\n</ol>' },
    q: [['You are writing steps for a recipe. Which list?', ['<ul>', '<ol>', '<h2>'], 1, 'Steps have an order, so they need numbers.'],
        ['What goes around each item in a list?', ['<li>', '<p>', '<item>'], 0, 'li is short for “list item”.']] },
  { t: 'Links and pictures', h: `
<p>Links turn single pages into a web.</p>
${code('<a href="https://www.wikipedia.org">Read Wikipedia</a>')}
<p><code>href</code> is the address. It is an <b>attribute</b>: extra information inside the opening tag. The words between the tags are what people press. Write “See our prices”, not “click here”.</p>
<p>To link to another page of your own site, write the file name: <code>href="about.html"</code>.</p>
<h2>Pictures</h2>
${code('<img src="shop.jpg" alt="A small shop with a red door">')}
<ul><li><code>src</code> is the file name. Keep the picture in the same folder as your page.</li><li><code>alt</code> describes the picture in words. Blind people hear it read aloud, and everyone sees it if the picture does not load.</li><li><code>&lt;img&gt;</code> has no closing tag.</li></ul>
<p>Use pictures you took yourself, or ones that are free to use. Big photos load slowly and use up people’s data, so make them small first.</p>`,
    p: { k: 'html', task: 'There is no shop.jpg here, so you will see the alt text. Rewrite it to describe your own shop. Then add a third link.', code: '<h1>Khan Tailors</h1>\n<img src="shop.jpg" alt="A small shop with a red door">\n\n<p>\n  <a href="#prices">See our prices</a> |\n  <a href="#place">Find us</a>\n</p>\n\n<h2 id="prices">Prices</h2>\n<p>New zip: 200. New strap: 150.</p>\n\n<h2 id="place">Find us</h2>\n<p>Next to the bakery.</p>' },
    q: [['Why do we write alt text?', ['To make the picture bigger', 'So people who cannot see the picture know what it shows', 'To add a border'], 1, 'It also helps when the picture does not load.'],
        ['Which is the best link text?', ['Click here', 'Link', 'See our prices'], 2, 'It says where the link goes, even when read alone.']] },
  { t: 'Colour and space with CSS', h: `
<p>CSS changes how things look. You choose a tag, then write rules inside curly brackets.</p>
${code('<style>\n  h1 { color: darkgreen; }\n  p  { font-size: 18px; }\n</style>')}
<p>Each rule has a <b>property</b>, a colon, a <b>value</b> and a semicolon. Notice the American spelling: <code>color</code>.</p>
<h2>Rules you will use every day</h2>
<ul><li><code>background: lightyellow;</code> colours the area behind.</li><li><code>padding: 20px;</code> makes space <b>inside</b> the box.</li><li><code>margin: 20px;</code> makes space <b>outside</b> the box.</li><li><code>border-radius: 12px;</code> makes round corners.</li></ul>
<h2>Give things a class</h2>
<p>To style only some things, give them a <b>class</b>. In CSS, write a dot before its name.</p>
${code('<p class="note">Open today</p>\n\n<style>\n  .note { background: gold; }\n</style>')}
<p>Always check that you can read the text easily. Dark on light, or light on dark. Two or three colours are enough for one page.</p>`,
    p: { k: 'html', task: 'Change the colours. Make the padding 40px and see what moves. Then add a second paragraph with the class note.', code: '<style>\n  body { font-family: sans-serif; background: ivory; }\n  h1 { color: darkgreen; }\n  .note {\n    background: gold;\n    padding: 16px;\n    border-radius: 12px;\n  }\n</style>\n\n<h1>Green Garden Club</h1>\n<p>We plant trees every Sunday.</p>\n<p class="note">Next meeting: Sunday at 9 am.</p>' },
    q: [['Which makes space inside a box?', ['margin', 'padding', 'color'], 1, 'Padding is inside, like the soft layer in a parcel. Margin is outside.'],
        ['How do you choose class="note" in CSS?', ['.note', 'note', '#note'], 0, 'A dot means class.']] },
  { t: 'Pages that fit a phone', h: `
<p>Most people will open your page on a phone. A page that fits every screen is called <b>responsive</b>.</p>
<h2>Three things to do every time</h2>
<ol><li>Put this line in the head of your file. It tells phones to use their real width:</li></ol>
${code('<meta name="viewport" content="width=device-width">')}
<ol start="2"><li>Stop pictures from being wider than the screen:</li></ol>
${code('img { max-width: 100%; }')}
<ol start="3"><li>Let boxes sit side by side, and drop down when there is no room:</li></ol>
${code('.row  { display: flex; flex-wrap: wrap; gap: 12px; }\n.card { flex: 1 1 140px; }')}
<p><code>flex</code> puts the boxes in a row. <code>wrap</code> lets them move to the next line. <code>140px</code> is the width each box would like to have.</p>
<h2>Make it easy to press</h2>
<p>Fingers are bigger than a mouse arrow. Give buttons and links enough padding, and keep text at 16px or more.</p>`,
    p: { k: 'html', task: 'Change 140px to 300px and watch the boxes move. Change it back, then add a fourth card.', code: '<style>\n  body { font-family: sans-serif; }\n  .row { display: flex; flex-wrap: wrap; gap: 12px; }\n  .card {\n    flex: 1 1 140px;\n    background: lightskyblue;\n    padding: 16px;\n    border-radius: 12px;\n  }\n</style>\n\n<h1>Our classes</h1>\n<div class="row">\n  <div class="card">Maths<br>Saturday</div>\n  <div class="card">English<br>Sunday</div>\n  <div class="card">Art<br>Monday</div>\n</div>' },
    q: [['What does flex-wrap: wrap do?', ['Lets boxes move to the next line', 'Hides the boxes', 'Makes text bold'], 0, 'When there is no more room, the next box goes below.'],
        ['What does “responsive” mean?', ['The page answers messages', 'The page loads in one second', 'The page fits any screen size'], 2, 'It works on a small phone and on a big computer.']] },
  { t: 'Project: your own page', h: `
<p>Now build a full page: about yourself, a shop you know, or a school club.</p>
<h2>Plan on paper first</h2>
<ul><li>Who will read it?</li><li>What three things do they need to know?</li><li>What should they do next?</li></ul>
<h2>The full file</h2>
<p>A real HTML file has some lines around your content. The browser needs them.</p>
${code('<!DOCTYPE html>\n<html lang="en">\n<head>\n  <meta charset="utf-8">\n  <meta name="viewport" content="width=device-width">\n  <title>Green Garden Club</title>\n</head>\n<body>\n  Your page goes here\n</body>\n</html>')}
<h2>Save it and open it</h2>
<ol><li>Copy your code into a text editor, such as Notepad.</li><li>Save the file as <code>index.html</code>.</li><li>Open the file. It opens in your browser, with no internet.</li></ol>
<h2>Put it online</h2>
<p>When you have internet, a hosting service puts your file on the web. GitHub Pages and Netlify both have free plans. Ask an adult to help you make the account. Do not put your home address, phone number or school timetable on a public page.</p>`,
    p: { k: 'html', task: 'Make this page your own. Change every word, choose your colours and add one more part.', code: '<style>\n  body { font-family: sans-serif; margin: 0; color: #222; }\n  header { background: seagreen; color: white; padding: 32px 20px; }\n  main { padding: 20px; }\n  .row { display: flex; flex-wrap: wrap; gap: 12px; }\n  .card { flex: 1 1 140px; background: honeydew; padding: 16px; border-radius: 12px; }\n</style>\n\n<header>\n  <h1>Green Garden Club</h1>\n  <p>We plant trees every Sunday.</p>\n</header>\n<main>\n  <h2>What we do</h2>\n  <div class="row">\n    <div class="card">Plant trees</div>\n    <div class="card">Grow vegetables</div>\n    <div class="card">Clean the park</div>\n  </div>\n  <h2>Join us</h2>\n  <p>Come to the school gate on Sunday at 9 am.</p>\n</main>' },
    q: [['What should you name the first page of a site?', ['index.html', 'page.txt', 'website.jpg'], 0, 'Web servers look for index.html first.'],
        ['What should you leave off a public page?', ['A title', 'Your home address', 'A list'], 1, 'Anyone in the world can read a public page.']] }
]}
];
