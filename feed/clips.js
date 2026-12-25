// Clips for the Watch feed. Every script here is original to Hanzi Path.
//
// A clip is { id, title, en, scene, lines }. A line is [speaker, chinese, english, mood].
//   chinese  words separated by spaces; every word needs an entry in dict.js
//   mood     faces while the line plays, e.g. {cat:'wide'}: open, wide, happy, shut, flat, sad
//
// To use a filmed clip instead of a drawn one, replace `scene` with
//   video: 'feed/video/name.mp4'
// and give every line its start and end in seconds in place of the mood: {at: [0, 2.4]}.
window.HP_CLIPS = [
{ id: 'hello', title: '你好', en: 'New neighbours', scene: 'pond', lines: [
  ['duck', '你好！ 你 叫 什么 名字？', "Hello! What's your name?", { duck: 'happy' }],
  ['cat', '我 叫 小橘。 你 呢？', "I'm Xiaoju. And you?", {}],
  ['duck', '我 叫 鸭鸭。', "I'm Yaya.", { duck: 'happy' }],
  ['cat', '很 高兴 认识 你。', 'Nice to meet you.', { cat: 'happy' }],
  ['duck', '你 喜欢 游泳 吗？', 'Do you like swimming?', { duck: 'open' }],
  ['cat', '我 不 喜欢 水。', "I don't like water.", { cat: 'flat', duck: 'wide' }] ] },
{ id: 'fish', title: '我的鱼呢？', en: 'The missing fish', scene: 'kitchen', lines: [
  ['duck', '我 的 鱼 呢？', "Where's my fish?", { duck: 'wide', cat: 'flat' }],
  ['cat', '我 不 知道。', "I don't know.", { cat: 'flat' }],
  ['duck', '你 的 嘴 里 是 什么？', "What's in your mouth?", { duck: 'flat', cat: 'wide' }],
  ['cat', '没 什么。', 'Nothing.', { cat: 'wide', duck: 'flat' }],
  ['duck', '那 是 鱼 的 尾巴！', "That's a fish tail!", { duck: 'wide', cat: 'wide' }],
  ['cat', '真的 很 好吃。', 'It was really tasty.', { cat: 'happy', duck: 'sad' }] ] },
{ id: 'milktea', title: '最大的！', en: 'No sugar, please', scene: 'teashop', lines: [
  ['duck', '你 想 喝 什么？', 'What would you like to drink?', { duck: 'happy' }],
  ['rabbit', '一 杯 奶茶， 谢谢。', 'A milk tea, thanks.', { rabbit: 'happy' }],
  ['duck', '要 糖 吗？', 'Do you want sugar?', {}],
  ['rabbit', '不 要， 我 在 减肥。', "No, I'm on a diet.", { rabbit: 'shut' }],
  ['duck', '大 杯 还是 小 杯？', 'Large or small?', {}],
  ['rabbit', '最 大 的！', 'The biggest one!', { rabbit: 'wide', duck: 'flat' }] ] },
{ id: 'rain', title: '下雨了', en: 'No umbrella', scene: 'rain', lines: [
  ['cat', '下雨 了！ 我 没 带 伞。', "It's raining! I didn't bring an umbrella.", { cat: 'sad' }],
  ['tortoise', '我 也 没 带。', "I didn't either.", { tortoise: 'happy', cat: 'sad' }],
  ['cat', '你 为什么 不 着急？', "Why aren't you worried?", { cat: 'wide', tortoise: 'happy' }],
  ['tortoise', '因为 我 的 家 在 背 上。', 'Because my house is on my back.', { tortoise: 'happy' }],
  ['cat', '我 可以 进去 吗？', 'Can I come in?', { cat: 'happy', tortoise: 'wide' }] ] },
{ id: 'alarm', title: '再睡五分钟', en: 'Five more minutes', scene: 'bedroom', lines: [
  ['duck', '起床 了！ 八 点 了！', "Get up! It's eight o'clock!", { duck: 'wide', rabbit: 'shut' }],
  ['rabbit', '再 睡 五 分钟。', 'Five more minutes.', { rabbit: 'shut', duck: 'flat' }],
  ['duck', '你 昨天 也 这么 说。', 'You said that yesterday too.', { duck: 'flat', rabbit: 'shut' }],
  ['rabbit', '今天 是 星期六！', "Today's Saturday!", { rabbit: 'wide', duck: 'wide' }],
  ['duck', '对不起， 你 睡 吧。', 'Sorry. Go back to sleep.', { duck: 'sad', rabbit: 'shut' }] ] },
{ id: 'market', title: '太贵了！', en: 'Haggling for apples', scene: 'market', lines: [
  ['duck', '苹果 多少 钱 一 斤？', 'How much are apples per half kilo?', {}],
  ['rabbit', '十 块 钱。', 'Ten yuan.', { rabbit: 'happy' }],
  ['duck', '太 贵 了！ 便宜 一点儿 吧。', 'Too expensive! Make it a bit cheaper.', { duck: 'wide' }],
  ['rabbit', '八 块， 不 能 再 便宜 了。', "Eight. I can't go any lower.", { rabbit: 'flat' }],
  ['duck', '好， 我 买 一 个。', "OK, I'll buy one.", { duck: 'happy' }],
  ['rabbit', '就 一 个？', 'Just one?', { rabbit: 'wide', duck: 'happy' }] ] },
{ id: 'phone', title: '手机不见了', en: 'The lost phone', scene: 'lounge', lines: [
  ['cat', '我 的 手机 不见 了！', 'My phone has disappeared!', { cat: 'wide' }],
  ['rabbit', '你 在 跟 谁 说话？', 'Who are you talking to?', { rabbit: 'flat', cat: 'open' }],
  ['cat', '我 在 给 朋友 打 电话。', "I'm phoning a friend.", { cat: 'open' }],
  ['rabbit', '你 用 什么 打 电话？', 'What are you phoning them with?', { rabbit: 'flat', cat: 'open' }],
  ['cat', '找到 了。', 'Found it.', { cat: 'flat', rabbit: 'shut' }] ] },
{ id: 'hotpot', title: '一点儿也不辣', en: 'Not spicy at all', scene: 'hotpot', lines: [
  ['rabbit', '这个 辣 不 辣？', 'Is this one spicy?', { cat: 'happy' }],
  ['cat', '一点儿 也 不 辣。', 'Not spicy at all.', { cat: 'happy' }],
  ['rabbit', '水！ 快 给 我 水！', 'Water! Quick, give me water!', { rabbit: 'wide', cat: 'open' }],
  ['cat', '真的 不 辣。', "It's really not spicy.", { cat: 'flat', rabbit: 'sad' }],
  ['rabbit', '你 的 脸 也 红 了！', "Your face has gone red too!", { rabbit: 'wide', cat: 'wide' }] ] },
{ id: 'train', title: '快点儿！', en: 'Missing the train', scene: 'station', lines: [
  ['duck', '快 点儿！ 火车 要 开 了！', "Hurry up! The train's about to leave!", { duck: 'wide', tortoise: 'happy' }],
  ['tortoise', '我 已经 很 快 了。', "I'm already going fast.", { tortoise: 'happy', duck: 'flat' }],
  ['duck', '火车 走 了。', "The train's gone.", { duck: 'sad', tortoise: 'open' }],
  ['tortoise', '没关系， 我们 等 下 一 班。', "Never mind, we'll wait for the next one.", { tortoise: 'happy', duck: 'sad' }],
  ['duck', '下 一 班 是 明天！', 'The next one is tomorrow!', { duck: 'wide', tortoise: 'wide' }] ] },
{ id: 'mum', title: '吃饭了吗？', en: 'Mum on the phone', scene: 'call', lines: [
  ['mum', '你 吃饭 了 吗？', 'Have you eaten?', { mum: 'open' }],
  ['cat', '吃 了， 妈妈。', 'Yes, Mum.', { cat: 'happy' }],
  ['mum', '你 吃 了 什么？', 'What did you eat?', { mum: 'flat', cat: 'wide' }],
  ['cat', '我 吃 了 方便面。', 'I had instant noodles.', { cat: 'flat', mum: 'wide' }],
  ['mum', '明天 回家， 妈妈 给 你 做饭！', "Come home tomorrow, I'll cook for you!", { mum: 'wide', cat: 'wide' }],
  ['cat', '妈妈， 我 爱 你。', 'I love you, Mum.', { cat: 'happy', mum: 'happy' }] ] },
{ id: 'moon', title: '看月亮', en: 'Thinking of mooncakes', scene: 'moon', lines: [
  ['rabbit', '今晚 的 月亮 真 漂亮。', 'The moon is so beautiful tonight.', { rabbit: 'happy', tortoise: 'open' }],
  ['tortoise', '又 大 又 圆。', 'Big and round.', { tortoise: 'happy' }],
  ['rabbit', '你 在 想 什么？', 'What are you thinking about?', {}],
  ['tortoise', '我 在 想 月饼。', "I'm thinking about mooncakes.", { tortoise: 'shut' }],
  ['rabbit', '我 也 饿 了。', "Now I'm hungry too.", { rabbit: 'flat', tortoise: 'happy' }] ] },
{ id: 'race', title: '再比一次', en: 'The rematch', scene: 'track', lines: [
  ['rabbit', '我们 再 比 一 次 吧！', "Let's race one more time!", { rabbit: 'happy' }],
  ['tortoise', '好， 你 先 跑。', 'OK, you go first.', { tortoise: 'happy' }],
  ['rabbit', '这 次 我 不 睡觉！', "This time I won't fall asleep!", { rabbit: 'wide' }],
  ['tortoise', '加油！ 我 坐 地铁。', "Good luck! I'm taking the metro.", { tortoise: 'happy' }],
  ['rabbit', '什么？', 'What?', { rabbit: 'wide', tortoise: 'happy' }] ] }
];
