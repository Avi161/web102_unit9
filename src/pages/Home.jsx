import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../client';
import { ThumbsUp, MessageCircle, Clock } from 'lucide-react';

const Home = () => {
    const [posts, setPosts] = useState([]);
    const [orderBy, setOrderBy] = useState('created_at');
    const [searchQuery, setSearchQuery] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchPosts();
    }, [orderBy, searchQuery]);

    const fetchPosts = async () => {
        setLoading(true);
        let query = supabase
            .from('posts')
            .select('*')
            .order(orderBy, { ascending: false });

        if (searchQuery) {
            query = query.ilike('title', `%${searchQuery}%`);
        }

        const { data, error } = await query;

        if (error) {
            console.error('Error fetching posts:', error);
        } else {
            setPosts(data);
        }
        setLoading(false);
    };

    const handleSearch = (e) => {
        setSearchQuery(e.target.value);
    };

    return (
        <div className="home-container">
            <div className="filters">
                <div className="sort-buttons">
                    <span>Sort by:</span>
                    <button
                        className={orderBy === 'created_at' ? 'active' : ''}
                        onClick={() => setOrderBy('created_at')}
                    >
                        Newest
                    </button>
                    <button
                        className={orderBy === 'upvotes_count' ? 'active' : ''}
                        onClick={() => setOrderBy('upvotes_count')}
                    >
                        Most Popular
                    </button>
                </div>
                <input
                    type="text"
                    placeholder="Search posts..."
                    value={searchQuery}
                    onChange={handleSearch}
                    className="search-input"
                />
            </div>

            {loading ? (
                <div className="loading">Loading posts...</div>
            ) : (
                <div className="posts-grid">
                    {posts && posts.length > 0 ? (
                        posts.map((post) => (
                            <Link to={`/post/${post.id}`} key={post.id} className="post-card">
                                <div className="post-header">
                                    <span className="post-time">
                                        <Clock size={14} /> {new Date(post.created_at).toLocaleDateString()}
                                    </span>
                                </div>
                                <h3 className="post-title">{post.title}</h3>
                                <div className="post-footer">
                                    <span className="upvotes">
                                        <ThumbsUp size={16} /> {post.upvotes_count || 0} upvotes
                                    </span>
                                </div>
                            </Link>
                        ))
                    ) : (
                        <div className="no-posts">No posts found. Be the first to share!</div>
                    )}
                </div>
            )}
        </div>
    );
};

export default Home;
