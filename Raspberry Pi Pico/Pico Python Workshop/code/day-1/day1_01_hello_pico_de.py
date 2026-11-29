from machine import Pin
from time import sleep

led = Pin("LED", Pin.OUT)

try:
    print("Drei...")
    led.on()
    sleep(1)

    print("Zwei...")
    led.off()
    sleep(1)

    print("Eins...")
    led.on()
    print("Hallo, physische Welt!")
    sleep(1)
finally:
    led.off()
