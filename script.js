const quizData = [
        {
          question: "1. What is the national animal of India?",
          options: ["Lion", "Tiger", "Elephant", "Leopard"],
          answer: "Tiger"
        },
        {
          question: "2. Who was the first Prime Minister of India?",
          options: ["Mahatma Gandhi", "Jawaharlal Nehru", "Indira Gandhi", "Sardar Patel"],
          answer: "Jawaharlal Nehru"
        },
        {
          question: "3. In which year did India gain independence?",
          options: ["1945", "1947", "1950", "1962"],
          answer: "1947"
        },
        {
          question: "4. Which is the largest state in India by area?",
          options: ["Madhya Pradesh", "Rajasthan", "Maharashtra", "Uttar Pradesh"],
          answer: "Rajasthan"
        },
        {
          question: "5. What is the currency of India?",
          options: ["Dollar", "Euro", "Rupee", "Pound"],
          answer: "Rupee"
        },
        {
          question: "6. Who is known as the 'Missile Man of India'?",
          options: ["Homi J. Bhabha", "Vikram Sarabhai", "A. P. J. Abdul Kalam", "C. V. Raman"],
          answer: "A. P. J. Abdul Kalam"
        },
        {
          question: "7. Which is the national flower of India?",
          options: ["Rose", "Lotus", "Sunflower", "Lily"],
          answer: "Lotus"
        },
        {
          question: "8. Which city is known as the 'Pink City' of India?",
          options: ["Udaipur", "Jodhpur", "Jaipur", "Bikaner"],
          answer: "Jaipur"
        },
        {
          question: "9. Who wrote the Indian national anthem 'Jana Gana Mana'?",
          options: ["Rabindranath Tagore", "Bankim Chandra Chatterjee", "Sarojini Naidu", "Subhash Chandra Bose"],
          answer: "Rabindranath Tagore"
        },
        {
          question: "10. Which is the longest river in India?",
          options: ["Yamuna", "Ganga", "Brahmaputra", "Godavari"],
          answer: "Ganga"
        },
        {
          question: "11. Where is the 'Sun Temple' located?",
          options: ["Odisha", "Tamil Nadu", "Rajasthan", "Madhya Pradesh"],
          answer: "Odisha"
        },
        {
          question: "12. Who was the first woman Prime Minister of India?",
          options: ["Sarojini Naidu", "Pratibha Patil", "Indira Gandhi", "Sushma Swaraj"],
          answer: "Indira Gandhi"
        },
        {
          question: "13. Which festival is called the 'Festival of Lights'?",
          options: ["Holi", "Diwali", "Eid", "Pongal"],
          answer: "Diwali"
        },
        {
          question: "14. Where is the Gateway of India located?",
          options: ["Delhi", "Mumbai", "Chennai", "Kolkata"],
          answer: "Mumbai"
        },
        {
          question: "15. Who is known as the 'Father of the Nation'?",
          options: ["Bhagat Singh", "Subhash Chandra Bose", "Mahatma Gandhi", "Jawaharlal Nehru"],
          answer: "Mahatma Gandhi"
        }
];

let currentQuestion = 0;
let score = 0;
const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("nextBtn");
const resultEl = document.getElementById("result");

function loadQuestion() {
  let q = quizData[currentQuestion];
  questionEl.textContent = q.question;
  optionsEl.innerHTML = "";
  q.options.forEach(opt => {
    let label = document.createElement("label");
    label.innerHTML = `<input type="radio" name="option" value="${opt}" onclick="selectOption()">${opt}`;
    optionsEl.appendChild(label);
  });
  nextBtn.style.display = "none";
}

function selectOption() {
  nextBtn.style.display = "inline-block";
}

function nextQuestion() {
  let selected = document.querySelector('input[name="option"]:checked');
  if (selected && selected.value === quizData[currentQuestion].answer) {
    score++;
  }
  currentQuestion++;
  if (currentQuestion < quizData.length) {
    loadQuestion();
  } else {
    document.getElementById("quiz").style.display = "none";
    resultEl.style.display = "block";
    resultEl.textContent = `You got ${score} out of ${quizData.length} correct!`;
    document.getElementById("restartBtn").style.display = "inline-block"; 
}
}
function restartQuiz() {
    currentQuestion = 0;
    score = 0;
    document.getElementById("quiz").style.display = "block";
    resultEl.style.display = "none";
    document.getElementById("restartBtn").style.display = "none";
    nextBtn.style.display = "none";
    loadQuestion();
}
loadQuestion();