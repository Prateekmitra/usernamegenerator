const emailInput = document.getElementById("n1");
    const passwordInput = document.getElementById("n2");
    const message = document.getElementById("n3");
    const button = document.getElementById("generate");

    
    function generateUsername(emailOrPhone) {
      const randomNum = Math.floor(Math.random() * 1000);
      let namePart;


      if (emailOrPhone.includes("@")) {
        namePart = emailOrPhone.split("@")[0];
      } else {
        namePart = "user" + emailOrPhone.slice(-4);
      }

   return namePart + randomNum;
    }

    button.addEventListener("click", () => {
      const emailOrPhone = emailInput.value.trim();
      const password = passwordInput.value.trim();

      if (emailOrPhone === "" || password === "") {
        message.innerText = "⚠️ Please enter both email/phone and password.";
        message.style.color = "red";
      } else {
        const username = generateUsername(emailOrPhone);
        message.innerHTML = `✅ Your username is: <strong>${username}</strong>`;
        message.style.color = "green";
      }
    });