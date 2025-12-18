console.log("start");
// REMOVED: generateColor(); ← Delete this

function generatePalette(){
    console.log('button clicked');
    for(let i=1 ; i<=5 ; i++){
        generateColor(i);
    }
}

function applyColor(color, i){
    let name = document.getElementById(`color-box-${i}`);
    name.style.backgroundColor = color;

    let colorName = document.getElementById(`color${i}`);
    colorName.innerText = color;    
}

function generateColor(i){
    let color = "#";
    for(let index=1 ; index<=6 ; index++){
        let randonNumber = Math.floor((Math.random()*16));
        color += randonNumber.toString(16);
    }
    console.log(color);
    applyColor(color, i);
}

// Wait for page to load before adding event listeners
document.addEventListener('DOMContentLoaded', () => {
    // Add click event to all color boxes
    document.querySelectorAll('.actual-color').forEach((box, index) => {
        box.addEventListener('click', () => {
            const colorCode = document.getElementById(`color${index + 1}`).textContent;
            copyToClipboard(colorCode);
        });
    });

    // Add click event to all copy icons
    document.querySelectorAll('[id^="copy"]').forEach((icon, index) => {
        icon.addEventListener('click', () => {
            const colorCode = document.getElementById(`color${index + 1}`).textContent;
            copyToClipboard(colorCode);
        });
    });
});

// Function to copy text to clipboard
function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        alert(`Copied: ${text}`);
    }).catch(err => {
        console.error('Failed to copy:', err);
    });
}