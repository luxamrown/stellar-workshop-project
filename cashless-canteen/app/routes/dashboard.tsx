import { Suspense, useEffect, useMemo, useState } from "react";
import { useWallet } from "~/hooks/use-wallet";
import { Navbar } from "~/components/ui/navbar";
import { Card } from "~/components/ui/card";
import { ConnectWallet } from "~/components/connect-wallet";
import { Footer } from "~/components/ui/footer";
import { useNativeBalance } from "~/hooks/use-native-balance";
import * as CashlessCanteen from "../../packages/CCL55IQRDS2J5W26E3SHZQMI3UP7F6YHOPWVE34XNKUZRLFUX7ZTHY6I";
import { signTransaction } from "~/config/wallet.client";
import { Button } from "~/components/ui/button";



export default function Dashboard({}) {
  const { address, isConnected } = useWallet();
const { balance: walletBalance, refetch: refetchWalletBalance } = useNativeBalance(address);
const [contractBalance, setContractBalance] = useState<bigint>()
    const RPC_URL = "https://soroban-testnet.stellar.org:443";

    
    const contract = useMemo(() => {
        if (!isConnected || address === "-") return null;

        return new CashlessCanteen.Client({
            ...CashlessCanteen.networks.testnet,
            rpcUrl: RPC_URL,
            signTransaction,
            publicKey: address,
        });
    }, [isConnected, address]);


    async function fetchBalances() {
      try {
        if(contract){
            const balance = await contract?.check_contract_balance();
            const updated = BigInt(balance?.result as any);
            setContractBalance(updated)
        }
      } catch (error) {
        console.error("Failed to fetch balances:", error);
      }
    }
    useEffect(() => {
    fetchBalances();
  }, [address, isConnected]);

  if (!isConnected) {
    return (
        
      <div className="flex flex-col w-full justify-between h-dvh">
        <Navbar />
        <div className="mx-auto w-full flex flex-col justify-center  items-center">
            <div className="p-8 text-center text-xl text-gray-700">
            Silakan connect wallet terlebih dahulu.
            </div>
            <ConnectWallet />
        </div>
        <Footer/>
      </div>
    );
  }

  return (
    <div className="flex flex-col w-full justify-between h-dvh">
      <Navbar />

      <div className="p-8 max-w-3xl w-full mx-auto space-y-6">
        <h1 className="text-3xl font-bold text-center mb-6">Dashboard</h1>
        <Card className="p-6 text-center">
          <h2 className="text-xl font-semibold">Saldo Contract</h2>
          <p className="text-2xl mt-2 font-mono">
            {contractBalance  ? `${contractBalance} XLM` : "Loading..."}
          </p>
        </Card>
        <Card className="p-6 text-center">
          <h2 className="text-xl font-semibold">Saldo Wallet Anda</h2>
          <p className="text-2xl mt-2 font-mono">
            {walletBalance !== null ? `${walletBalance} ETH` : "Loading..."}
          </p>
        </Card>
      </div>
      <Footer/>
    </div>
  );
}
