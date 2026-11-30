for distance in [40, None]:
    if distance is None:
        print("Kein Echo")
    else:
        print(distance)

zone = {"colour": "amber", "pause_ms": 600}
print(zone["colour"])
print(zone["pause_ms"])

zone["pause_ms"] = 400
print(zone)

ZONE_CONFIG = {
    "safe": {"beep_ms": 0, "pause_ms": 300},
    "caution": {"beep_ms": 80, "pause_ms": 520},
    "stop": {"beep_ms": 80, "pause_ms": 120},
}

pause = ZONE_CONFIG["caution"]["pause_ms"]
print(pause)
