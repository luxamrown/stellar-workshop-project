#![no_std]
use soroban_sdk::{contract, contractimpl, log, symbol_short, token, Address, Env, Map, String, Symbol};

const SYS_OWNER: Symbol = symbol_short!("owner");
const SYS_DEADLINE: Symbol = symbol_short!("deadline");
const BALANCE: soroban_sdk::Symbol = symbol_short!("balance");
// const TRANSACTION_TOPUP: soroban_sdk::Symbol = symbol_short!("trx_topup");
// const TRANSACTION_BUY: soroban_sdk::Symbol = symbol_short!("trx_buy");
const XLM_TOKEN_ADDRESS: Symbol = symbol_short!("xlm_addr");
// const BANK_ADDRESS_STR: &str = "GBI2AH72JHNK3LALXL4GEZM3NRSZ3ZYQDAWUQEDA4WYKUP7EOK3W364M";
// const MERCHANT_ADDRESS_STR: &str = "GACRUSHYVOVM3BN5SOOKDFUULYVFZXERTF37C3Z3X6AFCXCDMOOX6TPG";

// This is a sample contract. Replace this placeholder with your own contract logic.
// A corresponding test example is available in `test.rs`.
//
// For comprehensive examples, visit <https://github.com/stellar/soroban-examples>.
// The repository includes use cases for the Stellar ecosystem, such as data storage on
// the blockchain, token swaps, liquidity pools, and more.
//
// Refer to the official documentation:
// <https://developers.stellar.org/docs/build/smart-contracts/overview>.


#[contract]
pub struct CanteenContract;

#[contractimpl]
impl CanteenContract {
    pub fn initialize(
        env: Env,
        owner: Address,    
        balance: i128,
        deadline: u64,
        xlm_token: Address,
    ) {
       // Verify owner adalah yang claim
        owner.require_auth();

        env.storage().instance().set(&SYS_OWNER, &owner);
        env.storage().instance().set(&SYS_DEADLINE, &deadline);
        env.storage().instance().set(&BALANCE, &balance);
        env.storage().instance().set(&XLM_TOKEN_ADDRESS, &xlm_token);

        // env.storage().instance().set(&TRANSACTION_BUY, &transaction_buy);

        // let transaction_topup: Map<Address, i128> = Map::new(&env);
        // env.storage().instance().set(&TRANSACTION_TOPUP, &transaction_topup);
    }

    fn get_deadline(env: &Env) -> u64 {
        env.storage().instance().get(&SYS_DEADLINE).unwrap_or(0)
    }

    fn validate_deadline(env: &Env) {
        let deadline: u64 = Self::get_deadline(&env);

        if env.ledger().timestamp() > deadline {
            panic!("Campaign has ended");
        }
    }

    fn transfer(env: &Env, sender:Address, receiver: Address, amount: i128) {
        let xlm_token_address: Address = env.storage().instance().get(&XLM_TOKEN_ADDRESS).unwrap();
        let xlm_token = token::Client::new(&env, &xlm_token_address);

        xlm_token.transfer(&sender, &receiver, &amount);
    }

    pub fn topup(env: Env, receiver: Address, amount: i128) {
        receiver.require_auth();

        Self::validate_deadline(&env);

        if amount <= 0 {
            panic!("Amount must be positive");
        }

        // todo - uncomment when not test
        Self::transfer(&env, env.current_contract_address(), receiver, amount);

        let mut balance: i128 = env.storage().instance().get(&BALANCE).unwrap();
        balance -= amount;
        env.storage().instance().set(&BALANCE, &balance);

        // Create trx topup 
        // let mut trx_topup: Map<Address, i128> = env.storage().instance().get(&TRANSACTION_TOPUP).unwrap();
        // let curr_trx_topup = trx_topup.get(sender.clone()).unwrap_or(0);
        // trx_topup.set(sender, curr_trx_topup + amount);
        // env.storage().instance().set(&TRANSACTION_TOPUP, &curr_trx_topup);
    }

    pub fn pay(env: Env, buyer: Address, price: i128) {
        buyer.require_auth();

        Self::validate_deadline(&env);
        
        if price <= 0 {
            panic!("Amount must be positive");
        }
        
        // todo - uncomment when not test
        Self::transfer(&env, buyer, env.current_contract_address(), price);
        
        let mut balance: i128 = env.storage().instance().get(&BALANCE).unwrap();
        balance += price;
        env.storage().instance().set(&BALANCE, &balance);

        // let mut trx_buy: Map<Address, i128> = env.storage().instance().get(&TRANSACTION_BUY).unwrap();
        // let curr_trx_buy = trx_buy.get(buyer.clone()).unwrap_or(0);
        // trx_buy.set(buyer, curr_trx_buy + price);
        // env.storage().instance().set(&TRANSACTION_BUY, &curr_trx_buy);
    }

    pub fn check_contract_balance(env: Env) -> i128 {
        let balance: i128 = env.storage().instance().get(&BALANCE).unwrap_or(0);
        balance
    }

    pub fn check_wallet_balance(env: Env, address: Address) -> i128 {
        let xlm_token_address: Address = env.storage().instance().get(&XLM_TOKEN_ADDRESS).unwrap();

        token::Client::new(&env, &xlm_token_address).balance(&address)
    }

    // pub fn get_trx_topup(env: Env, address: Address) -> i128 {
    //     let trx_topup: Map<Address, i128> = env.storage().instance().get(&TRANSACTION_TOPUP).unwrap();
    //     trx_topup.get(address).unwrap_or(0)
    // }

    // pub fn get_trx_buy(env: Env, address: Address) -> i128 {
    //     let trx_buy: Map<Address, i128> = env.storage().instance().get(&TRANSACTION_BUY).unwrap();
    //     trx_buy.get(address).unwrap_or(0)
    // }
}

mod test;
