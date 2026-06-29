// =======================
// GLOBAL VARIABLES
// =======================

let totaltask = 0;
let todotask = 0;
let progresstask = 0;
let donetask = 0;
let overduetask = 0;


// =======================
/// issue of column height solved
// MODAL FUNCTIONS
// =======================

function pop() {
    document.getElementById("taskModal")
    .classList.remove("hidden");
}


function closepop() {
    document.getElementById("taskModal")
    .classList.add("hidden");
}



// =======================
// UPDATE STATS
// =======================

function updateStats(){

    document.getElementById("statTotal").innerText = totaltask;

    document.getElementById("statProgress").innerText = progresstask;

    document.getElementById("statCompleted").innerText = donetask;

    document.getElementById("statOverdue").innerText = overduetask;

     document.getElementById("countTodo").innerText = todotask;
    document.getElementById("countProgress").innerText = progresstask; // replace with your own variable if different
    document.getElementById("countDone").innerText = donetask;

    let rate = 0;


    if(totaltask > 0){

        rate = Math.round(
            (donetask / totaltask) * 100
        );

    }


    document.getElementById("statRate")
    .innerText = rate + "%";


    document.getElementById("statProgressFill")
    .style.width = rate + "%";


}




// =======================
// ADD TASK
// =======================


const taskForm = document.getElementById("taskForm");


taskForm.addEventListener("submit",function(e){


    e.preventDefault();



    let title =
    document.getElementById("taskTitle").value;


    let description =
    document.getElementById("taskDescription").value;


    let priority =
    document.getElementById("taskPriority").value;


    let dueDate =
    document.getElementById("taskDueDate").value;


    let column =
    document.getElementById("taskColumn").value;



    let id = Date.now();



    // COUNT TASK

    totaltask++;



    if(column === "To Do"){

        todotask++;

    }
    if(column === "In Progress"){

        progresstask++;

    }


    if(column === "Done"){

        donetask++;

    }



    // OVERDUE CHECK

    let today =
    new Date()
    .toISOString()
    .split("T")[0];


    if(dueDate < today){

        overduetask++;

    }




   let card = `

<div class="task-card"
     id="card-${id}"
     data-column="${
        column === "To Do" ? "listTodo" :
        column === "In Progress" ? "listProgress" :
        "listDone"
     }">

    <h3>${title}</h3>

    <p>${description}</p>

    <p>
        <b>Priority:</b> ${priority}
    </p>

    <p>
        <b>Due:</b> ${dueDate}
    </p>



        <div class="card-buttons">


            <button onclick="editTask(${id})">

            <i class="fa fa-edit"></i>

            </button>

            <button onclick="archiveTask(${id})">

    <i class="fa fa-box-archive"></i>

</button>

            <button onclick="deleteTask(${id})">

            <i class="fa fa-trash"></i>

            </button>


        </div>


    </div>

    `;



    if(column === "To Do"){


        document.getElementById("listTodo")
        .insertAdjacentHTML(
            "beforeend",
            card
        );


    }


    else if(column === "In Progress"){


        document.getElementById("listProgress")
        .insertAdjacentHTML(
            "beforeend",
            card
        );


    }


    else if(column === "Done"){


        document.getElementById("listDone")
        .insertAdjacentHTML(
            "beforeend",
            card
        );


    }



    taskForm.reset();


    closepop();


    updateStats();
let columns = document.querySelectorAll(".task-list");

let maxHeight = 0;


// find biggest column height
columns.forEach(column => {

    if(column.offsetHeight > maxHeight){
        maxHeight = column.offsetHeight;
    }

});


// set all columns same height
columns.forEach(column => {

    column.style.height = maxHeight + "px";

});

});





// =======================
// DELETE TASK
// =======================


function deleteTask(id){


    let card =
    document.getElementById(
        `card-${id}`
    );


    if(card){


        card.remove();


        totaltask--;


        updateStats();

    }
let columns = document.querySelectorAll(".task-list");

let maxHeight = 0;


// find biggest column height
columns.forEach(column => {

    if(column.offsetHeight > maxHeight){
        maxHeight = column.offsetHeight;
    }

});


// set all columns same height
columns.forEach(column => {

    column.style.height = maxHeight + "px";

});
}





// =======================
// EDIT TASK
// =======================


function editTask(id){


    let card =
    document.getElementById(
        `card-${id}`
    );


    if(card){


        let title =
        card.querySelector("h3").innerText;



        let desc =
        card.querySelectorAll("p")[0]
        .innerText;



        document.getElementById("taskTitle")
        .value = title;



        document.getElementById("taskDescription")
        .value = desc;



        card.remove();



        totaltask--;



        updateStats();



        pop();


    }
let columns = document.querySelectorAll(".task-list");

let maxHeight = 0;


// find biggest column height
columns.forEach(column => {

    if(column.offsetHeight > maxHeight){
        maxHeight = column.offsetHeight;
    }

});


// set all columns same height
columns.forEach(column => {

    column.style.height = maxHeight + "px";

});
}





