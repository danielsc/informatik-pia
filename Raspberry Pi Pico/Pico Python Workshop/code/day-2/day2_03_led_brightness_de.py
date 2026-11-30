from machine import Pin, PWM
from time import sleep

LED_PIN = 15
PWM_FREQUENCY_HZ = 1000
percent = 45

led = PWM(Pin(LED_PIN))
led.freq(PWM_FREQUENCY_HZ)

try:
    if percent < 20:
        led.duty_u16(0)
        print("aus")
    elif percent <= 70:
        led.duty_u16(20000)
        print("schwach")
    else:
        led.duty_u16(65535)
        print("hell")

    sleep(3)
finally:
    led.duty_u16(0)
    led.deinit()
