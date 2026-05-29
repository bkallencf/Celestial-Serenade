/***********************************************
 * San Francisco State University
 * CSC 317 - Intro to Web Software Development
 * File Name: game-area.js
 * Author: Benji Kallen
 * Student ID: 924068025
 * GitHub: https://github.com/CSC317-S26/assignment-3-bkallencf.git
 ***********************************************/

import { Player } from './player.js';
import { Enemy } from './enemy.js';
import { Projectile } from './projectile.js';
import { TriBullet } from './tri-bullet.js';
import { RingBullet } from './ring-bullet.js';
import * as Prefab from './prefabs.js';
import { startLevelOne, startLevelTwo, startLevelThree } from './initialize-levels.js';

/* Globals */
var player;                     // Stores the player character; can be upgraded
var playerProjectiles = [];     // Stores the current player projectiles
var enemies = [];
var enemyProjectiles = [];
var enemyGroupedProjectiles = [];
var totalScore = 0;             // Score = baseEnemyScore + timeBonusScore
var level = 1;
var levelBeaten = true;
var isPaused = false;
var gameOver = false;
var levelTransition = 0;        // Gives time for the victory screen

// Allows the HTML to call startGame upon loading
window.startGame = startGame;

// Initially called by the body of the main page
function startGame() {
    myGameArea.start();
    createStartMenu();
}

var myGameArea = {
    // Create the canvas area on the web page
    canvas : document.createElement("canvas"),
    codes : [], // Allows things to render the first time when using keyboard controls for some reason
    start : function() {
        // Updates every 33ms = 60 fps
        // Reset the interval every game loop bc otherwise zoooooom
        clearInterval(this.interval);
        this.interval = null;

        // Styling for the new canvas element
        this.canvas.width = 480;
        this.canvas.height = 720;
        this.canvas.style = "position: absolute; top: 0px; left: 0px; right: 0px; bottom: 0px; margin: auto; border:2px solid blue; padding: 0px";

        // Object that provides methods for drawing
        this.context = this.canvas.getContext("2d");

        // Inserts the canvas as the first child node of the bodyw
        document.body.insertBefore(this.canvas, document.body.childNodes[0]);

        // Keeps track of the number of elapsed frames
        this.frameNo = 0;
        
        // Keyboard Controls
        window.addEventListener("keydown", function(e) {
            myGameArea.codes = (myGameArea.codes || []);
            // code is indexed via a string
            if (e.code != "Escape") {
                myGameArea.codes[e.code] = true;
            
            // Special behaviour to pause/unpause the game
            } else {
                myGameArea.codes["Escape"] = !myGameArea.codes["Escape"];
                isPaused = myGameArea.codes["Escape"];
            }
        });
        window.addEventListener("keyup", function(e) {
            // Doesn't unpause upon releasing the key
            if (e.code != "Escape") {
                myGameArea.codes[e.code] = false;
            }
        });

        // Mouse Controls
        window.addEventListener("mousemove", function(e) {
            myGameArea.x = e.pageX;
            myGameArea.y = e.pageY;
        });
    },

    // Clear the canvas every frame to avoid duplicating objects
    clear : function() {
        this.context.clearRect(0, 0, this.canvas.width, this.canvas.height);
    },

    // Stops the game (not in use currently)
    stop : function() {
        clearInterval(this.interval);
    },
}

/* GAMEPLAY ITEMS*/

