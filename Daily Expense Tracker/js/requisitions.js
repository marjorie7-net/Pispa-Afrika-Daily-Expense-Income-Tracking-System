// =============================================
// PISPA AFRIKA
// CASH REQUISITIONS
// PART 1
// =============================================

// ----------------------------
// ELEMENTS
// ----------------------------

const currentDate = document.getElementById("currentDate");

const employee = document.getElementById("employee");
const department = document.getElementById("department");
const amount = document.getElementById("amount");
const purpose = document.getElementById("purpose");

const submitBtn = document.getElementById("submitRequest");
const cancelBtn = document.getElementById("cancelRequest");
const newRequestBtn = document.getElementById("newRequestBtn");

const requestsContainer = document.getElementById("requestsContainer");

const toast = document.getElementById("toast");

const totalRequests=document.getElementById("totalRequests");

const pendingRequests=document.getElementById("pendingRequests");

const approvedRequests=document.getElementById("approvedRequests");

const rejectedRequests=document.getElementById("rejectedRequests");

const searchInput=document.getElementById("searchInput");

// ----------------------------
// STORAGE
// ----------------------------

let requisitions =
    JSON.parse(localStorage.getItem("pispaRequisitions")) || [];

// ----------------------------
// DATE
// ----------------------------

function showDate(){

    const today = new Date();

    currentDate.textContent =
        today.toLocaleDateString("en-UG",{

            weekday:"long",
            day:"numeric",
            month:"long",
            year:"numeric"

        });

}

showDate();

// ----------------------------
// SAVE REQUEST
// ----------------------------

submitBtn.addEventListener("click", saveRequest);

function saveRequest(){

    if(
        department.value.trim()==="" ||
        amount.value.trim()==="" ||
        purpose.value.trim()===""
    ){

        alert("Please complete all fields.");

        return;

    }

    const request={

        id:Date.now(),

        employee:employee.value,

        department:department.value,

        amount:Number(amount.value),

        purpose:purpose.value,

        date:new Date().toISOString(),

        status:"Pending"

    };

    requisitions.unshift(request);

    saveStorage();

    displayRequests();

    showToast();

    clearForm();

}

// ----------------------------
// STORAGE
// ----------------------------

function saveStorage(){

    localStorage.setItem(

        "pispaRequisitions",

        JSON.stringify(requisitions)

    );

    updatePendingCount();

}

    // ----------------------------
// UPDATE PENDING COUNT
// ----------------------------

function updatePendingCount(){

    const pending = requisitions.filter(

        r => r.status === "Pending"

    ).length;

    localStorage.setItem(

        "pendingRequisitionCount",

        pending

    );


}

// ----------------------------
// DISPLAY REQUESTS
// ----------------------------

function displayRequests(){

    requestsContainer.innerHTML="";

    requisitions.forEach(request=>{

        createCard(request);

    });
    updateSummary();

}

displayRequests();

// ----------------------------
// CREATE REQUEST CARD
// ----------------------------

function createCard(request){

    const card = document.createElement("div");

    card.className = "req-card";

    card.dataset.id = request.id;

    let badgeClass = "pending";

    if(request.status === "Approved"){
        badgeClass = "approved";
    }

    if(request.status === "Rejected"){
        badgeClass = "rejected";
    }

    let buttons = "";

    if(request.status === "Pending"){

        buttons = `

            <div class="actions">

                <button
                    class="approve-btn"
                    onclick="approveRequest(${request.id})">

                    Approve

                </button>

                <button
                    class="reject-btn"
                    onclick="rejectRequest(${request.id})">

                    Reject

                </button>

            </div>

        `;

    }else{

        buttons = `

            <div class="actions">

                <button
                    class="delete-btn"
                    onclick="deleteRequest(${request.id})">

                    Delete

                </button>

            </div>

        `;

    }

    card.innerHTML = `

        <div class="req-left">

            <h3>

                ${request.employee}

                <small> • ${request.department}</small>

            </h3>

            <div class="req-purpose">

                ${request.purpose}

            </div>

            <small>

                Requested ${formatDate(request.date)}

            </small>

        </div>

        <div class="req-right">

            <h2>

                ${money(request.amount)}

            </h2>

            <span class="badge ${badgeClass}">

                ${request.status}

            </span>

            ${buttons}

        </div>

    `;

    requestsContainer.appendChild(card);

}

// ----------------------------
// MONEY
// ----------------------------

function money(value){

    return "UGX " +

    Number(value).toLocaleString();

}

// ----------------------------
// DATE
// ----------------------------

function formatDate(date){

    return new Date(date).toLocaleDateString(

        "en-GB",

        {

            day:"numeric",

            month:"short",

            year:"numeric"

        }

    );

}

// ----------------------------
// CLEAR FORM
// ----------------------------

function clearForm(){

    department.value="";

    amount.value="";

    purpose.value="";

}

// ----------------------------
// CANCEL
// ----------------------------

cancelBtn.addEventListener(

    "click",

    clearForm

);

// ----------------------------
// NEW REQUEST
// ----------------------------

newRequestBtn.addEventListener("click",()=>{

    clearForm();

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});

// ----------------------------
// TOAST
// ----------------------------

function showToast(){

    toast.style.display="block";

    setTimeout(()=>{

        toast.style.display="none";

    },3000);

    // ----------------------------
// APPROVE REQUEST
// ----------------------------

window.approveRequest = function(id){

    requisitions = requisitions.map(request => {

        if(request.id === id){
            request.status = "Approved";
        }

        return request;

    });

    saveStorage();

    displayRequests();

}

// ----------------------------
// REJECT REQUEST
// ----------------------------

window.rejectRequest = function(id){

    requisitions = requisitions.map(request => {

        if(request.id === id){
            request.status = "Rejected";
        }

        return request;

    });

    saveStorage();

    displayRequests();

}

// ----------------------------
// DELETE REQUEST
// ----------------------------

window.deleteRequest = function(id){

    if(!confirm("Delete this requisition?")){
        return;
    }

    requisitions = requisitions.filter(request => request.id !== id);

    saveStorage();

    displayRequests();

}

}
function updateSummary(){

    totalRequests.textContent=requisitions.length;

    pendingRequests.textContent=

        requisitions.filter(

            r=>r.status==="Pending"

        ).length;

    approvedRequests.textContent=

        requisitions.filter(

            r=>r.status==="Approved"

        ).length;

    rejectedRequests.textContent=

        requisitions.filter(

            r=>r.status==="Rejected"

        ).length;

}
searchInput.addEventListener("keyup", function(){

    const value=this.value.toLowerCase();

    const cards=document.querySelectorAll(".req-card");

    cards.forEach(card=>{

        const text=card.innerText.toLowerCase();

        card.style.display=

            text.includes(value)

            ? "flex"

            : "none";

    });

});

const approveBtn = card.querySelector(".approve-btn");

approveBtn.addEventListener("click", () => {
    approveRequest(request.id);
});