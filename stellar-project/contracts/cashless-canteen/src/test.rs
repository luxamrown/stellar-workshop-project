#![cfg(test)]

use super::*;
use soroban_sdk::{testutils::Address as _, testutils::Ledger, Address, Env};

const XLM_CONTRACT_TESTNET: &str = "CDLZFC3SYJYDZT7K67VZ75HPJVIEUVNIXF47ZG2FB2RMQQVU2HHGCYSC";

// // Test 1: Initialize campaign successfully
// #[test]
// fn test_initialize_campaign() {
//     // Setup test environment
//     let env = Env::default();
//     let contract_id = env.register(CanteenContractClient, ());
//     let client = CanteenContractClient::new(&env, &contract_id);

//     // Create mock addresses
//     let owner = Address::generate(&env);
//     let goal = 900_000_000i128; // 90 XLM goal (90 * 10^7 stroops)
//     let deadline = env.ledger().timestamp() + 86400; // 24 jam dari sekarang
//     let xlm_token_address = Address::from_string(&soroban_sdk::String::from_str(&env, XLM_CONTRACT_TESTNET));

//     // Mock authorization untuk owner
//     env.mock_all_auths();

//     // Verify campaign initialized dengan benar
//     client.initialize(&owner, balance, &deadline, xlm_token);

//     // Verify campaign initialized dengan benar
//     assert_eq!(client., 0);
// }

// Test Initial
#[test]
fn test_initialize() {
    let env = Env::default();
    let contract_id = env.register(CanteenContract, ());
    let client = CanteenContractClient::new(&env, &contract_id);
    let xlm_token_address = Address::from_string(&soroban_sdk::String::from_str(&env, XLM_CONTRACT_TESTNET));
    

    let deadline = env.ledger().timestamp() + 86400; // 24 jam dari sekarang
    let balance: i128 = 0i128;
    
    let owner = Address::generate(&env);

    env.mock_all_auths();

    client.initialize(&owner, &balance, &deadline, &xlm_token_address);

    // Assert here
    assert_eq!(client.check_contract_balance(), 0);
}

// // Test Topup
// #[test]
// fn test_topup() {
//     let env = Env::default();
//     let contract_id = env.register(CanteenContract, ());
//     let client = CanteenContractClient::new(&env, &contract_id);
//     let xlm_token_address = Address::from_string(&soroban_sdk::String::from_str(&env, XLM_CONTRACT_TESTNET));
    
//     let deadline = env.ledger().timestamp() + 86400; // 24 jam dari sekarang
//     let balance: i128 = 0i128;
    
//     let owner = Address::generate(&env);

//     env.mock_all_auths();

//     client.initialize(&owner, &balance, &deadline, &xlm_token_address);

//     // Assert here
//     assert_eq!(client.check_balance(), 0);

//     client.topup(&owner, &20_000_000i128);
//     assert_eq!(client.check_balance(), 20_000_000);

    
//     client.topup(&owner, &20_000_000i128);
//     assert_eq!(client.check_balance(), 40_000_000);

//     client.topup(&owner, &30_000_000i128);
//     assert_eq!(client.check_balance(), 70_000_000);
// }

#[test]
fn test_pay() {
    let env = Env::default();
    let contract_id = env.register(CanteenContract, ());
    let client: CanteenContractClient<'_> = CanteenContractClient::new(&env, &contract_id);
    let xlm_token_address = Address::from_string(&soroban_sdk::String::from_str(&env, XLM_CONTRACT_TESTNET));
    
    let deadline = env.ledger().timestamp() + 86400; // 24 jam dari sekarang
    let balance: i128 = 20_000_000i128;
    
    let owner = Address::generate(&env);

    env.mock_all_auths();

    client.initialize(&owner, &balance, &deadline, &xlm_token_address);

    client.pay(&owner, &20_000_000i128);
    assert_eq!(client.check_contract_balance(), 40_000_000);
}