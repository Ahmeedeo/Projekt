const groceryForm = document.querySelector(`#item-form`);
const groceryInput = document.querySelector(`#item-input`);
const groceryList = document.querySelector(`#item-list`);
const clearalert = document.querySelector(`#clear`);

//Funktion för att hantera tillägg av ny vara att köpa...
const handleAddGrocery = (e) => 
    e.preventDefult();
    

    const grocery = groceryInput.value;

    if (grocery.length === 0) {
        const errorMsg = createErrorMessage
        ("Du måste !!");

        document.querySelector(`.message-container`).appendChild(errorMsg);

        return errorMsg;
    };


    
    const addGroceryToDom = (grocery) =>
{

    
    const item = document.createElement(`li`);
    item.appendChild(document.createTextNode(grocery));

    const button = document.createElement("button");
    button.classList.add(`btn-link`, `text-red`);
   
    const icon = document.createElement(`i`);
    icon.classList.add(`fa-regular`, `fa-trash-can`);

    icon.appendChild(icon);
    item.appendChild(button);
    groceryList.appendChild(item);


};

const createEroorMessage = (message) => {
    const erroDiv = document.createElement(`div`);
    erroDiv.setAttribute("id", "error-message");
    erroDiv.classList.add(`error-message`, `show`);
    return errorDiv;
};



const handleClickGrocery = (e) => {
    if (e.target.parentElement.classList.contains(`btn-link`)) {
       const item = e.target.parentElement.parentElement;
       item.remove();
    }
};

    const handleClearList = () => {
        while(groceryList.firstChild) {
            groceryList.removeChild(groceryList.firstChild);
        }
    };




groceryForm.addEventListener(`submit`, handleAddGrocery);
clearAll.addEventListener(`click`, handleAddGrocery);
groceryList.addEventListener(`clikc`, handleAddGrocery);
