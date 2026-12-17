const form = document.querySelector<HTMLFormElement>("#student")
const name = document.querySelector<HTMLInputElement>("#name")
const age = document.querySelector<HTMLInputElement>("#age")
const email = document.querySelector<HTMLInputElement>("#email")
const btn= document.querySelector<HTMLButtonElement>("#sub")
const rslt= document.querySelector<HTMLParagraphElement>("#par")
const select = document.querySelector<HTMLSelectElement>("#student-select")
if (form === null || name === null || age === null || email === null || btn === null  || rslt === null || select === null) {
  throw new Error("One or more required elements not found");
}

form.addEventListener("submit", (submit : Event) => {
    submit.preventDefault();
    
    const namev = name.value.trim();
    const agev = age.value;
    const emailv = email.value.trim();
    const selectv = select?.value;
    
  rslt.textContent = `hi ${namev} ur age sweetie is ${agev} and ur email is ${emailv} and u selcted ${selectv}     hava a nice day !!! `; 
    
})
