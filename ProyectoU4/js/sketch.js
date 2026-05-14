let rotacion = 0;
let moverLuz = true;

function setup() {

  createCanvas(1000, 700, WEBGL);

  noStroke();
}

function draw() {

  background(25, 35, 60);

  orbitControl();

  ambientLight(60);

  directionalLight(
    255,
    255,
    255,
    1,
    1,
    -1
  );


  if (moverLuz) {

    pointLight(
      255,
      200,
      200,
      mouseX - width / 2,
      mouseY - height / 2,
      250
    );

  } else {

    pointLight(
      255,
      200,
      200,
      0,
      -150,
      250
    );

  }

push();

translate(-220, -80, 0);

rotateY(rotacion);

ambientMaterial(0, 255, 140);

specularMaterial(120, 255, 200);

shininess(200);

sphere(80);

pop();

push();

translate(40, 80, -50);

rotateX(rotacion * 0.7);
rotateY(rotacion * 0.7);

ambientMaterial(180, 60, 255);

shininess(20);

box(130);

pop();

  push();

  translate(240, -30, 50);

  rotateX(rotacion);

  rotateZ(rotacion);

  normalMaterial();

  torus(90, 25);

  pop();

  rotacion += 0.01;
}

function keyPressed() {

  if (key === 'l' || key === 'L') {

    moverLuz = !moverLuz;

  }

  if (key === 'r' || key === 'R') {

    rotacion = 0;

  }
}