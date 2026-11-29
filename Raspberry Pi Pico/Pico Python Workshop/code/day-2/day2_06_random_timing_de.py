from random import randint
from time import sleep_ms, ticks_diff, ticks_ms

wait_ms = randint(1000, 3000)
print("Chosen wait:", wait_ms, "ms")

start_ms = ticks_ms()
sleep_ms(wait_ms)
end_ms = ticks_ms()
elapsed_ms = ticks_diff(end_ms, start_ms)
print("Measured wait:", elapsed_ms, "ms")
