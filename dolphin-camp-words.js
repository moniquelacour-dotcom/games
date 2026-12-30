/* Dolphin Camp: every word the player reads lives here.
   {pup} = the dolphin's name. "You" is the trainer.

   story  = cards read out loud. One card per screen.
   swim   = a sentence whose [small] words are rings. The sentence stays on screen. The rings for one small word show
            the right word plus two others from SMALL_WORDS. The dolphin swims through the word that is printed.
   danger = a command about the danger ahead. go = the one right move: over, under, left or right.
   fetch  = a picture clue. Three things float by with words on them. The first word is right. The game shuffles them.
   The right answer never sits in the same spot twice in a row. */
const SMALL_WORDS = ["a","the","to","of","in","on","it","is","at","by","he","his"];

const CAMP = [
 { id:"dock", name:"Duck Dock", danger:"crates", badge:"Shell Badge",
   story:[
    `You ride the bus to the lake. It is the first day of Dolphin Camp!`,
    `A dolphin pops up by the dock. He has a stripe on his nose. His name is {pup}.`,
    `Buck the duck is the boss of the dock. "Quack!" he says. "Pick a hat and a whistle. Then get in the lake."`,
    `{pup} gives you a big smile. He wants to win the Wave Cup. To win it, he must read the signs in the sea.`,
    `"I like to swim," says {pup}, "but I do not like to read. Can you help me?" You pat his back. "Yes," you say. "We are a team."` ],
   swim:[ `Swim [to] [the] end [of] [the] dock.`, `Buck gave [the] duck [a] snack [on] [a] plate.` ],
   dangers:[ {say:`A crate is in the way! Go under the crate.`,go:"under"}, {say:`Two crates are stuck. Go over the crates.`,go:"over"}, {say:`Swim to the left of the crate.`,go:"left"} ],
   fetch:[ {pic:"🦆",words:["duck","dunk","dock"]}, {pic:"🧢",words:["cap","cape","cup"]}, {pic:"🔒",words:["lock","lick","lake"]} ],
   end:`{pup} did it! He slaps the lake with his tail. Buck gets wet.` },

 { id:"lane", name:"Shell Lane", danger:"jellyfish", badge:"Pearl Badge",
   story:[
    `Shell Lane is a safe place for a snail. It is not a safe place for a nose.`,
    `Pink jellyfish drift by the rocks. They can sting! {pup} wants to poke one. "No," you say. "Look, but do not poke."`,
    `Mack is a turtle with a black shell. He is stuck on his back in the sand. He kicks and kicks.`,
    `{pup} slides his nose under the shell. He gives it a flick. Mack flips up on his feet!`,
    `"Thanks a lot," says Mack. "I was stuck on my back since nine. Take this map. It can lead you to the cave."` ],
   swim:[ `Mack put [the] map [on] [the] back [of] his shell.`, `[A] snail came [to] [the] gate [at] nine.` ],
   dangers:[ {say:`A pink jellyfish is on the right. Go to the left.`,go:"left"}, {say:`The jellyfish are up at the top. Dive under them.`,go:"under"}, {say:`The jellyfish sit on the sand. Go over them.`,go:"over"} ],
   fetch:[ {pic:"🐌",words:["snail","snake","snack"]}, {pic:"🪨",words:["rock","rack","rake"]}, {pic:"🐍",words:["snake","snack","snail"]} ],
   end:`Mack gives {pup} a pearl. It shines like the moon.` },

 { id:"wreck", name:"Truck Wreck", danger:"nets", badge:"Wheel Badge",
   story:[
    `A truck sits on the sand at the bottom of the sea. No one can say how it got there.`,
    `The truck has a trunk in the back. The trunk has a lock on it. A crab sits on top of the lock.`,
    `"I am Duke," says the crab. "This is my truck. I like to sit in it and make a honk." He makes a honk. It is so rude!`,
    `{pup} jumps back and gets stuck in an old net. He tugs. He spins. The net gets tight.`,
    `"Stay still," you say. Duke snips the net with his claws. Snip, snip! {pup} is free. He gives Duke a kiss, and Duke turns red.` ],
   swim:[ `Duke hid [the] key [to] [the] truck [in] [a] sock.`, `[The] trunk [in] [the] truck [is] stuck.` ],
   dangers:[ {say:`A net hangs from the rock. Duck under the net.`,go:"under"}, {say:`The net is on the left. Swim to the right.`,go:"right"}, {say:`A net lies on the sand. Go over it.`,go:"over"} ],
   fetch:[ {pic:"🚚",words:["truck","trunk","track"]}, {pic:"🧦",words:["sock","sack","soak"]}, {pic:"🧊",words:["cube","cub","tube"]} ],
   end:`The trunk pops open. It is full of socks! Duke puts on six of them.` },

 { id:"cove", name:"Kite Cove", danger:"waves", badge:"Kite Badge",
   story:[
    `The wind woke up in a bad mood. It shoves a big wave at the cove.`,
    `Jade the seal has a white kite. She holds the string in her lips. The wind gives it a yank.`,
    `Snap! The kite sails up and up. It drops in the waves a mile from the shore. Jade begins to wipe her eyes.`,
    `"We can get it," says {pup}. "I hope," he adds. The next wave is as tall as a truck.`,
    `You blow the whistle. {pup} dives, twists, and jumps. He bites the tail of the kite and rides a wave all the way back.` ],
   swim:[ `Jade tied [the] kite [to] [a] pole [on] [the] shore.`, `[It] rode [on] [the] top [of] [a] wave.` ],
   dangers:[ {say:`Here comes a wave! Dive under the wave.`,go:"under"}, {say:`This wave is small. Jump over the wave.`,go:"over"}, {say:`A wave hits the rocks on the left. Go to the right.`,go:"right"} ],
   fetch:[ {pic:"🪁",words:["kite","kit","kick"]}, {pic:"🌊",words:["wave","wake","wade"]}, {pic:"🚲",words:["bike","bake","back"]} ],
   end:`Jade hugs her kite. Then she hugs {pup} so hard that he squeaks.` },

 { id:"cave", name:"Black Rock Cave", danger:"rocks", badge:"Lamp Badge",
   story:[
    `The cave is as black as ink. You click on a lamp. The light makes a path on the rocks.`,
    `Tick, tick, tick. "What is that?" asks {pup}. He hides in back of you. He is too big to hide.`,
    `Tick, tock, tick. You take the lamp to the back of the cave. A clock sits on a stone. It has a note stuck to it.`,
    `The note says, "This clock is late. So am I. If you find it, please wake me up." Who wrote it?`,
    `A thick rock begins to snore. It is not a rock at all! It is Spike the puffer fish, and he slept for a week.` ],
   swim:[ `[The] note [on] [the] clock [is] [to] you.`, `Spike slept [by] [the] clock [in] [a] black cave.` ],
   dangers:[ {say:`Rocks drop from the top on the right. Swim to the left.`,go:"left"}, {say:`A stone is stuck in the path. Go over the stone.`,go:"over"}, {say:`The top of the cave is low. Go under the spike.`,go:"under"} ],
   fetch:[ {pic:"🕰️",words:["clock","cluck","cloak"]}, {pic:"🦴",words:["bone","bond","bank"]}, {pic:"🧱",words:["brick","brake","brink"]} ],
   end:`Spike wakes up with a pop. Now he is as round as a ball. "Is it lunch time?" he asks.` },

 { id:"ice", name:"Ice Lake", danger:"ice", badge:"Snow Badge",
   story:[
    `It is so cold at Ice Lake that Buck's quack froze. It fell on the ice with a clunk.`,
    `Penguins slide on the ice in a line. The last one slips. He slides past the rest and drops in a hole.`,
    `"Help! I like to skate, but I do not like to swim!" he yells. {pup} dives in. He lets the penguin ride on his back.`,
    `Crack! The ice begins to split. It breaks into white cubes. {pup} must take the penguin home, and quick!`,
    `He zips to the shore just in time. The penguins clap. They bake him a fish cake. It is not a good cake, but he is polite.` ],
   swim:[ `[The] penguin rode [on] [the] back [of] {pup}.`, `[A] crack [in] [the] ice came [to] [the] shore.` ],
   dangers:[ {say:`A block of ice is on the left. Go to the right.`,go:"right"}, {say:`The ice is thick at the top. Dive under the ice.`,go:"under"}, {say:`Jump over the crack in the ice.`,go:"over"} ],
   fetch:[ {pic:"🎂",words:["cake","crack","cane"]}, {pic:"⛸️",words:["skate","skit","stack"]}, {pic:"🌹",words:["rose","rock","robe"]} ],
   end:`Buck's quack melts. "QUACK!" It is so loud that the snow slides off a hill.` },

 { id:"smoke", name:"Smoke Hill", danger:"hot jets", badge:"Flame Badge",
   story:[
    `A hill in the sea can puff smoke. The rocks on it are hot. The jets on it are hotter!`,
    `Huff, puff, pop! Spike lost his flute, and it fell in a crack on the side of the hill. A jet blows from the crack.`,
    `"I can wait," says Spike. He waits for the time it takes to blink. "I can not wait!" he wails.`,
    `You count the puffs. One, two, three. Then the jet stops to rest. "Now!" you say.`,
    `{pup} pokes his nose in the crack and grabs the flute. Out he shoots! The jet makes a rude sound. It just missed his tail.` ],
   swim:[ `[The] flute fell [in] [a] crack [on] [the] hill.`, `Swim [to] [the] side [of] [the] hot jet.` ],
   dangers:[ {say:`A hot jet is on the right. Swim to the left.`,go:"left"}, {say:`The jet is small. Go over the top of it.`,go:"over"}, {say:`Smoke is up at the top. Go under the smoke.`,go:"under"} ],
   fetch:[ {pic:"🔥",words:["flame","flake","flock"]}, {pic:"🧃",words:["juice","jack","joke"]}, {pic:"🎒",words:["pack","pick","pike"]} ],
   end:`Spike plays a tune on the flute. It sounds like a duck with a cold. Buck likes it.` },

 { id:"shark", name:"Shark Lane", danger:"sharks", badge:"Brave Badge",
   story:[
    `Shh! The sharks on this lane are taking a nap. If you wake one up, he will not be nice.`,
    `{pup} swims on his tiptoes. That is hard to do, since he has no toes. A shark licks his lips. He is still asleep.`,
    `Then Duke has to sneeze. He sticks a claw up his nose. He holds it, and holds it, and holds it. "ACHOO!"`,
    `Six sharks wake up. The biggest one glides up to {pup}. His teeth are like a white gate. "Did you wake me?" he asks.`,
    `"Yes," says {pup}. "I am sorry." The shark blinks. "No one says sorry to a shark," he says. "That was brave. Do you like pancakes?"` ],
   swim:[ `[The] shark ate [a] stack [of] pancakes [at] [the] table.`, `He gave [a] cake [to] [the] crab [in] [the] back.` ],
   dangers:[ {say:`A shark naps on the left. Swim to the right.`,go:"right"}, {say:`A shark sleeps on the sand. Go over his back.`,go:"over"}, {say:`Two sharks drift at the top. Go under the sharks.`,go:"under"} ],
   fetch:[ {pic:"🥞",words:["stack","stock","stake"]}, {pic:"👑",words:["crown","crane","crack"]}, {pic:"🍇",words:["grape","grip","grab"]} ],
   end:`The shark waves his fin. "Come back in June," he says. "I will make waffles."` },

 { id:"whale", name:"Whale Gate", danger:"whirlpools", badge:"Whale Badge",
   story:[
    `Whale Gate is the last gate before the big show. A huge blue whale blocks the way. Her name is June.`,
    `"To get past me, you must tell me a joke," says June. "It has to be a fine joke. I have not smiled in a year."`,
    `Buck tells a joke. It is so bad that Mack hides in his shell. Jade tells a joke. June just blinks.`,
    `{pup} thinks. "Why did the duck get in the lake?" he asks. "To quack the ice!" says Buck. "Hey! I like that one."`,
    `June's lips twitch. Then she shakes. Then a huge laugh blows out of the top of her. It makes the lake spin and spin!` ],
   swim:[ `June told [a] joke [to] [the] duck [by] [the] gate.`, `[The] whale [is] [at] [the] side [of] [the] lake.` ],
   dangers:[ {say:`The lake spins on the left. Stay to the right.`,go:"right"}, {say:`A whirlpool is on the right. Swim to the left.`,go:"left"}, {say:`Do not dive! Jump over the whirlpool.`,go:"over"} ],
   fetch:[ {pic:"🐋",words:["whale","while","whack"]}, {pic:"🎁",words:["gift","gate","gum"]}, {pic:"🌙",words:["moon","mock","mane"]} ],
   end:`The gate slides open. You can see lights and flags. It is time for the show!` },

 { id:"show", name:"The Wave Cup", danger:"everything", badge:"The Wave Cup",
   story:[
    `Flags flap in the wind. The stands are full. Penguins, sharks, and snails all came to see {pup}.`,
    `He peeks at the crowd. His fins shake. "I can not do it," he says. "What if I slip? What if I read it wrong?"`,
    `You sit on the side of the dock and look at him. "You got past the nets and the ice and the sharks," you say. "You read all of the signs."`,
    `"I did," says {pup}. He takes a big gulp of air. "And if I slip, I can go back and try it again."`,
    `You blow the whistle. {pup} races to the ring of light. He jumps so high that he can kiss the flag on the top of the pole!` ],
   swim:[ `[The] dolphin came [to] [the] ring [of] light [on] [the] lake.`, `He [is] [the] best [in] [the] lake, and [the] cup [is] his.` ],
   dangers:[ {say:`A wave is on the way. Dive under the wave.`,go:"under"}, {say:`A net is on the right. Swim to the left.`,go:"left"}, {say:`The last crate! Jump over the crate.`,go:"over"} ],
   fetch:[ {pic:"🏆",words:["cup","cube","cap"]}, {pic:"🚩",words:["flag","flake","flock"]}, {pic:"⭐",words:["star","stare","stack"]} ],
   end:`The crowd claps and yells. {pup} wins the Wave Cup! He puts it on Buck's head. "Quack," says Buck. "I look nice."` }
];

