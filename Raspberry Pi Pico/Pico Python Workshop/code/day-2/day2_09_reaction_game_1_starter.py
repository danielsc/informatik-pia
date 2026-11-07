from machine import Pin
from random import randint
from time import sleep_ms, ticks_diff, ticks_ms

BUTTON_PIN = 13
LED_PIN = 15
ROUNDS = 3

button = Pin(BUTTON_PIN, Pin.IN)
led = Pin(LED_PIN, Pin.OUT)
scores = []

print("Reaction-Time Challenge")
print("Press only after the LED turns on.")

try:
    # First run this supplied one-round measurement.
    print("\nRelease the button...")
    while button.value():
        sleep_ms(10)

    wait_ms = randint(1000, 3000)
    print("Get ready...")
    sleep_ms(wait_ms)

    if button.value():
        print("False start! This round does not count.")
    else:
        led.on()
        start_ms = ticks_ms()

        while not button.value():
            sleep_ms(1)

        end_ms = ticks_ms()
        reaction_ms = ticks_diff(end_ms, start_ms)
        led.off()
        print("Reaction:", reaction_ms, "ms")

        # TODO 1: Append reaction_ms to scores in this valid branch.
        # TODO 2: Use if/else: below 350 ms prints "Quick!",
        #         otherwise print "Keep practising!".

    # TODO 3: Once one round works, wrap the code from "Release the button..."
    #         through the valid branch in while len(scores) < ROUNDS:.
    # TODO 4: After that loop, print scores and min(scores).
finally:
    led.off()
