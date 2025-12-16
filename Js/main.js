var siteNameInput=document.getElementById("SiteName");
var siteUrlInput=document.getElementById("SiteUrl");
var SearchInput=document.getElementById("search");
var sitesContainer=[];
if(localStorage.getItem("sites")!=null){
    sitesContainer= JSON.parse(localStorage.getItem("sites"));
    display();
}
display();
function setData(){
    if(regexName()&&regexUrl()&&Repeat()){
var product={
        name:siteNameInput.value,
        url:siteUrlInput.value
    }
    
    sitesContainer.push(product);
    localStorage.setItem("sites",JSON.stringify(sitesContainer));
    display();
    clear();
    Repeat();
    DeleteIcons();
    }
    
}
function display(){ 
    var cartona=``;
    for(var i=0;i<sitesContainer.length;i++){
        cartona+=`  <tr>
                    <td>${i}</td>
                    <td>${sitesContainer[i].name}</td>
                    <td><a href="${sitesContainer[i].url}" target=_blank class="btn btn-warning" "> <i class="fa-solid fa-eye me-2 text-white"></i>Vist</td>
                    <td><button class="btn btn-danger" onclick=" Delete(${i})"> <i class="fa-solid fa-trash me-2"></i>Delete</button></td>

                </tr>`
    }
    document.getElementById("data").innerHTML=cartona;
}

function Delete(index){
  sitesContainer.splice(index,1);
  display();
    localStorage.setItem("sites",JSON.stringify(sitesContainer));
    
}
function search(){
    var text=SearchInput.value;
      var cartona=``;
    for(var i=0;i<sitesContainer.length;i++){
        if(sitesContainer[i].name.toUpperCase().includes(text.toUpperCase())){
                 cartona+=`  <tr>
                    <td>${i}</td>
                    <td>${sitesContainer[i].name}</td>
                    <td><a href="${sitesContainer[i].url}" target=_blank class="btn btn-warning" "> <i class="fa-solid fa-eye me-2 text-white"></i>Vist</td>
                    <td><button class="btn btn-danger" onclick=" Delete(${i})"> <i class="fa-solid fa-trash me-2"></i>Delete</button></td>

                </tr>`
        }
   
    }
   
        document.getElementById("data").innerHTML=cartona;

}
function clear(){
    siteNameInput.value="";
    siteUrlInput.value="";
}
function DeleteAll(){
    sitesContainer.splice(0);
    console.log(sitesContainer);
    localStorage.setItem("sites",JSON.stringify(sitesContainer));
    display();
    
}
function regexUrl(){
    var messageError=document.getElementById("validUrl");    
    var term=/^(https?:\/\/)(www\.)?[-a-zA-Z0-9@:%._+~#=]{1,256}\.[a-z]{2,6}\b([-a-zA-Z0-9@:%_+.~#?&//=]*)$/;
    var text=siteUrlInput.value;
    if(term.test(text)){
siteUrlInput.classList.add("is-valid");
siteUrlInput.classList.remove("is-invalid");
messageError.classList.add("d-none");
return true;
    }
else{
siteUrlInput.classList.add("is-invalid");
siteUrlInput.classList.remove("is-valid");
messageError.classList.remove("d-none");
return false;
}

}
function regexName(){
    var messageError=document.getElementById("validName");    
      var text=siteNameInput.value
   var term=/^[A-Z][a-z]{2,9}$/;
   if(term.test(text)){
       siteNameInput.classList.add('is-valid');
    siteNameInput.classList.remove('is-invalid');
    messageError.classList.add("d-none");
    return true;
   }
   else{
      siteNameInput.classList.add('is-invalid');
    siteNameInput.classList.remove('is-valid');
    messageError.classList.remove("d-none");
    return false;
   }
}
function Repeat(){
    var message=document.getElementById("exampleModal");
    
    var resultName=siteNameInput.value;
    var resultUrl=siteUrlInput.value;
    for(var i=0;i<sitesContainer.length;i++){
        if(sitesContainer[i].name===resultName || sitesContainer[i].url===resultUrl){
            showModal();
           return false;
        }
        else{
            
        }
    }
             return true;

}
const modal = document.getElementById("confirmModal");
const cancelBtn = document.getElementById("cancelBtn");
const deleteBtn = document.getElementById("deleteBtn");

function showModal() {
  modal.style.display = "flex";
}

cancelBtn.onclick = () => {
  modal.style.display = "none";
};

window.onclick = (e) => {
  if (e.target === modal) {
    modal.style.display = "none";
  }
};
function DeleteIcons(){
    if(siteNameInput.value==""){
        siteNameInput.classList.remove("is-valid");
        siteNameInput.classList.remove("is-invalid");
        siteUrlInput.classList.remove("is-valid");
        siteUrlInput.classList.remove("is-invalid");
    }
}
