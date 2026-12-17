// --- TŘESENÍ (Vylekaný obličej + výkřik) ---
input.onGesture(Gesture.Shake, function () {
    if (mode == "menu") {
        mode = "busy"
        basic.showIcon(IconNames.Surprised)
        soundExpression.yawn.play()
        basic.pause(1000)
        showMenu()
    }
})
// --- HRA 2: HAD (Tlačítko B, náhodná jablka v každém kole + pomalejší pohyb) ---
function playSnake () {
    let checkLimit: any;
let k: number;
mode = "snake"
    snakeX2 = [2, 1]
    snakeY2 = [2, 2]
    // 0: vpravo, 1: dolů, 2: vlevo, 3: nahoru
    firstApple = spawnApple(snakeX2, snakeY2, -1, -1)
    appleX = firstApple[0]
    appleY = firstApple[1]
    basic.pause(150)
    while (true) {
        roll2 = input.rotation(Rotation.Roll)
        pitch = input.rotation(Rotation.Pitch)
        if (Math.abs(roll2) > Math.abs(pitch)) {
            if (roll2 < -18 && dir2 != 0) {
                // Vlevo
                dir2 = 2
            } else if (roll2 > 18 && dir2 != 2) {
                // Vpravo
                dir2 = 0
            }
        } else if (pitch < -18 && dir2 != 1) {
            // Nahoru
            dir2 = 3
        } else if (pitch > 18 && dir2 != 3) {
            // Dolů
            dir2 = 1
        }
        headX = snakeX2[0]
        headY = snakeY2[0]
        if (dir2 == 0) {
            headX += 1
        } else if (dir2 == 1) {
            headY += 1
        } else if (dir2 == 2) {
            headX += -1
        } else if (dir2 == 3) {
            headY += -1
        }
        if (headX < 0 || headX > 4 || headY < 0 || headY > 4) {
            gameOverAnimation(snakeX2[0], snakeY2[0])
            break;
        }
        ateApple = headX == appleX && headY == appleY
        checkLimit = ateApple ? snakeX2.length : snakeX2.length - 1
for (let j = 1; j < checkLimit; j++) {
            if (snakeX2[j] == headX && snakeY2[j] == headY) {
                hitSelf = true
                break
            }
            
        }
if (hitSelf) {
            gameOverAnimation(snakeX2[0], snakeY2[0])
            break;
        }
        snakeX2.unshift(headX)
        snakeY2.unshift(headY)
        if (ateApple) {
            music.playTone(880, 100)
            _py.py_array_pop(snakeX2)
snakeX2.push(snakeX2[snakeX2.length - 1])
            snakeY2.push(snakeY2[snakeY2.length - 1])
            nextApple = spawnApple(snakeX2, snakeY2, appleX, appleY)
            appleX = nextApple[0]
            appleY = nextApple[1]
        } else {
            _py.py_array_pop(snakeX2)
_py.py_array_pop(snakeY2)
        }
        basic.clearScreen()
        led.plot(appleX, appleY)
        k = 0
        while (k <= snakeX2.length - 1) {
            led.plot(snakeX2[k], snakeY2[k])
            k += 1
        }
        basic.pause(480)
    }
}
function gameOverAnimation (px: number, py: number) {
    // Hluboký / smutný zvuk
    soundExpression.sad.play()
    cx = clampCoord(px)
    cy = clampCoord(py)
    // Rozšíření bodu hráče zhruba během 1 sekundy
    for (let r = 0; r <= 5; r++) {
        basic.clearScreen()
        for (let x = 0; x <= 4; x++) {
            for (let y = 0; y <= 4; y++) {
                if (Math.abs(x - cx) + Math.abs(y - cy) <= r) {
                    led.plot(x, y)
                }
            }
        }
        basic.pause(165)
    }
    basic.clearScreen()
    basic.pause(150)
    showMenu()
}
// --- DOTYK LOGA NAHOŘE (Smích se slzami v očích) ---
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    if (mode == "menu") {
        mode = "busy"
        basic.showLeds(`
            . # . # .
            # . . . #
            . . . . .
            # # # # #
            . # # # .
            `)
        soundExpression.giggle.play()
        basic.pause(500)
        showMenu()
    }
})
// --- HRA 1: ÚHYB (Tlačítko A, pohyb náklonem vlevo/vpravo) ---
function playDodge () {
    mode = "dodge"
    playerX = 2
    enemyX = Math.randomRange(0, 4)
    speed = 380
    basic.pause(150)
    while (true) {
        roll = input.rotation(Rotation.Roll)
        if (roll < -18 && playerX > 0) {
            playerX += -1
        } else if (roll > 18 && playerX < 4) {
            playerX += 1
        }
        basic.clearScreen()
        led.plot(playerX, 4)
        if (enemyY >= 0 && enemyY <= 4) {
            led.plot(enemyX, enemyY)
        }
        basic.pause(speed)
        if (enemyY == 4) {
            if (enemyX == playerX) {
                gameOverAnimation(playerX, 4)
                break;
            } else {
                enemyY = 0
                enemyX = Math.randomRange(0, 4)
                if (speed > 160) {
                    speed += 0 - 15
                }
            }
        } else {
            enemyY += 1
        }
    }
}
function clampCoord (val: number) {
    if (val < 0) {
        return 0
    }
    if (val > 4) {
        return 4
    }
    return val
}
// --- TLAČÍTKO A+B: SNĚHOVÁ VLOČKA, NOVOROČNÍ HUDBA A PŘÁNÍ K VÁNOCŮM ---
input.onButtonPressed(Button.AB, function () {
    if (mode == "menu") {
        mode = "snowflake"
        showSnowflakeIcon()
        control.inBackground(function on_in_background() {
            music.playMelody("E5 E5 E5 - E5 E5 E5 - E5 G5 C5 D5 E5 - - - ", 230)
        })
basic.pause(900)
        basic.showString("VESELÉ VÁNOCE")
        showSnowflakeIcon()
        basic.pause(900)
        showMenu()
    }
})
// --- VÝBĚR NÁHODNÉ POZICE JABLKA PRO HADA ---
function spawnApple (snakeX: any[], snakeY: number[], avoidX: number, avoidY: number) {
    let freeY: number[] = []
    let freeX: number[] = []
    let i: number;
for (let x2 = 0; x2 <= 4; x2++) {
        for (let y2 = 0; y2 <= 4; y2++) {
            if (avoidX >= 0 && avoidY >= 0 && x2 == avoidX && y2 == avoidY) {
                continue;
            }
            i = 0
            while (i <= snakeX.length - 1) {
                if (snakeX[i] == x2 && snakeY[i] == y2) {
                    onSnake = true
                    break;
                }
                i += 1
            }
            if (!(onSnake)) {
                freeX.push(x2)
                freeY.push(y2)
            }
        }
    }
    if (freeX.length > 0) {
        idx = Math.randomRange(0, freeX.length - 1)
        return [freeX[idx], freeY[idx]]
    }
    return [Math.randomRange(0, 4), Math.randomRange(0, 4)]
}
function showSnowflakeIcon () {
    basic.showLeds(`
        . . # . .
        # . # . #
        . # # # .
        # . # . #
        . . # . .
        `)
}
// "menu", "dodge", "snake", "snowflake", "busy"
// --- POMOCNÉ FUNKCE ---
function showMenu () {
    mode = "menu"
    basic.showIcon(IconNames.Happy)
}
let idx = 0
let onSnake = false
let enemyY = 0
let roll = 0
let speed = 0
let enemyX = 0
let playerX = 0
let cy = 0
let cx = 0
let nextApple: number[] = []
let dir2 = 0
let pitch = 0
let roll2 = 0
let appleY = 0
let appleX = 0
let firstApple: number[] = []
let mode = ""
let hitSelf = false
let snakeX2 : number[] = []
let snakeY2 : number[] = []
let headX = 0
let headY = 0
let ateApple = false
// "menu", "dodge", "snake", "snowflake", "busy"
mode = "menu"
basic.showString("AHOJ")
showMenu()
// --- HLAVNÍ SMYČKA MENU ---
basic.forever(function () {
    if (mode == "menu") {
        if (input.buttonIsPressed(Button.A) && !(input.buttonIsPressed(Button.B))) {
            basic.pause(120)
            if (!(input.buttonIsPressed(Button.B))) {
                while (input.buttonIsPressed(Button.A)) {
                    basic.pause(15)
                }
                playDodge()
            }
        } else if (input.buttonIsPressed(Button.B) && !(input.buttonIsPressed(Button.A))) {
            basic.pause(120)
            if (!(input.buttonIsPressed(Button.A))) {
                while (input.buttonIsPressed(Button.B)) {
                    basic.pause(15)
                }
                playSnake()
            }
        }
    }
})
// --- UVÍTÁNÍ: NOVOROČNÍ PÍSEŇ SOUČASNĚ S NÁPISEM AHOJ ---
control.inBackground(function () {
    music.playMelody("E5 E5 E5 - E5 E5 E5 - E5 G5 C5 D5 E5 - - - ", 220)
})
