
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

    const imageUrl = URL.createObjectURL(file);
    setPreview(imageUrl);
  };

  // Save content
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

      const res = await fetch(
        `${API_URL}/api/golden-tales-description`,
        {
          method: "PUT",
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
        error instanceof Error
          ? error.message
          : "Something went wrong"
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="p-8 text-center">Loading...</div>;
  }

  return (
    <div className="mx-auto max-w-7xl space-y-6 p-4 sm:p-6">

      {/* HEADER */}

      <div>
        <h1 className="text-2xl font-bold sm:text-3xl">
          Golden Tales Description
        </h1>

        <p className="mt-2 text-sm text-muted-foreground">
          Manage the Golden Tales description section displayed on your website.
        </p>
      </div>

      {/* LEFT CONTENT + RIGHT IMAGE */}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">

        {/* LEFT SIDE - CONTENT */}

        <div className="space-y-6 lg:col-span-2">

          {/* HEADING */}

          <div className="space-y-4 rounded-xl border bg-card p-5">

            <h2 className="text-lg font-semibold">
              Section Heading
            </h2>

            <div className="space-y-2">
              <label className="text-sm font-medium">
                Title
              </label>

              <input
                value={data.heading}
                onChange={(e) =>
                  updateField("heading", e.target.value)
                }
                className="w-full rounded-lg border bg-background px-4 py-3"
                placeholder="Enter section heading"
              />
            </div>

          </div>

          {/* DESCRIPTIONS */}

          <div className="space-y-5 rounded-xl border bg-card p-5">

            <h2 className="text-lg font-semibold">
              Description Content
            </h2>

            <div className="space-y-2">
              <label className="text-sm font-medium">
                Paragraph 1
              </label>

              <textarea
                rows={5}
                value={data.description1}
                onChange={(e) =>
                  updateField("description1", e.target.value)
                }
                className="w-full resize-y rounded-lg border bg-background px-4 py-3"
                placeholder="Enter paragraph 1"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">
                Paragraph 2
              </label>

              <textarea
                rows={5}
                value={data.description2}
                onChange={(e) =>
                  updateField("description2", e.target.value)
                }
                className="w-full resize-y rounded-lg border bg-background px-4 py-3"
                placeholder="Enter paragraph 2"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">
                Paragraph 3
              </label>

              <textarea
                rows={5}
                value={data.description3}
                onChange={(e) =>
                  updateField("description3", e.target.value)
                }
                className="w-full resize-y rounded-lg border bg-background px-4 py-3"
                placeholder="Enter paragraph 3"
              />
            </div>

          </div>

          {/* CONTACT & BUTTON */}

          <div className="space-y-4 rounded-xl border bg-card p-5">

            <h2 className="flex items-center gap-2 text-lg font-semibold">
              <Phone className="h-5 w-5" />
              Contact & Button Settings
            </h2>

            <div className="grid gap-4 sm:grid-cols-2">

              <div className="space-y-2">
                <label className="text-sm font-medium">
                  Button Text
                </label>

                <input
                  value={data.buttonText}
                  onChange={(e) =>
                    updateField("buttonText", e.target.value)
                  }
                  className="w-full rounded-lg border bg-background px-4 py-3"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">
                  Phone Number
                </label>

                <input
                  value={data.phone}
                  onChange={(e) =>
                    updateField("phone", e.target.value)
                  }
                  className="w-full rounded-lg border bg-background px-4 py-3"
                />
              </div>

            </div>

          </div>

          {/* VISIBILITY */}

          <div className="rounded-xl border bg-card p-5">

            <label className="flex cursor-pointer items-center gap-3">

              <input
                type="checkbox"
                checked={data.isActive}
                onChange={(e) =>
                  updateField("isActive", e.target.checked)
                }
                className="h-5 w-5"
              />

              <span className="font-medium">
                Display this section on the website
              </span>

            </label>

          </div>

          {/* SAVE */}

          {message && (
            <p className="text-sm font-medium">
              {message}
            </p>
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

        {/* RIGHT SIDE - IMAGE */}

        <div className="space-y-4 lg:col-span-1">

          <div className="space-y-4 rounded-xl border bg-card p-5 lg:sticky lg:top-6">

            <h2 className="flex items-center gap-2 text-lg font-semibold">
              <ImageIcon className="h-5 w-5" />
              Section Image
            </h2>

            {preview ? (
              <img
                src={preview}
                alt="Golden Tales Preview"
                className="w-full rounded-xl border object-cover"
              />
            ) : (
              <div className="flex aspect-[4/3] items-center justify-center rounded-xl border border-dashed bg-muted">
                <div className="text-center text-muted-foreground">
                  <ImageIcon className="mx-auto mb-2 h-10 w-10" />
                  <p>No image uploaded</p>
                </div>
              </div>
            )}

            <label className="flex cursor-pointer items-center justify-center gap-2 rounded-lg border px-4 py-3 transition hover:bg-muted">

              <Upload className="h-4 w-4" />

              <span>Upload Image</span>

              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) =>
                  handleImageChange(e.target.files?.[0])
                }
              />

            </label>

            <p className="text-xs text-muted-foreground">
              Recommended: Landscape image, high resolution.
            </p>

          </div>

        </div>

      </div>

    </div>
  );
};

export default GoldenTalesDescriptionManager;
