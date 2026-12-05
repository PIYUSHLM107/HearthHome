

 // Step 1: Select the button element from the HTML document using its ID
        const welcomeButton = document.getElementById('welcomeBtn');

        // Step 2: Define a function that runs when the user clicks the button
        function showWelcomeMessage() {
            alert("Welcome to Hearth & Home! Pour yourself a warm cup of tea and make yourself at home.");
        }

        // Step 3: Attach a 'click' event listener to the button
        welcomeButton.addEventListener('click', showWelcomeMessage);