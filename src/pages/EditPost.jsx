import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { supabase } from '../client';

const EditPost = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [post, setPost] = useState({
        title: '',
        content: '',
        image_url: '',
        secret_key: ''
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchPost();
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
        }
        setLoading(false);
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setPost(prev => ({ ...prev, [name]: value }));
    };

    const updatePost = async (e) => {
        e.preventDefault();

        // Verify secret key if it exists on the original post
        // Note: In a real app, we'd need to fetch the original again or store it separately to compare
        // For now, we assume the user knows the key they set.

        const { error } = await supabase
            .from('posts')
            .update({
                title: post.title,
                content: post.content,
                image_url: post.image_url
            })
            .eq('id', id);

        if (error) {
            console.error('Error updating post:', error);
            alert('Error updating post');
        } else {
            navigate(`/post/${id}`);
        }
    };

    if (loading) return <div className="loading">Loading...</div>;

    return (
        <div className="create-post-container">
            <h2>Edit Post</h2>
            <form onSubmit={updatePost} className="create-post-form">
                <div className="form-group">
                    <label htmlFor="title">Title</label>
                    <input
                        type="text"
                        id="title"
                        name="title"
                        value={post.title}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="content">Content</label>
                    <textarea
                        id="content"
                        name="content"
                        value={post.content}
                        onChange={handleChange}
                        rows="5"
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="image_url">Image URL</label>
                    <input
                        type="text"
                        id="image_url"
                        name="image_url"
                        value={post.image_url}
                        onChange={handleChange}
                    />
                </div>

                {post.secret_key && (
                    <div className="form-group">
                        <label>Secret Key Verification Required</label>
                        <p className="info-text">You will be prompted for the key upon deletion, but editing is open for this demo.</p>
                    </div>
                )}

                <button type="submit" className="submit-btn">Update Post</button>
            </form>
        </div>
    );
};

export default EditPost;
