import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

export default function PaymentPage() {
  const { websiteId } = useParams();
  const navigate = useNavigate();

  const [paymentUrl, setPaymentUrl] = useState("");
  const [expired, setExpired] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(20 * 60);

  useEffect(() => {
    const raw = sessionStorage.getItem("paymentSession");

    if (!raw) {
      setExpired(true);
      return;
    }

    const session = JSON.parse(raw);

    if (Date.now() >= session.expiresAt) {
      sessionStorage.removeItem("paymentSession");
      setExpired(true);
      return;
    }

    setPaymentUrl(session.url);

    const timer = setInterval(() => {
      const diff = Math.floor((session.expiresAt - Date.now()) / 1000);

      if (diff <= 0) {
        clearInterval(timer);
        sessionStorage.removeItem("paymentSession");
        setPaymentUrl("");
        setExpired(true);
        return;
      }

      setSecondsLeft(diff);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const minutes = Math.floor(secondsLeft / 60);
  const seconds = secondsLeft % 60;

  if (expired) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="max-w-md border rounded-lg p-6 text-center">
          <h2 className="text-2xl font-bold mb-3">Payment Expired</h2>

          <p className="text-gray-600 mb-6">
            Your payment session has expired.
          </p>

          <button
            onClick={() => navigate(`/${websiteId}/cart`)}
            className="bg-black text-white rounded-full px-6 py-3"
          >
            Back To Cart
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen flex flex-col">
      <div className="bg-black text-white px-4 py-3 flex justify-between items-center">
        <span className="font-medium">Complete Payment</span>

        <span className="text-sm">
          Expires in {minutes}:{seconds.toString().padStart(2, "0")}
        </span>
      </div>

      {paymentUrl ? (
        <iframe
          src={paymentUrl}
          title="Payment"
          className="flex-1 w-full border-0"
        />
      ) : (
        <div className="flex-1 flex items-center justify-center">
          Loading payment...
        </div>
      )}
    </div>
  );
}