// =======================
// THEME TOGGLE
// =======================


const themeBtn =
document.getElementById("themeToggleBtn");



let theme =
localStorage.getItem(
"zenith_kanban_theme"
) || "light";



if(theme === "dark"){


    document.body.classList.add(
        "dark-theme"
    );


    themeBtn.innerHTML =
    '<i class="fa-solid fa-sun"></i>';

}



if(themeBtn){


themeBtn.addEventListener(
"click",
function(){


    document.body.classList.toggle(
        "dark-theme"
    );



    let dark =
    document.body.classList.contains(
        "dark-theme"
    );



    if(dark){


        themeBtn.innerHTML =
        '<i class="fa-solid fa-sun"></i>';



        localStorage.setItem(
        "zenith_kanban_theme",
        "dark"
        );


    }
    else{


        themeBtn.innerHTML =
        '<i class="fa-solid fa-moon"></i>';



        localStorage.setItem(
        "zenith_kanban_theme",
        "light"
        );

    }


});


}
function archiveTask(id){

    let card = document.getElementById(`card-${id}`);


    if(card){

        card.classList.add("hidden");
        card.classList.add("archive");


    }

}
function archive() {

    let popup = document.getElementById("archivePopup");
    let archiveList = document.getElementById("archiveList");

    archiveList.innerHTML = "";

    // Find all archived cards
    let cards = document.querySelectorAll(".task-card.hidden.archive");

    cards.forEach(card => {

        // Show inside popup
        card.classList.remove("hidden");

        archiveList.appendChild(card);

    });

    popup.classList.remove("hidden");

}


function closeArchive() {

    let popup = document.getElementById("archivePopup");
    let archiveList = document.getElementById("archiveList");
    
    popup.classList.add("hidden");
    // Return cards to their original column
    let cards = archiveList.querySelectorAll(".task-card");

    cards.forEach(card => {

        card.classList.add("hidden");
        card.classList.add("archive");

        // Put back into original parent
        let column = card.dataset.column;

        document.getElementById(column).appendChild(card);

    });


}
// ==========================
// SEARCH MATCH FUNCTION
// ==========================
// ==============================
// MATCH AND POP CARD DETAILS
// ==============================
// ======================================
// SEARCH MATCH FUNCTION
// ======================================

function match(){


    // Get search input
    let input = document
        .getElementById("searchInput")
        .value
        .toLowerCase()
        .trim();



    // Save matched data
    let wtitle = "";
    let wdis = "";
    let wpriority = "";
    let wdate = "";

    let found = false;



    // Get all cards
    let cards = document.querySelectorAll(".task-card");



    // Loop through cards
    cards.forEach(function(card){


        // Get title
        let title = card
            .querySelector("h3")
            .innerText
            .toLowerCase();



        // Match title
        if(title.includes(input)){


            found = true;



            // Save matched values
            wtitle = card.querySelector("h3").innerText;

            wdis = card.querySelectorAll("p")[0].innerText;

            wpriority = card.querySelectorAll("p")[1].innerText;

            wdate = card.querySelectorAll("p")[2].innerText;


        }


    });



    // Remove old popup if exists
    let oldPopup = document.getElementById("searchPopup");

    if(oldPopup){
        oldPopup.remove();
    }





    // If found create popup card
    if(found){


        let popupCard = `

        <div class="popup-overlay" id="searchPopup">

            <div class="popup-card">


                <h2>${wtitle}</h2>


                <p>${wdis}</p>


                <p>${wpriority}</p>


                <p>${wdate}</p>



                <button onclick="closeSearchPopup()">
                    Close
                </button>


            </div>

        </div>

        `;



        document.body.insertAdjacentHTML(
            "beforeend",
            popupCard
        );



    }else{


        // Not found popup

        let popupCard = `

        <div class="popup-overlay" id="searchPopup">

            <div class="popup-card">


                <h2>
                    Sorry, can't find
                </h2>


                <button onclick="closeSearchPopup()">
                    Close
                </button>


            </div>

        </div>

        `;



        document.body.insertAdjacentHTML(
            "beforeend",
            popupCard
        );

    }


}





// ======================================
// CLOSE POPUP
// ======================================

function closeSearchPopup(){

    document
    .getElementById("searchPopup")
    .remove();

}



// ======================================
// SEARCH FORM
// ======================================

document
.getElementById("searchForm")
.addEventListener("submit", function(e){

    e.preventDefault();

    match();

});