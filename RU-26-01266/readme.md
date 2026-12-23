# Web Development Laboratory Practicals (RU100-01-00002-V2)

**Student Name:** Abhik Sarangi  
**Roll Number:** RU-26-01266  
**GitHub Profile:** [github.com/Abhik2006](https://github.com/Abhik2006)  
**Live Portfolio (Unit 5):** [https://abhik2006.github.io/RU-26-01266/Unit-5/](https://abhik2006.github.io/RU-26-01266/Unit-5/)  
**University:** Rungta International Skills University, Bhilai  
**School:** School of Computer Science and Engineering AI & ML 
**Course:** Web Development: HTML, CSS, and JavaScript  

---

## Practical 1 – Unit 1: Basic Personal Profile Webpage

### `Unit-1/index.html`
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Abhik Sarangi - Personal Profile</title>
</head>
<body>
    <!-- Main Heading with Student Name -->
    <h1>Abhik Sarangi</h1>
    <hr>

    <!-- Introductory Paragraph with Bold, Italic, and Underline Formatting -->
    <h2>About Me</h2>
    <p>
        Hello! I am <b>Abhik Sarangi</b>, a Computer Science student at 
        <i>Rungta International Skills University, Bhilai</i>. I am passionate about 
        <u>front-end web development</u>, problem-solving, and building clean, 
        accessible websites using modern web standards.
    </p>

    <!-- Ordered List of Three Educational Qualifications -->
    <h2>Educational Qualifications</h2>
    <ol>
        <li><b>B.Tech in Computer Science and Engineering (AI & ML)</b> – Rungta International Skills University, Bhilai (Pursuing)</li>
        <li><b>Higher Secondary (Class XII)</b> – JAC Board (2025)</li>
        <li><b>Secondary School (Class X)</b> – JAC Board (2023)</li>
    </ol>
</body>
</html>
```

---

## Practical 2 – Unit 2: Online Event Registration Page

### `Unit-2/index.html`
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>TechFest 2026 - Online Event Registration</title>
</head>
<body>
    <h1>TechFest 2026 – Annual College Symposium</h1>
    <p>
        Join us at the School of Computer Science and Engineering for an exciting day of 
        coding challenges, web design hackathons, and technical quizzes. Fill out the form 
        below to confirm your participation.
    </p>
    <hr>

    <form action="#" method="post">
        <p>
            <label for="fullname"><strong>Participant Name:</strong></label><br>
            <input type="text" id="fullname" name="fullname" placeholder="Enter your full name" required>
        </p>

        <p>
            <label for="email"><strong>Email Address:</strong></label><br>
            <input type="email" id="email" name="email" placeholder="example@domain.com" required>
        </p>

        <p>
            <label for="phone"><strong>Phone Number:</strong></label><br>
            <input type="tel" id="phone" name="phone" pattern="[0-9]{10}" placeholder="10-digit mobile number" required>
        </p>

        <p>
            <label for="dob"><strong>Date of Birth:</strong></label><br>
            <input type="date" id="dob" name="dob" required>
        </p>

        <p>
            <label for="category"><strong>Select Event Category:</strong></label><br>
            <select id="category" name="category" required>
                <option value="">-- Choose an Event --</option>
                <option value="web-design">Web Design Sprint</option>
                <option value="coding">Competitive Coding</option>
                <option value="quiz">IT & Tech Quiz</option>
                <option value="hackathon">24-Hour Mini Hackathon</option>
            </select>
        </p>

        <p>
            <input type="checkbox" id="terms" name="terms" required>
            <label for="terms">I agree to the event rules, terms, and conditions.</label>
        </p>

        <p>
            <button type="submit">Submit Registration</button>
            <button type="reset">Reset Form</button>
        </p>
    </form>
</body>
</html>
```

---

## Practical 3 – Unit 3: Responsive Student Information Card

### `Unit-3/index.html`
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Student Information Card - Abhik Sarangi</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <main class="page-wrapper">
        <article class="student-card">
            <div class="avatar-box">
                <img src="https://via.placeholder.com/140x140.png?text=Abhik" alt="Student Photograph">
            </div>
            <div class="info-box">
                <span class="badge">Roll No: RU-26-01266</span>
                <h2>Abhik Sarangi</h2>
                <p class="course"><strong>Course:</strong> B.Tech Computer Science & Engineering (AI & ML)</p>
                <p class="details"><strong>Semester:</strong> 1st Semester | <strong>Batch:</strong> 2026–2030</p>
                <p class="university">Rungta International Skills University, Bhilai</p>
            </div>
        </article>
    </main>
</body>
</html>
```

### `Unit-3/style.css`
```css
* {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
}

body {
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    background-color: #eef2f7;
    color: #1e293b;
}

.page-wrapper {
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 100vh;
    padding: 20px;
}

.student-card {
    display: flex;
    align-items: center;
    gap: 24px;
    background-color: #ffffff;
    border: 2px solid #cbd5e1;
    border-radius: 14px;
    padding: 28px;
    margin: 16px;
    max-width: 560px;
    width: 100%;
    box-shadow: 0 6px 18px rgba(15, 23, 42, 0.08);
    transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
}

.student-card:hover {
    transform: translateY(-6px);
    box-shadow: 0 14px 28px rgba(37, 99, 235, 0.18);
    border-color: #2563eb;
}

.avatar-box img {
    width: 130px;
    height: 130px;
    border-radius: 50%;
    border: 3px solid #2563eb;
    padding: 3px;
    object-fit: cover;
    display: block;
}

.badge {
    display: inline-block;
    background-color: #dbeafe;
    color: #1d4ed8;
    font-size: 0.8rem;
    font-weight: 700;
    padding: 4px 10px;
    border-radius: 20px;
    margin-bottom: 8px;
}

.info-box h2 {
    font-size: 1.5rem;
    margin-bottom: 8px;
    color: #0f172a;
}

.info-box p {
    font-size: 0.95rem;
    line-height: 1.5;
    margin-bottom: 4px;
}

.university {
    color: #475569;
    font-style: italic;
    margin-top: 6px;
}

@media (max-width: 540px) {
    .student-card {
        flex-direction: column;
        text-align: center;
        padding: 22px;
    }
}
```

---

## Practical 4 – Unit 4: Interactive Simple Calculator

### `Unit-4/index.html`
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Interactive Simple Calculator</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <main class="calc-container">
        <h1>Simple Calculator</h1>

        <div class="input-group">
            <label for="num1">First Number:</label>
            <input type="number" id="num1" placeholder="Enter first number" step="any">
        </div>

        <div class="input-group">
            <label for="num2">Second Number:</label>
            <input type="number" id="num2" placeholder="Enter second number" step="any">
        </div>

        <div class="btn-grid">
            <button id="addBtn" type="button">Add (+)</button>
            <button id="subBtn" type="button">Subtract (-)</button>
            <button id="mulBtn" type="button">Multiply (×)</button>
            <button id="divBtn" type="button">Divide (÷)</button>
        </div>

        <div class="result-box">
            Result: <span id="resultDisplay">--</span>
        </div>
    </main>

    <script src="script.js"></script>
</body>
</html>
```

### `Unit-4/style.css`
```css
* {
    box-sizing: border-box;
    font-family: Arial, Helvetica, sans-serif;
}

body {
    background-color: #f1f5f9;
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 100vh;
    margin: 0;
}

.calc-container {
    background: #ffffff;
    padding: 28px;
    border-radius: 12px;
    width: 100%;
    max-width: 380px;
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.08);
}

h1 {
    text-align: center;
    font-size: 1.4rem;
    margin-bottom: 20px;
    color: #0f172a;
}

.input-group {
    margin-bottom: 14px;
}

.input-group label {
    display: block;
    font-weight: bold;
    margin-bottom: 6px;
    font-size: 0.9rem;
}

.input-group input {
    width: 100%;
    padding: 10px;
    border: 1px solid #cbd5e1;
    border-radius: 6px;
    font-size: 1rem;
}

.btn-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 10px;
    margin-top: 18px;
}

button {
    padding: 11px;
    font-size: 0.95rem;
    font-weight: bold;
    border: none;
    border-radius: 6px;
    background-color: #2563eb;
    color: #ffffff;
    cursor: pointer;
}

button:hover {
    background-color: #1d4ed8;
}

.result-box {
    margin-top: 20px;
    padding: 14px;
    background-color: #f8fafc;
    border: 1px solid #e2e8f0;
    border-radius: 6px;
    font-size: 1.1rem;
    font-weight: bold;
    text-align: center;
    color: #0f172a;
}
```

### `Unit-4/script.js`
```javascript
const num1Input = document.getElementById("num1");
const num2Input = document.getElementById("num2");
const resultDisplay = document.getElementById("resultDisplay");

function getInputs() {
    const a = parseFloat(num1Input.value);
    const b = parseFloat(num2Input.value);
    if (isNaN(a) || isNaN(b)) {
        resultDisplay.textContent = "Please enter both numbers.";
        return null;
    }
    return { a, b };
}

function addNumbers(a, b) {
    return a + b;
}

function subtractNumbers(a, b) {
    return a - b;
}

function multiplyNumbers(a, b) {
    return a * b;
}

function divideNumbers(a, b) {
    if (b === 0) {
        return "Error: Cannot divide by zero!";
    }
    return a / b;
}

document.getElementById("addBtn").addEventListener("click", function () {
    const values = getInputs();
    if (values) {
        resultDisplay.textContent = addNumbers(values.a, values.b);
    }
});

document.getElementById("subBtn").addEventListener("click", function () {
    const values = getInputs();
    if (values) {
        resultDisplay.textContent = subtractNumbers(values.a, values.b);
    }
});

document.getElementById("mulBtn").addEventListener("click", function () {
    const values = getInputs();
    if (values) {
        resultDisplay.textContent = multiplyNumbers(values.a, values.b);
    }
});

document.getElementById("divBtn").addEventListener("click", function () {
    const values = getInputs();
    if (values) {
        resultDisplay.textContent = divideNumbers(values.a, values.b);
    }
});
```

---

## Practical 5 – Unit 5: Personal Portfolio Website (with Accessibility)

### `Unit-5/index.html`
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Abhik Sarangi | Personal Portfolio</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

    <!-- Accessibility Skip Link for Keyboard Users -->
    <a href="#main-content" class="skip-link">Skip to main content</a>

    <!-- Top Glass Navigation -->
    <header class="navbar">
        <div class="nav-container">
            <a href="#" class="brand">Abhik2006<span>.dev</span></a>
            <nav aria-label="Primary Navigation">
                <ul class="nav-links">
                    <li><a href="#about">About Me</a></li>
                    <li><a href="#education">Education</a></li>
                    <li><a href="#skills">Skills</a></li>
                    <li><a href="#contact">Contact</a></li>
                </ul>
            </nav>

            <!-- JavaScript Accessibility Toolbar -->
            <div class="a11y-controls" role="group" aria-label="Accessibility Controls">
                <button type="button" id="decreaseFont" class="a11y-btn" aria-label="Decrease text size" title="Smaller Text">A-</button>
                <button type="button" id="increaseFont" class="a11y-btn" aria-label="Increase text size" title="Larger Text">A+</button>
                <button type="button" id="contrastToggle" class="a11y-btn" aria-pressed="false" aria-label="Toggle high contrast dark theme">Contrast</button>
            </div>
        </div>
    </header>

    <main id="main-content" class="container" tabindex="-1">

        <!-- Hero Section with Photo & Intro -->
        <section class="hero-card" aria-label="Introduction">
            <div class="hero-text">
                <span class="status-pill">● Open to Internships & Tech Projects</span>
                <h1>Abhik Sarangi</h1>
                <p class="subtitle">B.Tech Computer Science & Engineering Student</p>
                <p class="meta">Roll No: <strong>RU-26-01266</strong> &bull; Rungta International Skills University, Bhilai</p>
                <div class="hero-actions">
                    <a href="#contact" class="btn-primary">Get in Touch</a>
                    <a href="#skills" class="btn-secondary">Explore Skills</a>
                </div>
            </div>

            <div class="hero-photo">
                <div class="photo-frame">
                    <img src="photo.jpg" alt="Abhik Sarangi">
                </div>
            </div>
        </section>

        <!-- Bento Grid for About Me, Education, Skills & Contact -->
        <div class="bento-grid">

            <!-- About Me Section -->
            <section id="about" class="card about-card">
                <span class="section-tag"><i>01 / PROFILE</i></span>
                <h2><u>About Me</u></h2>
                <p>
                    I am an undergraduate Computer Science student at <strong>Rungta International Skills University, Bhilai</strong>, 
                    focused on building clean, responsive, and user-friendly websites. I enjoy turning ideas into structured 
                    code using modern web standards and continuously sharpening my programming fundamentals.
                </p>
            </section>

            <!-- Skills Section -->
            <section id="skills" class="card skills-card">
                <span class="section-tag"><i>02 / TECH STACK</i></span>
                <h2><u>Skills</u></h2>
                <div class="skill-tags">
                    <span class="tag">HTML5</span>
                    <span class="tag">CSS3</span>
                    <span class="tag">Flexbox & Grid</span>
                    <span class="tag">JavaScript</span>
                    <span class="tag">Python</span>
                    <span class="tag">Git & GitHub</span>
                    <span class="tag">Responsive Design</span>
                </div>
            </section>

            <!-- Education Section -->
            <section id="education" class="card education-card">
                <span class="section-tag"><i>03 / ACADEMICS</i></span>
                <h2><u>Education</u></h2>
                <div class="timeline">
                    <div class="timeline-item">
                        <span class="year">2026 – Present</span>
                        <h3>B.Tech in Computer Science & Engineering<br>AI & ML</h3>
                        <p>Rungta International Skills University, Bhilai</p>
                    </div>
                    <div class="timeline-item">
                        <span class="year">2025</span>
                        <h3>Higher Secondary (Class XII)</h3>
                        <p>JAC Board</p>
                    </div>
                    <div class="timeline-item">
                        <span class="year">2023</span>
                        <h3>Secondary School (Class X)</h3>
                        <p>JAC Board</p>
                    </div>
                </div>
            </section>

            <!-- Contact Section -->
            <section id="contact" class="card contact-card">
                <span class="section-tag"><i>04 / CONNECT</i></span>
                <h2><u>Contact</u></h2>
                <p class="contact-note">Feel free to reach out for collaborations, web projects, or academic queries.</p>
                <ul class="contact-list">
                    <li><strong>Email:</strong> abhiksarangi99@gmail.com</li>
                    <li><strong>GitHub:</strong> <a href="https://github.com/Abhik2006" target="_blank" rel="noopener noreferrer">github.com/Abhik2006</a></li>
                    <li><strong>Campus:</strong> Bhilai, Chhattisgarh, India</li>
                </ul>
            </section>

        </div>
    </main>

    <footer>
        <p>&copy; 2026 Abhik Sarangi (RU-26-01266) &bull; Deployed on GitHub Pages</p>
    </footer>

    <script src="script.js"></script>
</body>
</html>
```

### `Unit-5/style.css`
```css
:root {
    --bg-page: #f4f6f9;
    --bg-card: #ffffff;
    --nav-bg: rgba(255, 255, 255, 0.88);
    --text-main: #0f172a;
    --text-muted: #475569;
    --border-color: #e2e8f0;
    --accent: #2563eb;
    --tag-bg: #eff6ff;
    --tag-text: #1d4ed8;
    --tag-border: #dbeafe;
}

body.high-contrast {
    --bg-page: #090d16;
    --bg-card: #111827;
    --nav-bg: rgba(17, 24, 39, 0.92);
    --text-main: #f8fafc;
    --text-muted: #cbd5e1;
    --border-color: #334155;
    --accent: #38bdf8;
    --tag-bg: #1e293b;
    --tag-text: #38bdf8;
    --tag-border: #334155;
}

* {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
}

html {
    scroll-behavior: smooth;
    font-size: 16px;
}

body {
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
    background-color: var(--bg-page);
    color: var(--text-main);
    line-height: 1.6;
    transition: background-color 0.25s ease, color 0.25s ease;
}

.skip-link {
    position: absolute;
    top: -50px;
    left: 16px;
    background: #2563eb;
    color: #ffffff;
    padding: 10px 16px;
    border-radius: 8px;
    font-weight: 700;
    text-decoration: none;
    z-index: 200;
    transition: top 0.2s ease;
}

.skip-link:focus {
    top: 12px;
}

a:focus-visible,
button:focus-visible {
    outline: 3px solid #f59e0b;
    outline-offset: 2px;
}

.navbar {
    position: sticky;
    top: 0;
    z-index: 100;
    background: var(--nav-bg);
    backdrop-filter: blur(10px);
    border-bottom: 1px solid var(--border-color);
}

.nav-container {
    max-width: 1000px;
    margin: 0 auto;
    padding: 14px 24px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 12px;
}

.brand {
    font-size: 1.4rem;
    font-weight: 800;
    color: var(--text-main);
    text-decoration: none;
    letter-spacing: -0.5px;
}

.brand span {
    color: var(--accent);
}

.nav-links {
    list-style: none;
    display: flex;
    gap: 24px;
}

.nav-links a {
    text-decoration: none;
    color: var(--text-muted);
    font-weight: 600;
    font-size: 0.92rem;
    transition: color 0.2s ease;
}

.nav-links a:hover {
    color: var(--accent);
}

.a11y-controls {
    display: flex;
    gap: 6px;
}

.a11y-btn {
    background-color: var(--tag-bg);
    color: var(--tag-text);
    border: 1px solid var(--tag-border);
    padding: 5px 10px;
    border-radius: 6px;
    font-size: 0.82rem;
    font-weight: 700;
    cursor: pointer;
    transition: background-color 0.2s ease, color 0.2s ease;
}

.a11y-btn:hover,
.a11y-btn[aria-pressed="true"] {
    background-color: var(--accent);
    color: #0f172a;
}

.container {
    max-width: 1000px;
    margin: 32px auto;
    padding: 0 24px;
}

.hero-card {
    background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
    color: #ffffff;
    border-radius: 20px;
    padding: 40px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 32px;
    margin-bottom: 24px;
    box-shadow: 0 12px 30px rgba(15, 23, 42, 0.12);
}

.status-pill {
    display: inline-block;
    background: rgba(56, 189, 248, 0.15);
    color: #38bdf8;
    font-size: 0.8rem;
    font-weight: 600;
    padding: 5px 12px;
    border-radius: 999px;
    margin-bottom: 14px;
}

.hero-text h1 {
    font-size: 2.5rem;
    font-weight: 800;
    letter-spacing: -0.8px;
    margin-bottom: 6px;
}

.subtitle {
    font-size: 1.15rem;
    color: #cbd5e1;
    margin-bottom: 8px;
}

.meta {
    font-size: 0.9rem;
    color: #94a3b8;
    margin-bottom: 24px;
}

.hero-actions {
    display: flex;
    gap: 12px;
}

.btn-primary,
.btn-secondary {
    text-decoration: none;
    padding: 10px 20px;
    border-radius: 10px;
    font-weight: 600;
    font-size: 0.92rem;
    transition: transform 0.2s ease, background-color 0.2s ease;
}

.btn-primary {
    background-color: #2563eb;
    color: #ffffff;
}

.btn-primary:hover {
    background-color: #1d4ed8;
    transform: translateY(-2px);
}

.btn-secondary {
    background-color: rgba(255, 255, 255, 0.1);
    color: #ffffff;
    border: 1px solid rgba(255, 255, 255, 0.2);
}

.btn-secondary:hover {
    background-color: rgba(255, 255, 255, 0.18);
    transform: translateY(-2px);
}

.photo-frame {
    width: 190px;
    height: 220px;
    border-radius: 18px;
    overflow: hidden;
    border: 3px solid rgba(255, 255, 255, 0.2);
    background-color: #f8fafc;
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.25);
    flex-shrink: 0;
}

.photo-frame img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: top center;
    display: block;
}

