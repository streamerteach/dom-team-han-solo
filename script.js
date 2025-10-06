window.onload = function() {
    // Lyssna efter händelser
    const profiles = Array.from(document.getElementsByClassName('profile-img'));

    profiles.forEach(img => {
        img.addEventListener('mouseover', () => effectOn(img.id));
        img.addEventListener('mouseout', () => effectOff(img.id));

        img.addEventListener('click', editTitle);
    });

};

var editTitle = function(e) {
    // Ändra "team-title"
    const member = e.target.closest('.team-member');

    const titleElement = member.querySelector('.team-title');

    const newTitle = prompt("Ange ny arbetstitel:");
    if (newTitle) {
        titleElement.textContent = newTitle;
    }
};

function effectOn(id){
    // Rita en ram runt personen, kanske lite drop shadow?
    document.getElementById(id).classList.add("hovering");
}

function effectOff(id){
    // Stäng av effekten när musen inte längre är ovanför personen
        document.getElementById(id).classList.remove("hovering");
}
