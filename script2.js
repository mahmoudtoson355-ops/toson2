const images=[
    "https://assets.annahar.com/ContentFilesArchive/806440Image1-1180x677_d.jpg",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRXfCsTaYQxRf7pqCEw4HtIS0RmvnKL3hWpFw&s",
    "https://modo3.com/thumbs/fit630x300/265647/1650286194/%D8%A3%D9%85%D8%AB%D9%84%D8%A9_%D8%B9%D9%84%D9%89_%D8%A7%D9%84%D8%AD%D9%8A%D9%88%D8%A7%D9%86%D8%A7%D8%AA_%D8%A7%D9%84%D9%85%D9%86%D9%82%D8%B1%D8%B6%D8%A9.jpg"
]
let i=0;
const slide=document.getElementById("slide");
slide.src=images[i];
setInterval(() => {
    i++;
    if(i>=images.length){

        i=0;
    }
    slide.src=images[i];



},3000);