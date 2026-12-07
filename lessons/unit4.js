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
    `

};