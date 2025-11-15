
// it fetch random dog image form public url
// fetching url from other website
/*const url= "https://dog.ceo/api/breeds/image/random";
fetch(url)
.then(response => response.json())
.then(data=>{
    console.log(data);
    document.getElementById("dogImg").src=data.message;

})
.catch(err =>console.log(err));
*/

function loadDogImage(){
    const url="https://dog.ceo/api/breeds/image/random";
    fetch(url)
    .then(response=>response.json())
    .then(data=>{
        console.log(data);
        document.getElementById("dogImg").src=data.message;
        console,log("image load succesfully", data.message);

    })
    .catch(err=>console.log(err))

}
loadDogImage();
setInterval(loadDogImage,5000);