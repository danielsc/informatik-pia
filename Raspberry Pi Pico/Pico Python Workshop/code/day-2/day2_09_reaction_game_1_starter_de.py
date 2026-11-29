from machine import Pin
from random import randint
from time import sleep_ms, ticks_diff, ticks_ms

BUTTON_PIN = 13
LED_PIN = 15
ROUNDS = 3

button = Pin(BUTTON_PIN, Pin.IN)
led = Pin(LED_PIN, Pin.OUT)
scores = []

print("Reaktionszeit-Challenge")
print("Drückt erst, wenn die LED aufleuchtet.")

try:
    # Führt zuerst diese vorgegebene Messung einer Runde aus.
    print("\nLasst den Taster los...")
    while button.value():
        sleep_ms(10)

    wait_ms = randint(1000, 3000)
    print("Macht euch bereit...")
    sleep_ms(wait_ms)

    if button.value():
        print("Fehlstart! Diese Runde zählt nicht.")
    else:
        led.on()
        start_ms = ticks_ms()

        while not button.value():
            sleep_ms(1)

        end_ms = ticks_ms()
        reaction_ms = ticks_diff(end_ms, start_ms)
        led.off()
        print("Reaktionszeit:", reaction_ms, "ms")

        # TODO 1: ergänzt reaction_ms in scores in diesem gültigen Zweig.
        # TODO 2: verwendet if/else: unter 350 ms "Schnell!" ausgeben,
        #         sonst "Übt weiter!" ausgeben.

    # TODO 3: wenn eine Runde funktioniert, den Code ab "Lasst den Taster los..."
    #         bis zum Ende des gültigen Zweigs in while len(scores) < ROUNDS: einrücken.
    # TODO 4: nach dieser Schleife scores und min(scores) ausgeben.
finally:
    led.off()
