
// ---------- Intermediate and advanced lessons, and the English course ----------
const course_ = id => COURSES.find(c => c.id == id);
COURSES.forEach(c => c.lessons.forEach(l => l.lv = 'Beginner'));
const add = (id, lv, lessons) => course_(id).lessons.push(...lessons.map(l => ({ ...l, lv })));

course_('marketing').about = 'Tell people about a shop, a school event or a good cause, from the first post to a full plan.';
course_('marketing').end = 'You finish with a complete marketing plan.';
course_('automation').end = 'You finish with a program that turns raw data into a finished report.';
course_('python').end = 'You finish with your own student record system.';
course_('websites').end = 'You finish with a full landing page.';

add('marketing', 'Intermediate', [
{ t: 'Build a brand people remember', h: `
<p>A <b>brand</b> is what people feel and remember about you. A logo helps, but the brand is the whole experience: the words, the colours, and how you treat people.</p>
<h2>Four choices to write down</h2>
<ul><li><b>Promise:</b> one thing you always do. “Repairs ready in one day.”</li><li><b>Voice:</b> how you sound. Friendly? Calm? Funny? Choose two words.</li><li><b>Look:</b> two colours and one or two fonts, used every time.</li><li><b>Name:</b> short, easy to say and easy to spell.</li></ul>
<h2>Why the same look matters</h2>
<p>People see you for a second at a time. If each post looks different, they start from zero every time. If each post looks related, they begin to recognise you before they read.</p>
<h2>Position: why you and not another?</h2>
<p>Complete this sentence: “For <i>these people</i>, we are the <i>kind of thing</i> that <i>does this better</i>.” For example: “For students near the school, we are the stationery shop that opens before class.”</p>`,
  p: { k: 'write', task: 'Make a one-page brand guide for your shop or cause.', code: 'Promise:\n\nVoice, in two words:\n\nTwo colours, and why:\n\nFor ___, we are the ___ that ___.\n' },
  q: [['What is a brand?', ['Only the logo', 'What people feel and remember about you', 'The price'], 1, 'The logo is one small part of it.'],
      ['Why use the same colours each time?', ['It is a law', 'It saves battery', 'People learn to recognise you'], 2, 'Repeating a look builds memory.']] },
{ t: 'Plan content for a month', h: `
<p>Posting whenever you have an idea is tiring. A <b>content plan</b> decides in advance, so you can make several posts in one sitting.</p>
<h2>Choose three themes</h2>
<p>For a book club: <b>teach</b> (reading tips), <b>show</b> (photos of meetings), <b>invite</b> (the next date). Repeat them in turn. You will never start with an empty page.</p>
<h2>A useful balance</h2>
<p>Try about four helpful posts for each post that asks for something. It is a starting point, not a law. Watch your numbers and adjust.</p>
<h2>Use one idea many times</h2>
<p>One lesson about saving water can become a short video, a picture with three tips, a question for the group and an article for your website. This is called <b>repurposing</b>.</p>
<h2>Write a brief</h2>
<p>For every post, note: date, channel, audience, theme, hook, call to action, and who makes it. If someone is ill, another person can still finish the job.</p>`,
  p: { k: 'write', task: 'Plan eight posts for four weeks: two a week. Mark each one Teach, Show or Invite.', code: 'Week 1:\n-\n-\nWeek 2:\n-\n-\nWeek 3:\n-\n-\nWeek 4:\n-\n-\n' },
  q: [['What does repurposing mean?', ['Turning one idea into several forms', 'Copying another person', 'Deleting old posts'], 0, 'One good idea can be a video, a picture and an article.'],
      ['Why make a plan for the month?', ['Apps demand it', 'So you are not starting from nothing each day', 'To post 20 times a day'], 1, 'It saves time and keeps your themes in balance.']] },
{ t: 'Search: help people find you', h: `
<p>In chapter 4 you met <b>SEO</b>. Now let us do it properly. A search tool wants to give the most useful page for the words someone typed.</p>
<h2>Start with intent</h2>
<p><b>Intent</b> is what the person really wants. “How to fix a flat tyre” wants steps. “Cycle repair near me” wants a shop. A page that matches the intent has a chance. One that does not match will fail, even with the right words.</p>
<h2>Parts of a page to check</h2>
<ul><li><b>Title:</b> clear, with the main words near the start.</li><li><b>Description:</b> one or two sentences that make someone want to open it.</li><li><b>Headings:</b> each one answers a question.</li><li><b>Pictures:</b> small files, with alt text.</li><li><b>Links:</b> your pages link to each other with clear words.</li><li><b>Speed:</b> it opens quickly on a cheap phone.</li></ul>
<h2>Longer searches are easier to win</h2>
<p>“Shoes” has huge competition. “School shoes for wide feet” has less, and the person knows what they want. These are <b>long-tail</b> searches.</p>
<p>SEO is slow. It can take months. Do not pay anyone who promises first place: nobody can promise that.</p>`,
  p: { k: 'write', task: 'Choose one page idea. Write its title, a description of two sentences, and four headings that answer real questions.', code: 'Search words:\nWhat does the person want?\n\nTitle:\nDescription:\n\nHeading 1:\nHeading 2:\nHeading 3:\nHeading 4:\n' },
  q: [['Someone types “how to tie a tie”. What is the intent?', ['To buy a tie', 'To learn the steps', 'To find a shop'], 1, 'Show clear steps with pictures.'],
      ['A company promises you first place in search. What do you do?', ['Pay quickly', 'Ask for second place', 'Say no'], 2, 'Nobody outside the search company controls the results.']] }]);

add('marketing', 'Advanced', [
{ t: 'Paid ads without wasting money', h: `
<p>With an <b>ad</b>, you pay to reach people. Ads make a good message travel further. They cannot save a bad one. Test a message for free first.</p>
<h2>Words you must know</h2>
<ul><li><b>Impression:</b> the ad was shown once.</li><li><b>CTR</b> (click-through rate): clicks ÷ impressions × 100.</li><li><b>CPC</b> (cost per click): money spent ÷ clicks.</li><li><b>Conversion:</b> someone did what you wanted, such as an order.</li><li><b>CPA</b> (cost per action): money spent ÷ conversions.</li></ul>
<h2>The number that decides</h2>
<p>You spend 1,000 and get 50 clicks and 5 orders. CPC is 20. CPA is 200. If you earn 150 profit on an order, you <b>lose</b> 50 each time, even though 50 clicks sounded nice.</p>
<h2>A safe way to start</h2>
<ol><li>Set a small total limit that you can afford to lose.</li><li>Test two ads that differ in one thing.</li><li>Wait for enough results. Three clicks prove nothing.</li><li>Stop the weaker one. Improve the other.</li></ol>
<p>Ads need an adult’s account and an adult’s payment. Never enter a family card without permission.</p>`,
  p: { k: 'py', task: 'Run this ad calculator. Then find how many orders you need, for the same money, to make a profit.', code: 'spent = 1000\nimpressions = 4000\nclicks = 50\norders = 5\nprofit_per_order = 150\n\nprint("CTR:", clicks / impressions * 100, "%")\nprint("Cost per click:", spent / clicks)\nprint("Cost per order:", spent / orders)\nprint("Result:", orders * profit_per_order - spent)' },
  q: [['You spend 600 and get 3 orders. What is the CPA?', ['200', '1800', '3'], 0, '600 ÷ 3 = 200 for each order.'],
      ['CPA is 200 and profit is 150 on each order. What is happening?', ['You are winning', 'You lose 50 on each order', 'Nothing'], 1, 'You pay more to get the order than you earn from it.']] },
{ t: 'From stranger to loyal friend: the funnel', h: `
<p>Few people buy the first time they see you. They move through stages. Marketers draw it as a <b>funnel</b>, wide at the top and narrow at the bottom.</p>
<ol><li><b>Aware:</b> they learn that you exist.</li><li><b>Interested:</b> they want to know more.</li><li><b>Decide:</b> they compare and choose.</li><li><b>Act:</b> they buy or join.</li><li><b>Stay:</b> they come back and tell friends.</li></ol>
<h2>Find the leak</h2>
<p>1,000 people see a class poster. 100 ask about it. 10 sign up. 9 come. Where should you work? From 100 to 10, you lose 90%. Ask those people why. Perhaps the time is bad, or the form is too long. Fixing that helps more than printing more posters.</p>
<h2>Email and message lists</h2>
<p>A list of people who <b>asked</b> to hear from you is very valuable, because no app stands between you. Follow three rules: get clear permission, make it easy to leave, and send only what you promised. In many countries these rules are law.</p>`,
  p: { k: 'write', task: 'Draw the funnel for your cause. Write one action for each stage, then guess where most people leave and why.', code: 'Aware:\nInterested:\nDecide:\nAct:\nStay:\n\nBiggest leak, and why:\n\nHow I will test my guess:\n' },
  q: [['1,000 see it, 100 ask, 10 join. Where is the bigger problem to solve with those who care?', ['Nowhere', 'More posters', 'Between asking and joining'], 2, 'They were interested already. Something stopped them.'],
      ['Who should be on your message list?', ['People who gave permission', 'Every number you can find', 'Only friends'], 0, 'Permission is respectful, and often required by law.']] },
{ t: 'Final project: a complete marketing plan', h: `
<p>Bring the whole course together in a plan that a real organisation could use. Keep it to two pages. Short plans get read.</p>
<h2>The seven parts</h2>
<ol><li><b>Situation:</b> what is true today, with numbers if you have them.</li><li><b>Goal:</b> specific, countable, with a date.</li><li><b>Audience:</b> one or two personas, based on real talks.</li><li><b>Message:</b> the promise and the proof.</li><li><b>Channels:</b> which ones, and why these.</li><li><b>Calendar and budget:</b> who does what, when, at what cost.</li><li><b>Measure:</b> what you will count, how often, and what you will do if it is low.</li></ol>
<h2>A strong goal</h2>
<p>“40 students finish the Python beginner lessons by 30 April.” You can count it, it has a date, and it matters more than likes.</p>
<h2>Check your ethics</h2>
<ul><li>Every claim is true and you can prove it.</li><li>Reviews are from real people who agreed.</li><li>You collect only the personal details that you need.</li><li>You would be happy for your grandmother to receive it.</li></ul>`,
  p: { k: 'write', task: 'Write your plan. Then present it to someone in three minutes and write down their questions.', code: '1. Situation:\n\n2. Goal, with a number and a date:\n\n3. Audience:\n\n4. Message and proof:\n\n5. Channels, and why:\n\n6. Calendar and budget:\n\n7. What I will measure, and what I do if it is low:\n' },
  q: [['Which goal is strongest?', ['Get more likes', '40 students finish by 30 April', 'Be the best NGO'], 1, 'It has a number, a date and real meaning.'],
      ['Is it fine to write a review yourself and sign it with another name?', ['Yes, if it is short', 'Yes, once', 'No'], 2, 'That is a fake review. It is dishonest, and in many places against the law.']] }]);

