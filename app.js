const btn1= document.getElementById('btn-1');
const btn2= document.getElementById('btn-2');
const container = document.querySelector('.app-container');
const codeContainer = document.querySelector('.color-code');


let getHexValues = ()=> {
    let colorValues = "0123456789abcdef";
    let colorCode = "#";

    for(let i=0; i<6; i++){
     colorCode = colorCode + colorValues[Math.floor(Math.random() * 16)];
    }

    return colorCode;
}

let rgb1 = "#fff";
let rgb2 = "#111";

const hexColor1 = ()=> {
     rgb1 = getHexValues();
   document.body.style.backgroundImage = `linear-gradient(to right, ${rgb1}, ${rgb2})`;
   btn1.innerText = rgb1;
  codeContainer.innerHTML = `background-image: linear-gradient(to right, ${rgb1}, ${rgb2})`;
}

const hexColor2 = ()=> {
     rgb2 = getHexValues();
    document.body.style.backgroundImage = `linear-gradient(to right, ${rgb1}, ${rgb2})`;
    btn2.innerText = rgb2;
    codeContainer.innerHTML = `background-image: linear-gradient(to right, ${rgb1}, ${rgb2})`;
    }

    codeContainer.addEventListener('click', ()=> {
         navigator.clipboard.writeText(codeContainer.innerText);
         alert('code copied')

    })

btn1.addEventListener('click', hexColor1);
btn2.addEventListener('click', hexColor2);