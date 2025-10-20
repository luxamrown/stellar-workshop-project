import { useMemo, useState } from "react";
import { Button } from "~/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "~/components/ui/form";
import { Input } from "~/components/ui/input";
import { useNavigate } from "react-router"; // React Router
import * as CashlessCanteen from "../../packages/CCL55IQRDS2J5W26E3SHZQMI3UP7F6YHOPWVE34XNKUZRLFUX7ZTHY6I";
import { Navbar } from "~/components/ui/navbar";
import { Footer } from "~/components/ui/footer";
import { signTransaction } from "~/config/wallet.client";
import { useSubmitTransaction } from "~/hooks/use-submit-transaction";
import { useWallet } from "~/hooks/use-wallet";
import { useNativeBalance } from "~/hooks/use-native-balance";


export default function TopUp() {
  const [formValue, setFormValue] = useState("");
  const navigate = useNavigate();

    const RPC_URL = "https://soroban-testnet.stellar.org:443";
    const { address, isConnected } = useWallet();
    const { balance, refetch: refetchBalance } = useNativeBalance(address);

    const contract = useMemo(() => {
        if (!isConnected || address === "-") return null;

        return new CashlessCanteen.Client({
            ...CashlessCanteen.networks.testnet,
            rpcUrl: RPC_URL,
            signTransaction,
            publicKey: address,
        });
    }, [isConnected, address]);

    const { submit, isSubmitting } = useSubmitTransaction({
        rpcUrl: RPC_URL,
        networkPassphrase: CashlessCanteen.networks.testnet.networkPassphrase,
        onSuccess: handleOnSuccess,
        onError: (error) => {
            alert("Topup failed");
        },
    });

    async function handleOnSuccess() {
        // Fetch updated total
        if (contract) {
            alert("Berhasil Topups")
        }
        await refetchBalance();
    }

    const handleSubmit = async () => {
        if (!isConnected || !contract) return;
        let amount = formValue
        if (!amount.trim()) return;
        

        try {
            // Convert XLM to stroops (multiply by 10^7)
            const xlmAmount = parseFloat(amount.trim());
            const stroopsAmount = Math.floor(xlmAmount * 10_000_000);

            const tx = await contract.topup({
                receiver: address,
                amount: BigInt(stroopsAmount),
            }) as any;

            await submit(tx);
        } catch (e) {
            alert("Failed to create donation transaction");
        }
    }

//   const handleSubmit = () => {
//     // Validasi sederhana
//     if (!formValue || Number(formValue) <= 0) {
//       alert("Masukkan nilai valid untuk topup");
//       return;
//     }
    
//     // Logika proses topup, bisa panggil API di sini
//     alert(`Topup saldo sebesar Rp ${formValue} berhasil!`);
    
//     setFormValue("");
//     // Redirect ke dashboard atau halaman lain jika perlu
//     navigate("/");
//   };

  return (
    <div className="flex flex-col h-dvh">
        <Navbar/>
        <div className="max-w-md mx-auto p-8 h-full flex flex-col justify-center">
            <div>
                <h1 className="text-3xl font-bold mb-6 text-center">Top Up Saldo</h1>
                <Input
                type="number"
                placeholder="Masukkan nilai topup"
                value={formValue}
                onChange={(e) => setFormValue(e.target.value)}
                min={1}
                required
                />
                <Button disabled={isSubmitting} type="button" onClick={handleSubmit} className="w-full mt-4">
                 {isSubmitting ? "Loading.." : "Lakukan Topup"}
                </Button>
            </div>
        </div>
        <Footer/>
    </div>

  );
}
