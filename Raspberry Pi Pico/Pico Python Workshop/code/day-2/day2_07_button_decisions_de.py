from machine import Pin
from time import sleep_ms

BUTTON_PIN = 13
LED_PIN = 15

button = Pin(BUTTON_PIN, Pin.IN)
led = Pin(LED_PIN, Pin.OUT)

print("Drückt den Taster. Stoppt mit Ctrl+C.")

try:
    while True:
        pressed = button.value()

        if pressed:
            led.on()
        else:
            led.off()

        print("Gedrückt:", pressed)
        sleep_ms(50)
finally:
    led.off()
    print("Gestoppt")
