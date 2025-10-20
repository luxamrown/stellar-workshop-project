import { Card, CardContent } from "~/components/ui/card";
import { Button } from "~/components/ui/button";
import { Navbar } from "~/components/ui/navbar";
import { Footer } from "~/components/ui/footer";
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "~/components/ui/dialog";
import * as CashlessCanteen from "../../packages/CCL55IQRDS2J5W26E3SHZQMI3UP7F6YHOPWVE34XNKUZRLFUX7ZTHY6I";
import { useMemo, useState } from "react";
import { signTransaction } from "~/config/wallet.client";
import { useNativeBalance } from "~/hooks/use-native-balance";
import { useWallet } from "~/hooks/use-wallet";
import { useSubmitTransaction } from "~/hooks/use-submit-transaction";

const foods = [
    {
        id: 1,
        name: "Nasi Goreng Spesial",
        description:
            "Nasi goreng dengan rempah khas dan topping telur mata sapi.",
        price: "15",
        image: "https://images.unsplash.com/photo-1608912386958-f6f7a1c72304?auto=format&fit=crop&w=400&q=80",
    },
    {
        id: 2,
        name: "Mie Ayam Pedas",
        description: "Mie ayam dengan kuah pedas dan topping ayam suwir.",
        price: "12",
        image: "https://images.unsplash.com/photo-1543352634-3d8cbdab4163?auto=format&fit=crop&w=400&q=80",
    },
    {
        id: 3,
        name: "Bakso Sapi",
        description: "Bakso sapi kenyal dengan kuah bening dan mie.",
        price: "10",
        image: "https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=400&q=80",
    },
    {
        id: 4,
        name: "Sate Ayam Madura",
        description: "Sate ayam dengan bumbu kacang khas Madura.",
        price: "18",
        image: "https://images.unsplash.com/photo-1604908177920-d92bdb80385b?auto=format&fit=crop&w=400&q=80",
    },
    {
        id: 5,
        name: "Gado-Gado Jakarta",
        description: "Salad sayur dengan bumbu kacang pedas manis.",
        price: "14",
        image: "https://images.unsplash.com/photo-1572441710556-62062a7b9c30?auto=format&fit=crop&w=400&q=80",
    },
    {
        id: 6,
        name: "Soto Ayam Lamongan",
        description: "Sup ayam dengan kuah bening dan rempah khas Lamongan.",
        price: "16",
        image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=400&q=80",
    },
    {
        id: 7,
        name: "Ayam Goreng Kremes",
        description: "Ayam goreng renyah disajikan dengan kremes gurih.",
        price: "20",
        image: "https://images.unsplash.com/photo-1604908177920-d92bdb80385b?auto=format&fit=crop&w=400&q=80",
    },
    {
        id: 8,
        name: "Nasi Uduk Betawi",
        description: "Nasi uduk gurih dengan lauk pelengkap khas Betawi.",
        price: "15",
        image: "https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&w=400&q=80",
    },
    {
        id: 9,
        name: "Bakmi Jawa",
        description: "Mie goreng Jawa dengan rasa manis dan sedikit pedas.",
        price: "13",
        image: "https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&w=400&q=80",
    },
    {
        id: 10,
        name: "Pecel Lele",
        description: "Ikan lele goreng dengan sambal terasi khas Jawa.",
        price: "17",
        image: "https://images.unsplash.com/photo-1604908177920-d92bdb80385b?auto=format&fit=crop&w=400&q=80",
    },
];

export default function Etalase() {
    const RPC_URL = "https://soroban-testnet.stellar.org:443";
    const { address, isConnected } = useWallet();
    const { balance, refetch: refetchBalance } = useNativeBalance(address);

    const [selectedFood, setSelectedFood] = useState({ name: "", price: "" });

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
            console.error("Pembelian gagal", error);
            setIsDialogOpen(false)
        },
    });

    async function handleOnSuccess() {
        // Fetch updated total
        if (contract) {
            alert("Berhasil Membeli")
            setIsDialogOpen(false)
        }
        await refetchBalance();
    }

    const handleBuy = async (price: string) => {
        if (!isConnected || !contract) return;
        if (!price.trim()) return;

        try {
            // Convert XLM to stroops (multiply by 10^7)
            const xlmAmount = parseFloat(price.trim());
            const stroopsAmount = Math.floor(xlmAmount * 10_000_000);

            const tx = await contract.pay({
                buyer: address,
                price: BigInt(stroopsAmount),
            }) as any;

            await submit(tx);
        } catch (e) {
            alert("Failed to create donation transaction");
        }
    }

    const [isDialogOpen, setIsDialogOpen] = useState(false)

    return (
        <>
            <Navbar />
            <div className="p-8 max-w-7xl mx-auto">
                <h1 className="text-4xl font-bold mb-8 text-center">
                    Etalase Makanan
                </h1>
                <div className="grid gap-6 grid-cols-1 md:grid-cols-3 lg:grid-cols-4">
                    {foods.map((food, i) => (
                        <Card
                            key={food.id}
                            className=" duration-200 hover:shadow-lg"
                        >
                            <img
                                src={`https://picsum.photos/id/${i + 1}/200/300`}
                                alt={food.name}
                                className="w-full h-48 object-cover rounded-t-lg"
                            />
                            <CardContent className="p-4 flex flex-col justify-between">
                                <div>
                                    <h2 className="text-xl font-semibold">
                                        {food.name}
                                    </h2>
                                    <p className="text-gray-600 mb-2">
                                        {food.description}
                                    </p>
                                </div>
                                <div className="flex items-center justify-between mt-4">
                                    <span className="text-lg font-semibold text-blue-600">
                                        XLM {food.price}
                                    </span>
                                    <Button
                                        onClick={() =>{
                                            setSelectedFood({
                                                name: food.name,
                                                price: food.price,
                                            });
                                            setIsDialogOpen(true)
                                        
                                            }
                                        }
                                        className="cursor-pointer bg-blue-700 hover:bg-blue-800 text-white rounded-lg shadow-md transition duration-300 px-6 py-2 font-semibold"
                                    >
                                        Beli
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
            <Dialog open={isDialogOpen}>
                <DialogContent className="sm:max-w-md">
                    <DialogHeader>
                        <DialogTitle>
                            Beli {selectedFood.name}?
                        </DialogTitle>
                        <DialogDescription>
                            {selectedFood.price} XLM
                            Akan Ditransfer
                        </DialogDescription>
                    </DialogHeader>
                    <DialogFooter className="sm:justify-start">
                        <Button disabled={isSubmitting} onClick={() => handleBuy(selectedFood.price)} className="cursor-pointer bg-blue-700 hover:bg-blue-800 text-white rounded-lg shadow-md transition duration-300 px-6 py-2 font-semibold">
                            {isSubmitting ? "Loading.." : "Beli"} 
                        </Button>
                        <Button disabled={isSubmitting} onClick={() => setIsDialogOpen(false)} className="cursor-pointer bg-red-700 hover:bg-red-800 text-white rounded-lg shadow-md transition duration-300 px-6 py-2 font-semibold">
                            {isSubmitting ? "Loading.." : "Batal"} 
                        </Button>
                    </DialogFooter>
                    
                </DialogContent>
            </Dialog>
            <Footer />
        </>
    );
}
