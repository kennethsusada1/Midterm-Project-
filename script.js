// script.js

// Get references to the elements
const btnAboutMe = document.getElementById('btn-aboutme');
const infoDiv = document.getElementById('info');
const profileDiv = document.querySelector('.profile');
const body = document.body;

// Function to generate a random color
function getRandomColor() {
  const letters = '0123456789ABCDEF';
  let color = '#';
  for (let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }
  return color;
}

// Add event listener to the button
btnAboutMe.addEventListener('click', function() {
  // Toggle the visibility of the info div
  infoDiv.classList.toggle('hide');
  
  // Change the background color of the body to a random color
  body.style.backgroundColor = getRandomColor();
  
  // Change the text of the paragraph in the profile
  const profileP = profileDiv.querySelector('p');
  if (profileP.textContent === 'I am a Beginner Developer based in PH') {
    profileP.textContent = 'Welcome to my profile! Click again to change.';
  } else {
    profileP.textContent = 'I am a Beginner Developer based in PH';
  }
});
