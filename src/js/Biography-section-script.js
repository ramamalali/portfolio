
function fetchBiography() { 
    const mainContent = document.querySelector('.main-content');
    fetch('http://127.0.0.1:8000/api/biographie')
   .then((res) => res.json())
   .then((res) => (data = res.Content));
   data.appendbody(description , img);
   };
   function appendbody(description ,img){
    mainContent.innerHTML += `<p class="description">${description}</p></div>
    <img src=${img} alt="Alaa Darwish Personal Image" /> ` ;
    }
