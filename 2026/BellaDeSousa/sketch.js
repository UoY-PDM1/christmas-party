
let snowballs = []
let house;
let snowing = true;

async function setup (){
    createCanvas(600,400);

    for (let i = 0; i < 300; i++){
        let x = random(width);
        let y = random (-400, 0);
        let size = random (5, 10);
        let speed = random (1, 4);
        snowballs.push (new snowball (x, y, size, speed))
    }

    house = await loadImage("lib/assets/runningdownhill.jpg");
    inside = await loadImage ("lib/assets/fireimage_1894971.jpg")
    hagrid = await loadImage ("lib/assets/hagrid.png")
    

}


function draw(){
    background (10,10,255);
    if (snowing){
        image (house, 0, 0, 600, 400);
    }
    if (!snowing){
        image (inside, 0, 0, 600, 400);
        image(hagrid, 80, 150, 140,150);
    }

    noStroke();
    for (let s of snowballs){
        
        if (snowing){
            
            s.snowfall();
            s.show();
            
            
        }
        
        
    }
    
}

function mousePressed(){
    snowing = !snowing;
}




class snowball{
    constructor(x, y, size, speed) {
        this.x = x;
        this.y = y;
        this.size = size;
        this.speed = speed;

    
    }
    show(){
        circle(this.x, this.y, this.size);
    }
    snowfall(){
        if (this.y < 410){
            this.y += (this.speed)
        } else {
            this.y = 0
            this.x = random(width)
        }
        
    }
    

}
