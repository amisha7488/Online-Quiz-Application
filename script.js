// ===== DOM ELEMENTS (THIS WAS MISSING) =====
const setup = document.getElementById("setup");
const quiz = document.getElementById("quiz");
const result = document.getElementById("result");

const category = document.getElementById("category");
const difficulty = document.getElementById("difficulty");

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const timerEl = document.getElementById("timer");
const progressEl = document.getElementById("progress");

// ===== QUIZ DATA =====
const data = {

    // ================= WEB DEVELOPMENT =================
    web: {
        easy: [
            { q: "HTML stands for?", a: "Hyper Text Markup Language", o: ["High Text ML", "Hyper Text Markup Language", "None", "Tool"] },
            { q: "Which tag is used for line break?", a: "<br>", o: ["<lb>", "<break>", "<br>", "<line>"] },
            { q: "CSS is used for?", a: "Styling web pages", o: ["Logic", "Database", "Styling web pages", "Server"] },
            { q: "Which tag creates a hyperlink?", a: "<a>", o: ["<link>", "<href>", "<a>", "<url>"] },
            { q: "Which attribute is used for image source?", a: "src", o: ["href", "src", "alt", "path"] },
            { q: "HTML files have extension?", a: ".html", o: [".ht", ".html", ".css", ".js"] },
            { q: "Which tag is root of HTML?", a: "<html>", o: ["<head>", "<body>", "<root>", "<html>"] },
            { q: "Which tag is used for list items?", a: "<li>", o: ["<ul>", "<ol>", "<li>", "<list>"] },
            { q: "Which tag defines table row?", a: "<tr>", o: ["<td>", "<th>", "<tr>", "<table>"] },
            { q: "Which tag is used for headings?", a: "<h1> to <h6>", o: ["<p>", "<head>", "<h1> to <h6>", "<title>"] }
        ],

        medium: [
            { q: "Which HTTP method updates data?", a: "PUT", o: ["GET", "POST", "PUT", "FETCH"] },
            { q: "Status code for Not Found?", a: "404", o: ["200", "401", "404", "500"] },
            { q: "Which CSS property controls text size?", a: "font-size", o: ["text-style", "font", "font-size", "size"] },
            { q: "Which tag loads external CSS?", a: "<link>", o: ["<css>", "<style>", "<link>", "<script>"] },
            { q: "Which HTTP status means success?", a: "200", o: ["201", "200", "401", "500"] },
            { q: "What does REST stand for?", a: "Representational State Transfer", o: ["Remote State", "Request Transfer", "Representational State Transfer", "Response System"] },
            { q: "Which layout model uses rows & columns?", a: "Grid", o: ["Flexbox", "Float", "Grid", "Block"] },
            { q: "Which attribute opens link in new tab?", a: "_blank", o: ["_new", "_tab", "_blank", "_self"] },
            { q: "Which tag is semantic?", a: "<article>", o: ["<div>", "<span>", "<article>", "<b>"] },
            { q: "Which method removes cache issue?", a: "Hard refresh", o: ["Reload", "Clear cookies", "Hard refresh", "Restart"] }
        ],

        hard: [
            { q: "What is CORS?", a: "Security policy", o: ["Framework", "Security policy", "Library", "Protocol"] },
            { q: "Which status code is Forbidden?", a: "403", o: ["401", "403", "404", "500"] },
            { q: "Which is client-side rendering?", a: "React", o: ["PHP", "Node", "React", "MySQL"] },
            { q: "What is CSP?", a: "Content Security Policy", o: ["Cookie Policy", "Content Security Policy", "Cache Storage", "Client Script"] },
            { q: "What is SEO?", a: "Search Engine Optimization", o: ["Server Optimization", "Search Engine Optimization", "Site Extension", "Secure Option"] },
            { q: "Which protocol secures HTTP?", a: "HTTPS", o: ["FTP", "HTTP", "HTTPS", "TCP"] },
            { q: "What is lazy loading?", a: "Load on demand", o: ["Load first", "Cache data", "Load on demand", "Preload"] },
            { q: "Which API allows browser storage?", a: "LocalStorage", o: ["Session", "Cookie", "LocalStorage", "Cache"] },
            { q: "Which header controls CORS?", a: "Access-Control-Allow-Origin", o: ["Allow-Origin", "CORS-Allow", "Access-Control-Allow-Origin", "Cross-Origin"] },
            { q: "Which attack injects scripts?", a: "XSS", o: ["CSRF", "SQL Injection", "XSS", "DDoS"] }
        ]
    },

    // ================= SOFTWARE TESTING =================
    testing: {
        easy: [
            { q: "What is software testing?", a: "Finding defects", o: ["Coding", "Finding defects", "Designing", "Deployment"] },
            { q: "Unit testing tests?", a: "Individual components", o: ["System", "Modules", "Individual components", "UI"] },
            { q: "Selenium is used for?", a: "Automation testing", o: ["API", "Automation testing", "DB", "Security"] },
            { q: "Manual testing is?", a: "Human performed testing", o: ["Automated", "Scripted", "Human performed testing", "AI testing"] },
            { q: "Test case contains?", a: "Steps and expected result", o: ["Code", "Design", "Steps and expected result", "Logs"] },
            { q: "Bug is also called?", a: "Defect", o: ["Error", "Issue", "Defect", "Mistake"] },
            { q: "Which testing is before release?", a: "UAT", o: ["Unit", "Integration", "UAT", "Smoke"] },
            { q: "Regression testing means?", a: "Re-testing after changes", o: ["New testing", "Load testing", "Re-testing after changes", "Unit"] },
            { q: "Which is non-functional?", a: "Performance", o: ["Unit", "Integration", "Performance", "Smoke"] },
            { q: "Test plan defines?", a: "Testing strategy", o: ["Code", "Testing strategy", "UI", "Database"] }
        ],

        medium: [
            { q: "Black box testing focuses on?", a: "Functionality", o: ["Code", "Logic", "Functionality", "Design"] },
            { q: "White box testing focuses on?", a: "Code structure", o: ["UI", "Functionality", "Code structure", "Performance"] },
            { q: "Smoke testing is?", a: "Build verification", o: ["Deep testing", "Regression", "Build verification", "UI testing"] },
            { q: "Which testing checks interaction?", a: "Integration", o: ["Unit", "System", "Integration", "UAT"] },
            { q: "Test automation reduces?", a: "Manual effort", o: ["Quality", "Cost", "Manual effort", "Coverage"] },
            { q: "Which tool is for automation?", a: "Selenium", o: ["JIRA", "Postman", "Selenium", "Git"] },
            { q: "Bug life cycle starts from?", a: "New", o: ["Assigned", "Open", "New", "Closed"] },
            { q: "Test scenario is?", a: "High-level test idea", o: ["Test case", "Bug", "High-level test idea", "Script"] },
            { q: "Exploratory testing is?", a: "Unscripted testing", o: ["Planned", "Scripted", "Unscripted testing", "Automated"] },
            { q: "Which test ensures stability?", a: "Regression", o: ["Smoke", "Unit", "Regression", "Alpha"] }
        ],

        hard: [
            { q: "Which testing uses production data?", a: "Beta testing", o: ["Alpha", "Beta testing", "Smoke", "System"] },
            { q: "Which testing ensures scalability?", a: "Performance", o: ["Security", "Performance", "Regression", "UAT"] },
            { q: "Which defect is high priority low severity?", a: "Spelling on homepage", o: ["Crash", "Data loss", "Spelling on homepage", "Security issue"] },
            { q: "Which test validates failover?", a: "Reliability testing", o: ["Load", "Stress", "Reliability testing", "Smoke"] },
            { q: "What is test coverage?", a: "Extent of testing", o: ["Bug count", "Extent of testing", "Execution time", "Test plan"] },
            { q: "Which metric tracks defects?", a: "Defect density", o: ["Velocity", "Coverage", "Defect density", "Cycle time"] },
            { q: "Which testing checks recovery?", a: "Recovery testing", o: ["Stress", "Load", "Recovery testing", "UAT"] },
            { q: "Which test validates compliance?", a: "Compliance testing", o: ["System", "Security", "Compliance testing", "Smoke"] },
            { q: "Which test checks concurrency?", a: "Load testing", o: ["Smoke", "Load testing", "Unit", "Alpha"] },
            { q: "Which testing finds hidden bugs?", a: "Exploratory", o: ["Unit", "Scripted", "Exploratory", "Regression"] }
        ]
    },

    // ================= JAVASCRIPT =================
    js: {
        easy: [
            { q: "Which keyword declares variable?", a: "let", o: ["int", "define", "let", "varr"] },
            { q: "JS runs on?", a: "Browser", o: ["Server", "Compiler", "Browser", "Database"] },
            { q: "Which symbol is used for comments?", a: "//", o: ["##", "//", "<!--", "**"] },
            { q: "Which data type is true/false?", a: "Boolean", o: ["String", "Boolean", "Number", "Object"] },
            { q: "Which method prints output?", a: "console.log()", o: ["print()", "console.log()", "log()", "write()"] },
            { q: "Which keyword defines constant?", a: "const", o: ["var", "let", "const", "static"] },
            { q: "Which loop repeats fixed times?", a: "for", o: ["if", "while", "for", "switch"] },
            { q: "Which operator compares value & type?", a: "===", o: ["==", "=", "===", "!="] },
            { q: "JS file extension?", a: ".js", o: [".java", ".js", ".jsx", ".json"] },
            { q: "Which keyword exits loop?", a: "break", o: ["stop", "exit", "break", "return"] }
        ],

        medium: [
            { q: "Promise represents?", a: "Future value", o: ["Loop", "Event", "Future value", "Class"] },
            { q: "Which method parses JSON?", a: "JSON.parse()", o: ["parse()", "JSON.parse()", "toJSON()", "convert()"] },
            { q: "Which keyword handles async?", a: "async", o: ["await", "promise", "async", "then"] },
            { q: "Arrow function symbol?", a: "=>", o: ["->", "=>", "::", "**"] },
            { q: "Which array method adds element?", a: "push()", o: ["add()", "append()", "push()", "insert()"] },
            { q: "Which function runs after delay?", a: "setTimeout()", o: ["setDelay()", "timeout()", "setTimeout()", "wait()"] },
            { q: "DOM stands for?", a: "Document Object Model", o: ["Data Object", "Document Object Model", "Design Model", "Dynamic Object"] },
            { q: "Which keyword catches error?", a: "catch", o: ["error", "throw", "catch", "handle"] },
            { q: "Which scope is global?", a: "Outside function", o: ["Block", "Inside loop", "Outside function", "Class"] },
            { q: "Which method removes last item?", a: "pop()", o: ["shift()", "remove()", "pop()", "slice()"] }
        ],

        hard: [
            { q: "Closure allows?", a: "Access outer scope", o: ["Block memory", "Access outer scope", "Override class", "Stop GC"] },
            { q: "Event loop handles?", a: "Async operations", o: ["DOM", "CSS", "Async operations", "UI"] },
            { q: "Hoisting applies to?", a: "Declarations", o: ["Execution", "Values", "Declarations", "Objects"] },
            { q: "Which creates private variable?", a: "Closure", o: ["Class", "Function", "Closure", "Object"] },
            { q: "Which object handles async?", a: "Promise", o: ["Thread", "Promise", "Loop", "Callback"] },
            { q: "Which keyword pauses async?", a: "await", o: ["wait", "pause", "await", "sleep"] },
            { q: "Which API stores key-value?", a: "LocalStorage", o: ["Session", "Cookie", "LocalStorage", "Cache"] },
            { q: "Which error breaks execution?", a: "ReferenceError", o: ["SyntaxError", "ReferenceError", "Warning", "Log"] },
            { q: "Which feature avoids callback hell?", a: "Async/Await", o: ["Loops", "Promises", "Async/Await", "Closures"] },
            { q: "Which JS engine Chrome uses?", a: "V8", o: ["SpiderMonkey", "V8", "Chakra", "Nitro"] }
        ]
    }
};


