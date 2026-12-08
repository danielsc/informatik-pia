from machine import Pin, PWM, time_pulse_us
from neopixel import NeoPixel
from time import sleep_ms, sleep_us

TRIGGER_PIN = 19
ECHO_PIN = 18
BUZZER_PIN = 14
PIXEL_PIN = 16
PIXEL_COUNT = 8

SAFE_DISTANCE_CM = 60
STOP_DISTANCE_CM = 25
ECHO_TIMEOUT_US = 30000
SPEED_OF_SOUND_CM_PER_US = 0.0343
BUZZER_FREQUENCY_HZ = 5000
BUZZER_DUTY = 2500

OFF = (0, 0, 0)
ZONE_COLOURS = {
    "safe": (0, 20, 0),
    "caution": (25, 8, 0),
    "stop": (25, 0, 0),
    "invalid": (0, 0, 20),
}

trigger = Pin(TRIGGER_PIN, Pin.OUT, value=0)
echo = Pin(ECHO_PIN, Pin.IN)
buzzer = PWM(Pin(BUZZER_PIN))
buzzer.freq(BUZZER_FREQUENCY_HZ)
buzzer.duty_u16(0)
pixels = NeoPixel(Pin(PIXEL_PIN), PIXEL_COUNT)


def measure_distance_cm():
    # TODO: sendet einen Triggerimpuls von 10 Mikrosekunden.
    # TODO: ruft time_pulse_us mit einer Zeitbegrenzung auf.
    # TODO: gebt bei einem negativen Impulsergebnis None zurück.
    # TODO: rechnet Mikrosekunden für Hin- und Rückweg in Zentimeter um.
    return None


def classify_distance(distance_cm):
    # TODO: gebt "invalid", "safe", "caution" oder "stop" zurück.
    return "invalid"


def show_zone(zone, distance_cm):
    # TODO: lest die Farbe aus ZONE_COLOURS.
    # TODO: setzt die RGB-Pixel und ruft pixels.write() auf.
    pass


def sound_zone(zone):
    # TODO: bei safe und invalid muss der Buzzer stumm bleiben.
    # TODO: bei caution langsam piepen, bei stop schnell piepen.
    sleep_ms(200)


try:
    while True:
        distance = measure_distance_cm()
        zone = classify_distance(distance)
        print("Abstand:", distance, "Zustand:", zone)
        show_zone(zone, distance)
        sound_zone(zone)
finally:
    trigger.off()
    buzzer.duty_u16(0)
    buzzer.deinit()
    pixels.fill(OFF)
    pixels.write()