add('automation', 'Intermediate', [
{ t: 'Clean up messy data', h: `
<p>Automations break when data is messy. One person writes “Lahore”, another “ lahore ”, a third “LAHORE”. To a computer these are three different cities.</p>
<h2>Four common problems</h2>
<ul><li><b>Extra spaces:</b> fix with <code>.strip()</code>.</li><li><b>Capital letters:</b> fix with <code>.title()</code> or <code>.lower()</code>.</li><li><b>Doubles:</b> the same person twice.</li><li><b>Gaps:</b> nothing was written.</li></ul>
<h2>Clean first, then use</h2>
<p>Good automations work in three stages: <b>input</b> (get the data), <b>process</b> (clean and calculate), <b>output</b> (show, save or send). Keep the stages apart. When something goes wrong, you will know which stage to check.</p>
<p>Never change your only copy of the data. Save the original first.</p>
<h2>In a spreadsheet</h2>
<p><code>=TRIM(A2)</code> removes extra spaces, and <code>=PROPER(A2)</code> makes the first letters capital. “Remove duplicates” is in the Data menu.</p>`,
  p: { k: 'py', task: 'Run it. Add “ KARACHI” and “karachi” to the list. Does the result show Karachi once?', code: 'raw = ["Lahore", " lahore ", "MULTAN", "", "Multan"]\n\nclean = []\nfor city in raw:\n    city = city.strip().title()\n    if city != "" and city not in clean:\n        clean.append(city)\n\nprint("Before:", len(raw), raw)\nprint("After:", len(clean), clean)' },
  q: [['What does .strip() do?', ['Removes spaces at the start and end', 'Deletes the word', 'Makes it capital'], 0, 'It turns “ lahore ” into “lahore”.'],
      ['What is the right order?', ['Output, input, process', 'Process, output, input', 'Input, process, output'], 2, 'Get it, work on it, then show it.']] },
{ t: 'Count and group with a dictionary', h: `
<p>A teacher has votes for a class trip. Counting by hand is slow. A Python <b>dictionary</b> stores pairs: a <b>key</b> and its <b>value</b>, like a word and its meaning.</p>
${code(`
votes = {"museum": 4, "park": 7}
print(votes["park"])
votes["zoo"] = 2
`)}
<h2>The counting pattern</h2>
<ol><li>Start with an empty dictionary.</li><li>For each vote, look for its key.</li><li>Use <code>.get(key, 0)</code>, which gives 0 if the key is new.</li><li>Add 1.</li></ol>
<p>This one pattern can count votes, sales by product, or attendance by day.</p>
<h2>The same thing in a spreadsheet</h2>
<p><code>=COUNTIF(A2:A100,"park")</code> counts the cells with “park”. <code>=SUMIF(A2:A100,"Pen",B2:B100)</code> adds the numbers in B where A says “Pen”. A <b>pivot table</b> does this for every item at once.</p>`,
  p: { k: 'py', task: 'Run it, then add six more votes. Can you also print the total number of votes?', code: 'votes = ["park", "zoo", "park", "museum", "park", "zoo"]\n\ncount = {}\nfor v in votes:\n    count[v] = count.get(v, 0) + 1\n\nfor place in sorted(count):\n    print(place, "#" * count[place], count[place])\n\nwinner = max(count, key=count.get)\nprint("Winner:", winner)' },
  q: [['What does count.get("zoo", 0) give if zoo is not there yet?', ['An error', '0', 'zoo'], 1, 'The second value is used when the key is missing.'],
      ['Which spreadsheet formula counts how often “park” appears?', ['=COUNTIF(A2:A100,"park")', '=SUM(park)', '=MAX(A2:A100)'], 0, 'COUNTIF counts cells that match.']] },
{ t: 'Plan for things that go wrong', h: `
<p>An automation often runs when nobody is watching. So it must handle surprises by itself.</p>
<h2>Try, and catch the problem</h2>
${code(`
try:
    price = int("twelve")
except ValueError:
    print("That is not a number")
`)}
<p>Python tries the first part. If it fails, it runs the <code>except</code> part and carries on. Without this, one bad row would stop the whole job.</p>
<h2>Never hide a problem</h2>
<p>Skipping bad data silently is dangerous. Always count and report it: “48 done, 2 need a person.” That small report is called a <b>log</b>.</p>
<h2>Before you let it run alone</h2>
<ul><li>Test with normal, empty and strange data.</li><li>Do a <b>dry run</b>: show what it would do, without doing it.</li><li>Make sure that running it twice does not send everything twice.</li><li>Know how to stop it.</li></ul>`,
  p: { k: 'py', task: 'Run it. Then add the values "", "-5" and "300". Make the program refuse prices below 0.', code: 'rows = ["120", "45", "twelve", "80"]\n\ntotal = 0\nproblems = []\nfor row in rows:\n    try:\n        total = total + int(row)\n    except ValueError:\n        problems.append(row)\n\nprint("Total:", total)\nprint("Need a person to check:", problems)' },
  q: [['What is a dry run?', ['Running on a hot day', 'Running without a test', 'Showing what would happen without doing it'], 2, 'You can check the plan before anything real happens.'],
      ['One row is bad. What should a good automation do?', ['Stop everything', 'Do the rest and report the bad one', 'Hide it'], 1, 'The job gets done, and a person hears about the problem.']] }]);

add('automation', 'Advanced', [
{ t: 'Connect apps: triggers, webhooks and APIs', h: `
<p>Real automations join different apps: a form is filled in, a row is added to a sheet, and a message is sent. How do apps talk?</p>
<h2>API: a waiter for apps</h2>
<p>In a restaurant you do not walk into the kitchen. You give the waiter an order from the menu and get food back. An <b>API</b> is the waiter. Your program sends a <b>request</b>, and the other app sends a <b>response</b>.</p>
<h2>Polling or webhook?</h2>
<div class="pair"><p><b>Polling</b>You ask every five minutes, “Is there anything new?” Simple, but wasteful.</p><p><b>Webhook</b>The other app calls you when something happens. Fast, with no wasted questions.</p></div>
<h2>JSON: the shape of the data</h2>
<p>Apps often reply in <b>JSON</b>. It looks almost the same as Python dictionaries and lists, so you can read it already.</p>
<h2>Keys are secrets</h2>
<p>An <b>API key</b> is a password for programs. Never put one in a public page, a screenshot or a chat. If it leaks, cancel it and make a new one.</p>
<p>Tools such as Zapier, Make and n8n let you connect apps by drawing the steps. The ideas are the same. They need internet, and some features cost money.</p>`,
  p: { k: 'py', task: 'This is a reply like the ones an API sends. Print the name and city of every student who is active.', code: 'reply = {\n    "status": "ok",\n    "students": [\n        {"name": "Hira", "city": "Multan", "active": True},\n        {"name": "Omar", "city": "Lahore", "active": False},\n        {"name": "Zara", "city": "Quetta", "active": True},\n    ],\n}\n\nif reply["status"] == "ok":\n    for s in reply["students"]:\n        print(s["name"])' },
  q: [['What is a webhook?', ['An app calls you when something happens', 'Asking every five minutes', 'A kind of virus'], 0, 'No repeated asking is needed.'],
      ['Your API key appeared in a public photo. What now?', ['Nothing', 'Cancel it and make a new one', 'Delete the photo only'], 1, 'Someone may have copied it already.']] },
{ t: 'Design a full workflow', h: `
<p>Before you build something big, draw it. A <b>workflow</b> shows each step, each choice and each person.</p>
<h2>Example: lending laptops</h2>
<ol><li><b>Trigger:</b> a student sends a request.</li><li><b>Check:</b> is there a free laptop? If not, add to the waiting list.</li><li><b>Approve:</b> a teacher says yes or no. A person decides.</li><li><b>Record:</b> save the name, laptop and return date.</li><li><b>Remind:</b> one day before the date.</li><li><b>Close:</b> the laptop returns, and the next person is told.</li></ol>
<h2>Is it worth it?</h2>
<p>Compare the time to build with the time saved.</p>
<p class="big">10 minutes × 5 times a week = 50 minutes saved each week</p>
<p>If it takes 5 hours to build, it pays for itself after 6 weeks. If you do the job once a year, just do it by hand.</p>
<h2>Be fair to people</h2>
<p>A rule can be fast and still be unfair. Before you automate a decision about a person, ask: who could be hurt by a mistake, how would they know, and whom can they ask? Keep a human for decisions that matter.</p>`,
  p: { k: 'write', task: 'Design a workflow for something at your school or shop. Mark the step where a person must decide.', code: 'Trigger:\nStep 1:\nStep 2:\nIf ___ then ___, else ___\nA person decides:\nRecord:\nFinish:\n\nTime saved each week:\nTime to build:\nWorth it?\n' },
  q: [['A job takes 10 minutes, 6 times a week. How much time could you save each week?', ['16 minutes', '10 minutes', '1 hour'], 2, '10 × 6 = 60 minutes.'],
      ['Which step should stay with a person?', ['Adding numbers', 'Deciding if a student must leave the school', 'Sending a date reminder'], 1, 'It changes someone’s life, so a person must decide and explain.']] },
{ t: 'Final project: an automatic report', h: `
<p>A small shop writes down each sale. Every evening the owner spends an hour making a report. You will build a program that makes it in a second.</p>
<h2>What the report must show</h2>
<ul><li>Total money for the day</li><li>Money for each product, with the best first</li><li>Rows that a person must check</li></ul>
<h2>How the program is built</h2>
<p>It has three functions, one for each stage: <code>read</code> cleans the data, <code>group</code> adds it up and <code>report</code> prints it. Small functions are easy to test and to use again.</p>
<p><code>line.split(",")</code> cuts a line of text at each comma. This is how <b>CSV</b> files work, and almost every spreadsheet can save as CSV.</p>
<h2>Make it real</h2>
<p>On a computer with Python, you can read a real file with <code>open("sales.csv")</code>, and ask the computer to run the program each evening: Task Scheduler on Windows, or cron on Linux and Mac.</p>`,
  p: { k: 'py', task: 'Run it. Then: add five sales, print the number of items sold, and show each product’s share of the total in %.', code: 'data = """pen, 10, 30\nbag, 1, 900\nnotebook, 4, 120\npen, 5, 30\nbag, two, 900"""\n\ndef read(text):\n    good, bad = [], []\n    for line in text.split("\\n"):\n        try:\n            name, number, price = line.split(",")\n            good.append((name.strip(), int(number), int(price)))\n        except ValueError:\n            bad.append(line)\n    return good, bad\n\ndef group(rows):\n    totals = {}\n    for name, number, price in rows:\n        totals[name] = totals.get(name, 0) + number * price\n    return totals\n\ndef report(totals, bad):\n    print("DAILY REPORT")\n    for name in sorted(totals, key=totals.get, reverse=True):\n        print("-", name, totals[name])\n    print("Total:", sum(totals.values()))\n    print("Check by hand:", bad)\n\nrows, bad = read(data)\nreport(group(rows), bad)' },
  q: [['What does "pen,10,30".split(",") give?', ['["pen", "10", "30"]', '"pen1030"', '40'], 0, 'It cuts the text at each comma and makes a list.'],
      ['Why is “bag, two, 900” in the bad list?', ['Bags are not allowed', '“two” is not a number that int can read', 'It is too long'], 1, 'int("two") fails, so a person must check that row.']] }]);

