const likesList = document.getElementById('likes-list');

likesList.addEventListener('scroll', e => {
  
  if (likesList.scrollTop !== 0) {
    likesList.classList.add("shadow-top");
  } else {
    likesList.classList.remove("shadow-top");
  }
});