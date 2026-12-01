class Category:
    def __init__(self, name):
        self.name = name
        self.ledger = []

    def deposit(self, amount, description=""):
        self.ledger.append({"amount": amount, "description": description})

    def withdraw(self, amount, description=""):
        if not self.check_funds(amount):
            return False
        self.ledger.append({'amount': -amount, 'description': description})
        return True

    def get_balance(self):
        return sum(item["amount"] for item in self.ledger)

    def transfer(self, amount, category):
        if not self.check_funds(amount):
            return False
        self.withdraw(amount, f"Transfer to {category.name}")
        category.deposit(amount, f"Transfer from {self.name}")
        return True
    
    def check_funds(self, amount):
        return amount <= self.get_balance()

    def __str__(self):
        title = f"{self.name:*^30}"
        lines = [title]
        for item in self.ledger:
            desc = f"{item['description'][:23]:<23}"
            amt = f"{item['amount']:>7.2f}"
            lines.append(f"{desc}{amt}")
        lines.append(f"Total: {self.get_balance():.2f}")
        return "\n".join(lines)
        


def create_spend_chart(categories):
    spent = [sum(-x['amount'] for x in c.ledger if x['amount'] < 0) for c in categories]
    total = sum(spent)
    pcts = [int(s / total * 10) * 10 if total else 0 for s in spent]

    chart = ["Percentage spent by category"]
    for i in range(100, -1, -10):
        chart.append(f"{i:>3}| " + "".join("o  " if p >= i else "   " for p in pcts))

    chart.append("    " + "-" * (len(categories) * 3 + 1))

    names = [c.name for c in categories]
    for i in range(max((len(n) for n in names), default=0)):
        chart.append("     " + "".join((n[i] if i < len(n) else " ") + "  " for n in names))

    return "\n".join(chart)

# ---- test data ----
food = Category("Food")
clothing = Category("Clothing")
auto = Category("Auto")

food.deposit(1000, "initial deposit")
food.withdraw(10.15, "groceries")
food.withdraw(15.89, "restaurant and more food for dessert")

clothing.deposit(500, "initial deposit")
clothing.withdraw(50.00, "shoes")

auto.deposit(300, "initial deposit")
auto.withdraw(30.00, "gas")

# ---- the call ----
print(create_spend_chart([food, clothing, auto]))