let images = []
let currentImage = 0

async function setup(){
createCanvas(320, 180)

images.push(await loadImage("assets/card1.png"))
images.push(await loadImage("assets/card2.png"))
images.push(await loadImage("assets/card3.png"))
images.push(await loadImage("assets/card4.png"))
images.push(await loadImage("assets/card 5.png"))
images.push(await loadImage("assets/card 6.png"))
images.push(await loadImage("assets/card7.png"))
images.push(await loadImage("assets/card8.png"))
images.push(await loadImage("assets/card9.png"))
images.push(await loadImage("assets/card10.png"))
images.push(await loadImage("assets/card11.png"))
images.push(await loadImage("assets/card12.png"))
images.push(await loadImage("assets/card1.png"))
images.push(await loadImage("assets/card2.png"))
images.push(await loadImage("assets/card3.png"))
console.log(images)

}

function draw(){

    if(images.length > currentImage){
        image(images[currentImage], 0, 0)
    }
}

function mouseClicked(){
currentImage = currentImage + 1
if(currentImage >= images.length){
    currentImage = 0
}
}