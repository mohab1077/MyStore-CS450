import { useState } from "react";



type StoreForm = {
  ShopName: string;
  shopNumber: string;
  ShopId: string;
};



function InputField(props: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: string;
}) {
  const { label, value, onChange, placeholder, type = "text" } = props;

  return (
    <div className="space-y-2">
      <label className="text-sm font-medium text-zinc-700">{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-xl border border-zinc-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-zinc-500"
      />
    </div>
  );
}





function EditCard(props: {
  form: StoreForm;
  setForm: React.Dispatch<React.SetStateAction<StoreForm>>;
  onSave: () => void;
}) {
  const { form, setForm, onSave } = props;
  const [loading, setLoading] = useState(false);

  const handleSave = async () => {
    try {
      setLoading(true);
      await new Promise((resolve) => setTimeout(resolve, 700));
      onSave();
    } finally {
      setLoading(false);
    }
  };

 
  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm  ">
      <div className="mb-4 flex items-center justify-between">
        
          <h2 className="text-lg font-semibold text-zinc-900">Create Store </h2>
           <button
          type="button"
          disabled={loading}
          onClick={handleSave}
          className={` rounded-lg px-3 py-2.5 text-sm font-semibold transition ${
            loading
              ? "cursor-not-allowed bg-zinc-300 text-zinc-500"
              : "bg-zinc-900 text-white hover:bg-zinc-800"
          }`}
        >
          {loading ? "Saving..." : "Save Changes"}
        </button>
         
        
        
      </div>

      <div className="space-y-3">
        <InputField
          label="Shop Name"
          value={form.ShopName}
          onChange={(value) => setForm((prev) => ({ ...prev, ShopName: value }))}
          placeholder="Enter shop name"
        />

       
        <div className="space-y-3">
          <InputField
            label="Shop Number"
            value={form.shopNumber}
            onChange={(value) => setForm((prev) => ({ ...prev, shopNumber: value }))}
            placeholder="Enter shop number"
          />
        </div>

        
         <div className="space-y-3">
          <InputField
            label="Shop Id"
            value={form.shopNumber}
            onChange={(value) => setForm((prev) => ({ ...prev, shopId: value }))}
            placeholder="Enter shop Id"
          />
        </div>
       
      </div>
    </div>
  );
}

export default function CreateShop() {
  const [storeData, setStoreData] = useState<StoreForm>({
    ShopName: "My Luxury Store",
    shopNumber: "ST-2048",
   ShopId:"moae383"
  });

  const [form, setForm] = useState<StoreForm>(storeData);

  const handleSave = () => {
    setStoreData(form);
    console.log("UPDATE PAYLOAD:", form);
  };

  return (
    <div className="min-h-screen bg-[#f7f5f2]">
     
      
        
        <EditCard form={form} setForm={setForm} onSave={handleSave} />
      
    </div>
  );
}
