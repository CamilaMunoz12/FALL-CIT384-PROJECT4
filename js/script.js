// When the button is clicked, run this function
document.querySelector('#load-data').addEventListener('click', async () => {
    const output = document.querySelector('#data-output');

    try {
        const response = await fetch('data.json'); // Ask the server for the file
        const data = await response.json(); // Convert JSON into a JavaScript object

        // Display the message and author on the page
        output.textContent = data.message + " - By " + data.author;

    } catch (error) {
        // Display an error message if the request fails
        output.textContent = 'Sorry, the data could not be loaded.';
    }
});