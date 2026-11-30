from machine import Pin
from random import randint
from time import sleep_ms, ticks_diff, ticks_ms

BUTTON_PIN = 13
LED_PIN = 15
ROUNDS = 5

button = Pin(BUTTON_PIN, Pin.IN)
led = Pin(LED_PIN, Pin.OUT)
scores = []

print("Reaktionszeit-Challenge")
print("Drückt erst, wenn die LED aufleuchtet.")

try:
    while len(scores) < ROUNDS:
        round_number = len(scores) + 1
        print("\nRunde", round_number, "von", ROUNDS)
        print("Lasst den Taster los...")

        while button.value():
            sleep_ms(10)

        wait_ms = randint(1500, 4000)
        wait_started_ms = ticks_ms()
        false_start = False
        print("Macht euch bereit...")

        while ticks_diff(ticks_ms(), wait_started_ms) < wait_ms:
            if button.value():
                false_start = True
                break
            sleep_ms(10)

        if false_start or button.value():
            print("Fehlstart! Diese Runde zählt nicht.")
            while button.value():
                sleep_ms(10)
            continue

        led.on()
        start_ms = ticks_ms()

        while not button.value():
            sleep_ms(1)

        reaction_ms = ticks_diff(ticks_ms(), start_ms)
        led.off()
        scores.append(reaction_ms)

        if reaction_ms < 250:
            message = "Blitzschnell!"
        elif reaction_ms < 450:
            message = "Schnell!"
        else:
            message = "Übt weiter!"

        print("Reaktionszeit:", reaction_ms, "ms -", message)
        print("Ergebnisse:", scores)

        while button.value():
            sleep_ms(10)

    average_ms = sum(scores) / len(scores)
    print("\nSpiel beendet")
    print("Bestzeit:", min(scores), "ms")
    print("Durchschnitt:", int(average_ms), "ms")
finally:
    led.off()
