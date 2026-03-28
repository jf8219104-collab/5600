// Selecciona todas las imágenes con clase "img"
var imgs = document.getElementsByClassName("img"); 
var fondo = document.getElementById("lightbox");    
var grande = document.getElementById("imgGrande");    

// Asigna evento a cada imagen
for (var i = 0; i < imgs.length; i++) {
    imgs[i].onclick = function() {
        fondo.style.display = "block";
        grande.src = this.src;
    };
}

// Cierra el lightbox al hacer click
fondo.onclick = function() {    
    fondo.style.display = "none";    
};