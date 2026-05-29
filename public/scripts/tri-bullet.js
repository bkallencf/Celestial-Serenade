/***********************************************
 * San Francisco State University
 * CSC 317 - Intro to Web Software Development
 * File Name: tri-bullet.js
 * Author: Benji Kallen
 * Student ID: 924068025
 * GitHub: https://github.com/CSC317-S26/assignment-3-bkallencf.git
 ***********************************************/

import { Projectile } from './projectile.js';

export class TriBullet {
    constructor(width, height, color, x, y, speed, damage, duration, direction, spacing) {
        this.spacing = spacing;
        this.bullets = [
                        new Projectile(width, height, color, x, y, speed, damage, duration, direction),
                        new Projectile(width, height, color, x, y, speed, damage, duration, direction - this.spacing),
                        new Projectile(width, height, color, x, y, speed, damage, duration, direction + this.spacing)
                    ];
    }

    static clone(triBullet) {
        return new TriBullet(triBullet.bullets[0].width, triBullet.bullets[0].height, triBullet.bullets[0].color, 0, 0, triBullet.bullets[0].speed, triBullet.bullets[0].damage, triBullet.bullets[0].duration, triBullet.bullets[0].direction, triBullet.spacing);
    }

    updateTriBulletsAngleDirection(direction) {
        this.bullets[0].directionX = Math.cos(direction * (Math.PI / 180));
        this.bullets[0].directionY = Math.sin(direction * (Math.PI / 180));
        this.bullets[1].directionX = Math.cos((direction - this.spacing) * (Math.PI / 180));
        this.bullets[1].directionY = Math.sin((direction - this.spacing) * (Math.PI / 180));
        this.bullets[2].directionX = Math.cos((direction + this.spacing) * (Math.PI / 180));
        this.bullets[2].directionY = Math.sin((direction + this.spacing) * (Math.PI / 180));
    }

    updateTriBulletsAngleComponent(component) {
        this.bullets[0].homeToObject(component);

        let direction = Math.atan(this.bullets[0].directionY / this.bullets[0].directionX);        // Accounts for atan only being defined between -90 and 90 degrees
        if (this.bullets[0].directionX < 0) {
            direction += Math.PI;
        }

        // Update the other bullets
        this.bullets[1].directionX = Math.cos((direction - (this.spacing * (Math.PI / 180))));
        this.bullets[1].directionY = Math.sin((direction - (this.spacing * (Math.PI / 180))));
        this.bullets[2].directionX = Math.cos((direction + (this.spacing * (Math.PI / 180))));
        this.bullets[2].directionY = Math.sin((direction + (this.spacing * (Math.PI / 180))));
    }

    updateOrigin(x, y) {
        this.bullets[0].x = x;
        this.bullets[0].y = y;
        this.bullets[1].x = x;
        this.bullets[1].y = y;
        this.bullets[2].x = x;
        this.bullets[2].y = y;
    }

    checkDuration() {
        return this.bullets[0].checkDuration();
    }

    newPos() {
        this.bullets.forEach(bullet => {
            bullet.newPos();
        });
    }

    update(myGameArea) {
        this.bullets.forEach(bullet => {
            bullet.update(myGameArea);
        });
    }
}