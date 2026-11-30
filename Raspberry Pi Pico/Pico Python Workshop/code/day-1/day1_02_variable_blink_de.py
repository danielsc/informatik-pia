from machine import Pin
from time import sleep

led = Pin("LED", Pin.OUT)

message = "Team Komet"
on_time = 0.15
off_time = 0.35

print(message)

print("Lichtsignal 1")
# Ein kurzes Lichtsignal beginnt unser Signal
led.on()
sleep(on_time)
led.off()
sleep(off_time)

print("Lichtsignal 2")
led.on()
sleep(on_time)
led.off()
sleep(off_time)

print("Lichtsignal 3")
led.on()
sleep(on_time)
led.off()
sleep(off_time)

print("Signal beendet")
