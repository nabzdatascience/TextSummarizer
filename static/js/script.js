// script.js

// Function to handle the text summarization
function summarizeText() {
  // Get the input text from the textarea
  const inputText = document.getElementById('input-text').value;

  // Check if the input text is not empty
  if (inputText.trim() === '') {
    alert('Please enter some text to summarize.');
    return;
  }

  // Disable the summarize button to prevent multiple requests
  const summarizeButton = document.getElementById('summarize-button');
  summarizeButton.disabled = true;
  summarizeButton.textContent = 'Summarizing...';

  // Send a POST request to the Flask server to get the summary
  axios.post('/summarize', { text: inputText })
    .then(response => {
      // Display the summary
      const summaryText = response.data.summary;
      document.getElementById('summary-container').innerHTML = `<h3>Summary:</h3><p>${summaryText}</p>`;

      // Re-enable the summarize button
      summarizeButton.disabled = false;
      summarizeButton.textContent = 'Summarize';
    })
    .catch(error => {
      console.error('Error:', error);
      alert('An error occurred while summarizing the text.');

      // Re-enable the summarize button
      summarizeButton.disabled = false;
      summarizeButton.textContent = 'Summarize';
    });
}

// Add event listener to the summarize button
document.getElementById('summarize-button').addEventListener('click', summarizeText);