.bento-grid {
    display: grid;
    grid-template-columns: repeat(12, 1fr);
    gap: 20px;
}

.card {
    background: var(--bg-card);
    border: 1px solid var(--border-color);
    border-radius: 18px;
    padding: 28px;
    transition: transform 0.2s ease, box-shadow 0.2s ease, background-color 0.25s ease;
}

.card:hover {
    transform: translateY(-3px);
    box-shadow: 0 10px 24px rgba(15, 23, 42, 0.06);
}

.section-tag {
    display: block;
    font-size: 0.75rem;
    font-weight: 700;
    letter-spacing: 1px;
    color: var(--accent);
    margin-bottom: 6px;
}

.card h2 {
    font-size: 1.35rem;
    margin-bottom: 14px;
    color: var(--text-main);
}

.about-card {
    grid-column: span 7;
}

.skills-card {
    grid-column: span 5;
}

.education-card {
    grid-column: span 7;
}

.contact-card {
    grid-column: span 5;
}

.skill-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
}

.tag {
    background-color: var(--tag-bg);
    color: var(--tag-text);
    border: 1px solid var(--tag-border);
    padding: 6px 14px;
    border-radius: 999px;
    font-size: 0.85rem;
    font-weight: 600;
}

.timeline {
    border-left: 2px solid var(--border-color);
    padding-left: 18px;
    display: flex;
    flex-direction: column;
    gap: 16px;
}