/* Training tricks, one per camp stop. The trainer holds up a sign. The dolphin learns the trick when the word is built.
   Middle chunk first, then the start, then the end if there is one. */
const TRICKS = [
 {chunk:"uck", word:"tuck",  trick:"tuck and roll"},
 {chunk:"ick", word:"flick", trick:"tail flick"},
 {chunk:"ide", word:"glide", trick:"long glide"},
 {chunk:"ack", word:"smack", trick:"big smack"},
 {chunk:"ake", word:"shake", trick:"fin shake"},
 {chunk:"ock", word:"rocket",trick:"rocket jump"},
 {chunk:"ide", word:"slide", trick:"back slide"},
 {chunk:"ive", word:"dive",  trick:"deep dive"},
 {chunk:"ake", word:"wake",  trick:"wake ride"},
 {chunk:"ame", word:"flame", trick:"flame hoop"}
];

/* One letter changes the word. Used in Trick Time: read both, then swim to the one in the sentence. */
const PAIRS = [
 {say:`The wheel is ___ in the sand.`, words:["stuck","stunk"]},
 {say:`A ___ can say quack.`, words:["duck","dunk"]},
 {say:`He put the shell on his ___.`, words:["back","bank"]},
 {say:`The super seal has a red ___.`, words:["cape","cap"]},
 {say:`We ___ in back of a rock.`, words:["hid","hide"]},
 {say:`I ___ we win the cup!`, words:["hope","hop"]},
 {say:`The cave is ___.`, words:["black","blank"]},
 {say:`He ___ a sand hill.`, words:["made","mad"]},
 {say:`An elephant has a long ___.`, words:["trunk","truck"]},
 {say:`The dolphin is so ___!`, words:["cute","cut"]}
];
if (typeof module !== "undefined") module.exports = { CAMP, TRICKS, PAIRS, SMALL_WORDS };
