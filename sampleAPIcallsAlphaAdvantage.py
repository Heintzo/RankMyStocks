import requests

url = 'https://www.alphavantage.co/query?function=SYMBOL_SEARCH&keywords=apple&apikey=1TOOAS77U9X4GJSC'
r = requests.get(url)
data = r.json()

print(data)