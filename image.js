document.addEventListener('DOMContentLoaded', () =>{

    
    const formdata = new FormData()
    const filElem = document.getElementById('up-image')
    
    document.getElementById('sbtbtn').addEventListener('click',() =>{
        // formdata.append('image',filElem.files[0])
    console.log(filElem.files[0]);
    })
    
})