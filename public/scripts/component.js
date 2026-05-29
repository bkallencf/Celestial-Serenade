/***********************************************
 * San Francisco State University
 * CSC 317 - Intro to Web Software Development
 * File Name: component.js
 * Author: Benji Kallen
 * Student ID: 924068025
 * GitHub: https://github.com/CSC317-S26/assignment-3-bkallencf.git
 ***********************************************/

// Information on how to make classes from Mozilla Developer Network: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes
export class Component {
    // Create new game objects
    constructor(width, height, color, x, y, speed, type) {
        this.width = width;             // Game object width
        this.height = height;           // Game object height
        this.color = color;             // Object color or image
        this.x = x;                     // Game object x-position (0 = left)
        this.y = y;                     // Game object y-position (0 = top)
        this.speedX = 0;                // - = left, + = right
        this.speedY = 0;                // - = up, + = down
        this.speed = speed;             // Sets the overall speed of how fast the object moves
        this.type = type;                 // Allows the ability to add images
        if (this.type == "image") {
            this.image = new Image();
            this.image.src = color;
        }
    }

    static clone(component) {
        return new Component(component.width, component.height, component.color, component.x, component.y, component.speed);
    }

    // Getters
    get position() {
        return [this.x, this.y];
    }

    update(myGameArea) {
        let ctx = myGameArea.context;
        // Draws an image instead
        if (this.type == "image") {
            ctx.drawImage(this.image, this.x, this.y, this.width, this.height);
        } else {
            ctx.fillStyle = this.color;
            ctx.fillRect(this.x, this.y, this.width, this.height);
        }
    }

    newPos() {
        this.x += this.speedX;
        this.y += this.speedY;
    }

    crashWith(otherObj) {
        // Main object collision
        var left = this.x;
        var right = this.x + this.width;
        var top = this.y;
        var bottom = this.y + this.height;
        
        // Enemy/projectile object collision
        let otherLeft = otherObj.x;
        let otherRight = otherObj.x + otherObj.width;
        let otherTop = otherObj.y;
        let otherBottom = otherObj.y + otherObj.height;

        return !((bottom < otherTop) || (top > otherBottom) || (right < otherLeft) || (left > otherRight));
    }
}