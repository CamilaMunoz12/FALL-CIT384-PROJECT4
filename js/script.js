// When the button is clicked, run this function
document.querySelector('#load-data').addEventListener('click', async () => {
    const output = document.querySelector('#data-output');

    try {
        const response = await fetch('data.json'); // Ask the server for the file
        const data = await response.json(); // Turn the JSON text into a JavaScript object
        output.textContent = data.message; // Show the message on the page
    } catch (error) {
        // If anything goes wrong, show this message
        output.textContent = 'Sorry, the data could not be loaded.';
    }
});