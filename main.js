import {page_data} from './data.js';

document.addEventListener('DOMContentLoaded', () => {
    for (let item of page_data) {   
        createImageItem(item.image_src,item.prompt);   
    }

});

const createImageItem = (imageUrl,prompt) => {
    const mainDiv = document.createElement('div');
    mainDiv.className = 'my-4';

    const imgElem = document.createElement('img');
    imgElem.className = 'aspect-4/5 object-cover object-top';
    imgElem.src = imageUrl;
    imgElem.alt = 'image not found';

    const buttonElem = document.createElement('button');
    buttonElem.className = 'w-full py-3 bg-black text-white text-sm';
    buttonElem.textContent = 'Create This Image->';

    buttonElem.addEventListener('click', () => loadpromptpage(prompt,imageUrl));

    mainDiv.appendChild(imgElem);
    mainDiv.appendChild(buttonElem);
    document.getElementById('main-roller').appendChild(mainDiv);
}

const loadpromptpage = (prompt,imageUrl) => {
    localStorage.setItem('prompt', prompt);
    localStorage.setItem('referenceImage',imageUrl);
    console.log(prompt);
    window.open('createimg.html','_self');
}