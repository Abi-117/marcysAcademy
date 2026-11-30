
import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";

interface HeroSlide {
  _id: string;
  image: string;
  title: string;
  subtitle: string;
  order: number;
  isActive: boolean;
}

interface HeroSlideForm {
  image: string;
  title: string;
  subtitle: string;
  order: number;
  isActive: boolean;
}

const API = import.meta.env.VITE_API_URL || "";

const emptyForm: HeroSlideForm = {
  image: "",
  title: "",
  subtitle: "",
  order: 0,
  isActive: true,
};

const HeroSliderManager = () => {
  const [slides, setSlides] = useState<HeroSlide[]>([]);
  const [form, setForm] = useState<HeroSlideForm>(emptyForm);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string>("");

  const [loading, setLoading] = useState<boolean>(false);
  const [saving, setSaving] = useState<boolean>(false);
  const [error, setError] = useState<string>("");
  const [success, setSuccess] = useState<string>("");

  // Change this key if your admin login uses another token key.
  const getToken = (): string | null => {
    return localStorage.getItem("adminToken");
  };

  const authHeaders = (): HeadersInit => {
    const token = getToken();

    return token
      ? { Authorization: `Bearer ${token}` }
      : {};
  };

  // Fetch all slides
  const fetchSlides = async (): Promise<void> => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(`${API}/api/hero-slides`, {
        headers: authHeaders(),
      });

      if (!response.ok) {
        throw new Error("Failed to fetch hero slides");
      }

      const data: HeroSlide[] = await response.json();

      setSlides(data);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSlides();
  }, []);

  // Select image
  const handleImageChange = (
    e: ChangeEvent<HTMLInputElement>
  ): void => {
    const selectedFile = e.target.files?.[0];

    if (!selectedFile) return;

    if (!selectedFile.type.startsWith("image/")) {
      setError("Please select a valid image file.");
      return;
    }

    if (selectedFile.size > 5 * 1024 * 1024) {
      setError("Image size must be less than 5 MB.");
      return;
    }

    setFile(selectedFile);

    const objectUrl = URL.createObjectURL(selectedFile);
    setPreview(objectUrl);

    setError("");
    setSuccess("");
  };

  // Upload image to backend
  const uploadImage = async (): Promise<string> => {
    if (!file) return form.image;

    const formData = new FormData();
    formData.append("image", file);

    const response = await fetch(
      `${API}/api/hero-slides/upload`,
      {
        method: "POST",
        headers: authHeaders(),
        body: formData,
      }
    );

    if (!response.ok) {
      throw new Error("Image upload failed");
    }

    const data: { image: string } = await response.json();

    return data.image;
  };

  // Save slide
  const handleSubmit = async (
    e: FormEvent<HTMLFormElement>
  ): Promise<void> => {
    e.preventDefault();

    try {
      setSaving(true);
      setError("");
      setSuccess("");

      const imageUrl = await uploadImage();

      if (!imageUrl) {
        throw new Error("Please upload an image.");
      }

      const payload: HeroSlideForm = {
        ...form,
        image: imageUrl,
        order: Number(form.order),
      };

      const url = editingId
        ? `${API}/api/hero-slides/${editingId}`
        : `${API}/api/hero-slides`;

      const response = await fetch(url, {
        method: editingId ? "PUT" : "POST",
        headers: {
          ...authHeaders(),
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error("Failed to save hero slide.");
      }

      setSuccess(
        editingId
          ? "Hero slide updated successfully!"
          : "Hero slide added successfully!"
      );

      resetForm();
      await fetchSlides();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong"
      );
    } finally {
      setSaving(false);
    }
  };

  // Edit slide
  const handleEdit = (slide: HeroSlide): void => {
    setEditingId(slide._id);

    setForm({
      image: slide.image || "",
      title: slide.title || "",
      subtitle: slide.subtitle || "",
      order: slide.order ?? 0,
      isActive: slide.isActive ?? true,
    });

    setPreview(slide.image || "");
    setFile(null);

    setError("");
    setSuccess("");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // Delete slide
  const handleDelete = async (id: string): Promise<void> => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this hero slide?"
    );

    if (!confirmed) return;

    try {
      setError("");
      setSuccess("");

      const response = await fetch(
        `${API}/api/hero-slides/${id}`,
        {
          method: "DELETE",
          headers: authHeaders(),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to delete hero slide.");
      }

      setSuccess("Hero slide deleted successfully!");

      if (editingId === id) {
        resetForm();
      }

      await fetchSlides();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong"
      );
    }
  };

  // Reset form
  const resetForm = (): void => {
    setEditingId(null);
    setForm(emptyForm);
    setFile(null);
    setPreview("");
  };

  // Form field changes
  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ): void => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: name === "order" ? Number(value) : value,
    }));
  };

  // Active toggle
  const handleActiveChange = (
    e: ChangeEvent<HTMLInputElement>
  ): void => {
    setForm((prev) => ({
      ...prev,
      isActive: e.target.checked,
    }));
  };

  return (
    <div className="p-4 md:p-6 space-y-8">
      {/* HEADER */}
      <div>
        <h1 className="text-2xl md:text-3xl font-bold">
          Hero Slider Management
        </h1>

        <p className="text-muted-foreground mt-2">
          Manage your homepage hero slider images.
        </p>
      </div>

      {/* MESSAGES */}
      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 text-red-700 p-4">
          {error}
        </div>
      )}

      {success && (
        <div className="rounded-lg border border-green-200 bg-green-50 text-green-700 p-4">
          {success}
        </div>
      )}

      {/* FORM */}
      <form
        onSubmit={handleSubmit}
        className="border rounded-xl p-4 md:p-6 space-y-5"
      >
        <h2 className="text-xl font-semibold">
          {editingId ? "Edit Hero Slide" : "Add New Hero Slide"}
        </h2>

        {/* IMAGE */}
        <div className="space-y-2">
          <label className="block font-medium">
            Hero Image
          </label>

          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="w-full border rounded-lg p-3"
          />

          {preview && (
            <div className="mt-4">
              <img
                src={preview}
                alt="Hero preview"
                className="w-full max-w-xl h-64 object-cover rounded-xl border"
              />
            </div>
          )}

          <p className="text-sm text-muted-foreground">
            Maximum image size: 5 MB.
          </p>
        </div>

        {/* TITLE */}
        {/* <div className="space-y-2">
          <label className="block font-medium">
            Title
          </label>

          <input
            type="text"
            name="title"
            value={form.title}
            onChange={handleChange}
            placeholder="Enter hero title"
            className="w-full border rounded-lg p-3"
          />
        </div> */}

        {/* SUBTITLE */}
        {/* <div className="space-y-2">
          <label className="block font-medium">
            Subtitle
          </label>

          <textarea
            name="subtitle"
            value={form.subtitle}
            onChange={handleChange}
            placeholder="Enter hero subtitle"
            rows={4}
            className="w-full border rounded-lg p-3 resize-y"
          />
        </div> */}

        {/* ORDER */}
        <div className="space-y-2">
          <label className="block font-medium">
            Display Order
          </label>

          <input
            type="number"
            name="order"
            value={form.order}
            onChange={handleChange}
            className="w-full border rounded-lg p-3"
          />
        </div>

        {/* ACTIVE */}
        <label className="flex items-center gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={form.isActive}
            onChange={handleActiveChange}
            className="w-4 h-4"
          />

          <span>Active on website</span>
        </label>

        {/* BUTTONS */}
        <div className="flex flex-wrap gap-3">
          <button
            type="submit"
            disabled={saving}
            className="px-6 py-3 rounded-lg bg-primary text-primary-foreground font-medium disabled:opacity-50"
          >
            {saving
              ? "Saving..."
              : editingId
              ? "Update Slide"
              : "Add Slide"}
          </button>

          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="px-6 py-3 rounded-lg border font-medium"
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      {/* EXISTING SLIDES */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">
            Existing Hero Slides
          </h2>

          <button
            type="button"
            onClick={fetchSlides}
            className="px-4 py-2 border rounded-lg"
          >
            Refresh
          </button>
        </div>

        {loading ? (
          <div className="py-10 text-center">
            Loading hero slides...
          </div>
        ) : slides.length === 0 ? (
          <div className="border rounded-xl p-8 text-center text-muted-foreground">
            No hero slides found. Add your first slide above.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
            {slides.map((slide) => (
              <div
                key={slide._id}
                className="border rounded-xl overflow-hidden"
              >
                <img
                  src={slide.image}
                  alt={slide.title || "Hero slide"}
                  className="w-full h-56 object-cover"
                />

                <div className="p-4 space-y-3">
                  {/* <h3 className="font-semibold text-lg">
                    {slide.title || "Untitled Slide"}
                  </h3>

                  {slide.subtitle && (
                    <p className="text-sm text-muted-foreground">
                      {slide.subtitle}
                    </p>
                  )} */}

                  <div className="flex items-center justify-between text-sm">
                    <span>
                      Order: {slide.order}
                    </span>

                    <span
                      className={
                        slide.isActive
                          ? "text-green-600 font-medium"
                          : "text-red-500 font-medium"
                      }
                    >
                      {slide.isActive ? "Active" : "Inactive"}
                    </span>
                  </div>

                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => handleEdit(slide)}
                      className="flex-1 bg-blue-600 text-white rounded-lg px-4 py-2"
                    >
                      Edit
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDelete(slide._id)}
                      className="flex-1 bg-red-600 text-white rounded-lg px-4 py-2"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default HeroSliderManager;