add('python', 'Intermediate', [
{ t: 'Dictionaries: look things up', h: `
<p>A list finds things by position. A <b>dictionary</b> finds them by name. It stores pairs: <b>key</b> and <b>value</b>.</p>
${code(`
student = {"name": "Hira", "age": 13}
print(student["name"])
student["city"] = "Multan"
student["age"] = 14
`)}
<p>A new key adds a pair. A key that is already there changes its value.</p>
<h2>Ask safely</h2>
<p><code>student["phone"]</code> gives an error if there is no phone. <code>student.get("phone", "none")</code> gives “none” instead. You can also ask <code>if "phone" in student:</code>.</p>
<h2>Go through all pairs</h2>
${code(`
for key, value in student.items():
    print(key, "is", value)
`)}
<h2>Join them</h2>
<p>A list of dictionaries can hold a whole class: one dictionary for each student. Most real data has this shape.</p>`,
  p: { k: 'py', task: 'Run the translator with “book” and “tree”. Add five words in a language you know.', code: 'words = {"book": "kitab", "water": "pani", "friend": "dost"}\n\nword = input("English word: ").strip().lower()\nif word in words:\n    print(word, "=", words[word])\nelse:\n    print("I do not know that word yet.")\n\nprint("I know", len(words), "words.")' },
  q: [['d = {"a": 1}. What does d["a"] = 5 do?', ['Adds a second "a"', 'Gives an error', 'Changes the value to 5'], 2, 'Each key appears only once.'],
      ['Which one is safe when the key may be missing?', ['d["x"]', 'd.get("x", 0)', 'd(x)'], 1, 'get gives your spare value instead of an error.']] },
{ t: 'Work with text', h: `
<p>Much of programming is working with text. A string acts like a list of letters.</p>
${code(`
word = "python"
print(word[0])
print(word[-1])
print(word[0:3])
print(word[::-1])
`)}
<p>This prints <code>p</code>, <code>n</code>, <code>pyt</code> and <code>nohtyp</code>. A <b>slice</b> <code>[0:3]</code> starts at 0 and stops before 3. The last one goes backwards.</p>
<h2>Put values inside text</h2>
${code(`
name = "Omar"
score = 8.456
print(f"{name} scored {score:.1f}")
`)}
<p>This is an <b>f-string</b>. Put an <code>f</code> before the quote mark and a variable in curly brackets. <code>:.1f</code> means one number after the point, so you see 8.5.</p>
<h2>Useful tools</h2>
<ul><li><code>text.split()</code> cuts text into a list of words.</li><li><code>" ".join(words)</code> joins a list back into text.</li><li><code>text.replace("a", "b")</code> changes letters.</li><li><code>text.count("a")</code> counts.</li></ul>
<p>Strings never change. These tools make a <b>new</b> string, so save it: <code>text = text.replace(...)</code>.</p>`,
  p: { k: 'py', task: 'Try “level”, “hello” and “Race car”. Then print the longest word in a sentence that the user types.', code: 'text = input("Type a word: ")\n\nclean = text.lower().replace(" ", "")\nif clean == clean[::-1]:\n    print(f"{text} is the same backwards!")\nelse:\n    print(f"Backwards it is {clean[::-1]}")\n\nvowels = 0\nfor letter in clean:\n    if letter in "aeiou":\n        vowels += 1\nprint(f"It has {len(clean)} letters and {vowels} vowels.")' },
  q: [['What is "python"[0:2]?', ['py', 'pyt', 'yt'], 0, 'It stops before position 2.'],
      ['Which line puts the value of name into the text?', ['"Hi {name}"', 'f"Hi {name}"', '"Hi + name"'], 1, 'The f before the quote mark makes it work.']] },
{ t: 'Errors, modules and random numbers', h: `
<p>Good programs do not crash when someone types a wrong thing.</p>
${code(`
try:
    age = int(input("Age? "))
except ValueError:
    print("Please type a number.")
`)}
<h2>Three kinds of mistake</h2>
<ul><li><b>Syntax error:</b> Python cannot read it. A missing bracket, for example.</li><li><b>Runtime error:</b> it starts and then fails, like dividing by 0.</li><li><b>Logic error:</b> it runs, but the answer is wrong. This is the hardest, because Python cannot warn you. Print values along the way to find it.</li></ul>
<h2>Modules: use other people’s tools</h2>
<p>A <b>module</b> is a box of ready functions. Bring it in with <code>import</code>.</p>
${code(`
import random
import math
print(random.randint(1, 6))
print(random.choice(["red", "blue"]))
print(math.sqrt(81))
`)}
<p><code>randint(1, 6)</code> can give 6 as well. It is different from <code>range</code>.</p>
<p><code>break</code> leaves a loop at once. <code>while True</code> with <code>break</code> is common in games.</p>`,
  p: { k: 'py', task: 'Play it. Then let the player have only six tries, and tell them the answer if they lose.', code: 'import random\n\nsecret = random.randint(1, 50)\ntries = 0\n\nwhile True:\n    try:\n        guess = int(input("Guess 1 to 50: "))\n    except ValueError:\n        print("Numbers only, please.")\n        continue\n    tries += 1\n    if guess < secret:\n        print("Higher")\n    elif guess > secret:\n        print("Lower")\n    else:\n        print(f"Yes! You needed {tries} tries.")\n        break' },
  q: [['The program runs, but the average is wrong. What kind of mistake is it?', ['Syntax error', 'Logic error', 'Runtime error'], 1, 'Python cannot see that your idea was wrong.'],
      ['Can random.randint(1, 6) give 6?', ['Yes', 'No', 'Only sometimes on Mondays'], 0, 'Both ends are included, like a real dice.']] }]);

add('python', 'Advanced', [
{ t: 'Think faster: searching and sorting', h: `
<p>An <b>algorithm</b> is a way to solve a problem. Two can give the same answer, but one may be far faster.</p>
<h2>Find a number in a sorted list</h2>
<div class="pair"><p><b>Linear search</b>Look at each item from the start. 1,000 items may need 1,000 looks.</p><p><b>Binary search</b>Look in the middle, then throw away half. 1,000 items need at most 10 looks.</p></div>
<p>You use binary search when you open a dictionary in the middle to find a word. It works only if the list is <b>sorted</b>.</p>
<h2>Big O: how the work grows</h2>
<p>Linear search is <b>O(n)</b>: double the items, double the work. Binary search is <b>O(log n)</b>: double the items, one extra look. Two loops, one inside the other, are often <b>O(n²)</b>: double the items, four times the work.</p>
<h2>Sorting in Python</h2>
<p><code>sorted(marks)</code> makes a new sorted list. <code>sorted(marks, reverse=True)</code> puts the biggest first. <code>key=len</code> sorts words by length.</p>
<h2>Short lists in one line</h2>
<p>A <b>list comprehension</b> builds a list: <code>[n * n for n in range(5)]</code> gives <code>[0, 1, 4, 9, 16]</code>. Add a test at the end: <code>[n for n in marks if n >= 50]</code>.</p>`,
  p: { k: 'py', task: 'Run it. Change the target to 1 and to 1000. Then change the list to 100,000 numbers. How many more looks does each way need?', code: 'numbers = list(range(1, 1001))\ntarget = 777\n\ndef linear(items, target):\n    looks = 0\n    for item in items:\n        looks += 1\n        if item == target:\n            return looks\n    return looks\n\ndef binary(items, target):\n    low, high, looks = 0, len(items) - 1, 0\n    while low <= high:\n        looks += 1\n        middle = (low + high) // 2\n        if items[middle] == target:\n            return looks\n        if items[middle] < target:\n            low = middle + 1\n        else:\n            high = middle - 1\n    return looks\n\nprint("Linear:", linear(numbers, target), "looks")\nprint("Binary:", binary(numbers, target), "looks")' },
  q: [['What does binary search need?', ['Fast internet', 'A sorted list', 'Exactly 1,000 items'], 1, 'Without order, you cannot know which half to throw away.'],
      ['What is [n * 2 for n in [1, 2, 3]]?', ['[1, 2, 3, 2]', '12', '[2, 4, 6]'], 2, 'Each item is doubled.']] },
{ t: 'Classes and objects', h: `
<p>A <b>class</b> is a plan for making things. An <b>object</b> is one thing made from the plan. The plan of a house is not a house, but you can build many houses from it.</p>
${code(`
class Dog:
    def __init__(self, name):
        self.name = name

    def bark(self):
        print(self.name, "says woof")

a = Dog("Moti")
a.bark()
`)}
<ul><li><code>__init__</code> runs when you make an object. It sets the starting values.</li><li><code>self</code> means “this object”.</li><li><code>self.name</code> is an <b>attribute</b>: data the object keeps.</li><li><code>bark</code> is a <b>method</b>: something the object can do.</li></ul>
<h2>Why use a class?</h2>
<p>It keeps data and the rules for that data together. In the bank account below, money can leave only through <code>take</code>, and <code>take</code> checks the balance. One rule, in one place.</p>
<h2>Inheritance</h2>
<p>A class can grow from another: <code>class SavingsAccount(Account):</code> gets everything <code>Account</code> has, and you add only what is new.</p>
<p>Do not use a class for everything. If a function is enough, use a function.</p>`,
  p: { k: 'py', task: 'Run it. Add a method called show that prints the owner and the balance. Then refuse to add an amount below 0.', code: 'class Account:\n    def __init__(self, owner, balance=0):\n        self.owner = owner\n        self.balance = balance\n\n    def add(self, amount):\n        self.balance += amount\n\n    def take(self, amount):\n        if amount > self.balance:\n            print("Not enough money")\n        else:\n            self.balance -= amount\n\nclass SavingsAccount(Account):\n    def add_interest(self, percent):\n        self.add(self.balance * percent / 100)\n\na = SavingsAccount("Hira", 500)\na.take(700)\na.take(100)\na.add_interest(5)\nprint(a.owner, a.balance)' },
  q: [['What does self mean?', ['The programmer', 'This object', 'The class file'], 1, 'Each object uses self for its own data.'],
      ['When does __init__ run?', ['When you make an object', 'When the program ends', 'Only if you call it by name'], 0, 'Dog("Moti") runs it for you.']] },
{ t: 'Final project: a student record system', h: `
<p>You will build a program with a menu that stores students and their marks. It uses classes, dictionaries, functions, loops and error handling.</p>
<h2>How to build something bigger</h2>
<ol><li>Write what the user can do: add, show, find the best, quit.</li><li>Choose how to store the data.</li><li>Build the smallest version that works.</li><li>Test it. Then add <b>one</b> thing and test again.</li></ol>
<h2>Test with code</h2>
<p><code>assert</code> checks that something is true, and stops with an error if it is not. Professional programmers write tests like this so that old parts keep working when they add new ones.</p>
${code(`
assert average([50, 70]) == 60
assert average([]) == 0
`)}
<p>The second test is an <b>edge case</b>: an empty list. Without care, it would divide by zero.</p>
<h2>Where to go next</h2>
<p>On a computer, learn to save data with <code>open()</code> and the <code>json</code> module. Then choose a road: <b>websites</b> with Flask or Django, <b>data</b> with pandas, or <b>games</b> with Pygame. Pick a problem in your own life and solve it. That teaches more than any course.</p>`,
  p: { k: 'py', task: 'Use the menu. Then add: 1) an option to delete a student, 2) a check that marks are between 0 and 100.', code: 'class Book:\n    def __init__(self):\n        self.students = {}\n\n    def add(self, name, mark):\n        self.students.setdefault(name, []).append(mark)\n\n    def average(self, name):\n        marks = self.students.get(name, [])\n        return sum(marks) / len(marks) if marks else 0\n\n    def best(self):\n        return max(self.students, key=self.average)\n\n# A small test\ntest = Book()\ntest.add("A", 50)\ntest.add("A", 70)\nassert test.average("A") == 60\nassert test.average("nobody") == 0\n\nbook = Book()\nwhile True:\n    choice = input("add, show, best or quit? ").strip().lower()\n    if choice == "quit":\n        print("Goodbye!")\n        break\n    elif choice == "add":\n        name = input("Name: ").strip().title()\n        try:\n            book.add(name, int(input("Mark: ")))\n        except ValueError:\n            print("The mark must be a number.")\n    elif choice == "show":\n        for name in book.students:\n            print(f"{name}: {book.average(name):.1f}")\n    elif choice == "best" and book.students:\n        print("Best:", book.best())\n    else:\n        print("I cannot do that now.")' },
  q: [['What is an edge case?', ['The last line of a file', 'A broken computer', 'An unusual input, such as an empty list'], 2, 'Strange inputs are where bugs like to hide.'],
      ['What is the best way to build a big program?', ['Write everything, then test once', 'Add one small thing and test, again and again', 'Never test'], 1, 'If it breaks, you know the last change did it.']] }]);

