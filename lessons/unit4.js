lessonContentData["Unit 4"] = {

    "4.1 Ethical and Social Issues Around Data Collection": `

        <section id="content" class="lesson-section">

            <h2>Ethical and Social Issues Around Data Collection</h2>

            <p>
                Unit 4 is all about <strong>data collections</strong>. Before you start
                storing and processing data with arrays and ArrayLists, you need to ask
                some important questions. Where did the data come from? Is it accurate
                and fair? Could collecting it harm someone?
            </p>

            <h3>Learning Objectives</h3>

            <p>By the end of this lesson, you should be able to:</p>

            <table class="content-table">
                <thead>
                    <tr>
                        <th>Objective</th>
                        <th>What You Should Be Able to Do</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>4.1.A</td>
                        <td>Explain how collecting and storing personal data on computers puts privacy at risk.</td>
                    </tr>
                    <tr>
                        <td>4.1.B</td>
                        <td>Explain why data quality matters and recognize possible problems in a data set.</td>
                    </tr>
                    <tr>
                        <td>4.1.C</td>
                        <td>Choose a data set that is suitable for a particular problem or question.</td>
                    </tr>
                </tbody>
            </table>

            <h3>Risks to Personal Privacy</h3>

            <div class="vocab-box">
                <span class="vocab-label">Vocabulary</span>
                <p><span class="vocab-term">Personal data:</span> information about a person, such as a name, address, birthday, location or password.</p>
            </div>

            <div class="vocab-box">
                <span class="vocab-label">Vocabulary</span>
                <p><span class="vocab-term">Personal privacy:</span> a person's ability to control who can see and use their information.</p>
            </div>

            <p>
                Using a computer can put your personal privacy at risk. Apps and websites
                may collect your name, email, location, search history and more. Once that
                data is stored, it could be:
            </p>

            <ul>
                <li><strong>Stolen</strong> in a data breach</li>
                <li><strong>Seen</strong> by people who have no reason to access it</li>
                <li><strong>Shared or sold</strong> without the user clearly understanding</li>
                <li><strong>Combined</strong> with other data to identify someone or reveal private details</li>
                <li><strong>Used for a new purpose</strong> that the user never agreed to</li>
            </ul>

            <p>
                As a programmer, you should try to <strong>safeguard your users'
                privacy</strong> when you design a program. Good habits include:
            </p>

            <ul>
                <li>Collect only the data the program actually needs</li>
                <li>Tell users what you collect and why, and ask for permission</li>
                <li>Limit who can access the data</li>
                <li>Protect sensitive data, for example with encryption</li>
                <li>Delete data once it is no longer needed</li>
            </ul>

            <div class="tip-box">
                <h3>🔎 Example</h3>
                <p>
                    A flashlight app asks for your contacts and location. It needs neither
                    to turn on a light. Collecting them creates a privacy risk with no
                    benefit to the feature you wanted.
                </p>
            </div>

            <h3>Algorithmic Bias</h3>

            <div class="vocab-box">
                <span class="vocab-label">Vocabulary</span>
                <p><span class="vocab-term">Algorithmic bias:</span> systemic and repeated errors in a program that create unfair outcomes for a specific group of users.</p>
            </div>

            <p>
                <strong>Algorithmic bias</strong> happens when a program makes systematic,
                repeated errors that create unfair outcomes for a specific group of users.
                It is not a one-time random glitch. The same group is disadvantaged again
                and again.
            </p>

            <p>
                Bias can be unintentional. Suppose a sign-up form uses this rule to decide
                whether a last name is valid:
            </p>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">boolean isValid = name.length() &gt;= 3
        &amp;&amp; name.indexOf(" ") == -1
        &amp;&amp; name.indexOf("-") == -1;</pre>
            </div>

            <p>
                This code compiles and runs, but it rejects real names such as "Li",
                "Smith-Jones" and "Van Dyke". People with short, hyphenated or multi-word
                last names would be turned away every time.
            </p>

            <p>
                Bias can also come from the data. If a voice recognition system is built
                using recordings from only one group of speakers, it may work well for
                them and poorly for people with other accents.
            </p>

            <h3>How Was the Data Collected?</h3>

            <div class="vocab-box">
                <span class="vocab-label">Vocabulary</span>
                <p><span class="vocab-term">Data set:</span> a collection of related pieces of data.</p>
            </div>

            <p>
                Before using a data set to draw conclusions or discover new information,
                find out <strong>how it was collected</strong> and whether that method
                could introduce bias.
            </p>

            <table class="content-table">
                <thead>
                    <tr>
                        <th>Collection Method</th>
                        <th>Possible Bias</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Online-only survey</td>
                        <td>Leaves out people without reliable internet access.</td>
                    </tr>
                    <tr>
                        <td>Voluntary reviews</td>
                        <td>People with very strong opinions may be more likely to respond.</td>
                    </tr>
                    <tr>
                        <td>Poll at a gym</td>
                        <td>Gym visitors may not represent the exercise habits of a whole town.</td>
                    </tr>
                    <tr>
                        <td>Leading question</td>
                        <td>Wording such as "How much do you love our app?" pushes people toward one answer.</td>
                    </tr>
                </tbody>
            </table>

            <h3>Incomplete and Inaccurate Data</h3>

            <div class="vocab-box">
                <span class="vocab-label">Vocabulary</span>
                <p><span class="vocab-term">Data quality:</span> how accurate, complete and suitable data is for its intended use.</p>
            </div>

            <p>
                Some data sets have missing or wrong values. Using them while building or
                running a program can make it work <strong>incorrectly or
                inefficiently</strong>.
            </p>

            <p>
                For example, a student wrote two tests, scoring 80 and 90, and has not yet
                written the third. The missing score was stored as 0:
            </p>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">int test1 = 80;
int test2 = 90;
int test3 = 0;    <span style="color:#6B7280;">// missing score stored as 0</span>

double average = (test1 + test2 + test3) / 3.0;
System.out.println(average);    <span style="color:#6B7280;">// prints about 56.67</span></pre>
            </div>

            <p>
                The average of the two tests actually written is 85. The arithmetic in the
                code is correct, but the result is misleading because the data does not
                show that a score is missing.
            </p>

            <p>
                Other data problems include duplicate records (which can make a program
                do extra work and count something twice), typos, outdated values and mixed
                units, such as some heights in centimetres and others in inches.
            </p>

            <h3>Choosing an Appropriate Data Set</h3>

            <p>
                A data set may be about one specific question or topic. That does not mean
                it can correctly answer a different one. Ask yourself:
            </p>

            <ul>
                <li>Does it contain the information needed to answer my question?</li>
                <li>Does it cover the right people, place and time period?</li>
                <li>Is it accurate and complete enough?</li>
                <li>Could the collection method have left out or favoured a group?</li>
            </ul>

            <div class="tip-box">
                <h3>🔎 Example</h3>
                <p>
                    <strong>Question:</strong> Which lunch items are most popular at your
                    school this year?<br>
                    <strong>Appropriate:</strong> This year's sales records from your school
                    cafeteria.<br>
                    <strong>Not appropriate:</strong> A national survey of adults'
                    favourite restaurant meals.
                </p>
            </div>

            <h3>Check Your Understanding</h3>

            <p>Choose your answer, then open it to check.</p>

            <p><strong>1. Which is the best way for a weather app to protect privacy?</strong></p>
            <ul>
                <li>(A) Save every user's exact location forever</li>
                <li>(B) Use location only when needed for a forecast, with permission</li>
                <li>(C) Share locations with other apps</li>
                <li>(D) Hide the fact that location is collected</li>
            </ul>
            <div class="faq-list">
                <details class="faq-item">
                    <summary>Show answer to question 1</summary>
                    <p><strong>B.</strong> It collects only what the feature needs and
                        keeps the user informed and in control.</p>
                </details>
            </div>

            <p><strong>2. Which is the best example of algorithmic bias?</strong></p>
            <ul>
                <li>(A) A program crashes once during a power failure</li>
                <li>(B) A program has a syntax error and will not compile</li>
                <li>(C) A photo app repeatedly fails to detect faces of people with darker skin tones</li>
                <li>(D) A user types the wrong password</li>
            </ul>
            <div class="faq-list">
                <details class="faq-item">
                    <summary>Show answer to question 2</summary>
                    <p><strong>C.</strong> The error is repeated and unfairly affects a
                        specific group of users.</p>
                </details>
            </div>

            <p><strong>3. A data set lists the heights of players on professional basketball teams. Can it be used to find the average height of all adults?</strong></p>
            <div class="faq-list">
                <details class="faq-item">
                    <summary>Show answer to question 3</summary>
                    <p>No. Professional basketball players are not representative of all
                        adults, so the result would likely be much too high.</p>
                </details>
            </div>

            <p><strong>4. A city asks about public transit using only a survey on its website. What should a programmer consider before using the results?</strong></p>
            <div class="faq-list">
                <details class="faq-item">
                    <summary>Show answer to question 4</summary>
                    <p>The collection method may leave out residents who lack internet
                        access or never visit the website, so the results may not represent
                        everyone who uses transit.</p>
                </details>
            </div>

            <div class="tip-box">
                <h3>📘 Lesson Summary</h3>
                <p>
                    Protect users' privacy, watch for algorithmic bias, check how data was
                    collected and whether it is complete and accurate, and make sure the
                    data set fits the question you are asking.
                </p>
            </div>

        </section>

        <section id="questions" class="lesson-section">

            <h2>Frequently Starred Questions</h2>

            <div class="faq-list">

                <details class="faq-item">
                    <summary>Is there any Java syntax to memorize in this lesson?</summary>
                    <p>
                        This topic introduces no new syntax. Focus on explaining ideas and
                        applying them to scenarios.
                    </p>
                </details>

                <details class="faq-item">
                    <summary>Can a program be biased if the programmer did not mean it to be?</summary>
                    <p>
                        Yes. Bias can come from assumptions in the code or from data that
                        under-represents some groups, even when nobody intends harm.
                    </p>
                </details>

                <details class="faq-item">
                    <summary>Does a very large data set remove bias?</summary>
                    <p>
                        Not necessarily. If the collection method leaves a group out,
                        gathering more data the same way still leaves that group out.
                    </p>
                </details>

                <details class="faq-item">
                    <summary>How can I reduce bias in my own programs?</summary>
                    <p>
                        Check where your data came from, question your assumptions, and
                        test with a wide variety of users and inputs.
                    </p>
                </details>

            </div>

        </section>

        <section id="misconceptions" class="lesson-section">

            <h2>Common Starrfalls</h2>

            <h3>"If the code runs without errors, the results must be right"</h3>

            <p>
                A program can run perfectly and still give misleading results if its data
                is incomplete, inaccurate or unsuitable.
            </p>

            <h3>"Computers cannot be biased"</h3>

            <p>
                Programs follow rules and use data chosen by people. Unfairness in either
                one can show up in the output.
            </p>

            <h3>"Removing names makes data completely private"</h3>

            <p>
                Other details, such as birthday, postal code and gender, can sometimes be
                combined to identify a person.
            </p>

            <h3>"Any data set on a similar topic will work"</h3>

            <p>
                A data set must match the specific question. Data about one group, place
                or time may not apply to another.
            </p>

            <div class="tip-box">
                <h3>⚠️ Watch Out</h3>
                <p>
                    In scenario questions, be specific. Instead of writing only "the data
                    is biased", name who is left out or treated unfairly and explain why.
                </p>
            </div>

        </section>

        <section id="ask-online" class="lesson-section">

            <h2>Starr Online</h2>

            <p>Want to explore this topic further? Try asking Starr:</p>

            <ul>
                <li>"Give me a new example of algorithmic bias and ask me who it affects."</li>
                <li>"Describe a flawed survey and let me find the source of bias."</li>
                <li>"Quiz me on choosing an appropriate data set."</li>
                <li>"How could I protect user privacy in a homework tracker app?"</li>
            </ul>

            <div class="tip-box">
                <h3>🤖 Think About It</h3>
                <p>
                    Pick an app you use often. What data does it collect? Which of that data
                    does it truly need, and what could go wrong if it were leaked?
                </p>
            </div>

        </section>
    `,

    "4.2 Introduction to Using Data Sets": `

        <section id="content" class="lesson-section">

            <h2>Introduction to Using Data Sets</h2>

            <p>
                In Lesson 4.1, you looked at where data comes from and whether it can be
                trusted. Now it's time to put data to work. This lesson is about planning:
                understanding what a data set holds, deciding what you want to learn from
                it, and designing an algorithm to get there.
            </p>

            <h3>Learning Objectives</h3>

            <p>By the end of this lesson, you should be able to:</p>

            <table class="content-table">
                <thead>
                    <tr>
                        <th>Objective</th>
                        <th>What You Should Be Able to Do</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>4.2.A</td>
                        <td>Describe everyday patterns and algorithms that involve data sets using written language or diagrams.</td>
                    </tr>
                </tbody>
            </table>

            <h3>What Is a Data Set?</h3>

            <div class="vocab-box">
                <span class="vocab-label">Vocabulary</span>
                <p><span class="vocab-term">Data set:</span> a collection of specific pieces of information or data.</p>
            </div>

            <p>
                You run into data sets every day. Each one groups related values that you
                can ask questions about.
            </p>

            <table class="content-table">
                <thead>
                    <tr>
                        <th>Data Set</th>
                        <th>One Value Might Be</th>
                        <th>A Question It Could Answer</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Test scores for a class</td>
                        <td>84</td>
                        <td>What is the class average?</td>
                    </tr>
                    <tr>
                        <td>Songs in a playlist</td>
                        <td>A song's length in seconds</td>
                        <td>How long is the whole playlist?</td>
                    </tr>
                    <tr>
                        <td>Daily temperatures for a week</td>
                        <td>21</td>
                        <td>Which temperature was the highest?</td>
                    </tr>
                    <tr>
                        <td>Items on a grocery receipt</td>
                        <td>A price</td>
                        <td>How many items cost more than $5?</td>
                    </tr>
                </tbody>
            </table>

            <h3>Analyzing a Data Set</h3>

            <p>
                Data sets can be <strong>manipulated and analyzed</strong> to solve a
                problem or answer a question. When analyzing one, you access and use its
                values <strong>one at a time</strong>, then process each value according to
                the outcome you want.
            </p>

            <p>A useful way to plan is to ask four questions:</p>

            <ul>
                <li><strong>Goal:</strong> What question am I trying to answer?</li>
                <li><strong>Start:</strong> What do I need to remember before looking at any values?</li>
                <li><strong>Each value:</strong> What should I do with the value I am looking at?</li>
                <li><strong>End:</strong> What do I report after the last value?</li>
            </ul>

            <p>
                The same data set can answer different questions. Only the processing
                changes:
            </p>

            <table class="content-table">
                <thead>
                    <tr>
                        <th>Goal</th>
                        <th>Start</th>
                        <th>For Each Value</th>
                        <th>End</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Find the total</td>
                        <td>Set the sum to 0</td>
                        <td>Add the value to the sum</td>
                        <td>Report the sum</td>
                    </tr>
                    <tr>
                        <td>Find the average</td>
                        <td>Set the sum and count to 0</td>
                        <td>Add the value to the sum and add 1 to the count</td>
                        <td>Divide the sum by the count, if the count is not 0</td>
                    </tr>
                    <tr>
                        <td>Count matches</td>
                        <td>Set the count to 0</td>
                        <td>Add 1 if the value meets the condition</td>
                        <td>Report the count</td>
                    </tr>
                    <tr>
                        <td>Find the maximum</td>
                        <td>Remember the first value as the largest</td>
                        <td>Replace the largest if the value is greater</td>
                        <td>Report the largest</td>
                    </tr>
                </tbody>
            </table>

            <div class="tip-box">
                <h3>⭐ Starr Tip</h3>
                <p>
                    These patterns should look familiar from Lesson 2.9. In Unit 4, you will
                    apply them to collections of data.
                </p>
            </div>

            <h3>Planning with Tables and Diagrams</h3>

            <p>
                Data can be represented visually using a <strong>chart or table</strong>.
                The visual can then help you plan the algorithm that will manipulate the
                data. Suppose you recorded the temperature each school day and want to know
                <strong>how many days were warmer than 20°C</strong>.
            </p>

            <table class="content-table">
                <thead>
                    <tr>
                        <th>Day</th>
                        <th>Temperature (°C)</th>
                        <th>Warmer Than 20?</th>
                        <th>Count So Far</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Monday</td>
                        <td>18</td>
                        <td>No</td>
                        <td>0</td>
                    </tr>
                    <tr>
                        <td>Tuesday</td>
                        <td>21</td>
                        <td>Yes</td>
                        <td>1</td>
                    </tr>
                    <tr>
                        <td>Wednesday</td>
                        <td>17</td>
                        <td>No</td>
                        <td>1</td>
                    </tr>
                    <tr>
                        <td>Thursday</td>
                        <td>24</td>
                        <td>Yes</td>
                        <td>2</td>
                    </tr>
                    <tr>
                        <td>Friday</td>
                        <td>22</td>
                        <td>Yes</td>
                        <td>3</td>
                    </tr>
                </tbody>
            </table>

            <p>The table reveals the steps. In written language, the algorithm is:</p>

            <ol>
                <li>Start a count at 0.</li>
                <li>Look at the next temperature.</li>
                <li>If it is greater than 20, add 1 to the count.</li>
                <li>Repeat steps 2 and 3 until no temperatures remain.</li>
                <li>Report the count, which is 3.</li>
            </ol>

            <p>The same plan can be drawn as a simple flow diagram:</p>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:1.6; color:#E5E7EB; white-space:pre;">[ count = 0 ]
      |
      v
[ Another value? ] -- No --> [ Report count ]
      |         ^
     Yes        |
      v         |
[ If value > 20, add 1 ]</pre>
            </div>

            <h3>From Plan to Java</h3>

            <p>
                You will learn to store a whole data set in an array in the next lesson.
                For now, here is the same plan using tools you already know. The program
                reads the five temperatures one at a time:
            </p>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">Scanner input = new Scanner(System.in);
int count = 0;                              <span style="color:#6B7280;">// start</span>

for (int day = 1; day &lt;= 5; day++) {
    int temperature = input.nextInt();      <span style="color:#6B7280;">// one value at a time</span>
    if (temperature &gt; 20) {                 <span style="color:#6B7280;">// process it</span>
        count++;
    }
}

System.out.println(count);                  <span style="color:#6B7280;">// prints 3 for 18 21 17 24 22</span></pre>
            </div>

            <div class="tip-box">
                <h3>⚠️ Watch Out</h3>
                <p>
                    "Warmer than 20" means <code>&gt; 20</code>, so a day at exactly 20
                    does not count. "At least 20" would mean <code>&gt;= 20</code>.
                </p>
            </div>

            <h3>Check Your Understanding</h3>

            <p>Choose or write your answer, then open it to check.</p>

            <p><strong>1. Which best describes a data set?</strong></p>
            <ul>
                <li>(A) A single variable that never changes</li>
                <li>(B) A collection of specific pieces of information or data</li>
                <li>(C) A method that prints values</li>
                <li>(D) A diagram that contains no values</li>
            </ul>
            <div class="faq-list">
                <details class="faq-item">
                    <summary>Show answer to question 1</summary>
                    <p>B. A data set is a collection of specific pieces of information or data.</p>
                </details>
            </div>

            <p><strong>2. An algorithm starts a total at 0, then for each value in the data set 6, 11, 4, 15 adds the value only if it is greater than 5. What is the final total?</strong></p>
            <ul>
                <li>(A) <code>3</code></li>
                <li>(B) <code>26</code></li>
                <li>(C) <code>32</code></li>
                <li>(D) <code>36</code></li>
            </ul>
            <div class="faq-list">
                <details class="faq-item">
                    <summary>Show answer to question 2</summary>
                    <p>C. The values 6, 11 and 15 are greater than 5, and their sum is <code>32</code>.</p>
                </details>
            </div>

            <p><strong>3. Describe in written steps how to find the shortest song in a playlist with at least one song.</strong></p>
            <div class="faq-list">
                <details class="faq-item">
                    <summary>Show answer to question 3</summary>
                    <p>Remember the first song's length as the shortest. Look at each remaining song one at a time. If its length is less than the shortest so far, replace the shortest. After the last song, report the shortest.</p>
                </details>
            </div>

            <p><strong>4. How can a table help you before you write any code?</strong></p>
            <div class="faq-list">
                <details class="faq-item">
                    <summary>Show answer to question 4</summary>
                    <p>It organizes the data and lets you trace how each value should be processed, which helps you plan the algorithm.</p>
                </details>
            </div>

            <div class="tip-box">
                <h3>📘 Lesson Summary</h3>
                <p>
                    A data set is a collection of data. To analyze it, decide on your goal,
                    use the values one at a time, process each one to suit that goal, and
                    use tables or diagrams to plan the algorithm.
                </p>
            </div>

        </section>

        <section id="questions" class="lesson-section">

            <h2>Frequently Starred Questions</h2>

            <div class="faq-list">

                <details class="faq-item">
                    <summary>Do I need to know arrays for this lesson?</summary>
                    <p>
                        No. This lesson focuses on describing and planning algorithms.
                        Arrays are introduced in Lesson 4.3.
                    </p>
                </details>

                <details class="faq-item">
                    <summary>Does a data set have to contain numbers?</summary>
                    <p>
                        No. It can also hold text, such as names, or other kinds of
                        information, such as true or false responses.
                    </p>
                </details>

                <details class="faq-item">
                    <summary>Does my diagram need special symbols?</summary>
                    <p>
                        What matters most is that your steps, decisions and order are clear
                        enough for someone else to follow.
                    </p>
                </details>

                <details class="faq-item">
                    <summary>Why plan before coding?</summary>
                    <p>
                        Planning helps you catch missing steps and unusual cases, such as
                        an empty data set, before they turn into bugs.
                    </p>
                </details>

            </div>

        </section>

        <section id="misconceptions" class="lesson-section">

            <h2>Common Starrfalls</h2>

            <h3>"I can process the whole data set in a single step"</h3>

            <p>
                An algorithm works through the values one at a time. Your plan should say
                what happens to each one.
            </p>

            <h3>"A maximum can always start at 0"</h3>

            <p>
                If every value is negative, a starting value of 0 gives the wrong answer.
                Start with the first value in the data set.
            </p>

            <h3>"The count and the sum are the same thing"</h3>

            <p>
                A count tracks how many values there are. A sum adds up the values
                themselves.
            </p>

            <h3>"The report step goes inside the loop"</h3>

            <p>
                A final result should be reported after all values have been processed.
                Reporting inside the loop shows unfinished results.
            </p>

        </section>

        <section id="ask-online" class="lesson-section">

            <h2>Starr Online</h2>

            <p>Want more practice? Try asking Starr:</p>

            <ul>
                <li>"Give me a small data set and let me describe an algorithm for it."</li>
                <li>"Quiz me on tracing a count, sum or maximum with a table."</li>
                <li>"Check my written steps for finding an average."</li>
            </ul>

            <div class="tip-box">
                <h3>🤖 Think About It</h3>
                <p>
                    Pick a data set from your own day, such as your screen time this week.
                    What question would you ask about it, and what steps would answer it?
                </p>
            </div>

        </section>
    `,

    "4.3 Array Creation and Access": `

        <section id="content" class="lesson-section">

            <h2>Array Creation and Access</h2>

            <p>
                In Lesson 4.2, you planned algorithms that work through a data set one value at a time. Declaring a separate variable for every value quickly becomes unmanageable. In this lesson, you will meet the <strong>array</strong>, which stores many related values under a single name.
            </p>

            <h3>Learning Objectives</h3>

            <p>By the end of this lesson, you should be able to:</p>

            <table class="content-table">
                <thead>
                    <tr>
                        <th>Objective</th>
                        <th>What You Should Be Able to Do</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>4.3.A</td>
                        <td>Write code that represents collections of related data using one-dimensional (1D) array objects.</td>
                    </tr>
                </tbody>
            </table>

            <h3>What Is an Array?</h3>

            <div class="vocab-box">
                <span class="vocab-label">Vocabulary</span>
                <p><span class="vocab-term">Array:</span> an object that stores multiple values of the same type, which can be either primitive values or object references.</p>
            </div>

            <div class="vocab-box">
                <span class="vocab-label">Vocabulary</span>
                <p><span class="vocab-term">Element:</span> a single value stored in an array.</p>
            </div>

            <p>
                Instead of declaring <code>score1</code>, <code>score2</code>, <code>score3</code> and so on, you can keep all the scores in one array. Square brackets after the type show that a variable refers to an array:
            </p>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">int[] scores;       <span style="color:#6B7280;">// can refer to an array of int values</span>
double[] prices;    <span style="color:#6B7280;">// can refer to an array of double values</span>
String[] names;     <span style="color:#6B7280;">// can refer to an array of String references</span></pre>
            </div>

            <div class="tip-box">
                <h3>⭐ Starr Tip</h3>
                <p>
                    Every element must match the array's type. An <code>int[]</code> cannot hold a <code>String</code>.
                </p>
            </div>

            <h3>Creating an Array with new</h3>

            <p>
                One way to create an array is with the keyword <code>new</code>, followed by the element type and the length in square brackets:
            </p>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">int[] scores = new int[5];          <span style="color:#6B7280;">// 5 int elements</span>
String[] names = new String[3];     <span style="color:#6B7280;">// 3 String references</span></pre>
            </div>

            <p>
                When an array is created with <code>new</code>, every element starts with the <strong>default value</strong> for its type:
            </p>

            <table class="content-table">
                <thead>
                    <tr>
                        <th>Element Type</th>
                        <th>Default Value</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td><code>int</code></td>
                        <td><code>0</code></td>
                    </tr>
                    <tr>
                        <td><code>double</code></td>
                        <td><code>0.0</code></td>
                    </tr>
                    <tr>
                        <td><code>boolean</code></td>
                        <td><code>false</code></td>
                    </tr>
                    <tr>
                        <td>Any reference type, such as <code>String</code></td>
                        <td><code>null</code></td>
                    </tr>
                </tbody>
            </table>

            <div class="tip-box">
                <h3>⚠️ Watch Out</h3>
                <p>
                    <code>new String[3]</code> creates an array with room for three references. It does not create any <code>String</code> objects, so each element is <code>null</code> until you assign one.
                </p>
            </div>

            <h3>Initializer Lists</h3>

            <div class="vocab-box">
                <span class="vocab-label">Vocabulary</span>
                <p><span class="vocab-term">Initializer list:</span> a list of values in braces, separated by commas, used to create and initialize an array.</p>
            </div>

            <p>
                Use an initializer list when you already know the values. The number of values sets the length:
            </p>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">int[] scores = {84, 91, 77, 68};             <span style="color:#6B7280;">// length 4</span>
String[] names = {"Ava", "Ben", "Chloe"};    <span style="color:#6B7280;">// length 3</span></pre>
            </div>

            <h3>The length Attribute</h3>

            <p>
                The length of an array is set when the array is created and <strong>cannot be changed</strong>. You can read it using the <code>length</code> attribute:
            </p>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">int[] scores = {84, 91, 77, 68};
System.out.println(scores.length);    <span style="color:#6B7280;">// prints 4</span></pre>
            </div>

            <table class="content-table">
                <thead>
                    <tr>
                        <th>Type</th>
                        <th>How to Get the Length</th>
                        <th>Parentheses?</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Array</td>
                        <td><code>scores.length</code></td>
                        <td>No, because it is an attribute</td>
                    </tr>
                    <tr>
                        <td><code>String</code></td>
                        <td><code>name.length()</code></td>
                        <td>Yes, because it is a method</td>
                    </tr>
                </tbody>
            </table>

            <h3>Accessing and Modifying Elements</h3>

            <div class="vocab-box">
                <span class="vocab-label">Vocabulary</span>
                <p><span class="vocab-term">Index:</span> the position number of an element. Array indexes start at <code>0</code>.</p>
            </div>

            <p>
                Square brackets <code>[]</code> with an index let you read or change one element. Here is the array <code>{84, 91, 77, 68}</code>:
            </p>

            <table class="content-table">
                <thead>
                    <tr>
                        <th>Index</th>
                        <th>0</th>
                        <th>1</th>
                        <th>2</th>
                        <th>3</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Element</td>
                        <td>84</td>
                        <td>91</td>
                        <td>77</td>
                        <td>68</td>
                    </tr>
                </tbody>
            </table>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">int[] scores = {84, 91, 77, 68};

System.out.println(scores[0]);    <span style="color:#6B7280;">// access: prints 84</span>
scores[2] = 80;                   <span style="color:#6B7280;">// modify: 77 becomes 80</span>
scores[3] += 5;                   <span style="color:#6B7280;">// modify: 68 becomes 73</span>
int total = scores[0] + scores[1];
System.out.println(total);        <span style="color:#6B7280;">// prints 175</span></pre>
            </div>

            <p>
                The index can also be a variable or an expression, as long as it produces a valid <code>int</code> index.
            </p>

            <h3>Valid Indexes and Exceptions</h3>

            <p>
                Valid indexes run from <code>0</code> through <code>length - 1</code>, inclusive. Using any other index results in an <code>ArrayIndexOutOfBoundsException</code>.
            </p>

            <div class="vocab-box">
                <span class="vocab-label">Vocabulary</span>
                <p><span class="vocab-term">ArrayIndexOutOfBoundsException:</span> a run-time error caused by using an index that is less than <code>0</code> or greater than <code>length - 1</code>.</p>
            </div>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">int[] scores = {84, 91, 77, 68};

System.out.println(scores[scores.length - 1]);    <span style="color:#6B7280;">// prints 68</span>
System.out.println(scores[scores.length]);        <span style="color:#6B7280;">// exception: index 4</span>
System.out.println(scores[-1]);                   <span style="color:#6B7280;">// never reached</span></pre>
            </div>

            <div class="tip-box">
                <h3>⭐ Starr Tip</h3>
                <p>
                    The last element is always at <code>array.length - 1</code>. This expression works for any array with at least one element.
                </p>
            </div>

            <h3>Check Your Understanding</h3>

            <p>Choose or write your answer, then open it to check.</p>

            <p><strong>1. What is the value of <code>values[1]</code> after <code>double[] values = new double[4];</code>?</strong></p>

            <ul>
                <li>(A) <code>0</code></li>
                <li>(B) <code>0.0</code></li>
                <li>(C) <code>null</code></li>
                <li>(D) <code>4.0</code></li>
            </ul>

            <div class="faq-list">
                <details class="faq-item">
                    <summary>Show answer to question 1</summary>
                    <p>B. Elements of a new <code>double</code> array start at <code>0.0</code>.</p>
                </details>
            </div>

            <p><strong>2. What does this code print?</strong></p>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">int[] a = {2, 4, 6};
a[1] = a[0] + a[2];
System.out.println(a[1] + " " + a.length);</pre>
            </div>

            <ul>
                <li>(A) <code>6 3</code></li>
                <li>(B) <code>8 2</code></li>
                <li>(C) <code>8 3</code></li>
                <li>(D) <code>10 3</code></li>
            </ul>

            <div class="faq-list">
                <details class="faq-item">
                    <summary>Show answer to question 2</summary>
                    <p>C. Index 1 becomes <code>2 + 6</code>, which is <code>8</code>, and the length is <code>3</code>.</p>
                </details>
            </div>

            <p><strong>3. Write one statement that creates an array named <code>days</code> holding the strings <code>"Mon"</code>, <code>"Tue"</code> and <code>"Wed"</code>.</strong></p>

            <div class="faq-list">
                <details class="faq-item">
                    <summary>Show answer to question 3</summary>
                    <p><code>String[] days = {"Mon", "Tue", "Wed"};</code></p>
                </details>
            </div>

            <p><strong>4. An array has length 10. What are its first and last valid indexes, and what happens if you use index 10?</strong></p>

            <div class="faq-list">
                <details class="faq-item">
                    <summary>Show answer to question 4</summary>
                    <p>The valid indexes are <code>0</code> through <code>9</code>. Using index <code>10</code> results in an <code>ArrayIndexOutOfBoundsException</code>.</p>
                </details>
            </div>

            <div class="tip-box">
                <h3>📘 Lesson Summary</h3>
                <p>
                    An array stores a fixed number of values of one type. Create it with <code>new</code> or an initializer list, find its size with <code>length</code>, and use indexes from <code>0</code> to <code>length - 1</code> to access or modify elements.
                </p>
            </div>

        </section>

        <section id="questions" class="lesson-section">

            <h2>Frequently Starred Questions</h2>

            <div class="faq-list">
                <details class="faq-item">
                    <summary>Can I make an array longer after creating it?</summary>
                    <p>No. The length is fixed. You can create a new, larger array and copy the values into it.</p>
                </details>
                <details class="faq-item">
                    <summary>Can one array hold both numbers and text?</summary>
                    <p>In this course, an array holds values of its declared element type, so an <code>int[]</code> holds only <code>int</code> values.</p>
                </details>
                <details class="faq-item">
                    <summary>What happens if I print an element that is still null?</summary>
                    <p>Printing the element shows <code>null</code>. Calling a method on it, such as <code>names[0].length()</code>, results in a <code>NullPointerException</code>.</p>
                </details>
                <details class="faq-item">
                    <summary>Can an array have a length of 0?</summary>
                    <p>Yes. <code>new int[0]</code> is allowed, but it has no valid indexes.</p>
                </details>
            </div>

        </section>

        <section id="misconceptions" class="lesson-section">

            <h2>Common Starrfalls</h2>

            <h3>"The first element is at index 1"</h3>

            <p>
                The first element is at index <code>0</code>.
            </p>

            <h3>"The last index equals the length"</h3>

            <p>
                The last index is <code>length - 1</code>.
            </p>

            <h3>"length needs parentheses"</h3>

            <p>
                Write <code>array.length</code> for arrays and <code>text.length()</code> for strings.
            </p>

            <h3>"new int[5] stores the number 5"</h3>

            <p>
                It creates an array of five elements, each equal to <code>0</code>. To store only the value 5, write <code>int[] a = {5};</code>.
            </p>

            <div class="tip-box">
                <h3>⚠️ Watch Out</h3>
                <p>
                    An invalid index usually compiles without complaint. The problem appears when that line runs.
                </p>
            </div>

        </section>

        <section id="ask-online" class="lesson-section">

            <h2>Starr Online</h2>

            <p>Want more practice? Try asking Starr:</p>

            <ul>
                <li>"Give me an array and quiz me on its indexes."</li>
                <li>"Show me code that causes an ArrayIndexOutOfBoundsException and let me fix it."</li>
                <li>"Have me practise declaring arrays with new and with initializer lists."</li>
            </ul>

            <div class="tip-box">
                <h3>🤖 Think About It</h3>
                <p>
                    What data in your life could be stored in an array? What type would it be, and how many elements would it need?
                </p>
            </div>

        </section>
    `,

    "4.4 Array Traversals": `

        <section id="content" class="lesson-section">

            <h2>Array Traversals</h2>

            <p>
                In Lesson 4.3, you created arrays and accessed one element at a time by index. Writing a separate line for every element does not work well for large arrays. This lesson shows how loops can visit the elements for you.
            </p>

            <h3>Learning Objectives</h3>

            <p>By the end of this lesson, you should be able to:</p>

            <table class="content-table">
                <thead>
                    <tr>
                        <th>Objective</th>
                        <th>What You Should Be Able to Do</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>4.4.A</td>
                        <td>Write code that traverses the elements of a 1D array, and determine the result of those traversals.</td>
                    </tr>
                </tbody>
            </table>

            <h3>What Is a Traversal?</h3>

            <div class="vocab-box">
                <span class="vocab-label">Vocabulary</span>
                <p><span class="vocab-term">Traversing an array:</span> using repetition statements to access all, or an ordered sequence, of the elements in an array.</p>
            </div>

            <p>
                A traversal can visit every element, or only an ordered part of the array, such as the first half or every other element. You can use an indexed <code>for</code> loop, a <code>while</code> loop or an enhanced <code>for</code> loop.
            </p>

            <h3>Traversing with an Indexed for Loop</h3>

            <p>
                With an indexed <code>for</code> loop, the loop variable is used as the index. It usually starts at <code>0</code> and continues while it is less than <code>length</code>:
            </p>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">int[] scores = {84, 91, 77, 68};

for (int i = 0; i &lt; scores.length; i++) {
    System.out.print(scores[i] + " ");    <span style="color:#6B7280;">// 84 91 77 68</span>
}</pre>
            </div>

            <table class="content-table">
                <thead>
                    <tr>
                        <th>Pass</th>
                        <th><code>i</code></th>
                        <th><code>scores[i]</code></th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>1</td>
                        <td>0</td>
                        <td>84</td>
                    </tr>
                    <tr>
                        <td>2</td>
                        <td>1</td>
                        <td>91</td>
                    </tr>
                    <tr>
                        <td>3</td>
                        <td>2</td>
                        <td>77</td>
                    </tr>
                    <tr>
                        <td>4</td>
                        <td>3</td>
                        <td>68</td>
                    </tr>
                </tbody>
            </table>

            <p>
                By changing the loop header, you can visit a different sequence of elements:
            </p>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;"><span style="color:#6B7280;">// backward: 68 77 91 84</span>
for (int i = scores.length - 1; i &gt;= 0; i--) {
    System.out.print(scores[i] + " ");
}

<span style="color:#6B7280;">// every other element: 84 77</span>
for (int i = 0; i &lt; scores.length; i += 2) {
    System.out.print(scores[i] + " ");
}</pre>
            </div>

            <p>
                Because you have the index, you can also <strong>change</strong> the values stored in the array:
            </p>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">for (int i = 0; i &lt; scores.length; i++) {
    scores[i] += 2;    <span style="color:#6B7280;">// scores is now {86, 93, 79, 70}</span>
}</pre>
            </div>

            <div class="tip-box">
                <h3>⚠️ Watch Out</h3>
                <p>
                    Writing <code>i <= scores.length</code> causes an <code>ArrayIndexOutOfBoundsException</code> on the last pass, because the largest valid index is <code>scores.length - 1</code>.
                </p>
            </div>

            <h3>Traversing with a while Loop</h3>

            <p>
                A <code>while</code> loop can do the same job. Declare the index before the loop and remember to update it:
            </p>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">int[] scores = {84, 91, 77, 68};
int i = 0;

while (i &lt; scores.length) {
    System.out.print(scores[i] + " ");
    i++;
}</pre>
            </div>

            <h3>The Enhanced for Loop</h3>

            <div class="vocab-box">
                <span class="vocab-label">Vocabulary</span>
                <p><span class="vocab-term">Enhanced for loop:</span> a loop that visits the elements of an array one at a time without using an index.</p>
            </div>

            <div class="vocab-box">
                <span class="vocab-label">Vocabulary</span>
                <p><span class="vocab-term">Enhanced for loop variable:</span> the variable declared in an enhanced for loop header. On each iteration, it is assigned a copy of the next element.</p>
            </div>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">int[] scores = {84, 91, 77, 68};
int total = 0;

for (int score : scores) {    <span style="color:#6B7280;">// read as "for each score in scores"</span>
    total += score;
}

System.out.println(total);    <span style="color:#6B7280;">// prints 320</span></pre>
            </div>

            <h3>Changing the Loop Variable</h3>

            <p>
                The loop variable holds a <strong>copy</strong>. Assigning a new value to it does not change the array:
            </p>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">int[] nums = {1, 2, 3};

for (int n : nums) {
    n = n * 10;    <span style="color:#6B7280;">// changes only the copy</span>
}
<span style="color:#6B7280;">// nums is still {1, 2, 3}</span></pre>
            </div>

            <p>
                To change the stored values, use an indexed loop and assign to <code>nums[i]</code>.
            </p>

            <h3>Arrays of Object References</h3>

            <p>
                When an array stores object references, the loop variable receives a copy of a reference. That copy refers to the same object, so calling a method on it <strong>can change the object</strong>. Suppose a <code>Player</code> class has the methods <code>addPoint</code> and <code>getPoints</code>, and every new player starts with 0 points:
            </p>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">Player[] team = {new Player(), new Player()};

for (Player p : team) {
    p.addPoint();            <span style="color:#6B7280;">// changes the object itself</span>
}
System.out.println(team[0].getPoints());    <span style="color:#6B7280;">// prints 1</span>

for (Player p : team) {
    p = new Player();        <span style="color:#6B7280;">// changes only the loop variable</span>
}
System.out.println(team[0].getPoints());    <span style="color:#6B7280;">// still prints 1</span></pre>
            </div>

            <h3>Rewriting an Enhanced for Loop</h3>

            <p>
                Code written with an enhanced <code>for</code> loop can be rewritten using an indexed <code>for</code> loop or a <code>while</code> loop:
            </p>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;"><span style="color:#6B7280;">// enhanced for loop</span>
for (String name : names) {
    System.out.println(name);
}

<span style="color:#6B7280;">// equivalent indexed for loop</span>
for (int i = 0; i &lt; names.length; i++) {
    String name = names[i];
    System.out.println(name);
}</pre>
            </div>

            <table class="content-table">
                <thead>
                    <tr>
                        <th>What You Need</th>
                        <th>Good Choice</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Read every element in order</td>
                        <td>Enhanced <code>for</code> loop</td>
                    </tr>
                    <tr>
                        <td>Know the position of an element</td>
                        <td>Indexed <code>for</code> or <code>while</code> loop</td>
                    </tr>
                    <tr>
                        <td>Replace values stored in the array</td>
                        <td>Indexed <code>for</code> or <code>while</code> loop</td>
                    </tr>
                    <tr>
                        <td>Go backward or skip elements</td>
                        <td>Indexed <code>for</code> or <code>while</code> loop</td>
                    </tr>
                </tbody>
            </table>

            <div class="tip-box">
                <h3>⭐ Starr Tip</h3>
                <p>
                    In an enhanced <code>for</code> loop, the variable is the element itself, not its index. Writing <code>scores[score]</code> is a common mistake.
                </p>
            </div>

            <h3>Check Your Understanding</h3>

            <p>Choose or write your answer, then open it to check.</p>

            <p><strong>1. What does this code print?</strong></p>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">int[] a = {8, 3, 5, 7, 1};
int sum = 0;
for (int i = 1; i &lt; a.length; i += 2) {
    sum += a[i];
}
System.out.println(sum);</pre>
            </div>

            <ul>
                <li>(A) <code>8</code></li>
                <li>(B) <code>10</code></li>
                <li>(C) <code>18</code></li>
                <li>(D) <code>24</code></li>
            </ul>

            <div class="faq-list">
                <details class="faq-item">
                    <summary>Show answer to question 1</summary>
                    <p>B. The loop visits indexes 1 and 3, so the sum is <code>3 + 7</code>, which is <code>10</code>.</p>
                </details>
            </div>

            <p><strong>2. What are the contents of <code>v</code> after this code runs?</strong></p>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">int[] v = {4, 5, 6};
for (int x : v) {
    x++;
}</pre>
            </div>

            <ul>
                <li>(A) <code>{4, 5, 6}</code></li>
                <li>(B) <code>{5, 6, 7}</code></li>
                <li>(C) <code>{0, 0, 0}</code></li>
                <li>(D) <code>{1, 1, 1}</code></li>
            </ul>

            <div class="faq-list">
                <details class="faq-item">
                    <summary>Show answer to question 2</summary>
                    <p>A. The loop variable is a copy, so the array does not change.</p>
                </details>
            </div>

            <p><strong>3. This loop is meant to print every element of <code>data</code>, but it fails. Explain why and fix it: <code>for (int i = 0; i <= data.length; i++) { System.out.println(data[i]); }</code></strong></p>

            <div class="faq-list">
                <details class="faq-item">
                    <summary>Show answer to question 3</summary>
                    <p>On the last pass, <code>i</code> equals <code>data.length</code>, which is not a valid index, so an <code>ArrayIndexOutOfBoundsException</code> occurs. Change the condition to <code>i < data.length</code>.</p>
                </details>
            </div>

            <p><strong>4. Rewrite <code>for (int x : data) { System.out.println(x); }</code> using a <code>while</code> loop.</strong></p>

            <div class="faq-list">
                <details class="faq-item">
                    <summary>Show answer to question 4</summary>
                    <p><code>int i = 0; while (i < data.length) { System.out.println(data[i]); i++; }</code></p>
                </details>
            </div>

            <div class="tip-box">
                <h3>📘 Lesson Summary</h3>
                <p>
                    A traversal uses repetition to access array elements. Indexed loops give you the position and let you replace values. Enhanced <code>for</code> loops give you a copy of each element, which is convenient for reading and for calling methods on objects.
                </p>
            </div>

        </section>

        <section id="questions" class="lesson-section">

            <h2>Frequently Starred Questions</h2>

            <div class="faq-list">
                <details class="faq-item">
                    <summary>Can I get the index inside an enhanced for loop?</summary>
                    <p>The loop does not provide it. Use an indexed loop when you need the position.</p>
                </details>
                <details class="faq-item">
                    <summary>Does a traversal have to visit every element?</summary>
                    <p>No. It can visit an ordered sequence of elements, such as only the second half.</p>
                </details>
                <details class="faq-item">
                    <summary>What happens if the array has length 0?</summary>
                    <p>The loop body does not run, whether you use an enhanced loop or a correctly written indexed loop.</p>
                </details>
                <details class="faq-item">
                    <summary>Which loop should I use?</summary>
                    <p>Use an enhanced loop to read every element in order. Use an indexed loop when you need positions or need to replace values.</p>
                </details>
            </div>

        </section>

        <section id="misconceptions" class="lesson-section">

            <h2>Common Starrfalls</h2>

            <h3>"Changing the loop variable changes the array"</h3>

            <p>
                The loop variable is a copy. Assign to <code>array[i]</code> to replace an element.
            </p>

            <h3>"An enhanced loop can never affect objects"</h3>

            <p>
                Calling a mutator method on the loop variable changes the object that the array refers to.
            </p>

            <h3>"The loop variable is the index"</h3>

            <p>
                In <code>for (int x : values)</code>, <code>x</code> holds an element, not a position.
            </p>

            <h3>"A while loop updates the index for me"</h3>

            <p>
                You must update it yourself. Forgetting <code>i++</code> in the earlier example creates an infinite loop.
            </p>

            <div class="tip-box">
                <h3>⚠️ Watch Out</h3>
                <p>
                    Check both ends of an indexed loop: where it starts and when it stops.
                </p>
            </div>

        </section>

        <section id="ask-online" class="lesson-section">

            <h2>Starr Online</h2>

            <p>Want more practice? Try asking Starr:</p>

            <ul>
                <li>"Give me an array traversal and let me trace it."</li>
                <li>"Show me a broken loop and have me fix the error."</li>
                <li>"Have me rewrite an enhanced for loop as a while loop."</li>
            </ul>

            <div class="tip-box">
                <h3>🤖 Think About It</h3>
                <p>
                    When would you want to walk through a list backward, or check only every other item?
                </p>
            </div>

        </section>
    `,

    "4.5 Implementing Array Algorithms": `

        <section id="content" class="lesson-section">

            <h2>Implementing Array Algorithms</h2>

            <p>
                In Lesson 4.4, you learned to traverse arrays. Most array programs combine a traversal with a small, repeatable pattern. This lesson covers the standard patterns, many of which you first met in Lessons 2.9 and 4.2.
            </p>

            <h3>Learning Objectives</h3>

            <p>By the end of this lesson, you should be able to:</p>

            <table class="content-table">
                <thead>
                    <tr>
                        <th>Objective</th>
                        <th>What You Should Be Able to Do</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>4.5.A</td>
                        <td>Write code for standard and original array algorithms for a given context or specification, and determine their results.</td>
                    </tr>
                </tbody>
            </table>

            <div class="vocab-box">
                <span class="vocab-label">Vocabulary</span>
                <p><span class="vocab-term">Standard array algorithm:</span> a common pattern that uses an array traversal to answer a question about the data, such as finding a maximum or a sum.</p>
            </div>

            <table class="content-table">
                <thead>
                    <tr>
                        <th>Algorithm</th>
                        <th>Key Idea</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Minimum or maximum</td>
                        <td>Track the best value seen so far</td>
                    </tr>
                    <tr>
                        <td>Sum or average</td>
                        <td>Accumulate a total</td>
                    </tr>
                    <tr>
                        <td>At least one element has a property</td>
                        <td>Stop or flag when one match is found</td>
                    </tr>
                    <tr>
                        <td>All elements have a property</td>
                        <td>Look for a single failure</td>
                    </tr>
                    <tr>
                        <td>Count elements with a property</td>
                        <td>Increment a counter on each match</td>
                    </tr>
                    <tr>
                        <td>Consecutive pairs</td>
                        <td>Compare <code>arr[i]</code> with <code>arr[i + 1]</code></td>
                    </tr>
                    <tr>
                        <td>Duplicates</td>
                        <td>Compare each element with the ones after it</td>
                    </tr>
                    <tr>
                        <td>Shift or rotate</td>
                        <td>Move elements left or right</td>
                    </tr>
                    <tr>
                        <td>Reverse</td>
                        <td>Swap elements from both ends</td>
                    </tr>
                </tbody>
            </table>

            <p>
                The examples below use this array:
            </p>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">int[] nums = {4, 9, 2, 9, 7};</pre>
            </div>

            <h3>Minimum or Maximum Value</h3>

            <p>
                Start with the first element, then replace it whenever a better value appears. Starting at <code>0</code> fails if every value is negative.
            </p>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">int max = nums[0];
for (int i = 1; i &lt; nums.length; i++) {
    if (nums[i] &gt; max) {
        max = nums[i];
    }
}
System.out.println(max);    <span style="color:#6B7280;">// prints 9</span></pre>
            </div>

            <p>
                For a minimum, change <code>></code> to <code><</code>.
            </p>

            <h3>Sum or Average</h3>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">int sum = 0;
for (int n : nums) {
    sum += n;
}
double average = (double) sum / nums.length;
System.out.println(sum + " " + average);    <span style="color:#6B7280;">// prints 31 6.2</span></pre>
            </div>

            <div class="tip-box">
                <h3>⚠️ Watch Out</h3>
                <p>
                    Without the <code>(double)</code> cast, <code>sum / nums.length</code> uses integer division and gives <code>6</code>.
                </p>
            </div>

            <h3>Does At Least One Element Have a Property?</h3>

            <p>
                Assume the answer is no, then change it to yes when one match is found:
            </p>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">boolean hasEven = false;
for (int n : nums) {
    if (n % 2 == 0) {
        hasEven = true;
    }
}
System.out.println(hasEven);    <span style="color:#6B7280;">// prints true</span></pre>
            </div>

            <h3>Do All Elements Have a Property?</h3>

            <p>
                Assume the answer is yes, then change it to no as soon as one element fails:
            </p>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">boolean allPositive = true;
for (int n : nums) {
    if (n &lt;= 0) {
        allPositive = false;
    }
}
System.out.println(allPositive);    <span style="color:#6B7280;">// prints true</span></pre>
            </div>

            <h3>Counting Elements with a Property</h3>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">int count = 0;
for (int n : nums) {
    if (n == 9) {
        count++;
    }
}
System.out.println(count);    <span style="color:#6B7280;">// prints 2</span></pre>
            </div>

            <h3>Consecutive Pairs</h3>

            <p>
                To look at each element together with the next one, stop one index early so <code>i + 1</code> stays valid:
            </p>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">for (int i = 0; i &lt; nums.length - 1; i++) {
    System.out.println(nums[i] + " then " + nums[i + 1]);
}
<span style="color:#6B7280;">// 4 then 9, 9 then 2, 2 then 9, 9 then 7</span></pre>
            </div>

            <div class="tip-box">
                <h3>⚠️ Watch Out</h3>
                <p>
                    Using <code>i < nums.length</code> here makes <code>nums[i + 1]</code> go out of bounds on the last pass.
                </p>
            </div>

            <h3>Duplicate Elements</h3>

            <p>
                Compare each element with every element after it. A nested loop does this:
            </p>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">boolean hasDuplicate = false;
for (int i = 0; i &lt; nums.length; i++) {
    for (int j = i + 1; j &lt; nums.length; j++) {
        if (nums[i] == nums[j]) {
            hasDuplicate = true;
        }
    }
}
System.out.println(hasDuplicate);    <span style="color:#6B7280;">// prints true (9 appears twice)</span></pre>
            </div>

            <p>
                This works for primitive values. For <code>String</code> or other objects, compare with <code>equals</code> instead of <code>==</code>.
            </p>

            <h3>Shifting and Rotating Elements</h3>

            <p>
                To shift left, copy each element into the position before it. The first value is overwritten, and the last position needs a replacement. To rotate, save the first value and place it at the end:
            </p>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">int first = nums[0];
for (int i = 0; i &lt; nums.length - 1; i++) {
    nums[i] = nums[i + 1];
}
nums[nums.length - 1] = first;
<span style="color:#6B7280;">// {4, 9, 2, 9, 7} becomes {9, 2, 9, 7, 4}</span></pre>
            </div>

            <div class="tip-box">
                <h3>⭐ Starr Tip</h3>
                <p>
                    Copy in the same direction as the shift. If you shift left starting from the end of the array, you overwrite values before copying them.
                </p>
            </div>

            <h3>Reversing the Order of Elements</h3>

            <p>
                Swap the first and last elements, then the second and second-to-last, and stop at the middle. Use a temporary variable so no value is lost:
            </p>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">int[] a = {4, 9, 2, 9, 7};
for (int i = 0; i &lt; a.length / 2; i++) {
    int temp = a[i];
    a[i] = a[a.length - 1 - i];
    a[a.length - 1 - i] = temp;
}
<span style="color:#6B7280;">// a is now {7, 9, 2, 9, 4}</span></pre>
            </div>

            <p>
                Looping all the way to the end would swap every pair twice and restore the original order.
            </p>

            <h3>Check Your Understanding</h3>

            <p>Choose or write your answer, then open it to check.</p>

            <p><strong>1. What does this code print?</strong></p>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">int[] a = {3, 8, 1, 8, 5};
int c = 0;
for (int n : a) {
    if (n &gt; 4) {
        c++;
    }
}
System.out.println(c);</pre>
            </div>

            <ul>
                <li>(A) <code>2</code></li>
                <li>(B) <code>3</code></li>
                <li>(C) <code>4</code></li>
                <li>(D) <code>5</code></li>
            </ul>

            <div class="faq-list">
                <details class="faq-item">
                    <summary>Show answer to question 1</summary>
                    <p>B. The elements greater than <code>4</code> are <code>8</code>, <code>8</code> and <code>5</code>, so the count is <code>3</code>.</p>
                </details>
            </div>

            <p><strong>2. What are the contents of <code>v</code> after this code runs?</strong></p>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">int[] v = {1, 2, 3, 4};
for (int i = 0; i &lt; v.length; i++) {
    int temp = v[i];
    v[i] = v[v.length - 1 - i];
    v[v.length - 1 - i] = temp;
}</pre>
            </div>

            <ul>
                <li>(A) <code>{4, 3, 2, 1}</code></li>
                <li>(B) <code>{1, 3, 2, 4}</code></li>
                <li>(C) <code>{4, 2, 3, 1}</code></li>
                <li>(D) <code>{1, 2, 3, 4}</code></li>
            </ul>

            <div class="faq-list">
                <details class="faq-item">
                    <summary>Show answer to question 2</summary>
                    <p>D. Looping over the whole array swaps every pair twice, so the original order is restored.</p>
                </details>
            </div>

            <p><strong>3. Write code that sets a boolean variable <code>allPass</code> to <code>true</code> only if every element of the <code>int</code> array <code>scores</code> is at least 50.</strong></p>

            <div class="faq-list">
                <details class="faq-item">
                    <summary>Show answer to question 3</summary>
                    <p><code>boolean allPass = true; for (int s : scores) { if (s < 50) { allPass = false; } }</code></p>
                </details>
            </div>

            <p><strong>4. Why does a loop that compares <code>arr[i]</code> with <code>arr[i + 1]</code> stop at <code>i < arr.length - 1</code>?</strong></p>

            <div class="faq-list">
                <details class="faq-item">
                    <summary>Show answer to question 4</summary>
                    <p>On the last pass, <code>i + 1</code> would equal <code>arr.length</code>, which is not a valid index and causes an <code>ArrayIndexOutOfBoundsException</code>.</p>
                </details>
            </div>

            <div class="tip-box">
                <h3>📘 Lesson Summary</h3>
                <p>
                    Standard array algorithms pair a traversal with a pattern: track a best value, accumulate a total, flag or count matches, compare neighbors, compare pairs, shift elements, or swap from both ends. Choose the starting values and loop bounds carefully.
                </p>
            </div>

        </section>

        <section id="questions" class="lesson-section">

            <h2>Frequently Starred Questions</h2>

            <div class="faq-list">
                <details class="faq-item">
                    <summary>Do I have to memorize every algorithm?</summary>
                    <p>Focus on understanding each pattern: what it starts with, what it does on each pass, and what it reports at the end.</p>
                </details>
                <details class="faq-item">
                    <summary>Why start a maximum with the first element instead of 0?</summary>
                    <p>If every value is negative, a start of <code>0</code> would never be replaced, giving the wrong answer.</p>
                </details>
                <details class="faq-item">
                    <summary>Can I stop a search early?</summary>
                    <p>Yes. Once you have found the answer, you can exit the loop, for example with a <code>while</code> loop whose condition includes <code>!found</code>.</p>
                </details>
                <details class="faq-item">
                    <summary>What if the array is empty?</summary>
                    <p>Algorithms that start with <code>arr[0]</code> need at least one element. Computing an average of zero elements would divide by zero, so check the length first.</p>
                </details>
            </div>

        </section>

        <section id="misconceptions" class="lesson-section">

            <h2>Common Starrfalls</h2>

            <h3>"Start the maximum at 0"</h3>

            <p>
                Start with the first element so negative values work.
            </p>

            <h3>"An average is sum divided by length, always"</h3>

            <p>
                Cast to <code>double</code> first. Otherwise integer division drops the decimal part.
            </p>

            <h3>"Reversing needs a loop over the whole array"</h3>

            <p>
                Loop only to the middle, or each pair is swapped twice.
            </p>

            <h3>"Swapping needs just two assignments"</h3>

            <p>
                Without a temporary variable, one value is overwritten before it can be copied.
            </p>

            <div class="tip-box">
                <h3>⚠️ Watch Out</h3>
                <p>
                    Before you run a traversal that uses <code>i + 1</code> or <code>i - 1</code>, check the first and last passes for an invalid index.
                </p>
            </div>

        </section>

        <section id="ask-online" class="lesson-section">

            <h2>Starr Online</h2>

            <p>Want more practice? Try asking Starr:</p>

            <ul>
                <li>"Give me an array and have me trace a minimum or maximum algorithm."</li>
                <li>"Show me a buggy rotation and let me fix it."</li>
                <li>"Quiz me on which algorithm solves a described problem."</li>
            </ul>

            <div class="tip-box">
                <h3>🤖 Think About It</h3>
                <p>
                    Which of these algorithms could you use on a list of your own, such as quiz scores or daily steps?
                </p>
            </div>

        </section>
    `,

    "4.6 Using Text Files": `

        <section id="content" class="lesson-section">

            <h2>Using Text Files</h2>

            <p>
                So far, your programs have worked with data written directly in the code. Real data usually lives somewhere else. In this lesson, you will read data from a text file, so a program can use information that is stored outside of it.
            </p>

            <h3>Learning Objectives</h3>

            <p>By the end of this lesson, you should be able to:</p>

            <table class="content-table">
                <thead>
                    <tr>
                        <th>Objective</th>
                        <th>What You Should Be Able to Do</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>4.6.A</td>
                        <td>Write code that reads data from a text file.</td>
                    </tr>
                </tbody>
            </table>

            <h3>What Is a File?</h3>

            <div class="vocab-box">
                <span class="vocab-label">Vocabulary</span>
                <p><span class="vocab-term">File:</span> storage for data that persists when the program is not running. The data in a file can be retrieved during program execution.</p>
            </div>

            <p>
                Variables and arrays disappear when a program ends. A file keeps its data. A program can open a file, read its contents, and close it when it is done.
            </p>

            <h3>Connecting a Program to a File</h3>

            <p>
                A file is opened by creating a <code>File</code> object, using the name of the file as the argument of the constructor. A <code>Scanner</code> is then connected to that <code>File</code>:
            </p>

            <table class="content-table">
                <thead>
                    <tr>
                        <th>Code</th>
                        <th>What It Does</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td><code>File(String str)</code></td>
                        <td>Creates a <code>File</code> object. <code>str</code> is the pathname of the file to open for reading.</td>
                    </tr>
                    <tr>
                        <td><code>Scanner(File f)</code></td>
                        <td>Creates a <code>Scanner</code> that reads from the <code>File</code> <code>f</code>.</td>
                    </tr>
                </tbody>
            </table>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">File dataFile = new File("scores.txt");
Scanner input = new Scanner(dataFile);</pre>
            </div>

            <h3>Imports and Exceptions</h3>

            <p>
                The <code>File</code> and <code>IOException</code> classes are part of the <code>java.io</code> package, and <code>Scanner</code> is part of <code>java.util</code>. An <code>import</code> statement makes them available to your program:
            </p>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">import java.io.File;
import java.io.IOException;
import java.util.Scanner;</pre>
            </div>

            <div class="vocab-box">
                <span class="vocab-label">Vocabulary</span>
                <p><span class="vocab-term">IOException:</span> an exception that can occur when a file cannot be opened or read. Code that uses the <code>File</code> class must indicate what to do in this situation.</p>
            </div>

            <p>
                One way to do this is to add <code>throws IOException</code> to the header of the method that uses the file. If the file name is invalid, the program terminates.
            </p>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">public static void main(String[] args) throws IOException {
    File dataFile = new File("scores.txt");
    Scanner input = new Scanner(dataFile);
    <span style="color:#6B7280;">// read the file here</span>
}</pre>
            </div>

            <div class="tip-box">
                <h3>⚠️ Watch Out</h3>
                <p>
                    Without <code>throws IOException</code>, code that creates a <code>Scanner</code> from a <code>File</code> does not compile.
                </p>
            </div>

            <h3>Scanner Methods for Reading</h3>

            <p>
                These <code>Scanner</code> methods are part of the Java Quick Reference:
            </p>

            <table class="content-table">
                <thead>
                    <tr>
                        <th>Method</th>
                        <th>What It Does</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td><code>int nextInt()</code></td>
                        <td>Returns the next <code>int</code> from the file. Results in an <code>InputMismatchException</code> if the next <code>int</code> does not exist or is out of range.</td>
                    </tr>
                    <tr>
                        <td><code>double nextDouble()</code></td>
                        <td>Returns the next <code>double</code>. Results in an <code>InputMismatchException</code> if the next <code>double</code> does not exist.</td>
                    </tr>
                    <tr>
                        <td><code>boolean nextBoolean()</code></td>
                        <td>Returns the next <code>boolean</code>. Results in an <code>InputMismatchException</code> if the next <code>boolean</code> does not exist.</td>
                    </tr>
                    <tr>
                        <td><code>String nextLine()</code></td>
                        <td>Returns the next line of text as a <code>String</code>. Can return the empty string if called immediately after another <code>Scanner</code> method that is reading from the same source.</td>
                    </tr>
                    <tr>
                        <td><code>String next()</code></td>
                        <td>Returns the next <code>String</code>, up to the next whitespace.</td>
                    </tr>
                    <tr>
                        <td><code>boolean hasNext()</code></td>
                        <td>Returns <code>true</code> if there is a next item to read, and <code>false</code> otherwise.</td>
                    </tr>
                    <tr>
                        <td><code>void close()</code></td>
                        <td>Closes this scanner.</td>
                    </tr>
                </tbody>
            </table>

            <div class="tip-box">
                <h3>🚫 Exclusion Statement</h3>
                <p>
                    Accepting input from the keyboard is outside the scope of the AP Computer Science A course and exam.
                </p>
            </div>

            <div class="tip-box">
                <h3>🚫 Exclusion Statement</h3>
                <p>
                    Writing or analyzing code that uses both <code>nextLine</code> and other <code>Scanner</code> methods on the same input source is outside the scope of the AP Computer Science A course and exam.
                </p>
            </div>

            <p>
                Using <code>nextLine</code> and the other <code>Scanner</code> methods together sometimes needs extra code, because they handle whitespace differently. For the exam, you will not be asked to write or analyze code that mixes them on one source.
            </p>

            <h3>Reading a Whole File with a while Loop</h3>

            <p>
                A <code>while</code> loop can detect whether the file still contains items to read, by using <code>hasNext</code> as the condition. Suppose <code>scores.txt</code> contains:
            </p>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">84 91
77 68</pre>
            </div>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">int sum = 0;
while (input.hasNext()) {
    sum += input.nextInt();
}
input.close();
System.out.println(sum);    <span style="color:#6B7280;">// prints 320</span></pre>
            </div>

            <h3>Closing the File</h3>

            <p>
                A file should be closed when the program is finished using it. Call the <code>close</code> method of the <code>Scanner</code>, as in the example above.
            </p>

            <h3>Splitting a Line into Pieces</h3>

            <p>
                A line of text often holds several values. The <code>String</code> method <code>split</code> breaks a <code>String</code> into an array of substrings around matches of the given delimiter <code>del</code>:
            </p>

            <table class="content-table">
                <thead>
                    <tr>
                        <th>Method</th>
                        <th>What It Does</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td><code>String[] split(String del)</code></td>
                        <td>Returns a <code>String</code> array where each element is a substring of this <code>String</code>, which has been split around matches of <code>del</code>.</td>
                    </tr>
                </tbody>
            </table>

            <div class="tip-box">
                <h3>🚫 Exclusion Statement</h3>
                <p>
                    The parameter <code>del</code> uses a format called a regular expression. Writing or analyzing code that uses any of the special properties of regular expressions (for example, <code>&#92;&#92;*</code> or <code>&#92;&#92;.</code>) is outside the scope of the AP Computer Science A course and exam.
                </p>
            </div>

            <p>
                Suppose each line of <code>students.txt</code> holds a name and a grade, separated by a comma, such as <code>Ava,84</code>:
            </p>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">while (input.hasNext()) {
    String line = input.nextLine();
    String[] parts = line.split(",");
    String name = parts[0];
    int grade = Integer.parseInt(parts[1]);
    System.out.println(name + " scored " + grade);
}</pre>
            </div>

            <div class="tip-box">
                <h3>⭐ Starr Tip</h3>
                <p>
                    The pieces from <code>split</code> are always <code>String</code> values. Use <code>Integer.parseInt</code> to turn one into an <code>int</code>.
                </p>
            </div>

            <h3>Check Your Understanding</h3>

            <p>Choose or write your answer, then open it to check.</p>

            <p><strong>1. Which statement connects a <code>Scanner</code> to a file named <code>data.txt</code>?</strong></p>

            <ul>
                <li>(A) <code>Scanner input = new Scanner("data.txt");</code></li>
                <li>(B) <code>Scanner input = new Scanner(new File("data.txt"));</code></li>
                <li>(C) <code>Scanner input = new File("data.txt");</code></li>
                <li>(D) <code>File input = new Scanner("data.txt");</code></li>
            </ul>

            <div class="faq-list">
                <details class="faq-item">
                    <summary>Show answer to question 1</summary>
                    <p>B. A <code>File</code> object is created from the file name, and the <code>Scanner</code> constructor accepts that <code>File</code>.</p>
                </details>
            </div>

            <p><strong>2. The file <code>nums.txt</code> contains <code>3 5 8</code>. What does this code print?</strong></p>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">Scanner input = new Scanner(new File("nums.txt"));
int total = 0;
while (input.hasNext()) {
    total += input.nextInt();
}
System.out.println(total);</pre>
            </div>

            <ul>
                <li>(A) <code>3</code></li>
                <li>(B) <code>8</code></li>
                <li>(C) <code>16</code></li>
                <li>(D) Nothing, because the loop never runs</li>
            </ul>

            <div class="faq-list">
                <details class="faq-item">
                    <summary>Show answer to question 2</summary>
                    <p>C. The loop reads 3, 5 and 8, and their sum is <code>16</code>.</p>
                </details>
            </div>

            <p><strong>3. Why does a method that creates a <code>Scanner</code> from a <code>File</code> need <code>throws IOException</code> in its header?</strong></p>

            <div class="faq-list">
                <details class="faq-item">
                    <summary>Show answer to question 3</summary>
                    <p>The file might not be able to be opened, and Java requires the code to indicate what to do in that case. Adding <code>throws IOException</code> does this, and the program terminates if the file name is invalid.</p>
                </details>
            </div>

            <p><strong>4. The <code>String</code> <code>line</code> holds <code>"Ben,91"</code>. Write code that stores the number <code>91</code> in an <code>int</code> variable named <code>grade</code>.</strong></p>

            <div class="faq-list">
                <details class="faq-item">
                    <summary>Show answer to question 4</summary>
                    <p><code>String[] parts = line.split(","); int grade = Integer.parseInt(parts[1]);</code></p>
                </details>
            </div>

            <div class="tip-box">
                <h3>📘 Lesson Summary</h3>
                <p>
                    A file stores data that persists. Connect to it with <code>File</code> and <code>Scanner</code>, import <code>java.io</code> classes, and handle <code>IOException</code>. Use <code>hasNext</code> in a <code>while</code> loop to read until the end, <code>split</code> to break up lines, and <code>close</code> when you are done.
                </p>
            </div>

        </section>

        <section id="questions" class="lesson-section">

            <h2>Frequently Starred Questions</h2>

            <div class="faq-list">
                <details class="faq-item">
                    <summary>Where does the program look for the file?</summary>
                    <p>It uses the file name or pathname you give. If the file cannot be found or opened, the program terminates.</p>
                </details>
                <details class="faq-item">
                    <summary>What happens if I call nextInt but the next item is text?</summary>
                    <p>An <code>InputMismatchException</code> occurs.</p>
                </details>
                <details class="faq-item">
                    <summary>What is the difference between next and nextLine?</summary>
                    <p><code>next</code> returns the next <code>String</code> up to whitespace, while <code>nextLine</code> returns the whole next line of text.</p>
                </details>
                <details class="faq-item">
                    <summary>Do I really have to close the file?</summary>
                    <p>Yes. A file should be closed when your program is finished using it.</p>
                </details>
            </div>

        </section>

        <section id="misconceptions" class="lesson-section">

            <h2>Common Starrfalls</h2>

            <h3>"A Scanner can read a file name directly"</h3>

            <p>
                Creating <code>new Scanner("data.txt")</code> scans that text itself. To read the file, pass a <code>File</code> object.
            </p>

            <h3>"I can skip throws IOException"</h3>

            <p>
                Code that uses the <code>File</code> class must say what to do if the file cannot be opened.
            </p>

            <h3>"split returns a single String"</h3>

            <p>
                It returns a <code>String</code> array, so use an index such as <code>parts[0]</code>.
            </p>

            <h3>"I do not need hasNext"</h3>

            <p>
                Calling a read method after the last item causes an exception. Use <code>hasNext</code> as the loop condition.
            </p>

            <div class="tip-box">
                <h3>⚠️ Watch Out</h3>
                <p>
                    Remember the imports: <code>java.io.File</code>, <code>java.io.IOException</code> and <code>java.util.Scanner</code>.
                </p>
            </div>

        </section>

        <section id="ask-online" class="lesson-section">

            <h2>Starr Online</h2>

            <p>Want more practice? Try asking Starr:</p>

            <ul>
                <li>"Give me a small file and have me trace a loop that reads it."</li>
                <li>"Show me broken file-reading code and let me fix it."</li>
                <li>"Quiz me on what split returns for different lines."</li>
            </ul>

            <div class="tip-box">
                <h3>🤖 Think About It</h3>
                <p>
                    What data could your own program read from a file, such as game scores or a class list?
                </p>
            </div>

        </section>
    `,

    "4.7 Wrapper Classes": `

        <section id="content" class="lesson-section">

            <h2>Wrapper Classes</h2>

            <p>
                Java has primitive types such as <code>int</code> and <code>double</code>, and it has objects. Sometimes you need to treat a primitive value like an object, or an object like a primitive. This lesson introduces the <code>Integer</code> and <code>Double</code> classes, which make that possible.
            </p>

            <h3>Learning Objectives</h3>

            <p>By the end of this lesson, you should be able to:</p>

            <table class="content-table">
                <thead>
                    <tr>
                        <th>Objective</th>
                        <th>What You Should Be Able to Do</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>4.7.A</td>
                        <td>Write code that uses <code>Integer</code> and <code>Double</code> objects created from their primitive counterparts, and determine the result.</td>
                    </tr>
                </tbody>
            </table>

            <h3>The Integer and Double Classes</h3>

            <div class="vocab-box">
                <span class="vocab-label">Vocabulary</span>
                <p><span class="vocab-term">Wrapper class:</span> a class whose objects hold a primitive value. <code>Integer</code> wraps an <code>int</code>, and <code>Double</code> wraps a <code>double</code>.</p>
            </div>

            <p>
                The <code>Integer</code> and <code>Double</code> classes are part of the <code>java.lang</code> package, so they are available without an import. Both are <strong>immutable</strong>: once an <code>Integer</code> or <code>Double</code> object is created, its attributes cannot be changed.
            </p>

            <table class="content-table">
                <thead>
                    <tr>
                        <th>Primitive</th>
                        <th>Wrapper Class</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td><code>int</code></td>
                        <td><code>Integer</code></td>
                    </tr>
                    <tr>
                        <td><code>double</code></td>
                        <td><code>Double</code></td>
                    </tr>
                </tbody>
            </table>

            <div class="tip-box">
                <h3>⭐ Starr Tip</h3>
                <p>
                    <code>Integer</code> and <code>Double</code> start with capital letters because they are classes. <code>int</code> and <code>double</code> are lowercase because they are primitive types.
                </p>
            </div>

            <h3>Autoboxing</h3>

            <div class="vocab-box">
                <span class="vocab-label">Vocabulary</span>
                <p><span class="vocab-term">Autoboxing:</span> the automatic conversion that the Java compiler makes between primitive types and their corresponding object wrapper classes, such as converting an <code>int</code> to an <code>Integer</code> and a <code>double</code> to a <code>Double</code>.</p>
            </div>

            <p>
                The compiler applies autoboxing when a primitive value is:
            </p>

            <ul>
                <li>passed as a parameter to a method that expects an object of the corresponding wrapper class</li>
                <li>assigned to a variable of the corresponding wrapper class</li>
            </ul>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">Integer count = 5;       <span style="color:#6B7280;">// int 5 is autoboxed to an Integer</span>
Double price = 4.75;     <span style="color:#6B7280;">// double 4.75 is autoboxed to a Double</span>

public static void show(Integer n) {
    System.out.println(n);
}

show(8);                 <span style="color:#6B7280;">// int 8 is autoboxed in the call</span></pre>
            </div>

            <h3>Unboxing</h3>

            <div class="vocab-box">
                <span class="vocab-label">Vocabulary</span>
                <p><span class="vocab-term">Unboxing:</span> the automatic conversion that the Java compiler makes from the wrapper class to the primitive type, such as converting an <code>Integer</code> to an <code>int</code> and a <code>Double</code> to a <code>double</code>.</p>
            </div>

            <p>
                The compiler applies unboxing when a wrapper class object is:
            </p>

            <ul>
                <li>passed as a parameter to a method that expects a value of the corresponding primitive type</li>
                <li>assigned to a variable of the corresponding primitive type</li>
            </ul>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">Integer count = 5;
int plain = count;          <span style="color:#6B7280;">// Integer is unboxed to an int</span>
double half = plain / 2.0;  <span style="color:#6B7280;">// 2.5</span>

public static int doubleIt(int n) {
    return n * 2;
}

System.out.println(doubleIt(count));    <span style="color:#6B7280;">// Integer unboxed in the call, prints 10</span></pre>
            </div>

            <table class="content-table">
                <thead>
                    <tr>
                        <th>Conversion</th>
                        <th>Direction</th>
                        <th>Example</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Autoboxing</td>
                        <td>Primitive to wrapper</td>
                        <td><code>Integer a = 7;</code></td>
                    </tr>
                    <tr>
                        <td>Unboxing</td>
                        <td>Wrapper to primitive</td>
                        <td><code>int b = a;</code></td>
                    </tr>
                </tbody>
            </table>

            <h3>Immutability in Action</h3>

            <p>
                Because <code>Integer</code> and <code>Double</code> objects cannot be changed, an expression that seems to change one actually creates a new object:
            </p>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">Integer score = 10;
score = score + 5;      <span style="color:#6B7280;">// unboxes, adds, then autoboxes a new Integer</span>
System.out.println(score);    <span style="color:#6B7280;">// prints 15</span></pre>
            </div>

            <h3>Converting Text to Numbers</h3>

            <p>
                Two methods are part of the Java Quick Reference. They are class methods, so you call them with the class name:
            </p>

            <table class="content-table">
                <thead>
                    <tr>
                        <th>Method</th>
                        <th>What It Does</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td><code>static int Integer.parseInt(String s)</code></td>
                        <td>Returns the <code>String</code> argument as an <code>int</code>.</td>
                    </tr>
                    <tr>
                        <td><code>static double Double.parseDouble(String s)</code></td>
                        <td>Returns the <code>String</code> argument as a <code>double</code>.</td>
                    </tr>
                </tbody>
            </table>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">int quantity = Integer.parseInt("12");
double cost = Double.parseDouble("3.50");
System.out.println(quantity * cost);    <span style="color:#6B7280;">// prints 42.0</span></pre>
            </div>

            <div class="tip-box">
                <h3>⚠️ Watch Out</h3>
                <p>
                    The <code>String</code> must contain a valid number. <code>Integer.parseInt("12.5")</code> and <code>Integer.parseInt("hello")</code> are run-time errors.
                </p>
            </div>

            <p>
                These methods pair well with Lesson 4.6, where <code>split</code> returns pieces of text from a file that you then convert to numbers.
            </p>

            <h3>Check Your Understanding</h3>

            <p>Choose or write your answer, then open it to check.</p>

            <p><strong>1. Which statement is an example of autoboxing?</strong></p>

            <ul>
                <li>(A) <code>int x = 9;</code></li>
                <li>(B) <code>int y = Integer.parseInt("9");</code></li>
                <li>(C) <code>Integer z = 9;</code></li>
                <li>(D) <code>double w = 9.0;</code></li>
            </ul>

            <div class="faq-list">
                <details class="faq-item">
                    <summary>Show answer to question 1</summary>
                    <p>C. The primitive <code>int</code> value <code>9</code> is automatically converted to an <code>Integer</code>.</p>
                </details>
            </div>

            <p><strong>2. What does this code print?</strong></p>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">Integer a = 7;
int b = a + 3;
Double d = b * 1.5;
System.out.println(d);</pre>
            </div>

            <ul>
                <li>(A) <code>15</code></li>
                <li>(B) <code>15.0</code></li>
                <li>(C) <code>10.0</code></li>
                <li>(D) It does not compile</li>
            </ul>

            <div class="faq-list">
                <details class="faq-item">
                    <summary>Show answer to question 2</summary>
                    <p>B. <code>b</code> is <code>10</code>, and <code>10 * 1.5</code> is the <code>double</code> <code>15.0</code>, which is autoboxed to a <code>Double</code>.</p>
                </details>
            </div>

            <p><strong>3. Write code that converts the <code>String</code> values <code>"42"</code> and <code>"3.5"</code> to numbers and prints their sum.</strong></p>

            <div class="faq-list">
                <details class="faq-item">
                    <summary>Show answer to question 3</summary>
                    <p><code>int a = Integer.parseInt("42"); double b = Double.parseDouble("3.5"); System.out.println(a + b);</code> This prints <code>45.5</code>.</p>
                </details>
            </div>

            <p><strong>4. <code>Integer</code> objects are immutable. What does that mean?</strong></p>

            <div class="faq-list">
                <details class="faq-item">
                    <summary>Show answer to question 4</summary>
                    <p>Once an <code>Integer</code> object is created, its attributes cannot be changed. An expression that seems to change one creates a new object instead.</p>
                </details>
            </div>

            <div class="tip-box">
                <h3>📘 Lesson Summary</h3>
                <p>
                    <code>Integer</code> and <code>Double</code> are immutable wrapper classes for <code>int</code> and <code>double</code>. Autoboxing and unboxing convert between primitives and objects automatically, and <code>Integer.parseInt</code> and <code>Double.parseDouble</code> convert text to numbers.
                </p>
            </div>

        </section>

        <section id="questions" class="lesson-section">

            <h2>Frequently Starred Questions</h2>

            <div class="faq-list">
                <details class="faq-item">
                    <summary>Do I have to write the conversion myself?</summary>
                    <p>No. The compiler performs autoboxing and unboxing automatically in the situations covered in this lesson.</p>
                </details>
                <details class="faq-item">
                    <summary>Why do wrapper classes exist?</summary>
                    <p>Some code works only with objects. Wrapper classes let primitive values be used in those places.</p>
                </details>
                <details class="faq-item">
                    <summary>Do I need to import Integer or Double?</summary>
                    <p>No. They are part of the <code>java.lang</code> package, which is available by default.</p>
                </details>
                <details class="faq-item">
                    <summary>What happens if parseInt gets text that is not a number?</summary>
                    <p>The program results in a run-time error, so the <code>String</code> must hold a valid <code>int</code>.</p>
                </details>
            </div>

        </section>

        <section id="misconceptions" class="lesson-section">

            <h2>Common Starrfalls</h2>

            <h3>"Integer and int are the same thing"</h3>

            <p>
                <code>int</code> is a primitive type, and <code>Integer</code> is a class. Java converts between them automatically, but they are not the same.
            </p>

            <h3>"parseInt can read decimals"</h3>

            <p>
                <code>Integer.parseInt("3.5")</code> fails. Use <code>Double.parseDouble</code> for decimal text.
            </p>

            <h3>"An Integer object can be modified in place"</h3>

            <p>
                It is immutable. A new object is created when a new value is assigned.
            </p>

            <h3>"parseInt is called on a String"</h3>

            <p>
                It is a class method called with the class name: <code>Integer.parseInt(text)</code>, not <code>text.parseInt()</code>.
            </p>

            <div class="tip-box">
                <h3>⚠️ Watch Out</h3>
                <p>
                    A <code>Double</code> can only be autoboxed from a <code>double</code>. Assigning the <code>int</code> literal <code>5</code> to a <code>Double</code> variable does not compile, so write <code>5.0</code>.
                </p>
            </div>

        </section>

        <section id="ask-online" class="lesson-section">

            <h2>Starr Online</h2>

            <p>Want more practice? Try asking Starr:</p>

            <ul>
                <li>"Give me code and have me decide where autoboxing and unboxing happen."</li>
                <li>"Quiz me on parseInt versus parseDouble."</li>
                <li>"Show me a parsing mistake and let me fix it."</li>
            </ul>

            <div class="tip-box">
                <h3>🤖 Think About It</h3>
                <p>
                    When might a program receive a number as text, such as from a file or a form?
                </p>
            </div>

        </section>
    `,

    "4.8 ArrayList Methods": `

        <section id="content" class="lesson-section">

            <h2>ArrayList Methods</h2>

            <p>
                Arrays are fixed in length, which is limiting when you do not know how many items you will have. An <code>ArrayList</code> is a collection that can grow and shrink as your program runs. In this lesson, you will learn to create one and to use its methods.
            </p>

            <h3>Learning Objectives</h3>

            <p>By the end of this lesson, you should be able to:</p>

            <table class="content-table">
                <thead>
                    <tr>
                        <th>Objective</th>
                        <th>What You Should Be Able to Do</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>4.8.A</td>
                        <td>Write code for collections of related objects using <code>ArrayList</code> objects, and determine the result of calling methods on them.</td>
                    </tr>
                </tbody>
            </table>

            <h3>What Is an ArrayList?</h3>

            <div class="vocab-box">
                <span class="vocab-label">Vocabulary</span>
                <p><span class="vocab-term">ArrayList:</span> an object that is mutable in size and contains object references.</p>
            </div>

            <p>
                <strong>Mutable in size</strong> means items can be added and removed after the list is created, unlike an array, whose length is fixed. An <code>ArrayList</code> holds object references, so primitive values are stored as their wrapper class objects, such as <code>Integer</code> and <code>Double</code> from Lesson 4.7.
            </p>

            <table class="content-table">
                <thead>
                    <tr>
                        <th></th>
                        <th>Array</th>
                        <th>ArrayList</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Length</td>
                        <td>Fixed when created</td>
                        <td>Changes as items are added or removed</td>
                    </tr>
                    <tr>
                        <td>Holds</td>
                        <td>Primitive values or object references</td>
                        <td>Object references</td>
                    </tr>
                    <tr>
                        <td>Size</td>
                        <td><code>arr.length</code></td>
                        <td><code>list.size()</code></td>
                    </tr>
                    <tr>
                        <td>Access an element</td>
                        <td><code>arr[i]</code></td>
                        <td><code>list.get(i)</code></td>
                    </tr>
                </tbody>
            </table>

            <h3>Importing and Creating an ArrayList</h3>

            <p>
                The <code>ArrayList</code> class is part of the <code>java.util</code> package, so an <code>import</code> statement is needed. The constructor <code>ArrayList()</code> constructs an empty list:
            </p>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">import java.util.ArrayList;

ArrayList&lt;String&gt; names = new ArrayList&lt;String&gt;();    <span style="color:#6B7280;">// empty list</span></pre>
            </div>

            <div class="vocab-box">
                <span class="vocab-label">Vocabulary</span>
                <p><span class="vocab-term">Generic type:</span> a type such as <code>ArrayList&lt;E&gt;</code>, where the type parameter <code>E</code> specifies the type of the elements.</p>
            </div>

            <p>
                When <code>ArrayList&lt;E&gt;</code> is specified, the parameter and return types of the <code>ArrayList</code> methods are type <code>E</code>. <code>ArrayList&lt;E&gt;</code> is preferred over a plain <code>ArrayList</code>, because it allows the compiler to find errors that would otherwise be found at run-time:
            </p>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">ArrayList&lt;String&gt; names = new ArrayList&lt;String&gt;();
names.add("Ava");     <span style="color:#6B7280;">// fine</span>
names.add(42);        <span style="color:#6B7280;">// compile-time error: 42 is not a String</span></pre>
            </div>

            <h3>The Methods</h3>

            <p>
                These <code>ArrayList</code> methods are part of the Java Quick Reference:
            </p>

            <table class="content-table">
                <thead>
                    <tr>
                        <th>Method</th>
                        <th>What It Does</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td><code>int size()</code></td>
                        <td>Returns the number of elements in the list.</td>
                    </tr>
                    <tr>
                        <td><code>boolean add(E obj)</code></td>
                        <td>Appends <code>obj</code> to the end of the list, and returns <code>true</code>.</td>
                    </tr>
                    <tr>
                        <td><code>void add(int index, E obj)</code></td>
                        <td>Inserts <code>obj</code> at position <code>index</code> (<code>0 &lt;= index &lt;= size</code>), moving elements at position <code>index</code> and higher to the right (adds 1 to their indices) and adding 1 to size.</td>
                    </tr>
                    <tr>
                        <td><code>E get(int index)</code></td>
                        <td>Returns the element at position <code>index</code> in the list.</td>
                    </tr>
                    <tr>
                        <td><code>E set(int index, E obj)</code></td>
                        <td>Replaces the element at position <code>index</code> with <code>obj</code>, and returns the element formerly at position <code>index</code>.</td>
                    </tr>
                    <tr>
                        <td><code>E remove(int index)</code></td>
                        <td>Removes the element from position <code>index</code>, moving elements at position <code>index + 1</code> and higher to the left (subtracts 1 from their indices) and subtracting 1 from size. Returns the element formerly at position <code>index</code>.</td>
                    </tr>
                </tbody>
            </table>

            <div class="vocab-box">
                <span class="vocab-label">Vocabulary</span>
                <p><span class="vocab-term">Index:</span> the position of an element in an <code>ArrayList</code>. Indexes start at <code>0</code> and end at the number of elements minus 1.</p>
            </div>

            <h3>Tracing a List</h3>

            <p>
                The comment after each line shows the contents of the list:
            </p>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">ArrayList&lt;String&gt; names = new ArrayList&lt;String&gt;();

names.add("Ava");            <span style="color:#6B7280;">// [Ava]</span>
names.add("Ben");            <span style="color:#6B7280;">// [Ava, Ben]</span>
names.add("Chloe");          <span style="color:#6B7280;">// [Ava, Ben, Chloe]</span>
names.add(1, "Dan");         <span style="color:#6B7280;">// [Ava, Dan, Ben, Chloe]</span>

String old = names.set(0, "Zoe");    <span style="color:#6B7280;">// [Zoe, Dan, Ben, Chloe], old is "Ava"</span>
String gone = names.remove(2);       <span style="color:#6B7280;">// [Zoe, Dan, Chloe], gone is "Ben"</span>

System.out.println(names.size());    <span style="color:#6B7280;">// prints 3</span>
System.out.println(names.get(1));    <span style="color:#6B7280;">// prints Dan</span></pre>
            </div>

            <p>
                Notice how <code>add(1, "Dan")</code> pushed <code>Ben</code> and <code>Chloe</code> to the right, and how <code>remove(2)</code> pulled the later elements to the left. Their indexes changed.
            </p>

            <div class="tip-box">
                <h3>⭐ Starr Tip</h3>
                <p>
                    <code>add(obj)</code> adds to the end, while <code>add(index, obj)</code> inserts. <code>set</code> replaces and does not change the size. <code>remove</code> shrinks the list by one.
                </p>
            </div>

            <h3>Valid Indexes</h3>

            <p>
                Valid indexes for <code>get</code>, <code>set</code> and <code>remove</code> run from <code>0</code> to <code>size() - 1</code>. For the two-parameter <code>add</code>, the index may also equal <code>size()</code>, which adds to the end. Other values cause an <code>IndexOutOfBoundsException</code>.
            </p>

            <h3>Lists of Wrapper Objects</h3>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">ArrayList&lt;Integer&gt; nums = new ArrayList&lt;Integer&gt;();
nums.add(10);            <span style="color:#6B7280;">// int 10 is autoboxed to an Integer</span>
nums.add(20);
int first = nums.get(0); <span style="color:#6B7280;">// Integer is unboxed to an int</span>
System.out.println(first + nums.get(1));    <span style="color:#6B7280;">// prints 30</span></pre>
            </div>

            <div class="tip-box">
                <h3>⚠️ Watch Out</h3>
                <p>
                    <code>remove(int index)</code> takes a position. On an <code>ArrayList&lt;Integer&gt;</code>, <code>nums.remove(1)</code> removes the element at index <code>1</code>, not the value <code>1</code>.
                </p>
            </div>

            <h3>Check Your Understanding</h3>

            <p>Choose or write your answer, then open it to check.</p>

            <p><strong>1. Which statement correctly creates an empty list of <code>String</code> objects?</strong></p>

            <ul>
                <li>(A) <code>ArrayList&lt;String&gt; list = new ArrayList&lt;String&gt;[0];</code></li>
                <li>(B) <code>ArrayList&lt;String&gt; list = new ArrayList&lt;String&gt;();</code></li>
                <li>(C) <code>String[] list = new ArrayList&lt;String&gt;();</code></li>
                <li>(D) <code>ArrayList list = new String();</code></li>
            </ul>

            <div class="faq-list">
                <details class="faq-item">
                    <summary>Show answer to question 1</summary>
                    <p>B. It uses the generic type and the no-parameter constructor.</p>
                </details>
            </div>

            <p><strong>2. What does this code print?</strong></p>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">ArrayList&lt;Integer&gt; nums = new ArrayList&lt;Integer&gt;();
nums.add(4);
nums.add(8);
nums.add(0, 2);
nums.remove(1);
nums.set(1, 9);
System.out.println(nums + " " + nums.size());</pre>
            </div>

            <ul>
                <li>(A) <code>[2, 9] 2</code></li>
                <li>(B) <code>[2, 8, 9] 3</code></li>
                <li>(C) <code>[4, 9] 2</code></li>
                <li>(D) <code>[2, 9] 3</code></li>
            </ul>

            <div class="faq-list">
                <details class="faq-item">
                    <summary>Show answer to question 2</summary>
                    <p>A. The list is <code>[4, 8]</code>, then <code>[2, 4, 8]</code>, then <code>[2, 8]</code> after <code>remove(1)</code>, then <code>[2, 9]</code> after <code>set</code>. Its size is <code>2</code>.</p>
                </details>
            </div>

            <p><strong>3. Why is <code>ArrayList&lt;String&gt;</code> preferred over a plain <code>ArrayList</code>?</strong></p>

            <div class="faq-list">
                <details class="faq-item">
                    <summary>Show answer to question 3</summary>
                    <p>Specifying the element type allows the compiler to find errors, such as adding a non-<code>String</code> value, at compile time instead of at run-time.</p>
                </details>
            </div>

            <p><strong>4. Write a statement that inserts the <code>String</code> <code>"First"</code> at the beginning of an <code>ArrayList&lt;String&gt;</code> named <code>list</code>.</strong></p>

            <div class="faq-list">
                <details class="faq-item">
                    <summary>Show answer to question 4</summary>
                    <p><code>list.add(0, "First");</code></p>
                </details>
            </div>

            <div class="tip-box">
                <h3>📘 Lesson Summary</h3>
                <p>
                    An <code>ArrayList</code> is a list of object references that can change in size. Import it from <code>java.util</code>, create it with <code>ArrayList&lt;E&gt;</code>, and use <code>size</code>, <code>add</code>, <code>get</code>, <code>set</code> and <code>remove</code>, remembering that indexes start at <code>0</code> and shift when elements are added or removed.
                </p>
            </div>

        </section>

        <section id="questions" class="lesson-section">

            <h2>Frequently Starred Questions</h2>

            <div class="faq-list">
                <details class="faq-item">
                    <summary>When should I use an ArrayList instead of an array?</summary>
                    <p>Use an <code>ArrayList</code> when the number of items will change while the program runs.</p>
                </details>
                <details class="faq-item">
                    <summary>Can an ArrayList hold int values?</summary>
                    <p>It holds object references, so use <code>ArrayList&lt;Integer&gt;</code>. Autoboxing converts between <code>int</code> and <code>Integer</code>.</p>
                </details>
                <details class="faq-item">
                    <summary>What do add and remove do to the indexes?</summary>
                    <p><code>add(index, obj)</code> shifts later elements right, and <code>remove(index)</code> shifts later elements left.</p>
                </details>
                <details class="faq-item">
                    <summary>Does set change the size?</summary>
                    <p>No. It replaces an element and returns the old one.</p>
                </details>
            </div>

        </section>

        <section id="misconceptions" class="lesson-section">

            <h2>Common Starrfalls</h2>

            <h3>"An ArrayList uses square brackets"</h3>

            <p>
                Use <code>list.get(i)</code> to read and <code>list.set(i, obj)</code> to replace, not <code>list[i]</code>.
            </p>

            <h3>"size works like length"</h3>

            <p>
                For an <code>ArrayList</code>, call the method <code>list.size()</code>, with parentheses.
            </p>

            <h3>"add(index, obj) replaces the element at that index"</h3>

            <p>
                It inserts, so the existing elements move to the right. Use <code>set</code> to replace.
            </p>

            <h3>"Indexes stay the same after remove"</h3>

            <p>
                Elements after the removed one move left, so their indexes go down by one.
            </p>

            <div class="tip-box">
                <h3>⚠️ Watch Out</h3>
                <p>
                    The element type goes in angle brackets: <code>ArrayList&lt;String&gt;</code>. Without it, the compiler cannot catch type mistakes for you.
                </p>
            </div>

        </section>

        <section id="ask-online" class="lesson-section">

            <h2>Starr Online</h2>

            <p>Want more practice? Try asking Starr:</p>

            <ul>
                <li>"Give me a series of add, set and remove calls and have me trace the list."</li>
                <li>"Show me an IndexOutOfBoundsException and let me fix it."</li>
                <li>"Quiz me on arrays versus ArrayLists."</li>
            </ul>

            <div class="tip-box">
                <h3>🤖 Think About It</h3>
                <p>
                    What list in your life changes in size, such as a playlist or a to-do list? What would you add, remove or replace?
                </p>
            </div>

        </section>
    `,

    "4.9 ArrayList Traversals": `

        <section id="content" class="lesson-section">

            <h2>ArrayList Traversals</h2>

            <p>
                In Lesson 4.4, you used loops to visit every element of an array. The same idea applies to an <code>ArrayList</code>, with a few new rules. In particular, you will see why removing elements while looping needs care.
            </p>

            <h3>Learning Objectives</h3>

            <p>By the end of this lesson, you should be able to:</p>

            <table class="content-table">
                <thead>
                    <tr>
                        <th>Objective</th>
                        <th>What You Should Be Able to Do</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>4.9.A</td>
                        <td>Write code that traverses the elements of an <code>ArrayList</code>, and determine the results of those traversals.</td>
                    </tr>
                </tbody>
            </table>

            <h3>What Is an ArrayList Traversal?</h3>

            <div class="vocab-box">
                <span class="vocab-label">Vocabulary</span>
                <p><span class="vocab-term">Traversing an ArrayList:</span> using iteration or recursive statements to access all, or an ordered sequence, of the elements in an <code>ArrayList</code>.</p>
            </div>

            <p>
                You can traverse with an indexed <code>for</code> loop, a <code>while</code> loop or an enhanced <code>for</code> loop. The examples use this list:
            </p>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">ArrayList&lt;Integer&gt; nums = new ArrayList&lt;Integer&gt;();
nums.add(3);
nums.add(6);
nums.add(9);
nums.add(12);</pre>
            </div>

            <h3>Indexed for Loops</h3>

            <p>
                Use <code>size()</code> and <code>get</code> in place of <code>length</code> and square brackets:
            </p>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">for (int i = 0; i &lt; nums.size(); i++) {
    System.out.print(nums.get(i) + " ");    <span style="color:#6B7280;">// 3 6 9 12</span>
}

<span style="color:#6B7280;">// backward</span>
for (int i = nums.size() - 1; i &gt;= 0; i--) {
    System.out.print(nums.get(i) + " ");    <span style="color:#6B7280;">// 12 9 6 3</span>
}</pre>
            </div>

            <p>
                Because you have the index, you can also replace elements with <code>set</code>:
            </p>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">for (int i = 0; i &lt; nums.size(); i++) {
    nums.set(i, nums.get(i) + 1);    <span style="color:#6B7280;">// list becomes [4, 7, 10, 13]</span>
}</pre>
            </div>

            <h3>while Loops and Enhanced for Loops</h3>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">int i = 0;
while (i &lt; nums.size()) {
    System.out.print(nums.get(i) + " ");
    i++;
}

for (int n : nums) {
    System.out.print(n + " ");
}</pre>
            </div>

            <h3>Valid Indexes</h3>

            <p>
                Attempting to access an index value outside of its range results in an <code>IndexOutOfBoundsException</code>. Valid indexes run from <code>0</code> to <code>size() - 1</code>.
            </p>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">for (int i = 0; i &lt;= nums.size(); i++) {      <span style="color:#6B7280;">// should be i &lt; nums.size()</span>
    System.out.println(nums.get(i));          <span style="color:#6B7280;">// fails when i equals size()</span>
}</pre>
            </div>

            <h3>Deleting Elements During a Traversal</h3>

            <p>
                Deleting elements during a traversal of an <code>ArrayList</code> requires special techniques to avoid skipping elements. When you remove an element, the elements after it move left, so the next element slides into the index you just checked.
            </p>

            <p>
                Suppose you want to remove every even number from <code>[2, 4, 5, 6]</code>. This forward loop has a bug:
            </p>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">ArrayList&lt;Integer&gt; list = new ArrayList&lt;Integer&gt;();
list.add(2);
list.add(4);
list.add(5);
list.add(6);

for (int i = 0; i &lt; list.size(); i++) {
    if (list.get(i) % 2 == 0) {
        list.remove(i);
    }
}
System.out.println(list);    <span style="color:#6B7280;">// prints [4, 5], so 4 was skipped</span></pre>
            </div>

            <table class="content-table">
                <thead>
                    <tr>
                        <th><code>i</code></th>
                        <th>List Before</th>
                        <th>Element Checked</th>
                        <th>Action</th>
                        <th>List After</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>0</td>
                        <td>[2, 4, 5, 6]</td>
                        <td>2</td>
                        <td>remove</td>
                        <td>[4, 5, 6]</td>
                    </tr>
                    <tr>
                        <td>1</td>
                        <td>[4, 5, 6]</td>
                        <td>5</td>
                        <td>keep</td>
                        <td>[4, 5, 6]</td>
                    </tr>
                    <tr>
                        <td>2</td>
                        <td>[4, 5, 6]</td>
                        <td>6</td>
                        <td>remove</td>
                        <td>[4, 5]</td>
                    </tr>
                </tbody>
            </table>

            <p>
                After removing <code>2</code>, the <code>4</code> moved to index <code>0</code>, but the loop moved on to index <code>1</code>. There are two common fixes.
            </p>

            <p>
                <strong>Fix 1: traverse backward.</strong> Removing an element only shifts elements that you have already visited:
            </p>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">for (int i = list.size() - 1; i &gt;= 0; i--) {
    if (list.get(i) % 2 == 0) {
        list.remove(i);
    }
}
System.out.println(list);    <span style="color:#6B7280;">// prints [5]</span></pre>
            </div>

            <p>
                <strong>Fix 2: do not move forward after a removal.</strong> Decrease the index when you remove, so the shifted element is checked:
            </p>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">for (int i = 0; i &lt; list.size(); i++) {
    if (list.get(i) % 2 == 0) {
        list.remove(i);
        i--;
    }
}
System.out.println(list);    <span style="color:#6B7280;">// prints [5]</span></pre>
            </div>

            <h3>Enhanced for Loops and Changing Size</h3>

            <p>
                Changing the size of an <code>ArrayList</code> while traversing it using an enhanced <code>for</code> loop can result in a <code>ConcurrentModificationException</code>. Therefore, when using an enhanced <code>for</code> loop to traverse an <code>ArrayList</code>, you should <strong>not add or remove elements</strong>.
            </p>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">for (int n : nums) {
    if (n == 6) {
        nums.add(99);    <span style="color:#6B7280;">// changes the size during the loop</span>
    }
}
<span style="color:#6B7280;">// ConcurrentModificationException on the next pass</span></pre>
            </div>

            <div class="tip-box">
                <h3>⭐ Starr Tip</h3>
                <p>
                    Need to add or remove elements while traversing? Use an indexed <code>for</code> loop or a <code>while</code> loop. Use an enhanced <code>for</code> loop only for reading.
                </p>
            </div>

            <h3>Check Your Understanding</h3>

            <p>Choose or write your answer, then open it to check.</p>

            <p><strong>1. What does this code print?</strong></p>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;"><span style="color:#6B7280;">// nums is [3, 6, 9, 12]</span>
int total = 0;
for (int i = 0; i &lt; nums.size(); i += 2) {
    total += nums.get(i);
}
System.out.println(total);</pre>
            </div>

            <ul>
                <li>(A) <code>9</code></li>
                <li>(B) <code>12</code></li>
                <li>(C) <code>18</code></li>
                <li>(D) <code>30</code></li>
            </ul>

            <div class="faq-list">
                <details class="faq-item">
                    <summary>Show answer to question 1</summary>
                    <p>B. The loop visits indexes <code>0</code> and <code>2</code>, so the total is <code>3 + 9</code>, which is <code>12</code>.</p>
                </details>
            </div>

            <p><strong>2. This code is meant to remove every two-letter word. What does it print?</strong></p>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;"><span style="color:#6B7280;">// words is [a, bb, cc, d]</span>
for (int i = 0; i &lt; words.size(); i++) {
    if (words.get(i).length() == 2) {
        words.remove(i);
    }
}
System.out.println(words);</pre>
            </div>

            <ul>
                <li>(A) <code>[a, d]</code></li>
                <li>(B) <code>[a, bb, d]</code></li>
                <li>(C) <code>[a, cc, d]</code></li>
                <li>(D) <code>[a, bb, cc, d]</code></li>
            </ul>

            <div class="faq-list">
                <details class="faq-item">
                    <summary>Show answer to question 2</summary>
                    <p>C. After <code>"bb"</code> is removed, <code>"cc"</code> moves to index <code>1</code>, but the loop moves on to index <code>2</code>, so <code>"cc"</code> is skipped.</p>
                </details>
            </div>

            <p><strong>3. Fix the code in question 2 so that every two-letter word is removed. Explain your fix.</strong></p>

            <div class="faq-list">
                <details class="faq-item">
                    <summary>Show answer to question 3</summary>
                    <p>Traverse backward: <code>for (int i = words.size() - 1; i &gt;= 0; i--)</code>, with the same body. Removing an element then only shifts elements that were already checked. Alternatively, add <code>i--;</code> after the <code>remove</code> call.</p>
                </details>
            </div>

            <p><strong>4. Why should you not remove elements from an <code>ArrayList</code> inside an enhanced <code>for</code> loop?</strong></p>

            <div class="faq-list">
                <details class="faq-item">
                    <summary>Show answer to question 4</summary>
                    <p>Changing the size of the list while traversing it with an enhanced <code>for</code> loop can result in a <code>ConcurrentModificationException</code>.</p>
                </details>
            </div>

            <div class="tip-box">
                <h3>📘 Lesson Summary</h3>
                <p>
                    An <code>ArrayList</code> can be traversed with indexed <code>for</code>, <code>while</code> or enhanced <code>for</code> loops. Stay within <code>0</code> to <code>size() - 1</code>, traverse backward or adjust the index when deleting, and never add or remove elements inside an enhanced <code>for</code> loop.
                </p>
            </div>

        </section>

        <section id="questions" class="lesson-section">

            <h2>Frequently Starred Questions</h2>

            <div class="faq-list">
                <details class="faq-item">
                    <summary>Why does removing elements skip values?</summary>
                    <p>Elements after the removed one move left. If the index then increases, the element that moved into the removed spot is never checked.</p>
                </details>
                <details class="faq-item">
                    <summary>Can I add elements in a traversal?</summary>
                    <p>Yes, in an indexed or <code>while</code> loop, as long as you think through how the indexes shift. Do not do it in an enhanced <code>for</code> loop.</p>
                </details>
                <details class="faq-item">
                    <summary>Which loop should I use for an ArrayList?</summary>
                    <p>Use an enhanced <code>for</code> loop to read every element. Use an indexed loop to change, add or remove elements.</p>
                </details>
                <details class="faq-item">
                    <summary>Is size() evaluated again on each pass?</summary>
                    <p>Yes. The condition <code>i &lt; list.size()</code> is checked before every pass, so it reflects removals and additions.</p>
                </details>
            </div>

        </section>

        <section id="misconceptions" class="lesson-section">

            <h2>Common Starrfalls</h2>

            <h3>"Removing during a forward loop always works"</h3>

            <p>
                It skips the element that slides into the removed position, unless you adjust the index or go backward.
            </p>

            <h3>"An enhanced for loop can remove elements safely"</h3>

            <p>
                Changing the size during one can cause a <code>ConcurrentModificationException</code>.
            </p>

            <h3>"The loop can run to i <= size()"</h3>

            <p>
                The last valid index is <code>size() - 1</code>, so use <code>i &lt; size()</code>.
            </p>

            <h3>"An ArrayList has a length"</h3>

            <p>
                Use <code>list.size()</code>, not <code>list.length</code>.
            </p>

            <div class="tip-box">
                <h3>⚠️ Watch Out</h3>
                <p>
                    When a loop removes elements, trace the first two or three passes on paper, writing down the list after each one.
                </p>
            </div>

        </section>

        <section id="ask-online" class="lesson-section">

            <h2>Starr Online</h2>

            <p>Want more practice? Try asking Starr:</p>

            <ul>
                <li>"Give me an ArrayList traversal and have me trace the output."</li>
                <li>"Show me a loop that skips elements and let me fix it."</li>
                <li>"Quiz me on when to use an enhanced for loop."</li>
            </ul>

            <div class="tip-box">
                <h3>🤖 Think About It</h3>
                <p>
                    If you were removing songs from a playlist one by one, how would you make sure you do not skip any?
                </p>
            </div>

        </section>
    `,

    "4.10 Implementing ArrayList Algorithms": `

        <section id="content" class="lesson-section">

            <h2>Implementing ArrayList Algorithms</h2>

            <p>
                In Lesson 4.5, you learned standard algorithms for arrays. The same patterns work for an <code>ArrayList</code>, plus two that arrays cannot do easily: inserting and deleting elements. In this lesson, you will implement all of them.
            </p>

            <h3>Learning Objectives</h3>

            <p>By the end of this lesson, you should be able to:</p>

            <table class="content-table">
                <thead>
                    <tr>
                        <th>Objective</th>
                        <th>What You Should Be Able to Do</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>4.10.A</td>
                        <td>Write code for standard and original algorithms involving <code>ArrayList</code> objects for a given context or specification, and determine their results.</td>
                    </tr>
                </tbody>
            </table>

            <div class="vocab-box">
                <span class="vocab-label">Vocabulary</span>
                <p><span class="vocab-term">Standard ArrayList algorithm:</span> a common pattern that uses an <code>ArrayList</code> traversal to answer a question about the data or to change the list, such as finding a maximum or deleting elements.</p>
            </div>

            <table class="content-table">
                <thead>
                    <tr>
                        <th>Algorithm</th>
                        <th>Key Idea</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Minimum or maximum</td>
                        <td>Track the best value seen so far</td>
                    </tr>
                    <tr>
                        <td>Sum or average</td>
                        <td>Accumulate a total</td>
                    </tr>
                    <tr>
                        <td>At least one element has a property</td>
                        <td>Flag when one match is found</td>
                    </tr>
                    <tr>
                        <td>All elements have a property</td>
                        <td>Look for a single failure</td>
                    </tr>
                    <tr>
                        <td>Count elements with a property</td>
                        <td>Increment a counter on each match</td>
                    </tr>
                    <tr>
                        <td>Consecutive pairs</td>
                        <td>Compare <code>get(i)</code> with <code>get(i + 1)</code></td>
                    </tr>
                    <tr>
                        <td>Duplicates</td>
                        <td>Compare each element with the ones after it</td>
                    </tr>
                    <tr>
                        <td>Shift or rotate</td>
                        <td>Remove from one end and add to the other</td>
                    </tr>
                    <tr>
                        <td>Reverse</td>
                        <td>Swap elements from both ends</td>
                    </tr>
                    <tr>
                        <td>Insert</td>
                        <td>Find the position, then use <code>add(index, obj)</code></td>
                    </tr>
                    <tr>
                        <td>Delete</td>
                        <td>Traverse carefully and use <code>remove(index)</code></td>
                    </tr>
                </tbody>
            </table>

            <p>
                The examples use this list, with the imports from Lesson 4.8:
            </p>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">ArrayList&lt;Integer&gt; nums = new ArrayList&lt;Integer&gt;();
nums.add(4);
nums.add(9);
nums.add(2);
nums.add(9);
nums.add(7);</pre>
            </div>

            <h3>Minimum or Maximum Value</h3>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">int max = nums.get(0);
for (int i = 1; i &lt; nums.size(); i++) {
    if (nums.get(i) &gt; max) {
        max = nums.get(i);
    }
}
System.out.println(max);    <span style="color:#6B7280;">// prints 9</span></pre>
            </div>

            <p>
                For a minimum, change <code>&gt;</code> to <code>&lt;</code>. Start with the first element, not <code>0</code>.
            </p>

            <h3>Sum or Average</h3>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">int sum = 0;
for (int n : nums) {
    sum += n;
}
double average = (double) sum / nums.size();
System.out.println(sum + " " + average);    <span style="color:#6B7280;">// prints 31 6.2</span></pre>
            </div>

            <h3>At Least One or All Elements</h3>

            <p>
                For "at least one," assume no and change to yes when a match is found. For "all," assume yes and change to no when one element fails:
            </p>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">boolean hasEven = false;
boolean allPositive = true;
for (int n : nums) {
    if (n % 2 == 0) {
        hasEven = true;
    }
    if (n &lt;= 0) {
        allPositive = false;
    }
}
System.out.println(hasEven + " " + allPositive);    <span style="color:#6B7280;">// prints true true</span></pre>
            </div>

            <h3>Counting Elements with a Property</h3>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">int count = 0;
for (int n : nums) {
    if (n == 9) {
        count++;
    }
}
System.out.println(count);    <span style="color:#6B7280;">// prints 2</span></pre>
            </div>

            <h3>Consecutive Pairs</h3>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">for (int i = 0; i &lt; nums.size() - 1; i++) {
    System.out.println(nums.get(i) + " then " + nums.get(i + 1));
}</pre>
            </div>

            <div class="tip-box">
                <h3>⚠️ Watch Out</h3>
                <p>
                    Stop at <code>nums.size() - 1</code> so that <code>get(i + 1)</code> stays a valid index.
                </p>
            </div>

            <h3>Duplicate Elements</h3>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">boolean hasDuplicate = false;
for (int i = 0; i &lt; nums.size(); i++) {
    for (int j = i + 1; j &lt; nums.size(); j++) {
        if (nums.get(i).equals(nums.get(j))) {
            hasDuplicate = true;
        }
    }
}
System.out.println(hasDuplicate);    <span style="color:#6B7280;">// prints true</span></pre>
            </div>

            <div class="tip-box">
                <h3>⚠️ Watch Out</h3>
                <p>
                    The elements are <code>Integer</code> objects, so compare them with <code>equals</code>. Using <code>==</code> would compare references, not values.
                </p>
            </div>

            <h3>Shifting and Rotating Elements</h3>

            <p>
                With an <code>ArrayList</code>, a rotation is a <code>remove</code> followed by an <code>add</code>, because the other elements shift automatically:
            </p>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;"><span style="color:#6B7280;">// rotate left: [4, 9, 2, 9, 7] becomes [9, 2, 9, 7, 4]</span>
int first = nums.remove(0);
nums.add(first);

<span style="color:#6B7280;">// rotate right: [9, 2, 9, 7, 4] becomes [4, 9, 2, 9, 7]</span>
int last = nums.remove(nums.size() - 1);
nums.add(0, last);</pre>
            </div>

            <h3>Reversing the Order of Elements</h3>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">for (int i = 0; i &lt; nums.size() / 2; i++) {
    int temp = nums.get(i);
    nums.set(i, nums.get(nums.size() - 1 - i));
    nums.set(nums.size() - 1 - i, temp);
}
<span style="color:#6B7280;">// [4, 9, 2, 9, 7] becomes [7, 9, 2, 9, 4]</span></pre>
            </div>

            <h3>Inserting Elements</h3>

            <p>
                To keep a list in order, find the position of the first element that is larger, then insert there. Suppose <code>sorted</code> is <code>[1, 3, 6, 8]</code>:
            </p>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">int index = 0;
while (index &lt; sorted.size() &amp;&amp; sorted.get(index) &lt; 5) {
    index++;
}
sorted.add(index, 5);    <span style="color:#6B7280;">// [1, 3, 5, 6, 8]</span></pre>
            </div>

            <h3>Deleting Elements</h3>

            <p>
                Use the techniques from Lesson 4.9. Traversing backward means no element is skipped:
            </p>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;"><span style="color:#6B7280;">// delete every 9 from the list</span>
for (int i = nums.size() - 1; i &gt;= 0; i--) {
    if (nums.get(i) == 9) {
        nums.remove(i);
    }
}</pre>
            </div>

            <h3>Traversing More Than One Collection</h3>

            <p>
                Some algorithms require multiple <code>String</code>, array or <code>ArrayList</code> objects to be traversed simultaneously. A common case is parallel lists, where the element at each index of one list matches the element at the same index of another:
            </p>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">ArrayList&lt;String&gt; names = new ArrayList&lt;String&gt;();
ArrayList&lt;Integer&gt; scores = new ArrayList&lt;Integer&gt;();
names.add("Ava");   scores.add(70);
names.add("Ben");   scores.add(95);
names.add("Cy");    scores.add(88);

int best = 0;
for (int i = 1; i &lt; scores.size(); i++) {
    if (scores.get(i) &gt; scores.get(best)) {
        best = i;
    }
}
System.out.println(names.get(best));    <span style="color:#6B7280;">// prints Ben</span></pre>
            </div>

            <p>
                Notice that the loop tracks the <strong>index</strong> of the best score, so it can look up the matching name.
            </p>

            <div class="tip-box">
                <h3>⭐ Starr Tip</h3>
                <p>
                    Look at what the loop must remember. If you need only a value, track the value. If you need to find something related to it, track the index.
                </p>
            </div>

            <h3>Check Your Understanding</h3>

            <p>Choose or write your answer, then open it to check.</p>

            <p><strong>1. What does this code print?</strong></p>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;"><span style="color:#6B7280;">// list is [1, 2, 3, 4]</span>
int f = list.remove(0);
list.add(f);
System.out.println(list);</pre>
            </div>

            <ul>
                <li>(A) <code>[4, 1, 2, 3]</code></li>
                <li>(B) <code>[2, 3, 4, 1]</code></li>
                <li>(C) <code>[1, 2, 3, 4]</code></li>
                <li>(D) <code>[4, 3, 2, 1]</code></li>
            </ul>

            <div class="faq-list">
                <details class="faq-item">
                    <summary>Show answer to question 1</summary>
                    <p>B. <code>remove(0)</code> takes <code>1</code> out and returns it, and <code>add</code> places it at the end, giving <code>[2, 3, 4, 1]</code>.</p>
                </details>
            </div>

            <p><strong>2. What does this code print?</strong></p>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;"><span style="color:#6B7280;">// names is [Ava, Ben, Cy], scores is [70, 95, 88]</span>
int best = 0;
for (int i = 1; i &lt; scores.size(); i++) {
    if (scores.get(i) &gt; scores.get(best)) {
        best = i;
    }
}
System.out.println(names.get(best) + " " + scores.get(best));</pre>
            </div>

            <ul>
                <li>(A) <code>Ava 70</code></li>
                <li>(B) <code>Cy 88</code></li>
                <li>(C) <code>Ben 95</code></li>
                <li>(D) <code>95</code></li>
            </ul>

            <div class="faq-list">
                <details class="faq-item">
                    <summary>Show answer to question 2</summary>
                    <p>C. The loop tracks the index of the highest score, which is <code>1</code>, so it prints <code>Ben 95</code>.</p>
                </details>
            </div>

            <p><strong>3. Write code that counts the elements of <code>ArrayList&lt;Integer&gt; list</code> that are less than <code>10</code>.</strong></p>

            <div class="faq-list">
                <details class="faq-item">
                    <summary>Show answer to question 3</summary>
                    <p><code>int count = 0; for (int n : list) { if (n &lt; 10) { count++; } }</code></p>
                </details>
            </div>

            <p><strong>4. Why should you compare elements of an <code>ArrayList&lt;Integer&gt;</code> with <code>equals</code> when looking for duplicates?</strong></p>

            <div class="faq-list">
                <details class="faq-item">
                    <summary>Show answer to question 4</summary>
                    <p>The elements are <code>Integer</code> objects, and <code>==</code> compares references, not values. <code>equals</code> compares the values.</p>
                </details>
            </div>

            <div class="tip-box">
                <h3>📘 Lesson Summary</h3>
                <p>
                    ArrayList algorithms pair a traversal with a pattern: track a value, accumulate, flag or count matches, compare neighbors, rotate, reverse, insert or delete. Some algorithms traverse more than one collection at the same time.
                </p>
            </div>

        </section>

        <section id="questions" class="lesson-section">

            <h2>Frequently Starred Questions</h2>

            <div class="faq-list">
                <details class="faq-item">
                    <summary>How is this different from array algorithms?</summary>
                    <p>The patterns are the same, but you use <code>size</code>, <code>get</code>, <code>set</code>, <code>add</code> and <code>remove</code>. An <code>ArrayList</code> can also insert and delete elements.</p>
                </details>
                <details class="faq-item">
                    <summary>Why is rotating easier with an ArrayList?</summary>
                    <p><code>remove</code> and <code>add</code> shift the other elements for you, so there is no copying loop.</p>
                </details>
                <details class="faq-item">
                    <summary>Which loop should delete elements?</summary>
                    <p>Use an indexed loop that goes backward, or one that adjusts the index after each removal.</p>
                </details>
                <details class="faq-item">
                    <summary>What are parallel lists?</summary>
                    <p>Two lists where the element at the same index in each describes the same item, such as a name and its score.</p>
                </details>
            </div>

        </section>

        <section id="misconceptions" class="lesson-section">

            <h2>Common Starrfalls</h2>

            <h3>"I can use == to compare Integer elements"</h3>

            <p>
                Use <code>equals</code> to compare the values of objects.
            </p>

            <h3>"A maximum can start at 0"</h3>

            <p>
                Start with the first element so negative values work.
            </p>

            <h3>"Deleting in a forward loop is always safe"</h3>

            <p>
                Elements shift left after a removal, so the next element can be skipped.
            </p>

            <h3>"Parallel lists stay matched automatically"</h3>

            <p>
                Your code must keep them matched, for example by adding to or removing from both lists at the same index.
            </p>

            <div class="tip-box">
                <h3>⚠️ Watch Out</h3>
                <p>
                    Check the loop bounds of every algorithm that uses <code>i + 1</code> or <code>size() - 1 - i</code>.
                </p>
            </div>

        </section>

        <section id="ask-online" class="lesson-section">

            <h2>Starr Online</h2>

            <p>Want more practice? Try asking Starr:</p>

            <ul>
                <li>"Give me an ArrayList and have me trace one of these algorithms."</li>
                <li>"Show me a buggy delete loop and let me fix it."</li>
                <li>"Quiz me on which algorithm fits a described problem."</li>
            </ul>

            <div class="tip-box">
                <h3>🤖 Think About It</h3>
                <p>
                    Which of these algorithms could organize a list in your life, such as a playlist or a shopping list?
                </p>
            </div>

        </section>
    `,

    "4.11 2D Array Creation and Access": `

        <section id="content" class="lesson-section">

            <h2>2D Array Creation and Access</h2>

            <p>
                A 1D array is a single row of values. Many kinds of data, such as a seating chart, a game board or a spreadsheet, are arranged in rows and columns. A <strong>2D array</strong> stores data in that shape.
            </p>

            <h3>Learning Objectives</h3>

            <p>By the end of this lesson, you should be able to:</p>

            <table class="content-table">
                <thead>
                    <tr>
                        <th>Objective</th>
                        <th>What You Should Be Able to Do</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>4.11.A</td>
                        <td>Write code that represents collections of related data using two-dimensional (2D) array objects.</td>
                    </tr>
                </tbody>
            </table>

            <h3>What Is a 2D Array?</h3>

            <div class="vocab-box">
                <span class="vocab-label">Vocabulary</span>
                <p><span class="vocab-term">2D array:</span> an array that is stored as an array of arrays. Each element of the outer array is a 1D array that forms one row.</p>
            </div>

            <p>
                Because a 2D array is an array of arrays, the way 2D arrays are created and indexed is similar to 1D arrays. The size of a 2D array is established when it is created and cannot be changed. A 2D array can store primitive data or object reference data.
            </p>

            <table class="content-table">
                <thead>
                    <tr>
                        <th></th>
                        <th>Column 0</th>
                        <th>Column 1</th>
                        <th>Column 2</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Row 0</td>
                        <td>1</td>
                        <td>2</td>
                        <td>3</td>
                    </tr>
                    <tr>
                        <td>Row 1</td>
                        <td>4</td>
                        <td>5</td>
                        <td>6</td>
                    </tr>
                </tbody>
            </table>

            <div class="tip-box">
                <h3>🚫 Exclusion Statement</h3>
                <p>
                    Nonrectangular 2D array objects are outside the scope of the AP Computer Science A course and exam.
                </p>
            </div>

            <p>
                In this course, every row of a 2D array has the same number of columns.
            </p>

            <h3>Creating a 2D Array with new</h3>

            <p>
                Use two sets of square brackets. The first number is the number of rows, and the second is the number of columns:
            </p>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">int[][] grid = new int[2][3];          <span style="color:#6B7280;">// 2 rows, 3 columns</span>
String[][] seats = new String[4][5];   <span style="color:#6B7280;">// 4 rows, 5 columns</span></pre>
            </div>

            <p>
                When a 2D array is created using the keyword <code>new</code>, all of its elements are initialized to the default values for the element data type:
            </p>

            <table class="content-table">
                <thead>
                    <tr>
                        <th>Element Type</th>
                        <th>Default Value</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td><code>int</code></td>
                        <td><code>0</code></td>
                    </tr>
                    <tr>
                        <td><code>double</code></td>
                        <td><code>0.0</code></td>
                    </tr>
                    <tr>
                        <td><code>boolean</code></td>
                        <td><code>false</code></td>
                    </tr>
                    <tr>
                        <td>Any reference type, such as <code>String</code></td>
                        <td><code>null</code></td>
                    </tr>
                </tbody>
            </table>

            <h3>Initializer Lists</h3>

            <p>
                The initializer list used to create and initialize a 2D array consists of initializer lists that represent 1D arrays. Each inner list is one row:
            </p>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">int[][] arr2D = { {1, 2, 3}, {4, 5, 6} };    <span style="color:#6B7280;">// 2 rows, 3 columns</span></pre>
            </div>

            <h3>Accessing and Modifying Elements</h3>

            <p>
                Square brackets <code>[row][col]</code> are used to access and modify an element in a 2D array. For the purposes of the exam, when accessing the element at <code>arr[first][second]</code>, the <strong>first index is used for rows</strong> and the <strong>second index is used for columns</strong>.
            </p>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">int[][] arr2D = { {1, 2, 3}, {4, 5, 6} };

System.out.println(arr2D[1][2]);    <span style="color:#6B7280;">// row 1, column 2: prints 6</span>
arr2D[0][1] = 9;                    <span style="color:#6B7280;">// row 0, column 1 becomes 9</span>
arr2D[1][0] += 10;                  <span style="color:#6B7280;">// row 1, column 0 becomes 14</span>
<span style="color:#6B7280;">// arr2D is now { {1, 9, 3}, {14, 5, 6} }</span></pre>
            </div>

            <h3>Accessing a Whole Row</h3>

            <p>
                A single array that is a row of a 2D array can be accessed using the 2D array name and a single set of square brackets containing the row index:
            </p>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">int[] secondRow = arr2D[1];             <span style="color:#6B7280;">// the 1D array {14, 5, 6}</span>
System.out.println(secondRow[0]);       <span style="color:#6B7280;">// prints 14</span></pre>
            </div>

            <h3>Dimensions and Valid Indexes</h3>

            <p>
                The number of rows is the <code>length</code> of the 2D array. The number of columns is the <code>length</code> of one of the rows. For a 2D array named <code>values</code>, the number of rows is <code>values.length</code> and the number of columns is <code>values[0].length</code>.
            </p>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">int[][] values = new int[3][5];
System.out.println(values.length);        <span style="color:#6B7280;">// prints 3 (rows)</span>
System.out.println(values[0].length);     <span style="color:#6B7280;">// prints 5 (columns)</span></pre>
            </div>

            <table class="content-table">
                <thead>
                    <tr>
                        <th>Index</th>
                        <th>Valid Values</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Row index</td>
                        <td><code>0</code> through <code>values.length - 1</code></td>
                    </tr>
                    <tr>
                        <td>Column index</td>
                        <td><code>0</code> through <code>values[0].length - 1</code></td>
                    </tr>
                </tbody>
            </table>

            <p>
                Using an index value outside of these ranges results in an <code>ArrayIndexOutOfBoundsException</code>:
            </p>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">values[3][0] = 1;    <span style="color:#6B7280;">// exception: only rows 0, 1 and 2 exist</span>
values[0][5] = 1;    <span style="color:#6B7280;">// exception: only columns 0 to 4 exist</span></pre>
            </div>

            <div class="tip-box">
                <h3>⚠️ Watch Out</h3>
                <p>
                    Row first, column second. Writing <code>values[col][row]</code> is a common mistake and may cause an exception even when your numbers look right.
                </p>
            </div>

            <h3>Check Your Understanding</h3>

            <p>Choose or write your answer, then open it to check.</p>

            <p><strong>1. For <code>int[][] values = new int[3][5];</code>, what are <code>values.length</code> and <code>values[0].length</code>?</strong></p>

            <ul>
                <li>(A) <code>5</code> and <code>3</code></li>
                <li>(B) <code>3</code> and <code>5</code></li>
                <li>(C) <code>15</code> and <code>15</code></li>
                <li>(D) <code>3</code> and <code>3</code></li>
            </ul>

            <div class="faq-list">
                <details class="faq-item">
                    <summary>Show answer to question 1</summary>
                    <p>B. <code>values.length</code> is the number of rows, <code>3</code>, and <code>values[0].length</code> is the number of columns, <code>5</code>.</p>
                </details>
            </div>

            <p><strong>2. What does this code print?</strong></p>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">int[][] a = { {1, 2, 3}, {4, 5, 6} };
a[0][2] = a[1][0] + a[1][1];
System.out.println(a[0][2] + " " + a.length + " " + a[1].length);</pre>
            </div>

            <ul>
                <li>(A) <code>6 2 3</code></li>
                <li>(B) <code>9 3 2</code></li>
                <li>(C) <code>9 2 3</code></li>
                <li>(D) <code>9 2 2</code></li>
            </ul>

            <div class="faq-list">
                <details class="faq-item">
                    <summary>Show answer to question 2</summary>
                    <p>C. <code>a[0][2]</code> becomes <code>4 + 5</code>, which is <code>9</code>. There are <code>2</code> rows, and row <code>1</code> has <code>3</code> columns.</p>
                </details>
            </div>

            <p><strong>3. Write one statement that creates a 2D array of <code>String</code> named <code>board</code> with 3 rows and 3 columns. What is the value of every element?</strong></p>

            <div class="faq-list">
                <details class="faq-item">
                    <summary>Show answer to question 3</summary>
                    <p><code>String[][] board = new String[3][3];</code> Every element is <code>null</code>.</p>
                </details>
            </div>

            <p><strong>4. A 2D array <code>arr</code> has 4 rows and 6 columns. What are the valid row and column indexes, and what happens when you use <code>arr[4][0]</code>?</strong></p>

            <div class="faq-list">
                <details class="faq-item">
                    <summary>Show answer to question 4</summary>
                    <p>Valid row indexes are <code>0</code> through <code>3</code>, and valid column indexes are <code>0</code> through <code>5</code>. Using <code>arr[4][0]</code> results in an <code>ArrayIndexOutOfBoundsException</code>, because row <code>4</code> does not exist.</p>
                </details>
            </div>

            <div class="tip-box">
                <h3>📘 Lesson Summary</h3>
                <p>
                    A 2D array is an array of arrays with a fixed size. Create it with <code>new</code> or nested initializer lists, access an element with <code>[row][col]</code>, find the rows with <code>length</code> and the columns with <code>arr[0].length</code>, and stay within the valid index ranges.
                </p>
            </div>

        </section>

        <section id="questions" class="lesson-section">

            <h2>Frequently Starred Questions</h2>

            <div class="faq-list">
                <details class="faq-item">
                    <summary>Which index comes first, row or column?</summary>
                    <p>The row index comes first, then the column index: <code>arr[row][col]</code>.</p>
                </details>
                <details class="faq-item">
                    <summary>Can I change the size of a 2D array?</summary>
                    <p>No. Its size is set when it is created.</p>
                </details>
                <details class="faq-item">
                    <summary>What does arr[1] give me?</summary>
                    <p>It gives the whole second row, which is a 1D array.</p>
                </details>
                <details class="faq-item">
                    <summary>Can a 2D array hold objects?</summary>
                    <p>Yes. A 2D array can store primitive data or object reference data.</p>
                </details>
            </div>

        </section>

        <section id="misconceptions" class="lesson-section">

            <h2>Common Starrfalls</h2>

            <h3>"The first index is the column"</h3>

            <p>
                For the exam, the first index is the row and the second is the column.
            </p>

            <h3>"length gives the total number of elements"</h3>

            <p>
                <code>arr.length</code> is the number of rows. Use <code>arr[0].length</code> for the number of columns.
            </p>

            <h3>"The first row is row 1"</h3>

            <p>
                Indexes start at <code>0</code>, so the first row is <code>arr[0]</code>.
            </p>

            <h3>"new int[2][3] creates 2 columns and 3 rows"</h3>

            <p>
                It creates 2 rows and 3 columns.
            </p>

            <div class="tip-box">
                <h3>⚠️ Watch Out</h3>
                <p>
                    An invalid index compiles without complaint. The <code>ArrayIndexOutOfBoundsException</code> happens when that line runs.
                </p>
            </div>

        </section>

        <section id="ask-online" class="lesson-section">

            <h2>Starr Online</h2>

            <p>Want more practice? Try asking Starr:</p>

            <ul>
                <li>"Give me a 2D array and ask me for the value at a row and column."</li>
                <li>"Show me an out-of-bounds 2D access and let me fix it."</li>
                <li>"Quiz me on rows, columns and length."</li>
            </ul>

            <div class="tip-box">
                <h3>🤖 Think About It</h3>
                <p>
                    What data in your life fits in rows and columns, such as a timetable or a game board?
                </p>
            </div>

        </section>
    `,

    "4.12 2D Array Traversals": `

        <section id="content" class="lesson-section">

            <h2>2D Array Traversals</h2>

            <p>
                In Lesson 4.11, you created 2D arrays and accessed one element at a time. To visit many elements, you need loops. Because a 2D array has rows and columns, a traversal uses one loop inside another.
            </p>

            <h3>Learning Objectives</h3>

            <p>By the end of this lesson, you should be able to:</p>

            <table class="content-table">
                <thead>
                    <tr>
                        <th>Objective</th>
                        <th>What You Should Be Able to Do</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>4.12.A</td>
                        <td>Write code that traverses the elements of a 2D array, and determine the result of those traversals.</td>
                    </tr>
                </tbody>
            </table>

            <h3>Nested Loops and 2D Arrays</h3>

            <p>
                Nested iteration statements are used to traverse and access all, or an ordered sequence, of the elements in a 2D array. Since 2D arrays are stored as arrays of arrays, the way they are traversed with <code>for</code> loops and enhanced <code>for</code> loops is similar to 1D arrays. The examples use this array:
            </p>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">int[][] grid = { {1, 2, 3},
                 {4, 5, 6} };</pre>
            </div>

            <table class="content-table">
                <thead>
                    <tr>
                        <th></th>
                        <th>Column 0</th>
                        <th>Column 1</th>
                        <th>Column 2</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Row 0</td>
                        <td>1</td>
                        <td>2</td>
                        <td>3</td>
                    </tr>
                    <tr>
                        <td>Row 1</td>
                        <td>4</td>
                        <td>5</td>
                        <td>6</td>
                    </tr>
                </tbody>
            </table>

            <h3>Row-Major Order</h3>

            <div class="vocab-box">
                <span class="vocab-label">Vocabulary</span>
                <p><span class="vocab-term">Row-major order:</span> an ordering of 2D array elements where traversal occurs across each row.</p>
            </div>

            <p>
                The outer loop goes through the rows, and the inner loop goes across the columns of the current row:
            </p>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">for (int row = 0; row &lt; grid.length; row++) {
    for (int col = 0; col &lt; grid[0].length; col++) {
        System.out.print(grid[row][col] + " ");
    }
}
<span style="color:#6B7280;">// prints 1 2 3 4 5 6</span></pre>
            </div>

            <p>
                Recall that <code>grid.length</code> is the number of rows and <code>grid[0].length</code> is the number of columns.
            </p>

            <h3>Column-Major Order</h3>

            <div class="vocab-box">
                <span class="vocab-label">Vocabulary</span>
                <p><span class="vocab-term">Column-major order:</span> an ordering of 2D array elements where traversal occurs down each column.</p>
            </div>

            <p>
                Swap the loops so that the outer loop goes through the columns. The index order inside <code>grid[row][col]</code> stays the same:
            </p>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">for (int col = 0; col &lt; grid[0].length; col++) {
    for (int row = 0; row &lt; grid.length; row++) {
        System.out.print(grid[row][col] + " ");
    }
}
<span style="color:#6B7280;">// prints 1 4 2 5 3 6</span></pre>
            </div>

            <table class="content-table">
                <thead>
                    <tr>
                        <th>Order</th>
                        <th>Outer Loop</th>
                        <th>Inner Loop</th>
                        <th>Visits <code>grid</code> As</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Row-major</td>
                        <td>Rows</td>
                        <td>Columns</td>
                        <td>1 2 3 4 5 6</td>
                    </tr>
                    <tr>
                        <td>Column-major</td>
                        <td>Columns</td>
                        <td>Rows</td>
                        <td>1 4 2 5 3 6</td>
                    </tr>
                </tbody>
            </table>

            <h3>Uniquely Defined Orders</h3>

            <p>
                A traversal can also use a uniquely defined order, such as one row only, a diagonal, or a backward traversal:
            </p>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;"><span style="color:#6B7280;">// only row 1: 4 5 6</span>
for (int col = 0; col &lt; grid[1].length; col++) {
    System.out.print(grid[1][col] + " ");
}

<span style="color:#6B7280;">// every row backward: 3 2 1 6 5 4</span>
for (int row = 0; row &lt; grid.length; row++) {
    for (int col = grid[row].length - 1; col &gt;= 0; col--) {
        System.out.print(grid[row][col] + " ");
    }
}</pre>
            </div>

            <h3>Nested Enhanced for Loops</h3>

            <p>
                The outer loop of a nested enhanced <code>for</code> loop traverses the rows. Therefore, the outer loop variable must be the type of each row, which is a 1D array. The inner loop traverses a single row, so the inner loop variable must be the same type as the elements stored in the 1D array.
            </p>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">int total = 0;
for (int[] row : grid) {      <span style="color:#6B7280;">// each row is an int[]</span>
    for (int value : row) {   <span style="color:#6B7280;">// each element of the row is an int</span>
        total += value;
    }
}
System.out.println(total);    <span style="color:#6B7280;">// prints 21</span></pre>
            </div>

            <table class="content-table">
                <thead>
                    <tr>
                        <th>Loop</th>
                        <th>Variable Type for <code>int[][] grid</code></th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Outer enhanced <code>for</code></td>
                        <td><code>int[]</code>, because each row is a 1D array</td>
                    </tr>
                    <tr>
                        <td>Inner enhanced <code>for</code></td>
                        <td><code>int</code>, because each element is an <code>int</code></td>
                    </tr>
                </tbody>
            </table>

            <h3>Assigning to the Loop Variable</h3>

            <p>
                Assigning a new value to the enhanced <code>for</code> loop variable does not change the value stored in the array:
            </p>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">for (int[] row : grid) {
    for (int value : row) {
        value = 0;       <span style="color:#6B7280;">// changes only the copy</span>
    }
}
<span style="color:#6B7280;">// grid is unchanged</span></pre>
            </div>

            <p>
                To change the stored values, use indexes:
            </p>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">for (int row = 0; row &lt; grid.length; row++) {
    for (int col = 0; col &lt; grid[row].length; col++) {
        grid[row][col] *= 2;
    }
}
<span style="color:#6B7280;">// grid is now { {2, 4, 6}, {8, 10, 12} }</span></pre>
            </div>

            <div class="tip-box">
                <h3>⭐ Starr Tip</h3>
                <p>
                    Use an enhanced <code>for</code> loop to read every element. Use indexed loops when you need the position, a particular order, or want to replace values.
                </p>
            </div>

            <div class="tip-box">
                <h3>⚠️ Watch Out</h3>
                <p>
                    Switching <code>row</code> and <code>col</code> in <code>grid[row][col]</code> can cause an <code>ArrayIndexOutOfBoundsException</code> when the array is not square.
                </p>
            </div>

            <h3>Check Your Understanding</h3>

            <p>Choose or write your answer, then open it to check.</p>

            <p><strong>1. What does this code print?</strong></p>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">int[][] a = { {1, 2}, {3, 4}, {5, 6} };
for (int col = 0; col &lt; a[0].length; col++) {
    for (int row = 0; row &lt; a.length; row++) {
        System.out.print(a[row][col] + " ");
    }
}</pre>
            </div>

            <ul>
                <li>(A) <code>1 2 3 4 5 6</code></li>
                <li>(B) <code>1 3 5 6 4 2</code></li>
                <li>(C) <code>1 3 5 2 4 6</code></li>
                <li>(D) <code>1 2 3 5 4 6</code></li>
            </ul>

            <div class="faq-list">
                <details class="faq-item">
                    <summary>Show answer to question 1</summary>
                    <p>C. The array has 3 rows and 2 columns. Going down each column gives <code>1 3 5</code>, then <code>2 4 6</code>.</p>
                </details>
            </div>

            <p><strong>2. What does this code print?</strong></p>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">int[][] g = { {1, 5}, {4, 2}, {6, 3} };
int count = 0;
for (int[] row : g) {
    for (int v : row) {
        if (v &gt; 3) {
            count++;
        }
    }
}
System.out.println(count);</pre>
            </div>

            <ul>
                <li>(A) <code>2</code></li>
                <li>(B) <code>3</code></li>
                <li>(C) <code>4</code></li>
                <li>(D) <code>6</code></li>
            </ul>

            <div class="faq-list">
                <details class="faq-item">
                    <summary>Show answer to question 2</summary>
                    <p>B. The values greater than <code>3</code> are <code>5</code>, <code>4</code> and <code>6</code>, so the count is <code>3</code>.</p>
                </details>
            </div>

            <p><strong>3. In a nested enhanced <code>for</code> loop over <code>String[][] names</code>, what are the types of the outer and inner loop variables?</strong></p>

            <div class="faq-list">
                <details class="faq-item">
                    <summary>Show answer to question 3</summary>
                    <p>The outer loop variable is <code>String[]</code>, because each row is a 1D array. The inner loop variable is <code>String</code>, because that is the type of each element.</p>
                </details>
            </div>

            <p><strong>4. Write nested loops that set every element of the <code>int[][]</code> named <code>board</code> to <code>1</code>.</strong></p>

            <div class="faq-list">
                <details class="faq-item">
                    <summary>Show answer to question 4</summary>
                    <p><code>for (int r = 0; r &lt; board.length; r++) { for (int c = 0; c &lt; board[r].length; c++) { board[r][c] = 1; } }</code> An enhanced <code>for</code> loop would not work, because assigning to the loop variable does not change the array.</p>
                </details>
            </div>

            <div class="tip-box">
                <h3>📘 Lesson Summary</h3>
                <p>
                    2D arrays are traversed with nested loops. Row-major order goes across each row, and column-major order goes down each column. Nested enhanced <code>for</code> loops use a 1D array type for the rows, and assigning to a loop variable does not change the array.
                </p>
            </div>

        </section>

        <section id="questions" class="lesson-section">

            <h2>Frequently Starred Questions</h2>

            <div class="faq-list">
                <details class="faq-item">
                    <summary>Which loop goes on the outside?</summary>
                    <p>For row-major order, the row loop is outside. For column-major order, the column loop is outside.</p>
                </details>
                <details class="faq-item">
                    <summary>How do I get the number of columns?</summary>
                    <p>Use <code>grid[0].length</code>, or <code>grid[row].length</code> inside a row loop.</p>
                </details>
                <details class="faq-item">
                    <summary>Why is the outer enhanced for variable an array?</summary>
                    <p>A 2D array is an array of arrays, so each element of the outer array is a row, which is a 1D array.</p>
                </details>
                <details class="faq-item">
                    <summary>Can I change values with an enhanced for loop?</summary>
                    <p>Assigning to the loop variable does not change the array. Use indexed loops to replace values.</p>
                </details>
            </div>

        </section>

        <section id="misconceptions" class="lesson-section">

            <h2>Common Starrfalls</h2>

            <h3>"The outer enhanced for variable is an int"</h3>

            <p>
                It must be the type of each row, such as <code>int[]</code>.
            </p>

            <h3>"Column-major means writing grid[col][row]"</h3>

            <p>
                The index order stays <code>[row][col]</code>. Only the loop order changes.
            </p>

            <h3>"Assigning to the loop variable fills the array"</h3>

            <p>
                The loop variable is a copy of the element. Assign through the indexes instead.
            </p>

            <h3>"length gives the number of columns"</h3>

            <p>
                <code>grid.length</code> is the number of rows. Use <code>grid[0].length</code> for columns.
            </p>

            <div class="tip-box">
                <h3>⚠️ Watch Out</h3>
                <p>
                    Trace a nested loop by following the inner loop completely before the outer loop moves on.
                </p>
            </div>

        </section>

        <section id="ask-online" class="lesson-section">

            <h2>Starr Online</h2>

            <p>Want more practice? Try asking Starr:</p>

            <ul>
                <li>"Give me a 2D array and have me trace a row-major or column-major traversal."</li>
                <li>"Show me a nested loop with a bug and let me fix it."</li>
                <li>"Quiz me on the types in a nested enhanced for loop."</li>
            </ul>

            <div class="tip-box">
                <h3>🤖 Think About It</h3>
                <p>
                    If a seating chart is a 2D array, how would you count the empty seats in each column?
                </p>
            </div>

        </section>
    `,

    "4.13 Implementing 2D Array Algorithms": `

        <section id="content" class="lesson-section">

            <h2>Implementing 2D Array Algorithms</h2>

            <p>
                In Lessons 4.5 and 4.10, you learned standard algorithms for arrays and <code>ArrayList</code> objects. The same patterns work on 2D arrays. The new idea is choosing <em>where</em> to apply them: the entire array, a designated row, a designated column, or another subsection.
            </p>

            <h3>Learning Objectives</h3>

            <p>By the end of this lesson, you should be able to:</p>

            <table class="content-table">
                <thead>
                    <tr>
                        <th>Objective</th>
                        <th>What You Should Be Able to Do</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>4.13.A</td>
                        <td>Write code for standard and original algorithms involving 2D arrays for a given context or specification, and determine their results.</td>
                    </tr>
                </tbody>
            </table>

            <div class="vocab-box">
                <span class="vocab-label">Vocabulary</span>
                <p><span class="vocab-term">Standard 2D array algorithm:</span> a common pattern that uses a 2D array traversal to answer a question about the data, or to change it. It can apply to the entire array or to a designated row, column or other subsection.</p>
            </div>

            <table class="content-table">
                <thead>
                    <tr>
                        <th>Algorithm</th>
                        <th>Applies To</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Minimum or maximum</td>
                        <td>All elements, or a row, column or subsection</td>
                    </tr>
                    <tr>
                        <td>Sum or average</td>
                        <td>All elements, or a row, column or subsection</td>
                    </tr>
                    <tr>
                        <td>At least one element has a property</td>
                        <td>The entire array, or a row, column or subsection</td>
                    </tr>
                    <tr>
                        <td>All elements have a property</td>
                        <td>The entire array, or a row, column or subsection</td>
                    </tr>
                    <tr>
                        <td>Count elements with a property</td>
                        <td>The entire array, or a row, column or subsection</td>
                    </tr>
                    <tr>
                        <td>Consecutive pairs</td>
                        <td>Neighbors in a row or column</td>
                    </tr>
                    <tr>
                        <td>Duplicates</td>
                        <td>The entire array, or a row, column or subsection</td>
                    </tr>
                    <tr>
                        <td>Shift or rotate</td>
                        <td>A row left or right, or a column up or down</td>
                    </tr>
                    <tr>
                        <td>Reverse</td>
                        <td>A row or a column</td>
                    </tr>
                </tbody>
            </table>

            <p>
                The examples use this array. Each example that changes the array starts from the original:
            </p>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">int[][] grid = { {3, 8, 2, 5},
                 {7, 1, 9, 4},
                 {6, 0, 5, 8} };</pre>
            </div>

            <table class="content-table">
                <thead>
                    <tr>
                        <th></th>
                        <th>Col 0</th>
                        <th>Col 1</th>
                        <th>Col 2</th>
                        <th>Col 3</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Row 0</td>
                        <td>3</td>
                        <td>8</td>
                        <td>2</td>
                        <td>5</td>
                    </tr>
                    <tr>
                        <td>Row 1</td>
                        <td>7</td>
                        <td>1</td>
                        <td>9</td>
                        <td>4</td>
                    </tr>
                    <tr>
                        <td>Row 2</td>
                        <td>6</td>
                        <td>0</td>
                        <td>5</td>
                        <td>8</td>
                    </tr>
                </tbody>
            </table>

            <h3>Minimum or Maximum</h3>

            <p>
                Start with the first element, then replace it when a better value appears. For the whole array, use nested loops:
            </p>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">int max = grid[0][0];
for (int r = 0; r &lt; grid.length; r++) {
    for (int c = 0; c &lt; grid[0].length; c++) {
        if (grid[r][c] &gt; max) {
            max = grid[r][c];
        }
    }
}
System.out.println(max);    <span style="color:#6B7280;">// prints 9</span></pre>
            </div>

            <p>
                For a designated column, such as column 1, only one loop is needed. The column index stays fixed:
            </p>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">int min = grid[0][1];
for (int r = 1; r &lt; grid.length; r++) {
    if (grid[r][1] &lt; min) {
        min = grid[r][1];
    }
}
System.out.println(min);    <span style="color:#6B7280;">// prints 0</span></pre>
            </div>

            <h3>Sum or Average</h3>

            <p>
                A designated row needs one loop, with the row index fixed. A designated column fixes the column index. The whole array needs nested loops:
            </p>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">int rowSum = 0;                               <span style="color:#6B7280;">// row 1</span>
for (int c = 0; c &lt; grid[1].length; c++) {
    rowSum += grid[1][c];
}
System.out.println(rowSum);                   <span style="color:#6B7280;">// prints 21</span>

int colSum = 0;                               <span style="color:#6B7280;">// column 2</span>
for (int r = 0; r &lt; grid.length; r++) {
    colSum += grid[r][2];
}
System.out.println(colSum);                   <span style="color:#6B7280;">// prints 16</span>

int total = 0;                                <span style="color:#6B7280;">// all elements</span>
for (int[] row : grid) {
    for (int value : row) {
        total += value;
    }
}
double average = (double) total / (grid.length * grid[0].length);
System.out.println(total + " " + average);    <span style="color:#6B7280;">// prints 58 4.833333333333333</span></pre>
            </div>

            <div class="tip-box">
                <h3>⚠️ Watch Out</h3>
                <p>
                    The number of elements is <code>rows * columns</code>, not <code>grid.length</code> alone. Cast to <code>double</code> before dividing to avoid integer division.
                </p>
            </div>

            <h3>A Subsection</h3>

            <p>
                A subsection is any group of elements you choose with loop bounds. This example sums the top-left 2 by 2 block, which is rows <code>0</code> to <code>1</code> and columns <code>0</code> to <code>1</code>:
            </p>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">int blockSum = 0;
for (int r = 0; r &lt;= 1; r++) {
    for (int c = 0; c &lt;= 1; c++) {
        blockSum += grid[r][c];
    }
}
System.out.println(blockSum);    <span style="color:#6B7280;">// prints 19 (3 + 8 + 7 + 1)</span></pre>
            </div>

            <h3>At Least One, All, and Counting</h3>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">boolean anyAboveEight = false;    <span style="color:#6B7280;">// at least one: assume no</span>
boolean allNonNegative = true;    <span style="color:#6B7280;">// all: assume yes</span>
int eights = 0;                   <span style="color:#6B7280;">// count</span>

for (int[] row : grid) {
    for (int value : row) {
        if (value &gt; 8) {
            anyAboveEight = true;
        }
        if (value &lt; 0) {
            allNonNegative = false;
        }
        if (value == 8) {
            eights++;
        }
    }
}
System.out.println(anyAboveEight + " " + allNonNegative + " " + eights);    <span style="color:#6B7280;">// true true 2</span></pre>
            </div>

            <p>
                To test one row or column instead, loop over only that row or column.
            </p>

            <h3>Consecutive Pairs</h3>

            <p>
                Neighbors in a row are <code>grid[r][c]</code> and <code>grid[r][c + 1]</code>. Stop one column early. For a column, the neighbors are <code>grid[r][c]</code> and <code>grid[r + 1][c]</code>, and the row loop stops one row early:
            </p>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">for (int c = 0; c &lt; grid[0].length - 1; c++) {
    System.out.println(grid[0][c] + " then " + grid[0][c + 1]);    <span style="color:#6B7280;">// row 0</span>
}

for (int r = 0; r &lt; grid.length - 1; r++) {
    System.out.println(grid[r][3] + " then " + grid[r + 1][3]);    <span style="color:#6B7280;">// column 3</span>
}</pre>
            </div>

            <h3>Duplicate Elements</h3>

            <p>
                To check one row or column, use a pair of loops, as in Lessons 4.5 and 4.10. For the entire array, compare each element with every element that comes after it in row-major order:
            </p>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">boolean hasDuplicate = false;
for (int r1 = 0; r1 &lt; grid.length; r1++) {
    for (int c1 = 0; c1 &lt; grid[0].length; c1++) {
        for (int r2 = r1; r2 &lt; grid.length; r2++) {
            for (int c2 = 0; c2 &lt; grid[0].length; c2++) {
                if ((r2 &gt; r1 || c2 &gt; c1) &amp;&amp; grid[r1][c1] == grid[r2][c2]) {
                    hasDuplicate = true;
                }
            }
        }
    }
}
System.out.println(hasDuplicate);    <span style="color:#6B7280;">// prints true (8 appears twice)</span></pre>
            </div>

            <h3>Shifting and Rotating</h3>

            <p>
                A row can shift left or right, and a column can shift up or down. To rotate row <code>0</code> left, save the first element, move the others over, and place the saved element at the end:
            </p>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">int first = grid[0][0];
for (int c = 0; c &lt; grid[0].length - 1; c++) {
    grid[0][c] = grid[0][c + 1];
}
grid[0][grid[0].length - 1] = first;
<span style="color:#6B7280;">// row 0 changes from {3, 8, 2, 5} to {8, 2, 5, 3}</span></pre>
            </div>

            <p>
                To rotate column <code>2</code> up, the same idea applies down the column:
            </p>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">int top = grid[0][2];
for (int r = 0; r &lt; grid.length - 1; r++) {
    grid[r][2] = grid[r + 1][2];
}
grid[grid.length - 1][2] = top;
<span style="color:#6B7280;">// column 2 changes from 2, 9, 5 to 9, 5, 2</span></pre>
            </div>

            <h3>Reversing a Row or Column</h3>

            <p>
                Swap elements from both ends and stop at the middle:
            </p>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">for (int c = 0; c &lt; grid[1].length / 2; c++) {          <span style="color:#6B7280;">// reverse row 1</span>
    int temp = grid[1][c];
    grid[1][c] = grid[1][grid[1].length - 1 - c];
    grid[1][grid[1].length - 1 - c] = temp;
}
<span style="color:#6B7280;">// row 1 changes from {7, 1, 9, 4} to {4, 9, 1, 7}</span>

for (int r = 0; r &lt; grid.length / 2; r++) {             <span style="color:#6B7280;">// reverse column 0</span>
    int temp = grid[r][0];
    grid[r][0] = grid[grid.length - 1 - r][0];
    grid[grid.length - 1 - r][0] = temp;
}
<span style="color:#6B7280;">// column 0 changes from 3, 7, 6 to 6, 7, 3</span></pre>
            </div>

            <div class="tip-box">
                <h3>⭐ Starr Tip</h3>
                <p>
                    Ask two questions before coding: <strong>where</strong> does the algorithm apply (everything, one row, one column, a block), and <strong>what</strong> pattern does it need? The first decides the loops, and the second decides what happens inside them.
                </p>
            </div>

            <h3>Check Your Understanding</h3>

            <p>Choose or write your answer, then open it to check.</p>

            <p><strong>1. What does this code print?</strong></p>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">int[][] a = { {1, 2}, {3, 4}, {5, 6} };
int sum = 0;
for (int r = 0; r &lt; a.length; r++) {
    sum += a[r][1];
}
System.out.println(sum);</pre>
            </div>

            <ul>
                <li>(A) <code>9</code></li>
                <li>(B) <code>12</code></li>
                <li>(C) <code>15</code></li>
                <li>(D) <code>21</code></li>
            </ul>

            <div class="faq-list">
                <details class="faq-item">
                    <summary>Show answer to question 1</summary>
                    <p>B. Column <code>1</code> holds <code>2</code>, <code>4</code> and <code>6</code>, and their sum is <code>12</code>.</p>
                </details>
            </div>

            <p><strong>2. What does this code print?</strong></p>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">int[][] g = { {1, 2}, {0, 3}, {4, 5} };
int count = 0;
for (int[] row : g) {
    boolean allPositive = true;
    for (int v : row) {
        if (v &lt;= 0) {
            allPositive = false;
        }
    }
    if (allPositive) {
        count++;
    }
}
System.out.println(count);</pre>
            </div>

            <ul>
                <li>(A) <code>2</code></li>
                <li>(B) <code>1</code></li>
                <li>(C) <code>3</code></li>
                <li>(D) <code>0</code></li>
            </ul>

            <div class="faq-list">
                <details class="faq-item">
                    <summary>Show answer to question 2</summary>
                    <p>A. Rows <code>0</code> and <code>2</code> contain only positive values. Row <code>1</code> contains <code>0</code>, so its flag becomes <code>false</code>.</p>
                </details>
            </div>

            <p><strong>3. Write code that finds the maximum value in row <code>r</code> of the <code>int[][]</code> named <code>a</code>.</strong></p>

            <div class="faq-list">
                <details class="faq-item">
                    <summary>Show answer to question 3</summary>
                    <p><code>int max = a[r][0]; for (int c = 1; c &lt; a[r].length; c++) { if (a[r][c] &gt; max) { max = a[r][c]; } }</code></p>
                </details>
            </div>

            <p><strong>4. In the code that rotates row <code>0</code> left, why is the first element saved in a variable before the loop?</strong></p>

            <div class="faq-list">
                <details class="faq-item">
                    <summary>Show answer to question 4</summary>
                    <p>The loop overwrites <code>grid[0][0]</code> with the next element, so the original first value would be lost. It is saved first so it can be placed at the end of the row.</p>
                </details>
            </div>

            <div class="tip-box">
                <h3>📘 Lesson Summary</h3>
                <p>
                    2D array algorithms are 1D patterns applied to the entire array, a row, a column or a subsection. Fix one index for a row or column, use nested loops for larger regions, and keep loop bounds within the valid rows and columns.
                </p>
            </div>

        </section>

        <section id="questions" class="lesson-section">

            <h2>Frequently Starred Questions</h2>

            <div class="faq-list">
                <details class="faq-item">
                    <summary>How do I run an algorithm on just one row?</summary>
                    <p>Fix the row index and loop over the columns, as in <code>grid[1][c]</code>.</p>
                </details>
                <details class="faq-item">
                    <summary>How do I run an algorithm on just one column?</summary>
                    <p>Fix the column index and loop over the rows, as in <code>grid[r][2]</code>.</p>
                </details>
                <details class="faq-item">
                    <summary>How many elements does a 2D array have?</summary>
                    <p>The number of rows times the number of columns.</p>
                </details>
                <details class="faq-item">
                    <summary>Do I have to memorize every algorithm?</summary>
                    <p>Focus on the pattern behind each one: its starting value, what it does on each pass, and what it reports at the end.</p>
                </details>
            </div>

        </section>

        <section id="misconceptions" class="lesson-section">

            <h2>Common Starrfalls</h2>

            <h3>"The average is the total divided by grid.length"</h3>

            <p>
                <code>grid.length</code> is only the number of rows. Divide by rows times columns.
            </p>

            <h3>"A maximum can start at 0"</h3>

            <p>
                Start with an actual element, such as <code>grid[0][0]</code>, so negative values work.
            </p>

            <h3>"Rotating needs no temporary variable"</h3>

            <p>
                Without saving the first element, its value is overwritten and lost.
            </p>

            <h3>"A column needs nested loops"</h3>

            <p>
                A single column has a fixed column index, so one loop over the rows is enough.
            </p>

            <div class="tip-box">
                <h3>⚠️ Watch Out</h3>
                <p>
                    Loops that use <code>r + 1</code> or <code>c + 1</code> must stop one early, or they will cause an <code>ArrayIndexOutOfBoundsException</code>.
                </p>
            </div>

        </section>

        <section id="ask-online" class="lesson-section">

            <h2>Starr Online</h2>

            <p>Want more practice? Try asking Starr:</p>

            <ul>
                <li>"Give me a 2D array and have me trace a row or column algorithm."</li>
                <li>"Show me a buggy 2D loop and let me fix it."</li>
                <li>"Quiz me on which algorithm fits a described problem."</li>
            </ul>

            <div class="tip-box">
                <h3>🤖 Think About It</h3>
                <p>
                    If a 2D array holds a week of daily step counts for several people, which algorithm would find each person's best day?
                </p>
            </div>

        </section>
    `,

    "4.14 Searching Algorithms": `

        <section id="content" class="lesson-section">

            <h2>Searching Algorithms</h2>

            <p>
                Finding a specific value in a collection is one of the most common jobs in programming: looking up a name in a roster, a score in a list, or a seat in a theater. In this lesson, you will learn <strong>linear search</strong>, the standard way to look through an array, an <code>ArrayList</code>, or a 2D array.
            </p>

            <h3>Learning Objectives</h3>

            <p>By the end of this lesson, you should be able to:</p>

            <table class="content-table">
                <thead>
                    <tr>
                        <th>Objective</th>
                        <th>What You Should Be Able to Do</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>4.14.A</td>
                        <td>Write code that uses a linear search to look for specific information in a collection, and determine the result of running a search.</td>
                    </tr>
                </tbody>
            </table>

            <div class="vocab-box">
                <span class="vocab-label">Vocabulary</span>
                <p><span class="vocab-term">Linear search algorithm:</span> a standard algorithm that checks each element in order until the desired value is found or all elements have been checked. It is also called a sequential search.</p>
            </div>

            <h3>How Linear Search Works</h3>

            <p>
                A linear search visits the elements one at a time. It stops as soon as it finds a match. If it reaches the end without a match, the value is not in the collection. Searching can begin from <strong>either end</strong> of the array or <code>ArrayList</code>.
            </p>

            <table class="content-table">
                <thead>
                    <tr>
                        <th>Step</th>
                        <th>What Happens</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>1</td>
                        <td>Start at the first element (or the last)</td>
                    </tr>
                    <tr>
                        <td>2</td>
                        <td>Compare the current element to the target</td>
                    </tr>
                    <tr>
                        <td>3</td>
                        <td>If they match, stop and report the result</td>
                    </tr>
                    <tr>
                        <td>4</td>
                        <td>Otherwise move to the next element</td>
                    </tr>
                    <tr>
                        <td>5</td>
                        <td>If every element was checked with no match, report that the value was not found</td>
                    </tr>
                </tbody>
            </table>

            <p>
                The examples use this array:
            </p>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">int[] nums = {4, 9, 2, 7, 9, 5};</pre>
            </div>

            <table class="content-table">
                <thead>
                    <tr>
                        <th>Index</th>
                        <th>0</th>
                        <th>1</th>
                        <th>2</th>
                        <th>3</th>
                        <th>4</th>
                        <th>5</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Value</td>
                        <td>4</td>
                        <td>9</td>
                        <td>2</td>
                        <td>7</td>
                        <td>9</td>
                        <td>5</td>
                    </tr>
                </tbody>
            </table>

            <h3>Searching an Array</h3>

            <p>
                This method returns the <strong>index</strong> of the first match, or <code>-1</code> when there is none. Returning <code>-1</code> is a common convention because it is never a valid index.
            </p>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">public static int linearSearch(int[] arr, int target) {
    for (int i = 0; i &lt; arr.length; i++) {
        if (arr[i] == target) {
            return i;       <span style="color:#6B7280;">// found: stop immediately</span>
        }
    }
    return -1;              <span style="color:#6B7280;">// checked everything: not found</span>
}

System.out.println(linearSearch(nums, 7));     <span style="color:#6B7280;">// prints 3</span>
System.out.println(linearSearch(nums, 9));     <span style="color:#6B7280;">// prints 1 (first match)</span>
System.out.println(linearSearch(nums, 8));     <span style="color:#6B7280;">// prints -1</span></pre>
            </div>

            <div class="tip-box">
                <h3>⚠️ Watch Out</h3>
                <p>
                    Put <code>return -1;</code> <em>after</em> the loop. If it is inside the loop, the method gives up after checking only the first element.
                </p>
            </div>

            <h3>Searching from the Other End</h3>

            <p>
                The same search can start at the last element and move toward the front. When the target appears more than once, the starting end decides which match is found first.
            </p>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">public static int searchFromEnd(int[] arr, int target) {
    for (int i = arr.length - 1; i &gt;= 0; i--) {
        if (arr[i] == target) {
            return i;
        }
    }
    return -1;
}

System.out.println(searchFromEnd(nums, 9));    <span style="color:#6B7280;">// prints 4 (last match)</span></pre>
            </div>

            <h3>Searching an ArrayList</h3>

            <p>
                The pattern is the same, but you use <code>size()</code> and <code>get(i)</code>. Compare objects such as <code>String</code> with <code>equals</code>, not <code>==</code>.
            </p>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">ArrayList&lt;String&gt; names = new ArrayList&lt;String&gt;();
names.add("Ana");
names.add("Ben");
names.add("Cy");

public static int findName(ArrayList&lt;String&gt; list, String target) {
    for (int i = 0; i &lt; list.size(); i++) {
        if (list.get(i).equals(target)) {
            return i;
        }
    }
    return -1;
}

System.out.println(findName(names, "Cy"));      <span style="color:#6B7280;">// prints 2</span>
System.out.println(findName(names, "Dee"));     <span style="color:#6B7280;">// prints -1</span></pre>
            </div>

            <h3>Searching with an Enhanced for Loop</h3>

            <p>
                If you only need to know <em>whether</em> a value exists, an enhanced <code>for</code> loop works well. It does not give you the index.
            </p>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">public static boolean contains(int[] arr, int target) {
    for (int value : arr) {
        if (value == target) {
            return true;
        }
    }
    return false;
}</pre>
            </div>

            <h3>Searching a 2D Array</h3>

            <p>
                To linear search a 2D array, each row must be accessed, then a linear search is applied to each row. That means nested loops: the outer loop picks the row and the inner loop searches that row.
            </p>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">int[][] grid = { {3, 8, 2},
                 {7, 1, 9},
                 {6, 0, 5} };

public static boolean search2D(int[][] g, int target) {
    for (int r = 0; r &lt; g.length; r++) {
        for (int c = 0; c &lt; g[r].length; c++) {
            if (g[r][c] == target) {
                return true;
            }
        }
    }
    return false;
}

System.out.println(search2D(grid, 9));     <span style="color:#6B7280;">// prints true</span>
System.out.println(search2D(grid, 4));     <span style="color:#6B7280;">// prints false</span></pre>
            </div>

            <p>
                To report where the value was found, return the position instead. One option is an <code>int[]</code> holding the row and column:
            </p>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">public static int[] find2D(int[][] g, int target) {
    for (int r = 0; r &lt; g.length; r++) {
        for (int c = 0; c &lt; g[r].length; c++) {
            if (g[r][c] == target) {
                return new int[] {r, c};
            }
        }
    }
    return null;                           <span style="color:#6B7280;">// not found</span>
}

int[] pos = find2D(grid, 9);
System.out.println(pos[0] + "," + pos[1]); <span style="color:#6B7280;">// prints 1,2</span></pre>
            </div>

            <h3>How Many Comparisons?</h3>

            <p>
                When a search succeeds, the number of elements checked depends on where the target is. In the best case it is the first element, which takes one comparison. In the worst case it is the last element or is missing, so every element is checked. In <code>nums</code>, searching for <code>7</code> takes 4 comparisons, and searching for <code>8</code> takes all 6.
            </p>

            <div class="tip-box">
                <h3>⭐ Starr Tip</h3>
                <p>
                    Linear search works on <strong>any</strong> collection, sorted or not. Return as soon as you find a match, and report "not found" only after the whole loop has finished.
                </p>
            </div>

            <h3>Check Your Understanding</h3>

            <p>Choose or write your answer, then open it to check.</p>

            <p><strong>1. What does this code print?</strong></p>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">int[] a = {5, 3, 6, 8, 6};
int result = -1;
for (int i = 0; i &lt; a.length; i++) {
    if (a[i] == 6) {
        result = i;
        break;
    }
}
System.out.println(result);</pre>
            </div>

            <ul>
                <li>(A) <code>1</code></li>
                <li>(B) <code>6</code></li>
                <li>(C) <code>2</code></li>
                <li>(D) <code>-1</code></li>
            </ul>

            <div class="faq-list">
                <details class="faq-item">
                    <summary>Show answer to question 1</summary>
                    <p>C. The loop finds <code>6</code> at index <code>2</code>, then returns <code>2</code>.</p>
                </details>
            </div>

            <p><strong>2. What does this code print?</strong></p>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">public static int find(int[] arr, int t) {
    for (int i = 0; i &lt; arr.length; i++) {
        if (arr[i] == t) {
            return i;
        }
    }
    return -1;
}
<span style="color:#6B7280;">// in main:</span>
System.out.println(find(new int[] {4, 2, 7}, 9));</pre>
            </div>

            <ul>
                <li>(A) <code>0</code></li>
                <li>(B) <code>2</code></li>
                <li>(C) <code>9</code></li>
                <li>(D) <code>-1</code></li>
            </ul>

            <div class="faq-list">
                <details class="faq-item">
                    <summary>Show answer to question 2</summary>
                    <p>D. The method reaches the end with no match. The <code>2</code> in the array is not equal to <code>9</code>, so it returns <code>-1</code>.</p>
                </details>
            </div>

            <p><strong>3. When a 2D array is searched with a linear search, how are the rows and elements visited?</strong></p>

            <div class="faq-list">
                <details class="faq-item">
                    <summary>Show answer to question 3</summary>
                    <p>Each row is accessed, then a linear search is applied to that row. This uses nested loops: the outer loop visits each row and the inner loop checks each element in it.</p>
                </details>
            </div>

            <p><strong>4. Why does a search for an <code>ArrayList</code> of <code>String</code> objects use <code>list.get(i).equals(target)</code> instead of <code>==</code>?</strong></p>

            <div class="faq-list">
                <details class="faq-item">
                    <summary>Show answer to question 4</summary>
                    <p><code>==</code> compares references, not contents. Two different <code>String</code> objects can hold the same text and still fail an <code>==</code> test. <code>equals</code> compares the actual characters.</p>
                </details>
            </div>

            <div class="tip-box">
                <h3>📘 Lesson Summary</h3>
                <p>
                    A linear search checks elements one at a time until it finds the target or runs out of elements. It can start at either end, works on arrays and <code>ArrayList</code> objects, and works on 2D arrays by searching each row in turn.
                </p>
            </div>

        </section>

        <section id="questions" class="lesson-section">

            <h2>Frequently Starred Questions</h2>

            <div class="faq-list">
                <details class="faq-item">
                    <summary>Does the array need to be sorted for a linear search?</summary>
                    <p>No. Linear search works on any order. Binary search needs sorted data, but that is a different algorithm.</p>
                </details>
                <details class="faq-item">
                    <summary>Why return -1 when the value is not found?</summary>
                    <p>-1 is never a valid index, so the caller can tell that nothing was found.</p>
                </details>
                <details class="faq-item">
                    <summary>What if the target appears more than once?</summary>
                    <p>The search stops at the first match it meets. Starting from the front gives the lowest index, and starting from the end gives the highest.</p>
                </details>
                <details class="faq-item">
                    <summary>How do I search a 2D array?</summary>
                    <p>Use nested loops. The outer loop selects each row and the inner loop does a linear search on that row.</p>
                </details>
            </div>

        </section>

        <section id="misconceptions" class="lesson-section">

            <h2>Common Starrfalls</h2>

            <h3>"Put return -1 inside the loop"</h3>

            <p>
                That makes the method quit after checking only the first element. <code>return -1;</code> belongs after the loop.
            </p>

            <h3>"Use == to compare Strings"</h3>

            <p>
                Use <code>equals</code> to compare the contents of <code>String</code> objects.
            </p>

            <h3>"Linear search needs sorted data"</h3>

            <p>
                It does not. Any order works.
            </p>

            <h3>"A 2D search needs only one loop"</h3>

            <p>
                You need to visit every row and every element in each row, so nested loops are needed unless you are searching one chosen row.
            </p>

            <div class="tip-box">
                <h3>⚠️ Watch Out</h3>
                <p>
                    <code>ArrayList</code> uses <code>size()</code> and <code>get(i)</code>, while an array uses <code>length</code> and <code>arr[i]</code>. Mixing them up is a compile error.
                </p>
            </div>

        </section>

        <section id="ask-online" class="lesson-section">

            <h2>Starr Online</h2>

            <p>Want more practice? Try asking Starr:</p>

            <ul>
                <li>"Trace a linear search through an array and count the comparisons."</li>
                <li>"Give me a buggy search method and have me fix it."</li>
                <li>"Quiz me on searching a 2D array."</li>
            </ul>

            <div class="tip-box">
                <h3>🤖 Think About It</h3>
                <p>
                    A phone contacts list is sorted by name. Would a linear search be the fastest way to find one name in a list of a million contacts? Why or why not?
                </p>
            </div>

        </section>
    `,

    "4.15 Sorting Algorithms": `

        <section id="content" class="lesson-section">

            <h2>Sorting Algorithms</h2>

            <p>
                Sorting means putting the elements of a collection into order, such as lowest to highest. Sorted data is easier to read and, as you will see in the next lessons, much faster to search. In this lesson, you will learn two iterative sorting algorithms, <strong>selection sort</strong> and <strong>insertion sort</strong>, and practice tracing what each one does step by step.
            </p>

            <h3>Learning Objectives</h3>

            <p>By the end of this lesson, you should be able to:</p>

            <table class="content-table">
                <thead>
                    <tr>
                        <th>Objective</th>
                        <th>What You Should Be Able to Do</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>4.15.A</td>
                        <td>Determine the result of each step of selection sort and insertion sort when they sort the elements of an array or <code>ArrayList</code>.</td>
                    </tr>
                </tbody>
            </table>

            <div class="vocab-box">
                <span class="vocab-label">Vocabulary</span>
                <p><span class="vocab-term">Selection sort:</span> a sorting algorithm that repeatedly selects the smallest (or largest) element from the unsorted portion of the list and swaps it into its correct and final position in the sorted portion.</p>
            </div>

            <div class="vocab-box">
                <span class="vocab-label">Vocabulary</span>
                <p><span class="vocab-term">Insertion sort:</span> a sorting algorithm that inserts an element from the unsorted portion of the list into its correct, but not necessarily final, position in the sorted portion by shifting elements of the sorted portion to make room for the new element.</p>
            </div>

            <p>
                Both algorithms can sort an array or an <code>ArrayList</code>. Both are <strong>iterative</strong>, which means they use loops. Each one splits the list into a <strong>sorted portion</strong> and an <strong>unsorted portion</strong>, and every pass grows the sorted portion by one element.
            </p>

            <table class="content-table">
                <thead>
                    <tr>
                        <th></th>
                        <th>Selection Sort</th>
                        <th>Insertion Sort</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Each pass</td>
                        <td>Finds the smallest element in the unsorted portion</td>
                        <td>Takes the next unsorted element</td>
                    </tr>
                    <tr>
                        <td>What it does</td>
                        <td>Swaps it into the next spot of the sorted portion</td>
                        <td>Shifts larger sorted elements right and drops the element into place</td>
                    </tr>
                    <tr>
                        <td>Sorted portion</td>
                        <td>Elements are in their final positions</td>
                        <td>Elements are in order, but may still move later</td>
                    </tr>
                </tbody>
            </table>

            <p>
                The examples sort this array from smallest to largest:
            </p>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">int[] data = {6, 3, 8, 2, 5};</pre>
            </div>

            <h3>Selection Sort</h3>

            <p>
                On pass <code>i</code>, selection sort looks through the unsorted portion (index <code>i</code> to the end), finds the position of the smallest value, and swaps it with the element at index <code>i</code>. After that pass, index <code>i</code> holds its final value.
            </p>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">public static void selectionSort(int[] arr) {
    for (int i = 0; i &lt; arr.length - 1; i++) {
        int minIndex = i;
        for (int j = i + 1; j &lt; arr.length; j++) {
            if (arr[j] &lt; arr[minIndex]) {
                minIndex = j;
            }
        }
        int temp = arr[i];
        arr[i] = arr[minIndex];
        arr[minIndex] = temp;
    }
}</pre>
            </div>

            <p>
                Here is the array after each pass. The sorted portion is the front of the array, up to and including index <code>i</code>.
            </p>

            <table class="content-table">
                <thead>
                    <tr>
                        <th>Pass</th>
                        <th>Array After the Pass</th>
                        <th>What Happened</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Start</td>
                        <td>6 3 8 2 5</td>
                        <td>Nothing sorted yet</td>
                    </tr>
                    <tr>
                        <td>i = 0</td>
                        <td>2 3 8 6 5</td>
                        <td>Smallest is <code>2</code>, so <code>2</code> and <code>6</code> swap</td>
                    </tr>
                    <tr>
                        <td>i = 1</td>
                        <td>2 3 8 6 5</td>
                        <td>Smallest of the rest is <code>3</code>, already in place</td>
                    </tr>
                    <tr>
                        <td>i = 2</td>
                        <td>2 3 5 6 8</td>
                        <td>Smallest of the rest is <code>5</code>, so <code>5</code> and <code>8</code> swap</td>
                    </tr>
                    <tr>
                        <td>i = 3</td>
                        <td>2 3 5 6 8</td>
                        <td>Smallest of the rest is <code>6</code>, already in place</td>
                    </tr>
                </tbody>
            </table>

            <div class="tip-box">
                <h3>⭐ Starr Tip</h3>
                <p>
                    The outer loop stops at <code>arr.length - 1</code>. Once every element but the last is in its final spot, the last one has to be in the right place too.
                </p>
            </div>

            <h3>Insertion Sort</h3>

            <p>
                Insertion sort treats the first element as a sorted portion of size one. On each pass it takes the next element, saves it, shifts every larger element in the sorted portion one place to the right, and puts the saved element into the gap.
            </p>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">public static void insertionSort(int[] arr) {
    for (int i = 1; i &lt; arr.length; i++) {
        int temp = arr[i];
        int j = i - 1;
        while (j &gt;= 0 &amp;&amp; arr[j] &gt; temp) {
            arr[j + 1] = arr[j];
            j--;
        }
        arr[j + 1] = temp;
    }
}</pre>
            </div>

            <table class="content-table">
                <thead>
                    <tr>
                        <th>Pass</th>
                        <th>Array After the Pass</th>
                        <th>What Happened</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Start</td>
                        <td>6 3 8 2 5</td>
                        <td><code>6</code> is the sorted portion</td>
                    </tr>
                    <tr>
                        <td>i = 1</td>
                        <td>3 6 8 2 5</td>
                        <td><code>3</code> is saved, <code>6</code> shifts right, <code>3</code> goes in front</td>
                    </tr>
                    <tr>
                        <td>i = 2</td>
                        <td>3 6 8 2 5</td>
                        <td><code>8</code> is larger than <code>6</code>, so nothing shifts</td>
                    </tr>
                    <tr>
                        <td>i = 3</td>
                        <td>2 3 6 8 5</td>
                        <td><code>2</code> is saved, <code>8</code>, <code>6</code> and <code>3</code> shift right, <code>2</code> goes first</td>
                    </tr>
                    <tr>
                        <td>i = 4</td>
                        <td>2 3 5 6 8</td>
                        <td><code>5</code> is saved, <code>8</code> and <code>6</code> shift right, <code>5</code> goes in the gap</td>
                    </tr>
                </tbody>
            </table>

            <p>
                Notice that after the <code>i = 1</code> pass, the <code>3</code> and <code>6</code> are in order, but the <code>2</code> that arrives later moves them. Insertion sort puts an element in the correct place <em>relative to the sorted portion</em>, and that place is not necessarily final.
            </p>

            <h3>Sorting an ArrayList</h3>

            <p>
                The same algorithms work on an <code>ArrayList</code>. Use <code>get</code>, <code>set</code> and <code>size()</code> in place of array indexing. Here is selection sort:
            </p>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">public static void selectionSort(ArrayList&lt;Integer&gt; list) {
    for (int i = 0; i &lt; list.size() - 1; i++) {
        int minIndex = i;
        for (int j = i + 1; j &lt; list.size(); j++) {
            if (list.get(j) &lt; list.get(minIndex)) {
                minIndex = j;
            }
        }
        int temp = list.get(i);
        list.set(i, list.get(minIndex));
        list.set(minIndex, temp);
    }
}</pre>
            </div>

            <p>
                To compare <code>String</code> values, use <code>compareTo</code> instead of <code>&lt;</code>. For example, <code>list.get(j).compareTo(list.get(minIndex)) &lt; 0</code> is true when the first word comes earlier.
            </p>

            <h3>Descending Order</h3>

            <p>
                To sort from largest to smallest, flip the comparison. Selection sort then selects the <em>largest</em> remaining element on each pass, and insertion sort shifts elements that are <em>smaller</em> than the saved one.
            </p>

            <h3>Check Your Understanding</h3>

            <p>Choose or write your answer, then open it to check.</p>

            <p><strong>1. An array contains <code>{4, 9, 2, 6}</code>. What does it contain after the first pass of selection sort (ascending)?</strong></p>

            <ul>
                <li>(A) <code>{2, 9, 4, 6}</code></li>
                <li>(B) <code>{2, 4, 9, 6}</code></li>
                <li>(C) <code>{4, 2, 9, 6}</code></li>
                <li>(D) <code>{4, 9, 2, 6}</code></li>
            </ul>

            <div class="faq-list">
                <details class="faq-item">
                    <summary>Show answer to question 1</summary>
                    <p>A. The smallest value is <code>2</code>, at index <code>2</code>. It swaps with the <code>4</code> at index <code>0</code>, giving <code>{2, 9, 4, 6}</code>.</p>
                </details>
            </div>

            <p><strong>2. An array contains <code>{5, 4, 1, 3}</code>. What does it contain after the passes for <code>i = 1</code> and <code>i = 2</code> of insertion sort (ascending)?</strong></p>

            <ul>
                <li>(A) <code>{1, 3, 4, 5}</code></li>
                <li>(B) <code>{4, 5, 1, 3}</code></li>
                <li>(C) <code>{1, 5, 4, 3}</code></li>
                <li>(D) <code>{1, 4, 5, 3}</code></li>
            </ul>

            <div class="faq-list">
                <details class="faq-item">
                    <summary>Show answer to question 2</summary>
                    <p>D. The <code>i = 1</code> pass gives <code>{4, 5, 1, 3}</code>. In the <code>i = 2</code> pass, <code>1</code> is saved, <code>5</code> and <code>4</code> shift right, and <code>1</code> goes first, giving <code>{1, 4, 5, 3}</code>.</p>
                </details>
            </div>

            <p><strong>3. After a pass of selection sort, the sorted portion is in its final positions. Is the same true for insertion sort? Explain.</strong></p>

            <div class="faq-list">
                <details class="faq-item">
                    <summary>Show answer to question 3</summary>
                    <p>No. Insertion sort puts each element in the correct position relative to the sorted portion, but a later element can be smaller and shift it over. The positions are only final after the last pass.</p>
                </details>
            </div>

            <p><strong>4. In selection sort, what is the purpose of the inner loop?</strong></p>

            <div class="faq-list">
                <details class="faq-item">
                    <summary>Show answer to question 4</summary>
                    <p>It looks through the unsorted portion to find the index of the smallest remaining element. The outer loop then swaps that element into its place.</p>
                </details>
            </div>

            <div class="tip-box">
                <h3>📘 Lesson Summary</h3>
                <p>
                    Selection sort and insertion sort are iterative algorithms that sort an array or <code>ArrayList</code> by growing a sorted portion one element at a time. Selection sort swaps the smallest remaining element into its final spot. Insertion sort shifts larger elements to make room for the next element, which lands in a correct but not necessarily final position.
                </p>
            </div>

        </section>

        <section id="questions" class="lesson-section">

            <h2>Frequently Starred Questions</h2>

            <div class="faq-list">
                <details class="faq-item">
                    <summary>How do I trace a sort on the exam?</summary>
                    <p>Write the array after every pass. Selection sort: find the minimum of the unsorted part and swap. Insertion sort: take the next element and slide it left into place.</p>
                </details>
                <details class="faq-item">
                    <summary>Does selection sort always swap?</summary>
                    <p>The code swaps on every pass, even when the minimum is already at index <code>i</code>. In that case the swap changes nothing.</p>
                </details>
                <details class="faq-item">
                    <summary>Which elements are final after each pass of selection sort?</summary>
                    <p>After pass <code>i</code>, the elements at index <code>0</code> through <code>i</code> are in their final positions.</p>
                </details>
                <details class="faq-item">
                    <summary>Which sort is easier to code?</summary>
                    <p>Neither is required to be memorized, but you must be able to trace both. Many students find selection sort easier to follow and insertion sort easier to get wrong.</p>
                </details>
            </div>

        </section>

        <section id="misconceptions" class="lesson-section">

            <h2>Common Starrfalls</h2>

            <h3>"Selection sort just swaps neighboring elements"</h3>

            <p>
                Selection sort swaps the smallest remaining element with the element at the start of the unsorted portion, and these two can be far apart.
            </p>

            <h3>"Insertion sort elements are final after each pass"</h3>

            <p>
                Only their order relative to the sorted portion is correct. A later, smaller element can move them.
            </p>

            <h3>"Insertion sort swaps like selection sort"</h3>

            <p>
                It shifts elements one place to the right, then writes the saved element into the gap.
            </p>

            <h3>"The outer loop of selection sort must go to arr.length"</h3>

            <p>
                Going to <code>arr.length - 1</code> is enough. Going further only adds a useless pass.
            </p>

            <div class="tip-box">
                <h3>⚠️ Watch Out</h3>
                <p>
                    Insertion sort starts at index <code>1</code>, not <code>0</code>. The first element alone is already a sorted portion.
                </p>
            </div>

        </section>

        <section id="ask-online" class="lesson-section">

            <h2>Starr Online</h2>

            <p>Want more practice? Try asking Starr:</p>

            <ul>
                <li>"Give me an array and have me trace selection sort pass by pass."</li>
                <li>"Trace insertion sort on a short list and ask me what each pass does."</li>
                <li>"Show me a bug in a sorting method and let me fix it."</li>
            </ul>

            <div class="tip-box">
                <h3>🤖 Think About It</h3>
                <p>
                    You sort a hand of playing cards by picking up one card at a time and sliding it into place among the cards you already hold. Which algorithm is that?
                </p>
            </div>

        </section>
    `,

    "4.16 Recursion": `

        <section id="content" class="lesson-section">

            <h2>Recursion</h2>

            <p>
                So far, every repeated task in this course has used a loop. There is another way to repeat: a method can <strong>call itself</strong>. This is called recursion. In this lesson, you will learn how recursive methods are built and how to trace them to determine what they return or print.
            </p>

            <h3>Learning Objectives</h3>

            <p>By the end of this lesson, you should be able to:</p>

            <table class="content-table">
                <thead>
                    <tr>
                        <th>Objective</th>
                        <th>What You Should Be Able to Do</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>4.16.A</td>
                        <td>Determine the result of calling a recursive method.</td>
                    </tr>
                </tbody>
            </table>

            <div class="tip-box">
                <h3>🚫 Exclusion Statement</h3>
                <p>
                    Writing recursive code is outside the scope of the AP Computer Science A course and exam.
                </p>
            </div>

            <p>
                That means you will not be asked to <em>write</em> a recursive method. You will be asked to <em>read</em> one and work out what it does, which is what this lesson practices.
            </p>

            <div class="vocab-box">
                <span class="vocab-label">Vocabulary</span>
                <p><span class="vocab-term">Recursive method:</span> a method that calls itself.</p>
            </div>

            <div class="vocab-box">
                <span class="vocab-label">Vocabulary</span>
                <p><span class="vocab-term">Base case:</span> a condition in a recursive method that halts the recursion. The method returns or finishes without making another recursive call.</p>
            </div>

            <div class="vocab-box">
                <span class="vocab-label">Vocabulary</span>
                <p><span class="vocab-term">Recursive call:</span> a call that a method makes to itself. Each recursive call has its own set of local variables, including its parameters.</p>
            </div>

            <h3>Parts of a Recursive Method</h3>

            <p>
                A recursive method contains at least one <strong>base case</strong>, which stops the recursion, and at least one <strong>recursive call</strong>. Recursion is another form of repetition.
            </p>

            <table class="content-table">
                <thead>
                    <tr>
                        <th>Part</th>
                        <th>Purpose</th>
                        <th>Example</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Base case</td>
                        <td>Stops the recursion</td>
                        <td><code>if (n == 0)</code></td>
                    </tr>
                    <tr>
                        <td>Recursive call</td>
                        <td>Repeats the task on a smaller version of the problem</td>
                        <td><code>countDown(n - 1)</code></td>
                    </tr>
                </tbody>
            </table>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">public static void countDown(int n) {
    if (n == 0) {                      <span style="color:#6B7280;">// base case</span>
        System.out.println("Go!");
    } else {
        System.out.println(n);
        countDown(n - 1);              <span style="color:#6B7280;">// recursive call</span>
    }
}

countDown(3);
<span style="color:#6B7280;">// prints:</span>
<span style="color:#6B7280;">// 3</span>
<span style="color:#6B7280;">// 2</span>
<span style="color:#6B7280;">// 1</span>
<span style="color:#6B7280;">// Go!</span></pre>
            </div>

            <p>
                Each recursive call must move toward the base case. Here, <code>n</code> gets smaller each time until it reaches <code>0</code>.
            </p>

            <div class="tip-box">
                <h3>⚠️ Watch Out</h3>
                <p>
                    A recursive method with no reachable base case never stops. Java eventually ends the program with a <code>StackOverflowError</code>.
                </p>
            </div>

            <h3>Every Call Has Its Own Variables</h3>

            <p>
                Each recursive call has its own set of local variables, including the parameters. The parameter values capture the progress of a recursive process, much as loop control variable values capture the progress of a loop.
            </p>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">public static int factorial(int n) {
    if (n == 1) {
        return 1;                      <span style="color:#6B7280;">// base case</span>
    }
    return n * factorial(n - 1);       <span style="color:#6B7280;">// recursive call</span>
}

System.out.println(factorial(4));      <span style="color:#6B7280;">// prints 24</span></pre>
            </div>

            <p>
                To trace it, follow the calls down to the base case, then follow the returned values back up:
            </p>

            <table class="content-table">
                <thead>
                    <tr>
                        <th>Call</th>
                        <th>Waiting For</th>
                        <th>Returns</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td><code>factorial(4)</code></td>
                        <td><code>4 * factorial(3)</code></td>
                        <td><code>24</code></td>
                    </tr>
                    <tr>
                        <td><code>factorial(3)</code></td>
                        <td><code>3 * factorial(2)</code></td>
                        <td><code>6</code></td>
                    </tr>
                    <tr>
                        <td><code>factorial(2)</code></td>
                        <td><code>2 * factorial(1)</code></td>
                        <td><code>2</code></td>
                    </tr>
                    <tr>
                        <td><code>factorial(1)</code></td>
                        <td>Nothing (base case)</td>
                        <td><code>1</code></td>
                    </tr>
                </tbody>
            </table>

            <p>
                The call to <code>factorial(1)</code> returns first. That value lets <code>factorial(2)</code> finish, which lets <code>factorial(3)</code> finish, and so on back up. Each call has its own <code>n</code>, so the four values of <code>n</code> do not interfere with each other.
            </p>

            <h3>Code Before and After the Call</h3>

            <p>
                Where a statement sits relative to the recursive call changes the result. This method prints <em>before</em> the call:
            </p>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">public static void showBefore(int n) {
    if (n &gt; 0) {
        System.out.print(n + " ");
        showBefore(n - 1);
    }
}
<span style="color:#6B7280;">// showBefore(3) prints: 3 2 1</span></pre>
            </div>

            <p>
                This version prints <em>after</em> the call, so the printing happens as the calls finish, in reverse order:
            </p>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">public static void showAfter(int n) {
    if (n &gt; 0) {
        showAfter(n - 1);
        System.out.print(n + " ");
    }
}
<span style="color:#6B7280;">// showAfter(3) prints: 1 2 3</span></pre>
            </div>

            <h3>Recursion That Returns Values</h3>

            <p>
                Many recursive methods build their answer from the result of the smaller call. This one adds up the digits of a number. The <code>%</code> operator gives the last digit and <code>/</code> removes it.
            </p>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">public static int sumDigits(int n) {
    if (n &lt; 10) {
        return n;                          <span style="color:#6B7280;">// base case: one digit</span>
    }
    return n % 10 + sumDigits(n / 10);     <span style="color:#6B7280;">// last digit + the rest</span>
}

System.out.println(sumDigits(472));        <span style="color:#6B7280;">// prints 13  (2 + 7 + 4)</span></pre>
            </div>

            <p>
                Recursion also works on Strings. This method reverses one:
            </p>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">public static String reverse(String s) {
    if (s.length() &lt;= 1) {
        return s;                                      <span style="color:#6B7280;">// base case</span>
    }
    return reverse(s.substring(1)) + s.charAt(0);
}

System.out.println(reverse("abc"));        <span style="color:#6B7280;">// prints cba</span></pre>
            </div>

            <p>
                Tracing <code>reverse("abc")</code>: it becomes <code>reverse("bc") + "a"</code>, then <code>(reverse("c") + "b") + "a"</code>, and <code>reverse("c")</code> returns <code>"c"</code>, so the result is <code>"c" + "b" + "a"</code>, which is <code>"cba"</code>.
            </p>

            <h3>Recursion and Iteration</h3>

            <p>
                Any recursive solution can be replicated through the use of an iterative approach, and vice versa. Here is the iterative version of <code>factorial</code>:
            </p>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">public static int factorialLoop(int n) {
    int result = 1;
    for (int i = 2; i &lt;= n; i++) {
        result *= i;
    }
    return result;
}

System.out.println(factorialLoop(4));      <span style="color:#6B7280;">// prints 24</span></pre>
            </div>

            <table class="content-table">
                <thead>
                    <tr>
                        <th></th>
                        <th>Recursive</th>
                        <th>Iterative</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Repeats by</td>
                        <td>A method calling itself</td>
                        <td>A loop</td>
                    </tr>
                    <tr>
                        <td>Stops when</td>
                        <td>The base case is reached</td>
                        <td>The loop condition is false</td>
                    </tr>
                    <tr>
                        <td>Progress is tracked by</td>
                        <td>Parameter values in each call</td>
                        <td>The loop control variable</td>
                    </tr>
                    <tr>
                        <td>Result for the same input</td>
                        <td>Same</td>
                        <td>Same</td>
                    </tr>
                </tbody>
            </table>

            <div class="tip-box">
                <h3>⭐ Starr Tip</h3>
                <p>
                    To trace recursion on paper, write each call on its own line, indent as the calls go deeper, then work back up from the base case. Do not skip the return values on the way up.
                </p>
            </div>

            <h3>Check Your Understanding</h3>

            <p>Choose or write your answer, then open it to check.</p>

            <p><strong>1. What does <code>total(4)</code> return?</strong></p>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">public static int total(int n) {
    if (n == 0) {
        return 0;
    }
    return n + total(n - 1);
}</pre>
            </div>

            <ul>
                <li>(A) <code>4</code></li>
                <li>(B) <code>6</code></li>
                <li>(C) <code>10</code></li>
                <li>(D) <code>24</code></li>
            </ul>

            <div class="faq-list">
                <details class="faq-item">
                    <summary>Show answer to question 1</summary>
                    <p>C. <code>total(4)</code> is <code>4 + total(3)</code>, which is <code>4 + 3 + total(2)</code>, and so on down to the base case: <code>4 + 3 + 2 + 1 + 0 = 10</code>.</p>
                </details>
            </div>

            <p><strong>2. What is printed by the call <code>show(2)</code>?</strong></p>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">public static void show(int n) {
    if (n &gt; 0) {
        System.out.print(n + " ");
        show(n - 1);
        System.out.print(n + " ");
    }
}</pre>
            </div>

            <ul>
                <li>(A) <code>2 1</code></li>
                <li>(B) <code>2 1 1 2</code></li>
                <li>(C) <code>1 2 2 1</code></li>
                <li>(D) <code>2 2 1 1</code></li>
            </ul>

            <div class="faq-list">
                <details class="faq-item">
                    <summary>Show answer to question 2</summary>
                    <p>B. <code>show(2)</code> prints <code>2</code>, calls <code>show(1)</code>, which prints <code>1</code> and calls <code>show(0)</code> (the base case, with no output). Then <code>show(1)</code> prints <code>1</code> again, and finally <code>show(2)</code> prints <code>2</code>. The output is <code>2 1 1 2</code>.</p>
                </details>
            </div>

            <p><strong>3. What does a base case do, and what can happen if a recursive method has no reachable base case?</strong></p>

            <div class="faq-list">
                <details class="faq-item">
                    <summary>Show answer to question 3</summary>
                    <p>The base case halts the recursion, so the method finishes without making another recursive call. Without a reachable base case, the method keeps calling itself and the program ends with a <code>StackOverflowError</code>.</p>
                </details>
            </div>

            <p><strong>4. In a recursive method, do the calls share one copy of the parameter, or does each call have its own? Why does it matter?</strong></p>

            <div class="faq-list">
                <details class="faq-item">
                    <summary>Show answer to question 4</summary>
                    <p>Each recursive call has its own set of local variables, including the parameter. This lets each call keep its own progress, such as a smaller value of <code>n</code>, without changing the values held by calls that are still waiting.</p>
                </details>
            </div>

            <div class="tip-box">
                <h3>📘 Lesson Summary</h3>
                <p>
                    A recursive method calls itself and has at least one base case and at least one recursive call. Each call has its own local variables, and the parameter values show the progress of the recursion. Any recursive solution can be written iteratively and vice versa. Writing recursive code is outside the scope of the course, but tracing it is the skill to practice.
                </p>
            </div>

        </section>

        <section id="questions" class="lesson-section">

            <h2>Frequently Starred Questions</h2>

            <div class="faq-list">
                <details class="faq-item">
                    <summary>Will I have to write a recursive method?</summary>
                    <p>No. Writing recursive code is outside the scope of the course and exam. You need to be able to determine the result of calling one.</p>
                </details>
                <details class="faq-item">
                    <summary>How do I trace a recursive method?</summary>
                    <p>Follow the calls down until you reach the base case, then work back up, filling in each return value.</p>
                </details>
                <details class="faq-item">
                    <summary>Where does the base case go?</summary>
                    <p>Usually at the top of the method, as an <code>if</code> that returns or ends the method before any recursive call.</p>
                </details>
                <details class="faq-item">
                    <summary>Is recursion better than a loop?</summary>
                    <p>Neither is always better. Any recursive solution can be replicated with a loop and vice versa, so they can produce the same result.</p>
                </details>
            </div>

        </section>

        <section id="misconceptions" class="lesson-section">

            <h2>Common Starrfalls</h2>

            <h3>"All the calls share the same n"</h3>

            <p>
                Each call has its own copy of its parameters and local variables.
            </p>

            <h3>"The recursive call ends the method"</h3>

            <p>
                Code after the recursive call still runs when the call returns, as in the print-after example.
            </p>

            <h3>"A base case is optional"</h3>

            <p>
                Every recursive method needs one, or the calls never stop.
            </p>

            <h3>"Recursion is a completely different kind of problem solving"</h3>

            <p>
                It is another form of repetition. Anything recursion does, a loop can do.
            </p>

            <div class="tip-box">
                <h3>⚠️ Watch Out</h3>
                <p>
                    When you trace a method that returns a value, do not stop at the base case. The returned values must be combined on the way back up.
                </p>
            </div>

        </section>

        <section id="ask-online" class="lesson-section">

            <h2>Starr Online</h2>

            <p>Want more practice? Try asking Starr:</p>

            <ul>
                <li>"Give me a recursive method and have me trace it call by call."</li>
                <li>"Show me the same task written recursively and with a loop."</li>
                <li>"Quiz me on what gets printed before and after a recursive call."</li>
            </ul>

            <div class="tip-box">
                <h3>🤖 Think About It</h3>
                <p>
                    Two mirrors facing each other show a reflection of a reflection of a reflection. What would the base case be if the reflections had to stop?
                </p>
            </div>

        </section>
    `,

    "4.17 Recursive Searching and Sorting": `

        <section id="content" class="lesson-section">

            <h2>Recursive Searching and Sorting</h2>

            <p>
                In Lesson 4.16, you learned how recursive methods work. In this lesson, you will see recursion at work on data: traversing Strings, arrays and <code>ArrayList</code> objects, searching a sorted collection with <strong>binary search</strong>, and sorting with <strong>merge sort</strong>. As in the last lesson, the goal is to trace what the code does and determine the result.
            </p>

            <h3>Learning Objectives</h3>

            <p>By the end of this lesson, you should be able to:</p>

            <table class="content-table">
                <thead>
                    <tr>
                        <th>Objective</th>
                        <th>What You Should Be Able to Do</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>4.17.A</td>
                        <td>Determine the result of running recursive algorithms that use Strings or collections.</td>
                    </tr>
                    <tr>
                        <td>4.17.B</td>
                        <td>Determine the result of each iteration of a binary search algorithm used to search for information in a collection.</td>
                    </tr>
                    <tr>
                        <td>4.17.C</td>
                        <td>Determine the result of each iteration of the merge sort algorithm when it is used to sort a collection.</td>
                    </tr>
                </tbody>
            </table>

            <div class="vocab-box">
                <span class="vocab-label">Vocabulary</span>
                <p><span class="vocab-term">Binary search:</span> a search algorithm that starts at the middle of a sorted array or <code>ArrayList</code> and eliminates half of it in each recursive call, until the desired value is found or all elements have been eliminated.</p>
            </div>

            <div class="vocab-box">
                <span class="vocab-label">Vocabulary</span>
                <p><span class="vocab-term">Merge sort:</span> a recursive sorting algorithm, used to sort the elements in an array or <code>ArrayList</code>, that repeatedly divides the collection into smaller subarrays until each subarray is one element, then recursively merges the sorted subarrays back together in sorted order.</p>
            </div>

            <h3>Recursion on Strings, Arrays and ArrayLists</h3>

            <p>
                Recursion can be used to traverse <code>String</code> objects, arrays and <code>ArrayList</code> objects. The usual pattern is to handle one element, then make a recursive call on the rest. For an array or <code>ArrayList</code>, an extra parameter often tracks the current index. The base case is reaching the end. For a <code>String</code>, <code>substring</code> produces the rest.
            </p>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">public static int sumArray(int[] arr, int i) {
    if (i == arr.length) {
        return 0;                              <span style="color:#6B7280;">// base case: past the end</span>
    }
    return arr[i] + sumArray(arr, i + 1);      <span style="color:#6B7280;">// this element + the rest</span>
}

int[] nums = {2, 4, 6};
System.out.println(sumArray(nums, 0));         <span style="color:#6B7280;">// prints 12</span></pre>
            </div>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">public static int countChar(String s, String ch) {
    if (s.length() == 0) {
        return 0;                              <span style="color:#6B7280;">// base case: empty String</span>
    }
    if (s.substring(0, 1).equals(ch)) {
        return 1 + countChar(s.substring(1), ch);
    }
    return countChar(s.substring(1), ch);
}

System.out.println(countChar("banana", "a"));  <span style="color:#6B7280;">// prints 3</span></pre>
            </div>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">public static int sumList(ArrayList&lt;Integer&gt; list, int i) {
    if (i == list.size()) {
        return 0;
    }
    return list.get(i) + sumList(list, i + 1);
}

ArrayList&lt;Integer&gt; values = new ArrayList&lt;Integer&gt;();
values.add(3);
values.add(1);
values.add(4);
System.out.println(sumList(values, 0));        <span style="color:#6B7280;">// prints 8</span></pre>
            </div>

            <div class="tip-box">
                <h3>⚠️ Watch Out</h3>
                <p>
                    If the index never reaches the end, or the String never gets shorter, the base case is never reached. Each recursive call must make progress toward it.
                </p>
            </div>

            <h3>Binary Search</h3>

            <p>
                Binary search is much faster than linear search, but the data <strong>must be in sorted order</strong>. It starts at the middle element. If that element is the target, the search is done. If the target is larger, the lower half is eliminated. If the target is smaller, the upper half is eliminated. This repeats on the remaining half until the value is found or no elements are left.
            </p>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">public static int binarySearch(int[] arr, int target, int low, int high) {
    if (low &gt; high) {
        return -1;                        <span style="color:#6B7280;">// base case: nothing left</span>
    }
    int mid = (low + high) / 2;
    if (arr[mid] == target) {
        return mid;                       <span style="color:#6B7280;">// base case: found it</span>
    } else if (arr[mid] &lt; target) {
        return binarySearch(arr, target, mid + 1, high);   <span style="color:#6B7280;">// search upper half</span>
    } else {
        return binarySearch(arr, target, low, mid - 1);    <span style="color:#6B7280;">// search lower half</span>
    }
}</pre>
            </div>

            <p>
                The examples search this sorted array. The first call is <code>binarySearch(data, target, 0, 9)</code>.
            </p>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">int[] data = {2, 5, 8, 12, 16, 23, 38, 56, 72, 91};</pre>
            </div>

            <table class="content-table">
                <thead>
                    <tr>
                        <th>Index</th>
                        <th>0</th>
                        <th>1</th>
                        <th>2</th>
                        <th>3</th>
                        <th>4</th>
                        <th>5</th>
                        <th>6</th>
                        <th>7</th>
                        <th>8</th>
                        <th>9</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Value</td>
                        <td>2</td>
                        <td>5</td>
                        <td>8</td>
                        <td>12</td>
                        <td>16</td>
                        <td>23</td>
                        <td>38</td>
                        <td>56</td>
                        <td>72</td>
                        <td>91</td>
                    </tr>
                </tbody>
            </table>

            <p>
                <strong>Searching for 23</strong> (found):
            </p>

            <table class="content-table">
                <thead>
                    <tr>
                        <th>Call</th>
                        <th>low</th>
                        <th>high</th>
                        <th>mid</th>
                        <th>arr[mid]</th>
                        <th>What Happens</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>1</td>
                        <td>0</td>
                        <td>9</td>
                        <td>4</td>
                        <td>16</td>
                        <td><code>16 &lt; 23</code>, so search the upper half</td>
                    </tr>
                    <tr>
                        <td>2</td>
                        <td>5</td>
                        <td>9</td>
                        <td>7</td>
                        <td>56</td>
                        <td><code>56 &gt; 23</code>, so search the lower half</td>
                    </tr>
                    <tr>
                        <td>3</td>
                        <td>5</td>
                        <td>6</td>
                        <td>5</td>
                        <td>23</td>
                        <td>Found, returns index <code>5</code></td>
                    </tr>
                </tbody>
            </table>

            <p>
                <strong>Searching for 10</strong> (not in the array):
            </p>

            <table class="content-table">
                <thead>
                    <tr>
                        <th>Call</th>
                        <th>low</th>
                        <th>high</th>
                        <th>mid</th>
                        <th>arr[mid]</th>
                        <th>What Happens</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>1</td>
                        <td>0</td>
                        <td>9</td>
                        <td>4</td>
                        <td>16</td>
                        <td><code>16 &gt; 10</code>, so search the lower half</td>
                    </tr>
                    <tr>
                        <td>2</td>
                        <td>0</td>
                        <td>3</td>
                        <td>1</td>
                        <td>5</td>
                        <td><code>5 &lt; 10</code>, so search the upper half</td>
                    </tr>
                    <tr>
                        <td>3</td>
                        <td>2</td>
                        <td>3</td>
                        <td>2</td>
                        <td>8</td>
                        <td><code>8 &lt; 10</code>, so search the upper half</td>
                    </tr>
                    <tr>
                        <td>4</td>
                        <td>3</td>
                        <td>3</td>
                        <td>3</td>
                        <td>12</td>
                        <td><code>12 &gt; 10</code>, so search the lower half</td>
                    </tr>
                    <tr>
                        <td>5</td>
                        <td>3</td>
                        <td>2</td>
                        <td></td>
                        <td></td>
                        <td><code>low &gt; high</code>, so returns <code>-1</code></td>
                    </tr>
                </tbody>
            </table>

            <div class="tip-box">
                <h3>🚫 Exclusion Statement</h3>
                <p>
                    Search algorithms other than linear and binary search are outside the scope of the AP Computer Science A course and exam.
                </p>
            </div>

            <p>
                Binary search can be written either iteratively or recursively. This iterative version follows exactly the same steps, with a loop in place of the recursive calls:
            </p>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">public static int binarySearchLoop(int[] arr, int target) {
    int low = 0;
    int high = arr.length - 1;
    while (low &lt;= high) {
        int mid = (low + high) / 2;
        if (arr[mid] == target) {
            return mid;
        } else if (arr[mid] &lt; target) {
            low = mid + 1;
        } else {
            high = mid - 1;
        }
    }
    return -1;
}</pre>
            </div>

            <h3>Binary Search vs. Linear Search</h3>

            <p>
                Binary search is typically more efficient than linear search, because every step eliminates half of the remaining elements. Searching a sorted array of 1,000,000 elements takes at most about 20 comparisons, while a linear search could need all 1,000,000.
            </p>

            <table class="content-table">
                <thead>
                    <tr>
                        <th></th>
                        <th>Linear Search</th>
                        <th>Binary Search</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Needs sorted data?</td>
                        <td>No</td>
                        <td>Yes</td>
                    </tr>
                    <tr>
                        <td>Each step</td>
                        <td>Checks the next element</td>
                        <td>Checks the middle element and eliminates half</td>
                    </tr>
                    <tr>
                        <td>Efficiency</td>
                        <td>Could check every element</td>
                        <td>Typically much more efficient</td>
                    </tr>
                    <tr>
                        <td>Can be written</td>
                        <td>Iteratively</td>
                        <td>Iteratively or recursively</td>
                    </tr>
                </tbody>
            </table>

            <h3>Merge Sort</h3>

            <p>
                Merge sort is a recursive sorting algorithm for an array or <code>ArrayList</code>. It works in two phases. First, it repeatedly <strong>divides</strong> the collection in two until every piece has just one element, and a single element is already sorted. Second, it recursively <strong>merges</strong> the sorted pieces back together, in sorted order, to form the final sorted collection.
            </p>

            <p>
                Here is merge sort on the array <code>{6, 3, 8, 2, 5, 7}</code>. Notice that the halves are divided, and then merged back, in a specific order:
            </p>

            <table class="content-table">
                <thead>
                    <tr>
                        <th>Phase</th>
                        <th>Result</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Divide</td>
                        <td><code>[6, 3, 8, 2, 5, 7]</code> splits into <code>[6, 3, 8]</code> and <code>[2, 5, 7]</code></td>
                    </tr>
                    <tr>
                        <td>Divide</td>
                        <td><code>[6, 3, 8]</code> splits into <code>[6]</code> and <code>[3, 8]</code></td>
                    </tr>
                    <tr>
                        <td>Divide</td>
                        <td><code>[3, 8]</code> splits into <code>[3]</code> and <code>[8]</code></td>
                    </tr>
                    <tr>
                        <td>Merge</td>
                        <td><code>[3]</code> and <code>[8]</code> merge into <code>[3, 8]</code></td>
                    </tr>
                    <tr>
                        <td>Merge</td>
                        <td><code>[6]</code> and <code>[3, 8]</code> merge into <code>[3, 6, 8]</code></td>
                    </tr>
                    <tr>
                        <td>Divide</td>
                        <td><code>[2, 5, 7]</code> splits into <code>[2]</code> and <code>[5, 7]</code>, and <code>[5, 7]</code> splits into <code>[5]</code> and <code>[7]</code></td>
                    </tr>
                    <tr>
                        <td>Merge</td>
                        <td><code>[5]</code> and <code>[7]</code> merge into <code>[5, 7]</code>, then <code>[2]</code> and <code>[5, 7]</code> merge into <code>[2, 5, 7]</code></td>
                    </tr>
                    <tr>
                        <td>Merge</td>
                        <td><code>[3, 6, 8]</code> and <code>[2, 5, 7]</code> merge into <code>[2, 3, 5, 6, 7, 8]</code></td>
                    </tr>
                </tbody>
            </table>

            <p>
                Merging two sorted pieces is simple. Compare the front elements of the two pieces, take the smaller one, and repeat. When one piece runs out, copy over what is left of the other. Merging <code>[3, 6, 8]</code> with <code>[2, 5, 7]</code> takes <code>2</code>, <code>3</code>, <code>5</code>, <code>6</code>, <code>7</code>, and then the leftover <code>8</code>.
            </p>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">public static int[] mergeSort(int[] arr) {
    if (arr.length &lt;= 1) {
        return arr;                                        <span style="color:#6B7280;">// base case</span>
    }
    int mid = arr.length / 2;
    int[] left = mergeSort(Arrays.copyOfRange(arr, 0, mid));
    int[] right = mergeSort(Arrays.copyOfRange(arr, mid, arr.length));
    return merge(left, right);
}

public static int[] merge(int[] a, int[] b) {
    int[] result = new int[a.length + b.length];
    int i = 0;
    int j = 0;
    int k = 0;
    while (i &lt; a.length &amp;&amp; j &lt; b.length) {
        if (a[i] &lt;= b[j]) {
            result[k++] = a[i++];
        } else {
            result[k++] = b[j++];
        }
    }
    while (i &lt; a.length) {
        result[k++] = a[i++];
    }
    while (j &lt; b.length) {
        result[k++] = b[j++];
    }
    return result;
}</pre>
            </div>

            <div class="tip-box">
                <h3>🚫 Exclusion Statement</h3>
                <p>
                    Sorting algorithms other than selection, insertion, and merge sort are outside the scope of the AP Computer Science A course and exam.
                </p>
            </div>

            <div class="tip-box">
                <h3>⭐ Starr Tip</h3>
                <p>
                    For merge sort, think "split, split, split, then merge, merge, merge." On a trace, finish dividing the left piece and merge it before you move to the right piece.
                </p>
            </div>

            <h3>Check Your Understanding</h3>

            <p>Choose or write your answer, then open it to check.</p>

            <p><strong>1. A binary search looks for <code>11</code> in the sorted array shown. Which indexes does it check, in order?</strong></p>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">int[] a = {1, 3, 5, 7, 9, 11, 13};</pre>
            </div>

            <ul>
                <li>(A) <code>3</code>, then <code>5</code></li>
                <li>(B) <code>3</code>, then <code>4</code>, then <code>5</code></li>
                <li>(C) <code>0</code>, then <code>1</code>, then <code>5</code></li>
                <li>(D) <code>6</code>, then <code>5</code></li>
            </ul>

            <div class="faq-list">
                <details class="faq-item">
                    <summary>Show answer to question 1</summary>
                    <p>A. The first middle index is <code>(0 + 6) / 2 = 3</code>, which holds <code>7</code>. Since <code>7 &lt; 11</code>, the search moves to indexes <code>4</code> to <code>6</code>. The middle is <code>(4 + 6) / 2 = 5</code>, which holds <code>11</code>, so the search ends and returns <code>5</code>.</p>
                </details>
            </div>

            <p><strong>2. What does <code>dup("ab")</code> return?</strong></p>

            <div style="background:#0F172A; border-radius:14px; padding:24px 30px; margin:22px 0 16px; max-width:900px; overflow-x:auto; box-shadow:0 8px 20px rgba(0,0,0,.18);">
                <pre style="margin:0; font-family:'Courier New', monospace; font-size:16px; line-height:2; color:#E5E7EB; white-space:pre;">public static String dup(String s) {
    if (s.length() == 0) {
        return "";
    }
    return s.charAt(0) + "" + s.charAt(0) + dup(s.substring(1));
}</pre>
            </div>

            <ul>
                <li>(A) <code>"ab"</code></li>
                <li>(B) <code>"aabb"</code></li>
                <li>(C) <code>"abab"</code></li>
                <li>(D) <code>"bbaa"</code></li>
            </ul>

            <div class="faq-list">
                <details class="faq-item">
                    <summary>Show answer to question 2</summary>
                    <p>B. <code>dup("ab")</code> returns <code>"a" + "a" + dup("b")</code>. That is <code>"aa" + "bb" + dup("")</code>, and <code>dup("")</code> returns the empty String, so the result is <code>"aabb"</code>.</p>
                </details>
            </div>

            <p><strong>3. Why must the data be sorted before a binary search is used?</strong></p>

            <div class="faq-list">
                <details class="faq-item">
                    <summary>Show answer to question 3</summary>
                    <p>Binary search decides which half to eliminate by comparing the target with the middle element. That only makes sense if the elements are in order, because then everything on one side of the middle is known to be smaller and everything on the other side is known to be larger.</p>
                </details>
            </div>

            <p><strong>4. Describe the two phases of merge sort.</strong></p>

            <div class="faq-list">
                <details class="faq-item">
                    <summary>Show answer to question 4</summary>
                    <p>First, the collection is repeatedly divided into smaller subarrays until each subarray has one element. Second, the sorted subarrays are recursively merged back together in sorted order to form the final sorted collection.</p>
                </details>
            </div>

            <div class="tip-box">
                <h3>📘 Lesson Summary</h3>
                <p>
                    Recursion can traverse Strings, arrays and <code>ArrayList</code> objects. Binary search requires sorted data and eliminates half of the remaining elements at each step, so it is typically more efficient than linear search, and it can be written iteratively or recursively. Merge sort recursively divides a collection down to single elements and merges the sorted pieces back together.
                </p>
            </div>

        </section>

        <section id="questions" class="lesson-section">

            <h2>Frequently Starred Questions</h2>

            <div class="faq-list">
                <details class="faq-item">
                    <summary>How do I find the middle in a binary search?</summary>
                    <p>Compute <code>(low + high) / 2</code> using integer division, so the result is rounded down.</p>
                </details>
                <details class="faq-item">
                    <summary>What if the target is not in the array?</summary>
                    <p>The range keeps shrinking until <code>low</code> is greater than <code>high</code>. Then no elements are left, and the search reports that the value was not found.</p>
                </details>
                <details class="faq-item">
                    <summary>Is binary search always faster than linear search?</summary>
                    <p>It is typically more efficient, but it only works on sorted data.</p>
                </details>
                <details class="faq-item">
                    <summary>Which sorting algorithms do I need to know?</summary>
                    <p>Selection sort, insertion sort and merge sort. Other sorting algorithms are outside the scope of the course.</p>
                </details>
                <details class="faq-item">
                    <summary>Which search algorithms do I need to know?</summary>
                    <p>Linear search and binary search. Other search algorithms are outside the scope of the course.</p>
                </details>
            </div>

        </section>

        <section id="misconceptions" class="lesson-section">

            <h2>Common Starrfalls</h2>

            <h3>"Binary search works on any array"</h3>

            <p>
                The data must be in sorted order.
            </p>

            <h3>"Binary search checks the elements from left to right"</h3>

            <p>
                It starts in the middle and jumps to the middle of whichever half remains.
            </p>

            <h3>"Merge sort sorts the pieces while dividing"</h3>

            <p>
                The dividing phase only splits. The sorting happens while the pieces are merged back together.
            </p>

            <h3>"Merge sort is a loop, not recursion"</h3>

            <p>
                Merge sort is recursive. The method calls itself on each half before merging.
            </p>

            <div class="tip-box">
                <h3>⚠️ Watch Out</h3>
                <p>
                    When tracing binary search, update only one boundary per step: <code>low = mid + 1</code> or <code>high = mid - 1</code>. Always recompute <code>mid</code> from the new range.
                </p>
            </div>

        </section>

        <section id="ask-online" class="lesson-section">

            <h2>Starr Online</h2>

            <p>Want more practice? Try asking Starr:</p>

            <ul>
                <li>"Give me a sorted array and a target, and have me trace binary search."</li>
                <li>"Walk me through merge sort on a short array, one step at a time."</li>
                <li>"Quiz me on the difference between binary and linear search."</li>
            </ul>

            <div class="tip-box">
                <h3>🤖 Think About It</h3>
                <p>
                    Guessing a number from 1 to 100, where each guess is answered with "higher" or "lower": what is your best first guess, and why?
                </p>
            </div>

        </section>
    `

};