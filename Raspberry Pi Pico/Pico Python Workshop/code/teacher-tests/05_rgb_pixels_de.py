from machine import Pin
from neopixel import NeoPixel
from time import sleep_ms

PIXEL_PIN = 16
PIXEL_COUNT = 8

pixels = NeoPixel(Pin(PIXEL_PIN), PIXEL_COUNT)
colours = [
    (20, 0, 0),
    (0, 20, 0),
    (0, 0, 20),
]
off = (0, 0, 0)

print("Ein Pixel sollte über das Modul mit acht Pixeln wandern.")
print("Seine Farbe wechselt nach jeder Runde. Stoppt mit Ctrl+C.")

try:
    while True:
        for colour in colours:
            print("Farbe:", colour)

            for index in range(PIXEL_COUNT):
                pixels.fill(off)
                pixels[index] = colour
                pixels.write()
                print("Pixel:", index)
                sleep_ms(200)
except KeyboardInterrupt:
    print("Gestoppt")
finally:
    pixels.fill(off)
    pixels.write()
