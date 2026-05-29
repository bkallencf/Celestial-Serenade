/***********************************************
 * San Francisco State University
 * CSC 317 - Intro to Web Software Development
 * File Name: player.js
 * Author: Benji Kallen
 * Student ID: 924068025
 * GitHub: https://github.com/CSC317-S26/assignment-3-bkallencf.git
 ***********************************************/

import { Component } from './component.js';

export class Player extends Component {
    static controls = [true, false];

    constructor(width, height, color, x, y, speed, shootSpeed) {
        super(width, height, color, x, y, speed);
        this.shootSpeed = shootSpeed;
        this.damage = 1;
        // Temporary spaceship image from Reddit: https://www.reddit.com/r/PixelArt/comments/jy89x7/new_spaceship_that_i_made_i_am_still_quite_new_to/
        this.imageLayer = new Component(this.width * 20, this.height * 20, "./images/temp_spaceship.png", this.x - (this.width * 10), this.y, this.speed, "image");
    }

    // Controls Player movement
    controlPlayer(myGameArea) {
        // Bounding the Player inside the canvas from Stack Overflow: https://stackoverflow.com/questions/70469095/how-to-make-a-canvas-boundary
        let canvasBounds = myGameArea.canvas.getBoundingClientRect();
        let keyboardControls = Player.controls[0];
        let mouseControls = Player.controls[1];

        // Keyboard Controls
        if (keyboardControls) {
            this.speedX = 0;
            this.speedY = 0;
        
            if(myGameArea.codes["KeyW"]) {
                this.speedY = -1;
            }
            if(myGameArea.codes["KeyA"]) {
                this.speedX = -1;
            }
            if(myGameArea.codes["KeyS"]) {
                this.speedY = 1;
            }
            if(myGameArea.codes["KeyD"]) {
                this.speedX = 1;
            }

            // Normalize the speed for diagonals and stretch the resulting vector by the spee
            let normalVec = Math.sqrt(this.speedX**2 + this.speedY**2);

            // Doesn't run when no keys are being held to avoid divide-by-zero
            if (normalVec != 0) {
                this.speedX = (this.speedX / normalVec) * this.speed;
                this.speedY = (this.speedY / normalVec) * this.speed;
            }
        }

        // Mouse Controls
        if (mouseControls) {
            if (myGameArea.x && myGameArea.y) {
                this.speedX = myGameArea.x - (this.x + canvasBounds.left + this.width / 2);
                this.speedY = myGameArea.y - (this.y + canvasBounds.top + this.height / 2);
            }
        
            // Normalize the speed for diagonals and stretch the resulting vector by the speed
            let normalVec = Math.sqrt(this.speedX**2 + this.speedY**2);
            // Doesn't move anymore if the Player's position is less than a step from the new position
            if (normalVec > this.speed) {
                this.speedX = (this.speedX / normalVec) * this.speed;
                this.speedY = (this.speedY / normalVec) * this.speed;
            } else {
                this.speedX = 0;
                this.speedY = 0;
            }
        }

        // Keeps the Player confined w/in the play area
        if (this.x < this.width) {
            this.x = this.width;
        } else if (this.x > myGameArea.canvas.width - this.width * 2) {
            this.x = myGameArea.canvas.width - this.width * 2;
        }

        if (this.y < this.height) {
            this.y = this.height;
        } else if (this.y > myGameArea.canvas.height - this.height * 2) {
            this.y = myGameArea.canvas.height - this.height * 2;
        }
    }

    static changeControls(controlType) {
        if (controlType == "keyboard-controls") {
            Player.controls[0] = true;
            Player.controls[1] = false;
        } else if (controlType == "mouse-controls") {
            Player.controls[0] = false;
            Player.controls[1] = true;
        }
    }

    shootProjectile(frameNo) {
        return (frameNo % this.shootSpeed == 0);
    }
}