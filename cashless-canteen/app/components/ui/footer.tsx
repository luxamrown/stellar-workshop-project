export function Footer() {
    return(
    <footer className="mt-auto py-6 bg-gradient-to-r from-blue-50 via-white to-green-50 shadow-inner text-center text-gray-700 text-sm font-medium select-none">
        <p>
          &copy; {new Date().getFullYear()} <span className="font-semibold">Kantin Cashless System</span>
        </p>
        <p className="mt-1 text-xs italic text-gray-500">
          Membawa kemudahan transaksi cashless di kantin Anda
        </p>
      </footer>
    )
}