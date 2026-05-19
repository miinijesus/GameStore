import { useState } from "react";
import { useAuth } from "../../context/AuthContext";

import { uploadGameImage } from "../../services/uploadGamesImage";

function UploadGameImage({ game }) {
  const { currentUser, loadingAuth } = useAuth();
  const [file, setFile] = useState(null);
  const [imageUrl, setImageUrl] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleUpload() {
    if (!currentUser) {
      alert("You need to be logged in.");
      return;
    }

    if (!file) {
      alert("Select an image first");
      return;
    }
    try {
      setLoading(true);
      const url = await uploadGameImage(game.firestoreId, file);
      setImageUrl(url);
    } catch (error) {
      alert("Error send image");
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  if (loadingAuth) {
    return <p>Checking user...</p>;
  }

  return (
    <div>
        <h3>Commnity Gallery</h3>

        {game.gallery && game.gallery.length > 0 ? (
            <div className="galleri-grid">
                {game.gallery.map((url, index) => (
                    <img 
                    key={index}
                    src={url}
                    alt={`gameplay ${index + 1}`}
                    className="gallery-image"
                    />
                ))}
            </div>
        ) : (
            <p>No images uplaod yet</p>
        )}
  
        {!currentUser && (
      <p>You can view images, but you need to be logged in to upload images</p>

         )}

      <input
        type="file"
        accept="image/*"
        onChange={(e) => setFile(e.target.files[0])}
      />
      <button onClick={handleUpload} disabled={loading}>
        {loading ? "Sending..." : "Send Image"}
      </button>
      {imageUrl && (
        <div>
          <p>Upload conclude!</p>
          <img src={imageUrl} alt="Preview" width="250" />
        </div>
      )}
      <textarea name="" id="" cols="22" rows="5"></textarea>
    </div>
  )
}

export default UploadGameImage;
