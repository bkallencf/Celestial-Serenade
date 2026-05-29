/***********************************************
 * San Francisco State University
 * CSC 317 - Intro to Web Software Development
 * File Name: initialize-levels.js
 * Author: Benji Kallen
 * Student ID: 924068025
 * GitHub: https://github.com/CSC317-S26/assignment-3-bkallencf.git
 ***********************************************/

import { Player } from './player.js';
import { Enemy } from './enemy.js';
import * as Prefab from './prefabs.js';

export function startLevelOne(myGameArea) {
    // To position an object in the middle: x = width / 2 - object.width
    let player = Prefab.defaultPlayer;
    player.x = myGameArea.canvas.width / 2 - 10;
    player.y = myGameArea.canvas.height - 20;
    let enemies = [];

    // Wave 1
    let w1e1Basic = Enemy.clone(Prefab.basicEnemy);
    w1e1Basic.x = myGameArea.canvas.width / 4;
    w1e1Basic.y = 120;
    w1e1Basic.duration = 5 * 33;
    w1e1Basic.spawnDelay = 2 * 33;
    enemies.push(w1e1Basic);

    let w1e2Basic = Enemy.clone(Prefab.basicEnemy);
    w1e2Basic.x = myGameArea.canvas.width / 4 + w1e1Basic.width + 10;
    w1e2Basic.y = 120;
    w1e2Basic.duration = 5 * 33;
    w1e2Basic.spawnDelay = 2 * 33;
    enemies.push(w1e2Basic);

    // Wave 2
    let w2e1Basic = Enemy.clone(Prefab.basicEnemy);
    w2e1Basic.x = (myGameArea.canvas.width / 4) * 3 - w2e1Basic.width;
    w2e1Basic.y = 120;
    w2e1Basic.duration = 5 * 33;
    w2e1Basic.spawnDelay = 2 * 33 + w1e1Basic.spawnDelay + w1e1Basic.duration;
    enemies.push(w2e1Basic);

    let w2e2Basic = Enemy.clone(Prefab.basicEnemy);
    w2e2Basic.x = (myGameArea.canvas.width / 4) * 3 - 2 * w2e1Basic.width - 10;
    w2e2Basic.y = 120;
    w2e2Basic.duration = 5 * 33;
    w2e2Basic.spawnDelay = 2 * 33 + w1e1Basic.spawnDelay + w1e1Basic.duration;
    enemies.push(w2e2Basic);

    // Wave 3
    let w3e1Tri = Enemy.clone(Prefab.triEnemy);
    w3e1Tri.x = (myGameArea.canvas.width / 2) - (w3e1Tri.width / 2);
    w3e1Tri.y = 120;
    w3e1Tri.duration = 10 * 33;
    w3e1Tri.spawnDelay = 3 * 33 + w2e1Basic.spawnDelay + w2e1Basic.duration;
    w3e1Tri.maxDelay = 20;
    w3e1Tri.maxCounter = 5;
    w3e1Tri.health = 30;
    enemies.push(w3e1Tri);

    // Wave 4
    let w4e1Tri = Enemy.clone(Prefab.triEnemy);
    w4e1Tri.x = (myGameArea.canvas.width / 4) - (w4e1Tri.width / 2);
    w4e1Tri.y = 120;
    w4e1Tri.duration = 14 * 33;
    w4e1Tri.spawnDelay = 2 * 33 + w3e1Tri.spawnDelay + w3e1Tri.duration;
    w4e1Tri.maxDelay = 20;
    w4e1Tri.maxCounter = 5;
    w4e1Tri.health = 20;
    enemies.push(w4e1Tri);

    let w4e2Tri = Enemy.clone(Prefab.triEnemy);
    w4e2Tri.x = (myGameArea.canvas.width / 4) * 3 - (w4e2Tri.width / 2);
    w4e2Tri.y = 120;
    w4e2Tri.duration = 14 * 33;
    w4e2Tri.spawnDelay = 2 * 33 + w3e1Tri.spawnDelay + w3e1Tri.duration;
    w4e2Tri.maxDelay = 20;
    w4e2Tri.maxCounter = 5;
    w4e2Tri.health = 20;
    enemies.push(w4e2Tri);

    // Wave 5
    let w5e1Ring = Enemy.clone(Prefab.ringEnemy);
    w5e1Ring.x = (myGameArea.canvas.width / 2) - (w5e1Ring.width / 2);
    w5e1Ring.y = 120;
    w5e1Ring.duration = -1;
    w5e1Ring.spawnDelay = 1 * 33 + w4e1Tri.spawnDelay + w4e1Tri.duration;
    w5e1Ring.maxDelay = 20;
    w5e1Ring.maxCounter = 15;
    w5e1Ring.health = 30;
    w5e1Ring.score = 300;
    enemies.push(w5e1Ring);

    let w5e2Basic = Enemy.clone(Prefab.basicEnemy);
    w5e2Basic.x = myGameArea.canvas.width / 4;
    w5e2Basic.y = 120;
    w5e2Basic.duration = -1;
    w5e2Basic.spawnDelay = 1 * 33 + w4e1Tri.spawnDelay + w4e1Tri.duration;
    enemies.push(w5e2Basic);

    let w5e3Basic = Enemy.clone(Prefab.basicEnemy);
    w5e3Basic.x = (myGameArea.canvas.width / 4) * 3 - w2e1Basic.width;
    w5e3Basic.y = 120;
    w5e3Basic.duration = -1;
    w5e3Basic.spawnDelay = 1 * 33 + w4e1Tri.spawnDelay + w4e1Tri.duration;
    enemies.push(w5e3Basic);

    return [player, enemies];
}

