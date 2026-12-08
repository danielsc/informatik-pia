from machine import Pin, PWM
from time import sleep_ms

BUZZER_PIN = 14
TEST_DUTY = 32768

buzzer = PWM(Pin(BUZZER_PIN))
buzzer.duty_u16(0)

print("Der passive Buzzer sollte drei kurze Töne spielen.")
print("Die Frequenz verändert die Tonhöhe. Der Tastgrad schaltet den Ton ein und aus.")
print("Stoppt mit Ctrl+C.")
print("Achtung: 50 % Tastgrad. Buzzer von den Ohren fernhalten.")

try:
    while True:
        for frequency_hz in [4000, 5000, 6000]:
            print("Tonhöhe:", frequency_hz, "Hz")
            buzzer.freq(frequency_hz)
            buzzer.duty_u16(TEST_DUTY)
            sleep_ms(80)
            buzzer.duty_u16(0)
            sleep_ms(500)
except KeyboardInterrupt:
    print("Gestoppt")
finally:
    buzzer.duty_u16(0)
    buzzer.deinit()
