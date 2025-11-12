
    const chatBox = document.getElementById("chatBox");
    const sendBtn = document.getElementById("sendBtn");
    const messageInput = document.getElementById("messageInput");

    // Load messages from LocalStorage
    let messages = JSON.parse(localStorage.getItem("chatMessages")) || [];

    // Display stored messages
    messages.forEach(msg => displayMessage(msg.text, msg.type, msg.time));

    // Send message on button click
    sendBtn.addEventListener("click", sendMessage);

    // Send message on Enter key press
    messageInput.addEventListener("keypress", e => {
      if (e.key === "Enter") sendMessage();
    });

    function sendMessage() {
      const text = messageInput.value.trim();
      if (text === "") return;

      const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

      // Add user's message
      const userMsg = { text, type: "sent", time };
      messages.push(userMsg);
      displayMessage(text, "sent", time);

      // Save to LocalStorage
      localStorage.setItem("chatMessages", JSON.stringify(messages));

      messageInput.value = "";

      // Simulate a received message
      setTimeout(() => {
        const replyText = "You said: " + text;
        const replyTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        const receivedMsg = { text: replyText, type: "received", time: replyTime };

        messages.push(receivedMsg);
        displayMessage(replyText, "received", replyTime);
        localStorage.setItem("chatMessages", JSON.stringify(messages));
      }, 1000);
    }

    function displayMessage(text, type, time) {
      const msgDiv = document.createElement("div");
      msgDiv.classList.add("message", type);
      msgDiv.innerHTML = `
        ${text}
        <span class="timestamp">${time}</span>
      `;
      chatBox.appendChild(msgDiv);
      chatBox.scrollTop = chatBox.scrollHeight;
    }
  
