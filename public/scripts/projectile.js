/***********************************************
 * San Francisco State University
 * CSC 317 - Intro to Web Software Development
 * File Name: projectile.js
 * Author: Benji Kallen
 * Student ID: 924068025
 * GitHub: https://github.com/CSC317-S26/assignment-3-bkallencf.git
 ***********************************************/

import { Component } from './component.js';

export class Projectile extends Component {
    constructor(width, height, color, x, y, speed, damage, duration, direction) {
        super(width, height, color, x, y, speed);
        this.damage = damage;
        this.duration = duration * 33;            // Converts the duration from seconds to frames
        // Direction is given as an angle in degrees and converted into its components
        this.directionX = Math.cos(direction * (Math.PI / 180));
        this.directionY = Math.sin(direction * (Math.PI / 180));
        this.speed = speed;
    }

    // Super calls from Mozilla Developers Network: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/super
    static clone(projectile) {
        let newProj =  new Projectile(projectile.width, projectile.height, projectile.color, projectile.x, projectile.y, projectile.speed, projectile.damage, projectile.duration / 33, 0);
        newProj.directionX = projectile.directionX;
        newProj.directionY = projectile.directionY;
        return newProj;
    }

    // Getters
    get direction() {
        return [this.directionX, this.directionY];
    }

    // Makes a projectile home to the location of another object
    homeToObject(component) {
        let xMovement = component.x - this.x;
        let yMovement = component.y - this.y;
        let direction = Math.atan(yMovement / xMovement);
        // Accounts for atan only being defined between -90 and 90 degrees
        if (xMovement > 0) {
            direction += Math.PI;
        }
        this.directionX = Math.cos(direction);
        this.directionY = Math.sin(direction);
    }

    // Moves the projectile in the direction (already normalized)
    // Overriding from GeeksForGeeks: https://www.geeksforgeeks.org/javascript/how-to-override-a-javascript-function/
    newPos() {
        // Removes the bullet after the set duration of frames
        this.x -= this.directionX * this.speed;
        this.y -= this.directionY * this.speed;
        this.duration--;
    }

    checkDuration() {
        return this.duration <= 0;
    }
}