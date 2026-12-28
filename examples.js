const creatorExamples = {}
creatorExamples.zh = [
 {
  profile:'做 AI 应用实测，读者多是小店老板。',
  messages:[
   ['周二 · 语音转写','今天帮朋友测了两个模型。我问「地址填错了，能改吗？」一个问我要单号，另一个直接回「亲，已帮您修改」。'],
   ['周四 · 创作者','群里都在转国产模型调用榜。又有老板问我，店里接 AI 客服，是不是挑排第一的就行？'],
   ['AI 教练','上回说「改好了」的那个，你给它接了店里的订单系统吗？'],
   ['创作者','没接啊，连新地址我都没给。那段录屏还在，我给他们看这个得了。']
  ],
  topic:'选 AI 客服，先试一句「地址填错了」',
  reason:'群里的调用榜能看出哪个模型用得多。周二的录屏能让店主看清另一件事，客服会不会随口替店里做承诺。',
  audience:'第一次给网店接 AI 客服的店主。',
  point:'回复听着很像真人，订单却可能根本没动。',
  action:'拿自家售后问题试一次，核对回复和后台记录。',
  objection:'“挑大家都在用的模型，总不会出错吧？”',
  openings:[
   ['AI 客服说改好了，改哪儿了？','新地址都没给，AI 就说改好了。','先放那句回复，再把聊天记录往上翻。','两条回复摆在一起，你最想先念哪一句？','截取「已帮您修改」，往上滑到唯一一条提问。'],
   ['两个 AI 客服，同一句话','这句「亲，已帮您修改」，你听着放心吗？','从一处特别像真人的措辞，引到回复和订单的落差。','你听到哪几个字，会以为事情办完了？','特写聊天气泡里的「亲」，镜头慢慢拉远。'],
   ['挑 AI 客服，先试这一句','有店主问我，选 AI 客服，看调用榜第一名就够了吗？','借店主的原话开场，让同样在选工具的人认出自己的问题。','开店的朋友当时怎么问你的？','正面半身，手边放着打开聊天记录的手机。']
  ],
  turn:'我给两个客服发了同一个问题。你看到哪条回复，就会放心关掉聊天框？',
  rows:[
   ['从回复切入','把选定的开场白放到第一句。',null,null,null],
   ['交代缘由','从模型调用榜说到店主的选择。','这周群里都在转国产模型调用榜。有人问我，排第一的，接到店里就能用了吧？','群里转那张榜的时候，店主们都在问什么？','扫过打码的榜单和提问，隐去群名与头像。'],
   ['留个问题','请店主挑出让人以为事情已经办妥的那条回复。',null,'如果快递照原地址发走了，店里得怎么处理？','并排放两段录屏，先在回复出现前停一拍。'],
   ['回放测试','把下单人的问题和两条原话放到一起。','我只发了一句，地址填错了，能改吗？左边问我订单号，右边说，亲，已帮您修改。','你原话怎么问的？两边分别回了什么？','用相同字号并排显示一条问题、两条回复。'],
   ['揭开条件','交代说「已帮您修改」的那个客服能做什么。','说「已帮您修改」的那个客服，我没给它接订单系统。','当时你给了它哪些信息？它能动到店里哪个页面？','将对话滚到最上方，停在提问框，标出未接入订单系统。'],
   ['给出试法','让店主用自己的售后问题再测一次。','你也可以挑一句店里常见的售后问题，拿测试订单跑一遍。它说办完了，你就去后台看看，到底改了没有。','换成店主来测，你会请他找哪句话，打开哪个页面核对？','切到演示订单，给修改记录一处近景。'],
   ['把问题还给店主','收集下一次实测的问题。','你店里哪句话最怕客服随口答应？下回我拿它试。','下次测试，你最想听店主提供哪种问题？','回到正面镜头，保留一句提问作尾帧。']
  ],
  edit:{step:5,request:'第五段把我那句「连新地址都没给」放回来。再解释一下为什么要赔运费。',after:'说改好了的那个，我没给它接订单后台，连新地址都没给。要是顾客信了这句话，仓库还按老地址发货，多出来的运费谁出？'}
 },
 {
  profile:'春节摆摊卖烟花，想让附近的家长认识自己。',
  messages:[
   ['周一 · 语音转写','刚刷到小孩被烟花伤着的新闻。前几年我家孩子也伤过。每到过年，店里越忙我越惦记这件事。'],
   ['周三 · 创作者','这两天净拍上货、摆摊。同行拍烟花有多好看，我也跟着拍。发出去跟谁家的都一样。'],
   ['AI 教练','你上回说到自家孩子。现在有家长带孩子来，你会先跟他们聊什么？'],
   ['创作者','我会问一句，买回去谁来放？有时候货都拿下来了，还得再聊一会儿。我能不能就拍这几分钟？']
  ],
  topic:'卖烟花时，我为什么多问家长一句？',
  reason:'摊主想让附近的人记住自己。和上货视频相比，递货前的那句话更能讲出一个家长的顾虑。',
  audience:'过年带孩子来挑烟花的家长。',
  point:'自家孩子的一次经历，改变了我在摊前接待人的习惯。',
  action:'下次带孩子来买，先把由谁燃放这件事说清楚。',
  objection:'“货都挑好了，卖东西的怎么还问这么多？”',
  openings:[
   ['烟花都拿下来了，我又问了一句','货都拿下来了，我还得问一句，谁来放？','从递货前停下的动作切入，给观众留一个疑问。','你拿好货，准备递过去的时候，嘴里说的原话是什么？','拍手停在柜台上的一刻，收进摊位的环境声。'],
   ['过年摆摊，我多了个习惯','一到过年，摊上越忙，我越惦记自家孩子那次受伤。','从家长记忆进入，接上摊位上的日常。','过年有人来挑货，你常会想起哪件事？','拍傍晚的摊位和整理柜台的手，再切人物侧脸。'],
   ['卖烟花的我，也是个家长','带孩子来我摊上买烟花，咱们得多聊两句。','先表明自己也是家长，像面对熟客一样说话。','有家长带孩子来摊位时，你一般怎么跟他打招呼？','从顾客视角拍柜台，摊主抬头对着镜头说。']
  ],
  turn:'我家孩子也伤过。后来我才知道，站在柜台里面和外面，惦记的是同一件事。',
  rows:[
   ['停在柜台前','从递货前的停顿开场。',null,null,null],
   ['还原对话','还原递货前的那句问话。','有家长带着孩子来，我就问一句，买回去谁来放？有时货都拿下来了，我们还要再聊几分钟。','家长带着孩子来，你通常先问哪一句？','镜头扫过价签，再回到摊主面前。'],
   ['交代缘由','点到家庭经历，避开伤情细节。',null,'你从什么时候开始，每次都会多问这一句？','固定机位拍摊主，停一拍，保留现场声音。'],
   ['回到今天','交代为什么这周又想起这件事。','前两天又刷到孩子被烟花伤着的新闻。手里忙着上货，心里还惦记着这件事。','那天看到新闻的时候，你手头在忙什么？','手机扣在桌上，镜头跟着手移回柜台。'],
   ['留下习惯','拍那几分钟的交谈，落到一个动作。','所以每次有家长来，我都会多花一点时间跟他们沟通。','如果把镜头放在柜台边上，这几分钟能拍到你做什么？','从侧面拍手把货放回柜台，画面停在摊主。'],
   ['和家长聊聊','请同样带孩子过年的家长说说。','你家过年谁最盼着放烟花？到最后又是谁陪着他？','聊到这儿，你还想问问别的家长什么？','摊主看向镜头，背景保留远处的人声。']
  ],
  edit:{step:5,request:'我平时会先把货搁在柜台上，听家长说完。把「多花时间沟通」换成这个动作。',after:'货都拿下来了，我先往柜台上一搁。等那位家长把话说完，我再往下聊。'}
 }
]


