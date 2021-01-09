var canvas;
var taille;
var couleur;
var positionX;
var positionY;
var positionX2;
var positionY2;
var positionX3;
var positionY3;

function setup() {
    
   
    canvas = createCanvas(windowWidth, windowHeight);
    canvas.position(0,0);
	couleur = random(100,200);

    canvas.style('z-index','-5');
    background(255,255,255);
    frameRate(5);
    
}

function draw() {

      
    taille=random(1,5);
    positionX=random(0,screen.width);
    positionY=random(0,screen.height);
    positionX2=random(0,screen.width);
    positionY2=random(0,screen.height);
    positionX3=random(0,screen.width);
    positionY3=random(0,screen.height);
// cercles bleus  
   
  noStroke();
    fill(0,51,255);
    ellipse(positionX,positionY,taille,taille);
 
    
// cercles rouges
noStroke();
    fill(255,102,102);
    ellipse(positionX2,positionY2,taille,taille);

//ligne
    stroke('rgba(100,100,100,0.6)');
    strokeWeight(0.4);
    line(pmouseX, pmouseY, mouseX, mouseY);

    
    
//cercles verts
    noStroke();
    fill(153,255,204);
    ellipse(positionX3,positionY3,taille,taille);
     
    
    fill(180);
    ellipse(mouseX,mouseY,taille,taille);



//grille
     for (var x = 0; x < width; x += width / 24) {
        for (var y = 0; y < height; y += height / 6) {
            stroke('rgba(80,80,80,0.3)');;
            strokeWeight(0.3);
            line(x, 0, x, height);
            line(0, y, width, y);
        }
    }
    
}

function windowResized() {
    resizeCanvas(windowWidth, windowHeight);
}
