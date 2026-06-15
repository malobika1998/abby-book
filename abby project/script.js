var desc = [

`Sixteen-year-old Cadence Sinclair spends summers on a private island with her wealthy family. A mysterious accident causes her memory loss, and she must uncover the truth.`,

`The Spiderwick Chronicles follows siblings Jared, Simon, and Mallory as they discover a hidden world filled with magical creatures and dangerous adventures.`,

`Jinx is a fantasy novel about a boy believed to be cursed. As he discovers magical powers, he learns the truth about himself and his destiny.`

];

function show_details(num, img){

    // Hide all description boxes first
    let allBoxes = document.getElementsByClassName("description_box");

    for(let box of allBoxes){
        box.style.display = "none";
    }

    // Show description for clicked book
    let box = img.nextElementSibling;

    box.innerHTML = desc[num];
    box.style.display = "block";
}