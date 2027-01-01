// The lessons. All lesson content is in the first part; the engine is below it.
{
const W={ // word: characters, pinyin, English, tune of each syllable, memory tip
 nihao:['你好！','nǐ hǎo','Hello!','rise low','It’s written nǐ, but before another low word it rises: ní hǎo.'],
 xiexie:['谢谢！','xièxie','Thank you!','fall dot','Drop on the first part. The second part is short and light.'],
 bukeqi:['不客气！','bú kèqi','You’re welcome!','rise fall dot','Up, down, then a light ending.'],
 zaijian:['再见！','zàijiàn','Goodbye!','fall fall','Both parts drop.'],
 baibai:['拜拜！','báibái','Bye!','rise rise','It comes from English “bye-bye”. People say it all the time.'],
 ninhao:['您好！','nín hǎo','Hello! (polite)','rise low','For older people or customers. You only need to understand it.'],
 // lesson 2
 cha:['茶','chá','Tea','rise','Rises, like asking “huh?”'],
 shui:['水','shuǐ','Water','low','Stay low, at the bottom of your voice.'],
 he:['喝','hē','To drink','flat','High and flat.'],
 chi:['吃','chī','To eat','flat','High and flat.'],
 hao:['好！','hǎo','Okay!','low','It’s the same hǎo as in nǐ hǎo.'],
 chifan:['吃饭','chī fàn','To have a meal','flat fall','High, then drop. Fàn is a meal, or cooked rice.'],
 mifan:['米饭','mǐ fàn','Rice','low fall','Low, then drop.'],
 beizi:['杯子','bēi zi','A cup','flat dot','High, then a light ending.'],
 tingbudong:['听不懂。','tīng bu dǒng','I don’t understand.','flat dot low','High, light, then low. Word for word: listen, not, understand.'],
 chaxiexie:['茶，谢谢！','chá, xièxie','Tea, thanks!','rise fall dot','Up, then the thank you that you know.'],
 shuixiexie:['水，谢谢！','shuǐ, xièxie','Water, thanks!','low fall dot','Low, then the thank you that you know.'],
 haoxiexie:['好，谢谢！','hǎo, xièxie','Okay, thanks!','low fall dot','Low, then the thank you that you know.']};
// Rough English spelling of the sound, and what the pinyin letters hide. Checked against UC San Diego's pinyin guide (pages.ucsd.edu/~dkjordan/chin/pinyin2.html).
const SOUND={nihao:['nee how'],xiexie:['shyeh shyeh','The x is a soft “sh”, said with a smile.'],bukeqi:['boo kuh chee','The q is a light “ch”, not a “k”.'],zaijian:['dzeye jyen','Z is “dz”, and jiàn rhymes with “yen”.'],baibai:['bye bye'],ninhao:['neen how'],
 cha:['chah'],shui:['shway'],he:['huh','The e isn’t “ee”.'],chi:['chr','The i isn’t “ee”. Curl your tongue back and hold the “r”.'],hao:['how'],chifan:['chr fahn','Not “chee”: the i is just a held “r”.'],mifan:['mee fahn'],beizi:['bay dzz','The i in zi is a buzz, not “ee”.'],tingbudong:['ting boo doong']};
const sounds=w=>SOUND[w]?`Sounds a bit like <b>“${SOUND[w][0]}”</b>.${SOUND[w][1]?' '+SOUND[w][1]:''}`:'';
// Lines only the other person says: characters, pinyin, English
const LINES={hecha:['喝茶？','hē chá?','Some tea?'],heshui:['喝水？','hē shuǐ?','Some water?'],offer:['喝茶？喝水？','hē chá? hē shuǐ?','Tea? Water?'],chifanq:['吃饭？','chī fàn?','Want to eat?'],chimifan:['吃米饭？','chī mǐ fàn?','Want some rice?'],wodebeizi:['我的杯子。','wǒ de bēi zi.','My cup.'],
 hard1:['你想不想吃点儿东西？','nǐ xiǎng bu xiǎng chī diǎnr dōngxi?','Would you like something to eat?'],hard2:['你今天怎么这么晚才来啊？','nǐ jīntiān zěnme zhème wǎn cái lái a?','How come you’re so late today?'],hard3:['外面是不是特别冷？','wàimiàn shì bu shì tèbié lěng?','Is it really cold outside?']};
const TXT=k=>W[k]||LINES[k];
// Every word inside an answer can be pointed at or tapped. Word: characters, pinyin, meaning, rough English sound, tune, extra note
const WD={ni:['你','nǐ','you','nee','low'],ni2:['你','nǐ','you','nee','rise','It’s written nǐ, but it rises here because another low word follows.'],nin:['您','nín','you (polite)','neen','rise'],hao:['好','hǎo','good, okay','how','low'],xiexie:['谢谢','xièxie','thanks','shyeh shyeh','fall dot'],
 bu:['不','bú','not','boo','rise'],keqi:['客气','kèqi','polite','kuh chee','fall dot','“Not polite” means “no need to be so polite”.'],zai:['再','zài','again','dzeye','fall'],jian:['见','jiàn','to see','jyen','fall','“Again see” is “see you again”.'],baibai:['拜拜','báibái','bye','bye bye','rise rise'],
 cha:['茶','chá','tea','chah','rise'],shui:['水','shuǐ','water','shway','low'],he:['喝','hē','to drink','huh','flat'],chi:['吃','chī','to eat','chr','flat','Not “chee”.'],fan:['饭','fàn','a meal, or cooked rice','fahn','fall','“Ah” as in “father”, not like the English word “fan”.'],
 mi:['米','mǐ','rice, the grain','mee','low'],mifan:['米饭','mǐ fàn','cooked rice','mee fahn','low fall'],beizi:['杯子','bēi zi','a cup','bay dzz','flat dot'],ting:['听','tīng','to listen','ting','flat'],bu2:['不','bu','not','boo','dot'],dong:['懂','dǒng','to understand','doong','low'],
 xiangbuxiang:['想不想','xiǎng bu xiǎng','want or not?','shyahng boo shyahng','low dot low'],dianr:['点儿','diǎnr','a little, some','dyar','low'],dongxi:['东西','dōngxi','thing, something','doong shee','flat dot'],jintian:['今天','jīntiān','today','jeen tyen','flat flat'],zenme:['怎么','zěnme','how come','dzun muh','low dot'],
 zhemewan:['这么晚','zhème wǎn','this late','juh muh wahn','fall dot low'],cai:['才','cái','only now','tseye','rise'],lai:['来','lái','to come','lie','rise'],a:['啊','a','adds feeling, no meaning of its own','ah','dot'],waimian:['外面','wàimiàn','outside','why myen','fall fall'],
 shibushi:['是不是','shì bu shì','is it or not?','shr boo shr','fall dot fall'],tebie:['特别','tèbié','especially, really','tuh byeh','fall rise'],leng:['冷','lěng','cold','lung','low'],wode:['我的','wǒ de','my','waw duh','low dot']};
const SEN={nihao:'ni2 hao',xiexie:'xiexie',bukeqi:'bu keqi',zaijian:'zai jian',baibai:'baibai',ninhao:'nin hao',cha:'cha',shui:'shui',he:'he',chi:'chi',hao:'hao',chifan:'chi fan',mifan:'mi fan',beizi:'beizi',tingbudong:'ting bu2 dong',chaxiexie:'cha xiexie',shuixiexie:'shui xiexie',haoxiexie:'hao xiexie',
 hecha:'he cha',heshui:'he shui',offer:'he cha he shui',chifanq:'chi fan',chimifan:'chi mifan',wodebeizi:'wode beizi',hard1:'ni2 xiangbuxiang chi dianr dongxi',hard2:'ni jintian zenme zhemewan cai lai a',hard3:'waimian shibushi tebie leng'};
// A short full sentence for words that are only one piece: shown with the right answer
const FULL={cha:'hecha',he:'hecha',shui:'heshui',chi:'chifanq',mifan:'chimifan',beizi:'wodebeizi',hao:'haoxiexie'};
const words=k=>{let p=TXT(k)[1],o='',at=0;SEN[k].split(' ').forEach((w,i)=>{const n=p.toLowerCase().indexOf(WD[w][1],at);if(n<0)throw Error('word '+k+' '+w);o+=p.slice(at,n)+`<button class="wd" data-wd="${k}.${i}" aria-haspopup="true">${WD[w][1]}</button>`;at=n+WD[w][1].length});return(o+p.slice(at)).replace(/(<button[^>]*>[^<]*<\/button>)([?!.,]+)/g,'<span class="nw">$1$2</span>')};
const fullLine=k=>FULL[k]?`<div class="full"><span>In a full sentence</span><div class="py">${words(FULL[k])}</div><div class="en">${TXT(FULL[k])[2]}</div><button class="opt" data-line="${FULL[k]}" aria-label="Hear the full sentence">${I.ear}</button></div>`:'';
const TONE={flat:['妈','mā','mom','High and flat. Hold it like one long note.'],rise:['麻','má','hemp','Rises, like asking “huh?”'],low:['马','mǎ','horse','Stays low, at the bottom of your voice.'],fall:['骂','mà','to scold','Drops fast, like a firm “no!”']};
const NAME={flat:'High and flat',rise:'Rising',low:'Low',fall:'Falling'};
// "What did they say?": hear a line or two with nothing written, think, then pick the meaning. from: the lesson it needs. The right answer is written first and gets shuffled.
const SAID=[
{id:'y11',from:1,cs:['bukeqi'],o:['You’re welcome','Thank you','Goodbye'],why:'It’s the answer to “thank you”.'},
{id:'y12',from:1,cs:['nihao','xiexie'],o:['Hello, and thank you','Hello, and goodbye','Thank you, and goodbye'],why:'The ending is xièxie, with the soft “sh”.'},
{id:'y13',from:1,cs:['bukeqi','baibai'],o:['You’re welcome. Bye!','Thank you. Bye!','Hello. You’re welcome!'],why:'Listen for the answer to “thank you” at the start.'},
{id:'y14',from:1,cs:['xiexie','zaijian'],o:['Thank you. Goodbye!','You’re welcome. Goodbye!','Hello. Thank you!'],why:'The first word starts with a soft “sh”.'},
{id:'y15',from:1,cs:['ninhao'],o:['A polite hello','A friendly bye','A polite thank you'],why:'The last part is hǎo, as in nǐ hǎo.'},
{id:'y16',from:1,cs:['nihao','zaijian'],o:['Hello. Goodbye!','Hello. Thank you!','You’re welcome. Goodbye!'],why:'Both parts of the last word drop.'},
{id:'y21',from:2,v:'f',cs:['heshui'],o:['Some water?','Some tea?','Want to eat?'],why:'The drink stays low: shuǐ.'},
{id:'y22',from:2,v:'f',cs:['chimifan'],o:['Want some rice?','Want some tea?','Want some water?'],why:'It starts with chī, to eat.'},
{id:'y23',from:2,v:'f',cs:['wodebeizi'],o:['My cup','My rice','My tea'],why:'The end is bēi zi. Which thing on the table is that?',g:'There’s a new word in this one, but you know the rest. What did they say?'},
{id:'y24',from:2,v:'f',cs:['nihao','chifanq'],o:['Hello! Want to eat?','Hello! Some water?','Thanks! Want to eat?'],why:'After hello, listen for chī or hē.'},
{id:'y25',from:2,v:'f',cs:['offer'],o:['Tea? Or water?','Rice? Or tea?','Water? Or rice?'],why:'You hear hē, to drink, twice.'},
{id:'y26',from:2,v:'f',cs:['bukeqi','hecha'],o:['You’re welcome. Some tea?','You’re welcome. Some water?','Hello. Some tea?'],why:'The drink at the end rises: chá.'},
{id:'y27',from:2,v:'f',cs:['xiexie','baibai'],o:['Thanks. Bye!','Hello. Bye!','Thanks. Want to eat?'],why:'The last word sounds like English “bye-bye”.'}];
const said=(id,x)=>{const q=SAID.find(q=>q.id==id),k=(+id.slice(1))%3;return{k:'pick',said:1,g:'What did they say?',...q,x:q.v?0:x,les:q.from,o:q.o.map((_,i)=>q.o[(i+k)%3]),r:(3-k)%3}};
const STEPS1=[
{id:'watch',k:'watch',sec:'Listen first',g:'You’re coming home. Someone’s at the door. Just listen, you don’t need to understand it yet.',seq:[['them','nihao',0],['me','nihao',0],['me','xiexie',1],['them','bukeqi',1],['them','zaijian',2],['me','zaijian',2]]},
{id:'q-door',k:'pick',g:'What did your neighbor do for you?',o:['Held the door','Sold you something','Asked your name'],r:0,why:'Look at the door in the picture.',pose:1},
{id:'voice',k:'voice',sec:'Your voice',g:'Which voice is easier for you to copy? Tap to hear them. You can change it later.'},
{id:'i-tune',k:'info',sec:'The tunes',g:'In Mandarin, the tune is part of the word. Change the tune and you get a different word. There are four tunes. We’ll start with two.',b:'Let me hear them'},
{id:'meet-1',k:'meet',ts:['flat','low'],g:'Tap both lines. One is high, one is low.'},
...[['flat',0],['low',1],['low',2],['flat',3]].map(([t,i])=>({id:'t'+i,k:'tone',t,o:['flat','low']})),
{id:'meet-2',k:'meet',ts:['fall'],g:'Here’s another tune. It drops, like a firm “no!”'},
...['fall','low','fall','flat'].map((t,i)=>({id:'t'+(4+i),k:'tone',t,x:i==2,o:['flat','low','fall']})),
{id:'meet-3',k:'meet',ts:['rise'],g:'And the last one. It rises, like asking “huh?”'},
...['rise','fall','low','rise','flat'].map((t,i)=>({id:'t'+(8+i),k:'tone',t,x:i==0||i==3,o:['flat','rise','low','fall']})),
...['fall','rise','flat','low'].map(t=>({id:'c-'+t,k:'copy',t,g:t=='fall'?'Your turn to make the tunes. Copy this one.':'Copy this one.'})),
{id:'w1',k:'teach',sec:'Your first words',w:'nihao',g:'This is what your neighbor said first. Tap any underlined word to see what it means.'},
{id:'c1',k:'copy',w:'nihao',g:'Say hello.'},
{id:'w2',k:'teach',w:'xiexie',g:'They held the door, so you said this.',pose:1},
{id:'c2',k:'copy',w:'xiexie',g:'Say thank you.',pose:1},
{id:'p1',k:'pick',p:['xiexie','nihao','zaijian'],clip:'nihao',g:'Which one did you hear?',o:['Thank you','Hello','Goodbye'],r:1,why:'It’s the first thing your neighbor said.',c:'nihao'},
{id:'x1',k:'pick',clip:'xiexie',g:'Tricky spelling: xièxie starts with an x. What does that x sound like?',o:['“ks”, as in box','A soft “sh”','“z”, as in xylophone'],r:1,yes:'Yes, xièxie starts with a soft “sh”.',why:'Listen to the very start of the word.',c:'xiexie'},
{id:'w3',k:'teach',w:'bukeqi',g:'You said thank you, and they answered with this.',pose:1},
{id:'c3',k:'copy',w:'bukeqi',g:'Now you say it.',pose:1},
{id:'w4',k:'teach',w:'zaijian',g:'And this is how you both left.',pose:2},
{id:'c4',k:'copy',w:'zaijian',g:'Say goodbye.',pose:2},
{id:'p2',k:'pick',x:1,p:['bukeqi','zaijian','nihao'],clip:'bukeqi',g:'What does this mean?',o:['You’re welcome','Goodbye','Hello'],r:0,why:'It’s the answer to “thank you”.',c:'bukeqi'},
{id:'p3',k:'pick',x:1,p:['nihao','bukeqi','xiexie'],clip:'xiexie',g:'And this one?',o:['Hello','You’re welcome','Thank you'],r:2,why:'You say it when someone helps you.',c:'xiexie'},
// Tap the accent: only words whose recording clearly follows the tones as written. ya: letters around the vowel that carries the mark
{id:'e1',k:'accent',sec:'Spot the accent',w:'xiexie',tip:'Drop, then a light ending with no mark. Now say it out loud.',ya:[['xi','e','','fall'],['xie']],g:'The little mark over a word shows its tune. Listen, then tap the mark you hear.'},
{id:'e2',k:'accent',w:'zaijian',tip:'Drop, then drop again. Now say it out loud.',ya:[['z','a','i','fall'],['ji','a','n','fall']],g:'This one has two marks. Do them one at a time.'},
{id:'nin',k:'teach',w:'ninhao',g:'One just for your ears. You may hear this polite hello. You don’t have to say it.'},
{id:'e3',k:'accent',w:'ninhao',tip:'Up, then low.',ya:[['n','i','n','rise'],['h','a','o','low']],g:'Which marks do you hear in the polite hello?'},
{...said('y12'),sec:'What did they say?'},
said('y11',1),
{id:'r1',k:'reply',sec:'Quick replies',them:'nihao',need:'nihao',g:'Answer your neighbor.'},
{id:'r2',k:'reply',need:'xiexie',pose:1,g:'They’re holding the door for you. What do you say?'},
{id:'r3',k:'reply',them:'xiexie',need:'bukeqi',g:'This time you helped, and they thank you. Answer them.'},
{id:'r4',k:'reply',them:'zaijian',need:'zaijian',ok:['baibai'],pose:2,g:'They’re leaving. Answer them.'},
{id:'i-talk',k:'info',sec:'The conversation',g:'Now put it together. Your neighbor talks, you answer out loud. If you get stuck, there’s help.',b:'I’m ready'},
{id:'a1',k:'reply',conv:1,them:'nihao',need:'nihao',g:'Your turn.'},
{id:'a2',k:'reply',conv:1,need:'xiexie',pose:1,g:'They hold the door open.'},
{id:'a3',k:'reply',conv:1,them:'bukeqi',and:'zaijian',need:'zaijian',ok:['baibai'],pose:2,g:'They’re heading off.'},
{id:'i-again',k:'info',g:'You did it. Once more, a little harder: the spelling is hidden, and there’s one surprise.',b:'Go'},
{id:'b1',k:'reply',conv:1,bare:1,them:'nihao',need:'nihao',g:'Your turn.'},
{id:'b2',k:'reply',conv:1,bare:1,need:'xiexie',pose:1,g:'The door again.'},
{id:'b3',k:'reply',conv:1,bare:1,them:'bukeqi',and:'baibai',need:'baibai',ok:['zaijian'],pose:2,rg:'They’re waving. What do you say back?',alt:'zaijian',g:'That last word was new! They’re waving. What could you say back?'},
{id:'review',k:'review',g:'Here’s how your conversation went.'},
{id:'w5',k:'teach',sec:'One more word',w:'baibai',g:'That was the surprise. It’s the everyday goodbye, so use this one by default. Zàijiàn (goodbye) is a bit more formal.',pose:2},
{id:'c5',k:'copy',w:'baibai',g:'Say bye.',pose:2},
{...said('y13'),sec:'What did they say?'},
{id:'watch2',k:'watch',g:'Listen to the first conversation again. You’ll understand all of it now.',seq:[['them','nihao',0],['me','nihao',0],['me','xiexie',1],['them','bukeqi',1],['them','zaijian',2],['me','zaijian',2]],full:1},
{id:'z1',k:'reply',quiz:1,sec:'Quick quiz',need:'xiexie',g:'How do you say “thank you”?'},
{id:'z2',k:'reply',quiz:1,them:'xiexie',need:'bukeqi',g:'Someone says this to you. What do you say?'},
{id:'z3',k:'tone',quiz:1,t:'low',o:['flat','rise','low','fall']},
{id:'z4',k:'pick',x:1,p:['nihao','baibai','xiexie'],quiz:1,clip:'baibai',g:'What does this mean?',o:['Hello','Bye','Thank you'],r:1,why:'You say it when you leave.',c:'baibai'},
{id:'z5',k:'pick',quiz:1,g:'Your neighbor’s grandmother opens the door. Which hello is the polite one?',o:['nín hǎo','báibái','xièxie'],r:0,why:'It’s the polite hello you heard earlier.',c:'ninhao'},
{id:'score',k:'score',b:'Keep going'}];
const REPLAY1=['b1','b2','b3','review','t2','t8','t6','t0','t11','t4','t5','t12','e1','e2','e3','z1','z2','z4','z5'];
const DRILL1={tones:['t1','t4','t8','t0','t6','t11','t9','t12','c-fall','c-rise','c-flat','c-low','e1','e2','e3'],words:['c1','c2','c3','c4','c5','x1','p1','p2','p3','z4'],talk:['r1','r2','r3','r4','b1','b2','b3','review']};
// ---------- lesson 2 ----------
const DRINK={need:'chaxiexie',ok:['shuixiexie','cha','shui']},SURE={need:'haoxiexie',ok:['hao','xiexie']},LOST={need:'tingbudong'};
const TALK2=[['them','nihao',0],['me','nihao',0],['them','offer',1],['me','chaxiexie',1],['them','bukeqi',1],['them','hard1',2],['me','tingbudong',2],['them','chifanq',2],['me','haoxiexie',2],['them','zaijian',0],['me','zaijian',0]];
const STEPS2=[
{id:'m1',k:'reply',sec:'Warm-up',them:'nihao',need:'nihao',g:'You’re visiting a friend. Answer them.'},
{id:'m2',k:'reply',need:'xiexie',pose:1,g:'They hand you something. What do you say?'},
{id:'m3',k:'reply',them:'xiexie',need:'bukeqi',g:'Now they thank you. Answer them.'},
{id:'watch',k:'watch',sec:'Listen first',g:'Your friend offers you a drink, then says something that’s too hard on purpose. Just listen.',seq:TALK2},
{id:'q-offer',k:'pick',g:'What did your friend offer you first?',o:['Something to drink','A place to sit','A phone number'],r:0,why:'Look at the table in the picture.',pose:1},
{id:'w1',k:'teach',sec:'Drinks',w:'cha',g:'This is what’s in the teapot. Tap any underlined word to see what it means.',pose:1},
{id:'c1',k:'copy',w:'cha',g:'Say tea.',pose:1},
{id:'w2',k:'teach',w:'shui',g:'And this is what’s in the glass.',pose:1},
{id:'c2',k:'copy',w:'shui',g:'Say water.',pose:1},
{id:'p1',k:'pick',x:1,p:['cha','shui','beizi'],clip:'shui',g:'Which one did you hear?',o:['Tea','Water','A cup'],r:1,why:'This word stays low.',c:'shui'},
{id:'w3',k:'teach',w:'he',g:'Put this in front of a drink: hē chá means drink tea.',pose:1},
{id:'p2',k:'pick',v:'f',p:['shui','chifan','cha'],clip:'hecha',g:'What is your friend offering?',o:['Water','A meal','Tea'],r:2,why:'Listen to the last word. It goes up.',c:'cha'},
{id:'p3',k:'pick',v:'f',p:['shui','chifan','cha'],clip:'heshui',g:'And now?',o:['Water','A meal','Tea'],r:0,why:'Listen to the last word. It stays low.',c:'shui'},
{id:'w4',k:'teach',sec:'Eating',w:'chi',g:'The other half of a visit is food.',pose:2},
{id:'w5',k:'teach',w:'chifan',g:'Add fàn, a meal, and you get what people say all day long.',pose:2},
{id:'c5',k:'copy',w:'chifan',g:'Say have a meal.',pose:2},
{id:'x2',k:'pick',clip:'chi',g:'Tricky spelling: chī is written with an i. How does it really sound?',o:['“chee”','“chr”','“chai”'],r:1,yes:'Yes, chī sounds like “chr”.',why:'There’s no “ee” in it. Listen to how it ends.',c:'chi'},
{id:'w6',k:'teach',w:'mifan',g:'The same fàn is in the word for rice.',pose:2},
{id:'c6',k:'copy',w:'mifan',g:'Say rice.',pose:2},
{id:'w7',k:'teach',w:'beizi',g:'One more thing on the table.',pose:1},
{id:'p4',k:'pick',x:1,p:['mifan','beizi','cha'],clip:'mifan',g:'Which one did you hear?',o:['Rice','A cup','Tea'],r:0,why:'It ends like chī fàn.',c:'mifan'},
{id:'p5',k:'pick',p:['shui','mifan','beizi'],clip:'beizi',g:'And this one?',o:['Water','Rice','A cup'],r:2,why:'It starts high and ends light.',c:'beizi'},
{id:'w8',k:'teach',sec:'Two lifesavers',w:'hao',g:'You know this one from nǐ hǎo. On its own it means okay.'},
{id:'c8',k:'copy',w:'hao',g:'Say okay.'},
{id:'w9',k:'teach',w:'tingbudong',g:'When someone talks too fast, say this. They’ll make it easier.',pose:2},
{id:'c9',k:'copy',w:'tingbudong',g:'Say you don’t understand.',pose:2},
{id:'i-puff',k:'info',sec:'A puff of air',g:'Hold your hand in front of your mouth. In Mandarin, b, d and g have no puff of air. P, t and k have a strong one, so tīng blows on your hand and bēi doesn’t.',b:'Let me hear them'},
{id:'f1',k:'pick',clip:'beizi',g:'Listen to how it starts. Is there a puff of air?',o:['Yes, a puff','No puff'],r:1,why:'It starts with b, and b has no puff.',c:'beizi'},
{id:'f2',k:'pick',clip:'tingbudong',g:'And this one?',o:['Yes, a puff','No puff'],r:0,why:'It starts with t, and t has a strong puff.',c:'tingbudong'},
{id:'e1',k:'accent',sec:'Spot the accent',w:'cha',tip:'It goes up. Now say it out loud.',ya:[['ch','a','','rise']],g:'Listen, then tap the mark you hear.'},
{id:'e2',k:'accent',w:'chifan',tip:'High and flat, then drop. Now say it out loud.',ya:[['ch','i','','flat'],['f','a','n','fall']],g:'Two marks this time. Do them one at a time.'},
{...said('y21'),sec:'What did they say?'},
said('y22'),
said('y23'),
said('y24'),
{id:'r1',k:'reply',sec:'Quick replies',them:'heshui',...SURE,ok:['hao','shuixiexie','shui','xiexie'],pose:1,g:'Your friend offers water. Say okay, thanks.'},
{id:'r2',k:'reply',them:'offer',...DRINK,pose:1,g:'Tea or water? Pick one and say thanks.'},
{id:'r3',k:'reply',them:'hard2',...LOST,pose:2,g:'Way too fast! What can you say?'},
{id:'r4',k:'reply',them:'chifanq',...SURE,pose:2,g:'Your friend asks if you want to eat. Say okay, thanks.'},
{id:'i-talk',k:'info',sec:'The conversation',g:'Now put it together. Your friend talks, you answer out loud. One line will be too hard on purpose.',b:'I’m ready'},
{id:'a1',k:'reply',conv:1,them:'nihao',need:'nihao',g:'Your friend opens the door.'},
{id:'a2',k:'reply',conv:1,them:'offer',...DRINK,pose:1,g:'Pick a drink.'},
{id:'a3',k:'reply',conv:1,them:'bukeqi',and:'hard1',...LOST,pose:2,g:'Did you get that last part? It’s fine if you didn’t.'},
{id:'a4',k:'reply',conv:1,them:'chifanq',...SURE,pose:2,g:'They made it easier for you.'},
{id:'a5',k:'reply',conv:1,them:'zaijian',need:'zaijian',ok:['baibai'],g:'Time to go. You know this one from lesson 1.'},
{id:'i-again',k:'info',g:'You did it. Once more, a little harder: the spelling is hidden, and your friend changes a few things.',b:'Go'},
{id:'b1',k:'reply',conv:1,bare:1,them:'nihao',need:'nihao',g:'Your turn.'},
{id:'b2',k:'reply',conv:1,bare:1,them:'hard3',...LOST,pose:2,g:'Answer your friend.'},
{id:'b3',k:'reply',conv:1,bare:1,them:'heshui',...SURE,ok:['hao','shuixiexie','shui','xiexie'],pose:1,g:'Easier now.'},
{id:'b4',k:'reply',conv:1,bare:1,them:'bukeqi',and:'chifanq',...SURE,pose:2,g:'Did you get the question?'},
{id:'b5',k:'reply',conv:1,bare:1,them:'baibai',need:'baibai',ok:['zaijian'],g:'They’re waving you off.'},
{id:'review',k:'review',g:'Here’s how your conversation went.'},
{id:'watch2',k:'watch',g:'Listen to the first conversation again. The hard line is still hard, and that’s fine.',seq:TALK2},
{id:'z1',k:'reply',quiz:1,sec:'Quick quiz',need:'shui',ok:['shuixiexie'],pose:1,g:'How do you say “water”?'},
{id:'z2',k:'reply',quiz:1,them:'offer',...DRINK,pose:1,g:'Your friend asks this. What do you say?'},
{id:'z3',k:'pick',quiz:1,g:'Which word starts with a puff of air?',o:['bēi zi (a cup)','tīng bu dǒng (I don’t understand)'],r:1,why:'T has a puff, b doesn’t.',c:'tingbudong'},
{id:'z4',k:'reply',quiz:1,them:'hard1',...LOST,pose:2,g:'Too fast! What do you say?'},
{id:'z5',k:'pick',quiz:1,x:1,p:['cha','chifan','beizi'],clip:'chifan',g:'What does this mean?',o:['Tea','To have a meal','A cup'],r:1,why:'Chī means eat.',c:'chifan'},
{id:'score',k:'score',b:'Keep going'}];
const REPLAY2=['b1','b2','b3','b4','b5','review','a2','a3','p1','p2','p3','f1','f2','e1','e2','c1','c2','c9','z1','z2','z3','z4','z5'];
const DRILL2={tones:['e1','e2','c1','c2','f1','f2'],words:['c1','c2','c5','c6','c8','c9','x2','p1','p2','p3','p4','p5','z5'],talk:['r1','r2','r3','r4','b1','b2','b3','b4','b5','review']};

// ---------- the list of lessons ----------
// opts: wrong answers to offer; hear: what the listening check may answer; v: the other person's voice
const LESSON={
1:{steps:STEPS1,replay:REPLAY1,drill:DRILL1,name:'Hello',title:'Meet your neighbor',won:'You had your first conversation!',can:'You can say hello, thank you, you’re welcome and bye. Come back tomorrow for a short daily practice.',intro:'No Mandarin needed. In about 20 minutes you’ll have a short, real conversation.',who:'Neighbor',v:'n',opts:['nihao','xiexie','bukeqi','zaijian'],words:['nihao','xiexie','bukeqi','zaijian','baibai','ninhao'],say:['nihao','xiexie','bukeqi','zaijian','baibai'],hear:['nihao','xiexie','bukeqi','zaijian','baibai']},
2:{steps:STEPS2,replay:REPLAY2,drill:DRILL2,name:'Drinks',title:'A friend offers a drink',won:'You picked a drink in Mandarin!',can:'You can pick a drink, say okay, and tell someone you don’t understand. Come back tomorrow for a short daily practice.',intro:'Tea or water? In about 20 minutes you’ll choose one out loud, and know what to say when someone talks too fast.',who:'Friend',v:'f',opts:['chaxiexie','tingbudong','haoxiexie','nihao','bukeqi'],words:['cha','shui','he','chi','hao','chifan','mifan','beizi','tingbudong'],say:['cha','shui','hao','chifan','mifan','tingbudong','chaxiexie','haoxiexie'],match:['cha','shui','hao','chifan','mifan','tingbudong'],hear:['cha','shui','hao','chifan','mifan','beizi','he','chi','tingbudong','chaxiexie','shuixiexie','haoxiexie','nihao','xiexie','bukeqi','zaijian','baibai']}};
for(const[o,k]of[[W,'W'],[SOUND,'SOUND'],[LINES,'LINES'],[WD,'WD'],[SEN,'SEN'],[FULL,'FULL']])Object.assign(o,MORE[k]);
SAID.push(...MORE.SAID);Object.assign(LESSON,MORE.LESSON(said));
const DAYS=[0,1,3,7,14,30];

// ---------- daily practice ----------
// Old words in new places. les: whose scene and voice; from: the lesson you need to have finished; cr: the word it also counts for
const SIT=[
{id:'n1',from:1,les:2,need:'xiexie',pose:1,g:'Your friend pours you a drink. What do you say?'},
{id:'n2',from:1,les:2,them:'xiexie',need:'bukeqi',pose:2,g:'You brought dinner to your friend’s place. Answer them.'},
{id:'n3',from:1,les:2,them:'baibai',need:'baibai',ok:['zaijian'],g:'Dinner is over and you’re leaving. Answer your friend.'},
{id:'n4',from:1,les:1,them:'xiexie',need:'bukeqi',pose:1,g:'This time you helped your neighbor with a heavy bag. Answer them.'},
{id:'n5',from:1,les:2,them:'zaijian',need:'zaijian',ok:['baibai'],g:'Your friend has to go to work. Answer them.'},
{id:'n6',from:1,les:2,them:'nihao',need:'nihao',g:'You run into a friend at a tea shop. Answer them.'},
{id:'n7',from:2,les:2,them:'offer',need:'shuixiexie',ok:['shui'],cr:'shui',pose:1,g:'You’ve had enough tea today. Ask for the other one.'},
{id:'n8',from:2,les:2,them:'offer',need:'chaxiexie',ok:['cha'],cr:'cha',pose:1,g:'It’s cold out and you want something hot. Pick that one.'},
{id:'n9',from:2,les:2,them:'hard3',need:'tingbudong',pose:2,g:'Your friend is excited and talks fast. What can you say?'},
{id:'n10',from:2,les:2,them:'chifanq',need:'haoxiexie',ok:['hao'],cr:'hao',pose:2,g:'You’re hungry, and your friend asks you this. Say yes.'},
{id:'n11',from:2,les:2,them:'heshui',need:'haoxiexie',ok:['hao','shuixiexie','shui'],cr:'hao',pose:1,g:'You just climbed five floors. Say yes to your friend.'},
{id:'n12',from:2,les:2,them:'hard2',need:'tingbudong',pose:2,g:'You arrive late and your friend says something quickly. What can you say?'}];
SIT.push(...MORE.SIT);
const EAR=['ninhao','buhaoyisi'],HEARONLY=['ninhao','he','chi',...MORE.HEARONLY],TWIN={...MORE.TWIN,zaijian:'baibai',baibai:'zaijian',nihao:'ninhao',ninhao:'nihao',he:'shui',shui:'he',chi:'chifan',chifan:'chi'};
const lesOf=w=>+(Object.keys(LESSON).find(n=>LESSON[n].words.includes(w))||1),okOf=w=>({cha:['chaxiexie'],shui:['shuixiexie'],hao:['haoxiexie'],tingbudong:['duibuqitbd'],duibuqi:['duibuqitbd']}[w]||[]);
const ALLW=()=>Object.values(LESSON).flatMap(l=>l.words),plain=w=>{const e=W[w][2].replace(/[!.]/g,'');return/^I\b/.test(e)?e:e[0].toLowerCase()+e.slice(1)};
// Four words that need it most: say each from memory, then hear it later in another voice. Between them, four new situations.
function planDay(){const kn=ALLW().filter(w=>P.cards[w]),need=mix(kn).sort((a,b)=>P.cards[a].due-P.cards[b].due||P.cards[a].box-P.cards[b].box).slice(0,4),fin=Object.keys(LESSON).filter(n=>doneIn(n)).map(Number),last=P.sit||[];
 const say=need.filter(w=>!HEARONLY.includes(w)).map(w=>({id:'s-'+w,les:lesOf(w),k:'reply',need:w,ok:okOf(w),g:`From memory: how do you say “${plain(w)}”?`}));
 const hear=need.map((w,i)=>{const o=mix([w,...mix(kn.filter(z=>z!=w&&z!=TWIN[w])).slice(0,2)]);return{id:'h-'+w,les:1,k:'pick',x:i%2^1,clip:w,p:o,o:o.map(z=>W[z][2].replace(/[!.]/g,'')),r:o.indexOf(w),why:'Listen once more for the tune. '+W[w][4],c:w,g:'Which one did you hear?'}});
 const sit=mix(SIT.filter(s=>fin.includes(s.from))).sort((a,b)=>last.includes(a.id)-last.includes(b.id)||(P.cards[a.cr||a.need]?.due||0)-(P.cards[b.cr||b.need]?.due||0));const pick=[];for(const s of sit)if(pick.length<4&&!pick.some(q=>q.need==s.need))pick.push({...s,k:'reply'});
 P.sit=pick.map(s=>s.id);const lastY=P.saidL||[],ys=mix(SAID.filter(q=>fin.includes(q.from)&&q.cs.every(w=>!W[w]||P.cards[w]))).sort((a,b)=>lastY.includes(a.id)-lastY.includes(b.id)).slice(0,2);P.saidL=ys.map(q=>q.id);const first=hear.filter(h=>!say.some(q=>q.need==h.clip)),key=s=>s.cr||s.need||s.clip;let best=null,low=99;
 // never the same word twice in a row
 for(let t=0;t<60&&low;t++){const k=mix(pick),h=mix(hear.filter(x=>!first.includes(x))),a=[];for(let i=0;i<4;i++)a.push(say[i],k[i],i>1?h[i-2]:first[i]);a.push(...h.slice(2),...first.slice(2));const l=a.filter(Boolean),n=l.filter((x,i)=>i&&key(x)==key(l[i-1])).length+l.filter(x=>x.clip&&say.some(q=>q.need==x.clip)&&l.indexOf(x)<l.findIndex(q=>q.need==x.clip&&q.id[0]=='s')).length;if(n<low){low=n;best=l}}
 if(ys[0])best.splice(Math.min(5,best.length),0,said(ys[0].id,1));if(ys[1])best.push(said(ys[1].id));return[...best,{id:'dayend',k:'dayend',les:1}]}
function beginSaid(n){STEPS=mix(SAID.filter(q=>q.from==n)).map((q,i)=>said(q.id,i%2));LS=DAYLS;run={list:STEPS.map(s=>s.id),i:0,name:'What did they say?',day:1,res:{}};warm();enter()}
// Practice with words the learner picked. how: say them from memory, or hear them and pick the meaning
const learned=()=>ALLW().filter(w=>P.cards[w]);
function planPick(sel,how){const pool=[...new Set([...sel,...learned(),...ALLW()])],les=lesOf;
 const hear=(w,i)=>{const o=mix([w,...mix(pool.filter(z=>z!=w&&z!=TWIN[w]).slice(0,6)).slice(0,2)]);return{id:'h-'+w,les:1,k:'pick',x:i%2,clip:w,p:o,o:o.map(z=>W[z][2].replace(/[!.]/g,'')),r:o.indexOf(w),why:'Listen once more for the tune. '+W[w][4],c:w,g:'Which one did you hear?'}};
 return[...mix(sel).map((w,i)=>how=='hear'||EAR.includes(w)?hear(w,i):HEARONLY.includes(w)?{id:'s-'+w,les:les(w),k:'copy',w,g:`Say “${plain(w)}”.`}:{id:'s-'+w,les:les(w),k:'reply',need:w,ok:okOf(w),g:`How do you say “${plain(w)}”?`}),{id:'dayend',k:'dayend',les:1}]}
function beginPick(sel,how){STEPS=planPick(sel,how);LS=DAYLS;run={list:STEPS.map(s=>s.id),i:0,name:'Your words',day:1,res:{}};warm();enter()}
const here=()=>(run&&run.day&&STEPS.find(s=>s.id==run.list[run.i]?.replace('!','')))||{};
const DAYLS={words:[],get steps(){return STEPS},get v(){return LESSON[here().les||1].v},get who(){return LESSON[here().les||1].who},get at(){return here().les||1},get hear(){const n=Math.max(lesOf(here().need||here().w),...lessons().filter(doneIn),...(lab?.set||[]).map(lesOf));return[...new Set(lessons().filter(l=>l<=n).flatMap(l=>[...LESSON[l].hear,...(LESSON[l].hear2||[])]))]},get say(){return this.hear.filter(w=>P.cards[w])},
 get opts(){const w=here().need||'',big=w.length>6&&w.endsWith('xiexie');if(big)return['chaxiexie','tingbudong','haoxiexie','shuixiexie'];const f=z=>!HEARONLY.includes(z)&&z!=TWIN[w],k=ALLW().filter(z=>(P.cards[z]||z==w)&&f(z)),o=k.length>3?k:ALLW().filter(f),i=o.indexOf(w);return[...o.slice(i+2),...o.slice(0,i+2)]}};
function beginDay(){STEPS=planDay();LS=DAYLS;run={list:STEPS.map(s=>s.id),i:0,name:'Daily practice',day:1,res:{}};save();warm();enter()}
const leave=()=>{if(LS===DAYLS){LS=LESSON[P.les];STEPS=LS.steps}if(ret){const n=ret;ret=0;openLesson(n);save()}};
const inLesson=n=>{if(n!=P.les){const was=P.les;openLesson(n);ret=was}};
const mark=()=>{const t=today();P.days=[...new Set([...(P.days||[]),t])].slice(-400)};
const stuckWords=()=>ALLW().filter(w=>P.cards[w]?.box>=2);
const week=()=>{const t=today(),d=new Date(),n=(d.getDay()+6)%7,on=(P.days||[]);return`<div class="week" role="img" aria-label="Days you practiced this week: ${on.filter(x=>x>t-n-1&&x<=t).length}">${['M','T','W','T','F','S','S'].map((c,i)=>`<div class="${on.includes(t-n+i)?'on':''} ${i==n?'td':''}"><b>${on.includes(t-n+i)?I.star:''}</b>${c}</div>`).join('')}</div>`};

// ---------- saved progress ----------
const $=i=>A.querySelector('#'+i),A=document.getElementById('app'),KEY='mandarin-lesson-1';
let P={list:null,i:0,done:0,mode:'mic',cards:{},miss:{},med:[]};
const obj=v=>v&&typeof v=='object'&&!Array.isArray(v)?v:{};
try{const o=obj(JSON.parse(localStorage.getItem(KEY)||'{}'));P={...P,...o,far:Number.isInteger(o.far)?o.far:0,cards:obj(o.cards),miss:obj(o.miss),quiz:obj(o.quiz),med:Array.isArray(o.med)?o.med.filter(Number.isFinite):[],vr:Array.isArray(o.vr)?o.vr.filter(v=>Array.isArray(v)&&v.length==3&&v.every(z=>z>40&&z<900)):[],list:Array.isArray(o.list)?o.list:null,i:Number.isInteger(o.i)&&o.i>=0?o.i:0,talk:Array.isArray(o.talk)?o.talk:[]};
 for(const k in P.cards)if(!W[k]||!Number.isInteger(P.cards[k]?.box)||!Number.isFinite(P.cards[k].due))delete P.cards[k]}catch{}
const save=()=>{if(run&&run.main){P.list=run.list;P.i=run.i;P.far=run.far}try{localStorage.setItem(KEY,JSON.stringify(P))}catch{}};
// Each lesson keeps its own place. P always holds the open lesson's; the others wait in P.L.
const OWN={list:null,i:0,far:0,done:0,miss:{},quiz:{},talk:[],max:0,cur:0};
let LS,STEPS,REPLAY,DRILL;
function openLesson(n){if(!LESSON[n])n=1;const was=LESSON[P.les]?P.les:1;P.L=obj(P.L);if(n!=was){const o={};for(const k in OWN)o[k]=P[k];P.L[was]=o;const q=obj(P.L[n]);for(const k in OWN){const v=q[k],d=OWN[k];P[k]=k=='list'?(Array.isArray(v)?v:null):Array.isArray(d)?(Array.isArray(v)?v:[]):typeof d=='object'?{...obj(v)}:Number.isInteger(v)&&v>=0?v:d}delete P.L[n]}
 P.days=Array.isArray(P.days)?P.days.filter(Number.isInteger):[];P.sit=Array.isArray(P.sit)?P.sit:[];P.les=n;LS=LESSON[n];STEPS=LS.steps;REPLAY=LS.replay;DRILL=LS.drill;talk=P.talk||[];if(P.list&&(!P.list.every(x=>typeof x=='string'&&step(x))||P.i>=P.list.length)){P.list=null;P.i=0}}
const doneIn=n=>n==P.les?P.done:obj(obj(P.L)[n]).done;
const step=id=>{const b=id.endsWith('!'),s=STEPS.find(x=>x.id===(b?id.slice(0,-1):id));return s&&(b?{...s,back:1}:s)};
let run=null,ui={},talk=[],sheet=false,cards=null,token=0;
// Home has four tabs. pick: the screen where the learner chooses what to practice. ret: the lesson to go back to after practicing another one
let pick=null,ret=0,toast='';const TABS=['path','practice','sheet','voice'],tab=()=>TABS.includes(P.tab)?P.tab:'path';
let tapNow=0;const tapping=()=>tapNow||P.mode=='tap';const today=()=>{const d=new Date();return Math.floor((d-d.getTimezoneOffset()*6e4)/864e5)};
// ui.re: a step you went back to. It keeps its first result, so looking again never costs anything.
const lost=s=>{if(ui.re)return;ui.missed=1;P.cur=s.id};
const miss=k=>{if(ui.re||run?.day)return;P.miss[k]=(P.miss[k]||0)+1};
const card=(k,ok)=>{if(ui.re)return;if(run?.day&&!(k in run.res))run.res[k]=!!ok;const c=P.cards[k]||{box:0,due:today()};if(ok&&c.due>today())return;c.box=ok?Math.min(5,c.box+1):0;c.due=today()+(ok?DAYS[c.box]:0);P.cards[k]=c};
const due=()=>ALLW().filter(k=>P.cards[k]&&P.cards[k].due<=today());

// ---------- sound ----------
// Every clip is loaded and decoded before it's needed, so it starts as soon as you tap. One voice at a time, always.
const AC=window.AudioContext||window.webkitAudioContext;let ctx=null;try{ctx=new AC()}catch{}
const session=t=>{try{if(navigator.audioSession)navigator.audioSession.type=t}catch{}};session('playback');
let done=null,snd=0,node=null,lit='';const bufs={};
const src=(w,v,slow)=>`audio/${slow?'s-':''}${v||'n'}-${w}.mp3`;
// Clips of lessons 3 to 8 come in one bundle per lesson (packs.js says which)
const PK={},packs={};for(const n in PACKS)for(const c of PACKS[n].split(' '))PK[c]=n;
const pack=n=>packs[n]||(packs[n]=fetch(`audio/pack${n}.json`).then(r=>{if(!r.ok)throw 0;return r.json()}).catch(e=>{delete packs[n];throw e}));
const raw=u=>{const c=u.startsWith('audio/')?u.slice(6,-4):'',n=PK[c.replace(/^s-/,'')];return n?pack(n).then(j=>Uint8Array.from(atob(j[c]),x=>x.charCodeAt(0)).buffer):fetch(u).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()})};
const load=u=>bufs[u]||(bufs[u]=raw(u).then(a=>new Promise((y,n)=>ctx.decodeAudioData(a,y,n))).then(b=>{const d=b.getChannelData(0);let i=0;while(i<d.length&&Math.abs(d[i])<.012)i++;b.from=Math.max(0,i/b.sampleRate-.012);return b}).catch(e=>{delete bufs[u];throw e}));
const light=()=>{A.querySelectorAll('.playing').forEach(b=>b.classList.remove('playing'));if(lit)A.querySelector(lit)?.classList.add('playing')};
const stop=()=>{snd++;const n=node;node=null;if(n){n.onended=null;try{n.stop()}catch{}}lit='';light();const d=done;done=null;d?.(false)};
// true when the clip played to its end, false when something else took over. b = the button to light up
async function playUrl(u,b=''){stop();const me=snd;lit=b;light();
 const fail=()=>{if(me!=snd)return true;lit='';light();ui.nosound=1;if(run&&!sheet&&!ui.rec)draw();return true};
 try{if(ctx.state!='running')ctx.resume().catch(()=>{});const x=await load(u);if(me!=snd)return false;
  return await new Promise(res=>{let t;const end=ok=>{if(done!==end)return;done=null;node=null;clearTimeout(t);if(ok){lit='';light()}res(ok)};done=end;
   const n=node=ctx.createBufferSource();n.buffer=x;n.connect(ctx.destination);n.onended=()=>end(true);n.start(0,x.from);window.__heard?.(u);
   if(ui.nosound&&ctx.state=='running'){ui.nosound=0;if(run&&!sheet&&!ui.rec)draw()}
   t=setTimeout(()=>{const dead=ctx.state!='running';end(true);if(dead)fail()},(x.duration-x.from)*1000+1200)})}
 catch{return fail()}}
