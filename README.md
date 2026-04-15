# Comic Bookmark Smart Contract

A decentralized application (dApp) built on the Stellar Soroban network to track your online comic reading progress.

## Description
This smart contract allows users to manage their comic reading list on-chain. The unique feature of this application is the **Auto-Chapter Predictor**, which automatically estimates the current chapter based on a weekly release schedule (1 chapter/week logic) from the time you last updated your progress.

## Features
- **Create**: Add a comic with its title, last read chapter, and source link.
- **Read**: View all bookmarks. The contract dynamically calculates the "Current Chapter" by checking the time elapsed since the last update.
- **Update**: Edit comic information (Title, Link, or Chapter) manually.
- **Delete**: Remove comics from your tracking list.

## Smart Contract Details (Testnet)
- **Contract ID**: CA6W6NMKPJBG2TSCH5DZE2SMLVIDS7IAMIOQMRRC7BOJTCT3KGCTFA4V
- **Network**: Testnet
- **WASM Hash**: 78dd9b354ee8cff562e8501e0f29ad73eefc73b71a2ff0c09119ed5eb51db52c
https://lab.stellar.org/r/testnet/contract/CA6W6NMKPJBG2TSCH5DZE2SMLVIDS7IAMIOQMRRC7BOJTCT3KGCTFA4V
https://stellar.expert/explorer/testnet/tx/242062e4374c1627678e32ca6debdc1d6f45f70b29d16118e5c4eb751bd4b4d8
## How to Use
1. **Add Comic**: Call `add_comic` with title, chapter number, and link.
2. **View Progress**: Call `get_my_bookmarks`. If 2 weeks have passed since your last update, the chapter number will automatically show as +2.
3. **Manual Update**: If you read new chapters, use `update_comic` to sync your progress and reset the weekly timer.

## Screenshots (Testnet Execution)
> *Note: Please replace these placeholders with your actual CLI screenshots after deployment.*

### 1. Adding a New Comic
![Add Comic](https://via.placeholder.com/600x200?text=Screenshot+of+Stellar+Contract+Invoke+Add+Comic)

### 2. Getting Updated List (Auto-increment logic)
![Get List](https://via.placeholder.com/600x200?text=Screenshot+of+Stellar+Contract+Invoke+Get+List)


<img width="1365" height="727" alt="image" src="https://github.com/user-attachments/assets/cb8205f8-a75d-4440-8727-bd67c4751bfe" />

<img width="1364" height="722" alt="image" src="https://github.com/user-attachments/assets/841855c7-9fe2-4182-ae1b-d003b27d156a" />

---
*Built for Stellar Workshop Project.*
