
 مسلسلات بناءً على طلبك)
const seriesList = {
    's1': { name: 'حلم اشرف', url: 'https://t.me/AshrafDreamChannel' },
    's2': { name: 'تحت الارض', url: 'https://t.me/yeralti_13' },
    's3': { name: 'انت من احب', url: 'https://t.me/svdigm_seni_11' },
    's4': { name: 'الخليفة', url: 'https://t.me/halef_11' },
    's5': { name: 'هذا البحر سيفيض', url: 'https://t.me/tascak_bu_duniz_11' },
    's6': { name: 'اسم المسلسل 6', url: 'رابط_القناة' },
    's7': { name: 'اسم المسلسل 7', url: 'رابط_القناة' },
    's8': { name: 'اسم المسلسل 8', url: 'رابط_القناة' },
    's9': { name: 'اسم المسلسل 9', url: 'رابط_القناة' },
    's10': { name: 'اسم المسلسل 10', url: 'رابط_القناة' },
    's11': { name: 'اسم المسلسل 11', url: 'رابط_القناة' },
    's12': { name: 'اسم المسلسل 12', url: 'رابط_القناة' },
    's13': { name: 'اسم المسلسل 13', url: 'رابط_القناة' },
    's14': { name: 'اسم المسلسل 14', url: 'رابط_القناة' },
    's15': { name: 'اسم المسلسل 15', url: 'رابط_القناة' },
    's16': { name: 'اسم المسلسل 16', url: 'رابط_القناة' },
    's17': { name: 'اسم المسلسل 17', url: 'رابط_القناة' },
    's18': { name: 'اسم المسلسل 18', url: 'رابط_القناة' },
    's19': { name: 'اسم المسلسل 19', url: 'رابط_القناة' },
    's20': { name: 'اسم المسلسل 20', url: 'رابط_القناة' },
    's21': { name: 'اسم المسلسل 21', url: 'رابط_القناة' },
    's22': { name: 'اسم المسلسل 22', url: 'رابط_القناة' },
    's23': { name: 'اسم المسلسل 23', url: 'رابط_القناة' },
    's24': { name: 'اسم المسلسل 24', url: 'رابط_القناة' },
    's25': { name: 'اسم المسلسل 25', url: 'رابط_القناة' }
};

const token = '8722192769:AAFJ94jcHuFkbb4fHrFuZmJtHewwJnhyBUY';
let lastUpdateId = 0;

async function startBot() {
    console.log("🚀 البوت يعمل الآن بالمسلسلات الـ 5 الجديدة وبسرعة عالية!");
    while (true) {
        try {
            const response = await fetch(`https://api.telegram.org/bot${token}/getUpdates?offset=${lastUpdateId + 1}&timeout=1`);
            const data = await response.json();

            if (data.ok && data.result.length > 0) {
                for (const update of data.result) {
                    lastUpdateId = update.update_id;

                    if (update.message && update.message.text === "/start") {
                        await sendWelcomeMessage(update.message.chat.id);
                    } 
                    else if (update.callback_query) {
                        const callbackQueryId = update.callback_query.id;
                        const chatId = update.callback_query.message.chat.id;
                        const messageId = update.callback_query.message.message_id;
                        const callbackData = update.callback_query.data;

                        // رد فوري لإخفاء التحميل
                        await fetch(`https://api.telegram.org/bot${token}/answerCallbackQuery?callback_query_id=${callbackQueryId}`);

                        if (callbackData === "list") {
                            await sendSeriesList(chatId);
                            await deleteMessage(chatId, messageId);
                        } else if (seriesList[callbackData]) {
                            const series = seriesList[callbackData];
                            const keyboard = { inline_keyboard: [[{ text: "🔙 العودة للقائمة", callback_data: "list" }]] };
                            await sendMessage(chatId, `🎬 رابط مشاهدة <b>${series.name}</b>:\n\n🔗 ${series.url}`, true, keyboard);
                            await deleteMessage(chatId, messageId);
                        }
                    }
                }
            }
        } catch (error) {
            await new Promise(resolve => setTimeout(resolve, 5000));
        }
    }
}

async function sendWelcomeMessage(chatId) {
    const keyboard = { inline_keyboard: [[{ text: "📽️ عرض القائمة الكاملة", callback_data: "list" }]] };
    await sendMessage(chatId, "<b>🌟 مرحباً بك في بوت المسلسلات التركية 🌟</b>", true, keyboard);
}

async function sendSeriesList(chatId) {
    const keyboard = { inline_keyboard: [] };
    const keys = Object.keys(seriesList);
    for (let i = 0; i < keys.length; i += 2) {
        const row = [];
        row.push({ text: seriesList[keys[i]].name, callback_data: keys[i] });
        if (keys[i + 1]) row.push({ text: seriesList[keys[i + 1]].name, callback_data: keys[i + 1] });
        keyboard.inline_keyboard.push(row);
    }
    await sendMessage(chatId, "<b>📋 اختر مسلسلك المفضل:</b>", true, keyboard);
}

async function sendMessage(chatId, text, isHtml, keyboard) {
    const body = { chat_id: chatId, text: text, parse_mode: isHtml ? 'HTML' : null, reply_markup: keyboard };
    await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
    });
}

async function deleteMessage(chatId, messageId) {
    try {
        await fetch(`https://api.telegram.org/bot${token}/deleteMessage?chat_id=${chatId}&message_id=${messageId}`);
    } catch (e) {}
}

startBot();
