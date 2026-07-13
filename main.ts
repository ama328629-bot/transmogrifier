input.onButtonPressed(Button.A, function () {
    binary = "" + binary + "1"
    basic.showString(binary)
    decimal = decimal * 2
    decimal = decimal + 1
    basic.clearScreen()
    basic.showNumber(decimal)
})
input.onButtonPressed(Button.AB, function () {
    basic.showNumber(decimal)
    basic.pause(100)
    basic.showNumber(decimal)
    basic.pause(100)
    decimal = 0
    binary = ""
    basic.clearScreen()
})
input.onButtonPressed(Button.B, function () {
    binary = "" + binary + "0"
    basic.showString(binary)
    decimal = decimal * 2
})
let binary = ""
let decimal = 0
decimal = 0
binary = ""
basic.forever(function () {
	
})
