// --- 1. QUIZ DATA (20 EASY-TO-READ QUESTIONS - SHUFFLED) ---
const quizQuestions = [
    // Your 20 questions remain here, with the answers sorted by the scoring key (A, B, C, D)
    // The loadQuiz function handles the shuffling.
    {
        question: "1. You want a partner who hits the gym often. How much are you willing to change your own fitness routine?",
        answers: { a: "I'll join them! I see this as a chance to get in better shape with a partner.", b: "I care more about general health than the gym. We should find other active things to do together.", c: "I expect them to be fit, but I’m happy to enjoy my own life (and body) as it is.", d: "I'm out of shape, and I should really only date people who are okay with a relaxed, low-activity life." }
    },
    {
        question: "2. Your free time is quiet and chill. Your dream partner is a social, outgoing type. What happens next?",
        answers: { a: "I will happily commit to joining them for social events once or twice a month, even if it pushes me out of my comfort zone.", b: "We need a clear balance: half our time is spent on quiet dates, half is spent being social with their friends.", c: "They can go out alone. I want a social partner, but I prefer to stay home and relax.", d: "I would try to convince them that staying home is much better and less stressful for the both of us." }
    },
    {
        question: "3. You meet a great person who has a strict diet (like vegan or keto). How do you feel about changing your own eating habits?",
        answers: { a: "Great! I see this as a chance to learn discipline and improve my health alongside them.", b: "I’ll adapt for shared meals and be supportive, but my personal core food habits will stay the same.", c: "I'll adopt the diet if it means we can go to more exclusive restaurants or if it makes me look good.", d: "My diet is my diet. I will not change how I eat for anyone." }
    },
    {
        question: "4. You meet someone who is very attractive but is terrible at holding a conversation. How do you proceed?",
        answers: { a: "I would try to find interesting shared activities that we can do together, hoping a connection grows from there.", b: "I would stop dating them. A relationship without a deep connection or real conversation can’t last.", c: "I would keep dating them just because they look amazing and the eye candy is enough for now.", d: "I would just lower my expectation for conversation and focus on keeping things simple and light." }
    },
    {
        question: "5. You date someone with amazing discipline (e.g., they save a lot of money). How do you react to their good habits?",
        answers: { a: "I try to learn their specific habits and actively start using them in my own life immediately.", b: "I appreciate their maturity, but my focus is on whether their core values are compatible with mine.", c: "I rely on them to be the 'responsible one' so I don't have to worry about that stuff.", d: "I feel intimidated by their discipline and start to pull back from the relationship." }
    },
    {
        question: "6. You want a partner with a powerful, high-income career. How seriously do you take your own professional life?",
        answers: { a: "I work hard and am focused on growing my own career to match their level of success.", b: "I care that my partner is passionate and fulfilled, not how high their job title is.", c: "I expect them to have a high-status job, as my own career is less important.", d: "I'm happy with my job and low ambition. I need a partner who accepts me as I am." }
    },
    {
        question: "7. How do you feel about splitting money for dates, trips, and major bills?",
        answers: { a: "We should be totally honest about money and work together toward shared financial goals, contributing fairly.", b: "It must be fair and respectful to both of us. We'll find an arrangement that makes both of us comfortable.", c: "I want them to pay for most things, or at least all the expensive dates and luxuries.", d: "I need a partner who won't pressure me to contribute more than I'm already comfortable giving." }
    },
    {
        question: "8. Your partner needs to take a big risk, like quitting their job to start a business. How would you react?",
        answers: { a: "I would fully support them and view it as an exciting, shared investment in our future success.", b: "I would support them, but only after making sure the risk doesn't threaten our core stability and home life.", c: "I would be against it unless the business would result in a massive jump in status or wealth for us.", d: "I would oppose it entirely, as it disrupts our current comfort and security." }
    },
    {
        question: "9. When looking at a new partner, how important are their friends and family?",
        answers: { a: "Very important. I like a partner who helps me meet new people and expand my own social circle.", b: "They must be kind, good people. A partner's friends and family show me their true values.", c: "I need their family and friends to be successful, powerful, or well-known.", d: "Not important. I prefer my partner not to have heavy social or family commitments." }
    },
    {
        question: "10. If your partner suddenly became a huge success (like a CEO or famous author), what would your reaction be?",
        answers: { a: "I would see it as our shared achievement and work hard to make myself an equally valuable partner.", b: "I'd be proud, but I'd make sure our private relationship and quiet life together stayed the priority.", c: "I would love the spotlight and enjoy the status that comes from being with them.", d: "I would feel uncomfortable with the attention and wish they could return to a normal, quieter life." }
    },
    {
        question: "11. Which partner quality is the ABSOLUTE MOST important for a happy life?",
        answers: { a: "A drive to always learn and improve themselves.", b: "Kindness, honesty, and trustworthiness.", c: "High status, great looks, or being well-known.", d: "Someone who accepts me exactly as I am, with no desire for me to change anything." }
    },
    {
        question: "12. Your partner lets you down. How do you handle the disagreement?",
        answers: { a: "I calmly talk about how we can both use this mistake to improve our communication in the future.", b: "I first focus on understanding why they did it, and then we work toward a solution that respects both of us.", c: "I focus on how their mistake makes me look to others or how it personally hurt me.", d: "I avoid talking about it and hope the problem just goes away on its own." }
    },
    {
        question: "13. What does putting 'effort' into a relationship mainly look like to you?",
        answers: { a: "Working hard to improve our relationship skills, like communication and problem-solving.", b: "Consistently showing affection, loyalty, and emotional support.", c: "Buying expensive gifts, paying for luxury trips, or spending a lot of money.", d: "Just showing up and agreeing to whatever the partner wants to do, without complaining." }
    },
    {
        question: "14. A beautiful, successful person has very different core values than you. Do you keep dating them?",
        answers: { a: "Yes, but only if they are open to talking about and trying to understand my way of thinking.", b: "No. Core values must align. If we don't agree on the basics, the relationship can't work.", c: "Yes. Core values are minor. Their other great qualities are too rare to give up.", d: "Yes. I can just ignore the differences, as long as they don't cause problems in my daily life." }
    },
    {
        question: "15. What does an 'equal partnership' mean to you?",
        answers: { a: "We both work equally hard at improving ourselves for the benefit of the relationship.", b: "We equally respect each other’s feelings, boundaries, and value as people.", c: "We equally share in the social visibility, status, or material benefits of the relationship.", d: "We equally share in the lack of responsibility and big decision-making." }
    },
    {
        question: "16. If your partner had to move far away for an amazing job, how would you respond?",
        answers: { a: "I would see it as a fresh start for both of us and actively look for ways to improve my own career in the new city.", b: "I would only agree after we carefully weighed the impact on both our lives and decided what's best for our stability.", c: "I would expect them to prioritize my current location unless the move gave me a big boost in status.", d: "I would only move if my life could stay completely easy, comfortable, and unchanged." }
    },
    {
        question: "17. When you think about the home you share with a partner, what is the most important part?",
        answers: { a: "A space that helps us achieve our goals (like a home office or gym).", b: "A safe and comfortable place built on deep trust and mutual respect.", c: "A beautiful, impressive, and expensive place that makes a statement to friends and family.", d: "A low-effort environment where I can fully relax and never have to host guests or plan anything." }
    },
    {
        question: "18. How should your relationship look five years from now?",
        answers: { a: "We should both be measurably more successful, knowledgeable, and mature than we are today.", b: "We should feel more secure, connected, and deeply committed than we are today.", c: "We should be enjoying a much higher standard of living and social status than we are today.", d: "We should be exactly as we are now—happy and settled into a predictable routine." }
    },
    {
        question: "19. In a perfect relationship, who should make the primary decisions (vacations, home, big purchases)?",
        answers: { a: "We switch roles based on whose expertise it is. It's always a team effort.", b: "All decisions are made through calm, open talks until we both agree and feel heard.", c: "I want the partner who is more successful or dominant to be the one who takes the lead.", d: "I prefer my partner to take the lead on everything, as it means less stress for me." }
    },
    {
        question: "20. What is the most attractive quality a partner could have that *you* currently do not?",
        answers: { a: "A drive or ambition that inspires me to take bolder steps in my own life.", b: "A calmness and patience that helps stabilize my own emotional reactions.", c: "A high social status or wealth that fundamentally changes my public image.", d: "Absolute contentment with a comfortable, simple routine, enabling me to relax." }
    }
];
// --- RESULTS remain the same as previous version ---
const results = {
    A: {
        title: "The **Growth Mindset** Partner 🌱: Driven by Effort and Potential",
        description: "Your focus is on **effort, self-improvement, and shared evolution**. You see a relationship as a journey where you both constantly get better. You are willing to put in the work to become the best partner you can be. **Your dating strength:** You are inspiring and focused on a better future. **Your reality check:** Make sure you are dating the person who is *actually* in front of you, not just the 'potential' version of them."
    },
    B: {
        title: "The **Foundational Partner** ⚓: Driven by Core Values and Stability",
        description: "You are primarily driven by **kindness, trust, and emotional safety**. Status and looks are secondary to honesty and empathy. You seek a secure, lasting connection built on respect and clear communication. You are ready for a sustainable, healthy relationship. **Your dating strength:** You build trust quickly and offer a secure, loving foundation. **Your reality check:** Don't screen out great people who might just lack a little social polish or surface-level glamour."
    },
    C: {
        title: "The **Status Seeker** 👑: Driven by External Image and Validation",
        description: "Your main attraction points are **money, looks, and status**. You are looking for a partner whose success can **improve your life or public image**. This can lead to dating people who look perfect on paper but lack emotional depth. **Your dating strength:** You know exactly what you want and are focused on achievement. **Your reality check:** Be honest about what you bring to the table that a high-status partner would value, and invest in those areas."
    },
    D: {
        title: "The **Reality Check** Partner 🛋️: Driven by Personal Comfort and Low Effort",
        description: "Your answers show that you greatly value **personal comfort and low responsibility**. You seek a partner who is happy to accept you without requiring you to make big changes or put in high effort. **Your dating strength:** You prioritize stability and simplicity. **Your next step:** To attract the partner you truly desire, you must identify one key area (like fitness or ambition) where you are willing to make a tangible change to meet them halfway."
    }
};


