import { Button } from "~/components/ui/button"
import type { Route } from "./+types/home"
import { ConnectWallet } from "~/components/connect-wallet"
import { useWallet } from "~/hooks/use-wallet";
import { useNativeBalance } from "~/hooks/use-native-balance";

import { Navbar } from "~/components/ui/navbar";
import { Card, CardContent } from "~/components/ui/card";
import { CreditCard, Wallet } from "lucide-react";
import { useNavigate } from "react-router";
import { Footer } from "~/components/ui/footer";
import { Spinner } from "~/components/ui/spinner";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Kantin Cashless System" },
    { name: "description", content: "Kantin Cashless System dengan wallet connection" },
  ]
}

export default function Home() {
  const { address, isConnected } = useWallet();
  const { balance } = useNativeBalance(address);
  const navigate = useNavigate(); // ini pengganti router.push

  return (
    <div className="flex min-h-svh flex-col">
      {/* Navbar */}
      <Navbar />

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center flex-1 py-12">
        <h1 className="text-center text-6xl font-extrabold text-shadow-gray-600">
          Kantin <span className="border-b-2">Cashless</span> System
        </h1>
        <p className="mt-4 text-center text-lg text-gray-500">
          Sistem pembayaran modern untuk kantin yang lebih mudah dan nyaman!
        </p>
        <div className="mt-8 flex flex-col space-y-4 items-center">
          <ConnectWallet />
          {/* Tombol ke Etalase Makanan */}
          <Button variant={"outline"} size={"sm"} onClick={() => navigate("/dashboard")}>Dashboard Contract</Button>
          <Button
            className="px-8 py-3 rounded-xl cursor-pointer text-lg font-semibold bg-gradient-to-tr from-green-400 to-blue-500 text-white shadow-lg hover:shadow-2xl transition-all duration-300"
            onClick={() => navigate("/etalase")}
          >
            Etalase Makanan
          </Button>
        </div>
        {isConnected && (
          <div className="mt-4 text-center">
            <p>Wallet Address: <span className="font-mono">{address}</span></p>
            <p>Balance: <span className="font-semibold">{balance == "-" ? <Spinner className="inline" /> : balance}</span></p>
          </div>
        )}
      </section>

      {/* Feature Cards */}
      <section className="flex flex-wrap justify-center gap-6 py-8">
        {/* Top Up Card */}
        <Card className="w-72 cursor-default hover:shadow-2xl transition-all duration-300 bg-gradient-to-tr from-white to-blue-50 border-none">
          <CardContent className="p-6 flex flex-col items-center">
            <Wallet size={40} className="mb-2 text-blue-600" />
            <h3 className="font-semibold text-lg mb-2">Top Up</h3>
            <p className="text-center text-gray-600">
              Isi ulang saldo dengan mudah dan cepat.
            </p>
          </CardContent>
        </Card>
        {/* Payment Card */}
        <Card className="w-72 cursor-default hover:shadow-2xl transition-all duration-300 bg-gradient-to-tr from-white to-green-50 border-none">
          <CardContent className="p-6 flex flex-col items-center">
            <CreditCard size={40} className="mb-2 text-green-600" />
            <h3 className="font-semibold text-lg mb-2">Payment</h3>
            <p className="text-center text-gray-600">
              Pembayaran cashless untuk semua transaksi di kantin.
            </p>
          </CardContent>
        </Card>
      </section>

      {/* Footer */}
        <Footer/>
    </div>
  )
}