.timeline-item .year {
    font-size: 0.8rem;
    font-weight: 700;
    color: var(--accent);
}

.timeline-item h3 {
    font-size: 1rem;
    color: var(--text-main);
}

.timeline-item p {
    font-size: 0.9rem;
    color: var(--text-muted);
}

.contact-note {
    font-size: 0.92rem;
    color: var(--text-muted);
    margin-bottom: 14px;
}

.contact-list {
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 10px;
    font-size: 0.92rem;
}

.contact-list a {
    color: var(--accent);
    text-decoration: none;
    font-weight: 600;
}

.contact-list a:hover {
    text-decoration: underline;
}

footer {
    text-align: center;
    padding: 28px 16px;
    color: var(--text-muted);
    font-size: 0.88rem;
}

@media (max-width: 768px) {
    .hero-card {
        flex-direction: column-reverse;
        text-align: center;
        padding: 30px 22px;
    }

    .hero-actions {
        justify-content: center;
    }

    .about-card,
    .skills-card,
    .education-card,
    .contact-card {
        grid-column: span 12;
    }

    .nav-container {
        justify-content: center;
    }

    .nav-links {
        gap: 14px;
    }
}
```

### `Unit-5/script.js`
```javascript
// Accessibility Controls for Abhik Sarangi's Portfolio
const htmlRoot = document.documentElement;
const increaseBtn = document.getElementById("increaseFont");
const decreaseBtn = document.getElementById("decreaseFont");
const contrastBtn = document.getElementById("contrastToggle");

let currentFontSize = 16; // Default 16px

// Increase text size (up to 20px)
increaseBtn.addEventListener("click", function () {
    if (currentFontSize < 20) {
        currentFontSize += 1;
        htmlRoot.style.fontSize = currentFontSize + "px";
    }
});

// Decrease text size (down to 14px)
decreaseBtn.addEventListener("click", function () {
    if (currentFontSize > 14) {
        currentFontSize -= 1;
        htmlRoot.style.fontSize = currentFontSize + "px";
    }
});

// Toggle High-Contrast Dark Mode with ARIA state update
contrastBtn.addEventListener("click", function () {
    const isHighContrast = document.body.classList.toggle("high-contrast");
    contrastBtn.setAttribute("aria-pressed", isHighContrast);
});
```