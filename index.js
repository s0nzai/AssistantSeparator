import { getContext } from '../../../extensions.js';

globalThis.interceptChat = async function(chat, contextSize, abort, type) {
    console.log('[Assistant Separator] running.')
    const context = getContext();

    if (!context.groupId) {
        return;
    }

    for (let i = chat.length - 1; i >= 0; i--) {
        const message = chat[i];

        if (!message.is_user && !message.is_system && message.name) {
            chat.splice(i, 0, {
                name: "Assistant Separator",
                mes: `${message.name}:`,
                is_user: true,
                is_system: false
            });
        }
    }
};
