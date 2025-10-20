import { useNavigate } from "react-router"
import { ConnectWallet } from "~/components/connect-wallet"
import { Button } from "./button"

export function Navbar() {
    const navigate = useNavigate()
  return (
    <header className="w-full border-b bg-white">
      <div className="flex h-16 items-center px-6 justify-between">
        {/* Logo */}
        <div onClick={() => navigate("/")} className="flex cursor-pointer items-center space-x-2">
          <span className="font-bold text-xl">KantinCashless</span>
        </div>
        {/* Tombol Connect Wallet */}
        <div className="flex gap-2">
            <Button onClick={() => navigate("/topup")} size={"sm"}>+ Topup</Button>
            <ConnectWallet />
        </div>
      </div>
    </header>
  )
}
