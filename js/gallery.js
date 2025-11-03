const images = [
  {
    preview:
      'https://cdn.pixabay.com/photo/2019/05/14/16/43/rchids-4202820__480.jpg',
    original:
      'https://cdn.pixabay.com/photo/2019/05/14/16/43/rchids-4202820_1280.jpg',
    description: 'Hokkaido Flower',
  },
  {
    preview:
      'https://cdn.pixabay.com/photo/2019/05/14/22/05/container-4203677__340.jpg',
    original:
      'https://cdn.pixabay.com/photo/2019/05/14/22/05/container-4203677_1280.jpg',
    description: 'Container Haulage Freight',
  },
  {
    preview:
      'https://cdn.pixabay.com/photo/2019/05/16/09/47/beach-4206785__340.jpg',
    original:
      'https://cdn.pixabay.com/photo/2019/05/16/09/47/beach-4206785_1280.jpg',
    description: 'Aerial Beach View',
  },
  {
    preview:
      'https://cdn.pixabay.com/photo/2016/11/18/16/19/flowers-1835619__340.jpg',
    original:
      'https://cdn.pixabay.com/photo/2016/11/18/16/19/flowers-1835619_1280.jpg',
    description: 'Flower Blooms',
  },
  {
    preview:
      'https://cdn.pixabay.com/photo/2018/09/13/10/36/mountains-3674334__340.jpg',
    original:
      'https://cdn.pixabay.com/photo/2018/09/13/10/36/mountains-3674334_1280.jpg',
    description: 'Alpine Mountains',
  },
  {
    preview:
      'https://cdn.pixabay.com/photo/2019/05/16/23/04/landscape-4208571__340.jpg',
    original:
      'https://cdn.pixabay.com/photo/2019/05/16/23/04/landscape-4208571_1280.jpg',
    description: 'Mountain Lake Sailing',
  },
  {
    preview:
      'https://cdn.pixabay.com/photo/2019/05/17/09/27/the-alps-4209272__340.jpg',
    original:
      'https://cdn.pixabay.com/photo/2019/05/17/09/27/the-alps-4209272_1280.jpg',
    description: 'Alpine Spring Meadows',
  },
  {
    preview:
      'https://cdn.pixabay.com/photo/2019/05/16/21/10/landscape-4208255__340.jpg',
    original:
      'https://cdn.pixabay.com/photo/2019/05/16/21/10/landscape-4208255_1280.jpg',
    description: 'Nature Landscape',
  },
  {
    preview:
      'https://cdn.pixabay.com/photo/2019/05/17/04/35/lighthouse-4208843__340.jpg',
    original:
      'https://cdn.pixabay.com/photo/2019/05/17/04/35/lighthouse-4208843_1280.jpg',
    description: 'Lighthouse Coast Sea',
  },
];





const itemUl = document.querySelector('.gallery');


function createImage({preview,original,description}){
        return `<li class="gallery-item">
        <a class="gallery-link" href=${original}>
        <img
        class="gallery-image"
        src=${preview}
        data-source=${original}
        alt=${description}
        />
    </a>
    </li>
`
}
function createMarkup(images){
    return images.map(createImage).join('')
}
document.addEventListener('DOMContentLoaded',(e)=>{
    const markup = createMarkup(images)
    itemUl.innerHTML = markup
})
itemUl.addEventListener('click', e => {
    e.preventDefault();
    if(!e.target.classList.contains('gallery-image')) return;
    // console.log(e.target.nodeName)

const modalWindow = basicLightbox.create(`
    <div class="modal">
        <img src=${e.target.dataset.source} alt=${e.target.alt} class="img-modal">
    </div>
`)
modalWindow.show()



const modalElement = modalWindow.element();

    modalElement.addEventListener('click',(event)=>{
        if (event.target === modalElement){
            modalWindow.close();
        }
    })
function onKey(event){
    if (event.key === 'Escape'){
        modalWindow.close();
        document.removeEventListener('keydown',onKey)
    }
}
document.addEventListener('keydown', onKey);

})
// function showModal(){
// modalWindow.show()
// }
// const modalWindow =document.querySelector('.modal')

// const modalElement = modalWindow.element();
//     modalElement.addEventListener('click',()=>{
//         if (e.target === modalWindow){
//             modalWindow.close();
//         }
//     })

//     modalElement.addEventListener('keydown',function onKey(event){
//     if (event.key === 'Escape'){
//         modalWindow.close();
//         document.removeEventListener('keydown',onKey)
//     }
// })





// function onKey(event){
//     if (event.key === 'Escape'){
//         modalWindow.close();
//         document.removeEventListener('keydown',onKey)
//     }
// }
// document.addEventListener('keydown', onKey);










// function onKey(event){
//     if (event.key === 'Escape'){
//         modalWindow.close();
//         document.removeEventListener('keydown',onKey)
//     }
// }



















// const itemUl = document.querySelector('.gallery');
// function imageList(image){
//         return `<li class="gallery-item">
//         <a class="gallery-link" href=${original}>
//         <img
//         class="gallery-image"
//         src=${preview}
//         data-source="large-image.jpg"
//         alt=${description}
//         />
//     </a>
//     </li>
// `
// }
// function imagesList(images){
//     return images.map(imagesList).join('')
// }
// document.addEventListener('DOMContentLoaded',(e)={
//     const markup = imagesList(imageList)
// })