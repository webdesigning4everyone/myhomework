function upDate(element){
  document.getElementById('image').src = element.src;
  document.getElementById('para').innerText = element.alt;
}

function unDo(element){
  document.getElementById('image').src = ''
  document.getElementById('para').innerText = ''
}