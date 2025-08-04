function left () {
    pins.analogWritePin(AnalogPin.P13, 0)
    pins.analogWritePin(AnalogPin.P14, 0)
    pins.analogWritePin(AnalogPin.P15, 0)
    pins.analogWritePin(AnalogPin.P16, 650)
}
function stop () {
    pins.analogWritePin(AnalogPin.P13, 0)
    pins.analogWritePin(AnalogPin.P14, 0)
    pins.analogWritePin(AnalogPin.P15, 0)
    pins.analogWritePin(AnalogPin.P16, 0)
}
function forward () {
    pins.analogWritePin(AnalogPin.P13, 0)
    pins.analogWritePin(AnalogPin.P14, 900)
    pins.analogWritePin(AnalogPin.P15, 0)
    pins.analogWritePin(AnalogPin.P16, 900)
}
makerbit.connectUltrasonicDistanceSensor(DigitalPin.P12, DigitalPin.P9)
led.enable(false)
OLED12864_I2C.init(60)
let turnCount = 0
basic.forever(function () {
    OLED12864_I2C.clear()
    OLED12864_I2C.showNumber(
    0,
    0,
    makerbit.getUltrasonicDistance(DistanceUnit.CM),
    1
    )
    basic.pause(500)
    if (makerbit.getUltrasonicDistance(DistanceUnit.CM) < 20) {
        stop()
        left()
        turnCount += 1
        basic.pause(1000)
    } else if (turnCount > 3) {
        stop()
    } else {
        forward()
    }
})
