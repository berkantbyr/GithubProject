const form = document.querySelector("#searchForm");
const inputs = document.querySelector("#inputs");
const button1 = document.querySelector("#button1");
const button2 = document.querySelector("#button2");
const ClearButton = document.querySelector("#clearButton");

const github = new Github();
const ui = new UI();

runEventLists();



function runEventLists() {
    
    form.addEventListener("submit", getData);
    button1.addEventListener("click", getData);
    button2.addEventListener("click", clearData);
    document.addEventListener("DOMContentLoaded", runPageLoaded)
    ClearButton.addEventListener("click",ClearSearchedUser);
  
    
}

function ClearSearchedUser(){
    Storagex.clearAllSearchedUserFromStorage();
    ui.clearSearchedUsers();
}

function runPageLoaded(){
    ui.fillSearchedUserToUIFromStorage();
}


function getData(e) {
    const githubname = inputs.value.trim();
    if (githubname == null || githubname == "") {
        alert("Please enter a value!")
    } else {
        github.getData(githubname)
            .then(response => {
                Storagex.addSearchedUserToStorage(githubname);
                ui.addUserProfileToUI(response.user)
                document.querySelector("#ShowRepo").addEventListener("click", () => ui.addUserRepo(response.repo));  // Arama geçmişini tazele
                ui.fillSearchedUserToUIFromStorage();
            })
            .catch(error => console.log(error))
    }

    e.preventDefault();
}



function clearData(e) {
    inputs.value = "";
    inputs.focus();
}





