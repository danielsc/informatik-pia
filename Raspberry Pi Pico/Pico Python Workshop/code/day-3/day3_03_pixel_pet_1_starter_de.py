from machine import ADC, Pin
from neopixel import NeoPixel
from time import sleep_ms

PIXEL_PIN = 16
PIXEL_COUNT = 8
POTENTIOMETER_PIN = 26
OFF = (0, 0, 0)

pixels = NeoPixel(Pin(PIXEL_PIN), PIXEL_COUNT)
knob = ADC(POTENTIOMETER_PIN)


def read_energy_percent():
    raw_value = knob.read_u16()
    # TODO: wandelt raw_value von 0-65535 in 0-100 um.
    return 0


def choose_state(energy_percent):
    # TODO: gebt "sleepy", "curious" oder "excited" zurück.
    return "sleepy"


def show_sleepy():
    # TODO: erstellt eine langsame blaue Animation.
    pass


def show_curious():
    # TODO: erstellt einen wandernden grünen Pixel.
    pass


def show_excited():
    # TODO: erstellt eine schnelle bunte Animation.
    pass


try:
    while True:
        energy = read_energy_percent()
        state = choose_state(energy)
        print("Energie:", energy, "Zustand:", state)

        if state == "sleepy":
            show_sleepy()
        elif state == "curious":
            show_curious()
        else:
            show_excited()

        sleep_ms(100)
finally:
    pixels.fill(OFF)
    pixels.write()
