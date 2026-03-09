// initialize empty array name as groceries

let groceries=[];
let editIndex= -1
let idx=0;

const gItemName = document.getElementById("gItemName");
const brandName = document.getElementById("brandName");
const quantity=document.getElementById("quantity");
//const grocImg=document.getElementById("")
const groceryTable = document.getElementById("groceryTable");
const addBtn = document.getElementById("addBtn");
const searchInput = document.getElementById("search");

const imginput = document.getElementById('imageInput');
const preview = document.getElementById('imagePreview');

const pimage = document.getElementById('pimage');          // edit modal popup ctrls
const imgPreview = document.getElementById('imgPreview');  //


document.addEventListener("DOMContentLoaded", function () {
imginput.addEventListener('change', function() {
    const file = this.files[0];
   
     preview.src = URL.createObjectURL(file);
        preview.style.display = 'block';
    if (file) {
        preview.onload = function(e){
            URL.revokeObjectURL(preview.src);
        };
    }
       
});
pimage.addEventListener('change', function() {
    const file = this.files[0];
   
     imgPreview.src = URL.createObjectURL(file);
        imgPreview.style.display = 'block';
    if (file) {
        imgPreview.onload = function(e){
            URL.revokeObjectURL(imgPreview.src);
        };
    }
       
});
});
// add groery item funtion
// ADD GROCERY (Normal Function)
function addGrocery()
 {

    
    if (gItemName.value === "" || brandName.value === "" || quantity.value==="") 
        {
        alert("Fill all fields");
        return;
    }

    if (editIndex === -1) {
        groceries.push({            
            name: gItemName.value,
            brand: brandName.value,
            quantity:quantity.value,
            picture:imginput.files[0]
        });
    } 
    // replace the existing grocery item
    else   
         {
        groceries[editIndex] = {
            name: gItemName.value,
            brand: brandName.value,
            quantity:quantity.value,
            picture:imginput.files[0]
        };
        editIndex = -1;
    }

     clearForm();
    displayGroceries(groceries);
}


function clearForm() {
    gItemName.value = "";
    brandName.value = "";
    quantity.value="";
    imginput.value="";
    preview.src="";
    preview.style.display = 'none';
}

//seperate the array to individual



// DISPLAY GROCERIES (Arrow Function)  groceries--data  (a,b,c )

const displayGroceries = (data) => {
    groceryTable.innerHTML = "";

    data.forEach((grocery, index) => {
        //alert(grocery.picture);
       // debugger;
        const imgsrc=URL.createObjectURL(grocery.picture)
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${index + 1}</td>
            <td>${grocery.name}</td>
            <td>${grocery.brand}</td>
            <td>${grocery.quantity}</td>
            <td><img src=${imgsrc} alt='picture' style="max-width: 100px;max-height:100px;"/></td>
            <td>
                <button class="edit" onclick="editGrocery(${index})">Edit</button>
                <button class="delete" onclick="deleteGrocery(${index})">Delete</button>
            </td>
        `;

        groceryTable.appendChild(row);
    });
};


//Edit the book details

function editGrocery(id)
{
     document.getElementById('customDialog').style.display = 'block';
    document.getElementById('overlay').style.display = 'block';
    document.getElementById('validationText').style.display="none"
    const groc=groceries[id];

    document.getElementById('pitemName').value=groc.name;
    document.getElementById('pbrandName').value=groc.brand;
    document.getElementById('pQuantity').value=groc.quantity;
    document.getElementById('imgPreview').src=URL.createObjectURL(groc.picture);


    document.getElementById('saveGrocery').addEventListener('click',function(){
        //alert('called')
        const itemName=document.getElementById('pitemName').value;
        const brandName=document.getElementById('pbrandName').value;
        var subGroceries=groceries.toSpliced(id,1);
        
        //debugger;
        const filtered = subGroceries.filter(grocery =>
            grocery.name.toLowerCase().includes(itemName.toLowerCase()) &&
            grocery.brand.toLowerCase().includes(brandName.toLowerCase()) 
         );

        
        if(filtered.length<=0){
            groceries[id].name=document.getElementById('pitemName').value;
            groceries[id].brand=document.getElementById('pbrandName').value;
            groceries[id].quantity=document.getElementById('pQuantity').value;
            
            groceries[id].picture=document.getElementById('pimage').files[0];
            displayGroceries(groceries);
           
            document.getElementById('customDialog').style.display = "none";
            document.getElementById('overlay').style.display = 'none';
        }
        else
        {
            document.getElementById('validationText').style.display="block"
        }
    });

    document.getElementById('closeModalBtn').addEventListener("click", function(){ 
        document.getElementById('customDialog').style.display = "none";
        document.getElementById('overlay').style.display = 'none';
    });
    
}

// function saveGrocery(id){
// groceries.forEach((grocery, index) => { 

// });


//}

function deleteGrocery(id)
{
    groceries.splice(id,1);
    displayGroceries(groceries);

}


// FILTER GROCERIES (Arrow Function)
const filterGroceries = () => {
    const searchValue = searchInput.value.toLowerCase();

    const filtered = groceries.filter(grocery =>
        grocery.name.toLowerCase().includes(searchValue) ||
        grocery.brand.toLowerCase().includes(searchValue) //||
       // grocery.quantity.toLowerCase().includes(searchValue)
    );

    displayGroceries(filtered);
};