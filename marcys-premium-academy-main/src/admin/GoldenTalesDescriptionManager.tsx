
import { useEffect, useState } from "react";
import { Save, Upload, Phone, Image as ImageIcon } from "lucide-react";

const API_URL = (import.meta.env.VITE_API_URL ?? "").replace(/\/$/, "");

interface GoldenTalesDescription {
  image: string;
  heading: string;
  description1: string;
  description2: string;
  description3: string;
  buttonText: string;
  phone: string;
  isActive: boolean;
}

const defaultData: GoldenTalesDescription = {
  image: "",
  heading: "Golden Tales – Story Academy",
  description1: "",
  description2: "",
  description3: "",
  buttonText: "Book Now",
  phone: "9840198348",
  isActive: true,
};

const GoldenTalesDescriptionManager = () => {
  const [data, setData] = useState<GoldenTalesDescription>(defaultData);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [preview, setPreview] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  const updateField = (
    field: keyof GoldenTalesDescription,
    value: string | boolean
  ) => {
    setData((prev) => ({ ...prev, [field]: value }));
  };

  // Fetch existing content
  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch(
          `${API_URL}/api/golden-tales-description`
        );

        if (!res.ok) throw new Error("Failed to fetch");

        const result = await res.json();

        setData({
          ...defaultData,
          ...result,
        });

        setPreview(result.image || "");
      } catch (error) {
        console.error(error);
        setMessage("Unable to load content");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Image selection
  const handleImageChange = (file?: File) => {
    if (!file) return;

    setImageFile(file);
    setPreview(URL.createObjectURL(file));
  };

  // Save
  const handleSave = async () => {
    try {
      setSaving(true);
      setMessage("");

      const formData = new FormData();

      if (imageFile) {
        formData.append("image", imageFile);
      }

      formData.append("heading", data.heading);
      formData.append("description1", data.description1);
      formData.append("description2", data.description2);
      formData.append("description3", data.description3);
      formData.append("buttonText", data.buttonText);
      formData.append("phone", data.phone);
      formData.append("isActive", String(data.isActive));

      // Change token key if your project uses a different one
      const token = localStorage.getItem("adminToken");

      const res = await fetch(
        `${API_URL}/api/golden-tales-description`,
        {
          method: "PUT",
          headers: {
            ...(token
              ? { Authorization: `Bearer ${token}` }
              : {}),
          },
          body: formData,
        }
      );

      const result = await res.json();

      if (!res.ok) {
        throw new Error(result.message || "Update failed");
      }

      setData({
        ...defaultData,
        ...result.data,
      });

      setPreview(result.data.image || "");
      setImageFile(null);

      setMessage("Content updated successfully!");
    } catch (error) {
      console.error(error);
      setMessage(
        error instanceof Error ? error.message : "Something went wrong"
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="p-8 text-center">Loading...</div>;
  }

  return (
    <div className="mx-auto max-w-5xl space-y-6 p-4 sm:p-6">

      {/* HEADER */}

      <div>
        <h1 className="text-2xl font-bold sm:text-3xl">
          Golden Tales Description
        </h1>

        <p className="mt-2 text-sm text-muted-foreground">
          Manage the Golden Tales description section displayed on your website.
        </p>
      </div>

      {/* IMAGE */}

      <div className="rounded-xl border bg-card p-5 space-y-4">

        <h2 className="flex items-center gap-2 text-lg font-semibold">
          <ImageIcon className="h-5 w-5" />
          Section Image
        </h2>

        {preview && (
          <img
            src={preview}
            alt="Golden Tales Preview"
            className="w-full max-w-xl rounded-xl object-cover"
          />
        )}

        <label className="flex cursor-pointer flex-wrap items-center gap-3">

          <span className="flex items-center gap-2 rounded-lg border px-4 py-3 hover:bg-muted">
            <Upload className="h-4 w-4" />
            Upload Image
          </span>

          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => handleImageChange(e.target.files?.[0])}
          />
        </label>

        <p className="text-xs text-muted-foreground">
          Recommended: Landscape image, high resolution.
        </p>

      </div>

      {/* HEADING */}

      <div className="rounded-xl border bg-card p-5 space-y-4">

        <h2 className="text-lg font-semibold">Heading</h2>

        <label className="block space-y-2">
          <span className="text-sm font-medium">Section Title</span>

          <input
            value={data.heading}
            onChange={(e) => updateField("heading", e.target.value)}
            className="w-full rounded-lg border bg-background px-4 py-3"
          />
        </label>

      </div>

      {/* DESCRIPTIONS */}

      <div className="rounded-xl border bg-card p-5 space-y-5">

        <h2 className="text-lg font-semibold">Description Content</h2>

        {(["description1", "description2", "description3"] as const).map(
          (field, index) => (
            <div key={field} className="space-y-2">

              <label className="text-sm font-medium">
                Paragraph {index + 1}
              </label>

              <textarea
                rows={5}
                value={data[field]}
                onChange={(e) => updateField(field, e.target.value)}
                className="w-full resize-y rounded-lg border bg-background px-4 py-3"
                placeholder={`Enter paragraph ${index + 1}`}
              />

            </div>
          )
        )}

      </div>

      {/* BOOK NOW SETTINGS */}

      <div className="rounded-xl border bg-card p-5 space-y-4">

        <h2 className="flex items-center gap-2 text-lg font-semibold">
          <Phone className="h-5 w-5" />
          Contact & Button Settings
        </h2>

        <div className="grid gap-4 sm:grid-cols-2">

          <div className="space-y-2">
            <label className="text-sm font-medium">Button Text</label>

            <input
              value={data.buttonText}
              onChange={(e) => updateField("buttonText", e.target.value)}
              className="w-full rounded-lg border bg-background px-4 py-3"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Phone Number</label>

            <input
              value={data.phone}
              onChange={(e) => updateField("phone", e.target.value)}
              className="w-full rounded-lg border bg-background px-4 py-3"
            />
          </div>

        </div>

      </div>

      {/* SECTION VISIBILITY */}

      <div className="rounded-xl border bg-card p-5">

        <label className="flex items-center gap-3 cursor-pointer">

          <input
            type="checkbox"
            checked={data.isActive}
            onChange={(e) => updateField("isActive", e.target.checked)}
            className="h-5 w-5"
          />

          <span className="font-medium">
            Display this section on the website
          </span>

        </label>

      </div>

      {/* SAVE */}

      {message && (
        <p className="text-sm font-medium">{message}</p>
      )}

      <button
        onClick={handleSave}
        disabled={saving}
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 py-4 font-semibold text-primary-foreground transition hover:opacity-90 disabled:opacity-50"
      >
        <Save className="h-5 w-5" />
        {saving ? "Saving..." : "Save Changes"}
      </button>

    </div>
  );
};

export default GoldenTalesDescriptionManager;