function updateGameArea() {
    // Stops any and all execution of the main game loop if the game is paused
    // Can't pause during a game over or level transition
    if (isPaused && !gameOver && levelTransition == 0) {
        createPauseMenu();
        return;
    } else if (gameOver) {
        promptRestart();
        return;
    }
    // Initializes the enemies/player for the current level
    if (levelBeaten && levelTransition == 0) {
        switch(level) {
            case 1:
                [player, enemies] = startLevelOne(myGameArea);
                break;
            case 2:
                [player, enemies] = startLevelTwo(myGameArea);
                break;
            case 3:
                // Creates an unkillable dummyEnemy to avoid going to the next level, not an elegant solution, but it works
                let dummyEnemy = new Enemy(0, 0, "green", -60, -60, 0, 0, 99999, "charging", 99999);
                enemies.push(dummyEnemy);
                victoryScreen();
                return;
            //     [player, enemies] = startLevelThree(myGameArea);
            //     break;
            // case 4:
            //     break;
        };
        levelBeaten = false;
    }
    
    if (detectPlayerCollisions()) {
        gameOver = true;
        promptRestart();
    } else {
        // Clear out the entire canvas first
        myGameArea.clear();
        myGameArea.frameNo++;

        detectEnemyCollisions();
        
        // Read in player control input
        player.controlPlayer(myGameArea);
    
        // Update the player's position
        player.newPos();
        player.imageLayer.x = player.x - player.imageLayer.width / 2 + player.width / 2;
        player.imageLayer.y = player.y - player.imageLayer.height / 2 + player.height / 2;

        if (player.shootProjectile(myGameArea.frameNo)) {
            let newBullet = Projectile.clone(Prefab.defaultPlayerBullet);
            newBullet.damage = player.damage;
            newBullet.x = player.x + player.width / 2 - newBullet.width / 2;
            newBullet.y = player.y - player.height - newBullet.height;
            playerProjectiles.push(newBullet);
        }

        // Update each player, enemy, and projectile each frame
        enemies.forEach(enemy => {
            if (enemy.spawnDelay > 0) {
                enemy.spawnDelay--;
            } else {

                // Removes enemies if their time on screen is up
                if (enemy.duration == 0) {
                    const enemyIndex = enemies.indexOf(enemy);
                    if (enemyIndex > -1) {
                        enemies.splice(enemyIndex, 1);
                    }
                }

                enemy.move();
                if (enemy.bounces) {
                    enemy.bounceOffWalls(myGameArea)
                }
    
                // The enemy can spawn a projectile on the last frame they are active
                if (enemy.shootProjectile(myGameArea.frameNo)) {
                    let newBullet;
                    switch (enemy.projectileType) {
                        case "single":
                            newBullet = Projectile.clone(Prefab.basicEnemyBullet);
                            newBullet.x = enemy.x + enemy.width / 2 - newBullet.width / 2;
                            newBullet.y = enemy.y + enemy.height - newBullet.height;
                            newBullet.homeToObject(player);
                            enemyProjectiles.push(newBullet);
                            enemyGroupedProjectiles.push(newBullet);
                            break;
                        case "tri":
                            newBullet = TriBullet.clone(Prefab.triBulletAttack);
                            newBullet.updateOrigin(enemy.x + (enemy.width / 2) - (newBullet.bullets[0].width / 2), enemy.y + enemy.height - newBullet.bullets[0].height);
                            newBullet.updateTriBulletsAngleComponent(player);
                            enemyGroupedProjectiles.push(newBullet);
                            convertFromGrouped(newBullet.bullets);
                            break;
                        case "ring":
                            newBullet = RingBullet.clone(Prefab.ringBulletAttack);
                            newBullet.updateOrigin(enemy.x + (enemy.width / 2) - (newBullet.bullets[0].width / 2), enemy.y + (enemy.height / 2) - (newBullet.bullets[0].height / 2));
                            enemyGroupedProjectiles.push(newBullet);
                            convertFromGrouped(newBullet.bullets);
                            break;
                        default:
                            break;
                    }
                } else if (enemy.projectileType == "charging") {
                    if (!enemy.isHoming) {
                        enemy.homeToObject(player);
                        enemy.isHoming = true;
                    }
                    // enemy.move();
                }
                enemy.update(myGameArea)
            }
        });
        enemyGroupedProjectiles.forEach(eProj => {
            eProj.newPos();

            // Get rid of enemy projectiles after a while so they don't clutter hitbox calculations
            if (eProj.checkDuration()) {
                const eProjIndex = enemyGroupedProjectiles.indexOf(eProj);
                if (eProjIndex > -1) {
                    enemyGroupedProjectiles.splice(eProjIndex, 1);
                }
            }

            eProj.update(myGameArea)
        });
        player.imageLayer.update(myGameArea);
        player.update(myGameArea);
        playerProjectiles.forEach(pProj => {
            pProj.newPos();
            pProj.update(myGameArea)
        });
    }

    // Checks if the player has beaten the level and clears all items from the screen
    checkLevelBeaten();

    // Draw the score last to keep it on top
    createText(70, 30, "Score: " + totalScore, "18pt Times New Roman");
}

