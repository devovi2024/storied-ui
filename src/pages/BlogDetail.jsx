import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  usePost, 
  usePostComments, 
  useCreateComment,
  useToggleLikePost
} from '../hooks/useBlog';
import useAuthStore from '../store/useAuthStore';
import Loader from '../components/common/Loader';
import Skeleton from '../components/common/Skeleton';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import { FaHeart, FaRegHeart } from 'react-icons/fa';

const BlogDetail = () => {
  const { slug } = useParams();
  const { user } = useAuthStore();
  const [commentContent, setCommentContent] = useState('');
  const [localLiked, setLocalLiked] = useState(false);
  const [localLikeCount, setLocalLikeCount] = useState(0);

  const { data, isLoading, isError, refetch } = usePost(slug);
  const { data: commentsData, isLoading: commentsLoading } = usePostComments(slug);
  const { mutate: createComment, isPending } = useCreateComment();
  const { mutate: toggleLike, isPending: liking } = useToggleLikePost();

  const post = data?.post;
  const comments = commentsData?.comments || [];

  useEffect(() => {
    if (post) {
      setLocalLiked(post.likes?.includes(user?._id) || false);
      setLocalLikeCount(post.likes?.length || 0);
    }
  }, [post, user]);

  const isLiked = localLiked;
  const likeCount = localLikeCount;

  const handleSubmitComment = (e) => {
    e.preventDefault();
    if (!commentContent.trim()) return;
    createComment({ slug, content: commentContent });
    setCommentContent('');
  };

  const handleLikeToggle = () => {
    if (!user) {
      alert('Please login to like this post');
      return;
    }

    const previousLiked = isLiked;
    const previousCount = likeCount;

    setLocalLiked(!previousLiked);
    setLocalLikeCount(previousLiked ? previousCount - 1 : previousCount + 1);

    toggleLike(post._id, {
      onSuccess: (data) => {
        setLocalLiked(data.liked);
        setLocalLikeCount(data.likes);
      },
      onError: () => {
        setLocalLiked(previousLiked);
        setLocalLikeCount(previousCount);
        alert('Failed to toggle like. Please try again.');
      }
    });
  };

  if (isLoading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8">
        <Skeleton variant="image" height="300px" />
        <div className="mt-4 space-y-3">
          <Skeleton variant="title" width="80%" />
          <Skeleton width="60%" />
          <Skeleton width="40%" />
          <Skeleton count={5} />
        </div>
      </div>
    );
  }

  if (isError || !post) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold text-[#5C3317]">Post Not Found</h2>
        <p className="text-[#8B5A2B] mt-2">The post you're looking for doesn't exist.</p>
        <Link to="/posts" className="text-[#D2691E] hover:text-[#A0522D] mt-4 inline-block">
          ← Back to Blog
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <Link to="/posts" className="text-[#D2691E] hover:text-[#A0522D] mb-4 inline-block">
        ← Back to Blog
      </Link>

      <article>
        {post.featuredImage && (
          <img
            src={post.featuredImage}
            alt={post.title}
            className="w-full h-64 md:h-96 object-cover rounded-xl mb-6"
          />
        )}

        <div className="flex items-center gap-2 mb-4 flex-wrap">
          {post.category && (
            <Link
              to={`/categories/${post.category.slug}`}
              className="px-3 py-1 bg-[#D2691E] text-white text-sm rounded-full"
            >
              {post.category.name}
            </Link>
          )}
          {post.tags?.map((tag) => (
            <Link
              key={tag._id}
              to={`/tags/${tag.slug}`}
              className="px-3 py-1 bg-[#F5E6D3] text-[#5C3317] text-sm rounded-full"
            >
              #{tag.name}
            </Link>
          ))}
          {post.isFeatured && (
            <span className="px-3 py-1 bg-[#DAA520] text-white text-sm rounded-full">
              ⭐ Featured
            </span>
          )}
        </div>

        <h1 className="text-3xl md:text-4xl font-bold text-[#5C3317] mb-4">
          {post.title}
        </h1>

        <div className="flex items-center gap-4 text-sm text-[#8B5A2B] mb-6 flex-wrap">
          <span>By {post.author?.name || 'Unknown'}</span>
          <span>{new Date(post.createdAt).toLocaleDateString()}</span>
          <span>👁️ {post.views || 0} views</span>
          
          <button
            onClick={handleLikeToggle}
            disabled={liking}
            className={`flex items-center gap-1 transition-colors ${
              isLiked ? 'text-[#D2691E]' : 'text-[#8B5A2B] hover:text-[#D2691E]'
            }`}
          >
            {isLiked ? <FaHeart className="text-[#D2691E]" /> : <FaRegHeart />}
            <span>{likeCount}</span>
          </button>
          
          <span>💬 {post.commentsCount || 0} comments</span>
        </div>

        <div className="prose prose-lg max-w-none text-[#5C3317]">
          <div dangerouslySetInnerHTML={{ __html: post.content.replace(/\n/g, '<br/>') }} />
        </div>
      </article>

      <div className="mt-12 pt-8 border-t border-[#E8D5C4]">
        <h2 className="text-2xl font-bold text-[#5C3317] mb-6">
          Comments ({post.commentsCount || 0})
        </h2>

        {user ? (
          <form onSubmit={handleSubmitComment} className="mb-8">
            <div className="flex gap-3">
              <div className="flex-1">
                <Input
                  name="comment"
                  value={commentContent}
                  onChange={(e) => setCommentContent(e.target.value)}
                  placeholder="Write a comment..."
                  className="w-full"
                />
              </div>
              <Button
                type="submit"
                variant="primary"
                isLoading={isPending}
                disabled={!commentContent.trim()}
              >
                Post
              </Button>
            </div>
          </form>
        ) : (
          <div className="bg-[#F5E6D3] rounded-lg p-4 text-center mb-8">
            <p className="text-[#8B5A2B]">
              Please <Link to="/login" className="text-[#D2691E] hover:underline">login</Link> to leave a comment.
            </p>
          </div>
        )}

        {commentsLoading ? (
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-[#F5E6D3] rounded-lg p-4">
                <Skeleton width="30%" />
                <Skeleton width="60%" />
              </div>
            ))}
          </div>
        ) : comments.length === 0 ? (
          <div className="text-center py-8 text-[#8B5A2B]">
            No comments yet. Be the first to comment!
          </div>
        ) : (
          <div className="space-y-4">
            {comments.map((comment) => (
              <div key={comment._id} className="bg-[#F5E6D3] rounded-lg p-4">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-8 h-8 rounded-full bg-[#D2691E] flex items-center justify-center text-white font-bold text-sm">
                    {comment.author?.name?.charAt(0)?.toUpperCase() || 'U'}
                  </div>
                  <span className="font-semibold text-[#5C3317]">
                    {comment.author?.name || 'Unknown'}
                  </span>
                  <span className="text-sm text-[#8B5A2B]">
                    {new Date(comment.createdAt).toLocaleDateString()}
                  </span>
                </div>
                <p className="text-[#5C3317]">{comment.content}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default BlogDetail;