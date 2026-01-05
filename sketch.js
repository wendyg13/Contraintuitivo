let alarmOn = true;
let lastMoveTime = 0;
let quietTime = 0;

let btnApagar, btnSilencio, btnAyuda;

let osc;
let freq = 300;
let vol = 0.2;

function setup() {
  createCanvas(windowWidth, windowHeight);

  textAlign(CENTER, CENTER);
  lastMoveTime = millis();

  osc = new p5.Oscillator("square");
  osc.freq(freq);
  osc.amp(0);

  btnApagar = createButton("APAGAR");
  btnSilencio = createButton("SILENCIO");
  btnAyuda = createButton("AYUDA");

  btnApagar.position(50, height - 100);
  btnSilencio.position(width / 2 - 50, height - 100);
  btnAyuda.position(width - 130, height - 100);

  btnApagar.mousePressed(empeorar);
  btnSilencio.mousePressed(empeorar);
  btnAyuda.mousePressed(empeorar);
}

function draw() {

  if (alarmOn) {
    background(138 + random(-20, 20),0,196 + random(-20, 20) );
  } 
  
  else {
    background(20);
  }

  if (alarmOn) {

    push();
    translate(width / 2 + random(-6, 6), height / 2 + random(-6, 6));
    fill(255);
    textSize(80);
    text("⏰ ALARMA ⏰", 0, -100);
    pop();

    quietTime = (millis() - lastMoveTime) / 1000;

    textSize(24);
    fill(255);

    text("Quietud: " + nf(quietTime, 1, 2) + " / 5", width / 2, height / 2 + 80);

    if (quietTime >= 5) {
      apagarAlarma();
    }

  } else {
    fill(180, 90, 250);
    textSize(70);
    text("ALARMA APAGADA", width / 2, height / 2);

    textSize(20);
    text("Gracias por no hacer nada.", width / 2, height / 2 + 60);
  }
}

function mousePressed() {
  userStartAudio();
  lastMoveTime = millis();

  if (alarmOn && !osc.started) {
    osc.start();
    osc.amp(vol, 0.2);
  }
}

function mouseMoved() {
  lastMoveTime = millis();
}

function empeorar() {
  userStartAudio();
  lastMoveTime = millis();

  freq += random(80, 150);
  vol = min(vol + 0.05, 1);

  osc.freq(freq);
  osc.amp(vol, 0.1);

  btnApagar.position(random(width - 120), random(height - 60));
  btnSilencio.position(random(width - 120), random(height - 60));
  btnAyuda.position(random(width - 120), random(height - 60));
}

function apagarAlarma() {
  alarmOn = false;
  osc.amp(0, 1);
  osc.stop(1);

  btnApagar.hide();
  btnSilencio.hide();
  btnAyuda.hide();
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}
