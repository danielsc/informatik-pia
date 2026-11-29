from machine import Pin
from time import sleep

led = Pin("LED", Pin.OUT)

team_name = "CHANGE ME"
short_flash = 0.2
long_flash = 0.6
group_pause = 0.4

print("Sending signal from", team_name)

# Erste Gruppe: drei kurze Lichtsignale
led.on()
sleep(short_flash)
led.off()
sleep(short_flash)

# TODO: ergänzt zwei weitere kurze Lichtsignale.

sleep(group_pause)

# TODO: ergänzt eure zweite und dritte Gruppe von Lichtsignalen.
# Verwendet long_flash für ein langes Lichtsignal.

led.off()
print("Signal complete")
