import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { supabase } from '../client';
import { ThumbsUp, MessageCircle, Edit, Trash2, Send } from 'lucide-react';

const PostDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [post, setPost] = useState(null);
    const [comments, setComments] = useState([]);
    const [newComment, setNewComment] = useState('');
    const [loading, setLoading] = useState(true);
    const [upvotes, setUpvotes] = useState(0);

    useEffect(() => {
        fetchPost();
        fetchComments();
    }, [id]);

    const fetchPost = async () => {
        const { data, error } = await supabase
            .from('posts')
            .select('*')
            .eq('id', id)
            .single();

        if (error) {
            console.error('Error fetching post:', error);
            navigate('/');
        } else {
            setPost(data);
            setUpvotes(data.upvotes_count);
        }
        setLoading(false);
    };

    const fetchComments = async () => {
        const { data, error } = await supabase
            .from('comments')
            .select('*')
            .eq('post_id', id)
            .order('created_at', { ascending: true });

        if (error) {
            console.error('Error fetching comments:', error);
        } else {
            setComments(data);
        }
    };

    const handleUpvote = async () => {
        const newCount = upvotes + 1;
        setUpvotes(newCount);

        await supabase
            .from('posts')
            .update({ upvotes_count: newCount })
            .eq('id', id);
    };

    const handleDelete = async () => {
        const secretKey = prompt('Enter the secret key to delete this post (if you set one):');

        // In a real app, we'd verify the key on the server or check against the stored hash.
        // Here we'll just check if the stored key matches the input if it exists.
        if (post.secret_key && post.secret_key !== secretKey) {
            alert('Incorrect secret key!');
            return;
        }

        if (window.confirm('Are you sure you want to delete this post?')) {
            await supabase.from('posts').delete().eq('id', id);
            navigate('/');
        }
    };

    const handleCommentSubmit = async (e) => {
        e.preventDefault();
        if (!newComment.trim()) return;

        const { error } = await supabase
            .from('comments')
            .insert([
                { post_id: id, content: newComment }
            ]);

        if (error) {
            console.error('Error adding comment:', error);
        } else {
            setNewComment('');
            fetchComments();
        }
    };

    if (loading) return <div className="loading">Loading...</div>;
    if (!post) return <div className="error">Post not found</div>;

    return (
        <div className="post-detail-container">
            <div className="post-content">
                <div className="post-meta">
                    <span>Posted on {new Date(post.created_at).toLocaleDateString()}</span>
                    <div className="post-actions">
                        <Link to={`/edit/${id}`} className="action-btn edit-btn">
                            <Edit size={18} />
                        </Link>
                        <button onClick={handleDelete} className="action-btn delete-btn">
                            <Trash2 size={18} />
                        </button>
                    </div>
                </div>

                <h1 className="detail-title">{post.title}</h1>

                {post.image_url && (
                    <img src={post.image_url} alt={post.title} className="detail-image" />
                )}

                <p className="detail-text">{post.content}</p>

                <div className="detail-footer">
                    <button onClick={handleUpvote} className="upvote-btn">
                        <ThumbsUp size={20} /> {upvotes} Upvotes
                    </button>
                </div>
            </div>

            <div className="comments-section">
                <h3>Comments ({comments.length})</h3>

                <div className="comments-list">
                    {comments.map((comment) => (
                        <div key={comment.id} className="comment">
                            <p>{comment.content}</p>
                            <span className="comment-date">
                                {new Date(comment.created_at).toLocaleString()}
                            </span>
                        </div>
                    ))}
                </div>

                <form onSubmit={handleCommentSubmit} className="comment-form">
                    <input
                        type="text"
                        value={newComment}
                        onChange={(e) => setNewComment(e.target.value)}
                        placeholder="Leave a comment..."
                        className="comment-input"
                    />
                    <button type="submit" className="comment-submit">
                        <Send size={18} />
                    </button>
                </form>
            </div>
        </div>
    );
};

export default PostDetail;
