import React, { useEffect, useState, useRef } from 'react';
import userConversation from '../../Zustans/useConversation';
import { useAuth } from '../../context/AuthContext';
import { IoArrowBackSharp, IoSend, IoChevronDown } from 'react-icons/io5';
import { BsEmojiSmile, BsCheck2All, BsCheck2 } from 'react-icons/bs';
import axios from 'axios';
import { useSocketContext } from '../../context/SocketContext';
import notify from '../../assets/sound/notification.mp3';
import TypingIndicator from './TypingIndicator';
import EmojiPicker from './EmojiPicker';

const MessageContainer = ({ onBackUser }) => {
    const { messages, selectedConversation, setMessage, setSelectedConversation } = userConversation();
    const { socket, onlineUser } = useSocketContext();
    const { authUser } = useAuth();
    const [loading, setLoading] = useState(false);
    const [sending, setSending] = useState(false);
    const [sendData, setSnedData] = useState("");
    const [showEmoji, setShowEmoji] = useState(false);
    const [isTyping, setIsTyping] = useState(false);
    const [showScrollBtn, setShowScrollBtn] = useState(false);
    const lastMessageRef = useRef();
    const chatContainerRef = useRef();
    const typingTimeoutRef = useRef(null);

    const isUserOnline = selectedConversation && onlineUser.includes(selectedConversation._id);

    // Listen for new messages
    useEffect(() => {
        socket?.on("newMessage", (newMessage) => {
            const sound = new Audio(notify);
            sound.play();
            setMessage([...messages, newMessage]);
        });
        return () => socket?.off("newMessage");
    }, [socket, setMessage, messages]);

    // Listen for typing events
    useEffect(() => {
        socket?.on("typing", (data) => {
            if (data.senderId === selectedConversation?._id) {
                setIsTyping(true);
            }
        });
        socket?.on("stopTyping", (data) => {
            if (data.senderId === selectedConversation?._id) {
                setIsTyping(false);
            }
        });
        return () => {
            socket?.off("typing");
            socket?.off("stopTyping");
        };
    }, [socket, selectedConversation]);

    // Scroll to bottom
    useEffect(() => {
        setTimeout(() => {
            lastMessageRef?.current?.scrollIntoView({ behavior: "smooth" });
        }, 100);
    }, [messages]);

    // Fetch messages
    useEffect(() => {
        const getMessages = async () => {
            setLoading(true);
            try {
                const get = await axios.get(`/api/message/${selectedConversation?._id}`);
                const data = await get.data;
                if (data.success === false) {
                    setLoading(false);
                    return;
                }
                setLoading(false);
                setMessage(data);
            } catch (error) {
                setLoading(false);
            }
        };
        if (selectedConversation?._id) getMessages();
    }, [selectedConversation?._id, setMessage]);

    // Handle scroll position to show/hide scroll button
    const handleScroll = () => {
        if (chatContainerRef.current) {
            const { scrollTop, scrollHeight, clientHeight } = chatContainerRef.current;
            setShowScrollBtn(scrollHeight - scrollTop - clientHeight > 100);
        }
    };

    const scrollToBottom = () => {
        lastMessageRef?.current?.scrollIntoView({ behavior: "smooth" });
    };

    // Handle typing events
    const handleTyping = (e) => {
        setSnedData(e.target.value);

        if (socket && selectedConversation) {
            socket.emit("typing", {
                senderId: authUser._id,
                reciverId: selectedConversation._id,
            });

            // Clear existing timeout
            if (typingTimeoutRef.current) {
                clearTimeout(typingTimeoutRef.current);
            }

            // Stop typing after 2 seconds
            typingTimeoutRef.current = setTimeout(() => {
                socket.emit("stopTyping", {
                    senderId: authUser._id,
                    reciverId: selectedConversation._id,
                });
            }, 2000);
        }
    };

    // Send message
    const handelSubmit = async (e) => {
        e.preventDefault();
        if (!sendData.trim()) return;

        setSending(true);
        // Stop typing
        if (socket && selectedConversation) {
            socket.emit("stopTyping", {
                senderId: authUser._id,
                reciverId: selectedConversation._id,
            });
        }

        try {
            const res = await axios.post(`/api/message/send/${selectedConversation?._id}`, { messages: sendData });
            const data = await res.data;
            if (data.success === false) {
                setSending(false);
                return;
            }
            setSending(false);
            setSnedData('');
            setMessage([...messages, data]);
        } catch (error) {
            setSending(false);
        }
    };

    // Emoji selection
    const handleEmojiSelect = (emoji) => {
        setSnedData(prev => prev + emoji);
    };

    // Group messages by date
    const getDateLabel = (dateStr) => {
        const date = new Date(dateStr);
        const today = new Date();
        const yesterday = new Date(today);
        yesterday.setDate(yesterday.getDate() - 1);

        if (date.toDateString() === today.toDateString()) return 'Today';
        if (date.toDateString() === yesterday.toDateString()) return 'Yesterday';
        return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
    };

    const getTimeLabel = (dateStr) => {
        return new Date(dateStr).toLocaleTimeString('en-IN', {
            hour: 'numeric',
            minute: 'numeric',
            hour12: true,
        });
    };

    // Check if we should show a date separator
    const shouldShowDate = (currentMsg, prevMsg) => {
        if (!prevMsg) return true;
        const currentDate = new Date(currentMsg.createdAt).toDateString();
        const prevDate = new Date(prevMsg.createdAt).toDateString();
        return currentDate !== prevDate;
    };

    return (
        <div style={{
            display: 'flex',
            flexDirection: 'column',
            height: '100%',
            backgroundColor: 'var(--wa-bg-chat)',
        }}>
            {selectedConversation === null ? (
                /* Welcome Screen */
                <div style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    height: '100%',
                    backgroundColor: 'var(--wa-bg-panel)',
                    borderBottom: '6px solid var(--wa-green)',
                    textAlign: 'center',
                    padding: '40px',
                }}>
                    <div style={{
                        width: '250px',
                        height: '250px',
                        borderRadius: '50%',
                        background: 'linear-gradient(135deg, rgba(0,168,132,0.1), rgba(0,168,132,0.05))',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        marginBottom: '28px',
                    }}>
                        <span style={{ fontSize: '100px' }}>💬</span>
                    </div>
                    <h1 style={{
                        fontSize: '32px',
                        fontWeight: '300',
                        color: 'var(--wa-text-primary)',
                        marginBottom: '12px',
                        letterSpacing: '-0.5px',
                    }}>
                        Chattrix Web
                    </h1>
                    <p style={{
                        fontSize: '14px',
                        color: 'var(--wa-text-secondary)',
                        lineHeight: '1.6',
                        maxWidth: '460px',
                    }}>
                        Send and receive messages instantly. Keep your conversations 
                        going with friends and family, all in one place.
                    </p>
                    <div style={{
                        marginTop: '40px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        padding: '10px 20px',
                        borderRadius: '8px',
                        backgroundColor: 'rgba(0,0,0,0.1)',
                    }}>
                        <span style={{ fontSize: '14px' }}>🔒</span>
                        <span style={{ fontSize: '13px', color: 'var(--wa-text-secondary)' }}>
                            End-to-end encrypted
                        </span>
                    </div>
                </div>
            ) : (
                <>
                    {/* Chat Header */}
                    <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '10px 16px',
                        backgroundColor: 'var(--wa-bg-header)',
                        height: 'var(--wa-header-height)',
                        flexShrink: 0,
                        zIndex: 10,
                    }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flex: 1, minWidth: 0 }}>
                            {/* Back button (mobile) */}
                            <button
                                onClick={() => onBackUser(true)}
                                className="md:hidden"
                                style={{
                                    background: 'none',
                                    border: 'none',
                                    color: 'var(--wa-text-secondary)',
                                    cursor: 'pointer',
                                    padding: '4px',
                                    fontSize: '22px',
                                    display: 'flex',
                                    alignItems: 'center',
                                }}
                            >
                                <IoArrowBackSharp />
                            </button>

                            {/* User info */}
                            <img
                                src={selectedConversation?.profilepic}
                                alt={selectedConversation?.username}
                                style={{
                                    width: '40px',
                                    height: '40px',
                                    borderRadius: '50%',
                                    objectFit: 'cover',
                                    cursor: 'pointer',
                                    flexShrink: 0,
                                }}
                            />
                            <div style={{ minWidth: 0 }}>
                                <h3 style={{
                                    fontSize: '16px',
                                    fontWeight: '500',
                                    color: 'var(--wa-text-primary)',
                                    whiteSpace: 'nowrap',
                                    overflow: 'hidden',
                                    textOverflow: 'ellipsis',
                                }}>
                                    {selectedConversation?.username}
                                </h3>
                                <p style={{
                                    fontSize: '13px',
                                    color: 'var(--wa-text-secondary)',
                                    margin: 0,
                                }}>
                                    {isTyping ? (
                                        <span style={{ color: 'var(--wa-green)' }}>typing...</span>
                                    ) : isUserOnline ? (
                                        'online'
                                    ) : (
                                        'offline'
                                    )}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Messages Area */}
                    <div
                        ref={chatContainerRef}
                        onScroll={handleScroll}
                        className="chat-wallpaper"
                        style={{
                            flex: 1,
                            overflowY: 'auto',
                            overflowX: 'hidden',
                            padding: '8px 44px 8px 63px',
                            position: 'relative',
                        }}
                    >
                        {loading ? (
                            <div style={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                height: '100%',
                            }}>
                                <div className="wa-spinner"></div>
                            </div>
                        ) : messages?.length === 0 ? (
                            <div style={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                height: '100%',
                            }}>
                                <div className="date-separator">
                                    <span style={{ 
                                        background: 'rgba(0,168,132,0.15)', 
                                        color: 'var(--wa-text-primary)',
                                        padding: '8px 16px',
                                        fontSize: '13px'
                                    }}>
                                        🔒 Messages are end-to-end encrypted. Start your conversation!
                                    </span>
                                </div>
                            </div>
                        ) : (
                            messages?.map((message, index) => {
                                const isSent = message.senderId === authUser._id;
                                const prevMessage = index > 0 ? messages[index - 1] : null;
                                const showDate = shouldShowDate(message, prevMessage);

                                return (
                                    <React.Fragment key={message?._id || index}>
                                        {/* Date Separator */}
                                        {showDate && (
                                            <div className="date-separator">
                                                <span>{getDateLabel(message.createdAt)}</span>
                                            </div>
                                        )}

                                        {/* Message Bubble */}
                                        <div
                                            ref={index === messages.length - 1 ? lastMessageRef : null}
                                            style={{
                                                display: 'flex',
                                                justifyContent: isSent ? 'flex-end' : 'flex-start',
                                                marginBottom: '2px',
                                                paddingLeft: isSent ? '30%' : '0',
                                                paddingRight: isSent ? '0' : '30%',
                                            }}
                                        >
                                            <div className={`msg-bubble ${isSent ? 'msg-out' : 'msg-in'}`}>
                                                <span>{message?.message}</span>
                                                <span className="msg-time">
                                                    {getTimeLabel(message?.createdAt)}
                                                    {isSent && (
                                                        <BsCheck2All
                                                            size={16}
                                                            style={{ color: 'var(--wa-blue-check)', marginLeft: '2px' }}
                                                        />
                                                    )}
                                                </span>
                                            </div>
                                        </div>
                                    </React.Fragment>
                                );
                            })
                        )}

                        {/* Typing indicator */}
                        {isTyping && (
                            <div ref={lastMessageRef}>
                                <TypingIndicator />
                            </div>
                        )}
                    </div>

                    {/* Scroll to Bottom Button */}
                    {showScrollBtn && (
                        <button className="scroll-bottom-btn" onClick={scrollToBottom}>
                            <IoChevronDown />
                        </button>
                    )}

                    {/* Emoji Picker */}
                    {showEmoji && (
                        <div style={{ position: 'relative' }}>
                            <EmojiPicker
                                onEmojiSelect={handleEmojiSelect}
                                onClose={() => setShowEmoji(false)}
                            />
                        </div>
                    )}

                    {/* Message Input */}
                    <div style={{
                        padding: '5px 16px 10px',
                        backgroundColor: 'var(--wa-bg-header)',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        flexShrink: 0,
                    }}>
                        {/* Emoji button */}
                        <button
                            type="button"
                            onClick={() => setShowEmoji(!showEmoji)}
                            style={{
                                background: 'none',
                                border: 'none',
                                color: showEmoji ? 'var(--wa-green)' : 'var(--wa-text-secondary)',
                                cursor: 'pointer',
                                padding: '6px',
                                fontSize: '24px',
                                display: 'flex',
                                alignItems: 'center',
                                transition: 'color 0.2s',
                                flexShrink: 0,
                            }}
                        >
                            <BsEmojiSmile />
                        </button>

                        {/* Input */}
                        <form onSubmit={handelSubmit} style={{ flex: 1, display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <div style={{
                                flex: 1,
                                backgroundColor: 'var(--wa-bg-input)',
                                borderRadius: '8px',
                                display: 'flex',
                                alignItems: 'center',
                            }}>
                                <input
                                    value={sendData}
                                    onChange={handleTyping}
                                    type="text"
                                    placeholder="Type a message"
                                    className="wa-input"
                                    style={{
                                        backgroundColor: 'transparent',
                                        borderRadius: '8px',
                                        padding: '9px 12px',
                                        fontSize: '15px',
                                    }}
                                    onClick={() => setShowEmoji(false)}
                                />
                            </div>

                            {/* Send button */}
                            <button
                                type="submit"
                                disabled={!sendData.trim() || sending}
                                style={{
                                    background: 'none',
                                    border: 'none',
                                    color: sendData.trim() ? 'var(--wa-green)' : 'var(--wa-text-secondary)',
                                    cursor: sendData.trim() ? 'pointer' : 'default',
                                    padding: '6px',
                                    fontSize: '24px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    transition: 'all 0.2s',
                                    flexShrink: 0,
                                }}
                            >
                                {sending ? <div className="wa-spinner-sm"></div> : <IoSend />}
                            </button>
                        </form>
                    </div>
                </>
            )}
        </div>
    );
};

export default MessageContainer;