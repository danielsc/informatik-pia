from machine import Pin
from time import sleep_ms

LED_PIN = 15

led = Pin(LED_PIN, Pin.OUT)

print("Die externe LED an GP15 sollte einmal pro Sekunde blinken.")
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
