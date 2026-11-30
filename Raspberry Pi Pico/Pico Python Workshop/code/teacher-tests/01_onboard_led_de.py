from machine import Pin
from time import sleep_ms

led = Pin("LED", Pin.OUT)

print("Die eingebaute LED sollte einmal pro Sekunde blinken.")
print("Stoppt mit Ctrl+C.")

try:
    while True:
        led.on()
        print("LED an")
        sleep_ms(500)

        led.off()
        print("LED aus")
        sleep_ms(500)
except KeyboardInterrupt:
    print("Gestoppt")
finally:
    led.off()