add('websites', 'Intermediate', [
{ t: 'Meaningful pages and forms', h: `
<p>Use tags that say what each part is. This is <b>semantic HTML</b>. It helps screen readers, search tools and other programmers.</p>
<ul><li><code>&lt;header&gt;</code> the top, <code>&lt;nav&gt;</code> the main links, <code>&lt;main&gt;</code> the main content</li><li><code>&lt;section&gt;</code> one part, <code>&lt;footer&gt;</code> the end</li><li><code>&lt;button&gt;</code> does something, <code>&lt;a&gt;</code> goes somewhere</li></ul>
<h2>Forms collect information</h2>
${code('<label for="name">Your name</label>\n<input id="name" type="text" required>')}
<ul><li>Every input needs a <b>label</b>. The <code>for</code> matches the <code>id</code>.</li><li><code>type="email"</code> and <code>type="number"</code> show the right keyboard on a phone.</li><li><code>required</code> means it cannot be empty.</li></ul>
<h2>Where does the form go?</h2>
<p>HTML can show a form, but it cannot keep the answers. For that you need a server or a form service. Ask only for what you need: every extra question makes people leave, and personal data must be kept safe.</p>`,
  p: { k: 'html', task: 'Add a number box for the class, with its own label. Try removing one label and press the text: what stopped working?', code: '<style>\n  body { font-family: sans-serif; padding: 12px; }\n  label { display: block; margin-top: 14px; font-weight: bold; }\n  input, select, button { font-size: 16px; padding: 10px; width: 100%; box-sizing: border-box; }\n  button { margin-top: 18px; background: seagreen; color: white; border: 0; border-radius: 8px; }\n</style>\n\n<main>\n  <h1>Join the book club</h1>\n  <form>\n    <label for="name">First name</label>\n    <input id="name" type="text" required>\n\n    <label for="day">Best day</label>\n    <select id="day">\n      <option>Saturday</option>\n      <option>Sunday</option>\n    </select>\n\n    <button>Join</button>\n  </form>\n</main>' },
  q: [['What connects a label to its input?', ['The same colour', 'for and id with the same value', 'They are close together'], 1, 'Pressing the label then selects the input.'],
      ['Which tag should go to another page?', ['<a>', '<button>', '<main>'], 0, 'Links go somewhere. Buttons do something.']] },
{ t: 'Layouts with CSS Grid', h: `
<p>Flex is good for one row or one column. <b>Grid</b> controls rows and columns together.</p>
${code('.gallery {\n  display: grid;\n  grid-template-columns: 1fr 1fr 1fr;\n  gap: 12px;\n}')}
<p><code>1fr</code> means one share of the free space. <code>2fr 1fr</code> makes the first column twice as wide.</p>
<h2>A grid that changes by itself</h2>
${code('grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));')}
<p>Read it slowly: make as many columns as fit, each at least 140px, and share the space that is left. No extra code for phones is needed.</p>
<h2>Media queries</h2>
<p>Sometimes you want a different design on a wide screen:</p>
${code('@media (min-width: 700px) {\n  main { display: grid; grid-template-columns: 2fr 1fr; }\n}')}
<p>Design for the phone first, then add rules for bigger screens. This is <b>mobile first</b>.</p>
<h2>Reuse your colours</h2>
<p>CSS <b>variables</b> keep a value in one place: <code>:root { --main: teal; }</code> and then <code>color: var(--main);</code>. Change it once, and it changes everywhere.</p>`,
  p: { k: 'html', task: 'Change --main to another colour. Then make the first card two columns wide with grid-column: span 2.', code: '<style>\n  :root { --main: teal; }\n  body { font-family: sans-serif; padding: 8px; }\n  h1 { color: var(--main); }\n  .grid {\n    display: grid;\n    grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));\n    gap: 12px;\n  }\n  .grid div {\n    background: var(--main);\n    color: white;\n    padding: 28px 12px;\n    border-radius: 12px;\n    text-align: center;\n  }\n  .first { }\n</style>\n\n<h1>Our week</h1>\n<div class="grid">\n  <div class="first">Reading</div>\n  <div>Maths</div>\n  <div>Art</div>\n  <div>Science</div>\n  <div>Sport</div>\n</div>' },
  q: [['What does 1fr mean?', ['1 pixel', 'One frame', 'One share of the free space'], 2, 'Columns of 1fr 1fr are equal.'],
      ['What does mobile first mean?', ['Design for the phone, then add rules for wide screens', 'Only phones can open it', 'Make an app first'], 0, 'Small screens force you to choose what matters.']] },
{ t: 'Wake it up: JavaScript', h: `
<p>HTML is the content and CSS is the look. <b>JavaScript</b> is the behaviour: what happens when someone presses, types or waits.</p>
<h2>Three steps, every time</h2>
${code(`
const button = document.querySelector("button");
const text = document.querySelector("p");
let count = 0;

button.addEventListener("click", () => {
  count = count + 1;
  text.textContent = "Pressed " + count + " times";
});
`)}
<ol><li><b>Find</b> the part of the page with <code>querySelector</code>.</li><li><b>Listen</b> for something with <code>addEventListener</code>.</li><li><b>Change</b> the page, for example with <code>textContent</code>.</li></ol>
<h2>If you know Python</h2>
<ul><li><code>let x = 5</code> can change later. <code>const x = 5</code> cannot be given a new value.</li><li>Blocks use curly brackets <code>{ }</code>, not spaces.</li><li>Use <code>===</code> to ask if two things are equal.</li></ul>
<p>Put your code inside a <code>script</code> tag just before the end of the body, so the page exists before the code looks for it.</p>
<p>For safety, the box on this page does not run JavaScript. Below you can do something similar with HTML alone. To try the code above, save it in your own <code>index.html</code> file.</p>`,
  p: { k: 'html', task: 'The details tag opens and closes without JavaScript. Add two more questions and answers about your club or shop.', code: '<style>\n  body { font-family: sans-serif; padding: 8px; }\n  details { background: honeydew; padding: 14px; border-radius: 10px; margin: 10px 0; }\n  summary { font-weight: bold; cursor: pointer; }\n</style>\n\n<h1>Questions</h1>\n<details open>\n  <summary>When do you meet?</summary>\n  <p>Every Sunday at 9 am.</p>\n</details>\n<details>\n  <summary>What should I bring?</summary>\n  <p>Gloves and a bottle of water.</p>\n</details>' },
  q: [['Which language controls what happens when you press a button?', ['HTML', 'JavaScript', 'CSS'], 1, 'JavaScript is the behaviour of the page.'],
      ['What does querySelector do?', ['Finds a part of the page', 'Deletes the page', 'Changes the colour'], 0, 'It uses the same names as CSS, such as "button" or ".note".']] }]);

