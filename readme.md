# 🏫 Cashless Canteen System (Stellar Blockchain)


##  Project Description
Cashless Canteen System is a decentralized payment platform built on the **Stellar Blockchain** to simplify and secure transactions in school canteens.  
The system allows students and staff to make instant, cashless payments using digital tokens instead of physical money. Each user has a unique wallet to store, send, and receive tokens within the school’s ecosystem. Vendors can easily accept payments and track transactions transparently on the blockchain.  
The app features a simple web dashboard for managing balances, viewing transaction history, and topping up tokens. Powered by **Soroban smart contracts**, it promotes transparency, reduces cash handling risks, and introduces students to blockchain-based finance — realizing the vision of a **decentralized canteen school**.

---

##  Vision Statement
Our vision is to create a **decentralized, cashless ecosystem** that transforms how schools manage canteen payments.  
By using the **Stellar Blockchain**, every transaction becomes fast, transparent, and secure — eliminating the need for cash while empowering students to experience real-world blockchain use.  
This project promotes **financial literacy, accountability, and efficiency** in daily school life. In the long term, it aims to become a scalable model for other institutions, inspiring a new generation to adopt **trustless, digital-first financial systems** that bring fairness, simplicity, and innovation to everyday transactions.

---

##  Software Development Plan

### **Step 1 – Smart Contract Core Logic (Soroban on Stellar)**
Develop the main contract `CanteenContract` using Rust with `#![no_std]`.  

**Core Variables**
- `SYS_OWNER`: Contract owner (school/issuer)  
- `SYS_DEADLINE`: Transaction expiration timestamp  
- `BALANCE`: Tracks total contract balance  
- `XLM_TOKEN_ADDRESS`: XLM token reference used for payments  

**Core Functions**
- `initialize(env, owner, balance, deadline, xlm_token)` – Initialize contract and owner  
- `validate_deadline(env)` – Prevent transactions after expiry  
- `transfer(env, sender, receiver, amount)` – Internal token transfer logic  
- `topup(env, receiver, amount)` – Add token balance for a user  
- `pay(env, buyer, price)` – Execute payment to canteen  
- `check_contract_balance(env)` – Get total contract balance  
- `check_wallet_balance(env, address)` – Check user wallet balance  

---

### **Step 2 – Transaction Tracking Extension (Future Update)**
- Add `TRANSACTION_TOPUP` and `TRANSACTION_BUY` maps for user-specific histories  
- Implement `get_trx_topup()` and `get_trx_buy()` to query individual transactions  

---

### **Step 3 – Smart Contract Testing**
- Test under `mod test;` using mock environments:  
  - Contract initialization and owner auth  
  - Top-up & payment flow  
  - Deadline validation  
  - Token transfer verification  

---

### **Step 4 – Front-End Development (React + Stellar SDK)**
Build a **React** dashboard integrated with **Stellar SDK** and **Soroban RPC**.  

**Features**
- **Admin Panel (Owner):** Initialize contract, manage deadlines, check balances  
- **Student Panel:** View wallet, top-up balance, pay vendors  
- **Vendor Panel:** View received payments and request withdrawals  
- Built with **TailwindCSS** for responsive UI  

---

### **Step 5 – Integration & Testing**
- Connect the React frontend with the deployed Soroban contract  
- Test end-to-end flows:  
  1. Initialization  
  2. Top-up  
  3. Payment  
  4. Balance verification  

---

### **Step 6 – Deployment & Launch**
- Deploy smart contract to **Stellar Mainnet** after testing on **Testnet**  
- Host frontend via **Vercel** or **Netlify**  
- Document setup (RPC URLs, contract ID, wallet configs)  
- Provide onboarding guide for schools, vendors, and students  

---

## Tech Stack
- **Smart Contract:** Rust + Soroban SDK  
- **Blockchain:** Stellar Network  
- **Frontend:** React + TailwindCSS  
- **Integration:** Stellar SDK / Soroban RPC  

---

## Future Improvements
- Transaction analytics dashboard  
- Role-based access control for vendors/staff  
- Multi-token support  
- Integration with on-chain identity or DID  

---

### License
MIT License © 2025 Mohamad El Abror