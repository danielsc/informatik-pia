from machine import Pin, PWM
from time import sleep_ms

BUZZER_PIN = 14
QUIET_DUTY = 2500

buzzer = PWM(Pin(BUZZER_PIN))
buzzer.duty_u16(0)

print("Der passive Buzzer sollte drei kurze, leise Töne spielen.")
print("Die Frequenz verändert die Tonhöhe. Der Tastgrad schaltet den Ton ein und aus.")
print("Stoppt mit Ctrl+C.")

try:
    while True:
        for frequency_hz in [800, 1200, 1600]:
            print("Tonhöhe:", frequency_hz, "Hz")
            buzzer.freq(frequency_hz)
            buzzer.duty_u16(QUIET_DUTY)
            sleep_ms(180)
            buzzer.duty_u16(0)
            sleep_ms(500)
except KeyboardInterrupt:
    print("Gestoppt")
finally:
    buzzer.duty_u16(0)
    buzzer.deinit()
