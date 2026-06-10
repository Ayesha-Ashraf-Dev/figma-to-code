import AppFooter from "./components/AppFooter";
import CheckoutHeader from "./components/CheckoutHeader";
import ConfirmationMain from "./components/ConfirmationMain";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col bg-white">
      <CheckoutHeader />
      <ConfirmationMain />
      <AppFooter />
    </main>
  );
}