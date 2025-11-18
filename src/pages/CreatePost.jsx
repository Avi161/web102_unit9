import React, { useState } from 'react';
import { supabase } from '../client';
import { useNavigate } from 'react-router-dom';

const CreatePost = () => {
    const navigate = useNavigate();
    const [post, setPost] = useState({
        title: '',
        content: '',
        image_url: '',
        secret_key: '' // Optional stretch feature
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setPost(prev => ({ ...prev, [name]: value }));
    };

    const createPost = async (e) => {
        e.preventDefault();

        if (!post.title) {
            alert('Title is required!');
            return;
        }

        const { error } = await supabase
            .from('posts')
            .insert([
                {
                    title: post.title,
                    content: post.content,
                    image_url: post.image_url,
                    secret_key: post.secret_key,
                    upvotes_count: 0
                }
            ]);

        if (error) {
            console.error('Error creating post:', error);
            alert('Error creating post');
        } else {
            navigate('/');
        }
    };

    return (
        <div className="create-post-container">
            <h2>Create a New Post</h2>
            <form onSubmit={createPost} className="create-post-form">
                <div className="form-group">
                    <label htmlFor="title">Title</label>
                    <input
                        type="text"
                        id="title"
                        name="title"
                        value={post.title}
                        onChange={handleChange}
                        placeholder="Enter post title"
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="content">Content (Optional)</label>
                    <textarea
                        id="content"
                        name="content"
                        value={post.content}
                        onChange={handleChange}
                        placeholder="Share your thoughts..."
                        rows="5"
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="image_url">Image URL (Optional)</label>
                    <input
                        type="text"
                        id="image_url"
                        name="image_url"
                        value={post.image_url}
                        onChange={handleChange}
                        placeholder="https://example.com/image.jpg"
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="secret_key">Secret Key (Optional)</label>
                    <input
                        type="password"
                        id="secret_key"
                        name="secret_key"
                        value={post.secret_key}
                        onChange={handleChange}
                        placeholder="Enter a key to edit/delete later"
                    />
                    <small>Keep this safe! You'll need it to update or delete this post.</small>
                </div>

                <button type="submit" className="submit-btn">Create Post</button>
            </form>
        </div>
    );
};

export default CreatePost;