// Right and wrong sounds: two short bell notes up, or two soft low notes down. [start, pitch, length]
const chime=(notes,soft)=>{const R=ctx.sampleRate,b=ctx.createBuffer(1,Math.ceil(R*.62),R),d=b.getChannelData(0);for(const[at,f,len]of notes)for(let i=0;i<len*R;i++){const t=i/R,k=Math.floor(at*R)+i;if(k>=d.length)break;const e=Math.min(1,t/.006)*Math.exp(-t*(soft?9:7))*Math.min(1,(len-t)/.03);d[k]+=.3*e*(Math.sin(2*Math.PI*f*t)+(soft?.45:.25)*Math.sin(4*Math.PI*f*t)+(soft?.2:0)*Math.sin(6*Math.PI*f*t))}b.from=0;return b};
if(ctx){bufs['sfx-yes']=Promise.resolve(chime([[0,659,.3],[.12,988,.5]]));bufs['sfx-no']=Promise.resolve(chime([[0,247,.24],[.17,175,.42]],1))}
const ding=ok=>playUrl(ok?'sfx-yes':'sfx-no');
// The learner copies one voice. Listening questions bring in the other one too.
const mine=()=>P.voice=='m'?'m':'n',vo=s=>s.x?(mine()=='m'?'n':'m'):s.v||(s.k=='reply'?LS.v:s.k=='teach'?'n':mine());
const play=(w,{slow,v,b}={})=>playUrl(src(w,v,slow),b);
const wait=ms=>new Promise(r=>setTimeout(r,ms));

