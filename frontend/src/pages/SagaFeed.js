import { useState } from "react";

function SagaFeed() {
  const [posts, setPosts] = useState([]);
  const [image, setImage] = useState(null);
  const [caption, setCaption] = useState("");
  const [isPublic, setIsPublic] = useState(true);

  const handlePost = () => {
    if (!image) return;

    const newPost = {
      image: URL.createObjectURL(image),
      caption,
      isPublic
    };

    setPosts([newPost, ...posts]);
    setImage(null);
    setCaption("");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Saga Feed</h1>

      {/* Upload Section */}
      <div style={{ marginBottom: "20px" }}>
        <input
          type="file"
          onChange={(e) => setImage(e.target.files[0])}
        />

        <br /><br />

        <input
          type="text"
          placeholder="Write a caption..."
          value={caption}
          onChange={(e) => setCaption(e.target.value)}
        />

        <br /><br />

        <label>
          <input
            type="checkbox"
            checked={isPublic}
            onChange={() => setIsPublic(!isPublic)}
          />
          Public
        </label>

        <br /><br />

        <button onClick={handlePost}>
          Post
        </button>
      </div>

      {/* Feed Section */}
      <div style={{
        display: "flex",
        flexWrap: "wrap",
        gap: "20px"
      }}>
        {posts.map((post, index) => (
          <div key={index} style={{
            border: "1px solid #ccc",
            padding: "10px",
            width: "250px"
          }}>
            <img
              src={post.image}
              alt="post"
              style={{ width: "100%" }}
            />
            <p>{post.caption}</p>
            <small>
              {post.isPublic ? "Public" : "Private"}
            </small>
          </div>
        ))}
      </div>
    </div>
  );
}

export default SagaFeed;