add('websites', 'Advanced', [
{ t: 'Pages everyone can use', h: `
<p><b>Accessibility</b> means that people with different abilities can use your site: people who are blind, cannot use a mouse, are colour-blind, or have an old phone in bright sunlight. It makes the site better for everyone.</p>
<h2>Check these on every page</h2>
<ul><li><b>Keyboard:</b> press Tab. Can you reach every link and button, and see where you are?</li><li><b>Contrast:</b> normal text needs at least 4.5 to 1 against its background. This is from the WCAG standard.</li><li><b>Not only colour:</b> “fields in red are wrong” fails for some people. Add words.</li><li><b>Alt text</b> on pictures that carry meaning. Use <code>alt=""</code> for pure decoration.</li><li><b>Headings</b> in order, with no missing level.</li><li><b>Language:</b> <code>&lt;html lang="en"&gt;</code>, so a screen reader uses the right voice.</li></ul>
<h2>Fast pages are fair pages</h2>
<p>Many people pay for each megabyte. A photo from a phone can be 4 MB. Resized to the width you need and saved as JPEG or WebP, it is often under 200 KB. Use few fonts, few scripts and no video that plays by itself.</p>`,
  p: { k: 'html', task: 'This page has at least four problems. Find and fix them.', code: '<style>\n  body { font-family: sans-serif; padding: 12px; }\n  .info { color: lightgray; }\n  .btn { background: gold; padding: 4px; font-size: 11px; }\n</style>\n\n<h1>Free eye test</h1>\n<h4>On Saturday</h4>\n<img src="doctor.jpg">\n<p class="info">Bring your old glasses. Children come with a parent.</p>\n<div class="btn">Click here</div>',
       ans: 'Problems: the grey text is too pale. The heading jumps from h1 to h4 (use h2). The picture has no alt text. The button is a div, so the keyboard cannot reach it (use button or a). Its text is tiny and “Click here” does not say what it does.' },
  q: [['What contrast does normal text need, at least?', ['1 to 1', '4.5 to 1', '100 to 1'], 1, 'It is the WCAG AA level for normal text.'],
      ['A picture is only decoration. What do you write?', ['alt=""', 'alt="picture"', 'No img tag is allowed'], 0, 'An empty alt tells a screen reader to skip it.']] },
{ t: 'Publish, and keep it safe', h: `
<h2>What happens when someone opens your site</h2>
<ol><li>They type a name, such as example.org. This is a <b>domain</b>.</li><li><b>DNS</b>, the internet’s phone book, turns the name into a number.</li><li>The browser asks the <b>server</b> at that number for the page.</li><li>The server sends the files, and the browser draws them.</li></ol>
<p>A <b>host</b> gives you space on a server. You pay for a domain each year. Simple sites can be hosted for free.</p>
<h2>Version control with Git</h2>
<p><b>Git</b> remembers every version of your work. A <b>commit</b> is a saved point with a message. If you break something, you go back. <b>GitHub</b> keeps a copy online and lets a team work together.</p>
${code('git init\ngit add index.html\ngit commit -m "Add home page"')}
<h2>Safety</h2>
<ul><li>Use <b>https</b>. It hides the data on its way between browser and server.</li><li>Use long, different passwords and two-step login.</li><li>Never write a password or an API key in HTML or JavaScript. Everybody can read that code.</li><li>Never trust what people type into a form. A server must check it again.</li></ul>`,
  p: { k: 'write', task: 'Write a launch checklist for your site with at least eight checks. Test the site on another person’s phone.', code: '1. Every link works\n2.\n3.\n4.\n5.\n6.\n7.\n8.\n' },
  q: [['What does DNS do?', ['Draws the page', 'Turns a site’s name into a number', 'Keeps passwords'], 1, 'It is like a phone book for the internet.'],
      ['Where can you safely write a secret key?', ['In JavaScript on the page', 'In an HTML comment', 'Not in the page at all'], 2, 'Anyone can open and read the page’s code.']] },
{ t: 'Final project: a landing page', h: `
<p>A <b>landing page</b> has one goal: one thing you want the visitor to do. You will build one for a real shop, club or cause.</p>
<h2>The order that works</h2>
<ol><li><b>First screen:</b> what it is, who it is for, and one button.</li><li><b>Benefits:</b> three reasons, in the visitor’s words.</li><li><b>Proof:</b> real photos, real numbers, or real words from people who agreed.</li><li><b>Questions:</b> the three things people always ask.</li><li><b>Action:</b> the same button again, with place and time.</li></ol>
<h2>Design like a professional</h2>
<ul><li>One main colour, one accent, and a lot of space.</li><li>Body text of 16px or more, with lines under 70 letters long.</li><li>Every space from the same small set: 8, 16, 24, 48.</li></ul>
<h2>Test with a real person</h2>
<p>Give your phone to someone and say nothing. After five seconds, take it back and ask: “What is it? What can you do there?” If they do not know, rewrite the first screen.</p>
<h2>Where to go next</h2>
<p>Go deeper into JavaScript, then a tool such as React, and a server language: you already know Python, so try Flask.</p>`,
  p: { k: 'html', task: 'Turn this into a page for your own cause. Add proof, two more questions, and check it on a phone.', code: '<style>\n  :root { --main: #0b5c63; --accent: #ffcb47; }\n  * { box-sizing: border-box; }\n  body { font: 16px/1.6 sans-serif; margin: 0; color: #1c2b2e; }\n  header { background: var(--main); color: white; padding: 48px 20px; }\n  h1 { font-size: 32px; line-height: 1.15; margin: 0 0 8px; }\n  .btn { display: inline-block; background: var(--accent); color: #1c2b2e; padding: 14px 24px; border-radius: 10px; font-weight: bold; text-decoration: none; margin-top: 16px; }\n  section { padding: 24px 20px; }\n  .grid { display: grid; gap: 16px; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); }\n  .grid div { background: #e8f4f2; padding: 16px; border-radius: 12px; }\n  footer { background: var(--main); color: white; padding: 24px 20px; }\n</style>\n\n<header>\n  <h1>Free maths help every Saturday</h1>\n  <p>For students in classes 6 to 10. Bring your questions.</p>\n  <a class="btn" href="#join">See time and place</a>\n</header>\n<main>\n  <section>\n    <h2>Why come?</h2>\n    <div class="grid">\n      <div><b>Small groups</b><br>You can ask anything.</div>\n      <div><b>Free</b><br>No fee, no books to buy.</div>\n      <div><b>Near school</b><br>A two-minute walk.</div>\n    </div>\n  </section>\n  <section>\n    <h2>Questions</h2>\n    <details><summary>Must I come every week?</summary><p>No. Come when you need help.</p></details>\n  </section>\n</main>\n<footer id="join">\n  <h2>Join us</h2>\n  <p>Saturday, 4 to 5 pm, in the school library.</p>\n</footer>' },
  q: [['How many main goals should a landing page have?', ['Five', 'Ten', 'One'], 2, 'Too many choices make people leave.'],
      ['What does the five-second test check?', ['If visitors understand the page quickly', 'If the page loads in five seconds', 'If the colours are nice'], 0, 'If they cannot say what it is, rewrite the first screen.']] }]);

// ---------- English, A1 to B2 ----------
const say = (...s) => '<ul class="say">' + s.map(x => `<li><button type="button" class="hear" aria-label="Listen" data-say="${x.replace(/<[^>]+>/g, '').replace(/"/g, '&quot;')}"><svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M2 6h3l5-4v14l-5-4H2z" fill="currentColor"/><path d="M12.500 5.500q3 3.500 0 7" stroke="currentColor" stroke-width="2" fill="none"/></svg></button><span>${x}</span></li>`).join('') + '</ul>';
COURSES.push({ id: 'english', name: 'English', colour: '#ffa9c6',
  about: 'Learn to read, write, listen and speak, from A1 (your first words) to B2 (confident English).',
  end: 'You finish by writing an essay and giving a short talk.', lessons: [] });

