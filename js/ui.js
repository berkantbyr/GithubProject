class UI {
    constructor() {
        this.profileContentDiv = document.querySelector("#profileContentDiv");
        this.repoInformation = document.querySelector("#repoInformation");
        this.isShowRepo = true;
        this.searchedUsers = document.querySelector("#searchHistoryID");
        
    }


    fillSearchedUserToUIFromStorage(){
        const users=Storagex.getSearchedUserFromStorage();
        // Listeyi yeniden doldurmadan önce temizle
        this.searchedUsers.innerHTML="";
        if(users!=null && users.length>0){
            let rows = "";
            users.forEach(user =>{
                rows += `\n                        <tr>\n                            <td>${user}</td>\n                        </tr>`;
            });
            this.searchedUsers.innerHTML = `
                <table class="table table-dark table-striped">
                    <tbody>
                        ${rows}
                    </tbody>
                </table>
            `;
        }
    }
    addUserProfileToUI(user) {
        this.profileContentDiv.innerHTML = `
            <div class="col-sm1-12 col-md-4 col-lg-4">
                <div id="profileDiv">
                    <img id="profileIMG" src="${user.avatar_url == null ? "-" : user.avatar_url}" width="200" height="200">
                    <hr style="border: 1px solid rgb(0, 0, 0); width: 200px;">
                    <span>${user.name == null ? "-" : user.name}</span>
                </div>

            </div>
            <div id="Badge" class="col-sm-12 col-md-8 col-lg-8 mt-1  ">

                <button type="button" class="btn btn-primary ">
                    Followers <span class="badge text-bg-light">${user.followers == null ? "-" : user.followers}</span>
                </button>
                <button type="button" class="btn btn-success ">
                    Following <span class="badge text-bg-light">${user.following == null ? "-" : user.following}</span>
                </button>
                <button type="button" class="btn btn-secondary ">
                    Repositories <span class="badge text-bg-light">${user.public_repos == null ? "-" : user.public_repos}</span>
                </button>

                <div class="mt-3" id="information">
                    <div>
                        <img src="img/user.png" alt="" width="40px" height="40px">
                        <span>${user.company == null ? "-" : user.company}</span>
                    </div>
                    <br>
                    <div>
                        <img src="img/location.png" alt="" width="40px" height="40px">
                        <span>${user.location == null ? "-" : user.location}</span>
                    </div>
                    <br>
                    <div>
                        <img src="img/email.png" alt="" width="40px" height="40px">
                        <span>${user.email == null ? "-" : user.email}</span>
                    </div>
                    <br>
                    <div>
                        <a id="ShowRepo" href="#">View all repositories</a>
                    </div>
                </div>


            </div>`
        
    }

    checkMessage() {
        const showRepoLink = document.querySelector("#ShowRepo"); //bunu burda yakaladık çünkü en üste yazsaydım daha oluşmamış olacaktı.
        if (this.isShowRepo) {
            showRepoLink.textContent = "Show all repositories";
        } else {
            showRepoLink.textContent = "Close all repositories";
        }
    }



    addUserRepo(repos) {
        if (this.isShowRepo) {
            if (repos != 0 && repos.length > 0) {
                let counter = 1;
                repos.forEach(repo => {
                    this.repoInformation.innerHTML += `
                     <tr>
                        <th scope="row">${counter}</th>
                        <td>${repo.name}</td>
                        <td>${repo.created_at}</td>

                    </tr> `;
                    counter++;
                })
            }

            this.isShowRepo = false;
            this.checkMessage();
        } else {
            this.isShowRepo = true;
            this.checkMessage();
            this.repoInformation.innerHTML = "";
        }
    }

    clearSearchedUsers(){
        this.searchedUsers.innerHTML="";
    }
    clearInput(){
        this.githubNameInput.value="";
        this.profileContentDiv.innerHTML="";
        this.tableContent.innerHTML="";
    }

   
}   