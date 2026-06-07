var myForm = document.getElementById("myForm");
var nameInput=document.getElementById("fullNameInput");
var phoneInput=document.getElementById("phoneNumberInput");
var mailInput=document.getElementById("emailInput");
var addressInput=document.getElementById("ddressInput");
var imgInput=document.getElementById("imgInput");
var groupInput=document.getElementById("groupInput");
var noteInput=document.getElementById("noteInput");
var box1Input=document.getElementById("box1Input");
var box2Input=document.getElementById("box2Input");
var rowData=document.getElementById("show-data")
var firstchart=document.getElementById("fchart")
var favourites=document.getElementById("favourite")
var emergencys=document.getElementById("Emergency")
var totalEs=document.getElementById("totalE")
var totalFs=document.getElementById("totalF")
var totals=document.getElementById("total")
var searchInput=document.getElementById("search")
var   indexUpDate=null;
var isEditing = false;
var isActive = false;

var patterns = {
    name:    /^[a-zA-Zا-ي\s]{3,}$/,
    phone:   /^(010|011|012|015)[0-9]{8}$/,
    mail:    /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
    address: /^.{3,}$/,
    group:   /^(?!select a group).{2,}$/,
}


var messages = {
    name:    { title: "Invalid Name",    text: "Name must be at least 3 letters (English or Arabic only)   " },
    phone:   { title: "Invalid Phone",   text: "Please enter a valid Egyptian phone number (e.g., 01012345678)" },
    mail:    { title: "Invalid Email",   text: "Please enter a valid email address (e.g., name@example.com)  " },
    address: { title: "Invalid Address", text: "Address must be at least 3 characters "  },
    group:   { title: "Invalid Group",   text: "Please select a group " },
}


function validateInput(input, pattern, message) {
    var errorEl = document.getElementById(input.id + "-error");

    if (pattern.test(input.value.trim())) {
        input.style.border    = "2px solid green";
        errorEl.textContent   = "";
        errorEl.style.display = "none";
        return true;
    } else {
        input.style.border    = "2px solid red";
        errorEl.textContent   = message.text;   
        errorEl.style.display = "block";
        return false;
    }
}


function validateAll() {
    var v1 = validateInput(nameInput,    patterns.name,    messages.name);
    var v2 = validateInput(phoneInput,   patterns.phone,   messages.phone);
    var v3 = validateInput(mailInput,    patterns.mail,    messages.mail);
    var v4 = validateInput(addressInput, patterns.address, messages.address);
    var v5 = validateInput(groupInput,   patterns.group,   messages.group);

    
    if (!v1) { showAlert(messages.name);    return false; }
    if (!v2) { showAlert(messages.phone);   return false; }
    if (!v3) { showAlert(messages.mail);    return false; }
    if (!v4) { showAlert(messages.address); return false; }
    if (!v5) { showAlert(messages.group);   return false; }

    return true;
}


function showAlert(message) {
    Swal.fire({
        icon:             'error',
        title:            message.title,
        text:             message.text,
        confirmButtonText:'OK',
        confirmButtonColor: '#7066e0',
    });
}



nameInput.addEventListener("input", function() { 
    if(this.value.length > 0) {
        validateInput(nameInput, patterns.name, messages.name);
    } else {
      
        this.style.border = "";
        document.getElementById("fullNameInput-error").style.display = "none";
    }
});

phoneInput.addEventListener("input", function() { 
    if(this.value.length > 0) {
        validateInput(phoneInput, patterns.phone, messages.phone);
    } else {
        this.style.border = "";
        document.getElementById("phoneNumberInput-error").style.display = "none";
    }
});

mailInput.addEventListener("input", function() { 
    if(this.value.length > 0) {
        validateInput(mailInput, patterns.mail, messages.mail);
    } else {
        this.style.border = "";
        document.getElementById("emailInput-error").style.display = "none";
    }
});

addressInput.addEventListener("input", function() { 
    if(this.value.length > 0) {
        validateInput(addressInput, patterns.address, messages.address);
    } else {
        this.style.border = "";
        document.getElementById("ddressInput-error").style.display = "none";
    }
});