add('english', 'A1', [
{ t: 'Hello! Say who you are', h: `
<p>Read each sentence aloud. If your device has an English voice, press the speaker to hear it.</p>
${say('Hello! My name is <b>Sara</b>.', 'I <b>am</b> twelve years old.', 'I am <b>from</b> Pakistan.', 'Nice to meet you.')}
<h2>The verb “be”</h2>
<table><thead><tr><th>Yes</th><th>No</th><th>Question</th></tr></thead><tbody><tr><td>I am</td><td>I am not</td><td>Am I?</td></tr><tr><td>you are</td><td>you are not</td><td>Are you?</td></tr><tr><td>he is, she is, it is</td><td>he is not</td><td>Is he?</td></tr><tr><td>we are, they are</td><td>we are not</td><td>Are we?</td></tr></tbody></table>
<p>When we speak, we make it short: <b>I’m, you’re, he’s, she’s, we’re, they’re</b>.</p>
<h2>Watch out</h2>
<p>Say “I <b>am</b> twelve”, not “I have twelve years”. Every English sentence needs a verb: “She <b>is</b> a teacher”, not “She a teacher”.</p>
<h2>Ask and answer</h2>
${say('What is your name?', 'How old are you?', 'Where are you from?')}`,
  p: { k: 'write', task: 'Write four sentences about yourself. Then write three about a friend, with he or she.', code: 'I am\nI am\nI am\nI am not\n\nMy friend is\nHe / She is\nHe / She is not\n', ans: 'I am Ali. I am thirteen years old. I am from Multan. I am not tired. My friend is Omar. He is fourteen. He is not from Multan.' },
  q: [['She ___ my sister.', ['am', 'is', 'are'], 1, 'he, she, it → is.'], ['Which is correct?', ['I am ten years old.', 'I have ten years.', 'I ten years old.'], 0, 'English uses “be” for age.'], ['___ they students?', ['Is', 'Am', 'Are'], 2, 'they → are. In a question, the verb goes first.']] },
{ t: 'My things and my family', h: `
<h2>One or many</h2>
<ul><li>Most words add <b>-s</b>: a book, two book<b>s</b>.</li><li>After s, x, ch or sh, add <b>-es</b>: a box, two box<b>es</b>.</li><li>Some change: a child, two <b>children</b>. A man, two <b>men</b>. A foot, two <b>feet</b>.</li></ul>
<h2>a, an, the</h2>
<p>Use <b>a</b> before a consonant sound (<b>a</b> pen) and <b>an</b> before a vowel sound (<b>an</b> apple, <b>an</b> hour). Use <b>the</b> when both people know which one.</p>
${say('I have <b>a</b> cat. <b>The</b> cat is black.')}
<h2>Whose is it?</h2>
<p>I → <b>my</b>, you → <b>your</b>, he → <b>his</b>, she → <b>her</b>, we → <b>our</b>, they → <b>their</b>. For a name, add <b>’s</b>: Sara<b>’s</b> bag.</p>
${say('This is <b>my</b> mother. <b>Her</b> name is Amna.', 'I <b>have</b> two brothers.', 'My brother <b>has</b> a red bicycle.')}
<h2>Words: family</h2>
<p>mother, father, parents, sister, brother, grandmother, grandfather, aunt, uncle, cousin</p>
<h2>Words: things</h2>
<p>bag, pen, chair, table, door, window, key, cup, lamp, shoes</p>`,
  p: { k: 'write', task: 'Write five sentences about your family. Use have, has, his and her.', code: 'I have\nMy mother is\nHer\nMy brother has\nHis\n', ans: 'I have one sister and two brothers. My mother is a nurse. Her name is Amna. My brother has a blue bag. His bag is old.' },
  q: [['One child, three ___.', ['childs', 'children', 'childrens'], 1, 'It is an irregular plural.'], ['It is ___ orange.', ['an', 'a', 'two'], 0, 'orange starts with a vowel sound.'], ['Omar loves ___ bike.', ['her', 'he', 'his'], 2, 'he → his.']] },
{ t: 'Every day', h: `
<p>Use the <b>present simple</b> for habits and facts.</p>
${say('I <b>get up</b> at six o’clock.', 'She <b>goes</b> to school by bus.', 'We <b>do not</b> work on Sunday.', '<b>Do</b> you like tea?')}
<h2>The small -s that everyone forgets</h2>
<p>With he, she and it, add <b>-s</b>: I play, he play<b>s</b>. I watch, she watch<b>es</b>. I study, he stud<b>ies</b>. I have, she <b>has</b>.</p>
<h2>No and questions</h2>
<table><thead><tr><th></th><th>I, you, we, they</th><th>he, she, it</th></tr></thead><tbody><tr><th>No</th><td>I don’t eat meat.</td><td>He doesn’t eat meat.</td></tr><tr><th>?</th><td>Do you eat meat?</td><td>Does he eat meat?</td></tr></tbody></table>
<p>After does, the -s goes away: “Does he eat”, not “Does he eats”.</p>
<h2>How often?</h2>
<p>always, usually, often, sometimes, never. They go before the verb: “I <b>always</b> drink water.” But after be: “He is <b>never</b> late.”</p>
<h2>Time</h2>
<p><b>at</b> seven o’clock, <b>on</b> Monday, <b>in</b> the morning, <b>in</b> July</p>`,
  p: { k: 'write', task: 'Write about your day in six sentences. Then write about a friend’s day, and check every -s.', code: 'I get up at\nIn the morning I\nI always\nI never\nOn Friday I\nAt night I\n\nMy friend gets up at\n', ans: 'I get up at six. In the morning I pray and eat breakfast. I always walk to school. I never drink coffee. On Friday I play cricket. At night I read. My friend gets up at seven. She goes to school by bus.' },
  q: [['He ___ football on Saturday.', ['play', 'playing', 'plays'], 2, 'he, she, it → add -s.'], ['___ she speak English?', ['Does', 'Do', 'Is'], 0, 'he, she, it → does.'], ['Which is correct?', ['I go always by bus.', 'I always go by bus.', 'Always I by bus go.'], 1, 'always goes before the verb.'], ['We have a test ___ Monday.', ['at', 'on', 'in'], 1, 'Days take on.']] },
{ t: 'In the town and at the shop', h: `
${say('Excuse me, <b>where is</b> the bank?', '<b>Go straight</b>, then <b>turn left</b>.', 'It is <b>next to</b> the school.', '<b>There is</b> a park near my house.', '<b>There are</b> two shops on this street.')}
<h2>Where?</h2>
<p>in, on, under, next to, between, behind, in front of, opposite</p>
<h2>At the shop</h2>
${say('<b>Can I have</b> two apples, please?', '<b>How much is</b> this pen?', 'It is fifty rupees.', 'Here you are. Thank you!')}
<h2>How much or how many?</h2>
<p>If you can count it, use <b>many</b>: how many eggs? If you cannot, use <b>much</b>: how much water? Say <b>some</b> in a positive sentence and <b>any</b> in a negative one or a question: “I have <b>some</b> rice, but I don’t have <b>any</b> milk.”</p>
<h2>can</h2>
<p><b>can</b> never changes: I can, she can. The next verb has no “to”: “She can <b>swim</b>”, not “can to swim” and not “cans swim”.</p>
<h2>You have finished A1</h2>
<p>You can introduce yourself, talk about your day and buy things. Speak every day, even alone, even with mistakes.</p>`,
  p: { k: 'write', task: 'Write a short talk in a shop between you and the shopkeeper: at least six lines. Then act it with a friend.', code: 'You:\nShopkeeper:\nYou:\nShopkeeper:\nYou:\nShopkeeper:\n', ans: 'You: Good morning. Do you have any eggs? Shopkeeper: Yes. How many do you want? You: Six, please. How much are they? Shopkeeper: Two hundred rupees. You: Here you are. Shopkeeper: Thank you. Have a nice day!' },
  q: [['How ___ water do you drink?', ['many', 'much', 'any'], 1, 'You cannot count water.'], ['There ___ three books on the table.', ['are', 'is', 'be'], 0, 'Three is many, so use are.'], ['Which is correct?', ['She can to drive.', 'She cans drive.', 'She can drive.'], 2, 'can + verb, with nothing between them.']] }]);

add('english', 'A2', [
{ t: 'Tell me what happened', h: `
<p>Use the <b>past simple</b> for something that is finished: yesterday, last week, in 2020, two days ago.</p>
${say('I <b>visited</b> my uncle yesterday.', 'We <b>went</b> to the market and <b>bought</b> mangoes.', 'She <b>did not come</b> to school.', '<b>Did</b> you <b>see</b> the match?')}
<h2>Regular verbs: add -ed</h2>
<p>play → play<b>ed</b>, like → lik<b>ed</b>, study → stud<b>ied</b>, stop → stop<b>ped</b></p>
<h2>Irregular verbs: learn five a day</h2>
<table><tbody><tr><td>be → was, were</td><td>go → went</td></tr><tr><td>have → had</td><td>do → did</td></tr><tr><td>see → saw</td><td>eat → ate</td></tr><tr><td>buy → bought</td><td>come → came</td></tr><tr><td>take → took</td><td>give → gave</td></tr><tr><td>write → wrote</td><td>know → knew</td></tr></tbody></table>
<h2>One past is enough</h2>
<p>After <b>did</b>, use the simple verb: “Did you <b>go</b>?”, “I didn’t <b>go</b>”. Not “Did you went?”</p>
<h2>Join your story</h2>
<p><b>First</b> we cooked. <b>Then</b> the lights went out. <b>After that</b> we ate by candlelight. <b>Finally</b> the power came back.</p>`,
  p: { k: 'write', task: 'Write about last Friday in eight sentences. Use first, then, after that and finally.', code: 'Last Friday I\nFirst\nThen\nAfter that\nI did not\nFinally\n', ans: 'Last Friday I got up early. First I helped my father. Then we went to the market. We bought fish. After that my cousins came and we played cricket. I did not do my homework. Finally I went to bed at ten.' },
  q: [['We ___ a film last night.', ['saw', 'see', 'seen'], 0, 'see → saw.'], ['Did you ___ your lunch?', ['ate', 'eat', 'eaten'], 1, 'After did, use the simple verb.'], ['They ___ tired yesterday.', ['was', 'are', 'were'], 2, 'they → were.']] },
{ t: 'Now, and plans for later', h: `
<h2>Happening now: be + -ing</h2>
${say('Be quiet, the baby <b>is sleeping</b>.', 'What <b>are</b> you <b>doing</b>?')}
<p>Compare: “I <b>read</b> every night” is a habit. “I <b>am reading</b>” is now. Some verbs do not usually take -ing: know, want, like, need, understand. Say “I <b>want</b> water”, not “I am wanting water”.</p>
<h2>Three ways to talk about the future</h2>
<ul><li><b>going to:</b> a plan or something you can see coming.</li><li><b>will:</b> a decision now, a promise, or what you think.</li><li><b>am / is / are + -ing:</b> an arrangement with a time.</li></ul>
${say('I <b>am going to</b> study medicine.', 'Look at those clouds! It <b>is going to</b> rain.', 'The phone is ringing. I <b>will</b> answer it.', 'We <b>are meeting</b> Ali at five.')}
<h2>Polite requests and offers</h2>
${say('<b>Could you</b> help me, please?', '<b>Would you like</b> some tea?', '<b>Shall we</b> start?')}`,
  p: { k: 'write', task: 'Look around and write four things that are happening now. Then write four plans for next week.', code: 'Now:\n1.\n2.\n3.\n4.\n\nNext week:\n1.\n2.\n3.\n4.\n', ans: 'My sister is drawing. A dog is barking. Two men are talking. I am writing in English. Next week I am going to visit my aunt. I am meeting my friend on Sunday. I am going to clean my room. I think it will be hot.' },
  q: [['Listen! Somebody ___.', ['sings', 'sing', 'is singing'], 2, 'It is happening now.'], ['Your bag is heavy. I ___ carry it for you.', ['will', 'am', 'going'], 0, 'An offer made now → will.'], ['Which is correct?', ['I am knowing him.', 'I know him.', 'I knowing him.'], 1, 'know does not usually take -ing.']] },
{ t: 'Compare and give advice', h: `
<h2>Bigger, better, the best</h2>
<table><thead><tr><th>Word</th><th>Two things</th><th>All</th></tr></thead><tbody><tr><td>small</td><td>smaller than</td><td>the smallest</td></tr><tr><td>easy</td><td>easier than</td><td>the easiest</td></tr><tr><td>expensive</td><td>more expensive than</td><td>the most expensive</td></tr><tr><td>good</td><td>better than</td><td>the best</td></tr><tr><td>bad</td><td>worse than</td><td>the worst</td></tr></tbody></table>
<p>Short words add -er and -est. Long words use more and most. Never both: not “more bigger”.</p>
${say('Karachi is <b>bigger than</b> Multan.', 'This is <b>the most interesting</b> book in the library.', 'My phone is <b>not as</b> fast <b>as</b> yours.')}
<h2>should, must, have to</h2>
<ul><li><b>should:</b> it is a good idea. “You <b>should</b> rest.”</li><li><b>must / have to:</b> it is necessary. “You <b>have to</b> wear a helmet.”</li><li><b>must not:</b> it is not allowed. “You <b>must not</b> touch it.”</li><li><b>don’t have to:</b> it is not necessary, but you can. “You <b>don’t have to</b> come early.”</li></ul>
<h2>At the doctor</h2>
${say('What is the matter?', 'I have a headache and a fever.', 'You should drink a lot of water.')}`,
  p: { k: 'write', task: 'Compare two cities or two friends in five sentences. Then give a new student five pieces of advice.', code: 'Compare:\n1.\n2.\n3.\n4.\n5.\n\nAdvice:\nYou should\nYou should not\nYou have to\nYou must not\nYou don’t have to\n', ans: 'Lahore is older than Islamabad. Islamabad is quieter. Food is cheaper in Lahore. You should ask questions. You should not be shy. You have to bring your books. You must not use your phone in class. You don’t have to buy a uniform today.' },
  q: [['This test is ___ than the last one.', ['easy', 'easier', 'more easier'], 1, 'easy → easier, with no “more”.'], ['She is ___ student in the class.', ['the best', 'the better', 'best than'], 0, 'One from all → the best.'], ['Entry is free. You ___ pay.', ['must not', 'should', 'don’t have to'], 2, 'It is not necessary.']] },
{ t: 'Read and write messages', h: `
<h2>Read a short text well</h2>
<ol><li>Read it once quickly. What is it about?</li><li>Read the questions.</li><li>Read again slowly and find the answers.</li><li>Guess new words from the sentence before you use a dictionary.</li></ol>
<div class="pair"><p><b>Email from Hina</b>Hi Zoya, thanks for your message. I can’t come on Saturday because my grandmother is visiting us. Are you free on Sunday afternoon? We could study for the science test and then make sandwiches. Please bring your notes, because I lost mine! See you soon, Hina</p></div>
<h2>Friendly or formal?</h2>
<table><thead><tr><th></th><th>To a friend</th><th>To a teacher</th></tr></thead><tbody><tr><th>Start</th><td>Hi Zoya,</td><td>Dear Mrs Khan,</td></tr><tr><th>Ask</th><td>Can you send me the notes?</td><td>Could you please send me the notes?</td></tr><tr><th>End</th><td>See you soon,</td><td>Kind regards,</td></tr></tbody></table>
<h2>Join your ideas</h2>
<p><b>and</b> adds, <b>but</b> shows a difference, <b>because</b> gives a reason, <b>so</b> gives a result, <b>when</b> gives a time. “I was ill, <b>so</b> I stayed at home.”</p>`,
  p: { k: 'write', task: 'Answer Hina’s email as Zoya. Then write an email to your teacher to say why you cannot come tomorrow.', code: 'Hi Hina,\n\n\n\nDear\n\n\n\nKind regards,\n', ans: 'Hi Hina, No problem! I’m free on Sunday after two o’clock. I’ll bring my notes and some bread. Shall we meet at your house? See you, Zoya. — Dear Mrs Khan, I am sorry, but I cannot come to school tomorrow because I have a doctor’s appointment. Could you please tell me the homework? Kind regards, Zoya' },
  q: [['Why can’t Hina come on Saturday?', ['She has a test', 'Her grandmother is visiting', 'She is ill'], 1, 'The email gives the reason after “because”.'], ['What must Zoya bring?', ['Her notes', 'A cake', 'Her grandmother'], 0, 'Hina lost hers.'], ['Which end fits an email to a teacher?', ['Love you', 'Bye bye', 'Kind regards'], 2, 'It is polite and formal.']] }]);

