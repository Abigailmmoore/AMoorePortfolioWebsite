//Array of images to draw from
let images = ['./Assets/Artwork/Thunderbird Cover/ThunderbirdCover.PNG', './Assets/Artwork/Ruins of Former Ages/RuinsOfFormerAgesScreenshot.png', './Assets/Artwork/Fire Sword/FireSwordThumbnail.png', './Assets/Artwork/Story of a Lifetime/StoryOfALifetimeStill.png', './Assets/Artwork/Close Encounters of the Sibling Kind/CloseEncountersOfTheSiblingKind.png', './Assets/Artwork/Miniscule Cave Adventure/Screenshot 2026-11-03 at 2.23.31 PM.png'];
//Array of links to their respective pages
let links = ['./Projects/ProjectPages/ThunderbirdCover.html', './Projects/ProjectPages/RoFA.html', './Projects/ProjectPages/FireSword.html', './Projects/ProjectPages/StoryoaLifetime.html', './Projects/ProjectPages/CEotSK.html', './Projects/ProjectPages/MCaveA.html'];
//Array of numbers for randomly picking images and links that correlate
let numbers = [0, 1, 2, 3, 4, 5];
//X & Y Coordinates and width of each image
let picture1 = [330, 190, 226];
let picture2 = [420, 450, 226];
let picture3 = [330, 700, 226];
let picture4 = [1070, 190, 226];
let picture5 = [980, 450, 226];
let picture6 = [1070, 700, 226];

async function setup() {
  //Create the Canvas
  createCanvas(1400, 900);

  //Center the image and rectangles
  imageMode(CENTER);
  rectMode(CENTER);

  let randomImage = shuffle(numbers);

  //Load in the images
  image1 = await loadImage(images[randomImage[0]]);
  image2 = await loadImage(images[randomImage[1]]);
  image3 = await loadImage(images[randomImage[2]]);
  image4 = await loadImage(images[randomImage[3]]);
  image5 = await loadImage(images[randomImage[4]]);
  image6 = await loadImage(images[randomImage[5]]);
  bookImage = await loadImage('./Assets/Artwork/LandingBookImage.png');

  //Background color
  background(245, 245, 236);

  bookImage.resize(1500, 0);
  image(bookImage, width/2, height/2);

  //Set up for drawing the frames
  fill(0,0,0,0);
  stroke(255, 245, 235);
  strokeWeight(10);

  //Image 1
  image1.resize(0, picture1[2]);
  image(image1, picture1[0], picture1[1]);
  rect(picture1[0], picture1[1], image1.width, image1.height);

  //Image 2
  image2.resize(0, picture2[2]);
  image(image2, picture2[0], picture2[1]);
  rect(picture2[0], picture2[1], image2.width, image2.height);

  //Image 3
  image3.resize(0, picture3[2]);
  image(image3, picture3[0], picture3[1]);
  rect(picture3[0], picture3[1], image3.width, image3.height);

  image4.resize(0, picture4[2]);
  image(image4, picture4[0], picture4[1]);
  rect(picture4[0], picture4[1], image4.width, image4.height);

  image5.resize(0, picture5[2]);
  image(image5, picture5[0], picture5[1]);
  rect(picture5[0], picture5[1], image5.width, image5.height);

  image6.resize(0, picture6[2]);
  image(image6, picture6[0], picture6[1]);
  rect(picture6[0], picture6[1], image6.width, image6.height);

  link1 = links[randomImage[0]];
  link2 = links[randomImage[1]];
  link3 = links[randomImage[2]];
  link4 = links[randomImage[3]];
  link5 = links[randomImage[4]];
  link6 = links[randomImage[5]];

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

  if ((picture3[0]-image3.width/2) < mouseX && mouseX < (picture3[0]+image3.width/2)) {
    if ((picture3[1]-image3.height/2) < mouseY && mouseY < (picture3[1]+image3.height/2)) {
      window.open(link3);
    }
  }

  if ((picture4[0]-image4.width/2) < mouseX && mouseX < (picture4[0]+image4.width/2)) {
    if ((picture4[1]-image4.height/2) < mouseY && mouseY < (picture4[1]+image4.height/2)) {
      window.open(link4);
    }
  }

  if ((picture5[0]-image5.width/2) < mouseX && mouseX < (picture5[0]+image5.width/2)) {
    if ((picture5[1]-image5.height/2) < mouseY && mouseY < (picture5[1]+image5.height/2)) {
      window.open(link5);
    }
  }

  if ((picture6[0]-image6.width/2) < mouseX && mouseX < (picture6[0]+image6.width/2)) {
    if ((picture6[1]-image6.height/2) < mouseY && mouseY < (picture6[1]+image6.height/2)) {
      window.open(link6);
    }
  }
}