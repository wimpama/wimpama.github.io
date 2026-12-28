// Each localized line is a pair. The four cells of a beat are purpose, words, cue and shot.
function creatorData(access,grant,zh,which){
 const t=x=>x.split('|')[zh?0:1]
 const talk=[
 ['周一 · 语音','Monday · Voice note','刷到个小孩让烟花伤着的新闻。我家孩子前几年也伤过。唉，过年忙起来，老想起这个。|I saw a story about a kid getting hurt by fireworks. Happened to my kid a few years back, too. Comes back to me every New Year.'],
 ['周三 · 文字','Wednesday · Text','又拍了一下午上货。同行都在拍烟花放起来什么样，我也拍。划过去都认不出来哪个摊是我的。|Spent all afternoon filming deliveries again. Everyone posts their fireworks going off, me included. Scroll past and I can’t tell which stall is mine.'],
 ['AI 教练','Coach','先把手机放柜台边。有人领着孩子过来，挑好东西以后，你一般还会说什么？|Picture the counter. A family’s picked out a box. What do you say before you hand it over?'],
 ['摊主','Seller','我把箱子往柜台上一搁，问，买回去谁来放？有时候货都拿下来了，还得搁那儿聊几句。|I set the box down on the counter and ask who’s going to set them off. Sometimes we stand there talking even after I’ve taken the box down.'],
 ['AI 教练','Coach','家里那件事，片子里提吗？只拍递货前这几分钟也行。|Do you want the family story in the video? We could keep it all at the counter.']
 ]
 const bot=[
 ['周二 · 测试笔记','Tuesday · Test notes','帮朋友试了两个客服。我只发了句“地址填错了，能改吗？”左边问我要单号，右边回“亲，已帮您修改”。录屏还在。|Tried two support bots for a friend. I sent “Wrong address. Can I change it?” Left asked for an order number. Right said “All fixed for you!” I kept the recording.'],
 ['周四 · 群聊','Thursday · Group chat','群里又发了那张模型调用榜。有店主问我，店里装客服，照第一名买行不行。|Someone posted that chart of model usage again. A shop owner asked if they should just pick the one at the top for customer support.'],
 ...(access===2?[]:[['AI 教练','Coach','说改好了的那个，接了店里的订单系统吗？|Did the one that said “All fixed” have access to orders?'],
 ['创作者','Creator',access?'接了。可我没去查那笔订单。|Yes. I didn’t check the order, though.':'没接。我连新地址都没发。|No. I didn’t even give it the new address.']])
 ]
 const stall=[
 ['柜台','At the counter','货都拿下来了，我还得多问一句|One question before I hand over the box','镜头就放在柜台边。只拍自己的手，留着摊上的声音。|Set the phone by the counter. Frame your own hands and keep the sound of the stall.',
 ['我卖烟花，有时候东西都挑好了，还得跟人聊上几句。|I sell fireworks. Sometimes we get to talking after the customer’s already picked a box.','来我摊上，有时候挑得快，聊得倒久。|At my stall, the conversation can take longer than picking a box.','看我这双手啊。准备递货了，怎么又停了？|Watch my hands. Why do I stop just before I pass the box over?'],
 [
 ['开场|Opening','','客人挑完了，怎么还在摊前站着？|Why are people still at the counter once they’ve picked a box?','固定手机，画面里只留柜台和手。|Keep only the counter and your hands in the frame.'],
 ['递货|Hand over','就说这箱吧，您说要，我给您拿下来。|Say you want this box. I take it down for you.','挑好了，你手上怎么做？|What do you do when they pick one?','双手把箱子拿进画面。|Bring the box into frame.'],
 ['停一下|Pause','拿下来，我先往这儿一搁。|Then I set it down right here.','东西搁哪儿了？|Where do you put it?','手从箱子两边松开，停一拍。|Let go of the box. Hold for a beat.'],
 ['开口|Speak',grant?'我家孩子以前也让烟花伤过。您带着孩子来，我想多问一句。|My kid once got hurt by fireworks. When you come in with yours, there’s one thing I like to ask.':'您带着孩子来的，我得多问一句。|When you come in with your kids, there’s one thing I like to ask.','见什么人来，你会多问一句？|Who do you ask?','柜台画面不动，摊主画外音。|Hold the shot on the counter as you speak.'],
 ['原话|Close','这箱买回去，谁来放？|When you get home, who’s setting these off?','把平时问客人的那句原话说出来。|Ask the question just as you would at the stall.','别急着切，留一会儿现场声。|Leave a moment of stall noise before the cut.']
 ],'先往柜台上一搁，咱俩说句话。|Let me put it right here. Let’s talk for a second.'],
 ['家庭往事','Family story','每到过年，我总想起那件事|What comes back to me every New Year','只讲自己的感受，不用孩子的影像。|Talk about your own experience. Leave the child off camera.',
 ['忙到这个点，我倒想起前几年的事。|On a busy day like this I think back a few years.','过年忙起来，我老想起一件事。|Every New Year, the same thing comes back to me.','今天收摊前想说件家里的事。|Before I close up, there’s something about my family I’d like to share.'],
 [
 ['开场|Opening','','你想从哪儿说起？|Where would you start?','正面口播。|Speak to camera.'],
 ['新闻|News','前几天刷到条新闻，一个孩子让烟花伤着了。|I read about a child getting hurt by fireworks.','新闻里哪件事让你停下来？|What caught your attention?','留在摊主身上，不用新闻画面。|Stay on the seller, without news footage.'],
 ['自己的经历|Memory','我家孩子前几年也伤过。|My kid got hurt a few years ago, too.','你愿意说到哪一步？|How much do you want to say?','保持同一景别，留一处停顿。|Keep the frame and leave a pause.'],
 ['现在|Today','我现在站在摊前，见人带着孩子来，会问一句。|At the stall these days, when a family comes by, I ask a question.','遇到带孩子的家长，你会问什么？|What do you ask families?','转到自己的手。|Cut to your hands.'],
 ['原话|Close','买回去，谁来放？|Who’s going to set them off?','用你平时的说法结束。|End in your usual words.','回到柜台，保留现场声。|Return to the counter and keep the background sound.']
 ],'我家孩子也伤过。细节我就不讲了。|It happened to my kid, too. I’ll leave the details out.'],
 ['摆摊日常','Stall diary','拍了一下午，哪个摊是我的？|Which of these stalls is mine?','对照自己拍的两段素材，试试把手机转个方向。|Compare two clips from your own stall, then turn the camera around.',
 ['又拍了一下午上货。你猜哪个摊是我的？|I filmed deliveries all afternoon. Can you spot my stall?','上货、摆摊、放烟花，我手机里净是这些。|Deliveries, the stall, fireworks. That’s my entire camera roll.','今天我把手机转过来试试。|Today I’m turning the camera around.'],
 [
 ['开场|Opening','','打开相册你先看到什么？|What do you see in your camera roll?','自己的上货片段。|Your delivery clip.'],
 ['对照|Compare','你看，这段是上货，这段还是上货。|Watch this. A delivery. Next clip, another delivery.','哪两条最像？|Which two clips look alike?','并排放两段自己的上货视频。|Show two of your own clips side by side.'],
 ['困扰|Problem','翻到最后，我都认不出来是我家。|By the end, even I can’t tell it’s my stall.','这几条里少了什么？|What’s missing from these clips?','停在两段相似的画面。|Pause on the two similar frames.'],
 ['尝试|Try','这回手机往柜台里面摆，拍我自己。|This time I’m pointing the phone behind the counter, at me.','镜头朝里能拍到谁？|Who comes into view?','转向柜台内侧。|Turn toward the inside of the stall.'],
 ['尾句|Close','东西挑好了？我多问一句啊，买回去谁来放？|Found what you want? One more thing. Who’s going to set them off?','你习惯怎么接话？|How do you pick up the conversation?','摊主看向镜头外，等一句回答。|Look off frame and wait for a reply.']
 ],'这两段连着放，连我自己都认不出哪个摊是我的。|Play those back to back and even I can’t spot my own stall.']
 ]
 const accessLine=['说改好了的那个，我没给它接订单系统。|The bot that said “All fixed” had no access to orders.','说改好了的那个接了订单系统，可我没查变更记录。|The second bot had order access. I didn’t check the log.','我手里只有这两条回复。|All I have are the two replies.'][access]
 const claim=['两个客服都没接订单系统。|Neither bot had access to orders.',accessLine,'客服已经把订单上的地址改好了。|The bot updated the order address.']
 const review=[
 ['客服实测','Bot test',['新地址没给，它说改好了|“All fixed.” I hadn’t given it an address.','接了后台，怎么验收？|It has access. How do we check?','同一句改地址，两种回答|One request, two replies'][access],
 '把两段录屏并排放。店主能自己核对客服的话。|Replay the responses side by side so a shop owner can check the claim.',
 [access===0?'新地址我都没给，它回我一句，亲，已帮您修改。|I hadn’t given it an address. “All fixed for you!”':access===1?'客服接上了后台。我还漏看一样东西。|The bot had access. I missed one check.':'这两条回复，你会信哪一条？|Which of these replies would you trust?',
 '店主问我，挑客服照着调用榜买行不行。|A shop owner asked if they could just buy the most popular bot.',
 '给客服发个改地址的请求，你等它说完。|Ask a bot to change an address and let it finish.'],
 [
 ['开场|Open','','先放哪句原话？|Which line opens the piece?','两段录屏停在提问之前。|Pause both recordings before the request.'],
 ['同一问题|Request','我给两个客服发了同一句话，地址填错了，能改吗？|I sent both bots the same message. “Wrong address. Can I change it?”','你怎么问的？|What did you type?','并排显示同一行提问。|Show the same question twice.'],
 ['两条回复|Replies','左边找我要单号。右边说，亲，已帮您修改。|Left asked for the order number. Right said, “All fixed for you!”','它们分别怎么回？|How did they reply?','依次回放两段回复。|Play each reply in turn.'],
 ['核对范围|Evidence',accessLine,'这两条记录能证明什么？|What can the records establish?',access===2?'停在回复，不标注权限。|Freeze on the replies. Leave permissions open.':access?'标出已接入，日志待查。|Mark access confirmed, log pending.':'标出第二个客服未接后台。|Label the second bot’s missing access.'],
 ['验收|Check',access===2?'哪句让你觉得事儿办完了？光看这两条回复，谁知道订单改没改？|Which one sounds finished? Neither reply shows the order.':'下一笔测试订单。它说改完了，你打开后台，看看地址那栏。|Try a test order. When the bot says it’s done, check the address field in the order history.','店主可以自己查哪儿？|What can a shop owner check?','口播说明核对步骤。|Explain the check on camera.']
 ],accessLine]
 ]
 return {talk:(which?bot:talk).map(([a,b,c])=>[zh?a:b,t(c)]),claims:claim.map(t),pitches:(which?review:stall).map(([a,b,c,d,e,rows,edit])=>({label:zh?a:b,title:t(c),reason:t(d),opening:e.map(t),rows:rows.map(r=>r.map(t)),edit:t(edit)}))}
}