add('english', 'B1', [
{ t: 'Your life so far: present perfect', h: `
<p>The <b>present perfect</b> joins the past to now: <b>have / has + past participle</b>.</p>
${say('I <b>have visited</b> Lahore three times.', 'She <b>has lost</b> her key, so she cannot get in.', '<b>Have</b> you <b>ever eaten</b> Chinese food?', 'We <b>have lived</b> here <b>since</b> 2019.')}
<h2>When do we use it?</h2>
<ul><li><b>Experience:</b> at some time in your life; when is not important.</li><li><b>Result now:</b> the past action matters now.</li><li><b>Not finished:</b> it started in the past and is still true.</li></ul>
<h2>The big difference</h2>
<p>If you say <b>when</b>, use the past simple. “I <b>have seen</b> that film.” “I <b>saw</b> it <b>last week</b>.” Never “I have seen it last week”.</p>
<h2>for or since?</h2>
<p><b>for</b> + a length: for two years. <b>since</b> + a starting point: since Monday.</p>
<h2>already, yet, just</h2>
<p>“I have <b>already</b> finished.” “Have you finished <b>yet</b>?” “He has <b>just</b> left.”</p>
<h2>How long? Use -ing</h2>
${say('I <b>have been learning</b> English for two years.')}
<h2>Participles to learn</h2>
<p>go → gone, see → seen, eat → eaten, write → written, take → taken, do → done, be → been, break → broken</p>`,
  p: { k: 'write', task: 'Write five experiences, two things you have never done, and two things you have been doing for a long time.', code: 'I have\nI have\nI have\nI have\nI have\n\nI have never\nI have never\n\nI have been ___ for\nI have been ___ since\n', ans: 'I have ridden a camel. I have met a famous player. I have never seen snow. I have never flown in a plane. I have been playing cricket for six years. I have been studying at this school since 2022.' },
  q: [['I ___ him yesterday.', ['have met', 'met', 'have been meeting'], 1, 'yesterday says when → past simple.'], ['She has worked here ___ 2021.', ['since', 'for', 'from'], 0, 'A starting point → since.'], ['Have you ___ been to Quetta?', ['yet', 'already', 'ever'], 2, 'ever = at any time in your life.']] },
{ t: 'If: real and imagined', h: `
<h2>Always true</h2>
${say('If you <b>heat</b> ice, it <b>melts</b>.')}
<h2>Possible in the future (first conditional)</h2>
<p><b>if + present, will + verb</b></p>
${say('If it <b>rains</b>, we <b>will stay</b> at home.')}
<p>Do not put will after if: not “If it will rain”.</p>
<h2>Imagined now (second conditional)</h2>
<p><b>if + past, would + verb</b></p>
${say('If I <b>had</b> a car, I <b>would drive</b> to the sea.', 'If I <b>were</b> you, I <b>would tell</b> the truth.')}
<p>The verb looks past, but the meaning is now. You do not have a car. You are only imagining.</p>
<h2>Choose by what you believe</h2>
<div class="pair"><p><b>If I win, I will share it.</b>There is a real chance.</p><p><b>If I won, I would share it.</b>I do not expect to win.</p></div>
<h2>unless, and wishes</h2>
<p><b>unless</b> = if not: “You will fail <b>unless</b> you study.” For something that is not true now, say “I <b>wish</b> I <b>had</b> more time.”</p>`,
  p: { k: 'write', task: 'Finish the sentences. Then write what you would do if you led your country for one day.', code: 'If I finish early today,\nIf my friend is sad,\nUnless we save water,\nIf I had wings,\nIf I were invisible,\nI wish I\n\nIf I led my country for a day,\n', ans: 'If I finish early today, I will visit my friend. Unless we save water, we will have problems. If I had wings, I would fly to school. I wish I spoke Chinese. If I led my country for a day, I would build a library in every village.' },
  q: [['If you ___ now, you will catch the bus.', ['will leave', 'left', 'leave'], 2, 'if + present, then will.'], ['If I ___ rich, I would help more people.', ['were', 'am', 'will be'], 0, 'Imagined now → past form.'], ['You can’t enter unless you ___ a ticket.', ['don’t have', 'have', 'will have'], 1, 'unless already means “if not”.']] },
{ t: 'Passive, and what people said', h: `
<h2>The passive: when the action matters more</h2>
<p><b>be + past participle</b></p>
${say('This bridge <b>was built</b> in 1950.', 'English <b>is spoken</b> in many countries.', 'The winners <b>will be told</b> tomorrow.')}
<p>Use it when we do not know who did it, or it does not matter. Add <b>by</b> if it does: “The book was written <b>by</b> a student.” Do not use it all the time. “We made a mistake” is clearer, and more honest, than “Mistakes were made”.</p>
<h2>Reported speech: tell what someone said</h2>
<p>The verb usually moves one step into the past.</p>
<table><thead><tr><th>They said</th><th>You report</th></tr></thead><tbody><tr><td>“I am tired.”</td><td>She said she was tired.</td></tr><tr><td>“I like tea.”</td><td>He said he liked tea.</td></tr><tr><td>“I will help.”</td><td>She said she would help.</td></tr><tr><td>“I can swim.”</td><td>He said he could swim.</td></tr><tr><td>“Where do you live?”</td><td>He asked me where I lived.</td></tr></tbody></table>
<p>In a reported question, use normal word order, with no do: “where I <b>lived</b>”, not “where did I live”.</p>
<h2>say or tell?</h2>
<p>You <b>tell</b> a person: “She <b>told me</b>”. You <b>say</b> something: “She <b>said</b> that…”. Never “She said me”.</p>`,
  p: { k: 'write', task: 'Write four facts about your city in the passive. Then ask someone three questions and report the answers.', code: 'The ___ was built\nis made\nis visited\nwill be\n\nI asked ___ what\nShe / He said\nShe / He told me\n', ans: 'The fort was built four hundred years ago. Good shoes are made here. The city is visited by many tourists. A new road will be opened next year. I asked my uncle what he did at work. He said he repaired cars. He told me he enjoyed it.' },
  q: [['This cake ___ by my aunt.', ['made', 'was made', 'was making'], 1, 'be + past participle.'], ['He ___ me that he was busy.', ['told', 'said', 'spoke'], 0, 'told + person.'], ['She asked me where ___.', ['did I live', 'do I live', 'I lived'], 2, 'Normal word order in a reported question.']] },
{ t: 'Share opinions and tell a story', h: `
<h2>Give your opinion politely</h2>
${say('<b>In my opinion</b>, homework should be shorter.', '<b>I see your point, but</b> I do not completely agree.', '<b>What do you think about</b> it?', '<b>That is true. On the other hand</b>, it costs a lot.')}
<h2>One good paragraph</h2>
<ol><li><b>Point:</b> say one idea.</li><li><b>Reason:</b> why?</li><li><b>Example:</b> show it.</li><li><b>Link:</b> go back to the idea.</li></ol>
<p>“Every school should have a garden. Students learn better when they can see and touch things. For example, my class understood plants only after we grew tomatoes. A small garden can teach what a book cannot.”</p>
<h2>Tell a story with two past tenses</h2>
<p>Use the <b>past continuous</b> for the background and the <b>past simple</b> for what happened: “I <b>was walking</b> home when I <b>heard</b> a noise.” Use <b>had + participle</b> for something even earlier: “The bus <b>had left</b> before I arrived.”</p>
<h2>who, which, where</h2>
<p>Join sentences: “The man <b>who</b> lives next door is a baker.” “The phone <b>which</b> I bought is broken.” “The village <b>where</b> I was born is small.”</p>
<h2>-ed or -ing?</h2>
<p>I am bor<b>ed</b> (my feeling). The film is bor<b>ing</b> (the reason).</p>`,
  p: { k: 'write', task: 'Write one paragraph on: “Should phones be allowed in school?” Then write a story of about 100 words that starts with: I was walking home when…', code: 'Phones in school:\n\n\n\nI was walking home when\n', ans: 'I was walking home when I saw a small bag on the road. Somebody had dropped it. Inside there was money and a photo. I was asking a shopkeeper about it when an old woman ran in. She was looking for her bag! She was so relieved that she cried. I have never forgotten her smile.' },
  q: [['I ___ when the lights went out.', ['read', 'was reading', 'have read'], 1, 'A longer background action → past continuous.'], ['The lesson was very ___.', ['interesting', 'interested', 'interest'], 0, 'The thing that causes the feeling takes -ing.'], ['The girl ___ won the prize is my cousin.', ['which', 'where', 'who'], 2, 'who is for people.']] }]);

