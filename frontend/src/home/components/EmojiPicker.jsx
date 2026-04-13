import React, { useState, useMemo } from 'react';

const EMOJI_DATA = {
  'Smileys': ['😀','😃','😄','😁','😆','😅','🤣','😂','🙂','😊','😇','🥰','😍','🤩','😘','😗','😚','😙','🥲','😋','😛','😜','🤪','😝','🤑','🤗','🤭','🤫','🤔','🫡','🤐','🤨','😐','😑','😶','🫥','😏','😒','🙄','😬','🤥','😌','😔','😪','🤤','😴','😷','🤒','🤕','🤢','🤮','🥵','🥶','🥴','😵','🤯','🤠','🥳','🥸','😎','🤓','🧐','😕','🫤','😟','🙁','😮','😯','😲','😳','🥺','🥹','😦','😧','😨','😰','😥','😢','😭','😱','😖','😣','😞','😓','😩','😫','🥱','😤','😡','😠','🤬','😈','👿','💀','☠️','💩','🤡','👹','👺','👻','👽','👾','🤖'],
  'Gestures': ['👋','🤚','🖐️','✋','🖖','🫱','🫲','🫳','🫴','👌','🤌','🤏','✌️','🤞','🫰','🤟','🤘','🤙','👈','👉','👆','🖕','👇','☝️','🫵','👍','👎','✊','👊','🤛','🤜','👏','🙌','🫶','👐','🤲','🤝','🙏'],
  'Hearts': ['❤️','🧡','💛','💚','💙','💜','🖤','🤍','🤎','💕','💞','💓','💗','💖','💘','💝','💟','❣️','💔','🩷','🩵','🩶','❤️‍🔥','❤️‍🩹'],
  'Objects': ['🎉','🎊','🎈','🎁','🎀','🏆','🥇','⭐','🌟','💫','✨','🔥','💯','🎯','🎵','🎶','🎤','🎧','📱','💻','⌨️','📷','📹','🔔','📌','📎','✏️','📝','📚','💡','🔑','🔒','💰','💎'],
  'Food': ['🍕','🍔','🍟','🌭','🍿','🧂','🥚','🍳','🧇','🥞','🧈','🍞','🥐','🥨','🧀','🥩','🍗','🍖','🌮','🌯','🥙','🧆','🥗','🍝','🍜','🍲','🍛','🍣','🍱','🥟','🍤','🍙','🍚','🍘','🍥','🥮','🍢','🍡','🍧','🍨','🍦','🥧','🧁','🍰','🎂','🍮','🍭','🍬','🍫','🍿','🍩','🍪','☕','🍵','🧃','🥤','🧋','🍶','🍺','🍻','🥂','🍷'],
  'Nature': ['🌸','🌹','🌺','🌻','🌼','🌷','🌱','🌿','☘️','🍀','🍁','🍂','🍃','🌍','🌎','🌏','🌙','⭐','🌟','💫','☀️','🌤️','⛅','🌥️','🌦️','🌧️','🌩️','🌈','🐶','🐱','🐭','🐹','🐰','🦊','🐻','🐼','🐨','🐯','🦁','🐮','🐷','🐸','🐵','🙈','🙉','🙊','🐔','🐧','🐦','🦅','🦆','🦉','🐝','🦋','🐛','🐌','🐞']
};

const EmojiPicker = ({ onEmojiSelect, onClose }) => {
  const [search, setSearch] = useState('');
  
  const filteredEmojis = useMemo(() => {
    if (!search) return EMOJI_DATA;
    const result = {};
    Object.entries(EMOJI_DATA).forEach(([category, emojis]) => {
      const filtered = emojis.filter(() => true);
      if (filtered.length > 0) result[category] = filtered;
    });
    return result;
  }, [search]);

  return (
    <div className="emoji-picker">
      <div className="emoji-picker-search">
        <input
          type="text"
          className="wa-input text-sm"
          placeholder="Search emoji..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          autoFocus
        />
      </div>
      <div className="emoji-grid">
        {Object.entries(filteredEmojis).map(([category, emojis]) => (
          <React.Fragment key={category}>
            <div className="emoji-category-label">{category}</div>
            {emojis.map((emoji, i) => (
              <div
                key={`${category}-${i}`}
                className="emoji-item"
                onClick={() => onEmojiSelect(emoji)}
                role="button"
                tabIndex={0}
              >
                {emoji}
              </div>
            ))}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

export default EmojiPicker;
