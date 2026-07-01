import { useState } from "react";
import { useParams } from "react-router-dom";
import toast from "react-hot-toast";

import { useGetWebsite } from "../../features/shop/hooks/usegetwebsite";
import { useCreateTicket } from "../../features/tickit/hooks/useCreateTicket";


export default function TickitPage() {
  const { websiteId } = useParams();

  const { data: website, isLoading } = useGetWebsite(websiteId || "");
  const { mutate: createTicket, isPending } = useCreateTicket();

  const [subject, setSubject] = useState("");
  const [decription, setDecription] = useState("");
  const [email, setEmail] = useState("");
  const [number, setNumber] = useState("");

  if (isLoading) {
    return <p className="p-8">Loading...</p>;
  }

  const handleSubmit = () => {
    if (!website?._id) return;

    createTicket(
      {
        storeId: website._id,
        subject,
        decription,
        email,
        number,
      },
      {
        onSuccess: () => {
          toast.success("Your ticket has been sent.");

          setSubject("");
          setDecription("");
          setEmail("");
          setNumber("");
        },
        onError: (err: any) => {
          toast.error(err?.response?.data || "Failed to send ticket");
        },
      }
    );
  };

  return (
    <section className="max-w-4xl mx-auto px-4 py-10 space-y-8">
      <div>
        <h1 className="text-2xl font-semibold">Help Center</h1>

        <p className="text-sm text-gray-600 mt-1">
          Send us your question or issue and we'll get back to you as soon as
          possible.
        </p>
      </div>

      <div className="border rounded-lg p-6 space-y-5">
        <div className="space-y-1">
          <label className="text-xs font-medium text-gray-600">
            Subject
          </label>

          <input
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="Ticket subject"
            className="w-full border rounded px-4 py-3 focus:outline-none focus:ring-1"
          />
        </div>

        <div className="space-y-1">
          <label className="text-xs font-medium text-gray-600">
            Description
          </label>

          <textarea
            rows={6}
            value={decription}
            onChange={(e) => setDecription(e.target.value)}
            placeholder="Describe your issue..."
            className="w-full border rounded px-4 py-3 resize-none focus:outline-none focus:ring-1"
          />
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-xs font-medium text-gray-600">
              Email
            </label>

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="example@email.com"
              className="w-full border rounded px-4 py-3 focus:outline-none focus:ring-1"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-medium text-gray-600">
              Phone Number
            </label>

            <input
              value={number}
              onChange={(e) => setNumber(e.target.value)}
              placeholder="09xxxxxxxx"
              className="w-full border rounded px-4 py-3 focus:outline-none focus:ring-1"
            />
          </div>
        </div>

        <div className="flex justify-end pt-2">
          <button
            onClick={handleSubmit}
            disabled={isPending}
            className="bg-black text-white rounded-full px-6 py-3 disabled:opacity-50"
          >
            {isPending ? "Sending..." : "Send Ticket"}
          </button>
        </div>
      </div>
    </section>
  );
}