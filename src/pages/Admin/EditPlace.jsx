
import { useEffect, useState } from "react";
import { Home, Check, Loader2, X } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { useFetchPlaceDetails, useUpdatePlace } from "../../api/endPints";

export default function EditPlaceForm() {
  const { id } = useParams();
  const { data: place } = useFetchPlaceDetails(id);
  const updatePlaceMutation = useUpdatePlace();

  const [formData, setFormData] = useState({
    name: "", type: "", description: "", city: "", country: "", location: "",
    latitude: "", longitude: "", averagePrice: "", thumbnail: null,
  });

  const [images, setImages] = useState([]);
  const [newImages, setNewImages] = useState([]);
  const [thumbnailDeleted, setThumbnailDeleted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (place) {
      setFormData({
        name: place.name || "", type: place.type || "", description: place.description || "",
        city: place.city || "", country: place.country || "", location: place.location || "",
        latitude: place.latitude || "", longitude: place.longitude || "",
        averagePrice: place.averagePrice || "", thumbnail: null
      });

      if (place.imageUrls) {
        setImages(place.imageUrls.map((url, index) => ({
          id: index, url, name: url.split("/").pop(), isExisting: true
        })));
      }
    }
  }, [place]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleThumbnailChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData(prev => ({ ...prev, thumbnail: file }));
      setThumbnailDeleted(false);
    }
  };

  const handleRemoveImage = (id) => setImages(prev => prev.filter(img => img.id !== id));
  const handleRemoveNewImage = (id) => setNewImages(prev => prev.filter(img => img.id !== id));

  const handleImagesAdd = (e) => {
    const files = Array.from(e.target.files);
    const newImageObjects = files.map((file, index) => ({
      id: Date.now() + index, file, name: file.name, preview: URL.createObjectURL(file)
    }));
    setNewImages(prev => [...prev, ...newImageObjects]);
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    const formDataToSend = new FormData();

    // Basic form data
    formDataToSend.append("Name", formData.name);
    formDataToSend.append("Type", formData.type);
    formDataToSend.append("Description", formData.description);
    formDataToSend.append("City", formData.city);
    formDataToSend.append("Country", formData.country);
    formDataToSend.append("Location", formData.location);
    formDataToSend.append("Latitude", formData.latitude);
    formDataToSend.append("Longitude", formData.longitude);
    formDataToSend.append("AveragePrice", formData.averagePrice);


    if (formData.thumbnail) {
    
      formDataToSend.append("Thumbnail", formData.thumbnail);
    } else if (thumbnailDeleted) {
     
      formDataToSend.append("ThumbnailDeleted", "true");
    } else if (place?.thumbnailUrl) {
   
      try {
        const response = await fetch(`http://localhost:5200${place.thumbnailUrl}`);
        if (response.ok) {
          const blob = await response.blob();
          const thumbnailFile = new File([blob], "existing_thumbnail.jpg", { type: blob.type });
          formDataToSend.append("Thumbnail", thumbnailFile);
        } else {
      
          const emptyFile = new File([""], "empty.txt", { type: "text/plain" });
          formDataToSend.append("Thumbnail", emptyFile);
        }
      } catch (error) {
        console.error("Error fetching existing thumbnail:", error);
     
        const emptyFile = new File([""], "empty.txt", { type: "text/plain" });
        formDataToSend.append("Thumbnail", emptyFile);
      }
    } else {
    
      const emptyFile = new File([""], "empty.txt", { type: "text/plain" });
      formDataToSend.append("Thumbnail", emptyFile);
    }

  
    if (images.length > 0) {
      const existingImageUrls = images.map(img => img.url);
      formDataToSend.append("ExistingImages", JSON.stringify(existingImageUrls));
    }

    
    newImages.forEach((img) => {
      formDataToSend.append("Images", img.file);
    });

    updatePlaceMutation.mutate(
      { id, data: formDataToSend },
      {
        onSuccess: () => {
          alert("✅ Place updated successfully!");
          setIsSubmitting(false);
        },
        onError: (error) => {
          console.error("❌ Error:", error);
          if (error.response?.data?.errors) {
            const allErrors = Object.entries(error.response.data.errors)
              .map(([k, msgs]) => `${k}: ${msgs.join(", ")}`)
              .join("\n");
            alert("❌ Errors:\n" + allErrors);
          } else {
            alert("❌ Unknown error occurred.");
          }
          setIsSubmitting(false);
        },
      }
    );
  };

  return (
    <div className="min-h-screen bg-slate-100">
      <div className="bg-slate-200 py-4 px-6 flex justify-between items-center shadow">
        <div className="flex items-center gap-2">
          <Home className="w-5 h-5 text-gray-700" />
          <h1 className="text-xl font-bold text-gray-800">Edit Place</h1>
        </div>
        <Link to="/Admin" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
          Back
        </Link>
      </div>

      <div className="max-w-4xl mx-auto bg-white p-6 mt-6 shadow rounded space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <input name="name" value={formData.name} onChange={handleChange} placeholder="Name" className="p-2 border rounded" />
          <input name="type" value={formData.type} onChange={handleChange} placeholder="Type" className="p-2 border rounded" />
        </div>

        <textarea name="description" value={formData.description} onChange={handleChange} rows={4} placeholder="Description" className="w-full p-2 border rounded" />

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          <input name="city" value={formData.city} onChange={handleChange} placeholder="City" className="p-2 border rounded" />
          <input name="country" value={formData.country} onChange={handleChange} placeholder="Country" className="p-2 border rounded" />
          <input name="location" value={formData.location} onChange={handleChange} placeholder="Location" className="p-2 border rounded" />
        </div>

        <div className="grid grid-cols-3 gap-4">
          <input name="latitude" type="number" step="any" value={formData.latitude} onChange={handleChange} placeholder="Latitude" className="p-2 border rounded" />
          <input name="longitude" type="number" step="any" value={formData.longitude} onChange={handleChange} placeholder="Longitude" className="p-2 border rounded" />
          <input name="averagePrice" type="number" step="any" value={formData.averagePrice} onChange={handleChange} placeholder="Average Price" className="p-2 border rounded" />
        </div>

        {/* THUMBNAIL */}
        <div>
          <label className="block mb-1 font-medium">Thumbnail</label>
          {formData.thumbnail ? (
            <div className="relative w-fit">
              <img src={URL.createObjectURL(formData.thumbnail)} className="w-40 h-24 object-cover mb-2 rounded" />
              <button onClick={() => setFormData(p => ({ ...p, thumbnail: null }))} className="absolute top-0 right-0 bg-white p-1 rounded-full hover:bg-red-100">
                <X className="w-4 h-4 text-red-600" />
              </button>
            </div>
          ) : !thumbnailDeleted && place?.thumbnailUrl ? (
            <div className="relative w-fit">
              <img src={`http://localhost:5200${place.thumbnailUrl}`} className="w-40 h-24 object-cover mb-2 rounded" />
              <button onClick={() => { setThumbnailDeleted(true); setFormData(p => ({ ...p, thumbnail: null })); }} className="absolute top-0 right-0 bg-white p-1 rounded-full hover:bg-red-100">
                <X className="w-4 h-4 text-red-600" />
              </button>
            </div>
          ) : (
            <p className="text-sm text-gray-500">No thumbnail selected</p>
          )}
          <input type="file" accept="image/*" onChange={handleThumbnailChange} className="mt-2" />
        </div>

        {/* CURRENT IMAGES */}
        <div>
          <label className="block mb-1 font-medium">Current Images</label>
          <div className="flex flex-wrap gap-2 mb-2">
            {images.map(img => (
              <div key={img.id} className="relative">
                <img src={`http://localhost:5200${img.url}`} className="w-20 h-20 object-cover rounded" />
                <button onClick={() => handleRemoveImage(img.id)} className="absolute top-0 right-0 bg-white p-1 rounded-full hover:bg-red-100">
                  <X className="w-4 h-4 text-red-600" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* NEW IMAGES */}
        <div>
          <label className="block mb-1 font-medium">New Images</label>
          <div className="flex flex-wrap gap-2 mb-2">
            {newImages.map(img => (
              <div key={img.id} className="relative">
                <img src={img.preview} className="w-20 h-20 object-cover rounded" />
                <button onClick={() => handleRemoveNewImage(img.id)} className="absolute top-0 right-0 bg-white p-1 rounded-full hover:bg-red-100">
                  <X className="w-4 h-4 text-red-600" />
                </button>
              </div>
            ))}
          </div>
          <input type="file" multiple accept="image/*" onChange={handleImagesAdd} className="mt-2" />
        </div>

        <button
          onClick={handleSubmit}
          disabled={isSubmitting}
          className="bg-green-600 hover:bg-green-700 disabled:bg-green-400 text-white px-6 py-2 rounded flex items-center gap-2"
        >
          {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Check className="w-4 h-4" />}
          {isSubmitting ? "Updating..." : "Update"}
        </button>
      </div>
    </div>
  );
}