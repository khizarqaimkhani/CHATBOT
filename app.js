var chatMessages = document.getElementById("chatMessages");
var typing = document.getElementById("typing");
var messageInput = document.getElementById("message");

function quickQuestion(question) {
  messageInput.value = question;
  sendMessageButton();
}

function sendMessageButton() {
  var event = { keyCode: 13 };
  sendMessage(event);
}

function sendMessage(event) {
  if (event.keyCode === 13) {
    var userMessage = messageInput.value;

    chatMessages.innerHTML += '<div class="user-message">' + userMessage + '</div>';
    messageInput.value = "";

    typing.style.display = 'block';
    chatMessages.scrollTop = chatMessages.scrollHeight;

    var message = userMessage.toLowerCase();

    if (message.includes('html')) {
      setTimeout(function() {
        chatMessages.innerHTML += '<div class="bot-message">HTML (HyperText Markup Language) is used to structure content on a webpage using elements like &lt;div&gt;, &lt;p&gt;, and &lt;h1&gt;.</div>';
        typing.style.display = 'none';
        chatMessages.scrollTop = chatMessages.scrollHeight;
      }, 2000);
    }
    else if (message.includes('css')) {
      setTimeout(function() {
        chatMessages.innerHTML += '<div class="bot-message">CSS (Cascading Style Sheets) adds design to web pages — colors, fonts, layouts, and visual effects to make them look attractive.</div>';
        typing.style.display = 'none';
        chatMessages.scrollTop = chatMessages.scrollHeight;
      }, 2000);
    }
    else if (message.includes('javascript')) {
      setTimeout(function() {
        chatMessages.innerHTML += '<div class="bot-message">JavaScript brings life to websites. It enables interactivity, handles user actions, and creates animations or dynamic updates.</div>';
        typing.style.display = 'none';
        chatMessages.scrollTop = chatMessages.scrollHeight;
      }, 2000);
    }
    else if (message.includes('box model')) {
      setTimeout(function() {
        chatMessages.innerHTML += '<div class="bot-message">The CSS Box Model consists of content, padding, border, and margin — these together determine the total size of an element.</div>';
        typing.style.display = 'none';
        chatMessages.scrollTop = chatMessages.scrollHeight;
      }, 2000);
    }
    else if (message.includes('function')) {
      setTimeout(function() {
        chatMessages.innerHTML += '<div class="bot-message">A JavaScript function is a reusable block of code designed to perform a particular task. Example: function greet() { alert("Hello!"); }</div>';
        typing.style.display = 'none';
        chatMessages.scrollTop = chatMessages.scrollHeight;
      }, 2000);
    }
    else if (message.includes('responsive')) {
      setTimeout(function() {
        chatMessages.innerHTML += '<div class="bot-message">Responsive design ensures that websites look and work well on all devices — mobile, tablet, and desktop screens.</div>';
        typing.style.display = 'none';
        chatMessages.scrollTop = chatMessages.scrollHeight;
      }, 2000);
    }
    else if (['hi', 'hello', 'hey','hy'].indexOf(message) !== -1) {
      setTimeout(function() {
        chatMessages.innerHTML += '<div class="bot-message">Hello there! 👋 I’m your Web Development Assistant. Ask me anything about HTML, CSS, or JavaScript!</div>';
        typing.style.display = 'none';
        chatMessages.scrollTop = chatMessages.scrollHeight;
      }, 2000);
    }

    else if (['thanks', 'thank', 'thankyou', 'shukria'].indexOf(message) !== -1) {
  setTimeout(function() {
    chatMessages.innerHTML += '<div class="bot-message">You’re most welcome! 😊 Always happy to help — keep shining ✨</div>';
    typing.style.display = 'none';
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }, 2000);
}

    else if (['by', 'bye', 'allahhafiz',].indexOf(message) !== -1) {
      setTimeout(function() {
        chatMessages.innerHTML += '<div class="bot-message">Goodbye! 👋 Keep learning and building amazing websites. See you soon!</div>';
        typing.style.display = 'none';
        chatMessages.scrollTop = chatMessages.scrollHeight;
      }, 2000);
    }
    else {
      setTimeout(function() {
        chatMessages.innerHTML += '<div class="bot-message">Sorry, I didn’t catch that. Try asking about HTML, CSS, JavaScript, functions, or responsive design!</div>';
        typing.style.display = 'none';
        chatMessages.scrollTop = chatMessages.scrollHeight;
      }, 2000);
    }
  }
}
