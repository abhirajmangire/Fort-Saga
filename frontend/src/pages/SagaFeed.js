import { useEffect, useState } from "react";

function SagaFeed() {
  const [posts, setPosts] = useState([]);
  const [image, setImage] = useState(null);
  const [caption, setCaption] = useState("");
  const [isPublic, setIsPublic] = useState(true);
  const [preview, setPreview] = useState(null);
  const [likedPosts, setLikedPosts] = useState([]);

  useEffect(() => {
    if (!image) {
      setPreview(null);
      return;
    }

    const url = URL.createObjectURL(image);
    setPreview(url);

    return () => URL.revokeObjectURL(url);
  }, [image]);

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select an image.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert("Image must be smaller than 5 MB.");
      return;
    }

    setImage(file);
  };

  const handlePost = () => {
    if (!image) {
      alert("Select an image first.");
      return;
    }

    const newPost = {
      id: crypto.randomUUID(),
      image: URL.createObjectURL(image),
      caption: caption.trim(),
      isPublic,
      createdAt: new Date(),
      likes: 0,
    };

    setPosts((current) => [newPost, ...current]);

    setImage(null);
    setCaption("");
    setIsPublic(true);
  };

  const toggleLike = (id) => {
    setLikedPosts((current) =>
      current.includes(id)
        ? current.filter((postId) => postId !== id)
        : [...current, id]
    );
  };

  const handleRemoveImage = () => {
    setImage(null);
  };

  return (
    <>
      <style>{`

        * {
          box-sizing: border-box;
        }

        body {
          margin: 0;
          background: #fafafa;
        }

        /* =========================
           APP
        ========================= */

        .saga-app {
          min-height: 100vh;
          background: #fafafa;
          color: #171717;
          font-family:
            -apple-system,
            BlinkMacSystemFont,
            "Segoe UI",
            Roboto,
            Helvetica,
            Arial,
            sans-serif;
        }

        /* =========================
           TOP NAVBAR
        ========================= */

        .saga-navbar {
          height: 60px;
          background: white;
          border-bottom: 1px solid #dbdbdb;

          position: sticky;
          top: 0;
          z-index: 100;

          display: flex;
          align-items: center;
          justify-content: center;
        }

        .navbar-inner {
          width: 100%;
          max-width: 1100px;

          display: flex;
          align-items: center;
          justify-content: space-between;

          padding: 0 20px;
        }

        .saga-logo {
          font-family: Georgia, serif;
          font-size: 27px;
          font-weight: 700;
          letter-spacing: -1px;
        }

        .navbar-actions {
          display: flex;
          align-items: center;
          gap: 20px;
        }

        .nav-icon {
          border: none;
          background: none;
          font-size: 24px;
          cursor: pointer;
        }

        .profile-avatar {
          width: 32px;
          height: 32px;
          border-radius: 50%;

          display: flex;
          align-items: center;
          justify-content: center;

          background: #171717;
          color: white;
          font-size: 13px;
          font-weight: 700;
        }

        /* =========================
           MAIN
        ========================= */

        .saga-main {
          width: 100%;
          max-width: 630px;
          margin: 0 auto;
          padding: 25px 0 80px;
        }

        /* =========================
           STORIES
        ========================= */

        .stories {
          background: white;
          border: 1px solid #dbdbdb;
          border-radius: 8px;

          padding: 16px;

          display: flex;
          gap: 18px;

          overflow-x: auto;
          scrollbar-width: none;

          margin-bottom: 24px;
        }

        .stories::-webkit-scrollbar {
          display: none;
        }

        .story {
          flex: 0 0 auto;
          text-align: center;
          cursor: pointer;
        }

        .story-ring {
          width: 66px;
          height: 66px;
          border-radius: 50%;

          padding: 3px;

          background:
            linear-gradient(
              135deg,
              #f9ce34,
              #ee2a7b,
              #6228d7
            );

          display: flex;
          align-items: center;
          justify-content: center;
        }

        .story-avatar {
          width: 100%;
          height: 100%;
          border-radius: 50%;

          background: #e5e5e5;
          border: 3px solid white;

          display: flex;
          align-items: center;
          justify-content: center;

          font-size: 22px;
        }

        .story-name {
          margin-top: 6px;
          font-size: 12px;
          color: #333;

          max-width: 66px;
          overflow: hidden;
          white-space: nowrap;
          text-overflow: ellipsis;
        }

        /* =========================
           CREATE POST
        ========================= */

        .create-post {
          background: white;
          border: 1px solid #dbdbdb;
          border-radius: 8px;
          margin-bottom: 24px;
          overflow: hidden;
        }

        .create-header {
          padding: 14px 16px;

          display: flex;
          align-items: center;
          gap: 12px;

          border-bottom: 1px solid #efefef;
        }

        .create-avatar {
          width: 38px;
          height: 38px;
          border-radius: 50%;

          background: #171717;
          color: white;

          display: flex;
          align-items: center;
          justify-content: center;

          font-weight: 700;
          font-size: 14px;
        }

        .create-title {
          font-size: 14px;
          font-weight: 600;
        }

        .create-subtitle {
          font-size: 12px;
          color: #8e8e8e;
          margin-top: 2px;
        }

        .create-body {
          padding: 16px;
        }

        /* Upload */

        .upload-area {
          min-height: 180px;

          border: 1px dashed #c7c7c7;
          border-radius: 8px;

          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;

          cursor: pointer;
          overflow: hidden;
          position: relative;

          background: #fafafa;
        }

        .upload-icon {
          font-size: 35px;
          margin-bottom: 8px;
        }

        .upload-text {
          font-size: 14px;
          font-weight: 600;
        }

        .upload-hint {
          margin-top: 5px;
          color: #8e8e8e;
          font-size: 12px;
        }

        .preview-container {
          position: absolute;
          inset: 0;
        }

        .preview-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .remove-image {
          position: absolute;
          top: 10px;
          right: 10px;

          width: 30px;
          height: 30px;

          border: none;
          border-radius: 50%;

          background: rgba(0, 0, 0, 0.75);
          color: white;

          cursor: pointer;
        }

        .caption-input {
          width: 100%;
          border: none;
          outline: none;
          resize: none;

          margin-top: 12px;

          font-family: inherit;
          font-size: 14px;

          padding: 10px 0;
        }

        .caption-count {
          text-align: right;
          color: #8e8e8e;
          font-size: 11px;
        }

        .create-footer {
          padding: 12px 16px;

          border-top: 1px solid #efefef;

          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .visibility {
          border: none;
          background: none;
          cursor: pointer;

          font-size: 13px;
          color: #555;
        }

        .publish-btn {
          border: none;
          background: #0095f6;
          color: white;

          padding: 8px 18px;

          border-radius: 6px;

          font-weight: 600;
          font-size: 13px;

          cursor: pointer;
        }

        .publish-btn:disabled {
          opacity: 0.4;
          cursor: not-allowed;
        }

        /* =========================
           POST
        ========================= */

        .post {
          background: white;
          border: 1px solid #dbdbdb;
          border-radius: 8px;

          margin-bottom: 24px;

          overflow: hidden;
        }

        /* Post Header */

        .post-header {
          height: 60px;

          padding: 8px 14px;

          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .post-user {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .post-avatar {
          width: 36px;
          height: 36px;

          border-radius: 50%;

          background: #171717;
          color: white;

          display: flex;
          align-items: center;
          justify-content: center;

          font-size: 12px;
          font-weight: 700;
        }

        .post-username {
          font-size: 14px;
          font-weight: 600;
        }

        .post-location {
          font-size: 11px;
          color: #737373;
          margin-top: 2px;
        }

        .more-btn {
          border: none;
          background: none;
          font-size: 20px;
          cursor: pointer;
        }

        /* Image */

        .post-image-container {
          width: 100%;
          aspect-ratio: 1 / 1;

          background: #eee;
        }

        .post-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        /* Actions */

        .post-actions {
          padding: 10px 14px 4px;

          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .left-actions {
          display: flex;
          gap: 16px;
        }

        .action-btn {
          border: none;
          background: none;

          padding: 0;

          font-size: 25px;
          cursor: pointer;

          line-height: 1;
        }

        .action-btn:hover {
          transform: scale(1.08);
        }

        .liked {
          color: #ed4956;
        }

        /* Content */

        .post-content {
          padding: 4px 14px 16px;
        }

        .likes {
          font-size: 13px;
          font-weight: 600;
          margin-bottom: 8px;
        }

        .caption {
          font-size: 14px;
          line-height: 1.45;
        }

        .caption strong {
          margin-right: 5px;
        }

        .post-time {
          margin-top: 10px;
          color: #8e8e8e;
          font-size: 10px;
          text-transform: uppercase;
        }

        /* =========================
           EMPTY STATE
        ========================= */

        .empty-state {
          background: white;
          border: 1px solid #dbdbdb;
          border-radius: 8px;

          padding: 70px 20px;
          text-align: center;
        }

        .empty-icon {
          font-size: 50px;
        }

        .empty-state h3 {
          margin: 15px 0 5px;
          font-size: 18px;
        }

        .empty-state p {
          margin: 0;
          color: #8e8e8e;
          font-size: 13px;
        }

        /* =========================
           MOBILE
        ========================= */

        @media (max-width: 650px) {

          .saga-main {
            padding-top: 10px;
          }

          .stories {
            border-left: none;
            border-right: none;
            border-radius: 0;
            margin-bottom: 10px;
          }

          .create-post,
          .post {
            border-left: none;
            border-right: none;
            border-radius: 0;
          }

          .saga-navbar {
            height: 55px;
          }

          .saga-logo {
            font-size: 24px;
          }

        }

      `}</style>

      <div className="saga-app">

        {/* =========================
            NAVBAR
        ========================= */}

        <nav className="saga-navbar">
          <div className="navbar-inner">

            <div className="saga-logo">
              Saga
            </div>

            <div className="navbar-actions">

              <button className="nav-icon">
                ♡
              </button>

              <button className="nav-icon">
                ✈
              </button>

              <div className="profile-avatar">
                A
              </div>

            </div>

          </div>
        </nav>

        {/* =========================
            MAIN FEED
        ========================= */}

        <main className="saga-main">

          {/* STORIES */}

          <section className="stories">

            <div className="story">

              <div className="story-ring">
                <div className="story-avatar">
                  +
                </div>
              </div>

              <div className="story-name">
                Your Saga
              </div>

            </div>

            {[
              ["🏰", "Fort"],
              ["🌄", "Journey"],
              ["⚔️", "Adventure"],
              ["📸", "Memories"],
              ["🌊", "Travel"],
              ["🔥", "Highlights"],
              ["🎯", "Goals"],
            ].map(([icon, name]) => (

              <div className="story" key={name}>

                <div className="story-ring">
                  <div className="story-avatar">
                    {icon}
                  </div>
                </div>

                <div className="story-name">
                  {name}
                </div>

              </div>

            ))}

          </section>

          {/* =========================
              CREATE POST
          ========================= */}

          <section className="create-post">

            <div className="create-header">

              <div className="create-avatar">
                A
              </div>

              <div>
                <div className="create-title">
                  Create a Saga
                </div>

                <div className="create-subtitle">
                  Share your moment
                </div>
              </div>

            </div>

            <div className="create-body">

              <label className="upload-area">

                {!preview ? (
                  <>
                    <div className="upload-icon">
                      📷
                    </div>

                    <div className="upload-text">
                      Add a photo
                    </div>

                    <div className="upload-hint">
                      PNG, JPG or WEBP · Max 5 MB
                    </div>
                  </>
                ) : (

                  <div className="preview-container">

                    <img
                      src={preview}
                      alt="Preview"
                      className="preview-image"
                    />

                    <button
                      className="remove-image"
                      type="button"
                      onClick={(e) => {
                        e.preventDefault();
                        handleRemoveImage();
                      }}
                    >
                      ✕
                    </button>

                  </div>

                )}

                <input
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  onChange={handleImageChange}
                  hidden
                />

              </label>

              <textarea
                className="caption-input"
                rows="2"
                maxLength="300"
                placeholder="Write a caption..."
                value={caption}
                onChange={(e) =>
                  setCaption(e.target.value)
                }
              />

              <div className="caption-count">
                {caption.length}/300
              </div>

            </div>

            <div className="create-footer">

              <button
                className="visibility"
                type="button"
                onClick={() =>
                  setIsPublic((value) => !value)
                }
              >
                {isPublic
                  ? "🌎 Public"
                  : "🔒 Private"}
              </button>

              <button
                className="publish-btn"
                disabled={!image}
                onClick={handlePost}
              >
                Share
              </button>

            </div>

          </section>

          {/* =========================
              FEED
          ========================= */}

          {posts.length === 0 ? (

            <div className="empty-state">

              <div className="empty-icon">
                🏰
              </div>

              <h3>
                Start your Saga
              </h3>

              <p>
                Share your first moment with the community.
              </p>

            </div>

          ) : (

            posts.map((post) => {

              const isLiked =
                likedPosts.includes(post.id);

              return (

                <article
                  className="post"
                  key={post.id}
                >

                  {/* Header */}

                  <div className="post-header">

                    <div className="post-user">

                      <div className="post-avatar">
                        A
                      </div>

                      <div>

                        <div className="post-username">
                          abhiraj
                        </div>

                        <div className="post-location">
                          Fort Saga
                        </div>

                      </div>

                    </div>

                    <button className="more-btn">
                      •••
                    </button>

                  </div>

                  {/* Image */}

                  <div className="post-image-container">

                    <img
                      src={post.image}
                      alt={post.caption || "Saga"}
                      className="post-image"
                    />

                  </div>

                  {/* Actions */}

                  <div className="post-actions">

                    <div className="left-actions">

                      <button
                        className={`action-btn ${
                          isLiked ? "liked" : ""
                        }`}
                        onClick={() =>
                          toggleLike(post.id)
                        }
                      >
                        {isLiked ? "♥" : "♡"}
                      </button>

                      <button className="action-btn">
                        ♡
                      </button>

                      <button className="action-btn">
                        ✈
                      </button>

                    </div>

                    <button className="action-btn">
                      ♧
                    </button>

                  </div>

                  {/* Content */}

                  <div className="post-content">

                    <div className="likes">
                      {isLiked ? "1 like" : "0 likes"}
                    </div>

                    {post.caption && (

                      <div className="caption">

                        <strong>
                          abhiraj
                        </strong>

                        {post.caption}

                      </div>

                    )}

                    <div className="post-time">
                      Just now
                    </div>

                  </div>

                </article>

              );

            })

          )}

        </main>

      </div>
    </>
  );
}

export default SagaFeed;