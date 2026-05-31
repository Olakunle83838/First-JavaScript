// ── Task 1: Variables & Data Types ─────────────────────

// let  → value CAN change later
// const → value CANNOT change 

let   firstName     = "Olakunle";
let   lastName      = "Adeyemi";
let   age           = 21;
let   studentId     = "STU-00123";   
const gpa           = 3.75;         
let   isEnrolled    = true;
let   graduationDate = null;        

// ── Initial log ────────────────────────────────────────
console.log("firstName:",     firstName);
console.log("lastName:",      lastName);
console.log("age:",           age);
console.log("studentId:",     studentId);
console.log("gpa:",           gpa);
console.log("isEnrolled:",   isEnrolled);
console.log("graduationDate:", graduationDate);

// ── Reassign firstName to a nickname ───────────────────
firstName = "Kunle";   
console.log("firstName (nickname):", firstName);

// ── Task 2: Operators ──────────────────────────────────

let totalScore = 0;
console.log("Step 0 — start:", totalScore);

// Step 1: add first test score (45)
totalScore += 45;
console.log("Step 1 — after test 1 (+45):", totalScore);

// Step 2: add second test score (30)
totalScore += 30;
console.log("Step 2 — after test 2 (+30):", totalScore);

// Step 3: deduct 5 marks due to error
totalScore -= 5;
console.log("Step 3 — after deduction (-5):", totalScore);

// Step 4: double the score for bonus round
totalScore *= 2;
console.log("Step 4 — after bonus round (x2):", totalScore);

// Step 5: add 1 point using increment operator
totalScore++;
console.log("Step 5 — after increment (++):", totalScore);

// Final: remainder when divided by 7
console.log("Remainder (totalScore % 7):", totalScore % 7);

// ── Task 3: Type Conversion ────────────────────────────

let studentAge  = "19";
let examScore   = "74.5";
let passMark    = "50";
let studentName = 101;

// parseInt strips decimal part — correct for a whole-number age
studentAge  = parseInt(studentAge);

// parseFloat preserves decimals — needed for an exam score like 74.5
examScore   = parseFloat(examScore);

// Number() is the general-purpose converter; safe when input is clean
passMark    = Number(passMark);

// String() turns any value into its text representation
studentName = String(studentName);

// ── Log type and value after each conversion ───────────
console.log("studentAge  →", typeof studentAge,  studentAge);
console.log("examScore   →", typeof examScore,  examScore);
console.log("passMark    →", typeof passMark,    passMark);
console.log("studentName →", typeof studentName, studentName);

// ── Comparison check ───────────────────────────────────
console.log("examScore > passMark:", examScore > passMark);


// ── Task 4A: if / else if / else — Grading System ──────

function getGrade(score) {
  let grade;
  if (score >= 70)       grade = "A — Distinction";
  else if (score >= 60) grade = "B — Merit";
  else if (score >= 50) grade = "C — Pass";
  else if (score >= 40) grade = "D — Near Pass";
  else                   grade = "F — Fail";
  console.log(`Score: ${score} | Grade: ${grade}`);
}

getGrade(73);   // A — Distinction
getGrade(55);   // C — Pass
getGrade(38);   // F — Fail
// getGrade(64); // B — Merit  (commented out — visible in code)
// getGrade(45); // D — Near Pass

// ── Task 4B: switch — Month Names ──────────────────────

function getMonth(num) {
  let name;
  switch (num) {
    case 1:  name = "January";   break;
    case 2:  name = "February";  break;
    case 3:  name = "March";      break;
    case 4:  name = "April";      break;
    case 5:  name = "May";        break;
    case 6:  name = "June";       break;
    case 7:  name = "July";       break;
    case 8:  name = "August";     break;
    case 9:  name = "September"; break;
    case 10: name = "October";   break;
    case 11: name = "November";  break;
    case 12: name = "December";  break;
    default: name = "Invalid month number";
  }
  console.log(`Month ${num}: ${name}`);
}

getMonth(3);    // March
getMonth(11);   // November
getMonth(15);   // Invalid — tests the default case