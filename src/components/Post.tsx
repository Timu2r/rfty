import type { PostType } from "../types";

function Post({ id, title, content }: PostType) {
  return (
    <div>
      <h1>{id}</h1>
      <h2>{title}</h2>
      <p>{content}</p>
    </div>
  );
}

export default Post;