add('english', 'B2', [
{ t: 'Regret, guess and imagine the past', h: `
<h2>Third conditional: the past that did not happen</h2>
<p><b>if + had + participle, would have + participle</b></p>
${say('If I <b>had studied</b>, I <b>would have passed</b>.', 'She <b>would have come</b> if you <b>had invited</b> her.')}
<p>The truth is the opposite: I did not study, and I did not pass.</p>
<h2>Mixed: past cause, result now</h2>
${say('If I <b>had saved</b> money, I <b>would be</b> on holiday now.')}
<h2>should have, wish, if only</h2>
<ul><li>“I <b>should have called</b> you.” It was a good idea, but I did not do it.</li><li>“I wish I <b>had listened</b>.” Regret about the past.</li><li>“If only I <b>could</b> go back.” A strong wish.</li></ul>
<h2>Detective language: how sure are you?</h2>
<table><tbody><tr><th>Almost sure, yes</th><td>He must have forgotten.</td></tr><tr><th>Possible</th><td>He might have missed the bus.</td></tr><tr><th>Almost sure, no</th><td>He can’t have seen us.</td></tr></tbody></table>
<p>In natural speech, “have” is weak and sounds like “uv”: <i>should’ve</i>. So people write “should of” by mistake. The correct form is always <b>should have</b>.</p>`,
  p: { k: 'write', task: 'Your friend is two hours late and does not answer the phone. Write six guesses. Then write about one decision you regret or are glad you made.', code: 'He must have\nHe might have\nHe could have\nHe can’t have\nHe may have\nHe might be\n\nIf I had / had not\n', ans: 'He must have lost his phone. He might have missed the bus. He can’t have forgotten, because I reminded him this morning. If I had not joined the debate club, I would still be afraid of speaking in public.' },
  q: [['If they had left earlier, they ___ the train.', ['would catch', 'would have caught', 'had caught'], 1, 'Third conditional: would have + participle.'], ['The road is wet. It ___ in the night.', ['must have rained', 'should rain', 'can’t have rained'], 0, 'There is clear evidence, so you are almost sure.'], ['Which is correct?', ['I should of asked.', 'I should had asked.', 'I should have asked.'], 2, 'should have + participle.']] },
{ t: 'Sound natural: phrasal verbs, idioms and tone', h: `
<h2>Phrasal verbs</h2>
<p>A verb and a small word together make a new meaning. Learn them in sentences, not in lists.</p>
<table><tbody><tr><td>find out</td><td>discover</td></tr><tr><td>put off</td><td>do later</td></tr><tr><td>give up</td><td>stop trying</td></tr><tr><td>look into</td><td>investigate</td></tr><tr><td>carry on</td><td>continue</td></tr><tr><td>turn down</td><td>refuse</td></tr><tr><td>run out of</td><td>have none left</td></tr><tr><td>get on with</td><td>have a good relationship with</td></tr></tbody></table>
${say('We have <b>run out of</b> rice.', 'Don’t <b>put off</b> your homework.', 'They <b>turned down</b> my idea.')}
<h2>Words that live together</h2>
<p>These are <b>collocations</b>. We <b>make</b> a mistake, <b>do</b> homework, <b>take</b> a photo, <b>have</b> a rest. It is <b>heavy</b> rain and a <b>strong</b> wind. Always write down the pair, not only the word.</p>
<h2>Idioms</h2>
<p>“It is a piece of cake” means it is easy. “Once in a blue moon” means very rarely. Use a few, and with friends. Too many sound strange.</p>
<h2>Change your tone</h2>
<div class="pair"><p><b>Informal</b>Sorry, can’t make it. Can we do it another day?</p><p><b>Formal</b>I am afraid I am unable to attend. Would it be possible to arrange another date?</p></div>
<p>Single words are often more formal than phrasal verbs: find out → <b>discover</b>, ask for → <b>request</b>, get → <b>receive</b>.</p>`,
  p: { k: 'write', task: 'Use six phrasal verbs in a short story. Then rewrite this for a company: “Hey, I want the job. When can I start? Tell me quick.”', code: 'Story:\n\n\n\nFormal version:\n', ans: 'Dear Sir or Madam, I am writing to express my interest in the position. I would be available to start from Monday. I look forward to hearing from you. Yours faithfully, …' },
  q: [['We must find ___ who did it.', ['up', 'out', 'off'], 1, 'find out = discover.'], ['I ___ a mistake in the test.', ['did', 'took', 'made'], 2, 'The pair is make a mistake.'], ['Which is the most formal?', ['I would be grateful for a reply.', 'Write back soon!', 'Get back to me.'], 0, 'It is indirect and complete.']] },
{ t: 'Write an essay that convinces', h: `
<h2>Plan for ten minutes</h2>
<p>Topic: “Every student should learn to code.” Write points for both sides. Choose your side. Pick your two strongest points, and one point from the other side that you can answer.</p>
<h2>Five paragraphs</h2>
<ol><li><b>Introduction:</b> the topic, why it matters, and your view in one sentence. This is your <b>thesis</b>.</li><li><b>Reason one,</b> with evidence.</li><li><b>Reason two,</b> with evidence.</li><li><b>The other side,</b> fairly, and then your answer.</li><li><b>Conclusion:</b> your view in new words. No new ideas here.</li></ol>
<h2>Connecting words</h2>
<table><tbody><tr><th>Add</th><td>furthermore, in addition</td></tr><tr><th>Contrast</th><td>however, although, whereas, despite</td></tr><tr><th>Result</th><td>therefore, as a result</td></tr><tr><th>Example</th><td>for instance, such as</td></tr></tbody></table>
<p><b>although</b> + a sentence: “Although it was late, we continued.” <b>despite</b> + a noun or -ing: “Despite the rain, we continued.”</p>
<h2>Be careful with strong claims</h2>
<p>Instead of “Coding makes everyone rich”, write “Coding <b>can</b> open the door to better jobs”. Useful words: may, tends to, often, it seems that.</p>
<h2>Check in three passes</h2>
<p>First the ideas, then the sentences, then the spelling. Read it aloud. Where you stop, your reader will stop too.</p>`,
  p: { k: 'write', task: 'Write an essay of about 200 words: “Should every student learn to code?” Follow the five paragraphs. Ask someone to mark any sentence that is not clear.', code: 'Thesis:\n\n1. Introduction\n\n2. First reason\n\n3. Second reason\n\n4. The other side\n\n5. Conclusion\n' },
  q: [['___ the exam was hard, most students passed.', ['Despite', 'Although', 'However'], 1, 'although + a full sentence.'], ['What is a thesis?', ['Your main view in one sentence', 'The last word', 'A list of sources'], 0, 'The whole essay supports it.'], ['Which claim is careful and fair?', ['Phones always destroy sleep.', 'Everybody knows phones are bad.', 'Using a phone late at night may affect sleep.'], 2, '“may” leaves room for what we do not know.']] },
{ t: 'Final project: speak with confidence', h: `
<p>Now you will give a three-minute talk. Choose something you care about: a problem in your area, a person you admire, or a skill you can teach.</p>
<h2>Build the talk</h2>
<ol><li><b>Open</b> with a question, a short story or a surprising fact that you have checked.</li><li><b>Tell them the plan:</b> “I will talk about two things.”</li><li><b>Explain,</b> with one real example for each point.</li><li><b>Close</b> with one sentence you want them to remember.</li></ol>
${say('Today I <b>would like to talk about</b> clean water.', '<b>Let me give you an example.</b>', '<b>This brings me to</b> my second point.', '<b>To sum up</b>, small actions matter.', '<b>That is a good question.</b> Let me think for a moment.')}
<h2>Sound clear, not perfect</h2>
<ul><li>Your accent is fine. Clear is the goal, not “native”.</li><li>Stress the important words: “We need <b>clean</b> water, not <b>more</b> water.”</li><li>Pause after each idea. Silence feels longer to you than to them.</li><li>Use notes with key words. Do not read full sentences.</li></ul>
<h2>Practise</h2>
<p>Say it alone, then to one friend, then to a group. Record yourself and choose <b>one</b> thing to improve.</p>
<h2>Keep your English alive</h2>
<p>These lessons give you the main grammar from A1 to B2. To really use English at B2, you also need many hours of reading, listening and talking. Read something you enjoy for ten minutes a day, and keep a list of new word pairs.</p>`,
  p: { k: 'write', task: 'Write key words for your talk, not full sentences. Give the talk to three people and write down what each one remembers.', code: 'Topic:\nOpening:\nPoint 1 and example:\nPoint 2 and example:\nClosing sentence:\n\nWhat they remembered:\n1.\n2.\n3.\n' },
  q: [['What should your notes contain?', ['Every word', 'Key words', 'Nothing, ever'], 1, 'Key words help you look up and speak naturally.'], ['Which phrase starts your ending?', ['To sum up', 'For instance', 'My second point is'], 0, 'It tells people you are closing.'], ['Someone asks a hard question. What can you say?', ['Stop asking.', 'No.', 'That is a good question. Let me think for a moment.'], 2, 'It is polite, and it gives you time.']] }]);

// ---------- Questions students often ask ----------
const FAQ = [
['python', 'Why do I get “bad input” when my code looks right?', 'Look at the line before the one in the message too. Most often a quote mark, a bracket or a colon is missing at the end of it.'],
['python', 'What is the difference between = and ==?', 'One equals sign saves a value: age = 13. Two ask a question: if age == 13.'],
['websites', 'My picture does not show. Why?', 'Check that the picture is in the same folder as the page, and that the file name is exactly the same, with capital letters and the ending, such as .jpg.'],
['websites', 'Must I learn all the tags by heart?', 'No. Learn about ten that you use often. Everyone looks up the others.'],
['automation', 'Do I need a computer for this course?', 'No. You can run every program on this site with a phone. The spreadsheet lesson also works on paper.'],
['marketing', 'I have no shop. How can I practise?', 'Use a school event, a club, a relative’s shop, or a good cause such as saving water.'],
['english', 'How can I practise speaking alone?', 'Say what you are doing while you do it: “I am washing the cup.” Read each example aloud three times.'],
['english', 'Should I learn grammar or words first?', 'Learn both, in sentences. One new sentence teaches you words and grammar together.']
];
