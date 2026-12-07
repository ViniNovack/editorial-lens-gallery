import darkLayer0 from "@/assets/desk-dark-environment.webp.asset.json";
import darkLayer1 from "@/assets/desk-dark-monitor.webp.asset.json";
import darkLayer2 from "@/assets/desk-dark-support.webp.asset.json";
import darkLayer3 from "@/assets/desk-dark-lamp.webp.asset.json";
import darkLayer4 from "@/assets/desk-dark-plant.webp.asset.json";
import darkLayer5 from "@/assets/desk-dark-speaker.webp.asset.json";
import darkLayer6 from "@/assets/desk-dark-keyboard.webp.asset.json";
import darkLayer7 from "@/assets/desk-dark-mouse.webp.asset.json";
import darkLayer8 from "@/assets/desk-dark-laptop.webp.asset.json";
import darkLayer9 from "@/assets/desk-dark-dice.webp.asset.json";
import darkLayer10 from "@/assets/desk-dark-usb-cable.webp.asset.json";
import darkLayer11 from "@/assets/desk-dark-mug.webp.asset.json";
import darkLayer12 from "@/assets/desk-dark-electronics.webp.asset.json";
import darkLayer13 from "@/assets/desk-dark-headphones.webp.asset.json";
import darkLayer14 from "@/assets/desk-dark-small-notebook.webp.asset.json";
import darkLayer15 from "@/assets/desk-dark-geometry-tools.webp.asset.json";
import darkLayer16 from "@/assets/desk-dark-open-notebook.webp.asset.json";
import darkLayer17 from "@/assets/desk-dark-book.webp.asset.json";
import lightLayer0 from "@/assets/desk-light-environment.webp.asset.json";
import lightLayer1 from "@/assets/desk-light-monitor.webp.asset.json";
import lightLayer2 from "@/assets/desk-light-support.webp.asset.json";
import lightLayer3 from "@/assets/desk-light-lamp.webp.asset.json";
import lightLayer4 from "@/assets/desk-light-plant.webp.asset.json";
import lightLayer5 from "@/assets/desk-light-keyboard.webp.asset.json";
import lightLayer6 from "@/assets/desk-light-mouse.webp.asset.json";
import lightLayer7 from "@/assets/desk-light-laptop.webp.asset.json";
import lightLayer8 from "@/assets/desk-light-dice.webp.asset.json";
import lightLayer9 from "@/assets/desk-light-usb-cable.webp.asset.json";
import lightLayer10 from "@/assets/desk-light-mug.webp.asset.json";
import lightLayer11 from "@/assets/desk-light-electronics.webp.asset.json";
import lightLayer12 from "@/assets/desk-light-headphones.webp.asset.json";
import lightLayer13 from "@/assets/desk-light-small-notebook.webp.asset.json";
import lightLayer14 from "@/assets/desk-light-geometry-tools.webp.asset.json";
import lightLayer15 from "@/assets/desk-light-open-notebook.webp.asset.json";
import lightLayer16 from "@/assets/desk-light-book.webp.asset.json";

// Lossless image fragments share native reference coordinates.
export interface DeskLayer { name: string; src: string; x: number; y: number; width: number; height: number }
export interface DeskComposition { width: number; height: number; layers: DeskLayer[] }

export const darkDesk: DeskComposition = {
  width: 1407, height: 768,
  layers: [
    { name: "environment", src: darkLayer0.url, x: 0, y: 0, width: 1407, height: 768 },
    { name: "monitor", src: darkLayer1.url, x: 297, y: 0, width: 656, height: 156 },
    { name: "support", src: darkLayer2.url, x: 314, y: 109, width: 247, height: 224 },
    { name: "lamp", src: darkLayer3.url, x: 0, y: 93, width: 208, height: 273 },
    { name: "plant", src: darkLayer4.url, x: 988, y: 57, width: 134, height: 101 },
    { name: "speaker", src: darkLayer5.url, x: 1282, y: 0, width: 125, height: 248 },
    { name: "keyboard", src: darkLayer6.url, x: 1042, y: 198, width: 365, height: 112 },
    { name: "mouse", src: darkLayer7.url, x: 1209, y: 317, width: 105, height: 105 },
    { name: "laptop", src: darkLayer8.url, x: 526, y: 71, width: 734, height: 534 },
    { name: "dice", src: darkLayer9.url, x: 965, y: 269, width: 79, height: 65 },
    { name: "usb-cable", src: darkLayer10.url, x: 32, y: 398, width: 231, height: 156 },
    { name: "mug", src: darkLayer11.url, x: 316, y: 324, width: 135, height: 190 },
    { name: "electronics", src: darkLayer12.url, x: 0, y: 542, width: 265, height: 110 },
    { name: "headphones", src: darkLayer13.url, x: 23, y: 620, width: 417, height: 148 },
    { name: "small-notebook", src: darkLayer14.url, x: 285, y: 485, width: 392, height: 283 },
    { name: "geometry-tools", src: darkLayer15.url, x: 503, y: 477, width: 182, height: 146 },
    { name: "open-notebook", src: darkLayer16.url, x: 680, y: 405, width: 470, height: 319 },
    { name: "book", src: darkLayer17.url, x: 959, y: 335, width: 294, height: 245 },
  ],
};

export const lightDesk: DeskComposition = {
  width: 1706, height: 922,
  layers: [
    { name: "environment", src: lightLayer0.url, x: 0, y: 0, width: 1706, height: 922 },
    { name: "monitor", src: lightLayer1.url, x: 300, y: 0, width: 925, height: 155 },
    { name: "support", src: lightLayer2.url, x: 332, y: 110, width: 919, height: 303 },
    { name: "lamp", src: lightLayer3.url, x: 0, y: 263, width: 169, height: 195 },
    { name: "plant", src: lightLayer4.url, x: 1320, y: 23, width: 141, height: 182 },
    { name: "keyboard", src: lightLayer5.url, x: 1341, y: 222, width: 365, height: 175 },
    { name: "mouse", src: lightLayer6.url, x: 1471, y: 396, width: 188, height: 133 },
    { name: "laptop", src: lightLayer7.url, x: 623, y: 17, width: 653, height: 799 },
    { name: "dice", src: lightLayer8.url, x: 1259, y: 331, width: 104, height: 78 },
    { name: "usb-cable", src: lightLayer9.url, x: 0, y: 507, width: 248, height: 216 },
    { name: "mug", src: lightLayer10.url, x: 325, y: 401, width: 191, height: 245 },
    { name: "electronics", src: lightLayer11.url, x: 0, y: 695, width: 243, height: 179 },
    { name: "headphones", src: lightLayer12.url, x: 15, y: 836, width: 467, height: 86 },
    { name: "small-notebook", src: lightLayer13.url, x: 281, y: 628, width: 562, height: 294 },
    { name: "geometry-tools", src: lightLayer14.url, x: 588, y: 621, width: 290, height: 198 },
    { name: "open-notebook", src: lightLayer15.url, x: 842, y: 534, width: 799, height: 388 },
    { name: "book", src: lightLayer16.url, x: 1232, y: 408, width: 433, height: 361 },
  ],
};
