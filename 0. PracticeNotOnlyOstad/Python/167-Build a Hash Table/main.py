class HashTable:
    def __init__(self):
        self.collection = {}
    
    def hash(self, str):
        total = 0
        for char in str:
            total += ord(char)
        return total
    
    def add(self, key, value):
        hashed_key = self.hash(key)
        if hashed_key not in self.collection:
            self.collection[hashed_key] = {}
        self.collection[hashed_key][key] = value
    
    def remove(self, key):
        hashed_key = self.hash(key)
        if hashed_key in self.collection and key in self.collection[hashed_key]:
            del self.collection[hashed_key][key]
        else:
            return

    
    def lookup(self, key):
        hashed_key = self.hash(key)
        if hashed_key in self.collection and key in self.collection[hashed_key]:
            return self.collection[hashed_key][key]
        return None

ht = HashTable()
ht.add('golf', 'sport')
ht.add('dear', 'friend')
ht.add('read', 'book')
ht.add('rose', 'flower')
ht.add('fcc', 'coding')

print(ht.collection)
print(ht.lookup('golf'))
print(ht.lookup('cfc'))

ht.remove('dear')
print(ht.collection)