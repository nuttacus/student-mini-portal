# Student Mini-Portal

A one-page set of small tools for students, built to practise reading form input, converting types and updating the page with JavaScript.

<!-- add a screenshot here -->

## What this project does

The Student Mini-Portal is a one-page application with a dynamic student profile card, a marks average widget, a budget calculator, and quick temperature and boolean converters.

Students can enter their name, course, and active status to generate a profile card; enter 3–5 marks to see their average and pass/fail result; enter weekly income and expenses to calculate savings with warnings for negative or low savings; and convert Celsius to Fahrenheit or the strings "true" and "false" to boolean values.

The project uses semantic HTML with separate CSS and JavaScript files. Each widget reads input strings from the page, converts values to appropriate types, updates the page, and logs results to the browser console. JavaScript operators and strict comparisons are used throughout. The budget widget flags negative savings and savings below 10% of income.

The project brief calls for each widget to read string inputs, convert them to the appropriate types, use arithmetic, comparison, logical, and shorthand assignment operators, and output results on the page and in the console. It also calls for inline comments explaining implementation choices, alternatives, and brief Python/C++ comparisons.

### User stories

- As a student, I can enter my name, course, and active status to see a formatted profile card.
- As a student, I can enter 3–5 marks (strings) and see my numeric average and a pass/fail message.
- As a student, I can enter weekly income and expenses (strings) and get my net budget with negative/low savings warnings.
- As a student, I can convert °C to °F and "true"/"false" strings to real booleans.

### Acceptance criteria

- Use semantic HTML, a separate CSS file, and a separate JavaScript file.
- Explicitly convert input strings to the needed types.
- Show at least one shorthand assignment operator (`+=`, `-=`, `*=`, or `/=`).
- Use strict comparison (`===`) where appropriate.
- Include console logs for each widget.
- Include inline function comments on choices, alternatives, and Python/C++ parallels.

## Widgets

| Widget | What it does |
| --- | --- |
| Profile card | Takes a name, course and active status and builds a profile card |
| Marks average | Takes comma-separated marks, returns the average and logs pass or fail (50 and above) |
| Budget calculator | Takes income and expenses and shows the savings |
| Temperature converter | Converts °C to °F |
| Boolean converter | Converts the text "true" or "false" into a real boolean |

Every widget validates its inputs, converts text to the right type, and writes the result to the page and browser console.

## Run it

Open `index.html` in a browser.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Semantic page structure |
| `style.css` | Styling |
| `app.js` | One function per widget |

## What I learned

- That form values are always strings and must be converted before doing maths.
- Using strict comparison (`===`) and updating the DOM from template strings.

Built by Chloe from a course brief.