groupInput.addEventListener("change", function() { 
    validateInput(groupInput, patterns.group, messages.group);
});

document.getElementById("showBtn").onclick = function () {
    myForm.style.display = "block";
    isEditing = false;  
    editIndex = null;  
    claerForm();        
    
};


document.getElementById("add").onclick = function (e) {
    e.preventDefault();

    if (!validateAll()) return;

    myForm.style.display = "none";
    if (isEditing) {
        upDateProduct();
    } else {
        addContact();
    }
}

document.getElementById("hideBtn").onclick = function () {
    myForm.style.display = "none";
    
};
document.getElementById("hideBtn1").onclick = function () {
    myForm.style.display = "none";
     
};


if(localStorage.getItem('Contacts')!= null) {
var ContactList =JSON.parse(localStorage.getItem('Contacts'));
} 
else {
    var ContactList=[]
}
display(ContactList);


function addContact() {

    var Contact={
        name:nameInput.value,
        phone:phoneInput.value,
        mail:mailInput.value,
        address:addressInput.value,
        img:'imgs/' + imgInput.files[0]?.name,
        group:groupInput.value,
        note:noteInput.value,
        box1: box1Input.checked,
        box2: box2Input.checked
    }
    ContactList.push(Contact);
    localStorage.setItem("Contacts",JSON.stringify(ContactList));
   
    display(ContactList);
    claerForm();
    Swal.fire({
    icon:   'success',
    title:  'Added!',
    text:   'Contact has been added successfully.',
    timer:  500,        
    showConfirmButton: false,  
});
}

function claerForm(){
    nameInput.value=null;
    phoneInput.value=null;
    mailInput.value=null;
    addressInput.value=null;
    groupInput.value=null;
    noteInput.value=null;
    box1Input.value=null;
    box2Input.value=null;
}



