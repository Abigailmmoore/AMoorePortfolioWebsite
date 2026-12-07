//Array of images to draw from
let images = ['./Assets/Images/TemplateImages/TemplateImage1.png', './Assets/Images/TemplateImages/TemplateImage2.png'];
//Array of links to their respective pages
let links = ['./Projects/ProjectPages/template.html', './Projects/ProjectPages/template.html'];
//Array of numbers for randomly picking images and links that correlate
let numbers = [0, 1];
//X & Y Coordinates and width of each image
let picture1 = [310, 140, 384];
let picture2 = [400, 400, 384];
let picture3 = [];
let picture4 = [];
let picture5 = [];
let picture6 = [];

async function setup() {
  //Create the Canvas
  createCanvas(1400, 800);

  //Center the image and rectangles
  imageMode(CENTER);
  rectMode(CENTER);

  let randomImage = shuffle(numbers);

  //Load in the images
  image1 = await loadImage(images[randomImage[0]]);
  image2 = await loadImage(images[randomImage[1]]);

  //Background color
  background(220);

  //Set up for drawing the frames
  fill(0,0,0,0);
  stroke(255, 245, 235);
  strokeWeight(10);

  //Image 1
  image1.resize(picture1[2], 0);
  image(image1, picture1[0], picture1[1]);
  rect(picture1[0], picture1[1], image1.width, image1.height);

  //Image 2
  image2.resize(picture2[2], 0);
  image(image2, picture2[0], picture2[1]);
  rect(picture2[0], picture2[1], image2.width, image2.height);

  link1 = links[randomImage[0]];
  link2 = links[randomImage[1]];

}

function mouseClicked() {
  if ((picture1[0]-image1.width/2) < mouseX && mouseX < (picture1[0]+image1.width/2)) {
    if ((picture1[1]-image1.height/2) < mouseY && mouseY < (picture1[1]+image1.height/2)) {
      window.open(link1);
    }
  }

  if ((picture2[0]-image2.width/2) < mouseX && mouseX < (picture2[0]+image2.width/2)) {
    if ((picture2[1]-image2.height/2) < mouseY && mouseY < (picture2[1]+image2.height/2)) {
      window.open(link2);
    }
  }
}