// ---------- microphone ----------
let rec=null;
// Opens the chosen microphone (P.dev), falling back to the computer's default one if it's gone. on(samples, loudness before boost)
async function openMic(gone){session('play-and-record');if(!navigator.mediaDevices?.getUserMedia)throw{name:'NoSupport'};
 const how={echoCancellation:!P.raw,noiseSuppression:!P.raw,autoGainControl:true};let st;
 try{st=await navigator.mediaDevices.getUserMedia({audio:P.dev?{...how,deviceId:{exact:P.dev}}:how})}
 catch(e){if(!P.dev||!['OverconstrainedError','NotFoundError'].includes(e?.name))throw e;st=await navigator.mediaDevices.getUserMedia({audio:how})}
 const end=()=>st.getTracks().forEach(t=>t.stop());if(gone()){end();throw{name:'gone'}}
 let ac=new AC();await Promise.race([ac.resume(),wait(1500)]).catch(()=>{});let own=1;if(ac.state!='running'&&ctx?.state=='running'){ac.close();ac=ctx;own=0}
 const inp=ac.createMediaStreamSource(st),sp=ac.createScriptProcessor(2048,1,1),o={st,rate:ac.sampleRate,on:null,close(){sp.onaudioprocess=null;sp.disconnect();inp.disconnect();end();session('playback');if(own)ac.close()}};
 sp.onaudioprocess=e=>{const x=e.inputBuffer.getChannelData(0),d=new Float32Array(x.length),g=P.gain||1;let s=0;for(let i=0;i<x.length;i++){s+=x[i]*x[i];d[i]=Math.max(-1,Math.min(1,x[i]*g))}o.on?.(d,Math.sqrt(s/x.length))};
 inp.connect(sp);sp.connect(ac.destination);return o}
async function listen(onlevel,gone,open){const m=await openMic(gone);open();const buf=[];let n=0,loud=0,quiet=0,floor=.004;
 return new Promise(res=>{const fin=()=>{if(!rec)return;rec=null;m.close();const x=new Float32Array(n);let o=0;for(const b of buf){x.set(b,o);o+=b.length}res({x,rate:m.rate})};
  rec={fin};if(gone())return fin();m.on=(d,raw)=>{buf.push(d);n+=d.length;const s=raw*(P.gain||1),sec=d.length/m.rate;
   if(n/m.rate<.3)floor=Math.max(.002,Math.min(floor*1.5,s));if(s>Math.max(.008,floor*3)){loud+=sec;quiet=0}else quiet+=sec;onlevel(Math.min(1,s*9));
   if((loud>.16&&quiet>.95)||n/m.rate>6)fin()}})}
const wav=(x,r)=>{const b=new DataView(new ArrayBuffer(44+x.length*2)),s=(o,t)=>[...t].forEach((c,i)=>b.setUint8(o+i,c.charCodeAt(0)));s(0,'RIFF');b.setUint32(4,36+x.length*2,true);s(8,'WAVEfmt ');b.setUint32(16,16,true);b.setUint16(20,1,true);b.setUint16(22,1,true);b.setUint32(24,r,true);b.setUint32(28,r*2,true);b.setUint16(32,2,true);b.setUint16(34,16,true);s(36,'data');b.setUint32(40,x.length*2,true);let m=.05;for(const v of x)m=Math.max(m,Math.abs(v));x.forEach((v,i)=>b.setInt16(44+i*2,v/m*28000,true));return URL.createObjectURL(new Blob([b],{type:'audio/wav'}))};
const ref=()=>{const m=[...P.med].sort((a,b)=>a-b);return m.length>2?m[m.length>>1]:0};
// Borders between the parts of each example recording, in hundredths of a second, and that recording's full length
const CUT={yiersan:[[41,103],150],siwuliu:[[49,99],138],qibajiushi:[[26,52,78],108],sanlingba:[[28,47],65],wulinger:[[20,41],62],liusijiu:[[30,53],84],qisanling:[[43,70],99],mandianr:[[32,42],77],mama:[[37],53],baba:[[43],69],pengyou:[[48],62],laoshi:[[36],65],gege:[[31],59],jiejie:[[44],84],didi:[[24],49],meimei:[[46],73],womama:[[22,58],80],wopengyou:[[19,58],74],wojiejie:[[27,48],71],zaishuoyibian:[[30,41,56],79],meiyou:[[27],41],wobuzhidao:[[23,42,59],94],meicuo:[[42],74],shouji:[[46],72],pingguo:[[50],77],diannao:[[30],57],zhegezenmeshuo:[[17,27,41,55],85],duibuqi:[[22,44],83],meiguanxi:[[20,44],62],duibuqitbd:[[15,33,58,96,110],132],xiexie:[[32],64],bukeqi:[[17,43],77],zaijian:[[23],55],baibai:[[17],55],nihao:[[24],62],chifan:[[32],74],mifan:[[24],66],ninhao:[[26],75],beizi:[[27],46],tingbudong:[[27,36],68],chaxiexie:[[64,107],140],shuixiexie:[[60,89],111],haoxiexie:[[60,107],153]},EX={};
const cutOne=k=>EX[k]?Promise.resolve():load(src(k)).then(b=>{const y=DSP.trim(DSP.resample(b.getChannelData(0),b.sampleRate)),F=DSP.mfcc(y);EX[k]={F,y,b:CUT[k][0].map(c=>Math.round(c*F.length/CUT[k][1]))}});
const cut=()=>{for(const k in CUT)if(LS.hear.includes(k)||LS.words.includes(k))cutOne(k).catch(()=>{})};
function shape(k,y,p,tone){if(TONE[k]||SAY[k].length==1){const v=DSP.pieces(y,p,[0,p.at+p.line.length]);v.as=tone?.t||'unsure';return v}
 const n=SAY[k].length,F=DSP.mfcc(y),L=F.length;return DSP.pieces(y,p,EX[k]?DSP.borders(F,EX[k].F,EX[k].b):Array.from({length:n+1},(_,i)=>Math.round(i*L/n)))}
// Turn a recording into {none|unsure|word, pitch line}
function judge(r,want){const y=DSP.trim(DSP.resample(r.x,r.rate)),o={url:wav(r.x,r.rate)};if(!y)return{...o,none:1};
 const p=DSP.pitch(y);if(p){o.draw=k=>shape(k,y,p,o.tone);o.tone=DSP.tone(p,ref());P.med.push(Math.round(p.med));P.med=P.med.slice(-25);P.vr=[...(P.vr||[]),DSP.voiceOf(p)].slice(-15)}
 if(want&&netFor())hear2(r,y,want,o);
 if(o.word&&p&&TM&&WANT[o.word])toneTip(o,y,p);return o}
// The small word listener (words.json). It gives every word a score from 0 to 1. Listens twice when there was a pause, as in “chá … xièxie”.
// Lessons 1 and 2 use the first listener. Everything with newer words uses the second (words2.json), which knows all of level 0.
let NET=null,NET2=null;for(const[f,put]of[['words.json',n=>NET=n],['words2.json',n=>NET2=n]])fetch(f).then(r=>r.json()).then(j=>put({...DSP.openNet(j),r:j.r})).catch(()=>{});
const netFor=()=>{const h=LS.hear;return NET&&h.every(k=>NET.c.includes(k))?NET:NET2};
const N_OK=.25,N_SAY=.6,ready=()=>netFor();
function hear2(r,y,want,o){const M=netFor(),min=M.r?M.r[2]:N_OK,only=q=>{if(!M.r)return q;let s=0,t=0;for(const k in q)t+=q[k];for(const k of LS.hear)s+=q[k]||0;const u=q.other||0,z=s+M.r[1]*u+M.r[0]*Math.max(0,t-s-u),n={other:M.r[1]*u/z};for(const k of LS.hear)n[k]=(q[k]||0)/z;return n};
 const long=DSP.trim(DSP.resample(r.x,r.rate),92),R=[y,...(long&&long.length>y.length+2400?[long]:[])].map(v=>only(DSP.net(DSP.squeeze(DSP.mfcc(v)),M))),p=k=>Math.max(...R.map(q=>q[k]||0));
 const all=LS.hear.map(k=>[k,p(k)]).sort((a,b)=>b[1]-a[1]),w=all.find(e=>want.includes(e[0]));o.m=[...all,['x_',p('other')]].sort((a,b)=>b[1]-a[1]).map(([k,v])=>[k,8.2-4.8*v]);
 if(w&&w[1]>=min&&all[0][1]<=2*w[1])o.word=w[0];else if(all[0][1]>=N_SAY)o.word=all[0][0];else o.unsure=1}
// Tunes checked inside whole words, all four tones (tones.js, tones.json). null = part not checked: light endings, and the second bái, which people often don't raise.
// Only words tested so far. It stays quiet until it has three recordings of the learner, so it knows their range.
const WANT={...MORE.WANT,nihao:['rise','low'],xiexie:['fall',null],zaijian:['fall','fall'],bukeqi:['rise','fall',null],baibai:['rise',null],cha:['rise'],shui:['low'],he:['flat'],chi:['flat'],hao:['low'],chifan:['flat','fall'],mifan:['low','fall'],beizi:['flat',null],tingbudong:['flat',null,'low']};
let TM=null;fetch('tones.json').then(r=>r.json()).then(j=>TM=j).catch(()=>{});
const PARTFIX={rise:{down:'Your voice went down on “@”. Let it climb.',level:'“@” stayed level. Let it climb.',small:'“@” can climb a bit more.'},fall:{up:'Your voice went up on “@”. Let it drop.',level:'“@” stayed level. Let it drop.',small:'“@” can drop a bit more.'},flat:{up:'Your voice climbed on “@”. Hold it high and flat.',down:'Your voice dropped on “@”. Hold it high and flat.',low:'“@” was a bit low. Start higher and hold it.'},low:{up:'Your voice climbed on “@”. Keep it low.',high:'“@” was a bit high. Let it sink low.'}};
function toneTip(o,y,p){const w=o.word,n=SAY[w].length;if(n>1&&!EX[w])return;const B=n>1?DSP.borders(DSP.mfcc(y),EX[w].F,EX[w].b):[p.at,p.at+p.line.length];if(n>1)o.cut={w,y,B};
 const v=DSP.tones(p,B,TM,WANT[w],DSP.range(P.vr.slice(0,-1))),bad=v.map((q,i)=>q&&!q.ok&&[q.c,i]).filter(Boolean).sort((a,b)=>a[0]-b[0])[0];
 if(bad){const i=bad[1];o.say={fix:1,part:i,t:PARTFIX[WANT[w][i]][v[i].how].replace('@',SAY[w][i])}}
 else{const g=SAY[w].filter((_,i)=>v[i]?.ok).map(x=>'“'+x+'”');if(g.length)o.say={t:`Your tune on ${g.join(' and ')} was right.`}}}
// One part at a time: the example's, then the learner's.
const partRow=r=>r?.cut?`<div class="pts" role="group" aria-label="Hear one part: the example, then you">${SAY[r.cut.w].map((x,i)=>`<button class="opt" data-part="${i}">${I.ear}${x}</button>`).join('')}</div><div class="fine">Tap a part: the example, then you</div>`:'';
async function playPart(r,i){const b=`[data-part="${i}"]`,{w,y,B}=r.cut,me=token;const u=src(w,mine());let e=EX[w],E=[0,...e.b,e.F.length],z=e.y;
 if(mine()!='n')try{const a=await load(u);z=DSP.trim(DSP.resample(a.getChannelData(0),a.sampleRate));E=DSP.borders(DSP.mfcc(z),e.F,e.b)}catch{}
 r.pu||={};const k=mine()+i;const[a,c]=r.pu[k]||=[wav(DSP.part(z,E,i),DSP.SR),wav(DSP.part(y,B,i),DSP.SR)];
 if(await playUrl(a,b)&&me==token){await wait(250);if(me==token&&!lit)await playUrl(c,b)}}