function display(arr) {
    var content = ``
    var contentF = ``
    var contentE = ``
    var contentTotal = 0
    var contentToltalF = 0
    var contentToltalE = 0

    for (var i = 0; i < arr.length; i++) {
        var boxUI = "";

        if (arr[i].box1) {
            boxUI += `
                <div class="w-f my-2 rounded-3 ms-2 mt-3 px-2 py-1 bg-90 d-inline-block">
                    <span class="text-white fw-bolder">Favorite</span>
                </div>
            `;
        }

        if (arr[i].box2) {
            boxUI += `
                <div class="w-f color-12 my-2 rounded-3 ms-2 mt-3 bg-14 px-2 py-1 d-inline-block">
                    <span class="color-8">Emergency</span>
                </div>
            `;
        }

        content += `
            <div class="col-md-6">
                <div class="content bg-w rounded-4">
                    <div class="d-flex gap-3 p-3 ps-4">
                            <div class="char-sty text-center d-flex align-items-center fw-bolder fs-4 justify-content-center text-white rounded-3"
                                style="${arr[i].img && arr[i].img !== 'imgs/undefined' ? `background-image: url(${arr[i].img}); background-size: cover; background-position: center;` : ''}">
                                ${arr[i].img && arr[i].img !== 'imgs/undefined' 
                                    ? '' 
                                    : arr[i].name ? arr[i].name.split(" ").map(w => w[0]).join("") : ""}
                            </div>
                        <div>
                            <span class="d-block fw-bolder">${arr[i].name}</span>
                            <div class="d-flex gap-2 pt-1">
                                <div class="style-div2 d-flex justify-content-center align-items-center rounded-3 p-1">
                                    <i class="fa-solid fa-phone color4 fs-7"></i>
                                </div>
                                <span class="d-block color2 align-self-center">${arr[i].phone}</span>
                            </div>
                        </div>
                    </div>
                    <div class="d-flex gap-2 ps-4 pt-1">
                        <div class="style-div3 d-flex justify-content-center align-items-center rounded-3 p-1">
                            <i class="fa-solid fa-envelope color5"></i>
                        </div>
                        <span class="d-block color2 align-self-center">${arr[i].mail}</span>
                    </div>
                    <div class="d-flex gap-2 ps-4 pt-2">
                        <div class="style-div4 d-flex justify-content-center align-items-center rounded-3 p-1">
                            <i class="fa-solid fa-location-dot color6"></i>
                        </div>
                        <span class="d-block color2 align-self-center">${arr[i].address}</span>
                    </div>
                    <div class="my-2 rounded-3 ms-4 mt-3 bg-9 px-2 py-1 d-inline-block">
                        <span class="color-8">${arr[i].group}</span>
                    </div>
                    ${boxUI}
                    <div class="bg-6 mt-3 ps-4 py-3 d-flex justify-content-between">
                        <div class="d-flex gap-2">
                            <button class="style-div6 d-flex justify-content-center align-items-center rounded-3 p-1 border-0 style-div7">
                                <i class="fa-solid fa-phone color6 fs-7"></i>
                            </button>
                            <a href="mailto:${arr[i].mail}" class="text-decoration-none">
                                <button class="style-div3 d-flex justify-content-center align-items-center rounded-3 border-0 p-1">
                                    <i class="fa-solid fa-envelope color5"></i>
                                </button>
                            </a>
                        </div>
                        <div class="align-self-center d-flex gap-3 pe-3">

                            
                            <button class="btn-favorite d-flex justify-content-center align-items-center rounded-3 p-1 border-0 bg-white" data-index="${i}">
                                <i class="fa-${arr[i].box1 ? 'solid text-warning' : 'regular color2'} fa-star"></i>
                            </button>

                           
                            <button class="btn-emergency d-flex justify-content-center align-items-center rounded-3 p-1 border-0 bg-white" data-index="${i}">
                                <i class="fa-${arr[i].box2 ? 'solid text-danger fa-heart-crack ' : 'regular  color2'} fa-heart"></i>
                            </button>

                            <button onclick="showFormFunc(${i})" type="button" class="d-flex justify-content-center align-items-center rounded-3 p-1 border-0 bg-white">
                                <i class="fa-solid fa-pen color2"></i>
                            </button>
                            <button onclick="deleteContect(${i})" class="d-flex justify-content-center align-items-center rounded-3 p-1 border-0 bg-white">
                                <i class="fa-solid fa-trash color2"></i>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `

        if (arr[i].box1) {
            contentF += `
                <div class="d-flex gap-3 p-2 ps-3 justify-content-between bg-11 mt-3 rounded-3">
                    <div class="d-flex gap-2">
                           <div class="char-sty text-center d-flex align-items-center fw-bolder fs-4 justify-content-center text-white rounded-3"
                                style="${arr[i].img && arr[i].img !== 'imgs/undefined' ? `background-image: url(${arr[i].img}); background-size: cover; background-position: center;` : ''}">
                                ${arr[i].img && arr[i].img !== 'imgs/undefined' 
                                    ? '' 
                                    : arr[i].name ? arr[i].name.split(" ").map(w => w[0]).join("") : ""}
                            </div>
                        <div>
                            <span class="d-block fw-bolder">${arr[i].name}</span>
                            <div class="d-flex gap-2 pt-1">
                                <span class="d-block color2 align-self-center">${arr[i].phone}</span>
                            </div>
                        </div>
                    </div>
                    <div class="style-div22 bg12 d-flex justify-content-center align-items-center rounded-3 p-1 align-self-center">
                        <i class="fa-solid fa-phone color6 fs-6"></i>
                    </div>
                </div>
            `
            contentToltalF++;
        }

        if (arr[i].box2) {
            contentE += `
                <div class="d-flex gap-3 p-2 ps-3 justify-content-between bg-11 mt-3 rounded-3">
                    <div class="d-flex gap-2">
                             <div class="char-sty text-center d-flex align-items-center fw-bolder fs-4 justify-content-center text-white rounded-3"
                                style="${arr[i].img && arr[i].img !== 'imgs/undefined' ? `background-image: url(${arr[i].img}); background-size: cover; background-position: center;` : ''}">
                                ${arr[i].img && arr[i].img !== 'imgs/undefined' 
                                    ? '' 
                                    : arr[i].name ? arr[i].name.split(" ").map(w => w[0]).join("") : ""}
                            </div>
                        <div>
                            <span class="d-block fw-bolder">${arr[i].name}</span>
                            <div class="d-flex gap-2 pt-1">
                                <span class="d-block color2 align-self-center">${arr[i].phone}</span>
                            </div>
                        </div>
                    </div>
                    <div class="style-div22 bg-12 d-flex justify-content-center align-items-center rounded-3 p-1 align-self-center">
                        <i class="fa-solid fa-phone text-danger fs-6"></i>
                    </div>
                </div>
            `
            contentToltalE++;
        }
    }

    var total = arr.length
    contentTotal = total

    rowData.innerHTML = content
    favourites.innerHTML = contentF
    emergencys.innerHTML = contentE
    totals.innerHTML = contentTotal
    totalEs.innerHTML = contentToltalE
    totalFs.innerHTML = contentToltalF
}



