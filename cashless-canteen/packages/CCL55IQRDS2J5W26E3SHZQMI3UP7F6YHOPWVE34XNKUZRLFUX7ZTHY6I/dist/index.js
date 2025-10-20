import { Buffer } from "buffer";
import { Client as ContractClient, Spec as ContractSpec, } from '@stellar/stellar-sdk/contract';
export * from '@stellar/stellar-sdk';
export * as contract from '@stellar/stellar-sdk/contract';
export * as rpc from '@stellar/stellar-sdk/rpc';
if (typeof window !== 'undefined') {
    //@ts-ignore Buffer exists
    window.Buffer = window.Buffer || Buffer;
}
export const networks = {
    testnet: {
        networkPassphrase: "Test SDF Network ; September 2015",
        contractId: "CCL55IQRDS2J5W26E3SHZQMI3UP7F6YHOPWVE34XNKUZRLFUX7ZTHY6I",
    }
};
export class Client extends ContractClient {
    options;
    static async deploy(
    /** Options for initializing a Client as well as for calling a method, with extras specific to deploying. */
    options) {
        return ContractClient.deploy(null, options);
    }
    constructor(options) {
        super(new ContractSpec(["AAAAAAAAAAAAAAAKaW5pdGlhbGl6ZQAAAAAABAAAAAAAAAAFb3duZXIAAAAAAAATAAAAAAAAAAdiYWxhbmNlAAAAAAsAAAAAAAAACGRlYWRsaW5lAAAABgAAAAAAAAAJeGxtX3Rva2VuAAAAAAAAEwAAAAA=",
            "AAAAAAAAAAAAAAAFdG9wdXAAAAAAAAACAAAAAAAAAAhyZWNlaXZlcgAAABMAAAAAAAAABmFtb3VudAAAAAAACwAAAAA=",
            "AAAAAAAAAAAAAAADcGF5AAAAAAIAAAAAAAAABWJ1eWVyAAAAAAAAEwAAAAAAAAAFcHJpY2UAAAAAAAALAAAAAA==",
            "AAAAAAAAAAAAAAAWY2hlY2tfY29udHJhY3RfYmFsYW5jZQAAAAAAAAAAAAEAAAAL",
            "AAAAAAAAAAAAAAAUY2hlY2tfd2FsbGV0X2JhbGFuY2UAAAABAAAAAAAAAAdhZGRyZXNzAAAAABMAAAABAAAACw=="]), options);
        this.options = options;
    }
    fromJSON = {
        initialize: (this.txFromJSON),
        topup: (this.txFromJSON),
        pay: (this.txFromJSON),
        check_contract_balance: (this.txFromJSON),
        check_wallet_balance: (this.txFromJSON)
    };
}
