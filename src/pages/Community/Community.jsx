import { useEffect, useState, useTransition } from "react";
import { useParams } from "react-router-dom";
import { getGamesById } from "../../services/getGameById";

import { db, storage } from "../../firebase";

import { useAuth } from "../../context/AuthContext";

import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import {
  addDoc,
  collection,
  serverTimestamp,
  doc,
  getDoc,
  getDocs,
  query,
  orderBy,
  updateDoc,
  increment,
  arrayUnion,
  arrayRemove,
} from "firebase/firestore";

import "./Community.css";

export default function Community() {
  const { currentUser } = useAuth();
  const { id } = useParams();

  const [game, setGame] = useState(null);
  const [loading, setLoading] = useState(true);

  const [selectedFile, setSelectedFile] = useState(null);
  const [comment, setComment] = useState("");
  const [posting, setPosting] = useState(false);

  const [errors, setErrors] = useState({});

  const [posts, setPosts] = useState([]);
  const [loadingPosts, setLoadingPosts] = useState(true);

  const [like, setLike] = useState(0);
  const [liked, setLiked] = useState(false);

  const [dislike, setDislike] = useState(0);
  const [disliked, setDisliked] = useState(false);

  useEffect(() => {
    async function loadGame() {
      const data = await getGamesById(id);
      console.log("id da rota", id);
      console.log("jogo encontrado", data);
      setGame(data);
      setLoading(false);
    }
    loadGame();
  }, [id]);

  async function loadPosts() {
    try {
      setLoadingPosts(true);

      const postsRef = collection(
        db,
        "games",
        game.firestoreId,
        "communityPosts",
      );
      const q = query(postsRef, orderBy("createdAt", "desc"));

      const snapshot = await getDocs(q);

      const postsData = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setPosts(postsData);
    } catch (error) {
      console.error("Error loading posts:", error);
    } finally {
      setLoadingPosts(false);
    }
  }

  useEffect(() => {
    if (game?.firestoreId) {
      loadPosts();
    }
  }, [game]);

  if (loading) {
    return <p>Loading community...</p>;
  }

  if (!game) {
    return <p>Game not found.</p>;
  }

  function validateForm() {
    const newErrors = {};

    if (!selectedFile) {
      newErrors.selectFile = "Please select an image";
    }
    if (!comment.trim()) {
      newErrors.comment = "Please write a comment.";
    }

    return newErrors;
  }

  async function handlePublishPost() {
    if (!currentUser) {
      alert("You must be logged in to create a post");
      return;
    }

    const validationErrors = validateForm();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    try {
      setPosting(true);

      const fileName = `${Date.now()}-${selectedFile.name}`;
      const storageRef = ref(
        storage,
        `community/${game.firestoreId}/${fileName}`,
      );

      await uploadBytes(storageRef, selectedFile);

      const imageUrl = await getDownloadURL(storageRef);

      const userRef = doc(db, "users", currentUser.uid);
      const userSnap = await getDoc(userRef);

      let userName = currentUser.email || "Anonymous user";

      if (userSnap.exists()) {
        userName =
          userSnap.data().username || currentUser.email || "Anonymous user";
      }

      const postData = {
        gameId: game.firestoreId,
        gameTitle: game.title,
        userId: currentUser.uid,
        userName: userName,
        imageUrl: imageUrl,
        comment: comment.trim(),
        createdAt: serverTimestamp(),
        likes: 0,
        dislikes: 0,
        likedBy: [],
        dislikedBy: [],
      };

      await addDoc(
        collection(db, "games", game.firestoreId, "communityPosts"),
        postData,
      );
      await loadPosts();

      alert("Post created successfull");
      setSelectedFile(null);
      setComment("");
    } catch (error) {
      console.error("Error creatin post", error);
      alert("something went wrong while creating the post");
    } finally {
      setPosting(false);
    }

    setErrors(validationErrors);
    console.log("Selected file:", selectedFile);
    console.log("Comment: ", comment);
    return;
  }

  async function handleDislike(post) {
    if (!currentUser) {
      alert("You must be logged to dislike a post");
      return;
    }
    const postRef = doc(
      db,
      "games",
      game.firestoreId,
      "communityPosts",
      post.id,
    );

    const userId = currentUser.uid;

    const alreadyDisliked = post.dislikedBy?.includes(userId);
    const alreadyLiked = post.likedBy?.includes(userId);

    const currentLikes = post.likes || 0
    const currentDislikes = post.dislikes || 0

    let updatedPost = {
      ...post,
      likedBy: post.likedBy || [],
      dislikedBy: post.dislikedBy ||[],
    }
    try {
      if (alreadyDisliked) {
        await updateDoc(postRef, {
          dislikes: increment(-1),
          dislikedBy: arrayRemove(userId),
        });

        updatedPost = {
          ...updatedPost,
          dislikes: Math.max(currentDislikes -1, 0),
          dislikedBy: updatedPost.dislikedBy.filter((id) => id !== userId)
        }
      } else {
        const updates = {
          dislikes: increment(1),
          dislikedBy: arrayUnion(userId),
        };

        updatedPost = {
          ...updatedPost,
          dislikes: currentDislikes + 1,
          dislikedBy: [...updatedPost.likedBy, userId]
        }

        if (alreadyLiked) {
          ((updates.likes = increment(-1)),
          (updates.likedBy = arrayRemove(userId)))
        }

        await updateDoc(postRef, updates);
      }

      setPosts((prevPosts) => prevPosts.map((p) => p.id === post.id ? updatedPost:p));
    } catch (error) {
      console.error("Error updating dislikes:", error);
    }
  }

  async function handleLike(post) {
    if (!currentUser) {
      alert("You must be logged in to like a post");
      return;
    }
    const postRef = doc(
      db,
      "games",
      game.firestoreId,
      "communityPosts",
      post.id,
    );

    const userId = currentUser.uid;
    const alreadyDisliked = post.dislikedBy?.includes(userId);
    const alreadyLiked = post.likedBy?.includes(userId);

    const currentLikes = post.likes || 0;
    const currentDislikes = post.dislikes || 0;
    let updatedPost = {
      ...post,
      likedBy: post.likedBy || [],
      dislikedBy: post.dislikedBy || [],
    };

    try {
      if (alreadyLiked) {
        await updateDoc(postRef, {
          likes: increment(-1),
          likedBy: arrayRemove(userId),
        });

        updatedPost = {
          ...updatedPost,
          likes: Math.max(currentLikes - 1, 0),
          likedBy: updatedPost.likedBy.filter((id) => id !== userId),
        };
      } else {
        const updates = {
          likes: increment(1),
          likedBy: arrayUnion(userId),
        };

        updatedPost = {
          ...updatedPost,
          likes: currentLikes + 1,
          likedBy: [...updatedPost.likedBy, userId],
        };

        if (alreadyDisliked) {
          ((updates.dislikes = increment(-1)),
          (updates.dislikedBy = arrayRemove(userId)));
        }
        await updateDoc(postRef, updates);
      }
      setPosts((prevPosts) => prevPosts.map((p) => p.id=== post.id? updatedPost: p));
    } catch (error) {
      console.error("Error updating like:", error);
    }
  }

  return (
    <section className="community">
      <div className="community-header">
        <h1>{game.title} Community</h1>
        <p>Share your gameplay, screenshots and comments aboutnhtis game</p>
      </div>

      <div className="community-create-post">
        <h2>Create a Post</h2>
        <input
          name="selectFile"
          type="file"
          accept="image/*"
          onChange={(e) => setSelectedFile(e.target.files[0])}
        />
        {errors.selectFile && (
          <span className="error-text">{errors.selectFile}</span>
        )}

        <textarea
          name="comment"
          id="comment"
          placeholder="Write your comment about the game..."
          rows="5"
          onChange={(e) => setComment(e.target.value)}
        ></textarea>
        {errors.comment && <span className="error-text">{errors.comment}</span>}
        <button
          onClick={handlePublishPost}
          className="btn-community"
          disabled={posting}
        >
          {posting ? "publishing..." : "Publish Post"}
        </button>
      </div>

      <div className="community-posts">
        <h2>Communit posts</h2>
        {loadingPosts ? (
          <p> Loading posts...</p>
        ) : posts.length === 0 ? (
          <p>No posts yet</p>
        ) : (
          posts.map((post) => (
            <div key={post.id} className="post-card">
              <div className="community-userInfo">
                <p className="community-username">
                  <strong>{post.userName}</strong>
                </p>
                <p className="community-postDate">
                  {post.createdAt
                    ? post.createdAt.toDate().toLocaleString()
                    : "Loading..."}
                </p>
              </div>

              <div className="community-img">
                {post.imageUrl && (
                  <img
                    src={post.imageUrl}
                    alt="gameplay"
                    className="post-image"
                  />
                )}
              </div>
              <div className="community-react">
                <div className="likes">
                  <button onClick={() => handleLike(post)}>
                    Likes {post.likes || 0}
                  </button>
                  <button onClick={() => handleDislike(post)}>
                    Dislikes {post.dislikes || 0}
                  </button>
                </div>
                <div className="likes-results">
                  <p>like</p>
                  <p>dislike</p>
                  <p>comments</p>
                </div>
              </div>
              <div className="community-comment">
                <p>{post.comment}</p>
              </div>
            </div>
          ))
        )}
      </div>
    </section>
  );
}