// One word, cut out of the sentence it's in, so it sounds the way it's said there. Friend's lines use a separate clip of the word.
const ALIAS={ni2:'ni',wo2:'wo',you2:'you',zenme2:'zenme'},WU={},WB={nihao:[18],mifan:[19]};
async function wordClip(k,i){const L=SEN[k].split(' '),w=L[i],v=mine(),id=v+k+i;if(WU[id])return WU[id];if(L.length<2)return src(W[k]?k:w,v);
 if(!CUT[k]){if(w=='fan')return wordClip('chifan',1);if(w=='a')return src(k,'f');if(w=='ma')return src('ma','f');return src(ALIAS[w]||w,v)}
 await cutOne(k);const e=EX[k],get=async slow=>{const a=await load(src(k,v,slow)),f=DSP.resample(a.getChannelData(0),a.sampleRate),y=DSP.trim(f);return{f,y,at:(y.byteOffset-f.byteOffset)/4}};
 // cut from the slow recording: one part of a word at full speed is too short to catch
 const r=await get(0),q=await get(1),eb=(WB[k]||CUT[k][0]).map(c=>Math.round(c*e.F.length/CUT[k][1])),E=v=='n'?[0,...eb,e.F.length]:DSP.borders(DSP.mfcc(r.y),e.F,eb),g=q.y.length/r.y.length*160;
 const len=w=>WD[w][4].split(' ').length,a=L.slice(0,i).reduce((n,w)=>n+len(w),0),b=a+len(w),from=Math.max(0,Math.round(q.at+E[a]*g-(a?80:800))),to=Math.min(q.f.length,Math.round(q.at+E[b]*g+(b<E.length-1?160:1600)));
 const x=Float32Array.from(q.f.subarray(from,to)),m=a?240:400;for(let i=0;i<m;i++){x[i]*=i/m;x[x.length-1-i]*=i/m}return WU[id]=wav(x,DSP.SR)}
// The little card for one word. It opens when the mouse rests on a word, and stays open when the word is tapped.
const CARD=document.createElement('div');CARD.className='wcard';CARD.id='wcard';CARD.hidden=true;CARD.setAttribute('role','status');document.body.append(CARD);let pin='';
const TUNES={flat:'high and flat',rise:'rising',low:'low',fall:'falling',dot:'light'};
const wclose=()=>{CARD.hidden=true;pin=''};
let opened=0;
function wopen(b){opened=Date.now();const[k,i]=b.dataset.wd.split('.'),[z,p,e,s,t,x]=WD[SEN[k].split(' ')[i]];
 CARD.innerHTML=`<div><span class="zh" lang="zh-CN">${z}</span> <b>${p}</b></div><div class="wm">${e}</div><div>Sounds a bit like <b>“${s}”</b></div><div>Tune: ${t.split(' ').map(q=>TUNES[q]).join(', then ')}</div>${x?`<div>${x}</div>`:''}`;
 CARD.hidden=false;const r=b.getBoundingClientRect(),w=CARD.offsetWidth,h=CARD.offsetHeight,act=A.querySelector('.act')?.getBoundingClientRect().top||innerHeight,below=r.bottom+8+h<Math.min(act,innerHeight-8)||r.top-h-8<8;CARD.style.left=Math.max(8,Math.min(innerWidth-w-8,r.left+r.width/2-w/2))+'px';CARD.style.top=(below?r.bottom+8:Math.max(8,r.top-h-8))+'px'}
async function wtap(b){if(ui.rec||ui.wait)return;const d=b.dataset.wd,[k,i]=d.split('.');pin=d;wopen(b);const me=++wn;stop();const n=snd;try{const u=await wordClip(k,+i);if(me==wn&&n==snd)await playUrl(u,`[data-wd="${d}"]`)}catch{}}
let wn=0;
let over=null;A.addEventListener('pointermove',e=>{const b=e.target.closest?.('.wd');if(b==over&&!CARD.hidden||e.pointerType!='mouse'||(!e.movementX&&!e.movementY))return;over=b;if(b&&!pin)wopen(b)});
A.addEventListener('pointerout',e=>{if(e.target.closest?.('.wd')&&!pin)wclose()});
document.addEventListener('pointerdown',e=>{if(!e.target.closest?.('.wd,.wcard'))wclose()});
document.addEventListener('keydown',e=>{if(e.key=='Escape')wclose()});document.addEventListener('scroll',()=>{if(CARD.hidden||Date.now()-opened<250)return;wclose()},true);addEventListener('resize',wclose);

openLesson(P.les||1);