function detectPlayerCollisions() {
    let crash = false;
    // Use of foreach loops from Stack Overflow: https://stackoverflow.com/questions/9329446/loop-for-each-over-an-array-in-javascript
    // Check if the player collided with the main body of an enemy
    enemies.forEach(enemy => {
        if (!crash && player.crashWith(enemy)) {
            crash = true;
        }
    });

    // Check if the player collided with an enemy projectile
    enemyProjectiles.forEach(eProj => {
        if (!crash && player.crashWith(eProj)) {
            crash = true;
        }
    });
    return crash;
}

// Currently O(n^3), might want to consider improving the efficiency where possible
function detectEnemyCollisions() {
    if (myGameArea.frameNo % 4 == 0) {
        playerProjectiles.forEach(pProj => {
            enemies.forEach(enemy => {
                // Only takes damage/destroys projectiles for enemies that have spawned in
                if (enemy.spawnDelay <= 0) {
                    if (pProj.crashWith(enemy)) {
                        enemy.takeDamage(pProj.damage);
                        const pProjIndex = playerProjectiles.indexOf(pProj);
                        if (pProjIndex > -1) {
                            playerProjectiles.splice(pProjIndex, 1);
                        }
        
                        if (enemy.health <= 0) {
                            // Add points upon defeating an enemy
                            totalScore += enemy.score;
                            if (enemy.duration != -1) {
                                totalScore += enemy.duration;
                            }
                            // Item removal from Stack Overflow: https://stackoverflow.com/questions/5767325/how-can-i-remove-a-specific-item-from-an-array-in-javascript
                            const enemyIndex = enemies.indexOf(enemy);
                            if (enemyIndex > -1) {
                                enemies.splice(enemyIndex, 1);
                            }
                        }
                    }
                }
            });
    
            // Removes bullets if their duration has expired, too
            if (pProj.duration <= 0) {
                const pProjIndex = playerProjectiles.indexOf(pProj);
                if (pProjIndex > -1) {
                    playerProjectiles.splice(pProjIndex, 1);
                }
            }
        });
    }
}

// Converts from grouped projectiles to singular projectiles for hit detection
function convertFromGrouped(groupedEnemyProjectile) {
    groupedEnemyProjectile.forEach(eProj => {
        enemyProjectiles.push(eProj);
    });
}

function checkLevelBeaten() {
    // Checks if the player has beaten the level and clears all items from the screen
    if (enemies.length == 0 && !levelBeaten) {
        playerProjectiles = [];
        enemies = [];
        enemyProjectiles = [];
        enemyGroupedProjectiles = [];
        totalScore += 1000 * level;             // Add score for beating a level
        levelBeaten = true;
        levelTransition = 3 * 33;
    }
    if (enemies.length == 0) {
        // Untoggles the pause trigger just in case one is buffered during the tranition
        isPaused = false;
        createText(myGameArea.canvas.width / 2, 100, "Level " + level + " Complete!", "24pt Times New Roman");
        levelTransition--;
        // Only moves to the next level once the transition timer has run out
        if (levelTransition == 0) {
            level++;
        }
    }
}

/* MENU ITEMS */

myGameArea.canvas.addEventListener

function createStartMenu() {
    let startButton = {
        x: myGameArea.canvas.width / 2 - 100,
        y: myGameArea.canvas.height / 2 - 50,
        width: 200,
        height: 100,
        text: "Start!"
    };
    createButton(startButton);
    createText(myGameArea.canvas.width / 2, 100, "Celestial Serenade", "32pt Bitcount Prop Single");

    myGameArea.canvas.addEventListener("click", function(event) {
        let mousePos = getMousePos(event);

        // Updates every 33ms = 60 fps  
        if (isInside(mousePos, startButton)) {
            clearInterval(myGameArea.interval);
            myGameArea.interval = null;
            myGameArea.interval = setInterval(updateGameArea, 33);
        }
    });
}