creatorExamples.en = [
 {
  profile:'I test AI tools for small shop owners.',
  messages:[
   ['Tuesday · Voice note','I tested two chatbots for a friend. I wrote, “I got my address wrong. Can you fix it?” One asked for an order number. The other said, “All fixed for you!”'],
   ['Thursday · Creator','Everyone in the group is sharing a chart of the most popular models. Another shop owner asked if they should just pick the one at the top.'],
   ['AI coach','That bot that said “All fixed” the other day. Did you give it access to the store’s orders?'],
   ['Creator','No. I never even gave it the new address. I still have the screen recording. I should show them that.']
  ],
  topic:'“I got my address wrong.” Try that on your AI support bot.',
  reason:'The chart shows which bots get used the most. Tuesday’s recording shows what a bot might promise a customer on your behalf.',
  audience:'Shop owners choosing their first AI support tool.',
  point:'A reassuring reply can hide an unchanged order.',
  action:'Test a real request and compare the reply with the order history.',
  objection:'“Surely the most popular model is a safe choice?”',
  openings:[
   ['The bot said “All fixed.” What did it fix?','I hadn’t given the bot my new address. It said it had already changed it.','Open on the reply, then scroll back to the original message.','Which of those two replies would you read aloud first?','Start on “All fixed” and scroll up to show the only question.'],
   ['I asked two bots to fix an address','“All fixed for you!” Would you trust that reply?','Start with a friendly phrase, then check what the bot could actually do.','Which words made it sound like the job was done?','Start tight on “for you” and pull back to reveal the chat.'],
   ['Choosing a support bot? Ask it this.','A shop owner asked me if the most popular model was the best choice for customer support.','Open with the friend’s question so other shop owners recognize themselves.','How did the shop owner put that question to you?','Face the camera with the chat open on a phone beside you.']
  ],
  turn:'I sent two bots the same question. Which reply would make you close the chat and get on with your day?',
  rows:[
   ['Open on the reply','Use the selected hook.',null,null,null],
   ['Set the scene','Connect model popularity to a buying decision.','A list of the most popular AI models keeps popping up in our group chat. Someone asked, “Can I just use the top one for my store?”','What were shop owners asking when that chart made the rounds?','Show the chart and the question with names and photos covered.'],
   ['Raise the stakes','Ask which reply makes the problem sound solved.',null,'What would the store have to do if the parcel went to the old address?','Put both recordings side by side and pause before the replies appear.'],
   ['Replay the test','Show the exact question and both replies.','All I said was, “I got my address wrong. Can you fix it?” The one on the left asked for my order number. The one on the right said, “All fixed for you!”','What did you type? How did each bot answer?','Show one question and two replies in the same type size.'],
   ['Reveal the catch','Explain what the second bot could actually access.','The bot that said “All fixed” had no access to the order system.','What information did you give them? Which part of the store could they access?','Scroll back to the first message. Add a note about order access.'],
   ['Give them a test','Suggest a request from their own shop.','Pick a question your customers ask every week. Try it on a test order. When the bot says it’s done, open the order and check what changed.','What would you ask a shop owner to try? Where could they check the result?','Cut to the history of a test order.'],
   ['Ask the audience','Collect a question for the next test.','What’s the last thing you’d want a bot to promise your customers? I’ll test that next.','What would you like shop owners to send you for the next test?','Return to the presenter and leave the question on screen.']
  ],
  edit:{step:5,request:'Bring back the bit about never giving it my new address. Explain why the shop might have to pay for shipping twice.',after:'I hadn’t given that second bot my new address or access to the order system. If a customer trusts that reply and a package goes to the old address, who pays to ship it again?'}
 },
 {
  profile:'I sell fireworks at Lunar New Year. I want local families to know me.',
  messages:[
   ['Monday · Voice note','I just read about a kid who got hurt by fireworks. It happened to my child a few years ago. It’s on my mind every New Year, especially when the stall gets busy.'],
   ['Wednesday · Creator','I’ve been filming the new stock and the stall. Other sellers show how pretty the fireworks are, so I do too. My posts look like everyone else’s.'],
   ['AI coach','You mentioned what happened to your child. When a family comes by now, what do you ask them first?'],
   ['Creator','I ask who’s going to set them off. Sometimes I’ve already got the box down and we talk for a few more minutes. Could I just film that bit?']
  ],
  topic:'Why I ask parents one more question at my stall',
  reason:'A small pause before handing over a box tells families more about the person behind the counter than another shot of the stock.',
  audience:'Parents shopping with children for Lunar New Year.',
  point:'Something that happened to my child changed my routine at the stall.',
  action:'Talk about who will set the fireworks off before taking them home.',
  objection:'“We’ve picked a box. Why all the questions?”',
  openings:[
   ['Before I hand over the box','I’ve got the box down. Then I ask, “Who’s going to set these off?”','Start with a pause at the counter. Give people a moment to wonder why.','What do you say just before you hand over the box?','Hold on the hands at the counter and keep the sound of the stall.'],
   ['My New Year routine changed','The busier my stall gets at New Year, the more I think about the time my kid got hurt.','Start with a memory as a parent, then come back to the stall.','What comes to mind when someone asks you to recommend a box?','Show the stall at dusk, hands tidying the counter, then the seller in profile.'],
   ['I sell fireworks. I’m a parent too.','When you bring your kids to my stall, we might talk for a few minutes.','Speak to a parent the way you would to a regular customer.','How do you greet parents when they arrive with children?','Film from the customer’s side as the seller looks up.']
  ],
  turn:'My kid got hurt once too. It took me a while to realize the parents on both sides of this counter worry about the same thing.',
  rows:[
   ['At the counter','Open on the pause before the handoff.',null,null,null],
   ['Replay the chat','Recall what you ask at the counter.','When a family comes up, I ask who’s going to set them off. Sometimes I’ve already taken the box down and we keep talking for a few minutes.','What do you ask when a parent and child come over?','Pan past the price tags and back to the seller.'],
   ['Tell them why','Mention the family memory briefly.',null,'When did you start asking that extra question every time?','Hold a steady shot on the seller. Pause and keep the background sound.'],
   ['Back to today','Explain what brought the memory back.','I read about another child hurt by fireworks. I was busy restocking, and I kept thinking about it.','What were you doing when you came across the story?','Put the phone face down and follow the hand back to the counter.'],
   ['Show the habit','Let one small action carry the scene.','So whenever a parent comes over, I spend a little extra time talking with them.','If the camera sat beside the counter, what would we see you do?','From the side, show the box coming to rest on the counter. Stay on the seller.'],
   ['Ask a parent','End with a question for other families.','Who gets most excited about fireworks at your house? And who ends up going outside with them?','What would you like to ask the other parents watching?','Look at the camera with voices from the street in the background.']
  ],
  edit:{step:5,request:'I put the box on the counter and let the parent finish speaking. Can you replace “a little extra time talking” with that action?',after:'I lower the box onto the counter and leave it there. I wait for the parent to finish answering before I say anything else.'}
 }
]
