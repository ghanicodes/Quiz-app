let questions = [
  {
    text: "Which keyword is used to declare a variable in JavaScript?",
    correctAnswer: "let",
    option: {
      A: "varr",
      B: "let",
      C: "constt",
      D: "define"
    }
  },
  {
    text: "Which of the following is a JavaScript data type?",
    correctAnswer: "Boolean",
    option: {
      A: "Number",
      B: "Boolean",
      C: "Style",
      D: "Font"
    }
  },
  {
    text: "How do you create an array in JavaScript?",
    correctAnswer: "Using square brackets []",
    option: {
      A: "Using curly braces {}",
      B: "Using round brackets ()",
      C: "Using square brackets []",
      D: "Using angle brackets <>"
    }
  },
  {
    text: "How can you find the length of an array?",
    correctAnswer: "array.length",
    option: {
      A: "array.size()",
      B: "array.count",
      C: "array.length",
      D: "array.length()"
    }
  },
  {
    text: "What is the index of the first element in an array?",
    correctAnswer: "0",
    option: {
      A: "1",
      B: "0",
      C: "-1",
      D: "First"
    }
  },
  {
    text: "Which method adds an item to the end of an array?",
    correctAnswer: "push()",
    option: {
      A: "add()",
      B: "append()",
      C: "insert()",
      D: "push()"
    }
  },
  {
    text: "Which method removes the last item from an array?",
    correctAnswer: "pop()",
    option: {
      A: "delete()",
      B: "pop()",
      C: "remove()",
      D: "shift()"
    }
  },
  {
    text: "What does `typeof []` return in JavaScript?",
    correctAnswer: "object",
    option: {
      A: "array",
      B: "list",
      C: "object",
      D: "undefined"
    }
  },
  {
    text: "How do you access the 2nd item in an array called `fruits`?",
    correctAnswer: "fruits[1]",
    option: {
      A: "fruits(2)",
      B: "fruits.2",
      C: "fruits[1]",
      D: "fruits{2}"
    }
  },
  {
    text: "Which method adds an item to the beginning of an array?",
    correctAnswer: "unshift()",
    option: {
      A: "shift()",
      B: "start()",
      C: "addFirst()",
      D: "unshift()"
    }
  }
];

    let currentIndex = 0; 
    let score = 0;      
    let timer;
    let timeLeft = 10;
    
    function showQuestion() {
      let q = questions[currentIndex];

      document.getElementById("question").innerText = q.text;
      document.getElementById("btnA").innerText = q.option.A;
      document.getElementById("btnB").innerText = q.option.B;
      document.getElementById("btnC").innerText = q.option.C;
      document.getElementById("btnD").innerText = q.option.D;
      
      document.getElementById("result").innerText = "";

      document.getElementById("progress").innerText = `Question ${currentIndex + 1} of ${questions.length}`;

      let option = ["btnA","btnB","btnC","btnD"]
      for(let i=0; i < option.length; i++){
       document.getElementById(option[i]).disabled = false;
      }
       startTimer();
    }

    function startTimer(){
      timeLeft = 10;
      document.getElementById("timer").innerText = `Time Left ${timeLeft}s`;
      clearInterval(timer);

      timer = setInterval(() => {
        timeLeft--;
        document.getElementById("timer").innerText = `Time Left: ${timeLeft}s`;

        if(timeLeft == 0){
          clearInterval(timer);
          document.getElementById("timer").innerText = "Times up!";
          document.getElementById("timer").style.color = "Orange";
          disabledOptions();
        }
      }, 1000);
    }

    function disabledOptions(){
      let option = ["btnA","btnB","btnC","btnD"]
      for(let i=0; i < option.length; i++){
        document.getElementById(option[i]).disabled = true;
      }
    }

    function checkAnswer(selected) {
      clearInterval(timer);

      let q = questions[currentIndex];
      let selectedText = q.option[selected];

      if (selectedText === q.correctAnswer) {
        document.getElementById("result").innerText = "Correct Answer";
        document.getElementById("result").style.color = "green";
        score++;
      } else {
        document.getElementById("result").innerText = "Wrong Answer";
        document.getElementById("result").style.color = "red";
      }

      document.getElementById("score").innerText = "Score: " + score;
      disabledOptions();
    }
            
    function nextQuestion() {
      currentIndex++;
      if (currentIndex < questions.length) {
        showQuestion();
      } else {
     clearInterval(timer);
      let total = questions.length;
      let percentage = Math.round((score / total) * 100)

        document.getElementById("question").innerText = "Quiz Complete!";
        document.getElementById("result").innerText = `You scored ${score} out of ${total} (${percentage}%)`;

        document.getElementById("btnA").style.display = "none";
        document.getElementById("btnB").style.display = "none";
        document.getElementById("btnC").style.display = "none";
        document.getElementById("btnD").style.display = "none";
        document.getElementById("next").style.display = "none";
        document.getElementById("restart").style.display = "inline-block";
        clearInterval(timer);
      } 
    }
    function restartQuiz(){
      currentIndex = 0;
      score = 0 ;
      document.getElementById("score").innerText = "Score: " + score;

       document.getElementById("btnA").style.display = "inline-block";
        document.getElementById("btnB").style.display = "inline-block";
        document.getElementById("btnC").style.display = "inline-block";
        document.getElementById("btnD").style.display = "inline-block";
        document.getElementById("next").style.display = "inline-block";
        document.getElementById("restart").style.display = "none";
        
      showQuestion()
    }

    showQuestion();
  