// ---------- pictures ----------
const D={flat:'M10 20H230',rise:'M10 74L230 14',low:'M10 52Q50 78 110 78H230',fall:'M10 12L230 80',dot:'M100 50H140'};
const curve=t=>{const p=t.split(' ');return`<svg class="tune" viewBox="0 0 ${240*p.length} 92" aria-hidden="true">${p.map((x,i)=>`<path transform="translate(${240*i})" d="${D[x]}" fill="none" stroke="currentColor" stroke-width="${8+4*p.length}" stroke-linecap="round" stroke-linejoin="round"/>`).join('')}</svg>`};
// The tone picture: a clean target shape for each part, with your own voice drawn over it. Heights in semitones.
const AIM={flat:[3.2,3.2,3.2,3.2],rise:[-1.6,-1.4,.3,2.6],low:[-2.2,-3.5,-4,-3.8],fall:[3.6,2.5,0,-2.6],dot:[-2.4,-2.9,-3.3],unsure:[0]};
const SAY={...MORE.SAY,nihao:['ní','hǎo'],xiexie:['xiè','xie'],bukeqi:['bú','kè','qi'],zaijian:['zài','jiàn'],baibai:['bái','bái'],cha:['chá'],shui:['shuǐ'],he:['hē'],chi:['chī'],hao:['hǎo'],chifan:['chī','fàn'],mifan:['mǐ','fàn'],beizi:['bēi','zi'],tingbudong:['tīng','bu','dǒng'],chaxiexie:['chá','xiè','xie'],shuixiexie:['shuǐ','xiè','xie'],haoxiexie:['hǎo','xiè','xie']};
const mid=a=>a.reduce((x,y)=>x+y,0)/a.length;
const chart=(k,you)=>{const t=TONE[k],kinds=t?[k]:W[k][3].split(' '),names=t?[t[1]]:SAY[k],n=kinds.length,cw=308/n,Y=v=>(58-Math.max(-6.5,Math.min(6.5,v))*7.2).toFixed(1);
 const path=(v,i,pad)=>{const x0=6+i*cw+pad,w=cw-2*pad,P=v.map((z,q)=>[x0+w*q/(v.length-1),+Y(z)]);return P.reduce((d,p,q)=>{if(!q)return`M${p[0].toFixed(1)} ${p[1]}`;const a=P[q-2]||P[q-1],b=P[q-1],c=P[q+1]||p;return d+`C${(b[0]+(p[0]-a[0])/6).toFixed(1)} ${(b[1]+(p[1]-a[1])/6).toFixed(1)} ${(p[0]-(c[0]-b[0])/6).toFixed(1)} ${(p[1]-(c[1]-b[1])/6).toFixed(1)} ${p[0].toFixed(1)} ${p[1]}`},'')};
 const pad=i=>kinds[i]=='dot'?cw*.3:n>1?cw*.13:cw*.2,has=(you||[]).map((v,i)=>v&&i<n?i:-1).filter(i=>i>=0),sh=has.length?mid(has.map(i=>mid(AIM[you.as&&i==0?(you.as=='unsure'&&!t?kinds[i]:you.as):kinds[i]])))-mid(has.map(i=>mid(you[i]))):0;
 const line=(v,i,c,w)=>`<path d="${path(v,i,pad(i))}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
 return`<div class="cmp"><svg viewBox="0 0 320 140" role="img" aria-label="Your voice drawn over the shape to aim for">${kinds.slice(1).map((_,i)=>`<path d="M${6+(i+1)*cw} 14V106" stroke="var(--line)" stroke-width="2" stroke-dasharray="3 6"/>`).join('')}${kinds.map((q,i)=>line(AIM[q],i,'var(--n)',15)).join('')}${has.map(i=>line(you[i].map(v=>v+sh),i,'var(--y)',5)).join('')}${names.map((q,i)=>`<text x="${6+(i+.5)*cw}" y="133" text-anchor="middle">${q}</text>`).join('')}</svg><div><b class="kn"></b>Aim for this <b class="ky"></b>You</div></div>`};
// Replaces man() and scene() in lesson.js. p: 0 waiting by the door, 1 holding it open, 2 waving goodbye.
const scene=p=>{const n=LS.at||P.les;return n==1?scene1(p):n==7?scene7(p):scene2(p,n)};
const WALL='<defs><pattern id="lat" width="72" height="72" patternUnits="userSpaceOnUse"><g fill="none" stroke="#b5181e" stroke-width="3.5"><circle cx="0" cy="0" r="50.9"/><circle cx="0" cy="72" r="50.9"/><circle cx="72" cy="0" r="50.9"/><circle cx="72" cy="72" r="50.9"/></g></pattern></defs><rect width="100%" height="100%" fill="#cf2027"/><rect width="100%" height="61.8%" fill="url(#lat)"/><rect y="61.8%" width="100%" height="38.2%" fill="#ffc531"/><rect y="61.8%" width="100%" height="10" transform="translate(0 -10)" fill="#7d0c12"/>';
// Lesson 2: a friend at the table. p: 0 waving hello, 1 offering tea or water, 2 pointing at the food
const scene2=(p,n=2)=>{const sk='#f8cba4',h='#33201b',c='#3d4a9e',cd='#2f3a80',arm=(d,x,y)=>`<path d="${d}" fill="none" stroke="${cd}" stroke-width="19" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${x}" cy="${y}" r="11" fill="${sk}"/>`;
const pot=(x,y)=>`<g transform="translate(${x} ${y})"><path d="M20-22q20-4 17 13-2 10-17 9" fill="none" stroke="#0f5a4a" stroke-width="6"/><path d="M-22-12l-19-13 5-4 18 9z" fill="#1f8f7a"/><path d="M-24 0q-5-30 24-32 29 2 24 32-3 8-10 8h-28q-7 0-10-8z" fill="#1f8f7a"/><path d="M-13-31q13-9 26 0z" fill="#187362"/><circle cy="-38" r="5" fill="#187362"/><path d="M-9-14q9-9 18 0-9 9-18 0z" fill="#ffc531"/></g>`;
const steam=(x,y)=>`<path d="M${x-7} ${y}q-6-8 0-15t0-14M${x+7} ${y}q-6-8 0-15t0-14" fill="none" stroke="#fff6dc" stroke-width="4" stroke-linecap="round" opacity=".85"/>`;
const arms=[arm('M176 142q-32 4-42-38',132,96)+`<path d="M126 86l-5-9M133 83v-11M140 86l5-9" stroke="${sk}" stroke-width="6" stroke-linecap="round"/>`+arm('M224 142q26 26 8 56',228,200),arm('M176 142q-34 18-52 32',120,176)+arm('M224 142q36 12 50 34',277,180),arm('M176 142q-24 28-4 56',176,200)+arm('M224 142q34 4 50 28',277,173)][p];
const bowl=`<path d="M262 192h44q-2 22-14 22h-16q-12 0-14-22z" fill="#fff"/><path d="M264 192q3-15 20-15t20 15z" fill="#fff8ea"/><path d="M262 192h44v5h-44z" fill="#cf2027"/>`,phone=(x,y)=>`<rect x="${x}" y="${y}" width="26" height="44" rx="5" fill="#33201b"/><rect x="${x+3}" y="${y+5}" width="20" height="31" rx="2" fill="#5bb4e0"/>`,apple=(x,y)=>`<path d="M${x} ${y-20}q-7-5-13 0-7 6-2 17 5 10 15 6 10 4 15-6 5-11-2-17-6-5-13 0z" fill="#cf2027"/><path d="M${x} ${y-20}q0-6 4-9" fill="none" stroke="#5e3720" stroke-width="3" stroke-linecap="round"/>`,book=(x,y,c='#1f8f7a')=>`<path d="M${x} ${y-12}h44v12h-44z" fill="${c}"/><path d="M${x+5} ${y-9}h39v6h-39z" fill="#fff6dc"/>`,photo=(x,y,c,w=34)=>`<path d="M${x} ${y}h${w}v40h-${w}z" fill="#ffe7a8" stroke="#ffc531" stroke-width="5"/><circle cx="${x+w/2}" cy="${y+15}" r="7" fill="#33201b"/><circle cx="${x+w/2}" cy="${y+17}" r="6" fill="${sk}"/><path d="M${x+w/2-10} ${y+38}q0-14 10-14t10 14z" fill="${c}"/>`;
const SC={
3:{l:['Your friend waving','Your friend telling you the room number','Your friend nodding'],b:[100,262].map(x=>`<path d="M${x} 60h52v150h-52z" fill="#8a0e14"/><path d="M${x+7} 68h38v134h-38z" fill="#a8141b"/><path d="M${x+14} 92h24v14h-24z" fill="#ffc531"/><circle cx="${x+38}" cy="146" r="4" fill="#ffc531"/>`).join(''),t:phone(105,170)+book(262,214)+`<circle cx="284" cy="190" r="9" fill="none" stroke="#ffc531" stroke-width="5"/><path d="M284 199v3" stroke="#ffc531" stroke-width="5"/>`},
4:{l:['Your friend waving','Your friend pointing at your photos','Your friend asking about a photo'],b:photo(92,40,'#1f8f7a')+photo(280,34,'#cf2027'),t:photo(98,172,'#1f8f7a')+photo(264,172,'#cf2027')+photo(151,172,'#3d4a9e',26),},
5:{l:['Your friend waving at your place','Your friend asking whether you have something','Your friend asking a question'],b:`<path d="M262 46h62v66h-62z" fill="#8fd0ee" stroke="#7d0c12" stroke-width="7"/><path d="M293 46v66M262 79h62" stroke="#7d0c12" stroke-width="5"/>`,t:pot(118,206)+[258,288].map(x=>`<path d="M${x} 194h22l-2 20h-18z" fill="#fff"/><path d="M${x} 194h22v5h-22z" fill="#cf2027"/>`).join('')},
6:{l:['Your friend waving','Your friend checking your bag','Your friend holding out an apple'],t:`<path d="M104 162q0-18 18-18t18 18" fill="none" stroke="#0f5a4a" stroke-width="6"/><path d="M92 162h60l5 52H87z" fill="#1f8f7a"/><path d="M90 180h64l1 9H89z" fill="#ffc531"/>`+apple(272,212)+book(286,214,'#3d4a9e')+(p==2?apple(120,170):'')},
8:{l:['Your friend waving at the table','Your friend offering you something','Your friend pointing at the food'],b:[96,300].map(x=>`<path d="M${x} 0v30" stroke="#7d0c12" stroke-width="3"/><ellipse cx="${x}" cy="50" rx="24" ry="19" fill="#ffc531"/><path d="M${x-10} 32h20M${x-10} 68h20" stroke="#7d0c12" stroke-width="5"/><path d="M${x} 70v18" stroke="#ffc531" stroke-width="4"/>`).join(''),t:pot(112,206)+steam(112,156)+`<ellipse cx="178" cy="210" rx="32" ry="7" fill="#fff"/><path d="M154 208q6-18 24-18t24 18z" fill="#1f8f7a"/><circle cx="170" cy="199" r="4" fill="#cf2027"/><circle cx="185" cy="202" r="4" fill="#ffc531"/>`+bowl}};
return`<svg class="scene" width="100%" height="100%" role="img" aria-label="${(n==2?['Your friend waving at the table','Your friend offering tea or water','Your friend pointing at a bowl of rice']:SC[n].l)[p]}">${WALL}<svg class="fig" y="6%" width="100%" height="88%" viewBox="0 0 340 300" preserveAspectRatio="xMaxYMax meet">${n==2?'':SC[n].b||''}<ellipse cx="200" cy="289" rx="128" ry="10" fill="#d9930a"/>
<path d="M172 120q28-14 56 0 14 8 16 36l4 66h-96l4-66q2-28 16-36z" fill="${c}"/><path d="M190 104h20v16q-10 9-20 0z" fill="#e0ab80"/><circle cx="200" cy="76" r="37" fill="${sk}"/><path d="M162 80q-8-46 38-48 46 2 38 48-4-20-16-26-26 10-46-2-10 10-14 28z" fill="${h}"/><path d="M176 40q6-16 24-14 22-6 30 14z" fill="${h}"/><circle cx="187" cy="80" r="4.500" fill="#201512"/><circle cx="213" cy="80" r="4.500" fill="#201512"/><path d="M176 80a11 11 0 1 0 22 0a11 11 0 1 0-22 0M202 80a11 11 0 1 0 22 0a11 11 0 1 0-22 0M198 79h4" fill="none" stroke="#7d0c12" stroke-width="3"/><circle cx="173" cy="95" r="6" fill="#f2a084"/><circle cx="227" cy="95" r="6" fill="#f2a084"/><path d="${p==2?'M192 97q8 12 16 0z':'M188 96q12 15 24 0z'}" fill="#a3141a"/>
<path d="M76 214h248v13H76z" fill="#7a4a2a"/><path d="M92 227h14v62H92zM294 227h14v62h-14z" fill="#5e3720"/><path d="M76 214h248v5H76z" fill="#96602f"/>
${n==2?`${pot(118,206)}${steam(118,156)}<path d="M158 184h22l-3 30h-16z" fill="#e8f6fb" stroke="#9fc9da" stroke-width="2"/><path d="M160 194h18l-2 19h-14z" fill="#8fd0ee"/><path d="M262 192h44q-2 22-14 22h-16q-12 0-14-22z" fill="#fff"/><path d="M264 192q3-15 20-15t20 15z" fill="#fff8ea"/><path d="M262 192h44v5h-44z" fill="#cf2027"/><path d="M288 176l26-24M294 178l26-21" stroke="#96602f" stroke-width="3.500" stroke-linecap="round"/>`:SC[n].t}${arms}</svg></svg>`};
// Lesson 7: a stranger on the street. p: 0 waving, 1 asking with a map, 2 saying thanks or sorry
const scene7=p=>{const sk='#eebd92',c='#c98b1e',cd='#a87112',h='#4a4240',arm=(d,x,y)=>`<path d="${d}" fill="none" stroke="${cd}" stroke-width="19" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${x}" cy="${y}" r="11" fill="${sk}"/>`;
const arms=[arm('M176 142q-32 4-42-38',132,96)+arm('M224 142q26 26 8 56',228,200),arm('M176 142q-30 26-20 44',160,190)+arm('M224 142q28 26 16 44',236,190)+`<path d="M150 168l32-8 32 8 32-8v44l-32 8-32-8-32 8z" fill="#fff6dc" stroke="#7d0c12" stroke-width="2"/><path d="M182 160v44M214 168v44" stroke="#e3cf9f" stroke-width="2"/><path d="M158 192q16-20 32-10t40-6" fill="none" stroke="#cf2027" stroke-width="4" stroke-dasharray="6 5"/>`,arm('M176 142q-26 22-2 36',178,176)+arm('M224 142q24 26 8 56',228,200)][p];
return`<svg class="scene" width="100%" height="100%" role="img" aria-label="${['A stranger greeting you on the street','A stranger asking you something, holding a map','A stranger with a hand on their chest'][p]}">${WALL}<svg class="fig" y="6%" width="100%" height="88%" viewBox="0 0 340 300" preserveAspectRatio="xMaxYMax meet"><path d="M60 240V92h46v-30h40v178zM252 240V74h40v44h40v122z" fill="#a8141b"/>${[[70,106],[88,106],[70,132],[88,132],[116,78],[116,104],[262,90],[262,116],[262,142],[302,134],[302,160]].map(([x,y])=>`<path d="M${x} ${y}h11v13h-11z" fill="#ffc531" opacity=".8"/>`).join('')}<path d="M60 240h272v50H60z" fill="#e0a21f"/><path d="M98 128v160" stroke="#5e3720" stroke-width="7"/><rect x="74" y="98" width="50" height="38" rx="8" fill="#3d4a9e"/><path d="M85 126v-14q0-6 7-6h14q7 0 7 6v14zM88 132l4-6M110 132l-4-6" fill="#fff" stroke="#fff" stroke-width="3" stroke-linecap="round"/><path d="M90 112h18v7H90z" fill="#3d4a9e"/>
<ellipse cx="200" cy="289" rx="70" ry="9" fill="#b97c0c"/><path d="M176 214h22l1 68h-22zM202 214h22l-1 68h-21z" fill="#33354f"/><path d="M172 280h28v11h-35q0-9 7-11zM202 280h27q7 2 7 11h-34z" fill="#3a2018"/><path d="M172 120q28-14 56 0 14 8 16 36l2 64h-92l2-64q2-28 16-36z" fill="${c}"/><path d="M190 104h20v16q-10 9-20 0z" fill="#d3a077"/><circle cx="200" cy="76" r="37" fill="${sk}"/><path d="M162 74q-4-40 38-42 42 2 38 42-6-14-14-18-24 8-50-2-8 8-12 20z" fill="${h}"/><path d="M158 60q42-14 84 0l-4-14q-6-22-38-22t-38 22z" fill="#1f8f7a"/><path d="M156 60q44-16 88 0" fill="none" stroke="#187362" stroke-width="8" stroke-linecap="round"/><circle cx="187" cy="80" r="4.500" fill="#201512"/><circle cx="213" cy="80" r="4.500" fill="#201512"/><circle cx="173" cy="94" r="6" fill="#e79a7c"/><circle cx="227" cy="94" r="6" fill="#e79a7c"/><path d="${p==1?'M193 97q7 10 14 0z':'M188 95q12 14 24 0z'}" fill="#8f1218"/>${arms}</svg></svg>`};
const scene1=p=>{const sk='#f8cba4',sh='#1f8f7a',sd='#187362',arm=(d,x,y,c=sh)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="19" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="11" fill="${sk}"/>`;
const wave=(x,y)=>`<path d="M${x-6} ${y-8}l-5-9M${x+1} ${y-11}v-11M${x+8} ${y-8}l5-9" stroke="${sk}" stroke-width="6" stroke-linecap="round"/>`;
const door=p?`<path d="M162 32h116v256H162z" fill="#ffe7a8"/><path d="M162 230h116v58H162z" fill="#f0b63a"/><circle cx="256" cy="70" r="22" fill="#fff6dc"/><path d="M162 176q30-34 58-6t58-14v74H162z" fill="#f7cd6b"/><path d="M278 32l50 18v250l-50-12z" fill="#a8141b"/><path d="M288 54l30 11v84l-30-7zM288 160l30 7v104l-30-7z" fill="#8a0e14"/><circle cx="318" cy="166" r="6" fill="#ffc531"/>`:`<path d="M162 32h116v256H162z" fill="#a8141b"/><path d="M174 46h40v100h-40zM226 46h40v100h-40zM174 160h40v114h-40zM226 160h40v114h-40z" fill="#8a0e14"/><circle cx="268" cy="168" r="6" fill="#ffc531"/>`;
const arms=[arm('M240 126q24 26 6 58',244,190,sd)+arm('M192 126q-30 8-40-26',149,92)+wave(149,92),arm('M240 122q30 12 72 34',313,157,sd)+arm('M192 126q-20 28-8 58',185,190),arm('M240 126q24 26 6 58',244,190,sd)+arm('M192 126q-34-6-48-54',141,62)+wave(141,62)][p];
return`<svg class="scene" width="100%" height="100%" role="img" aria-label="${['Your neighbor by the door','Your neighbor holding the door open','Your neighbor waving goodbye'][p]}"><defs><pattern id="lat" width="72" height="72" patternUnits="userSpaceOnUse"><g fill="none" stroke="#b5181e" stroke-width="3.5"><circle cx="0" cy="0" r="50.9"/><circle cx="0" cy="72" r="50.9"/><circle cx="72" cy="0" r="50.9"/><circle cx="72" cy="72" r="50.9"/></g></pattern></defs><rect width="100%" height="100%" fill="#cf2027"/><rect width="100%" height="61.8%" fill="url(#lat)"/><rect y="61.8%" width="100%" height="38.2%" fill="#ffc531"/><rect y="61.8%" width="100%" height="10" transform="translate(0 -10)" fill="#7d0c12"/><svg class="fig" y="6%" width="100%" height="88%" viewBox="0 0 340 300" preserveAspectRatio="xMaxYMax meet"><ellipse cx="200" cy="289" rx="128" ry="10" fill="#d9930a"/><path d="M150 20h140v268H150z" fill="#7d0c12"/>${door}<path d="M190 194h22l2 88h-22zM219 194h22l-3 88h-21z" fill="#3c3f7d"/><path d="M186 280h30v11h-36q0-9 6-11zM216 280h28q7 2 7 11h-35z" fill="#3a2018"/><path d="M206 92h20v20q-10 9-20 0z" fill="#e5a87c"/><path d="M184 128q0-22 31-22t33 22l3 78h-70z" fill="${sh}"/><path d="M215 106q31 0 33 22l3 78h-22z" fill="${sd}"/>${arms}<circle cx="216" cy="25" r="13" fill="#2d1b18"/><circle cx="216" cy="70" r="32" fill="${sk}"/><path d="M182 72q-6-44 34-44t34 44q-8-6-12-22-22 10-44 2-4 14-12 20z" fill="#2d1b18"/><circle cx="204" cy="72" r="3.600"/><circle cx="228" cy="72" r="3.600"/><path d="M205 83q11 12 22 0z" fill="#9c1118"/><circle cx="197" cy="82" r="5" fill="#f2a184"/><circle cx="235" cy="82" r="5" fill="#f2a184"/></svg></svg>`};
const I={back:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="3.500" stroke-linecap="round" stroke-linejoin="round"/></svg>',no:'<svg class="x" viewBox="0 0 24 24" role="img" aria-label="Not this one: "><path d="M5 5l14 14M19 5L5 19" stroke="currentColor" stroke-width="4.500" stroke-linecap="round"/></svg>',yes:'<svg class="yesi" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="12" fill="#1c7d4d"/><path d="M6.5 12.5l3.7 3.7 7.3-8" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>',star:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l3 6.6 7 .8-5.200 4.900 1.400 7.100L12 17.900 5.800 21.400l1.400-7.100L2 9.400l7-.8z" fill="currentColor" stroke="currentColor" stroke-width="1.500" stroke-linejoin="round"/></svg>',mic:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><rect x="8.5" y="2" width="7" height="12" rx="3.5" fill="currentColor"/><path d="M5 11a7 7 0 0 0 14 0M12 18v4"/></svg>',ear:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M16.5 9a4 4 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11"/></svg>'};

// ---------- drawing the screen ----------
const btn=(a,t,c='opt',x='')=>`<button class="${c}" data-a="${a}" ${x}>${t}</button>`;
// Rule: characters never appear without their sound and meaning beside them. Where the meaning is the question, only the spelling shows.
const all=w=>{const[z,p,e]=TXT(w);return`<div class="zh" lang="zh-CN">${z}</div><div class="py">${words(w)}</div><div class="en">${e}</div>`};
const word=(w,o={})=>ui.en||ui.ok?all(w):`<div class="py">${o.bare?'Just listen':words(w)}</div><button class="tap" data-a="en">Show ${o.bare?'the words':'English'}</button>`;
const vlabel=s=>`<div class="who">${vo(s)=='f'?'Your friend':vo(s)=='g'?'The stranger':vo(s)=='m'?'Lower voice':'Higher voice'}</div>`;
// picture + word + meaning, always together
const MARK={a:{flat:'ā',rise:'á',low:'ǎ',fall:'à'},e:{flat:'ē',rise:'é',low:'ě',fall:'è'},i:{flat:'ī',rise:'í',low:'ǐ',fall:'ì'},o:{flat:'ō',rise:'ó',low:'ǒ',fall:'ò'},u:{flat:'ū',rise:'ú',low:'ǔ',fall:'ù'}};
const spell=(y,t)=>y.length<4?y[0]:y[0]+(t?MARK[y[1]][t]:y[1])+y[2];
const parts=s=>`<div class="parts">${s.ya.map((y,i)=>{const d=(ui.at2||0);return`<span class="${y.length<4?'lt':i<d||ui.ok?'got':i==d?'cur':''}">${spell(y,i<d||ui.ok?y[3]:0)}</span>`}).join('')}</div>`;
const mean=k=>{const t=TONE[k],[z,p,e]=t||W[k];return`<div class="mean">${PICS[k]||''}<div><div class="zh" lang="zh-CN">${z}</div><div class="py">${t?p:words(k)}</div><div class="en">${t?'“'+e+'”':e}</div></div></div>`};
const bub=(who,h,n)=>`<div class="bub ${who}"><div class="who">${n||(who=='me'?'You':LS.who)}</div>${h}</div>`;
function stage(s){ // returns the picture part
 let b='';
 if(s.k=='watch'&&ui.at!=null){const[w,k]=s.seq[ui.at];b=bub(w,all(k))}
 else if(s.k=='meet'||s.k=='tone')b=`<div class="panel">${s.k=='tone'?vlabel(s):''}${ui.show?mean(ui.show)+curve(ui.show):`<div class="q">ma?</div><div>Listen for the tune</div>`}</div>`;
 else if(s.k=='accent')b=`<div class="panel">${ui.ok?mean(s.w):`${parts(s)}<div class="en">${W[s.w][2]}</div>`}</div>`;
 else if(s.k=='copy'){const h=mean(s.t||s.w);b=`<div class="panel">${h}${ui.res?.pic?chart(s.t||s.w,ui.res.pic)+partRow(ui.res):curve(s.t||W[s.w][3])}</div>`}
 else if(s.k=='teach')b=bub('them',mean(s.w)+curve(W[s.w][3]),LS.v=='n'?'':'Higher voice');
 else if(s.said&&ui.ok)b=`<div class="panel lines">${s.cs.map(w=>`<div>${all(w)}</div>`).join('')}</div>`;
 else if(s.k=='pick'&&ui.ok&&s.c)b=`<div class="panel">${mean(s.c)}</div>`;
 else if(s.k=='pick'&&(s.clip||s.said))b=`<div class="panel">${vlabel(s)}<div class="q">？</div><div>Listen first</div></div>`;
 else if(s.k=='reply'){const t=ui.and?s.and:s.them;if(t)b=bub('them',word(t,{bare:s.bare}));if(ui.ok||ui.help>1)b=(ui.ok?b:'')+bub('me',ui.ok?mean(ui.said):all(s.need))}
 return`<div class="stage">${scene(s.pose||(s.k=='watch'&&ui.at!=null?s.seq[ui.at][2]:0))}${b}</div>`}
const speak=(s)=>tapping()?'':ui.ask?`<p class="hint">If your browser asks, allow the microphone.</p>${btn('quiet','Tap my answers instead')}`:ui.rec?`<button class="go mic on" data-a="stop" id="mic">${I.mic}Listening… tap when done</button>`:`<button class="go mic" data-a="mic">${I.mic}${ui.tries?'Try again':'Tap and speak'}</button>`;
const talkrow=s=>`${ui.nomic&&!ui.rec&&!tapping()?btn('lab-mic',I.mic+'Fix my microphone','opt mic'):''}<div class="row">${s.k=='reply'?btn('stuck',ui.help>1?'Hear it again':'I’m stuck'):btn('slow','Hear it slowly')}${ui.nomic&&tapping()?btn('lab-mic','Fix microphone'):btn('quiet',tapping()?'Use my voice':'I can’t talk now')}</div>`;
const tips=t=>t?`<p class="hint" role="status">${t}</p>`:'';
function act(s){const h=actions(s);return ui.re&&!ui.rec&&!h.includes('data-a="next"')?h+btn('next','Keep going','go'):h}
function actions(s){
 const g=(ui.bad?`<p class="say verdict">Not quite</p><p class="ask">`:'<p class="say">')+`${s.back?'Let’s try this one again. ':''}${run.name&&s.rg?s.rg:s.g||(s.quiz?'Which tune is this?':'Which line matches?')}</p>${ui.nosound?'<p class="hint" role="status">The sound didn’t play. Check your volume and connection, then tap to hear it.</p>':''}`,n=btn('next','Keep going','go');
 if(ui.wait)return g+`<p class="hint">Checking…</p>`;
 if(s.k=='watch')return g+(ui.at!=null&&!ui.end?`<p class="hint">Playing…</p>`:ui.end?btn('next',s.full?'I understood it':'I listened','go')+btn('watch','Play it again'):btn('watch',I.ear+'Play','go mic'));
 if(s.k=='voice')return g+voices()+(ui.heard?btn('next','Use this voice','go'):'')
 if(s.k=='dayend'){const e=Object.entries(run.res).filter(([k])=>ALLW().includes(k)),y=e.filter(x=>x[1]).length,again=e.filter(x=>!x[1]).map(x=>W[x[0]][1]+` (${plain(x[0])})`);return`<p class="say">${y} of ${e.length} words remembered on the first try.</p><p class="hint">${again.length?`Coming back sooner: ${again.join(', ')}.`:'They come back later, just before you’d forget them.'}</p>`+btn('next','Done','go')}
 if(s.k=='score'){const q=STEPS.filter(s=>s.quiz),n=q.filter(s=>P.quiz?.[s.id]).length;return`<p class="say">${n} of ${q.length} on the first try.</p><p class="hint">${n==q.length?(q.length>5?'All of them. Level 0 is yours.':'All five. That’s the whole lesson.'):'The ones you missed come back now, and again in your flashcards or “My mistakes”.'}</p>`+btn('next',s.b,'go')}
 if(s.k=='info')return g+btn('next',s.b,'go');
 if(s.k=='meet'){const all=s.ts.every(t=>ui.seen?.includes(t));return g+`<div class="row">${s.ts.map(t=>`<button class="opt" data-meet="${t}" aria-label="Play ${TONE[t][1]}, ${NAME[t]}">${curve(t)}<span>${TONE[t][1]}</span></button>`).join('')}</div>${ui.show?tips(TONE[ui.show][3]):''}`+(all?n:'')}
 if(s.k=='accent'){if(ui.ok)return`<p class="say">${I.yes}Yes, ${W[s.w][1]}.</p>${tips(s.tip)}${n}<div class="row">${btn('hear',I.ear+'Hear it','opt mic')}${btn('slow','Slowly')}</div>`;
  const y=s.ya[ui.at2||0];return g+tips(ui.msg)+`<div class="row four">${['flat','rise','low','fall'].map(t=>`<button class="opt ${ui.wrong?.includes(t)?'no':''}" data-m="${t}" aria-label="${spell(y,t)}, ${NAME[t]}"><b>${spell(y,t)}</b><span>${ui.wrong?.includes(t)?I.no:''}${NAME[t]}</span></button>`).join('')}</div><div class="row">${btn('hear',I.ear+'Hear it','opt mic')}${btn('slow','Slowly')}</div>`}
 if(s.k=='tone'){if(ui.ok)return`<p class="say">${I.yes}Yes, ${NAME[s.t].toLowerCase()}.</p>${tips(TONE[s.t][3])}${n}${btn('hear',I.ear+'Hear it again','opt mic')}`;
  return g+tips(ui.msg)+`<div class="row">${s.o.map(t=>`<button class="opt ${ui.wrong?.includes(t)?'no':''}" data-t="${t}" aria-label="${NAME[t]}">${curve(t)}<span>${ui.wrong?.includes(t)?I.no:''}${NAME[t]}</span></button>`).join('')}</div>`+(ui.last?`<div class="row">${btn('hear',I.ear+'The question','opt mic')}${btn('heartry',I.ear+'Your pick','opt mic')}</div>`:btn('hear',I.ear+'Hear it again','opt mic'))}
 if(s.k=='teach')return g+tips(sounds(s.w))+tips(W[s.w][4])+n+`<div class="row">${btn('hear','Hear it')}${btn('slow','Slowly')}</div>`;
 if(s.said&&!ui.ok&&!ui.open)return g+tips('Say the meaning in your head first. Then check.')+btn('open','Show the choices','go')+`<div class="row">${btn('hear','Hear it again')}${btn('slow','Slowly')}</div>`;
 if(s.k=='pick'){if(ui.ok)return`<p class="say">${I.yes}${s.said?`Yes. “${s.o[s.r]}”`:s.yes||(s.c&&!s.id.startsWith('x')?`Yes, ${mline(s.c)}.`:'Yes!')}</p>${s.c?fullLine(s.c):''}${n}${s.clip||s.said?`<div class="row">${btn('hear',I.ear+'Hear it','opt mic')}${btn('slow','Slowly')}</div>`:''}`;return g+tips(ui.msg)+(s.p?'<div class="row three">':'')+s.o.map((o,i)=>`<button class="opt ${ui.wrong?.includes(i)?'no':''}" data-p="${i}">${s.p?PICS[s.p[i]].replace('role="img"','aria-hidden="true"'):''}${ui.wrong?.includes(i)?I.no:''}${o}</button>`).join('')+(s.p?'</div>':'')+(s.clip||s.said?`<div class="row">${btn('hear','Hear it')}${btn('slow','Slowly')}</div>`:'')}
 if(s.k=='copy'){const mine=ui.res?.url?btn('mine','Hear yourself'):'';
  if(ui.ok)return`<p class="say">${I.yes}${ui.msg}</p>${tips(ui.tip)}${n}<div class="row">${mine}${btn('hear','Hear example')}</div>${tapping()?'':btn('mic','Say it once more')}`;
  return g+tips(ui.msg||(!ui.rec&&SOUND[s.w]?`Sounds a bit like <b>“${SOUND[s.w][0]}”</b>.`:''))+(tapping()?btn('said','I said it quietly','go'):speak(s))+(ui.rec?'':(ui.tries?`<div class="row">${mine}${btn('hear','Hear example')}</div>`:btn('hear',I.ear+'Hear it','opt mic'))+(ui.tries>1?btn('skip','Move on, I’ll come back to it'):'')+talkrow(s))}
 if(s.k=='reply'){if(ui.ok)return`<p class="say">${I.yes}${ui.msg}</p>${tips(ui.tip)}${n}<div class="row">${s.them?btn('hear',I.ear+LS.who,'opt mic'):''}${btn('hearme',I.ear+'Your line','opt mic')}</div>`;
  const pick=tapping()||ui.tries>1,opts=pick?opt(s):[];
  return g+tips(ui.msg)+speak(s)+(ui.rec?'':(pick?`<p class="hint">${tapping()?'Tap what you’d say.':'Or tap what you said.'}</p>`+opts.map(w=>`<button class="opt ${ui.wrong?.includes(w)?'no':''}" data-w="${w}">${ui.wrong?.includes(w)?I.no:''}${W[w][1]}</button>`).join(''):'')+(s.them?btn('hear',I.ear+'Hear them again','opt mic'):'')+talkrow(s))}
 if(s.k=='review')return n;return n}
const opt=s=>{const o=[...new Set([s.need,...(s.alt?[s.alt]:[]),...LS.opts.filter(w=>w!=s.need&&!(s.ok||[]).includes(w))])].slice(0,3);const r=s.id.charCodeAt(s.id.length-1)%3;return o.map((_,i)=>o[(i+r)%o.length])};
const top=(b,t='')=>`<div class="bar">${run&&!cards&&run.i?btn('back',I.back+'Back','tb'):''}${btn('home','Home','tb')}<i role="progressbar" aria-label="Lesson progress" aria-valuenow="${Math.round(b*100)}" aria-valuemin="0" aria-valuemax="100"><b style="width:${b*100}%"></b></i>${btn('sheet','Cheat sheet','tb')}</div>${t}`;
// What's on screen, and how far down each screen was scrolled, so drawing it again never moves you
const S={};let shown='';
const screenKey=()=>lab?'l:'+lab.v+(lab.k??''):sheet?'sheet':pick?'pick:'+pick.k:cards?'cards':run?'run'+run.i:'h:'+tab();
const scroller=()=>{const h=A.querySelector('.home');return h?(innerWidth<900?h:h.querySelector('.pad')):A.querySelector('.page')};
// Moving between screens. Tabs and lesson steps slide sideways, anything you open slides up, and closing it slides down.
const calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches,EASE='cubic-bezier(.22,.8,.3,1)';let ghost=null;
const place=()=>lab?{d:3,k:'l'+lab.v}:sheet?{d:4,k:'s'}:pick?{d:1,k:'p'}:cards?{d:2,k:'c'+cards.n+(cards.open?'o':'')}:run?{d:2,k:'r',i:run.i,t:run}:{d:0,k:'h',i:TABS.indexOf(tab())};
let was=null;
const slide=(els,x,y,ms=260)=>{for(const e of els)e?.animate?.([{transform:`translate(${x},${y})`,opacity:0},{transform:'none',opacity:1}],{duration:ms,easing:EASE})};
function drop(old,x,y,over){ghost?.remove();if(!old)return;const g=ghost=document.createElement('div');g.className='app ghost';g.setAttribute('aria-hidden','true');g.inert=true;g.append(...old);document.body.append(g);for(const[e,t]of g.tops||[])e.scrollTop=t;g.style.zIndex=over?9:0;
 const a=g.animate([{transform:'none',opacity:1},{transform:`translate(${x},${y})`,opacity:over?1:.4}],{duration:300,easing:EASE});a.onfinish=a.oncancel=()=>g.remove()}
function move(old,top){const w=was,n=was=place();if(!w||calm())return;
 if(w.d==0&&n.d==0){if(w.i!=n.i){const f=n.i>w.i?1:-1;slide([A.querySelector('.home .pad'),A.querySelector('.hero')],f*60+'px','0')}return}
 if(w.k=='r'&&n.k=='r'&&w.t==n.t){if(w.i!=n.i){const f=n.i>w.i?1:-1;slide([...A.querySelectorAll('.stage>.bub,.stage>.panel,.act>*,.page>*')],f*70+'px','0',240)}return}
 if(n.k[0]=='c'&&w.k[0]=='c'){if(n.k!=w.k)slide(A.querySelectorAll('.panel'),n.k.endsWith('o')?'0':'70px',n.k.endsWith('o')?'14px':'0',220);return}
 if(w.k==n.k&&w.t==n.t)return;
 if(n.d<w.d){drop(old,'0','100%',1);const e=ghost?.querySelector('.page');if(e)e.scrollTop=top}
 else{A.animate([{transform:'translateY(100%)'},{transform:'none'}],{duration:320,easing:EASE});drop(old,'0','-8%',0);const e=ghost?.querySelector('.home,.page');if(e)e.scrollTop=top;const q=ghost?.querySelector('.home .pad');if(q)q.scrollTop=top}}
function draw(){let h;const from=scroller(),oldTop=from?.scrollTop||0;if(from&&shown)S[shown]=from.scrollTop;
 if(lab)h=lab.v=='mic'?drawMic():lab.v=='match'?drawMatch():drawTest();else if(sheet)h=drawSheet();else if(pick)h=drawPick();else if(cards)h=drawCards();else if(!run)h=drawHome();
 else{const s=step(run.list[run.i]);const sec=[...run.list.slice(0,run.i+1)].reverse().map(i=>step(i)?.sec).find(Boolean);
  if(s.k=='review')h=`<div>${top(run.i/run.list.length)}</div><div class="page">${review(s)}</div><div class="act">${act(s)}</div>`;
  else h=`<div>${top(run.i/run.list.length)}<div class="sec">${run.main?(s.back?'Fixing mistakes':sec||''):run.name}</div></div>${stage(s)}<div class="act ${ui.ok?'yes':ui.bad?'notyet':''}">${act(s)}</div>`}
 const fe=document.activeElement,f=fe&&A.contains(fe)&&[...fe.attributes].find(x=>x.name.startsWith('data-'));const old=[...A.childNodes];A.innerHTML='';A.insertAdjacentHTML('beforeend',h);const now=screenKey(),to=scroller();if(to)to.scrollTop=now==shown||now.startsWith('h:')?S[now]||0:0;shown=now;
 if(f)A.querySelector(`[${f.name}="${CSS.escape(f.value)}"]`)?.focus({preventScroll:true});light();move(old,oldTop)}
const voices=()=>`<div class="row">${[['n','Higher voice'],['m','Lower voice']].map(([v,t])=>`<button class="opt mic" data-voice="${v}" aria-pressed="${!!P.voice&&mine()==v}">${I.ear}${t}</button>`).join('')}</div>`;
const PATH=['Hello','Drinks','Numbers','People','Quick answers','Your bag','When you’re stuck','Checkpoint'];
const TI={path:'<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/>',practice:'<path d="M3 9v6M6.500 6v12M17.500 6v12M21 9v6M6.500 12h11"/>',sheet:'<path d="M6 3h12v18H6zM9.500 8h5M9.500 12h5M9.500 16h3"/>',voice:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.500 11a6.500 6.500 0 0 0 13 0M12 17.500V21"/>'};
const TN={path:'Lessons',practice:'Practice',sheet:'Cheat sheet',voice:'Voice'};
const tabs=()=>`<nav class="tabs" aria-label="Main menu">${TABS.map(t=>`<button data-tab="${t}" ${t==tab()?'aria-current="page"':''}><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${TI[t]}</svg>${TN[t]}</button>`).join('')}</nav>`;
const missOf=n=>n==P.les?P.miss:obj(obj(obj(P.L)[n]).miss),lessons=()=>Object.keys(LESSON).map(Number);
// the open lesson, shown right under its place on the path
function lessonBox(){const mid=P.list&&P.i>0,nx=LESSON[P.les+1]&&!doneIn(P.les+1);
 return`<div class="lbox"><p>${P.done&&!mid?LS.can:LS.intro}</p>${mid?`<div class="prog" role="img" aria-label="${Math.round(P.i/P.list.length*100)} percent done"><b style="width:${Math.round(P.i/P.list.length*100)}%"></b></div>`:''}
 ${P.done&&!mid&&nx?`<button class="go" data-les="${P.les+1}">Next: lesson ${P.les+1}, ${LESSON[P.les+1].name}</button>`:''}
 ${btn('start',mid?'Continue where you stopped':P.done?'Do this lesson again':'Start lesson '+P.les,P.done&&!mid?'opt':'go')}
 ${P.done?btn('replay','Replay the conversation from memory'):''}${LS.words.length?btn('lwords','Practice only these words'):''}
 ${P.done||mid?btn('reset',ui.sure?'Tap again to erase this lesson’s progress':'Start this lesson over','link'):''}</div>`}
const homePath=()=>`<p class="fine">Test version. A native speaker hasn’t checked the Mandarin yet.</p><ol class="path">${PATH.map((t,i)=>{const n=i+1,ok=LESSON[n],now=n==P.les,d=ok&&doneIn(n);return`<li class="${now?'now':ok?'open':''}">${ok?`<button data-les="${n}" ${now?'aria-expanded="true"':'aria-expanded="false"'}>`:'<div class="off">'}<b>${d?I.star:n}</b><div>${t}<span>${!ok?'Coming later':now?(d?'Done':'You’re here'):d?'Done. Tap to open':'Tap to open'}</span></div>${ok?'</button>':'</div>'}${now?lessonBox():''}</li>`}).join('')}</ol>`;
const tile=(a,t,x,off)=>`<button class="opt big" data-a="${a}" ${off?'disabled':''}><b>${t}</b><span>${x}</span></button>`;
function homePractice(){const kn=learned(),d=due().length,fin=lessons().some(doneIn),m=lessons().reduce((n,l)=>n+Object.keys(missOf(l)).length,0);
 return`<section class="card"><h2>Picked for you</h2><p>${fin?'A short mix of the words you’re most likely to forget. About 5 minutes.':'Finish lesson 1 and this opens. It mixes the words you’re most likely to forget.'}</p>${btn('day',fin?(d?`Daily practice: ${d} ${d>1?'words':'word'} to refresh`:'Daily practice'):'Daily practice','opt gold',fin?'':'disabled')}
 ${fin?`<h3>Your week</h3>${week()}<p class="fine">${stuckWords().length} of ${kn.length} words have stuck. A word sticks once you’ve remembered it on two different days. Missing a day costs you nothing.</p>`:''}</section>
 <section class="card"><h2>You choose</h2><p>Pick the lesson or the exact words first, then start.</p><div class="row">
 ${tile('p-say','Say words','From memory')}${tile('p-hear','Hear words','Pick the meaning')}${tile('p-cards','Flashcards','Turn them over')}${tile('p-match','Matching game','English to Mandarin')}
 ${tile('p-said','What did they say?','Hear a line, say what it meant')}${tile('p-tones','Tunes','Train your ear')}${tile('p-talk','Conversations','Talk it through')}${tile('p-miss','My mistakes',m?`${m} to try again`:'None right now',!m)}</div></section>`}
const homeVoice=()=>`<section class="card"><h2>How you answer</h2><div class="row">${[['mic','Out loud'],['tap','By tapping']].map(([v,t])=>`<button class="opt" data-mode="${v}" aria-pressed="${(P.mode=='tap'?'tap':'mic')==v}">${t}</button>`).join('')}</div></section>
 <section class="card"><h2>Voice you copy</h2><p>Tap one to hear it. You can change it any time.</p>${voices()}</section>
 <section class="card"><h2>Your microphone</h2>${btn('lab-test',I.mic+'Voice test: see what I hear','opt mic')}${btn('lab-mic','Microphone settings')}<p class="fine">Your voice is checked on this device and never sent anywhere.</p></section>
 <p class="fine">The voices are computer-made, and a native speaker hasn’t checked them yet.</p>`;
function drawHome(){const t=tab(),H={path:[`Level 0, lesson ${P.les}`,P.done?LS.won:LS.title],practice:['For all your lessons','Practice'],sheet:['Look things up any time','Cheat sheet'],voice:['Works in every lesson','Voice and microphone']}[t];
 return`<div class="home ${t=='path'?'':'gen'}"><div class="art">${scene(P.done?2:0)}</div><div class="hero"><p>${H[0]}</p><h1>${H[1]}</h1></div>
 <div class="pad">${{path:homePath,practice:homePractice,sheet:sheetBody,voice:homeVoice}[t]()}</div></div>${tabs()}${toast?`<p class="toast" role="status">${toast}</p>`:''}`}
// ---------- choosing what to practice ----------
const HOW={say:['Say words','Say them'],hear:['Hear words','Hear them'],cards:['Flashcards','Flashcards'],match:['Matching game','Match them']};
const openPick=(k,sel)=>{const kn=learned();pick={k,sel:sel||(kn.length?kn:LS.words.length?[...LS.words]:ALLW())};if(k=='match')pick.sel=pick.sel.filter(w=>!EAR.includes(w))};
function drawPick(){const k=pick.k,sel=pick.sel;
 const head=t=>`<div><div class="bar">${btn('pick-x',I.back+'Back','tb')}<b class="ttl">${t}</b></div></div>`;
 if(!HOW[k]){const T={tones:['Tunes','Which lesson’s tunes?'],talk:['Conversations','Which conversation?'],miss:['My mistakes','Which lesson?'],said:['What did they say?','Lines from which lesson?']}[k];
  return head(T[0])+`<div class="page pad"><h2>${T[1]}</h2>${lessons().map(n=>{const c=k=='miss'?Object.keys(missOf(n)).length:1,x=k=='miss'?(c?`${c} to try again`:'No mistakes here'):k=='talk'?LESSON[n].title:k=='said'?`${SAID.filter(q=>q.from==n).length} lines to understand by ear`:n==1?'The four tunes on their own, then in words':'Tunes inside the lesson’s words';return`<button class="opt big" data-from="${n}" ${c?'':'disabled'}><b>Lesson ${n}: ${LESSON[n].name}</b><span>${x}${doneIn(n)?'':k=='miss'?'':'. Not finished yet'}</span></button>`}).join('')}</div>`}
 const du=due(),need=k=='match'?3:1,left=need-sel.length,all=lessons().flatMap(n=>LESSON[n].words).filter(w=>k!='match'||!EAR.includes(w)),same=a=>a.length==sel.length&&a.every(w=>sel.includes(w)),kn=learned().filter(w=>all.includes(w)),dq=du.filter(w=>all.includes(w));
 const quick=[['all','All words',all],...(kn.length&&kn.length<all.length?[['kn','Words I’ve learned',kn]]:[]),...(dq.length&&dq.length<kn.length?[['due','Due today',dq]]:[]),['none','None',[]]];
 return head(HOW[k][0])+`<div class="page pad"><h2>Which words?</h2><div class="chips">${quick.map(([a,t,l])=>`<button class="chip" data-quick="${a}" aria-pressed="${same(l)}">${t}</button>`).join('')}</div>
 ${lessons().filter(n=>LESSON[n].words.length).map(n=>{const L=LESSON[n].words.filter(w=>all.includes(w)),c=L.filter(w=>sel.includes(w)).length;return`<section class="card"><div class="lh"><h3>Lesson ${n}: ${LESSON[n].name}</h3><button class="chip" data-lall="${n}" aria-pressed="${c==L.length}">${c==L.length?'Remove all':'Pick all'}</button></div><div class="wgrid">${L.map(w=>`<button class="wpick" data-w1="${w}" aria-pressed="${sel.includes(w)}"><i aria-hidden="true">${sel.includes(w)?'✓':''}</i><span><b>${W[w][1]}</b>${W[w][2].replace(/[!.]/g,'')}</span></button>`).join('')}</div></section>`}).join('')}
 <h2>How?</h2><div class="row">${Object.entries(HOW).map(([h,t])=>`<button class="opt" data-how="${h}" aria-pressed="${h==k}">${t[1]}</button>`).join('')}</div></div>
 <div class="act">${btn('pick-go',left>0?(need>1?`Pick at least ${need} words`:'Pick a word first'):`Start with ${sel.length} ${sel.length>1?'words':'word'}`,'go',left>0?'disabled':'')}</div>`}
function pickTap(a,d){const p=pick,keep=()=>draw();
 if(a=='pick-x'){pick=null;return draw()}
 if(d.how){const y=S['pick:'+p.k],o=scroller()?.scrollTop;p.k=d.how;if(p.k=='match')p.sel=p.sel.filter(w=>!EAR.includes(w));shown='pick:'+p.k;return draw()}
 const all=ALLW().filter(w=>p.k!='match'||!EAR.includes(w));
 if(d.w1){p.sel=p.sel.includes(d.w1)?p.sel.filter(w=>w!=d.w1):[...p.sel,d.w1];return draw()}
 if(d.lall){const L=LESSON[d.lall].words.filter(w=>all.includes(w)),full=L.every(w=>p.sel.includes(w));p.sel=full?p.sel.filter(w=>!L.includes(w)):[...new Set([...p.sel,...L])];return draw()}
 if(d.quick){p.sel=d.quick=='all'?all:d.quick=='none'?[]:(d.quick=='kn'?learned():due()).filter(w=>all.includes(w));return draw()}
 if(a=='pick-go'){pick=null;const sel=ALLW().filter(w=>p.sel.includes(w));if(p.k=='cards'){cards={q:mix(sel),n:0};return draw()}if(p.k=='match'){LS=DAYLS;return openLab('match',sel)}return beginPick(sel,p.k)}
 if(d.from){pick=null;if(p.k=='said')return beginSaid(+d.from);inLesson(+d.from);if(p.k=='miss')return begin(Object.entries(P.miss).sort((x,y)=>y[1]-x[1]).slice(0,8).map(x=>x[0]).filter(step),'My mistakes',0);return begin(DRILL[p.k],p.k=='talk'?'Conversation':'Tunes')}}
// ---------- word bank ----------
let BANK=null,bq='',bview='basics',bgrp='0';const flat=t=>t.normalize('NFD').replace(/[\u0300-\u036f\s'’]/g,'').toLowerCase();
const bankOn=()=>BANK?Promise.resolve():fetch('bank.json').then(r=>r.json()).then(j=>{const row=(k,z,p,e,n,l,x)=>({k,z,p,e,n,l,x,f:flat(p),t:(e+' '+(n||'')).toLowerCase()});BANK=[...j.w.map(w=>row('w',w[0],w[1],w[2],'',w[3],w[4])),...j.p.map(w=>row('p',w[0],w[1],w[2],'',w[3],w[4])),...j.r.map(w=>({...row('r',w[1],w[2],w[3],w[4],w[5],w[6]),of:w[0]}))]}).catch(()=>{BANK=null});
const bare=z=>z.replace(/[\s，。？！!?,.…]/g,''),CLIPS={};
const clipOf=z=>{if(!CLIPS.on){CLIPS.on=1;for(const k in W)CLIPS[bare(W[k][0])]||=k}return CLIPS[bare(z)]};
const bankRow=b=>{const c=clipOf(b.z);return`<div class="ln bk"><div><b>${b.p}</b> <span class="zh" lang="zh-CN">${b.z}</span><div>${esc(b.e)}</div>${b.of?`<p class="fine">Instead of ${esc(b.of)}. ${esc(b.n)}</p>`:''}<p class="fine">Level ${b.l}, lesson ${b.x}</p></div>${c?`<button class="opt" data-play="${c}" aria-label="Play ${b.p}">${I.ear}</button>`:''}</div>`};
// Finds English, pinyin with or without accents and spaces, or characters. Closest matches first.
function bankFind(q){const e=q.trim().toLowerCase(),f=flat(q),z=bare(q);if(!e)return[];
 return BANK.map(b=>{const w=b.e.toLowerCase().split(/[^a-z']+/);const s=/[\u4e00-\u9fff]/.test(q)?(b.z==z?0:b.z.includes(z)?2:9):b.f==f||b.e.toLowerCase()==e?0:w.includes(e)?1:b.f.startsWith(f)?2:w.some(x=>x.startsWith(e))?3:b.e.toLowerCase().includes(e)?4:e.length>2&&(b.f.includes(f)||b.t.includes(e))?5:9;return[s,b]}).filter(x=>x[0]<9).sort((a,b)=>a[0]-b[0]||a[1].l-b[1].l).map(x=>x[1])}
const GRP=[...[0,1,2,3,4,5].map(n=>[String(n),'Level '+n]),['p','Phrases'],['r','How people really say it']];
function bankOut(){if(!BANK){bankOn().then(()=>{const o=$('bankout');if(o)o.innerHTML=BANK?bankOut():'<p>The word bank didn’t load. Check your connection and open this tab again.</p>'});return'<p class="fine">Loading the word bank…</p>'}
 if(bq.trim()){const r=bankFind(bq);return`<p class="fine" role="status">${r.length?`${r.length>60?'The closest 60 of '+r.length:r.length} ${r.length==1?'match':'matches'} for “${esc(bq.trim())}”`:`Nothing for “${esc(bq.trim())}”. Try another English word, or pinyin without the accents.`}</p>${r.slice(0,60).map(bankRow).join('')}`}
 const L=BANK.filter(b=>isNaN(bgrp)?b.k==bgrp:b.k=='w'&&b.l==bgrp);return`<div class="chips">${GRP.map(([g,t])=>`<button class="chip" data-grp="${g}" aria-pressed="${g==bgrp}">${t}</button>`).join('')}</div><p class="fine">${L.length} ${bgrp=='p'?'phrases':bgrp=='r'?'everyday versions':'words'}. The ones with a sound button have been recorded so far.</p>${L.map(bankRow).join('')}`}
const sheetBody=()=>`<label class="find"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.500" cy="10.500" r="6.500"/><path d="M15.500 15.500L21 21"/></svg><input id="bq" type="search" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="Search in English or pinyin" aria-label="Search the word bank" value="${esc(bq)}"></label>
 <div class="row seg" ${bq.trim()?'hidden':''}>${[['basics','The basics'],['bank','Word bank']].map(([v,t])=>`<button class="opt" data-bview="${v}" aria-pressed="${bview==v}">${t}</button>`).join('')}</div>
 <div id="bankout">${bq.trim()||bview=='bank'?bankOut():basics()}</div>`;
A.addEventListener('input',e=>{if(e.target.id!='bq')return;bq=e.target.value;const s=A.querySelector('.seg');if(s)s.hidden=!!bq.trim();$('bankout').innerHTML=bq.trim()||bview=='bank'?bankOut():basics();const b=scroller();if(b)b.scrollTop=0});
const basics=()=>`<h2>The four tunes</h2><div class="row">${Object.keys(TONE).map(t=>`<button class="opt" data-meet="${t}">${curve(t)}<span>${TONE[t][1]}: ${NAME[t].toLowerCase()}</span></button>`).join('')}</div>
 ${Object.keys(LESSON).filter(n=>LESSON[n].words.length).sort((a,b)=>(b==P.les)-(a==P.les)).map(n=>`<h2>Lesson ${n}: ${LESSON[n].name}</h2>${LESSON[n].words.map(w=>`<div class="ln">${PICS[w]}<div><span class="zh" lang="zh-CN">${W[w][0]}</span> <b>${words(w)}</b><div>${W[w][2]}</div><p class="fine">${sounds(w)} ${W[w][4]}</p></div><button class="opt" data-play="${w}" aria-label="Play ${W[w][1]}">${I.ear}</button><button class="opt" data-playslow="${w}" aria-label="Play ${W[w][1]} slowly">Slow</button></div>`).join('')}`).join('')}
 <h2>Good to know</h2><p>Two low words in a row? The first one rises. That’s why nǐ hǎo sounds like ní hǎo.</p><p>Some endings are light and short, like the second part of xièxie.</p><p>Say báibái (bye) for most goodbyes. Use zàijiàn (goodbye) when you want to be a little more formal.</p><p>To answer an offer, name the thing and add xièxie (thanks): chá, xièxie.</p><p>The i in chī, shī and zhī isn’t “ee”. It’s a held “r” sound: “chr”. Some people, especially from the south of China, say it closer to “tsz”, so you may hear both.</p><p>X is a soft “sh”, q is a light “ch” and z is “dz”.</p><p>B, d and g have no puff of air. P, t and k have a strong one.</p>${MORE.TIPS.map(t=>`<p>${t}</p>`).join('')}`;
function drawSheet(){return`<div><div class="bar"><b class="ttl">Cheat sheet</b>${btn('sheet','Close','tb')}</div></div><div class="page pad">${sheetBody()}</div><div class="act">${btn('sheet',run?'Back to the lesson':'Back','go')}</div>`}
function drawCards(){const k=cards.q[0];if(!k)return`<div>${top(1)}</div><div class="page pad mid2"><h1>All caught up</h1><p>Cards you knew come back later. Cards you missed come back sooner.</p></div><div class="act">${btn('home','Done','go')}</div>`;
 const[z,p,e]=W[k],rev=cards.n%2&&!EAR.includes(k);return`<div>${top(cards.n/(cards.n+cards.q.length),'<div class="sec">Flashcards</div>')}</div><div class="page mid2"><div class="panel">${cards.open?mean(k):rev?`${PICS[k]}<h1>${e}</h1><p>Say it out loud first</p>`:`<div class="py">${p}</div><p>What does it mean?</p>`}</div></div><div class="act">${cards.open?`<p class="say">Did you know it?</p><div class="row">${btn('c-no','Not yet')}${btn('c-yes','Yes','go')}</div>${btn('c-hear','Hear it')}`:btn('c-open','Show the answer','go')+(rev?'':btn('c-hear',I.ear+'Hear it','opt mic'))}</div>`}
function review(s){return`<div class="pad"><h1>${s.g}</h1>${talk.length?talk.map((c,i)=>`<div class="ln">${PICS[c.w]}<div><span class="zh" lang="zh-CN">${W[c.w][0]}</span> <b>${words(c.w)}</b><div>${W[c.w][2]}</div>${c.pic?chart(c.w,c.pic):''}<p class="fine">${c.how=='tap'?'You tapped this one.':c.help?'You used a little help here.':'This is what I heard.'} ${c.note||''}</p></div>${c.url?`<button class="opt" data-url="${i}">You</button>`:''}<button class="opt" data-play="${c.w}">Example</button></div>`).join(''):'<p>Nothing recorded this time.</p>'}<p class="fine">Gold is the shape to aim for, red is your voice. Close is good enough.</p></div>`}

const warm=()=>{if(!ctx)return;const all=LS.steps.flatMap(s=>[s.w,s.clip,s.need,...(s.v?[]:s.cs||[]),...(s.ok||[])]).concat(LS.words,LS.say),own=new Set([...all.filter(w=>W[w]),...Object.keys(TONE).map(t=>'ma-'+t)]),them=new Set(LS.steps.flatMap(s=>[s.them,s.and,s.v?s.clip:0,...(s.v?s.cs||[]:[]),...(s.seq||[]).map(q=>q[0]=='them'&&q[1])]).filter(Boolean));
 for(const w of own)for(const u of [src(w),src(w,0,1),src(w,'m'),src(w,'m',1)])load(u).catch(()=>{});if(LS.v!='n')for(const w of them)for(const u of [src(w,LS.v),src(w,LS.v,1)])load(u).catch(()=>{});cut()};

// ---------- what happens ----------
const fresh=()=>{stop();wclose();rec?.fin();token++;ui={help:0,tries:0,wrong:[]}};
let entered=0;
async function enter(){fresh();run.past||={};run.far=Math.max(run.far||0,run.i);const old=run.past[run.i],re=run.i<run.far;if(old)ui={...old};ui.re=re;entered=Date.now();const me=token,s=step(run.list[run.i]);const x=STEPS.findIndex(q=>q.id==s.id);if(run.main)P.max=Math.max(P.max||0,x);save();if(!re&&!old&&(s.id=='a1'||s.id=='b1'))talk=P.talk=[];if(!re&&P.cur==s.id)ui.missed=1;draw();scrollTo(0,0);if(old)return;
 const b='[data-a=hear]';
 if(s.k=='tone')play('ma-'+s.t,{b,v:vo(s)});else if(s.k=='copy'||s.k=='accent')play(s.t?'ma-'+s.t:s.w,{b,v:vo(s)});else if(s.said)saySaid(s);else if(s.k=='teach'||(s.k=='pick'&&s.clip))play(s.w||s.clip,{b,v:vo(s)});else if(s.k=='reply'&&s.them)them(s)}
// the neighbor's line, or two lines one after the other
async function them(s,slow,b='[data-a=hear]'){const me=token;if(s.and&&ui.and&&!ui.ok){ui.and=0;draw()}const all=await play(s.them,{slow,b,v:LS.v});if(!s.and||me!=token)return;let go=all;if(all){const n=snd;await wait(200);go=n==snd}
 if(me!=token)return;showAnd(s,me);if(go&&!ui.rec)await play(s.and,{slow,b,v:LS.v})}
const showAnd=(s,me)=>{if(me==token&&!ui.and){ui.and=1;if(!ui.rec)draw()}};
const keep=()=>{run.past[run.i]={...ui,rec:0,ask:0,wait:0,nosound:0,at:ui.end?ui.at:null}};
function back(){keep();if(run.i<1)return;run.i--;enter()}
function next(){const s=step(run.list[run.i]);keep();if(ui.re){run.i++;return enter()}P.cur=0;if(!ui.missed&&P.miss[s.id]&&(s.back||!run.main))delete P.miss[s.id];
 if(ui.missed&&!s.back&&!run.list.includes(s.id+'!')&&(s.quiz||run.list.filter(x=>x.endsWith('!')).length<10)){let p=s.quiz?run.list.length:Math.min(run.i+5,run.list.length);
  while(p<run.list.length&&(x=>x.conv||x.quiz||['review','i-again','a1','score'].includes(x.id))(step(run.list[p])))p++;if(run.day)p=Math.min(p,run.list.indexOf('dayend'));run.list.splice(p,0,s.id+'!')}
 if(s.quiz&&!s.back)(P.quiz||={})[s.id]=!ui.missed;
 run.i++;if(run.i>=run.list.length)return finish();enter()}
function finish(){fresh();entered=Date.now();mark();if(run.main){P.done=today();P.i=P.far=0;P.list=null;for(const w of LS.words)if(!P.cards[w])P.cards[w]={box:0,due:today()}}
 const main=run.main;run=null;leave();if(main){P.tab='path';S['h:path']=0}else toast='Nice work! That round is done.';save();shown='';draw();toast=''}
const begin=(ids,name,main)=>{run={list:ids.slice(),i:0,name,main};enter()};
const wrong=(k,v,why)=>{if(!ui.wrong.includes(v))ui.wrong.push(v);lost({id:k});miss(k);ui.msg=why;ui.bad=1;save();draw();ding(0)};
const good=(s,w,how,r)=>{ui.ok=1;ui.said=w;ui.msg=how=='tap'?'Good answer.':ui.help?'There you go.':'I heard you: '+W[w][1].replace('?','')+'.';
 if(r?.say?.fix)ui.tip=r.say.t;
 else if(s.need!=w)ui.tip=NOTE[w]||'';else if(r?.say)ui.tip=r.say.t;
 if(s.conv&&!ui.re)talk.push({w,how,help:ui.help,url:r?.url,pic:r?.draw?.(w),note:ui.tip||''});P.talk=talk.map(({url,...c})=>c);if(ui.help>1){lost(s);miss(s.id)}card(s.need,!ui.missed);if(s.cr)card(s.cr,!ui.missed);ui.bad=0;save();draw();ding(1)};
async function mic(s){if(rec||ui.rec||ui.wait)return;P.ask=Date.now();save();const me=token;stop();ui.msg='';ui.nomic=0;ui.ok=ui.bad=0;ui.rec=1;ui.ask=1;ui.res=null;draw();let r;
 try{r=await listen(v=>{const m=$('mic');if(m)m.style.setProperty('--v',v)},()=>me!=token,()=>{ui.ask=0;draw()})}
 catch(e){session('playback');if(me!=token)return;ui.rec=ui.ask=0;const no=e?.name=='NotFoundError'?'I can’t find a microphone.':'The microphone isn’t available here.';tapNow=1;ui.nomic=1;ui.msg=no+' You can tap your answers for now.';return draw()}
 P.ask=0;
 if(me!=token)return;ui.rec=ui.ask=0;ui.wait=1;draw();await wait(30);if(!ready()&&!s.t){ui.wait=0;tapNow=1;ui.msg='Voice checking didn’t load, so tap your answers for now.';return draw()}const want=s.k=='reply'?[s.need,...(s.ok||[])]:s.w?[s.w]:null;const j=judge(r,want);if(me!=token)return;ui.wait=0;ui.res=j;if(s.k=='copy'&&j.draw)j.pic=j.draw(s.t||s.w);ui.tries++;
 if(j.none){ui.nomic=1;ui.msg='I couldn’t hear you. Get a little closer and speak up.';save();return draw()}
 if(s.k=='reply'){if(j.word&&want.includes(j.word))return good(s,j.word,'voice',j);
  if(j.word)ui.bad=1,lost(s),miss(s.id),ui.msg=`I heard ${W[j.word][0].replace(/[！。？]/g,'')} (${W[j.word][1]}), “${plain(j.word)}”. ${s.why||hints(s)}`;
  else{ui.msg='再说一遍？ (zài shuō yí biàn) means “say it again?” I didn’t quite catch that.'}save();draw();if(ui.bad)ding(0);return}
 if(s.t){const t=j.tone?.t;if(t==s.t){ui.ok=1;ui.msg='That matches.';ui.tip='Your line has the same shape.'}
  else if(!t){ui.msg='I’m not sure about that one. Try again and hold the sound a little longer.'}
  else{ui.bad=1;if(ui.tries>1)lost(s);miss(s.id);ui.msg=FIX[s.t+t]||TONE[s.t][3]}save();draw();if(ui.ok||ui.bad)ding(ui.ok);return}
 if(!j.word&&WEAK.includes(s.w)){ui.ok=1;ui.msg='Good. Now compare.';ui.tip='A word this short is hard for me to check. Play yourself, then the example.'}
 else if(j.word==s.w){ui.ok=1;ui.msg=`I heard ${W[s.w][1]}.`;ui.tip=j.say?j.say.t:'Now compare the two lines.';card(s.w,1)}
 else{ui.msg=j.word?`That sounded closer to ${W[j.word][1]}. Listen once more, then copy it.`:'I didn’t quite catch that. Listen again, then say it a bit slower.';if(j.word){ui.bad=1;miss(s.id);if(ui.tries>1)lost(s)}}save();draw();if(ui.ok||ui.bad)ding(ui.ok)}
const FIX={flatlow:'That was low. Bring your voice up and hold it there.',flatfall:'Your voice dropped. Keep it level, like one long note.',flatrise:'Your voice went up. Keep it level.',lowflat:'That was level, but too high. Go down to the bottom of your voice.',lowrise:'Your voice went up. Keep it low.',lowfall:'You dropped fast. Start low and stay low.',fallflat:'That stayed level. Start high and drop fast.',fallrise:'Your voice went up. This one drops.',falllow:'That stayed low. Start high, then drop.',riseflat:'That stayed level. Let it climb, like “huh?”',risefall:'Your voice dropped. This one climbs.',riselow:'That stayed low. Start in the middle and climb.'};
const WEAK=MORE.WEAK;
const HINT={...MORE.HINT,xiexie:['You want to thank them.','xiè'],bukeqi:['They thanked you, so say “you’re welcome”.','bú'],nihao:['You want to say hello.','nǐ'],zaijian:['You want to say bye.','zài'],baibai:['You want to say bye.','bái'],
 cha:['You want the word for tea.','ch'],hao:['It’s the second half of nǐ hǎo.','h'],chifan:['Two parts: eat, then meal.','chī'],mifan:['It ends like chī fàn.','mǐ'],beizi:['No puff of air at the start.','bēi'],shuixiexie:['Name the drink, then thank them.','shuǐ'],
 chaxiexie:['Pick a drink, then thank them.','chá'],haoxiexie:['Say okay, then thank them.','hǎo'],tingbudong:['You want to say you don’t understand.','tīng'],shui:['You want the word for water.','shuǐ']};
const NOTE={...MORE.NOTE,baibai:'Good choice. Báibái (bye) is the relaxed way to say it.',zaijian:'That works too. Zàijiàn (goodbye) is a bit more formal.',cha:'That’s natural. Add xièxie (thanks) to be friendly.',shui:'That’s natural. Add xièxie (thanks) to be friendly.',hao:'That’s natural. Add xièxie (thanks) to be friendly.',shuixiexie:'Water it is.',xiexie:'That works. Say hǎo (okay) first to be clear.'};
const hints=s=>HINT[s.need][0];
async function stuck(s){ui.bad=0;ui.help++;if(ui.help>1)lost(s);if(ui.help==1){ui.msg=hints(s)+` It starts with “${HINT[s.need][1]}”.`;draw();if(s.them)them(s,1,'[data-a=stuck]')}
 else{ui.msg='Say it along with me.';draw();play(s.need,{slow:1,v:mine(),b:'[data-a=stuck]'})}}
async function saySaid(s,slow,b='[data-a=hear]'){for(const[i,w]of s.cs.entries()){const me=token;if(i){const n=snd;await wait(slow?350:220);if(n!=snd||me!=token)return}if(!await play(w,{slow,v:vo(s),b})||me!=token)return}}
async function watch(s){const me=++token;ui.end=0;for(let i=0;i<s.seq.length;i++){ui.at=i;draw();const[w,k]=s.seq[i];await play(k,{v:w=='me'?'m':LS.v});if(me!=token)return;await wait(350);if(me!=token)return}ui.end=1;draw()}

// ---------- microphone settings and voice test ----------
let lab=null,probe=null;
const MICHELP={NotAllowedError:'The microphone is blocked. Click the icon at the left end of the address bar and allow the microphone, then try again. If you’re in the Claude app, open this page in Chrome or Edge instead. On Windows, also look in Settings, then Privacy & security, then Microphone.',
 NotFoundError:'I can’t find a microphone. Plug one in or turn your headset on, then try again.',NotReadableError:'Another app is holding the microphone. Close calls and recorders such as Zoom, Teams or Discord, then try again.',NoSupport:'This window can’t use a microphone at all. Open this page in Chrome or Edge.'};
const micHelp=e=>MICHELP[e?.name]||'The microphone didn’t start. Try again, or open this page in Chrome or Edge.';
const shut=()=>{probe?.close();probe=null};
const micList=async()=>{try{return(await navigator.mediaDevices.enumerateDevices()).filter(d=>d.kind=='audioinput'&&d.deviceId)}catch{return[]}};
const esc=t=>t.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);
async function micOn(){const L=lab,me=L.n=(L.n||0)+1;stop();shut();L.err='';L.on=0;L.ask=1;L.say='';draw();
 const slow=setTimeout(()=>{if(lab==L&&L.ask){L.say='Still waiting for permission. Look for a question near the address bar. If there isn’t one, open this page in Chrome or Edge.';draw()}},7000);
 try{const m=await openMic(()=>lab!=L||L.n!=me);probe=m;L.name=m.st.getAudioTracks()[0]?.label||'';L.list=await micList();if(lab!=L||L.n!=me){m.close();if(probe==m)probe=null;return}
  L.ask=0;L.on=1;L.say='';L.peak=0;let t=0,still=0;m.on=(d,raw)=>{t+=d.length/m.rate;const v=Math.min(1,raw*(P.gain||1)*9);L.peak=Math.max(raw,L.peak*.985);if(raw<1e-5)still+=d.length/m.rate;else still=0;
   if(L.buf){L.buf.push(d);if((L.len+=d.length)>m.rate*4)micSave()}
   const e=$('lvl');if(e)e.style.width=Math.round(Math.sqrt(v)*100)+'%';
   const say=still>1.5?'dead':L.peak*(P.gain||1)>.02?'good':t>2?'low':'';const w={dead:'Total silence. This microphone is muted, or it’s the wrong one. Check for a mute button, or pick another below.',good:'I can hear you.',low:'I hear very little. Say something. If the bar hardly moves, pick another microphone or turn up the boost.','':'Say something and watch the bar.'}[say],q=$('lvsay');if(q&&q.textContent!=w)q.textContent=w}}
 catch(e){if(lab!=L||L.n!=me)return;L.ask=0;L.on=0;L.err=micHelp(e)}finally{clearTimeout(slow)}draw()}
const micSave=()=>{const L=lab;if(!L?.buf||!probe)return;const x=new Float32Array(L.len);let o=0;for(const b of L.buf){x.set(b,o);o+=b.length}L.buf=null;L.url=wav(x,probe.rate);let s=0;for(const v of x)s+=v*v;L.quiet=Math.sqrt(s/x.length)<.004;const u=L.url;draw();playUrl(u,'[data-a=lab-play]')};
const bar=(t,x='')=>`<div><div class="bar"><b class="ttl">${t}</b>${btn('lab-x','Close','tb')}</div></div>`;
function drawMic(){const L=lab;return bar('Microphone settings')+`<div class="page pad">
 ${L.on?`<div class="lvbox"><div class="lv" role="img" aria-label="How loud you are"><i id="lvl"></i></div><p id="lvsay" role="status">Say something and watch the bar.</p></div>`:`<p>${L.err?'':'Turn it on, say something, and you’ll see whether I can hear you.'}</p>${L.err?`<p class="hint bad" role="alert">${L.err}</p>`:''}${L.say?`<p class="hint" role="status">${L.say}</p>`:''}${btn('lab-on',L.ask?'Waiting for permission…':I.mic+(L.err?'Try again':'Turn on the microphone'),'go mic',L.ask?'disabled':'')}`}
 ${L.on?`<h2>Which microphone</h2>${L.list.length>1?`<label class="sel"><select id="micsel" aria-label="Microphone">${L.list.map((d,i)=>`<option value="${esc(d.deviceId)}" ${(P.dev?d.deviceId==P.dev:d.label==L.name||!i&&!L.list.some(x=>x.label==L.name))?'selected':''}>${esc(d.label||'Microphone '+(i+1))}</option>`).join('')}</select></label>`:`<p>${esc(L.name||'Your microphone')} is the only one your browser shows me.</p>`}
 <h2>Boost</h2><p>Turn this up if the bar moves only a little when you talk.</p><div class="row three">${[[1,'Normal'],[2,'Louder'],[4,'Loudest']].map(([g,t])=>`<button class="opt" data-gain="${g}" aria-pressed="${(P.gain||1)==g}">${t}</button>`).join('')}</div>
 <h2>Background noise</h2><p>Your browser removes noise, but sometimes it removes your voice too. If parts of words go missing, switch it off.</p><div class="row">${[['','Remove noise'],['1','Leave it alone']].map(([v,t])=>`<button class="opt" data-raw="${v}" aria-pressed="${!!P.raw==!!v}">${t}</button>`).join('')}</div>
 <h2>Hear what I hear</h2>${L.buf?btn('lab-stop','Recording… tap when done','go mic on'):btn('lab-rec',I.mic+(L.url?'Record again':'Record a few seconds'),'go mic')}${L.url&&!L.buf?btn('lab-play',I.ear+'Play it back','opt mic')+`<p class="hint">${L.quiet?'That was very quiet. Try another microphone or a higher boost.':'If you can hear yourself clearly, the microphone works.'}</p>`:''}`:''}
 <p class="fine">Recordings stay on this device and disappear when you close the page.</p></div><div class="act">${btn('lab-x',lab.back=='test'?'Back to the voice test':lab.back=='match'?'Back to the game':run?'Back to the lesson':'Done','go')}</div>`}
function drawTest(){const L=lab,k=L.k,R=L.res;
 if(k==null)return bar('Voice test')+`<div class="page pad"><p>Pick something to say. You’ll record yourself, then see what I think you said.</p><h2>Words</h2>${LS.say.map(w=>`<button class="opt pickw" data-vt="${w}"><b>${W[w][1]}</b><span>${W[w][2]}</span></button>`).join('')}${`<button class="opt pickw" data-vt="any"><b>Guess my word</b><span>Say any of these</span></button>`}<h2>One tune</h2><div class="row">${Object.keys(TONE).map(t=>`<button class="opt" data-vt="${t}">${curve(t)}<span>${TONE[t][1]}: ${NAME[t].toLowerCase()}</span></button>`).join('')}</div><p class="fine">I only know these for now, so I can’t write down other sentences you say.</p></div><div class="act">${btn('lab-mic',I.mic+'Microphone settings','opt mic')}</div>`;
 const any=k=='any',t=TONE[k],row=R?`<div class="row">${btn('vt-mine',I.ear+'Hear yourself','opt mic')}${any&&!R.word?'':btn('hear-vt',I.ear+'Hear example','opt mic')}</div>`:'';
 let out='';
 if(L.err)out=`<p class="hint bad" role="alert">${L.err}</p>`;
 else if(R?.none)out=`<div class="heard"><p>I heard</p><h1>Nothing</h1><p>No voice came through. Check the microphone settings, then try again.</p></div>`;
 else if(R){const w=R.word,tn=R.tone?.t,hit=t?tn==k:any?!!w:w==k;
  out=`<div class="heard ${hit?'hit':''}"><p>${t?'I heard this tune':w?'I think you said':'I’m not sure what you said'}</p><h1>${t?(tn?NAME[tn]:'Not clear'):w?W[w][1]:'?'}</h1><p>${t?(tn?(hit?'That’s the one you picked.':`You picked ${NAME[k].toLowerCase()}. ${FIX[k+tn]||''}`):'Try again and hold the sound a little longer.'):w?`${W[w][2]}${any?'':hit?' That’s the one you picked.':' You picked '+W[k][1]+'.'}`:'Try again, a little slower and closer to the microphone.'}</p>${!t&&hit&&R.say?`<p class="hint">${R.say.t}</p>`:''}</div>
  ${R.pic?`<div class="panel lp">${chart(any?w:k,R.pic)}${partRow(R)}</div>`:''}
  ${t||!R.m?'':`<h2>It sounded closest to</h2><div class="closest">${near(R.m).map(([n,p])=>`<div><span>${n}</span><i><b style="width:${p}%"></b></i></div>`).join('')}</div><p class="fine">A longer bar means a closer match.</p>`}`}
 return bar('Voice test')+`<div class="page pad"><div class="panel vt">${any?'<div class="py">Say any one of these</div><div class="en">'+LS.say.map(w=>W[w][1]).join(', ')+'</div>':mean(k)}</div>${!R&&!L.err&&!any?`<div class="row">${btn('hear-vt',I.ear+'Hear it','opt mic')}${btn('slow-vt','Slowly')}</div>`:''}${out}${row}
 ${L.log.length>1?`<h2>Your tries</h2><p class="tries">${L.log.map(([ok,n])=>`<span class="${ok?'y':''}">${ok?'✓':'✕'} ${n}</span>`).join('')}</p>`:''}</div>
 <div class="act">${L.wait?'<p class="hint">Checking…</p>':L.rec?(L.ask?'<p class="hint">If your browser asks, allow the microphone.</p>':'')+btn('vt-stop',I.mic+'Listening… tap when done','go mic on','id="mic"'):btn('vt-go',I.mic+(R||L.err?'Record again':'Record myself'),'go mic')}<div class="row">${btn('vt-pick','Pick another')}${btn('lab-mic','Microphone')}</div></div>`}
// The closest matches, with everything that isn't one of the lesson's words shown as one line
const near=m=>{const o={};for(const[k,d]of m){const n=W[k]?W[k][1]:'Something else';if(!(o[n]<=d))o[n]=d}const e=Object.entries(o).sort((a,b)=>a[1]-b[1]).slice(0,3);return e.map(([n,d])=>[n,Math.round(Math.max(6,Math.min(100,(8.2-d)/4.8*100)))])};
async function vtest(){const L=lab,k=L.k,me=++token;stop();L.res=null;L.err='';L.rec=L.ask=1;draw();let r;const off=()=>lab!=L||token!=me;
 try{r=await listen(v=>$('mic')?.style.setProperty('--v',v),off,()=>{L.ask=0;draw()})}catch(e){if(off())return;L.rec=L.ask=0;L.err=micHelp(e);return draw()}
 if(off())return;L.rec=0;L.wait=1;draw();await wait(30);if(off())return;const t=TONE[k];if(!ready()&&!t){L.wait=0;L.err='Voice checking didn’t load. Check your connection and reload the page.';return draw()}
 const j=judge(r,t?null:k=='any'?[]:[k]);L.wait=0;L.res=j;const pk=k=='any'?j.word:k;if(pk&&j.draw)j.pic=j.draw(pk);save();if(!j.none){const ok=t?j.tone?.t==k:k=='any'?!!j.word:j.word==k;L.log=[...L.log,[ok,t?(j.tone?.t?NAME[j.tone.t]:'not clear'):j.word?W[j.word][1]:'not sure']].slice(-8)}draw();A.querySelector('.page')?.scrollTo(0,0)}
// ---------- matching game ----------
const MG=()=>LS.match?[...LS.match,'nihao','xiexie','bukeqi','baibai']:LS.say,mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const newMatch=(tap,set)=>{const e=mix(set||MG()).slice(0,6);let c=mix(e);while(c.every((w,i)=>w==e[i]))c=mix(e);return{v:'match',set,tap,e,c,got:[],n:0,sel:'',show:'',msg:'',bad:'',log:[]}};
const mline=w=>`${W[w][1]} means “${plain(w)}”`;
function drawMatch(){const L=lab,left=L.e.filter(w=>!L.got.includes(w)),won=!left.length,done=w=>L.got.includes(w);
 const en=w=>`<button class="opt tile ${done(w)?'got':L.bad==w?'no':''}" data-me="${w}" ${done(w)?'disabled':''} ${L.tap?`aria-pressed="${L.sel==w}"`:''}>${PICS[w].replace('role="img"','aria-hidden="true"')}<b>${W[w][2].replace('!','')}</b>${done(w)||L.show==w?`<span>${W[w][1]}</span>`:''}</button>`;
 const zh=w=>`<button class="opt tile zhw ${done(w)?'got':L.bad==w?'no':''}" data-mz="${w}" ${done(w)?'disabled':''} aria-pressed="${L.sel=='z-'+w}"><b>${W[w][1]}</b></button>`;
 const head=won?`<div class="heard hit"><h1>All matched!</h1><p>${L.n==L.e.length?'Every one on the first try.':`${L.e.length} words in ${L.n} tries.`}</p></div>`:`<p>${L.tap?'Tap an English word, then the Mandarin that means the same.':'Say any of these in Mandarin. The card clears when I hear it.'}</p>`;
 return bar('Matching game')+`<div class="page pad">${head}${L.tap?`<div class="mcols"><div>${L.e.map(en).join('')}</div><div>${L.c.map(zh).join('')}</div></div>`:`<div class="mgrid">${L.e.map(en).join('')}</div>`}</div>
 <div class="act ${L.bad?'notyet':''}">${L.err?`<p class="hint bad" role="alert">${L.err}</p>`:L.msg?`<p class="${L.bad?'say verdict':'hint'}" role="status">${L.msg}</p>`:''}
 ${won?btn('mg-new','Play again','go'):L.tap?'':L.wait?'<p class="hint">Checking…</p>':L.rec?(L.ask?'<p class="hint">If your browser asks, allow the microphone.</p>':'')+btn('mg-stop',I.mic+'Listening… tap when done','go mic on','id="mic"'):btn('mg-say',I.mic+(L.n?'Say another':'Tap and speak'),'go mic')}
 <div class="row">${won||L.rec||L.wait||L.tap?'':btn('mg-hint','Give me a hint')}${L.err?btn('lab-mic','Fix microphone'):''}${btn('mg-mode',L.tap?'Say them instead':'Tap them instead')}</div></div>`}
const hitMatch=w=>{const L=lab;L.got.push(w);L.n++;L.sel=L.show=L.bad='';L.msg=`Yes, ${mline(w)}.`;L.slip=0;card(w,1);save();draw();ding(1)};
const slip=(w,msg)=>{const L=lab;L.n++;L.bad=w;L.sel='';L.msg=msg;draw();ding(0)};
async function sayMatch(){const L=lab,me=++token,left=()=>L.e.filter(w=>!L.got.includes(w));stop();L.err=L.msg=L.bad='';L.rec=L.ask=1;draw();let r;const off=()=>lab!=L||token!=me;
 try{r=await listen(v=>$('mic')?.style.setProperty('--v',v),off,()=>{L.ask=0;draw()})}catch(e){if(off())return;L.rec=L.ask=0;L.err=micHelp(e)+' You can also tap them instead.';return draw()}
 if(off())return;L.rec=0;L.wait=1;draw();await wait(30);if(off())return;L.wait=0;if(!ready()){L.err='Voice checking didn’t load. Tap them instead, or reload the page.';return draw()}
 const j=judge(r,left()),w=j.word;save();if(j.none){L.msg='I couldn’t hear you. Get a little closer and speak up.';return draw()}
 if(!w){L.msg='I didn’t quite catch that. Try it once more, a little slower.';return draw()}
 if(L.got.includes(w)){L.msg=`I heard ${W[w][1]}. You already matched that one.`;return draw()}hitMatch(w)}
function matchTap(a,d){const L=lab;
 if(a=='mg-new'){lab=newMatch(L.tap,L.set);return draw()}if(a=='mg-mode'){stop();token++;rec?.fin();P.mtap=L.tap?0:1;save();lab=newMatch(!L.tap,L.set);return draw()}
 if(a=='mg-stop')return rec?.fin();if(L.rec||L.wait)return;if(a=='mg-say')return sayMatch();
 if(a=='mg-hint'){const w=L.e.find(x=>!L.got.includes(x));L.show=w;L.bad='';L.msg=`${mline(w)}. Listen, then say it.`;L.msg=L.msg[0].toUpperCase()+L.msg.slice(1);draw();return play(w,{v:mine()})}
 const e=d.me,z=d.mz;L.bad='';L.msg='';
 if(!L.tap){if(e){L.msg=`How do you say “${plain(e)}”? Tap the red button and say it.`;draw()}return}
 if(z)play(z,{v:mine()});const cur=L.sel,pe=e||(cur.startsWith('z-')?'':cur),pz=z||(cur.startsWith('z-')?cur.slice(2):'');
 if(!pe||!pz){L.sel=e||'z-'+z;return draw()}
 if(pe==pz)return hitMatch(pe);slip(pz,`Not quite. ${mline(pz)[0].toUpperCase()+mline(pz).slice(1)}.`)}
function openLab(v,set){stop();rec?.fin();token++;if(ui.rec||ui.wait)ui.rec=ui.ask=ui.wait=0;const was=lab;shut();lab=v=='mic'?{v,back:was?.v,keep:was}:v=='match'?newMatch(P.mtap??tapping(),set):{v,k:null,log:[]};draw();if(v=='mic')navigator.permissions?.query({name:'microphone'}).then(p=>{if(p.state=='granted'&&lab?.v=='mic'&&!lab.on&&!lab.ask)micOn()}).catch(()=>{})}
function closeLab(){stop();rec?.fin();token++;shut();const k=lab.keep;lab=k||null;if(k){k.rec=k.ask=k.wait=0;k.err=''}else if(!run)leave();else if(run){tapNow=0;if(ui.res?.none||ui.nomic){ui.msg='';ui.nomic=0}}draw()}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&probe){shut();if(lab){lab.on=0;lab.buf=null;lab.say='Paused while you were away.';draw()}}});
A.addEventListener('change',e=>{if(e.target.id=='micsel'){P.dev=e.target.value;save();if(lab)lab.url='';micOn()}});
function labTap(a,d){const L=lab;if(L.v=='match')return matchTap(a,d);
 if(d.gain){P.gain=+d.gain;save();return draw()}if(d.raw!=null){P.raw=d.raw?1:0;save();return micOn()}
 if(d.vt){L.k=d.vt;L.res=null;L.err='';L.log=[];draw();return d.vt=='any'||play(TONE[d.vt]?'ma-'+d.vt:d.vt,{v:mine(),b:'[data-a=hear-vt]'})}
 if(a=='lab-on')return micOn();if(a=='lab-rec'){stop();L.buf=[];L.len=0;return draw()}if(a=='lab-stop')return micSave();if(a=='lab-play')return playUrl(L.url,'[data-a=lab-play]');
 if(a=='vt-go')return vtest();if(a=='vt-stop')return rec?.fin();if(a=='vt-pick'){stop();token++;rec?.fin();lab={v:'test',k:null,log:[]};return draw()}
 if(a=='vt-mine')return playUrl(L.res.url,'[data-a=vt-mine]');
 if(a=='hear-vt'||a=='slow-vt'){const w=L.k=='any'?L.res.word:L.k;return play(TONE[w]?'ma-'+w:w,{slow:a=='slow-vt',v:mine(),b:`[data-a=${a}]`})}}

A.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;if(ctx&&ctx.state!='running')ctx.resume().catch(()=>{});if(b.dataset.wd)return wtap(b);if(b.dataset.line)return play(b.dataset.line,{v:W[b.dataset.line]?mine():'f',b:`[data-line="${b.dataset.line}"]`});
 if(Date.now()-entered<300&&b.closest('.act,.home,.stage'))return; // a double tap must not answer the next screen
 const d=b.dataset,a=d.a,s=run&&step(run.list[run.i]);
 if(a=='lab-x')return closeLab();if(a=='lab-mic')return openLab('mic');if(a=='lab-test')return openLab('test');if(a=='lab-match')return openLab('match');if(d.part)return playPart(lab?.res||ui.res,+d.part);if(lab)return labTap(a,d);
 if(d.play)return play(d.play,{v:mine(),b:`[data-play=${d.play}]`});if(d.playslow)return play(d.playslow,{slow:1,v:mine(),b:`[data-playslow=${d.playslow}]`});
 if(d.url){return playUrl(talk[d.url].url,`[data-url="${d.url}"]`)}
 if(pick)return pickTap(a,d);
 if(d.tab){stop();ui={};P.tab=d.tab;save();return draw()}
 if(d.mode){P.mode=d.mode;tapNow=0;save();return draw()}
 // open another lesson where it is: the page stays put, only as much scrolling as it takes to show its button
 if(d.les){if(+d.les!=P.les){const y=b.closest('li')?.getBoundingClientRect().top;stop();openLesson(+d.les);ui={};save();warm();draw();const li=A.querySelector('.path .now'),box=scroller();if(li&&box){if(y!=null)box.scrollTop+=li.getBoundingClientRect().top-y;const g=li.querySelector('.go').getBoundingClientRect(),q=box.getBoundingClientRect();if(g.bottom>q.bottom-12)box.scrollTop+=g.bottom-q.bottom+12;if(li.getBoundingClientRect().top<q.top)box.scrollTop+=li.getBoundingClientRect().top-q.top-8;if(!calm()){li.querySelector('.lbox').animate([{clipPath:'inset(0 0 100% 0 round 22px)',opacity:.3},{clipPath:'inset(0 0 0 0 round 22px)',opacity:1}],{duration:320,easing:EASE});slide([A.querySelector('.hero h1')],'0','14px')}}}return}
 if(a?.startsWith('p-')){stop();openPick(a.slice(2));return draw()}
 if(a=='lwords'){stop();openPick('say',[...LS.words]);return draw()}
 if(d.bview||d.grp){if(d.grp)bgrp=d.grp;else bview=d.bview;const o=$('bankout'),y=o.offsetTop;draw();if(!calm())slide([$('bankout')],d.bview=='basics'?'-50px':'50px','0');return}
 if(d.voice){P.voice=d.voice;ui.heard=1;save();draw();return play('nihao',{v:d.voice,b:`[data-voice=${d.voice}]`})}
 if(d.meet){if(!sheet&&s){ui.show=d.meet;(ui.seen||=[]).push(d.meet);draw()}return play('ma-'+d.meet,{v:mine(),b:`[data-meet=${d.meet}]`})}
 if(a=='sheet'){stop();rec?.fin();token++;if(ui.rec||ui.wait){ui.rec=ui.ask=ui.wait=0}if(s?.and)ui.and=1;if(!ui.end)ui.at=null;sheet=!sheet;return draw()}
 if(a=='back')return back();
 if(a=='home'){fresh();P.ask=0;save();run=null;leave();cards=null;return draw()}
 if(a=='start'){ui={};return P.list&&P.i>0?(run={list:P.list,i:P.i,far:P.far,main:1},enter()):begin(STEPS.map(x=>x.id),'',1)}
 if(a=='day')return beginDay();
 if(a=='replay')return begin(REPLAY,'Day two replay');
 if(a=='reset'){if(!ui.sure){ui.sure=1;return draw()}for(const w of LS.words)delete P.cards[w];P={...P,...structuredClone(OWN)};tapNow=0;talk=[];ui={};save();return draw()}
 if(a=='c-open'){cards.open=1;draw();return play(cards.q[0],{v:mine(),b:'[data-a=c-hear]'})}if(a=='c-hear')return play(cards.q[0],{v:mine(),b:'[data-a=c-hear]'});
 if(a=='c-yes'||a=='c-no'){const k=cards.q.shift();card(k,a=='c-yes');if(a=='c-no')cards.q.push(k);cards.n++;cards.open=0;save();return draw()}
 if(a=='quiet'){ui.bad=0;if(ui.ask){token++;ui.ask=ui.rec=0;P.mode='mic'}const t=tapping();tapNow=0;P.mode=t?'mic':'tap';ui.msg='';ui.tries=0;save();return draw()}
 if(!s)return;
 if(a=='next')return next();if(a=='watch')return watch(s);if(a=='en'){ui.en=1;return draw()}
 if(a=='mic')return mic(s);if(a=='stop')return rec?.fin();if(a=='stuck')return stuck(s);
 if(a=='mine')return playUrl(ui.res.url,'[data-a=mine]');if(a=='hearme')return play(ui.said,{v:mine(),b:'[data-a=hearme]'});if(a=='heartry')return play('ma-'+ui.last,{v:vo(s),b:'[data-a=heartry]'});
 if(a=='said'){ui.ok=1;ui.msg='Good. Say it out loud when you can.';return draw()}
 if(a=='skip'){lost(s);miss(s.id);return next()}
 if(a=='open'){ui.open=1;return draw()}
 if(a=='hear'||a=='slow'){if(s.said)return saySaid(s,a=='slow',`[data-a=${a}]`);if(s.k=='reply')return s.them&&them(s,a=='slow',`[data-a=${a}]`);const w=s.t?'ma-'+s.t:s.w||s.clip;return w&&play(w,{slow:a=='slow',v:vo(s),b:`[data-a=${a}]`})}
 if(d.t){if(ui.ok)return;if(d.t==s.t){ui.ok=1;ui.show=s.t;draw();return ding(1)}ui.last=d.t;return wrong(s.id,d.t,`You picked ${NAME[d.t].toLowerCase()}. Tap to compare the two tunes, one at a time.`)}
 if(d.m){if(ui.ok)return;const y=s.ya[ui.at2||0];if(d.m!=y[3])return wrong(s.id,d.m,`${spell(y,d.m)} would be ${NAME[d.m].toLowerCase()}. ${{fall:'This part drops.',rise:'This part climbs.',low:'This part stays at the bottom.',flat:'This part stays high.'}[y[3]]} Listen again.`);
  ui.at2=(ui.at2||0)+1;ui.bad=0;ui.msg='';ui.wrong=[];if(ui.at2<s.ya.length&&s.ya[ui.at2].length>3){ui.msg=`Yes! Now the ${['second','third','fourth'][ui.at2-1]} part.`;draw();return ding(1)}
  ui.ok=1;save();draw();return ding(1)}
 if(d.p!=null){const i=+d.p;if(i==s.r){ui.ok=1;if(s.c)card(s.c,!ui.missed);save();draw();return ding(1)}return wrong(s.id,i,s.why)}
 if(d.w){if(d.w==s.need||(s.ok||[]).includes(d.w))return good(s,d.w,'tap');return wrong(s.id,d.w,`${W[d.w][1]} means “${plain(d.w)}”. ${hints(s)}`)}
});
if(P.ask&&Date.now()-P.ask<12e4&&P.list){P.ask=0;run={list:P.list,i:P.i,far:P.far,main:1};enter()}else draw();
if(ctx)warm();
Object.defineProperty(window,'__steps',{get:()=>STEPS});window.__lesson={get ui(){return ui},get run(){return run},get P(){return P}};
}
