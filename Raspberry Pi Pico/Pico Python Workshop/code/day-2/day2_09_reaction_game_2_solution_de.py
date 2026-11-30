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
    while len(scores) < ROUNDS:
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

            reaction_ms = ticks_diff(ticks_ms(), start_ms)
            led.off()
            scores.append(reaction_ms)

            if reaction_ms < 350:
                message = "Schnell!"
            else:
                message = "Übt weiter!"

            print("Reaktionszeit:", reaction_ms, "ms -", message)

        while button.value():
            sleep_ms(10)

    print("\nErgebnisse:", scores)
    print("Bestzeit:", min(scores), "ms")
finally:
    led.off()
