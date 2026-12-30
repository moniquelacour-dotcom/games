/* Stories for unicorn-quest.html. One entry = one locked land.
   a = arrival (cards of 2 to 3 sentences), clues = three clue cards. In each clue the FIRST sign is the right one;
   the game shuffles where it stands. The other two signs look close to it, so the whole word has to be read.
   door = the door word in three parts, c = the ending, next = the teaser.
   tale = Rider's Tale paragraphs (plain text). The tales are a ladder: the game gives them in array order, about 60 words
   up to about 200 in steps of 10, so keep each one's length (within 5 words) if you edit it.
   Tokens: {rider} {unicorn}. No real names in this file. */
export const STORIES = [
 { place:"Grape Grove", title:"The Shy Snake", look:"grove", friend:"kate", gem:"Grove Gem", color:"#8e5be8",
   a:["{rider} and {unicorn} came to Grape Grove, a hill of green vines. Kate and Moss sat by a big crate of plump grapes.",
      "A dark spell had locked the gate. A small snake slid out and blocked the path. It had hid three parts of the door word!"],
   clues:[
    {t:"The snake said, \"I hid a part by a tall bird.\" Ride to the crane.", s:["crane","crate","crave"]},
    {t:"Kate gave the snake a grape. It was a fine trade. Ride to the sign that says trade.", s:["trade","trail","train"]},
    {t:"The last part is not in a place you can hide. It sits on a flat plate. Ride to the plate.", s:["plate","place","plane"]}],
   door:["gr","ape","s"], open:"The word is grapes! The vines let go of the gate.",
   c:["The snake gave a happy grin and a little swish. A green gem sat under the last crate.",
      "{rider} took the gem, and the grove began to glow. Kate and Moss ate six plump grapes."],
   next:"A trunk is stuck in the sand at Splash Bay. What is inside?",
   tale:[
    `Moss found a big grape. It was as big as an apple!`,
    `He tried to take a bite, but the grape slipped. It rolled down the hill. Moss ran. {unicorn} ran too.`,
    `The grape hit a stump and stopped. Splat! Now Moss had purple spots on his nose. {rider} giggled. Moss just licked his nose and smiled. "What a snack!" said Kate.`] },

 { place:"Splash Bay", title:"The Stuck Trunk", look:"beach", friend:"june", gem:"Bay Gem", color:"#1fa9e0",
   a:["The friends rode to Splash Bay by the sea. June and Blaze made a sprint on the sand.",
      "A trunk was stuck in a pile of slime. Three stamps on the lid had come off. They must find them to get in."],
   clues:[
    {t:"Do not go down the slide. A stamp fell in the slime. Ride to the slime.", s:["slime","slide","slice"]},
    {t:"A big whale swam up and blew a spout. It had a stamp on its nose. Ride to the whale.", s:["whale","wheel","while"]},
    {t:"The last stamp is close. It is on top of a wet stump. Ride to the stump.", s:["stump","stamp","stomp"]}],
   door:["tr","unk","s"], open:"The word is trunks! The lid sprang open with a click.",
   c:["Inside the trunk lay a blank map and a blue gem. {rider} held the gem up to the sun.",
      "A line began to run across the map. It went up and up to a grand gold hill."],
   next:"A gold throne waits at the top. But who took the plume?",
   tale:[
    `June found a bottle stuck in the sand at Splash Bay. A note was inside. "Help!" it said. "My hat is on the big rock."`,
    `{rider} looked up. A little crab sat on the rock. He was shaking his claws at the sky. His red hat was stuck on a stick.`,
    `{unicorn} gave a jump and grabbed it. The crab put on his hat. Then he did a funny crab dance for them.`] },

 { place:"Gold Hill", title:"The Plume Throne", look:"gold", friend:"luke", gem:"Plume Gem", color:"#f2a81d",
   a:["The friends rode up Gold Hill to a grand palace. Black spikes stood all around the gate.",
      "Luke said the plume was gone from the throne. Dame Dusk took it, and the palace shut its gate."],
   clues:[
    {t:"One spike is not like the rest. It has a gold tip. Ride to the spike.", s:["spike","spine","spoke"]},
    {t:"It is not a plum, so do not take a bite! It is soft and it can float. Ride to the plume.", s:["plume","plum","plane"]},
    {t:"Bolt gave a stomp by the last sign. Here is the spot where a king can sit. Ride to the throne.", s:["throne","throat","thorn"]}],
   door:["thr","one","s"], open:"The word is thrones! The spikes sank into the hill.",
   c:["{rider} set the plume back on the throne. It shone like the sun, and a gold gem fell into her hand.",
      "Far off, Dame Dusk let out a grumble. She rode a cold wind to the land of frost."],
   next:"The lake is ice, and the gate is a block of snow!",
   tale:[
    `At the palace, the king could not take a nap. Something kept tickling his nose. "Is it a bug?" he asked. "Is it a ghost?"`,
    `Luke looked under the bed. {rider} looked behind the throne. Then they saw it. A white plume had slipped out of the king's hat. It hung in front of his face and wiggled when he puffed.`,
    `{rider} tucked it back in. The king gave a big yawn. Soon he was snoring on his throne.`] },

 { place:"Frost Gate", title:"The Block of Snow", look:"snow", friend:"kate", gem:"Frost Gem", color:"#4fb6f2",
   a:["Snow fell on the land of frost. {unicorn} made a puff of white each time she let out a breath.",
      "The gate was a big block of snow. Kate felt it and said, \"It is locked with ice. We need three parts to melt it.\""],
   clues:[
    {t:"This is not the forest, and it is not the front gate. A white frost is on the sign. Ride to the frost.", s:["frost","forest","front"]},
    {t:"Moss slid down a hill and hit a red sled. A part was stuck to it. Ride to the sled.", s:["sled","slid","slide"]},
    {t:"The last part is as hard as rock. It is not in a store. Ride to the stone.", s:["stone","store","stove"]}],
   door:["fr","ost","y"], open:"The word is frosty! The block of snow fell with a thump.",
   c:["Under the snow sat a gem of ice. It did not melt in her hand, and it did not feel cold.",
      "{unicorn} gave a stomp, and a path of ice shot out. The friends slid all the way down the hill!"],
   next:"It is so hot in the dunes. Can they find some shade?",
   tale:[
    `Kate and {rider} wanted to make a snowman. They rolled a big ball for the bottom. Then they made a little ball for the top. Moss stood by and watched.`,
    `Kate stuck in a long carrot for the nose. She gave the snowman two black stones for eyes. When she turned around to get a scarf, there was a crunch.`,
    `The nose was gone! Moss had orange crumbs on his lips. "Moss!" said Kate.`,
    `{rider} stuck a pine cone on the snowman. "He can not eat that," she said. Moss ate it.`] },

 { place:"The Gold Dunes", title:"The Shape in the Sand", look:"dunes", friend:"june", gem:"Dune Gem", color:"#e8792f",
   a:["The friends rode in the hot gold dunes. The sand was soft, and the sun was big and bright.",
      "Then the sand began to shake. A shape rose up, and it was a gate made of sand! It had three holes in it."],
   clues:[
    {t:"June said, \"It is too hot in the sun.\" A part is in a cool spot. Ride to the shade.", s:["shade","shape","shake"]},
    {t:"A rider lost a red cape in the wind. A part is in the pocket. Ride to the cape.", s:["cape","cave","cane"]},
    {t:"Blaze ran up a tall hill of sand and did not stop. Ride to the dune.", s:["dune","dude","duck"]}],
   door:["gl","ide","s"], open:"The word is glides! The sand slid off the gate.",
   c:["A gem as red as the sun rolled out of the sand. {rider} jumped down and grabbed it.",
      "Now {unicorn} could glide on the sand and not sink. She ran so fast that the wind sang."],
   next:"Smoke is in the sky. The fire hill is awake!",
   tale:[
    `It was so hot in the dunes that Blaze did not want to walk. He flopped down on the sand and shut his eyes. "Get up," said June. Blaze did not budge.`,
    `{rider} had an idea. She rode {unicorn} up a tall dune and looked around. Far off, she spotted a little pond with a tall palm tree.`,
    `"Blaze!" she yelled. "There is cold water, and there is shade!"`,
    `Blaze popped up. He ran so fast that June had to hang on to her hat. He jumped into the pond with a huge splash. Then he would not get out!`] },

 { place:"Ember Hill", title:"The Flame That Went Out", look:"ember", friend:"june", gem:"Flame Gem", color:"#ff4f2e",
   a:["Red light ran down the side of Ember Hill. This was a home for fire, and Blaze felt strong here.",
      "But the big flame at the gate was out. If it stays out, the gate will stay shut. Three sparks can wake it."],
   clues:[
    {t:"Do not stop at the frame. Look for the red and gold light. Ride to the flame.", s:["flame","frame","flake"]},
    {t:"Gray puffs drift up from the ground. June gave a cough. Ride to the smoke.", s:["smoke","spoke","smile"]},
    {t:"A dragon egg sat here, and it was not safe. You were not scared at all. Ride to the sign that says brave.", s:["brave","brake","braid"]}],
   door:["fl","ame","s"], open:"The word is flames! The big fire woke up with a roar.",
   c:["The egg began to crack. A tiny dragon stuck out its nose and gave a sneeze of smoke!",
      "It held a red gem in its claws. It gave the gem to {rider}, and then it fell asleep on Blaze."],
   next:"The moon fell in the lake. Or did it?",
   tale:[
    `The tiny dragon had a cold. His nose was red, and he could not stop sneezing. "Ah, ah, ah-choo!" A puff of fire shot out. It made a black spot on June's cape.`,
    `"Ah-choo!" The next one almost hit Blaze on the tail. "We must help him," said {rider}, "or he will set the whole hill on fire."`,
    `They made him a nest of flat, warm stones. June fed him hot pepper soup. At last, the little dragon shut his eyes.`,
    `They all began to tiptoe away. Then {unicorn} stepped on a twig. Snap! The dragon woke up. "AH-CHOO!" This time, he toasted all of June's marshmallows. Nobody was upset about that.`] },

 { place:"Moon Lake", title:"The Moon in the Lake", look:"moon", friend:"luke", gem:"Moon Gem", color:"#7f8cff",
   a:["At night the friends came to Moon Lake. A big white moon sat in the still water.",
      "The gate had no lock and no key. It just had a note. \"Light me up,\" said the note, \"and I will let you in.\""],
   clues:[
    {t:"A bug with a tiny lamp flew by. It did not blow, and it did not grow. Ride to the glow.", s:["glow","grow","blow"]},
    {t:"Luke saw a log on the lake. It did not sink. Ride to the sign that says float.", s:["float","flute","flat"]},
    {t:"Bolt put his nose up to the night sky. What is big and round and white? Ride to the moon.", s:["moon","mood","moan"]}],
   door:["gl","ow","ing"], open:"The word is glowing! Light ran up both sides of the gate.",
   c:["The moon in the lake was a gem! It was as white as milk, and it lit up the night.",
      "{rider} saw her own face in the water. She looked like a real rider now."],
   next:"Boom! A storm is on the ridge, and it knows her name.",
   tale:[
    `Luke could not sleep. He sat by Moon Lake and stared at the water. A big moon sat in it, round and bright.`,
    `Then a little frog hopped onto a lily pad. Plop! The moon began to wiggle. It broke into a hundred bits. "Oh no!" said Luke. "The frog broke the moon!"`,
    `He got a bucket and waded into the lake. He scooped and scooped, but all he got was water and mud. Bolt snorted. It sounded like a laugh.`,
    `{rider} woke up and rubbed her eyes. "Luke," she said, "look up." The moon was still in the sky. It was fine.`,
    `Luke's cheeks got pink. "I was just giving the lake a bath," he said. The frog did not believe him.`] },

 { place:"Storm Ridge", title:"The Storm With a Name", look:"storm", friend:"luke", gem:"Storm Gem", color:"#ffd02e",
   a:["The wind was wild on Storm Ridge. Luke held on to his hat, but Bolt loved it.",
      "The clouds made a gate in the sky, and it was shut. \"Rider,\" said the storm, \"find my three lost lights.\""],
   clues:[
    {t:"A line of gold ran down the rock. It was long and thin. Ride to the stripe.", s:["stripe","strike","string"]},
    {t:"Do not be too bold! A flash hit the hill. Ride to the bolt.", s:["bolt","bold","belt"]},
    {t:"It is not a clown, and it is not a crowd. It is soft and gray, and it is full of rain. Ride to the cloud.", s:["cloud","clown","crowd"]}],
   door:["str","ipe","s"], open:"The word is stripes! The clouds split, and the sun came in.",
   c:["The storm was not mean at all. It was lost, and it just wanted some help to get home.",
      "It left a gem in the grass that hummed and sparked. Then a stripe of red, gold, and green lit up the sky."],
   next:"Down, down, down. Who is in the crystal cave?",
   tale:[
    `The storm was back on Storm Ridge. It was not mad. It was bored. "Play with me," said the storm.`,
    `First, it took Luke's hat. It spun the hat up, down, and around a pine tree. Luke chased it and slipped in a puddle. Next, it puffed at {unicorn} until her mane stuck out on all sides. She looked like a big dandelion.`,
    `{rider} had to think fast. She dug in her bag and found a long red ribbon and two sticks. She made a kite. "Here," she said. "This is for you."`,
    `The storm grabbed the kite and lifted it high. It did a loop and a dive. The storm was so happy that it made a rainbow.`,
    `Then it gave Luke his hat back. It was full of rain.`] },

 { place:"Crystal Cave", title:"The Song in the Dark", look:"crystal", friend:"kate", gem:"Song Gem", color:"#e052c8",
   a:["The path went down into a cave. Pink and blue crystals stuck out of the rock on both sides.",
      "Kate gave one a tap, and it rang like a bell. The gate wants a song, but three notes are lost."],
   clues:[
    {t:"A dog can bark, but that is not it. This spot has no light. Ride to the dark.", s:["dark","bark","park"]},
    {t:"Two rocks hit, and a tiny light flew up. Ride to the spark.", s:["spark","speak","spare"]},
    {t:"Do not pull the chain. Hear the bell sing in the wind. Ride to the chime.", s:["chime","chain","chin"]}],
   door:["sp","ark","s"], open:"The word is sparks! The crystals sang, and the gate slid back.",
   c:["In the back of the cave sat Dame Dusk. She was not mad. She was sad, and she hummed a slow tune.",
      "When she saw {rider}, she ran. But she left a pink gem, and a note that said, \"Find me.\""],
   next:"The trail in the woods has two ends. Pick the right one!",
   tale:[
    `Dame Dusk was in the Crystal Cave, and she wanted to sing. There was just one problem. She did not know a happy song. "All my songs are slow and sad," she said. "They make the bats cry." A little bat on the wall sniffled.`,
    `Kate tapped a pink crystal. Ping! Then she tapped a blue one. Pong! {rider} began to clap. "Ping, pong, clap," she sang. "Ping, pong, clap!" Moss stamped his feet in time, and {unicorn} shook her mane.`,
    `Dame Dusk tapped her toe. She hummed a bit. Then she opened her mouth and sang as loud as she could. She was not a good singer. She sounded like a goose with a sore throat.`,
    `The crystals shook. But the little bat stopped crying and began to dance. "Again!" said the bat. So Dame Dusk sang it ten more times.`] },

 { place:"Glowcap Woods", title:"The Trail That Hid", look:"glow", friend:"kate", gem:"Trail Gem", color:"#2fd6a3",
   a:["In Glowcap Woods, the caps on the plants glow at night. Moss ate one, and his nose lit up!",
      "The gate was made of roots. The trail to it kept on moving. \"It wants us to look close,\" said Kate."],
   clues:[
    {t:"You can not hop on a train in the woods. Stay on the thin dirt path. Ride to the trail.", s:["trail","train","tail"]},
    {t:"It has a shell, and it is very slow. It left a line of slime. Ride to the snail.", s:["snail","snake","snack"]},
    {t:"Moss has a hole in his blanket. Kate can fix it with a bit of cloth. Ride to the patch.", s:["patch","path","pinch"]}],
   door:["tr","ail","s"], open:"The word is trails! The roots let go, one by one.",
   c:["The snail had the gem on its back the whole time! It took one hour to give it to {rider}.",
      "\"Thank you,\" said {rider}, and she did not rush it. A good rider can wait."],
   next:"Can a unicorn run on a cloud? Time to race!",
   tale:[
    `The snail had a job. She had to take a letter to the old owl, who lived in a tall tree.`,
    `"I can take it for you," said {rider}. "{unicorn} is fast." "No, thank you," said the snail. "It is my job."`,
    `So off she went. She inched over roots. She slid around a puddle. {rider} rode beside her and waited, and waited, and waited. Moss took a nap, woke up, and took another nap.`,
    `At last, the snail came to the tree. Up she went, bit by bit. The snail slipped once, but she held on tight. The owl took the letter and put on his glasses. He read it out loud.`,
    `"Happy birthday," it said. "I hope I am not late." The owl smiled. His birthday had been last spring. "You are just in time," he said, and he cut the snail a slice of cake.`] },

 { place:"Cloud Track", title:"The Race in the Sky", look:"cloud", friend:"june", gem:"Sky Gem", color:"#ff8fc4",
   a:["{unicorn} took a big leap and landed on a cloud. It was soft, and it did not fall!",
      "June and Blaze were at the line. \"The gate at the end is shut,\" said June. \"Race me to all three flags!\""],
   clues:[
    {t:"Get set and go! This is not rice for lunch. Ride to the sign that says race.", s:["race","rice","rake"]},
    {t:"What has two wings and is not a bird? It is not a plan or a plate. Ride to the plane.", s:["plane","plate","plan"]},
    {t:"June is close, so do not slip! You are not at the gate yet. This is just a game. Ride to the game.", s:["game","gate","gale"]}],
   door:["fl","oat","ing"], open:"The word is floating! The gate went up like a kite.",
   c:["{rider} won by a nose! June gave her a big hug, and Blaze gave {unicorn} a nudge.",
      "The prize was a gem as pink as the clouds. Down on the land, they could see a maze of roses."],
   next:"One path in. One path out. Do not touch the thorns!",
   tale:[
    `June and Blaze wanted a new race. "No running," said June. "This time, we bounce." The rule was simple. Jump from cloud to cloud, and the first one to reach the flag wins a jelly cake.`,
    `"Get set, go!" Blaze bounced off with a giant leap. {unicorn} bounced after him. Boing! Boing! {rider} giggled so much that she could hardly hang on.`,
    `Blaze was way ahead when he landed on a gray cloud. It was a rain cloud. He sank in up to his belly, and he was stuck.`,
    `{rider} could see the flag. It was just one hop away. Then she looked back at June. "Turn around, {unicorn}," she said.`,
    `They pulled and tugged until Blaze popped out like a cork. All of them landed on the flag in one big, wet pile. "Who wins?" asked June. They did not know. So they cut the jelly cake in half, and then in half again.`] },

 { place:"Rose Maze", title:"One Path Out", look:"rose", friend:"kate", gem:"Rose Gem", color:"#ff3f7d",
   a:["The hedge was as tall as a house. Red and pink roses grew on all sides of the maze.",
      "The gate shut behind them with a bang! There was one way out, and it had a lock with three parts."],
   clues:[
    {t:"It has a red bloom, and it smells so nice. Do not pull the rope. Ride to the rose.", s:["rose","rope","robe"]},
    {t:"Kate went left, and then she went left, and she was back at the start. Ride to the maze.", s:["maze","mane","make"]},
    {t:"It is not a throne. It is small, and it can poke you. Ride to the thorn.", s:["thorn","throne","torn"]}],
   door:["r","ose","s"], open:"The word is roses! The hedge slid back to let them out.",
   c:["In the last rose sat a gem that smelled like spring. {rider} put it in her bag with the rest.",
      "A black plume lay on the path. Dame Dusk was here, and she had left a trail to the falls."],
   next:"The water falls up, not down. How can that be?",
   tale:[
    `Moss was lost in the Rose Maze. Kate could hear him munching, but she could not see him. "Moss! Where are you?" she yelled. Munch, munch, munch.`,
    `{rider} and {unicorn} trotted in to find him. They went left and came to a wall of roses. They went right and came to a bench. They went left again and came to the same bench.`,
    `Then {rider} stopped. She saw a pink petal. A little way off, she saw a second petal, and then a third. It was a trail! Moss had been dropping petals as he ate.`,
    `They followed the petals around bend after bend. At the end sat Moss, with a rose in his mouth and a very full belly. He gave a little burp.`,
    `Kate ran up. She was going to scold him, but he dropped the last rose in her hand. "Oh, Moss," she said. She tucked it in her hair. "Now how do we get out?" Moss stood up. He led them all the way out, sniffing for snacks.`] },

 { place:"Silver Falls", title:"The Water That Went Up", look:"falls", friend:"luke", gem:"Falls Gem", color:"#18c2c9",
   a:["At Silver Falls, the water did not fall down. It went up, up, up into the sky!",
      "\"This is a spell,\" said Luke. \"The gate is in back of the water. Fix the spell, and we can get in.\""],
   clues:[
    {t:"Bolt jumped in the pool, and we all got wet. Ride to the splash.", s:["splash","split","splint"]},
    {t:"Do not sit on the bench. A bird has a part in its nest, up in a tree. Ride to the branch.", s:["branch","bench","brunch"]},
    {t:"It is not a leaf. {unicorn} must do it to get to the far side. Ride to the leap.", s:["leap","leaf","lead"]}],
   door:["spl","ash","ed"], open:"The word is splashed! With a crash, the water fell back down.",
   c:["Behind the falls was a cave of silver light. A gem hung in the air and spun in a circle.",
      "{rider} made a leap and got it. All the fish in the pool jumped up to cheer!"],
   next:"Flags, cake, and a prize. It is time for the Unicorn Fair!",
   tale:[
    `The fish in the pool at Silver Falls had a big problem. Their king had lost his crown. "It fell in the pool," said the king, "and I can not find it!"`,
    `Luke said he would dive in and get it. He took off his boots and his hat. Then he stuck one toe in the pool. It was so cold that he jumped back. "I will go in a little later," he said.`,
    `{rider} lay on a flat rock and looked down. At first, she saw nothing but bubbles. She waited until the pool was still. Then something shone by a log. It was gold!`,
    `She took a long stick and tied her ribbon to the end. She made a loop, dipped it in, and gave a gentle pull. Up came a shiny ring of gold.`,
    `"My crown!" cried the king. He was so glad that he did a flip. His tail hit the water, and a giant wave splashed over the rock. It soaked Luke from his head to his socks. "Well," said {rider}, "you did say later."`] },

 { place:"The Unicorn Fair", title:"The Lost Prize", look:"fair", friend:"june", gem:"Fair Gem", color:"#ff6ad5",
   a:["Flags of red, blue, and gold hung over the Unicorn Fair. Riders came from all the lands.",
      "But the prize was gone, and the gate to the ring was locked. \"We can find it,\" said {rider}."],
   clues:[
    {t:"It has a bit and two reins, and it goes on the head of a horse. Ride to the bridle.", s:["bridle","bride","bridge"]},
    {t:"Blaze ate a big slice, and now he has pink on his nose. Ride to the cake.", s:["cake","cape","cane"]},
    {t:"Do not look at the price. The best rider will win it. Ride to the prize.", s:["prize","price","pride"]}],
   door:["pr","ize","s"], open:"The word is prizes! The gate to the ring swung open.",
   c:["The prize was in the cake! June had to laugh, and Blaze looked down at his feet.",
      "The crowd gave the prize to {rider} and {unicorn}. In the middle of it was a bright gem."],
   next:"Fourteen gems. One dark castle. This is the big one!",
   tale:[
    `It was the day of the baking contest at the Unicorn Fair. June wanted to win. She made a cake with five layers, pink icing, and a candy unicorn on top. "Do not bump it," she told everyone. "Do not poke it. Do not even sneeze!"`,
    `She carried it across the grass. She could not see over the top, so {rider} walked beside her and told her where to step. "Left," said {rider}. "Now right. Stop! There is a bucket."`,
    `They were almost at the table when a little duckling waddled into the path. June jumped over it. The cake wobbled. It tipped. The top layer slid off and flew into the air. Blaze looked up, opened his mouth, and caught it.`,
    `June stared at her cake. It had four layers and no candy unicorn. Her lip began to tremble. "I will never win," she said. {rider} picked a daisy and stuck it on top. Then she set the duckling next to the plate.`,
    `The judge came by. He looked at the cake, the daisy, and the duckling. "A spring cake!" he said. "How clever!" He gave June the ribbon.`] },

 { place:"The Lost Castle", title:"The Light Comes Home", look:"castle", friend:"all", gem:"Castle Gem", color:"#b07cff",
   a:["The Lost Castle sat on a hill, and it had no light at all. Kate, June, and Luke rode in a line with {rider}.",
      "Dame Dusk stood at the top. \"I made it dark so no one can see me,\" she said. \"I do not have a friend.\""],
   clues:[
    {t:"It is made of wax, and it has a small flame on top. Ride to the candle.", s:["candle","castle","cattle"]},
    {t:"It is not a clown. It is gold, and it sits on the head of a queen. Ride to the crown.", s:["crown","clown","crow"]},
    {t:"It is late, and it is dark. What will help you see? Ride to the light.", s:["light","late","like"]}],
   door:["sh","in","ing"], open:"The word is shining! Each lamp in the castle came on.",
   c:["{rider} got down and held out her hand. \"You can ride with us,\" she said. Dame Dusk began to smile.",
      "All the gems went into the crown, and the castle shone like a star. The friends danced in the hall all night.",
      "But look! A new door is in the wall. It is small and blue, and it was not there before."],
   next:"What is in back of the blue door? A new season is on the way!",
   tale:[
    `The friends were having a party in the Lost Castle. Everyone was there but one. Where was Dame Dusk?`,
    `{rider} and {unicorn} went to find her. At last, they climbed the stairs to the top of the tall tower. Dame Dusk was sitting there in the dark. "Why are you not at the party?" asked {rider}.`,
    `"I do not know how to go to a party," she said. "What if no one wants to sit next to me? What if I say something silly?"`,
    `{rider} sat down on the step beside her. "I was scared at the first gate," she said. "I did not think I could read all those clues. I just did one, and then I did the next one." Dame Dusk thought about that. She stood up and took one step. Then she took the next one.`,
    `When they got to the hall, Kate moved over to make room. June gave her a cupcake. Luke put a paper crown on her head. It was too big, and it slid down over her nose. Dame Dusk began to giggle. She giggled so hard that she snorted. Then the whole hall was giggling, too.`] }
];