function createPauseMenu() {
    // Pause updating the game area until the game starts
    isPaused = true;

    createText(myGameArea.canvas.width / 2, 100, "Paused", "24pt Times New Roman");

    // Create the buttons
    var keyboardButton = {
        // canvas.width / 2 - button.width / 2
        x: myGameArea.canvas.width / 2 - 100,
        y: 400,
        width: 200,
        height: 100,
        text: "Keyboard"
    };
    createButton(keyboardButton);

    var mouseButton = {
        x: myGameArea.canvas.width / 2 - 100,
        y: 200,
        width: 200,
        height: 100,
        text: "Mouse"
    };
    createButton(mouseButton);

    // Listen for clicks on the canvas area to change the controls
    myGameArea.canvas.addEventListener("click", function(event) {
        let mousePos = getMousePos(event);

        // Add in the control systems to either control with the mouse or control with the keyboard
        if (isInside(mousePos, keyboardButton)) {
            Player.changeControls("keyboard-controls");
            isPaused = false;
        } else if (isInside(mousePos, mouseButton)) {
            Player.changeControls("mouse-controls");
            isPaused = false;        }
    });
}

// Lets the player restart the current level they're on (currently consequence free)
function promptRestart() {
    let restartButton = {
        x: myGameArea.canvas.width / 2 - 100,
        y: myGameArea.canvas.height / 2 - 50,
        width: 200,
        height: 100,
        text: "Restart?"
    };
    createButton(restartButton);

    myGameArea.canvas.addEventListener("click", function(event) {
        let mousePos = getMousePos(event);

        // Restarts the game loop
        if (isInside(mousePos, restartButton)) {
            playerProjectiles = [];
            enemies = [];
            enemyProjectiles = [];
            enemyGroupedProjectiles = [];
            totalScore = 0;
            levelBeaten = true;
            gameOver = false;
        }
    });
}

// Creates the ending screen after achieving victory after defeating everything
function victoryScreen() {
    // Prevents pausing
    levelTransition = 1;
    myGameArea.clear();
    createText(myGameArea.canvas.width / 2, 120, "YOU WIN", "32pt Times New Roman");
    createText(myGameArea.canvas.width / 2, 160, "Congrats on saving the galaxy!", "18pt Times New Roman");
    createText(myGameArea.canvas.width / 2, 200, "Score: " + totalScore, "18pt Times New Roman");
    createText(myGameArea.canvas.width / 2, 240, "Play again for a better score?", "18pt Times New Roman");
    let playAgainButton = {
        x: myGameArea.canvas.width / 2 - 100,
        y: 280,
        width: 200,
        height: 100,
        text: "Play Again"
    };
    createButton(playAgainButton);
    clearInterval(myGameArea.interval);

    myGameArea.canvas.addEventListener("click", function(event) {
        let mousePos = getMousePos(event);

        // Resets the entire game to play from the beginning again
        if (isInside(mousePos, playAgainButton)) {
            playerProjectiles = [];
            enemies = [];
            enemyProjectiles = [];
            enemyGroupedProjectiles = [];
            totalScore = 0;
            level = 1;
            levelBeaten = true;
            isPaused = false;
            gameOver = false;
            levelTransition = 0;
            startGame();
        }
    });
}

// Creating buttons w/in the game area from Stack Overflow: https://stackoverflow.com/questions/24384368/simple-button-in-html5-canvas
// Detects the position of the mouse
function getMousePos(event) {
    var rect = myGameArea.canvas.getBoundingClientRect();
    return {
        x: event.clientX - rect.left,
        y: event.clientY - rect.top
    };
}

// Detects if the mouse is contained within the area of a button on the canvas
function isInside(pos, rect) {
    return pos.x > rect.x && pos.x < rect.x + rect.width && pos.y < rect.y + rect.height && pos.y > rect.y;
}

// Creates clickable menu buttons (and general boxes)
function createButton(rect) {
    let ctx = myGameArea.context;
    ctx.beginPath();
    ctx.rect(rect.x, rect.y, rect.width, rect.height);
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(rect.x, rect.y, rect.width, rect.height);
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = "#000000";
    ctx.stroke();
    ctx.closePath();
    ctx.font = "24pt Times New Roman";
    ctx.fillStyle = "#000000";
    // Text alignment help from Stack Overflow: https://stackoverflow.com/questions/24565458/centering-text-inside-a-canvas-rectangle-button
    ctx.textAlign="center"; 
    ctx.textBaseline = "middle";
    ctx.fillText(rect.text, rect.x + rect.width / 2, rect.y + 50);
}

function createText(x, y, text, font) {
    let ctx = myGameArea.context;
    ctx.font = font;
    ctx.fillStyle = "#FFFFFF";
    ctx.textAlign="center"; 
    ctx.textBaseline = "middle";
    ctx.fillText(text, x, y);
}