let questions = [];
let index = 0;
let score = 0;
let timer = 15;
let interval;
let timeSpent = [];

// ===== START QUIZ =====
function startQuiz() {
    index = 0;
    score = 0;
    timeSpent = [];

    const cat = category.value;
    const diff = difficulty.value;

    questions = data[cat][diff];

    setup.classList.add("hidden");
    quiz.classList.remove("hidden");

    loadQuestion();
}

// ===== LOAD QUESTION =====
function loadQuestion() {
    clearInterval(interval);
    timer = 15;
    timerEl.textContent = timer;

    progressEl.textContent = `Question ${index + 1} of ${questions.length}`;
    questionEl.textContent = questions[index].q;
    optionsEl.innerHTML = "";

    questions[index].o.forEach(option => {
        const div = document.createElement("div");
        div.className = "option";
        div.textContent = option;
        div.onclick = () => answer(option);
        optionsEl.appendChild(div);
    });

    interval = setInterval(() => {
        timer--;
        timerEl.textContent = timer;

        if (timer === 0) {
            recordTime();
            nextQuestion();
        }
    }, 1000);
}

// ===== ANSWER =====
function answer(selected) {
    recordTime();
    if (selected === questions[index].a) score++;
    nextQuestion();
}

// ===== TIME TRACK =====
function recordTime() {
    timeSpent.push(15 - timer);
}

// ===== NEXT QUESTION =====
function nextQuestion() {
    clearInterval(interval);
    index++;

    if (index < questions.length) {
        loadQuestion();
    } else {
        showResult();
    }
}

// ===== RESULT =====
function showResult() {
    quiz.classList.add("hidden");
    result.classList.remove("hidden");

    result.innerHTML = `
        <h2>Result Analysis</h2>
        <p>Total Questions: ${questions.length}</p>
        <p>Correct Answers: ${score}</p>
        <p>Incorrect Answers: ${questions.length - score}</p>
        <p>Time per Question (sec): ${timeSpent.join(", ")}</p>
        <p>Performance: ${(score / questions.length) * 100}%</p>
    `;
}
