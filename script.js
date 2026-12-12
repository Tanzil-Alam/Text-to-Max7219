const staticTemplate = `#include <MD_Parola.h>
#include <MD_MAX72xx.h>
#include <SPI.h>

#define MAX_DEVICES 4
#define HARDWARE_TYPE MD_MAX72XX::FC16_HW

#define DIN_PIN  __DIN__
#define CLK_PIN  __CLK__
#define CS_PIN   __CS__

MD_Parola myDisplay = MD_Parola(HARDWARE_TYPE, DIN_PIN, CLK_PIN, CS_PIN, MAX_DEVICES);

const char *message = "__MESSAGE__";

void setup() {
  Serial.begin(115200);

  myDisplay.begin();
  myDisplay.setIntensity(8);
  myDisplay.displayClear();
  myDisplay.setTextAlignment(PA_CENTER);
  myDisplay.displayText((char *)message, PA_CENTER, 0, 0, PA_NO_EFFECT, PA_NO_EFFECT);
}

void loop() {
  myDisplay.displayAnimate();
}`;

const scrollTemplate = `#include <MD_Parola.h>
#include <MD_MAX72xx.h>
#include <SPI.h>

#define MAX_DEVICES 4
#define HARDWARE_TYPE MD_MAX72XX::FC16_HW

#define DIN_PIN  __DIN__
#define CLK_PIN  __CLK__
#define CS_PIN   __CS__

MD_Parola myDisplay = MD_Parola(HARDWARE_TYPE, DIN_PIN, CLK_PIN, CS_PIN, MAX_DEVICES);

const char *message = "__MESSAGE__";

void setup() {
  Serial.begin(115200);

  myDisplay.begin();
  myDisplay.setIntensity(8);
  myDisplay.displayClear();
  myDisplay.setTextAlignment(PA_CENTER);
  myDisplay.setSpeed(50);
  myDisplay.setPause(1000);
  myDisplay.displayText((char *)message, PA_CENTER, 50, 1000, PA_SCROLL_LEFT, PA_SCROLL_LEFT);
}

void loop() {
  if (myDisplay.displayAnimate()) {
    myDisplay.displayReset();
  }
}`;

function escapeCpp(str) {
    return str.replace(/\\/g, '\\\\').replace(/"/g, '\\"');
}

function pin(id, fallback) {
    const n = parseInt(document.getElementById(id).value, 10);
    return Number.isFinite(n) ? n : fallback;
}

document.getElementById('generateBtn').addEventListener('click', () => {
    const text = document.getElementById('username').value.trim() || 'IDLE';
    const tpl = document.getElementById('scrollToggle').checked ? scrollTemplate : staticTemplate;
    document.getElementById('outputText').textContent = tpl
        .replace(/__DIN__/g, pin('dinInput', 11))
        .replace(/__CLK__/g, pin('clkInput', 13))
        .replace(/__CS__/g, pin('csInput', 10))
        .replace(/__MESSAGE__/g, escapeCpp(text));
});
const out = document.getElementById('outputText');

document.getElementById('copyBtn').onclick = () => {
    if (out.textContent) navigator.clipboard.writeText(out.textContent);
};

document.getElementById('clearBtn').onclick = () => {
    out.textContent = '';
    ['username', 'dinInput', 'clkInput', 'csInput'].forEach(id => document.getElementById(id).value = '');
    document.getElementById('scrollToggle').checked = false;
};