// --- 3. GLOBAL VARIABLES AND DOM ELEMENTS ---
let currentQuestionIndex = 0;
// Array to store the user's selected scoring key for each question: [Q0_key, Q1_key, ...]
let userAnswers = new Array(quizQuestions.length).fill(null); 

const quizArea = document.getElementById('quiz-area');
const controlsDiv = document.getElementById('controls');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const submitBtn = document.getElementById('submit-btn');
const retakeBtn = document.getElementById('retake-btn');
const ctaForm = document.getElementById('cta-form');


// --- 4. CORE SLIDESHOW LOGIC ---

// Helper function to shuffle array
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

function displayQuestion(index) {
    // Clear previous question
    quizArea.innerHTML = ''; 

    const currentQuestion = quizQuestions[index];
    const scoreKeys = ['a', 'b', 'c', 'd'];
    const displayLetters = ['A', 'B', 'C', 'D']; // Fixed display letters

    // Prepare answers for shuffling
    let answersToShuffle = [
        { key: 'a', text: currentQuestion.answers.a },
        { key: 'b', text: currentQuestion.answers.b },
        { key: 'c', text: currentQuestion.answers.c },
        { key: 'd', text: currentQuestion.answers.d }
    ];

    // Shuffle the answer order to prevent coasting
    shuffleArray(answersToShuffle);

    const answersHtml = answersToShuffle.map((option, mapIndex) => {
        // Check if this answer was the previously selected one (userAnswers[index] holds the scoring key)
        const isChecked = userAnswers[index] === option.key ? 'checked' : '';
        
        return `<label class="answer-option">
            <input type="radio" name="question${index}" value="${option.key}" ${isChecked}>
            ${displayLetters[mapIndex]}. ${option.text}
        </label>`;
    }).join('');

    quizArea.innerHTML = `
        <div class="question-block">
            <div class="question-title">${currentQuestion.question} (${index + 1} of ${quizQuestions.length})</div>
            <div class="answers">${answersHtml}</div>
        </div>
    `;

    // Re-attach event listeners to the newly created radio buttons
    const radioButtons = quizArea.querySelectorAll(`input[name="question${index}"]`);
    radioButtons.forEach(radio => {
        radio.addEventListener('change', (e) => {
            // Store the scoring key (a, b, c, or d) in the userAnswers array
            userAnswers[index] = e.target.value;
            updateControls();
        });
    });

    updateControls();
}

