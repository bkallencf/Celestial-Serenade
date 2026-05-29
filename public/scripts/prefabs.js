/***********************************************
 * San Francisco State University
 * CSC 317 - Intro to Web Software Development
 * File Name: prefabs.js
 * Author: Benji Kallen
 * Student ID: 924068025
 * GitHub: https://github.com/CSC317-S26/assignment-3-bkallencf.git
 ***********************************************/

import { Player } from './player.js';
import { Enemy } from './enemy.js';
import { Projectile } from './projectile.js';
import { TriBullet } from './tri-bullet.js';
import { RingBullet } from './ring-bullet.js';

// width, height, color, x, y, speed, shootSpeed
export const defaultPlayer = new Player(5, 5, "red", 0, 0, 5, 8);

// width, height, color, x, y, speed, damage, duration, direction
export const defaultPlayerBullet = new Projectile(10, 40, "blue", 0, 0, 8, 1, 3, 90);
export const basicEnemyBullet = new Projectile(15, 15, "#FC03AD", 0, 0, 3, 1, 6, 270);

// width, height, color, x, y, direction, speed, health, projectileType, shootSpeed
export const basicEnemy = new Enemy(30, 30, "green", 0, 0, 0, 0, 3, "single", 45);
export const chargingEnemy = new Enemy(20, 20, "green", 0, 0, 90, 7, 4, "charging", 0);
export const triEnemy = new Enemy(50, 50, "green", 0, 0, 0, 0, 5, "tri", 6);
export const ringEnemy = new Enemy(40, 40, "green", 0, 0, 0, 0, 5, "ring", 8);


// width, height, color, x, y, speed, damage, duration, direction, spacing
export const triBulletAttack = new TriBullet(15, 15, "#FC03AD", 0, 0, 3, 1, 6, 270, 10);

// width, height, color, x, y, speed, damage, duration, numBullets
export const ringBulletAttack = new RingBullet(15, 15, "#FC03AD", 0, 0, 3, 1, 0.5, 36);