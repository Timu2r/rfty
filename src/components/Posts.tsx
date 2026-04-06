import { useState } from "react";
import Post from "./Post";
import { usePosts } from "../hooks/usePosts";

function Posts() {
  const [limit, setLimit] = useState<number>(3);
  const { posts, loading, error, createPost, updatePost, deletePost } =
    usePosts(limit);

  if (loading) return <h2>Loading...</h2>;
  if (error) return <h2>{error}</h2>;

  return (
    <>
      <h2>Posts: {limit}</h2>

      <button onClick={() => setLimit(limit + 1)}>new posts</button>
      <button
        onClick={() =>
          createPost({ title: "New Post", content: "This is a new post." })
        }
      >
        Добавить мокнутый пост
      </button>
      <ul>
        {posts.map((post) => (
          <div>
            key={post.id}
            <Post id={post.id} title={post.title} content={post.content} />
            <button
              onClick={() =>
                updatePost(post.id, {
                  title: "Updated Post",
                  content: "This is an updated post.",
                })
              }
            >
              Update
            </button>
            <button onClick={() => deletePost(post.id)}>Delete</button>
          </div>
        ))}
      </ul>
    </>
  );
}

export default Posts;
