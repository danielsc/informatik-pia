from machine import Pin
from time import sleep_ms

BUTTON_PIN = 13

button = Pin(BUTTON_PIN, Pin.IN)
was_pressed = None

print("Drückt den Taster an GP13 und lasst ihn wieder los.")
print("Stoppt mit Ctrl+C.")

try:
    while True:
        pressed = button.value()

        if pressed != was_pressed:
            print("Gedrückt:", pressed)
            was_pressed = pressed

        sleep_ms(20)
except KeyboardInterrupt:
    print("Gestoppt")