document.getElementById("show-data").addEventListener("click", function (e) {

    
    var btnF = e.target.closest(".btn-favorite");
    if (btnF) {
        var index = btnF.dataset.index;
        ContactList[index].box1 = !ContactList[index].box1;
        localStorage.setItem("Contacts", JSON.stringify(ContactList));
        display(ContactList);
    }

    var btnE = e.target.closest(".btn-emergency");
    if (btnE) {
        var index = btnE.dataset.index;
        ContactList[index].box2 = !ContactList[index].box2;
        localStorage.setItem("Contacts", JSON.stringify(ContactList));
        display(ContactList);
    }

})



function deleteContect(contactIndex) {
    Swal.fire({
        icon:               'warning',
        title:              'Delete Contact?',
        text:               `Are you sure you want to delete ${ContactList[contactIndex].name}? This action cannot be undone.`,
        showCancelButton:    true,
        confirmButtonText:  'Yes, delete it!',
        cancelButtonText:   'Cancel',
        confirmButtonColor: '#e74c3c',
        cancelButtonColor:  '#6c757d',
    }).then((result) => {
        if (result.isConfirmed) {
            ContactList.splice(contactIndex, 1);
            localStorage.setItem("Contacts", JSON.stringify(ContactList));
            display(ContactList);

           
            Swal.fire({
                icon:               'success',
                title:              'Deleted!',
                text:               'Contact has been deleted successfully.',
                confirmButtonColor: '#7066e0',
            });
        }
    });
}


function seacrh() {
    var searchlist=[];
    for(var i=0 ;i<ContactList.length;i++) {
        if(ContactList[i].name.toLocaleLowerCase().includes(searchInput.value.toLocaleLowerCase())) {
            searchlist.push(ContactList[i]);
        }
       else if(ContactList[i].phone.includes(searchInput.value)) {
            searchlist.push(ContactList[i]);
        }
       else if(ContactList[i].mail.includes(searchInput.value)) {
            searchlist.push(ContactList[i]);
        }
    }
  display(searchlist);
}

function showFormFunc(index) {
    myForm.style.display = "block";
     isEditing = true;              
     indexUpDate=index;
     nameInput.value=ContactList[index].name
     phoneInput.value=ContactList[index].phone
     mailInput.value=ContactList[index].mail
     addressInput.value=ContactList[index].address
     groupInput.value=ContactList[index].group
     noteInput.value=ContactList[index].note
    box1Input.checked  = ContactList[index].box1;
    box2Input.checked  = ContactList[index].box2;


}
function upDateProduct() {
    if (!validateAll()) return; 
    ContactList[indexUpDate].name=nameInput.value
    ContactList[indexUpDate].phone= phoneInput.value
    ContactList[indexUpDate].mail= mailInput.value
    ContactList[indexUpDate].address=addressInput.value
    ContactList[indexUpDate].group=groupInput.value
    ContactList[indexUpDate].note= noteInput.value
    ContactList[indexUpDate].box1=box1Input.checked
    ContactList[indexUpDate].box2=box2Input.checked
    ContactList[indexUpDate].img ='imgs/' + imgInput.files[0]?.name
    localStorage.setItem("Contacts",JSON.stringify(ContactList));
    display(ContactList);
    claerForm();
    isEditing = false;  
    indexUpDate = null;
  
}




