// Real videos for the Watch feed, played in YouTube's own player. Nothing is downloaded or copied.
//
// A video is { id, kind, title, en, yt, by } plus one of:
//   lines  captions timed to the video, [null, chinese, english, {at: [start, end]}], in seconds.
//          Only for videos whose licence allows reuse (license: 'CC BY'). Their captions are adapted from the video's own.
//   hear   words to listen for, separated by spaces. Use this for every other video: do not copy its script.
// kind is story, song or people. Every word needs an entry in dict.js. level sets the HSK level by hand, for word lists too short to judge from.
// Checked 2026-12-27: each one is public and its owner allows it to play on other sites.
window.HP_CLIPS.push(
{ id: 'yt-learn', kind: 'story', title: '我学中文', en: 'I learn Chinese', yt: 'aUDav7vcX3M', by: 'Listening Chinese With Me', license: 'CC BY', lines: [
  [null, '我们 一起 慢慢 来。 我 叫 安安。 我 是 越南人。 我 今年 二十 岁。', "Let's take it slowly together. I'm An An. I'm Vietnamese. I'm twenty this year.", { at: [16, 25] }],
  [null, '我 是 学生。 我 学 中文。 我 很 喜欢 中文。', "I'm a student. I'm learning Chinese. I really like Chinese.", { at: [25, 32] }],
  [null, '中文 有一点 难， 但是 我 觉得 很 有意思。 我 每天 学 一点 中文。', 'Chinese is a bit hard, but I find it interesting. I learn a little every day.', { at: [32, 41] }],
  [null, '早上 我 读 课文， 下午 我 写 汉字。 晚上 我 听 中文 歌， 也 看 中文 视频。', 'In the morning I read texts, in the afternoon I write characters. In the evening I listen to Chinese songs and watch Chinese videos.', { at: [41, 51] }],
  [null, '我 现在 说 中文 说 得 很 慢。 我 会 慢慢 说。 我 觉得 学 中文 很 开心。', "I speak Chinese slowly now. I'll take my time. Learning Chinese makes me happy.", { at: [51, 61] }],
  [null, '我 想 交 中国 朋友， 也 想 有 一 天 去 中国 旅游。', 'I want to make Chinese friends, and to travel to China one day.', { at: [61, 69] }],
  [null, '我 想 和 中国 朋友 说话。 学 中文 不 容易， 但是 我 不 怕。', "I want to talk with Chinese friends. Learning Chinese isn't easy, but I'm not afraid.", { at: [69, 76] }],
  [null, '我 每天 都 努力。 今天 学 一点， 明天 学 一点， 每天 学 一点。', 'I work hard every day. A little today, a little tomorrow, a little every day.', { at: [76, 85] }],
  [null, '我 相信， 慢慢 来， 一定 会 越来越 好。 你 也 学 中文 吗？', "I believe that if I take it slowly, it will surely get better and better. Are you learning Chinese too?", { at: [85, 94] }] ] },
{ id: 'yt-family', kind: 'story', title: '我的家', en: 'My family', yt: 'MdgShMyAs30', by: 'Listening Chinese With Me', license: 'CC BY', lines: [
  [null, '我们 一起 慢慢 来。 我 叫 安安。 我 家 有 四 口 人： 爸爸、 妈妈、 哥哥 和 我。', "Let's take it slowly together. I'm An An. There are four people in my family: Dad, Mum, my older brother and me.", { at: [16, 28] }],
  [null, '爸爸 是 老师， 他 教 数学。 妈妈 也 是 老师， 她 教 英语。', 'Dad is a teacher; he teaches maths. Mum is a teacher too; she teaches English.', { at: [28, 37] }],
  [null, '哥哥 是 医生， 他 在 医院 工作。 我 是 学生， 我 在 大学 学习。', "My brother is a doctor; he works at a hospital. I'm a student; I study at university.", { at: [37, 46] }],
  [null, '爸爸 和 妈妈 每天 早上 七 点 去 学校， 下午 五 点 回家。', 'Dad and Mum go to school at seven every morning and come home at five.', { at: [46, 54] }],
  [null, '哥哥 每天 早上 八 点 去 医院， 下午 六 点 回家。', 'My brother goes to the hospital at eight every morning and comes home at six.', { at: [54, 60] }],
  [null, '我 在 大学 学习， 也 住 在 学校， 但是 每个 周末 我 都 回家。', 'I study at university and live there too, but I go home every weekend.', { at: [60, 68] }],
  [null, '周末 的 时候， 我们 一家人 常常 一起 吃饭， 一起 看 电视， 一起 聊天。', 'At weekends our whole family often eats, watches TV and chats together.', { at: [68, 78] }],
  [null, '爸爸 妈妈 都 很 爱 我们。 哥哥 对 我 很 好， 我 也 很 爱 哥哥。', 'Mum and Dad both love us very much. My brother is good to me, and I love him too.', { at: [78, 86] }],
  [null, '有时候 我们 去 公园 散步， 公园 里 有 很多 花 和 树。 我 觉得 我 的 家 很 温暖。', 'Sometimes we go for a walk in the park, where there are lots of flowers and trees. My home feels warm to me.', { at: [86, 96] }],
  [null, '我 爱 我 的 家人。 你 也 爱 你 的 家 吗？', 'I love my family. Do you love yours too?', { at: [96, 101] }] ] },
{ id: 'yt-day', kind: 'story', title: '我的一天', en: 'My day', yt: '1bfyOdDiwk4', by: 'Listening Chinese With Me', license: 'CC BY', lines: [
  [null, '我们 一起 慢慢 来。 我 每天 早上 七 点 起床。', "Let's take it slowly together. I get up at seven every morning.", { at: [16, 23] }],
  [null, '我 先 刷牙 洗脸， 然后 吃 早饭。 我 每天 早上 吃 面包， 喝 牛奶。', 'First I brush my teeth and wash my face, then I have breakfast. Every morning I have bread and milk.', { at: [23, 32] }],
  [null, '我 八 点 去 学校。 我 在 大学 学习。 上午 的 时候， 我 有 很多 课。', 'I go to school at eight. I study at university. In the morning I have a lot of classes.', { at: [32, 43] }],
  [null, '下午 的 时候， 我 不 太 忙。 中午 我 在 学校 食堂 吃饭， 食堂 的 饭 很 好吃。', "In the afternoon I'm not too busy. At noon I eat in the school canteen, where the food is tasty.", { at: [43, 54] }],
  [null, '下午 四 点 半， 下课 以后， 我 回 宿舍。 晚上 六 点， 我 在 食堂 吃 晚饭。', 'At half past four, after class, I go back to my dorm. At six I have dinner in the canteen.', { at: [54, 65] }],
  [null, '晚饭 以后， 我 喜欢 看看 书， 听听 音乐。 有时候， 我 也 看看 电视。', 'After dinner I like to read a bit and listen to music. Sometimes I watch some TV too.', { at: [65, 75] }],
  [null, '晚上 十一 点， 我 睡觉。 我 的 一 天 很 忙， 但是 我 很 开心。', "I go to sleep at eleven. My day is busy, but I'm happy.", { at: [75, 84] }],
  [null, '我 喜欢 学习， 也 喜欢 我 的 生活。 每天 都 有 很多 事， 但是 我 觉得 这 一 天 过 得 很 好。', 'I like studying, and I like my life. There is a lot to do every day, but I feel the day went well.', { at: [84, 96] }],
  [null, '你 呢？ 你 每天 早上 几 点 起床？', 'What about you? What time do you get up?', { at: [96, 101] }] ] },
{ id: 'yt-room', kind: 'story', title: '我的小房间', en: 'My small room', yt: 'lFl28kfjlAg', by: 'Listening Chinese With Me', license: 'CC BY', lines: [
  [null, '我们 一起 慢慢 来。 我 的 房间 不 大， 但是 很 干净。', "Let's take it slowly together. My room isn't big, but it's very clean.", { at: [16, 24] }],
  [null, '房间 里 有 一 张 床、 一 张 桌子 和 一 把 椅子。', 'In the room there is a bed, a desk and a chair.', { at: [24, 30] }],
  [null, '桌子 上 有 很多 书， 还 有 一 台 电脑。 我 每天 坐 在 桌子 前 学习、 看 书。', 'There are many books on the desk, and a computer. Every day I sit at my desk to study and read.', { at: [30, 41] }],
  [null, '房间 里 有 一 个 窗户。 早上， 阳光 从 窗户 照 进来， 房间 很 亮。', 'There is a window in the room. In the morning sunlight shines in through it, and the room is bright.', { at: [41, 51] }],
  [null, '我 很 喜欢 这个 窗户， 因为 可以 看到 外面 的 树。 我 的 房间 还 有 一 个 衣柜。', 'I really like this window, because I can see the trees outside. My room also has a wardrobe.', { at: [51, 60] }],
  [null, '衣柜 里 放 着 我 的 衣服。 晚上， 我 坐 在 桌子 前 写 作业， 或者 用 电脑 学习。', 'My clothes are in the wardrobe. In the evening I sit at my desk and do homework, or study on the computer.', { at: [60, 72] }],
  [null, '有时候， 我 躺 在 床 上 听 音乐， 很 开心。', 'Sometimes I lie on the bed and listen to music, and feel happy.', { at: [72, 78] }],
  [null, '虽然 我 的 房间 不 大， 但是 我 很 喜欢 它。 在 这里， 我 觉得 很 舒服。', "Although my room isn't big, I like it a lot. I feel comfortable here.", { at: [78, 88] }],
  [null, '这里 是 我 喜欢 的 地方。 你 呢？ 你 的 房间 大 吗？', 'This is a place I like. What about you? Is your room big?', { at: [88, 96] }] ] },
{ id: 'yt-pet', kind: 'story', title: '我的宠物', en: 'My pet cat', yt: 'DYos63_31iE', by: 'Listening Chinese With Me', license: 'CC BY', lines: [
  [null, '我们 一起 慢慢 来。 我 有 一 只 小猫。 它 叫 小花。', "Let's take it slowly together. I have a little cat. It's called Xiaohua.", { at: [16, 24] }],
  [null, '它 很 可爱， 也 很 聪明。 小花 喜欢 吃 鱼。', "It's very cute, and clever too. Xiaohua likes eating fish.", { at: [24, 31] }],
  [null, '每天 早上， 小花 叫 我 起床。 我 起床 以后， 先 给 小花 吃 的。', 'Every morning Xiaohua wakes me up. After I get up, I give Xiaohua food first.', { at: [31, 41] }],
  [null, '小花 吃 东西 的 时候 很 开心， 它 会 喵喵 叫。 我 觉得 它 很 可爱。', 'Xiaohua is happy when eating, and goes "miaow". I think it\'s very cute.', { at: [41, 50] }],
  [null, '上午 我 在 家 学习。 小花 喜欢 睡 在 我 旁边， 它 很 安静。', "In the morning I study at home. Xiaohua likes sleeping beside me, and is very quiet.", { at: [50, 59] }],
  [null, '有时候， 它 看看 我， 然后 又 睡 了。', 'Sometimes it looks at me, then falls asleep again.', { at: [59, 65] }],
  [null, '我 写 完 作业 以后， 就 和 小花 一起 玩 小球。', 'After I finish my homework, I play with a little ball with Xiaohua.', { at: [65, 71] }],
  [null, '小花 跑 得 很 快， 我 也 很 开心。 下午 的 时候， 小花 喜欢 在 窗边 看 外面 的 鸟。', "Xiaohua runs fast, and I'm happy too. In the afternoon Xiaohua likes to watch the birds outside from the window.", { at: [71, 83] }],
  [null, '它 常常 会 看 很 久。 晚上 的 时候， 小花 会 和 我 一起 睡觉。', 'It often watches for a long time. At night Xiaohua sleeps with me.', { at: [83, 92] }],
  [null, '它 睡 在 我 的 脚边， 我 觉得 很 温暖。 小花 是 我 的 好 朋友。', 'It sleeps by my feet, and I feel warm. Xiaohua is my good friend.', { at: [92, 100] }],
  [null, '每天 有 它 陪 着 我， 我 很 开心。 我 很 爱 它。 你 呢？ 你 有 宠物 吗？', "I'm happy to have it with me every day. I love it very much. What about you? Do you have a pet?", { at: [100, 110] }] ] },
{ id: 'yt-market', kind: 'story', title: '去市场买东西', en: 'Shopping at the market', yt: 'tTnyTHuLzD0', by: 'Listening Chinese With Me', license: 'CC BY', lines: [
  [null, '我们 一起 慢慢 来。 星期六 早上， 我 去 市场 买 东西。', "Let's take it slowly together. On Saturday morning I go shopping at the market.", { at: [17, 25] }],
  [null, '市场 里 人 很多， 也 很 热闹。 有 卖 菜 的， 有 卖 水果 的， 还 有 卖 鱼 的。', 'The market is full of people, and lively. Some sell vegetables, some sell fruit, and some sell fish.', { at: [25, 35] }],
  [null, '我 先 去 买 菜。 我 买 了 青菜 和 西红柿， 还 有 几 个 鸡蛋。', 'First I go to buy vegetables. I buy greens and tomatoes, and a few eggs.', { at: [35, 44] }],
  [null, '然后 我 去 买 水果。 我 喜欢 吃 苹果 和 香蕉， 所以 我 买 了 一些 苹果 和 香蕉。', 'Then I go to buy fruit. I like apples and bananas, so I buy some of each.', { at: [44, 55] }],
  [null, '最后 我 去 买 鱼。 鱼 很 新鲜， 我 买 了 一 条 鱼。', 'Last, I go to buy fish. The fish is very fresh, and I buy one.', { at: [55, 62] }],
  [null, '卖 菜 的 阿姨 人 很 好。 她 帮 我 选 菜， 还 告诉 我 怎么 做 好吃。', 'The lady selling vegetables is kind. She helps me choose, and tells me how to cook them well.', { at: [62, 71] }],
  [null, '我 觉得 很 开心。 在 市场 买 东西 比 超市 便宜， 而且 东西 也 很 新鲜。', "I feel happy. Shopping at the market is cheaper than the supermarket, and things are fresh too.", { at: [71, 81] }],
  [null, '我 每个 星期六 都 去 市场 买 菜。 你 呢？ 你 喜欢 去 市场 买 东西 吗？', 'I go to the market for vegetables every Saturday. What about you? Do you like shopping at the market?', { at: [81, 91] }] ] },
{ id: 'yt-howareyou', kind: 'song', title: '你好吗？', en: 'How are you? The song', yt: 'lpWYSLa3qME', by: 'Chinese Buddy', hear: '你好 你 好 吗 我 很 快乐 谢谢 呢' },
{ id: 'yt-count', kind: 'song', title: '数一数', en: 'Counting from 1 to 10', yt: 'ejOXzbvsYK8', by: 'Chinese Buddy', hear: '一 二 三 四 五 六 七 八 九 十 数' },
{ id: 'yt-myfamily', kind: 'song', title: '这是我的家人', en: 'The family song', yt: 'uc7qd9xPpDY', by: 'Chinese Buddy', hear: '这 是 我 的 家人 爱 哥哥 弟弟' },
{ id: 'yt-howmuch', kind: 'song', title: '多少钱？', en: 'How much is it? The song', yt: '6-sBcpp1LBw', by: 'Chinese Buddy', hear: '老板 多少 钱 这个 一 两 块 很多' },
{ id: 'yt-home', kind: 'story', title: '我的家', en: 'Meet my parents and grandparents', yt: 'rbLlUXT72C4', by: 'Mandarin Click', hear: '爸爸 妈妈 爷爷 奶奶 住 上海 喜欢 看 电影 听 音乐' },
{ id: 'yt-apples', kind: 'story', title: '买苹果', en: 'Buying apples with Duoduo the dog', yt: 'iBxODc9EYOk', by: 'Mandarin Click', level: 2, hear: '小狗 一起 去 水果 苹果 公斤 元 但是 钱 尾巴' },
{ id: 'yt-greet', kind: 'people', title: '谢谢！不客气！', en: 'Greetings in one minute', yt: '2ZA6M9EsSlM', by: 'Yoyo Chinese', level: 1, hear: '谢谢 不客气 对不起 没关系 晚安 再见' },
{ id: 'yt-drink', kind: 'people', title: '买一杯咖啡', en: 'Ordering a drink at a real café', yt: 'rl4rZbeXAdc', by: 'MandarinMoon', level: 2, hear: '您 要 什么 先 这里' },
{ id: 'yt-boba', kind: 'people', title: '怎么点奶茶', en: 'How to order milk tea', yt: 'SbWgQnoQgEQ', by: "That's Mandarin", level: 3, hear: '奶茶 糖 冰 喜欢 如果 先' },
{ id: 'yt-city', kind: 'people', title: '你最喜欢中国哪个城市？', en: 'Street interviews: your favourite city', yt: '1W7HgwPYhp4', by: 'Chinese with Mandarin HQ', level: 2, hear: '最 喜欢 中国 哪个 城市 北京 上海 西安 因为 家' },
{ id: 'yt-donteat', kind: 'people', title: '你不吃什么东西？', en: "Street interviews: what don't you eat?", yt: 'p0jFSceGkcE', by: 'Chinese with Mandarin HQ', level: 2, hear: '你 不 吃 什么 东西 我 太 辣 海鲜' }
);
