   let body =document.querySelector("body");

   let profile =document.querySelector('.header .flex .profile') ; 
   document.querySelector('#user-btn').onclick = () => {
     profile.classList.toggle('active');
     searchForm.classList.remove('active');

   }

  //mobile 
   let searchForm=document.querySelector('.header .flex .search-form') ; 
   document.querySelector('#search-btn').onclick = () => {
    searchForm.classList.toggle('active');
    profile.classList.remove('active');
   }
  

   
   let sideBar=document.querySelector('.side-bar'); 
   document.querySelector('#menu-btn').onclick = () => {
    sideBar.classList.toggle('active');
    body.classList.toggle('active');

   }
    document.querySelector('.close-side-bar').onclick = () => {
      

    sideBar.classList.remove('active');
    body.classList.remove('active'); 

   }
   window.onscroll = () => {
    profile.classList.remove('active');
    searchForm.classList.remove('active');

      if(window.innerWidth < 2000){
        sideBar.classList.remove('active');
        body.classList.remove('active');
      }
   }
   

  //  let toggleBtn = document.querySelector("#toggle-btn");
  //  let darkMode  = localStorage.getItem("dark-mode")   /**/ 

  //  const enabelDarkMode = () =>{
  //   toggleBtn.classList.replace('fa-sun', 'fa-moon');
  //   body.classList.add('dark');
  //   localStorage.setItem('darkMode' ,'enabled');

  //  }   

  //  const disableDarkMode =()=>{
  //   toggleBtn.classList.replace('fa-moon','fa-sun')
  //   body.classList.remove('dark');
  //   localStorage.setItem('dark-mode',"disable");

  //  }
    
  //  if(darkMode === 'enable'){
  //     enabelDarkMode();

  //  }

  //  toggleBtn.onClick =(e) =>{
  //   let darkMode = localStorage.getItem('dark-mode');
  //   if(darkMode == 'disabled'){
  //     enabelDarkMode();

  //   }else{
  //     disableDarkMode();

  //   }
  //  }

 



   const product = [
    {
      id:0,
      image:'java.jpg',
      title:'java program',
      price:2500,
      offerprice:2000,

    },
    {
       id:1,
       image:'ai.jpg',
       title:'java-script',
       price:2500,
       offerprice:1000,



    },
    {
      id :2,
      image:"python.jpg",
      title:'python programing',
      price:2500,
      offerprice:2000,

      

    },
    {
      id :3,
      image:'sotware.jpg',
      title:'python programing',
      price:2500,
    offerprice:2000,

      

    },
    {
      id:4,
      image:'java.jpg',
      title:'java program',
      price:2500,
      offerprice:2000,

    },
    {
       id:5,
       image:'ai.jpg',
       title:'java-script',
       price:2500,
       offerprice:1000,



    },
    {
      id :6,
      image:"python.jpg",
      title:'python programing',
     

      

    },
    {
      id :7,
      image:'sotware.jpg',
      title:'python programing',
     

      

    }
    

   ];

   const categories = [...new Set(product.map((item)=>{return item}))]
     let i=0;


     document.getElementById('root').innerHTML = categories.map((item) =>{
        var {image ,title ,price ,offerprice} = item ;
        return (
          `<div class='boxo'>
             <div class='img-box'>
               <img class ='image'src=${image}></img>
               </div>
               <div class='bottom'>
                  <p><i class="fa-solid fa-heart"></i>${title}</p>
                 
                  `+
               "<button on click =`addtocart("+(i++)+")'>Add to card </button>"+
               `</div>
               </div>`
        )
     }).join('')

     var istatus = document.querySelector("p")







