from machine import Pin
from neopixel import NeoPixel
from time import sleep

PIXEL_PIN = 16
PIXEL_COUNT = 8

pixels = NeoPixel(Pin(PIXEL_PIN), PIXEL_COUNT)
RED = (30, 0, 0)
GREEN = (0, 30, 0)
BLUE = (0, 0, 30)
AMBER = (20, 10, 0)
OFF = (0, 0, 0)

print("Zeige Rot, Grün, Blau, Bernstein und Aus.")

try:
    pixels.fill(RED)
    pixels.write()
    print("Farbe:", RED)
    sleep(1)

    pixels.fill(GREEN)
    pixels.write()
    print("Farbe:", GREEN)
    sleep(1)

    pixels.fill(BLUE)
    pixels.write()
    print("Farbe:", BLUE)
    sleep(1)

    pixels.fill(AMBER)
    pixels.write()
    print("Farbe:", AMBER)
    sleep(1)

    pixels.fill(OFF)
    pixels.write()
    print("Farbe:", OFF)
    sleep(1)
finally:
    pixels.fill(OFF)
    pixels.write()
