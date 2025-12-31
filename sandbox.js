document.addEventListener('DOMContentLoaded', function() {
    // Select the profile picture element
    const profilePic = document.getElementById('profilePic');

    // Define the click handler function
    function handlePicClick() {
        // Change the border color to the accent color for a brief moment
        profilePic.style.borderColor = '#FFC0CB'; 
        
        // Simple visual feedback using a class (defined in CSS)
        profilePic.classList.add('pop-effect');

        // Display a simple alert/popup
        alert("Hello! You found the interactive element. Welcome to my page!");

        // Remove the class after the alert is closed to reset the effect
        setTimeout(() => {
            profilePic.classList.remove('pop-effect');
            profilePic.style.borderColor = '#FFC0CB'; // Reset border color
        }, 300); // 300ms matches the CSS transition time
    }

    // Attach the click event listener
    if (profilePic) {
        profilePic.addEventListener('click', handlePicClick);
    }
});