function updateControls() {
    controlsDiv.classList.remove('controls-hidden');
    
    // Previous button visibility
    prevBtn.style.display = currentQuestionIndex > 0 ? 'inline-block' : 'none';

    // Next button visibility
    const isAnswered = userAnswers[currentQuestionIndex] !== null;
    nextBtn.disabled = !isAnswered;

    // Submit button visibility (only on the last question AND when answered)
    if (currentQuestionIndex === quizQuestions.length - 1) {
        nextBtn.classList.add('controls-hidden');
        submitBtn.classList.remove('controls-hidden');
        submitBtn.disabled = !isAnswered;
    } else {
        nextBtn.classList.remove('controls-hidden');
        submitBtn.classList.add('controls-hidden');
    }
}

function goToNext() {
    if (currentQuestionIndex < quizQuestions.length - 1) {
        currentQuestionIndex++;
        displayQuestion(currentQuestionIndex);
    }
}

function goToPrevious() {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        displayQuestion(currentQuestionIndex);
    }
}

function calculateResults() {
    // Ensure all questions are answered before calculating
    if (userAnswers.includes(null)) {
        alert("Please answer all 20 questions before submitting!");
        return;
    }

    const scores = { 'A': 0, 'B': 0, 'C': 0, 'D': 0 };

    userAnswers.forEach(scoreKey => {
        if (scoreKey) {
            scores[scoreKey.toUpperCase()]++;
        }
    });

    // Determine the Vibe (Find the highest score)
    let highestScore = -1;
    let winningVibeLetter = '';

    for (let letter in scores) {
        if (scores[letter] > highestScore) {
            highestScore = scores[letter];
            winningVibeLetter = letter;
        }
        // Ties will default to the first letter encountered (A > B > C > D)
    }
    
    const finalVibe = results[winningVibeLetter];

    // --- Display Results and CTA ---
    quizArea.innerHTML = `
        <div id="results">
            <h2>${finalVibe.title}</h2>
            <p>${finalVibe.description}</p>
            <p><strong>Your Core Driver Score (Total of 20):</strong> 
                <span class="score-a">Growth (A): ${scores.A}</span> | 
                <span class="score-b">Foundational (B): ${scores.B}</span> | 
                <span class="score-c">Status (C): ${scores.C}</span> | 
                <span class="score-d">Reality Check (D): ${scores.D}</span>
            </p>
        </div>
    `;

    // Hide controls and show the Retake button and CTA form
    controlsDiv.classList.add('controls-hidden');
    retakeBtn.classList.remove('controls-hidden');
    ctaForm.classList.remove('cta-hidden'); // SHOW THE CONTACT FORM
}


function resetQuiz() {
    currentQuestionIndex = 0;
    userAnswers = new Array(quizQuestions.length).fill(null);
    retakeBtn.classList.add('controls-hidden');
    ctaForm.classList.add('cta-hidden');
    displayQuestion(currentQuestionIndex);
}


// --- 5. INITIALIZATION AND EVENT LISTENERS ---

// Event Listeners for controls
prevBtn.addEventListener('click', goToPrevious);
nextBtn.addEventListener('click', goToNext);
submitBtn.addEventListener('click', calculateResults);
retakeBtn.addEventListener('click', resetQuiz);

// Start the quiz
displayQuestion(currentQuestionIndex);