export function startLevelTwo(myGameArea) {
    let player = Prefab.defaultPlayer;
    player.x = myGameArea.canvas.width / 2 - 10;
    player.y = myGameArea.canvas.height - 20;
    player.damage = 2;
    let enemies = [];

    // Wave 1
    let w1e1Charging = Enemy.clone(Prefab.chargingEnemy);
    w1e1Charging.x = myGameArea.canvas.width / 2 - w1e1Charging.width;
    w1e1Charging.y = 0;
    w1e1Charging.duration = 5 * 33;
    w1e1Charging.spawnDelay = 2 * 33;
    enemies.push(w1e1Charging);

    let w1e2Charging = Enemy.clone(Prefab.chargingEnemy);
    w1e2Charging.x = myGameArea.canvas.width / 2 - w1e2Charging.width;
    w1e2Charging.y = 0;
    w1e2Charging.duration = 5 * 33;
    w1e2Charging.spawnDelay = 2 * 33 + 5;
    enemies.push(w1e2Charging);

    let w1e3Charging = Enemy.clone(Prefab.chargingEnemy);
    w1e3Charging.x = myGameArea.canvas.width / 2 - w1e3Charging.width;
    w1e3Charging.y = 0;
    w1e3Charging.duration = 5 * 33;
    w1e3Charging.spawnDelay = 2 * 33 + 10;
    enemies.push(w1e3Charging);

    let w1e4Charging = Enemy.clone(Prefab.chargingEnemy);
    w1e4Charging.x = myGameArea.canvas.width / 2 - w1e4Charging.width;
    w1e4Charging.y = 0;
    w1e4Charging.duration = 5 * 33;
    w1e4Charging.spawnDelay = 2 * 33 + 15;
    enemies.push(w1e4Charging);

    let w1e5Charging = Enemy.clone(Prefab.chargingEnemy);
    w1e5Charging.x = myGameArea.canvas.width / 2 - w1e5Charging.width;
    w1e5Charging.y = 0;
    w1e5Charging.duration = 5 * 33;
    w1e5Charging.spawnDelay = 2 * 33 + 20;
    enemies.push(w1e5Charging);

    // Wave 2
    let w2e1Basic = Enemy.clone(Prefab.basicEnemy);
    w2e1Basic.x = 0;
    w2e1Basic.y = 120;
    w2e1Basic.duration = 4 * 33;
    w2e1Basic.spawnDelay = w1e5Charging.spawnDelay + 5;
    w2e1Basic.speed = 4;
    w2e1Basic.setDirection(0); 
    enemies.push(w2e1Basic);

    let w2e2Basic = Enemy.clone(Prefab.basicEnemy);
    w2e2Basic.x = 0;
    w2e2Basic.y = 120;
    w2e2Basic.duration = 4 * 33;
    w2e2Basic.spawnDelay = w1e5Charging.spawnDelay + 15;
    w2e2Basic.speed = 4;
    w2e2Basic.setDirection(0); 
    enemies.push(w2e2Basic);

    let w2e3Basic = Enemy.clone(Prefab.basicEnemy);
    w2e3Basic.x = myGameArea.canvas.width;
    w2e3Basic.y = 90;
    w2e3Basic.duration = 4 * 33;
    w2e3Basic.spawnDelay = w1e5Charging.spawnDelay + 5;
    w2e3Basic.speed = 4;
    w2e3Basic.setDirection(180); 
    enemies.push(w2e3Basic);

    let w2e4Basic = Enemy.clone(Prefab.basicEnemy);
    w2e4Basic.x = myGameArea.canvas.width;
    w2e4Basic.y = 90;
    w2e4Basic.duration = 4 * 33;
    w2e4Basic.spawnDelay = w1e5Charging.spawnDelay + 15;
    w2e4Basic.speed = 4;
    w2e4Basic.setDirection(180); 
    enemies.push(w2e4Basic);

    // Wave 3
    let w3e1Ring = Enemy.clone(Prefab.ringEnemy);
    w3e1Ring.x = (myGameArea.canvas.width / 4) - (w3e1Ring.width / 2);
    w3e1Ring.y = 120;
    w3e1Ring.duration = 10 * 33;
    w3e1Ring.spawnDelay = w2e4Basic.spawnDelay + 40;
    w3e1Ring.maxDelay = 10;
    w3e1Ring.maxCounter = 3;
    enemies.push(w3e1Ring);

    let w3e2Ring = Enemy.clone(Prefab.ringEnemy);
    w3e2Ring.x = (myGameArea.canvas.width / 4) * 3 - (w3e1Ring.width / 2);
    w3e2Ring.y = 120;
    w3e2Ring.duration = 10 * 33;
    w3e2Ring.spawnDelay = w2e4Basic.spawnDelay + 40;
    w3e2Ring.maxDelay = 10;
    w3e2Ring.maxCounter = 3;
    enemies.push(w3e2Ring);

    // Wave 4
    let w4e1Basic = Enemy.clone(Prefab.basicEnemy);
    w4e1Basic.x = 30;
    w4e1Basic.y = myGameArea.canvas.height;
    w4e1Basic.duration = 8 * 33;
    w4e1Basic.spawnDelay = w3e2Ring.spawnDelay + 3 * 33;
    w4e1Basic.speed = 3;
    w4e1Basic.setDirection(270);
    enemies.push(w4e1Basic);

    let w4e2Basic = Enemy.clone(Prefab.basicEnemy);
    w4e2Basic.x = 30;
    w4e2Basic.y = myGameArea.canvas.height;
    w4e2Basic.duration = 8 * 33;
    w4e2Basic.spawnDelay = w3e2Ring.spawnDelay + 3 * 33 + 20;
    w4e2Basic.speed = 3;
    w4e2Basic.setDirection(270);
    enemies.push(w4e2Basic);

    let w4e3Basic = Enemy.clone(Prefab.basicEnemy);
    w4e3Basic.x = 30;
    w4e3Basic.y = myGameArea.canvas.height;
    w4e3Basic.duration = 8 * 33;
    w4e3Basic.spawnDelay = w3e2Ring.spawnDelay + 3 * 33 + 40;
    w4e3Basic.speed = 3;
    w4e3Basic.setDirection(270);
    enemies.push(w4e3Basic);

    let w4e4Basic = Enemy.clone(Prefab.basicEnemy);
    w4e4Basic.x = 30;
    w4e4Basic.y = myGameArea.canvas.height;
    w4e4Basic.duration = 8 * 33;
    w4e4Basic.spawnDelay = w3e2Ring.spawnDelay + 3 * 33 + 60;
    w4e4Basic.speed = 3;
    w4e4Basic.setDirection(270);
    enemies.push(w4e4Basic);

    let w4e5Basic = Enemy.clone(Prefab.basicEnemy);
    w4e5Basic.x = 30;
    w4e5Basic.y = myGameArea.canvas.height;
    w4e5Basic.duration = 8 * 33;
    w4e5Basic.spawnDelay = w3e2Ring.spawnDelay + 3 * 33 + 80;
    w4e5Basic.speed = 3;
    w4e5Basic.setDirection(270);
    enemies.push(w4e5Basic);

    let w4e6Basic = Enemy.clone(Prefab.basicEnemy);
    w4e6Basic.x = myGameArea.canvas.width - w4e6Basic.width - 30;
    w4e6Basic.y = myGameArea.canvas.height;
    w4e6Basic.duration = 8 * 33;
    w4e6Basic.spawnDelay = w3e2Ring.spawnDelay + 3 * 33;
    w4e6Basic.speed = 3;
    w4e6Basic.setDirection(270);
    enemies.push(w4e6Basic);

    let w4e7Basic = Enemy.clone(Prefab.basicEnemy);
    w4e7Basic.x = myGameArea.canvas.width - w4e7Basic.width - 30;
    w4e7Basic.y = myGameArea.canvas.height;
    w4e7Basic.duration = 8 * 33;
    w4e7Basic.spawnDelay = w3e2Ring.spawnDelay + 3 * 33 + 20;
    w4e7Basic.speed = 3;
    w4e7Basic.setDirection(270);
    enemies.push(w4e7Basic);

    let w4e8Basic = Enemy.clone(Prefab.basicEnemy);
    w4e8Basic.x = myGameArea.canvas.width - w4e8Basic.width - 30;
    w4e8Basic.y = myGameArea.canvas.height;
    w4e8Basic.duration = 8 * 33;
    w4e8Basic.spawnDelay = w3e2Ring.spawnDelay + 3 * 33 + 40;
    w4e8Basic.speed = 3;
    w4e8Basic.setDirection(270);
    enemies.push(w4e8Basic);

    let w4e9Basic = Enemy.clone(Prefab.basicEnemy);
    w4e9Basic.x = myGameArea.canvas.width - w4e9Basic.width - 30;
    w4e9Basic.y = myGameArea.canvas.height;
    w4e9Basic.duration = 8 * 33;
    w4e9Basic.spawnDelay = w3e2Ring.spawnDelay + 3 * 33 + 60;
    w4e9Basic.speed = 3;
    w4e9Basic.setDirection(270);
    enemies.push(w4e9Basic);

    let w4e10Basic = Enemy.clone(Prefab.basicEnemy);
    w4e10Basic.x = myGameArea.canvas.width - w4e10Basic.width - 30;
    w4e10Basic.y = myGameArea.canvas.height;
    w4e10Basic.duration = 8 * 33;
    w4e10Basic.spawnDelay = w3e2Ring.spawnDelay + 3 * 33 + 80;
    w4e10Basic.speed = 3;
    w4e10Basic.setDirection(270);
    enemies.push(w4e10Basic);

    // Wave 5
    let w5e1Ring = Enemy.clone(Prefab.ringEnemy);
    w5e1Ring.x = (myGameArea.canvas.width / 2) - (w5e1Ring.width / 2);
    w5e1Ring.y = 120;
    w5e1Ring.duration = -1;
    w5e1Ring.spawnDelay = w4e10Basic.spawnDelay + w4e10Basic.duration;
    w5e1Ring.maxCounter = 0;
    w5e1Ring.shootSpeed = 20;
    w5e1Ring.speed = 3;
    w5e1Ring.health = 50;
    w5e1Ring.setDirection(0);
    w5e1Ring.bounces = true;
    enemies.push(w5e1Ring);

    return [player, enemies];
}

export function startLevelThree(myGameArea) {
    let player = Prefab.defaultPlayer;
    player.x = myGameArea.canvas.width / 2 - 10;
    player.y = myGameArea.canvas.height - 20;
    player.damage = 3;
    let enemies = [];

    return [player, enemies];
}