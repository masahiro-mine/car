def left():
    pins.analog_write_pin(AnalogPin.P13, 0)
    pins.analog_write_pin(AnalogPin.P14, 0)
    pins.analog_write_pin(AnalogPin.P15, 0)
    pins.analog_write_pin(AnalogPin.P16, 800)
def stop():
    pins.analog_write_pin(AnalogPin.P13, 0)
    pins.analog_write_pin(AnalogPin.P14, 0)
    pins.analog_write_pin(AnalogPin.P15, 0)
    pins.analog_write_pin(AnalogPin.P16, 0)
def forward():
    pins.analog_write_pin(AnalogPin.P13, 0)
    pins.analog_write_pin(AnalogPin.P14, 900)
    pins.analog_write_pin(AnalogPin.P15, 0)
    pins.analog_write_pin(AnalogPin.P16, 1000)
makerbit.connect_ultrasonic_distance_sensor(DigitalPin.P12, DigitalPin.P9)
led.enable(False)
OLED12864_I2C.init(60)

def on_forever():
    OLED12864_I2C.clear()
    OLED12864_I2C.show_number(0, 0, makerbit.get_ultrasonic_distance(DistanceUnit.CM), 1)
    basic.pause(500)
    if makerbit.get_ultrasonic_distance(DistanceUnit.CM) < 20:
        stop()
        left()
        basic.pause(1000)
    else:
        forward()
basic.forever(on_forever)
