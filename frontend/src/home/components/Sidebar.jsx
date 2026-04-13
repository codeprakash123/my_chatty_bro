import React, { useEffect, useState } from 'react';
import { FaSearch } from 'react-icons/fa';
import { IoArrowBackSharp, IoChatbubbleEllipsesOutline } from 'react-icons/io5';
import { BiLogOut } from 'react-icons/bi';
import { HiOutlineDotsVertical } from 'react-icons/hi';
import axios from 'axios';
import { toast } from 'react-toastify';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import userConversation from '../../Zustans/useConversation';
import { useSocketContext } from '../../context/SocketContext';
import LogoutModal from './LogoutModal';
import ProfileDrawer from './ProfileDrawer';

const Sidebar = ({ onSelectUser }) => {
    const navigate = useNavigate();
    const { authUser, setAuthUser } = useAuth();
    const [searchInput, setSearchInput] = useState('');
    const [searchUser, setSearchuser] = useState([]);
    const [chatUser, setChatUser] = useState([]);
    const [loading, setLoading] = useState(false);
    const [selectedUserId, setSetSelectedUserId] = useState(null);
    const [newMessageUsers, setNewMessageUsers] = useState('');
    const [showLogoutModal, setShowLogoutModal] = useState(false);
    const [logoutLoading, setLogoutLoading] = useState(false);
    const [showProfile, setShowProfile] = useState(false);
    const [showMenu, setShowMenu] = useState(false);
    const [isSearchFocused, setIsSearchFocused] = useState(false);

    const { messages, setMessage, selectedConversation, setSelectedConversation } = userConversation();
    const { onlineUser, socket } = useSocketContext();

    const nowOnline = chatUser.map((user) => user._id);
    const isOnline = nowOnline.map(userId => onlineUser.includes(userId));

    useEffect(() => {
        socket?.on("newMessage", (newMessage) => {
            setNewMessageUsers(newMessage);
        });
        return () => socket?.off("newMessage");
    }, [socket, messages]);

    // Fetch chatters
    useEffect(() => {
        const chatUserHandler = async () => {
            setLoading(true);
            try {
                const chatters = await axios.get(`/api/user/currentchatters`);
                const data = chatters.data;
                if (data.success === false) {
                    setLoading(false);
                    return;
                }
                setLoading(false);
                setChatUser(data);
            } catch (error) {
                setLoading(false);
            }
        };
        chatUserHandler();
    }, []);

    // Search users
    const handelSearchSubmit = async (e) => {
        e.preventDefault();
        if (!searchInput.trim()) return;
        setLoading(true);
        try {
            const search = await axios.get(`/api/user/search?search=${searchInput}`);
            const data = search.data;
            if (data.success === false) {
                setLoading(false);
                return;
            }
            setLoading(false);
            if (data.length === 0) {
                toast.info("No users found");
            } else {
                setSearchuser(data);
            }
        } catch (error) {
            setLoading(false);
        }
    };

    // Select user
    const handelUserClick = (user) => {
        onSelectUser(user);
        setSelectedConversation(user);
        setSetSelectedUserId(user._id);
        setNewMessageUsers('');
    };

    // Back from search
    const handSearchback = () => {
        setSearchuser([]);
        setSearchInput('');
    };

    // Logout
    const handelLogOut = async () => {
        setLogoutLoading(true);
        try {
            const logout = await axios.post('/api/auth/logout');
            const data = logout.data;
            if (data?.success === false) {
                setLogoutLoading(false);
                return;
            }
            toast.info(data?.message || 'Logged out');
            localStorage.removeItem('chatapp');
            setAuthUser(null);
            setLogoutLoading(false);
            setShowLogoutModal(false);
            navigate('/login');
        } catch (error) {
            setLogoutLoading(false);
            toast.error('Logout failed');
        }
    };

    const getTimeString = () => {
        const now = new Date();
        return now.toLocaleTimeString('en-IN', { hour: 'numeric', minute: 'numeric', hour12: true });
    };

    const userList = searchUser.length > 0 ? searchUser : chatUser;
    const isSearchMode = searchUser.length > 0;

    return (
        <div style={{ display: 'flex', flexDirection: 'column', height: '100%', position: 'relative' }}>
            {/* Profile Drawer */}
            <ProfileDrawer
                user={authUser}
                isOpen={showProfile}
                onClose={() => setShowProfile(false)}
            />

            {/* Sidebar Header */}
            <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '10px 16px',
                backgroundColor: 'var(--wa-bg-header)',
                height: 'var(--wa-header-height)',
                flexShrink: 0,
            }}>
                <div
                    onClick={() => setShowProfile(true)}
                    style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '12px' }}
                >
                    <img
                        src={authUser?.profilepic}
                        alt="Profile"
                        style={{
                            width: '40px',
                            height: '40px',
                            borderRadius: '50%',
                            objectFit: 'cover',
                            transition: 'opacity 0.2s',
                        }}
                    />
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <button
                        title="New Chat"
                        style={{
                            background: 'none',
                            border: 'none',
                            color: 'var(--wa-text-secondary)',
                            cursor: 'pointer',
                            padding: '8px',
                            borderRadius: '50%',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            transition: 'background-color 0.2s',
                            fontSize: '20px',
                        }}
                        onClick={() => setIsSearchFocused(true)}
                        onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--wa-bg-hover)'}
                        onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                    >
                        <IoChatbubbleEllipsesOutline />
                    </button>
                    <div style={{ position: 'relative' }}>
                        <button
                            title="Menu"
                            style={{
                                background: 'none',
                                border: 'none',
                                color: 'var(--wa-text-secondary)',
                                cursor: 'pointer',
                                padding: '8px',
                                borderRadius: '50%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                transition: 'background-color 0.2s',
                                fontSize: '20px',
                            }}
                            onClick={() => setShowMenu(!showMenu)}
                            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--wa-bg-hover)'}
                            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                        >
                            <HiOutlineDotsVertical />
                        </button>
                        {/* Dropdown Menu */}
                        {showMenu && (
                            <>
                                <div
                                    style={{ position: 'fixed', inset: 0, zIndex: 20 }}
                                    onClick={() => setShowMenu(false)}
                                />
                                <div
                                    className="animate-scale-in"
                                    style={{
                                        position: 'absolute',
                                        top: '40px',
                                        right: 0,
                                        backgroundColor: 'var(--wa-bg-panel)',
                                        borderRadius: '6px',
                                        boxShadow: 'var(--wa-shadow-lg)',
                                        minWidth: '180px',
                                        zIndex: 30,
                                        overflow: 'hidden',
                                    }}
                                >
                                    <div
                                        onClick={() => { setShowProfile(true); setShowMenu(false); }}
                                        style={{
                                            padding: '12px 24px',
                                            cursor: 'pointer',
                                            fontSize: '14.5px',
                                            color: 'var(--wa-text-primary)',
                                            transition: 'background-color 0.15s',
                                        }}
                                        onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--wa-bg-hover)'}
                                        onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                                    >
                                        Profile
                                    </div>
                                    <div
                                        onClick={() => { setShowLogoutModal(true); setShowMenu(false); }}
                                        style={{
                                            padding: '12px 24px',
                                            cursor: 'pointer',
                                            fontSize: '14.5px',
                                            color: '#ea4335',
                                            transition: 'background-color 0.15s',
                                        }}
                                        onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--wa-bg-hover)'}
                                        onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                                    >
                                        Log out
                                    </div>
                                </div>
                            </>
                        )}
                    </div>
                </div>
            </div>

            {/* Search Bar */}
            <div style={{
                padding: '8px 12px',
                backgroundColor: 'var(--wa-bg-panel)',
                borderBottom: '1px solid var(--wa-border)',
            }}>
                <form onSubmit={handelSearchSubmit} style={{ position: 'relative' }}>
                    <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        backgroundColor: 'var(--wa-bg-input)',
                        borderRadius: '8px',
                        padding: '0 12px',
                        transition: 'all 0.2s',
                    }}>
                        {isSearchMode ? (
                            <button
                                type="button"
                                onClick={handSearchback}
                                style={{
                                    background: 'none',
                                    border: 'none',
                                    color: 'var(--wa-green)',
                                    cursor: 'pointer',
                                    display: 'flex',
                                    alignItems: 'center',
                                    padding: '4px',
                                    fontSize: '18px',
                                }}
                            >
                                <IoArrowBackSharp />
                            </button>
                        ) : (
                            <FaSearch style={{ color: 'var(--wa-text-secondary)', fontSize: '14px', flexShrink: 0 }} />
                        )}
                        <input
                            value={searchInput}
                            onChange={(e) => setSearchInput(e.target.value)}
                            type="text"
                            className="wa-input"
                            placeholder="Search or start new chat"
                            style={{
                                backgroundColor: 'transparent',
                                borderRadius: 0,
                                padding: '8px 12px',
                                fontSize: '14px',
                            }}
                            onFocus={() => setIsSearchFocused(true)}
                            onBlur={() => setIsSearchFocused(false)}
                        />
                    </div>
                </form>
            </div>

            {/* Chat List */}
            <div style={{ flex: 1, overflowY: 'auto', overflowX: 'hidden' }}>
                {loading ? (
                    <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        padding: '40px 0',
                    }}>
                        <div className="wa-spinner"></div>
                    </div>
                ) : userList.length === 0 ? (
                    /* Empty State */
                    <div style={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        padding: '60px 32px',
                        textAlign: 'center',
                    }}>
                        <div style={{
                            width: '72px',
                            height: '72px',
                            borderRadius: '50%',
                            background: 'linear-gradient(135deg, var(--wa-green), var(--wa-green-dark))',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '32px',
                            marginBottom: '20px',
                            opacity: 0.8,
                        }}>
                            💬
                        </div>
                        <h3 style={{
                            fontSize: '16px',
                            fontWeight: '500',
                            color: 'var(--wa-text-primary)',
                            marginBottom: '8px',
                        }}>
                            {isSearchMode ? 'No users found' : 'Start a conversation'}
                        </h3>
                        <p style={{
                            fontSize: '13px',
                            color: 'var(--wa-text-secondary)',
                            lineHeight: '1.5',
                        }}>
                            {isSearchMode
                                ? 'Try a different search term'
                                : 'Search for a username above to find people and start chatting'
                            }
                        </p>
                    </div>
                ) : (
                    /* User List */
                    userList.map((user, index) => {
                        const online = isOnline[index];
                        const isSelected = selectedUserId === user?._id;
                        const hasNewMessage = newMessageUsers.reciverId === authUser._id && newMessageUsers.senderId === user._id;

                        return (
                            <div
                                key={user._id}
                                onClick={() => handelUserClick(user)}
                                className="animate-fade-in"
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '14px',
                                    padding: '12px 16px',
                                    cursor: 'pointer',
                                    backgroundColor: isSelected ? 'var(--wa-bg-active)' : 'transparent',
                                    transition: 'background-color 0.15s',
                                    borderBottom: '1px solid rgba(134,150,160,0.08)',
                                }}
                                onMouseEnter={(e) => {
                                    if (!isSelected) e.currentTarget.style.backgroundColor = 'var(--wa-bg-hover)';
                                }}
                                onMouseLeave={(e) => {
                                    if (!isSelected) e.currentTarget.style.backgroundColor = 'transparent';
                                }}
                            >
                                {/* Avatar with online dot */}
                                <div style={{ position: 'relative', flexShrink: 0 }}>
                                    <img
                                        src={user.profilepic}
                                        alt={user.username}
                                        style={{
                                            width: '49px',
                                            height: '49px',
                                            borderRadius: '50%',
                                            objectFit: 'cover',
                                        }}
                                    />
                                    {online && <div className="online-dot" />}
                                </div>

                                {/* User info */}
                                <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: '2px' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <span style={{
                                            fontSize: '16px',
                                            fontWeight: '500',
                                            color: 'var(--wa-text-primary)',
                                            whiteSpace: 'nowrap',
                                            overflow: 'hidden',
                                            textOverflow: 'ellipsis',
                                        }}>
                                            {user.username}
                                        </span>
                                        <span style={{
                                            fontSize: '12px',
                                            color: hasNewMessage ? 'var(--wa-green)' : 'var(--wa-text-secondary)',
                                            flexShrink: 0,
                                            marginLeft: '8px',
                                        }}>
                                            {getTimeString()}
                                        </span>
                                    </div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <span style={{
                                            fontSize: '13.5px',
                                            color: 'var(--wa-text-secondary)',
                                            whiteSpace: 'nowrap',
                                            overflow: 'hidden',
                                            textOverflow: 'ellipsis',
                                        }}>
                                            {online ? '🟢 Online' : user.fullname || 'Hey there! I am using Chattrix'}
                                        </span>
                                        {hasNewMessage && (
                                            <div className="unread-badge" style={{ flexShrink: 0, marginLeft: '8px' }}>
                                                1
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        );
                    })
                )}
            </div>

            {/* Bottom Bar */}
            <div style={{
                padding: '10px 16px',
                borderTop: '1px solid var(--wa-border)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                backgroundColor: 'var(--wa-bg-panel)',
                flexShrink: 0,
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ fontSize: '12px', color: 'var(--wa-text-secondary)' }}>🔒</span>
                    <span style={{ fontSize: '12px', color: 'var(--wa-text-secondary)' }}>
                        End-to-end encrypted
                    </span>
                </div>
                <button
                    onClick={() => setShowLogoutModal(true)}
                    title="Logout"
                    style={{
                        background: 'none',
                        border: 'none',
                        color: 'var(--wa-text-secondary)',
                        cursor: 'pointer',
                        padding: '6px',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        transition: 'all 0.2s',
                        fontSize: '20px',
                    }}
                    onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = 'rgba(234,67,53,0.1)';
                        e.currentTarget.style.color = '#ea4335';
                    }}
                    onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = 'transparent';
                        e.currentTarget.style.color = 'var(--wa-text-secondary)';
                    }}
                >
                    <BiLogOut />
                </button>
            </div>

            {/* Logout Modal */}
            <LogoutModal
                isOpen={showLogoutModal}
                onClose={() => setShowLogoutModal(false)}
                onConfirm={handelLogOut}
                loading={logoutLoading}
            />
        </div>
    );
};

export default Sidebar;