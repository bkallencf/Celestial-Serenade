/***********************************************
 * San Francisco State University
 * CSC 317 - Intro to Web Software Development
 * File Name: ring-bullet.js
 * Author: Benji Kallen
 * Student ID: 924068025
 * GitHub: https://github.com/CSC317-S26/assignment-3-bkallencf.git
 ***********************************************/

import { Projectile } from './projectile.js';

export class RingBullet {
    constructor(width, height, color, x, y, speed, damage, duration, numBullets) {
        this.numBullets = numBullets;
        this.bullets = [];
        let spacing = 360 / this.numBullets;
        for (let i = 0; i < this.numBullets; i++) {
            this.bullets.push(new Projectile(width, height, color, x, y, speed, damage, duration, i * spacing));
        }
    }

    static clone(ringBullet) {
        return new RingBullet(ringBullet.bullets[0].width, ringBullet.bullets[0].height, ringBullet.bullets[0].color, 0, 0, ringBullet.bullets[0].speed, ringBullet.bullets[0].damage, ringBullet.bullets[0].duration, ringBullet.numBullets);
    }

    updateOrigin(x, y) {
        this.bullets.forEach(bullet => {
            bullet.x = x;
            bullet.y = y;
        });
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