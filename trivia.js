// ==============================
// TRIVIA QUESTIONS AND ANSWERS
// ==============================
var questions = [
    "What planet is known as the Red Planet?",
    "What is the largest ocean on Earth?",
    "What metal is liquid at room temperature?"
  ];
  
  var answers = [
    "mars",
    "pacific",
    "mercury"
  ];
  
  // ==============================
  // QUOTES ARRAY
  // ==============================
  var quotes = [
    "Believe in yourself.",
    "Success is not final; failure is not fatal.",
    "Hard work beats talent when talent doesn’t work hard.",
    "Dream big and dare to fail.",
    "Stay positive, work hard, make it happen."
  ];
  
  // ==============================
  // FORMAT DATE AND TIME
  // ==============================
  function showDateTime() {
    var today = new Date();
  
    var days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    var months = ["January", "February", "March", "April", "May", "June",
                  "July", "August", "September", "October", "November", "December"];
  
    var dayName = days[today.getDay()];
    var monthName = months[today.getMonth()];
    var dateNum = today.getDate();
    var year = today.getFullYear();
  
    var hours = today.getHours();
    var minutes = today.getMinutes();
    var ampm = "AM";
  
    if (hours >= 12) {
      ampm = "PM";
    }
  
    if (hours > 12) {
      hours = hours - 12;
    }
  
    if (hours === 0) {
      hours = 12;
    }
  
    if (minutes < 10) {
      minutes = "0" + minutes;
    }
  
    var friendlyDate = "Today is " + dayName + ", " + monthName + " " + dateNum + ", " + year +
      ". It is " + hours + ":" + minutes + " " + ampm + ".";
  
    document.getElementById("date-output").innerHTML = friendlyDate;
  }
  
  // ==============================
  // CAPITALIZE FIRST LETTER
  // ==============================
  function capitalizeFirstLetter(word) {
    word = word.trim();
    return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
  }
  
  // ==============================
  // PERSONALIZED GREETING
  // ==============================
  function showGreeting() {
    var userName = prompt("Please enter your name:");
  
    while (userName === null || userName.trim() === "") {
      userName = prompt("Invalid entry. Please enter your name:");
    }
  
    userName = capitalizeFirstLetter(userName);
  
    var currentTime = new Date();
    var hour = currentTime.getHours();
    var greeting = "";
  
    switch (true) {
      case (hour < 12):
        greeting = "Good Morning";
        break;
      case (hour < 18):
        greeting = "Good Afternoon";
        break;
      default:
        greeting = "Good Evening";
    }
  
    document.getElementById("greeting-output").innerHTML = greeting + ", " + userName + "!";
  }
  
  // ==============================
  // EMAIL VALIDATION
  // ==============================
  function getEmailInfo() {
    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    var email = prompt("Please enter your email address:");
  
    while (email === null || !emailPattern.test(email)) {
      alert("That is not a valid email address. Please try again.");
      email = prompt("Please enter a valid email address:");
    }
  
    var parts = email.split("@");
    var userNamePart = parts[0].toUpperCase();
    var domainPart = parts[1];
  
    document.getElementById("email-output").innerHTML =
      "Username: " + userNamePart + "<br>Domain: " + domainPart;
  }
  
  // ==============================
  // RANDOM QUOTE OF THE DAY
  // ==============================
  function showQuote() {
    var randomIndex = Math.floor(Math.random() * 5);
  
    document.getElementById("quote-output").innerHTML =
      "\"" + quotes[randomIndex] + "\"";
  }
  
  // ==============================
  // QUIZ FUNCTION
  // ==============================
  function quiz() {
    var points = 0;
  
    for (var i = 0; i < 3; i++) {
      var guesses = 3;
      var correct = false;
  
      while (guesses > 0 && !correct) {
        var userAnswer = prompt(
          questions[i] + "\nYou have " + guesses + " guess(es) left:"
        );
  
        if (userAnswer === null) {
          userAnswer = "";
        }
  
        userAnswer = userAnswer.toLowerCase().trim();
  
        if (userAnswer === answers[i]) {
          points += guesses;
          correct = true;
          alert("Correct! You earned " + guesses + " point(s).");
        } else {
          guesses--;
  
          if (guesses > 0) {
            alert("Incorrect. Try again.");
          } else {
            alert("No more guesses. The correct answer was: " + answers[i]);
          }
        }
      }
    }
  
    return points;
  }
  
  // ==============================
  // DISPLAY SCORE AND PERCENTAGE
  // ==============================
  function showResults() {
    var totalScore = quiz();
    var percentage = (totalScore / 9) * 100;
    percentage = percentage.toFixed(2);
  
    document.getElementById("score-output").innerHTML =
      "Your total score is: " + totalScore + " out of 9 points.";
  
    document.getElementById("percent-output").innerHTML =
      "Your percentage is: " + percentage + "%";
  }
  
  // ==============================
  // MAIN SCRIPT
  // ==============================
  showDateTime();
  showGreeting();
  getEmailInfo();
  showQuote();
  showResults();