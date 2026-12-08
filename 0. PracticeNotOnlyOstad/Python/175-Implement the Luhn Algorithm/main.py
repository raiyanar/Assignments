def verify_card_number(card_number):
    cleaned = card_number.replace(" ", "").replace("-", "")
    total = 0
    for i, ch in enumerate(reversed(cleaned)):
        digit = int(ch)
        if i % 2 == 1:
            digit *= 2
            if digit > 9:
                digit -= 9
        total += digit
    return "VALID!" if total % 10 == 0 else "INVALID!"


print(verify_card_number("1234 5678 9012 3456"))
print(verify_card_number("453914889"))
print(verify_card_number("4111-1111-1111-1111"))
