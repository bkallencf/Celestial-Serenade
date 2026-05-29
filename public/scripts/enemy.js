/***********************************************
 * San Francisco State University
 * CSC 317 - Intro to Web Software Development
 * File Name: enemy.js
 * Author: Benji Kallen
 * Student ID: 924068025
 * GitHub: https://github.com/CSC317-S26/assignment-3-bkallencf.git
 ***********************************************/

import { Component } from './component.js';

export class Enemy extends Component {
    constructor(width, height, color, x, y, direction, speed, health, projectile, shootSpeed) {
        super(width, height, color, x, y, speed);
        this.directionX = Math.cos(direction * (Math.PI / 180));
        this.directionY = Math.sin(direction * (Math.PI / 180));
        this.health = health;
        this.shootSpeed = shootSpeed;
        this.projectileType = projectile;
        this.duration = -1;
        this.spawnDelay = 100;
        this.maxCounter = 0;
        this.counter = 0;
        this.maxDelay = 0;
        this.delay = 0;
        this.canFire = true;
        this.isHoming = false;
        this.bounces = false;
        this.score = 100;
    }

    static clone(enemy) {
        let newEnemy = new Enemy(enemy.width, enemy.height, enemy.color, enemy.x, enemy.y, 0, enemy.speed, enemy.health, enemy.projectileType, enemy.shootSpeed);
        newEnemy.speedX = enemy.speedX;
        newEnemy.speedY = enemy.speedY;
        newEnemy.directionX = enemy.directionX;
        newEnemy.directionY = enemy.directionY;
        return newEnemy;
    }

    setDirection(direction) {
        this.directionX = Math.cos(direction * (Math.PI / 180));
        this.directionY = Math.sin(direction * (Math.PI / 180));
    }

    takeDamage(damage) {
        this.health -= damage;
    }

    shootProjectile(frameNo) {
        // Sets a delay on the number of volleys that can be fired
        if (frameNo % this.shootSpeed == 0) {
            // Exit early if the counter isn't in use anyways
            if (this.maxCounter == 0) {
                return true;
            }

            // Each time an attempt at firing is made, it checks if there are volleys available or if it is on delay
            if (this.canFire && this.counter != 0) {
                this.counter--;
                return true;
            } else if (this.delay == 0) {
                this.delay = this.maxDelay;
                this.counter = this.maxCounter;
                this.canFire = true;
            } else {
                this.delay--;
                this.canFire = false;
            }
        }
        return false;
    }

    move() {
        this.x += this.directionX * this.speed;
        this.y += this.directionY * this.speed;
    }

    homeToObject(component) {
        let xMovement = component.x - this.x;
        let yMovement = component.y - this.y;
        let direction = Math.atan(yMovement / xMovement);
        // Accounts for atan only being defined between -90 and 90 degrees
        if (xMovement > 0) {
            direction += Math.PI;
        }
        // x and y-axes are flipped in the canvas, this is to correct for that
        direction += Math.PI;
        this.directionX = Math.cos(direction);
        this.directionY = Math.sin(direction);
    }

    // Bounces off the boundaries
    bounceOffWalls(myGameArea) {
        let bounceOff = false;
        if (this.x < 0) {
            this.directionX *= -1;
        } else if (this.x > myGameArea.canvas.width - this.width) {
            this.directionX *= -1;
        }

        if (this.y < 0) {
            this.directionY *= -1;
        } else if (this.y > myGameArea.canvas.height - this.height) {
            this.directionY *= -1;
        }
    }

    update(myGameArea) {
        super.update(myGameArea);
        // Duration applies unless -1 pauses it, always keeping the enemy on screen
        if (this.duration != -1) {
            this.duration--;
        }
    }

}