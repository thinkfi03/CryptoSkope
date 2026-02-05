from web3 import Web3

def get_balance(address: str):
    w3 = Web3(Web3.HTTPProvider("https://mainnet.infura.io/v3/{API_KEY}"))
    try:
        checksum_address = Web3.to_checksum_address(address)
        balance = w3.eth.get_balance(checksum_address)
        eth_balance = Web3.from_wei(balance, 'ether')
        # return checksum address and balance in ETH 
        return {"address": checksum_address, "balance": float(eth_balance)}
    except Exception as e:
        return {"error": str(e)}