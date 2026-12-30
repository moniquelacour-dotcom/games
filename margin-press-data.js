/* Margin Press: one original practice article. Not Alpha Read text. Linh and the shop are made up ("Imagine Linh").
   [word] = a lesson word; its swap drops into the line.
   Every choice list has the RIGHT answer first; "at" is where it is shown (0-3).
   Wrong answers: [text, what kind of trap, why]. */
var MOVES={
  setup:["Sets up an idea to challenge","the author names a common idea, then pushes back on it"],
  example:["Gives an example","the author shows one person or case to picture"],
  turn:["Turns: the first look is wrong","the author shows how it seems, then says it isn\u2019t so"],
  admit:["Admits the other side has a point","the author agrees that part of the other view is true"],
  limit:["Limits how far the claim goes","the author says what the evidence does not prove"],
  judge:["Offers a better way to judge","the author trades the old question for a new one"],
  define:["Defines a term","the author stops to explain what a word means"],
  steps:["Explains steps in order","the author walks through first, next and last"]
};
var ARTICLE={
 id:"immigration-1",
 title:"The Lantern on the Shelf",
 swaps:{heritage:"family background",intergenerational:"parent-and-kid",juxtaposition:"side-by-side",precarity:"insecurity",fragmentation:"breaking apart",diaspora:"scattered community",bicultural:"of two worlds",pervasive:"everywhere"},
 secs:[
 {gq:"What common idea does the author question?",words:["heritage"],
  s:["People often talk about [heritage] as if it were a box in the attic.","Parents pack it in one country, carry it across a border, and hand it to their children.","On this view, every change is a loss: a forgotten word, a shortened recipe, a holiday moved to the weekend.","The picture is simple, and it is easy to see why it lasts.","But it treats children as the people who hold the box, never as people who add to it."],
  move:"setup",not:["example","define","steps"],at:1,hint:"Look for the word \u201cBut.\u201d",
  ask:"pushes back on the common idea",proof:[4],phint:"That one explains the common idea. Which sentence argues with it?",
  q:{q:"Why does the author compare heritage to a box in the attic?",at:2,look:"Reread the start and the end of part 1.",c:[
   ["To picture a common view that the author will then question","The box stands for the common view. The last sentence argues with it."],
   ["To argue that families should store old things with more care","Too literal.","The box is a picture, not advice about storage."],
   ["To prove that most customs are lost when families move","That\u2019s the old idea.","The common view says change is loss. The author is arguing with it."],
   ["To show that children have no interest in family customs","Not in the text.","It says how children are treated, not what they care about."]]}},
 {gq:"What does the example of the shop show?",words:["intergenerational"],
  s:["Imagine Linh, sixteen, whose parents opened a lantern shop after they left Vietnam.","Her father bends bamboo frames by hand, the way his mother taught him.","Linh designs small connectors on a 3D printer so that the same frames can fold flat and ship across the country.","Some older customers call her versions wrong.","Others ask her to teach their children.","In one room, [intergenerational] work has produced a lantern that neither of them would have made alone."],
  move:"example",not:["limit","setup","admit"],at:3,hint:"Look at the first word, \u201cImagine.\u201d",
  ask:"tells what the example shows",proof:[5],phint:"That\u2019s a detail in the example. Which sentence sums up what it all shows?",
  q:{q:"What does the example of Linh\u2019s shop add to the argument?",at:0,look:"Reread the last sentence of part 2.",c:[
   ["It shows a custom changing as two generations shape it","Father and daughter each add something. That is the point of the example."],
   ["It shows that older customers always reject new designs","Too strong.","Some call them wrong. Others ask her to teach. \u201cAlways\u201d doesn\u2019t fit."],
   ["It shows that the shop can ship lanterns across the country","True, but wrong job.","It\u2019s a detail in the example, not what the example is for."],
   ["It shows that 3D printers make better lanterns than hands","Not in the text.","The author never ranks the two."]]}},
 {gq:"What do we miss when we compare the two lanterns?",words:["juxtaposition"],
  s:["The [juxtaposition] of the two lanterns on one shelf can mislead us.","Seen together, one looks like the real thing and the other looks like a copy.","Yet the father\u2019s lantern has changed too.","He uses wire from a hardware store and silk printed in a factory, because those are what he can buy here.","The difference is not old against new.","It is a change we notice against a change we have stopped noticing."],
  move:"turn",not:["steps","limit","define"],at:2,hint:"Look for the word \u201cYet.\u201d",
  ask:"turns the first look around",proof:[2],phint:"Close. Which sentence is the exact spot where the author turns?",
  q:{q:"According to part 3, why does Linh\u2019s father use store wire and factory silk?",at:3,look:"Reread the sentence right after \u201cYet.\u201d Look for \u201cbecause.\u201d",c:[
   ["They are the materials he is able to buy here","The word \u201cbecause\u201d gives the reason."],
   ["They make his lanterns easier to fold and ship","Mixed-up detail.","Folding and shipping are about Linh\u2019s part, back in part 2."],
   ["They are what his mother taught him to work with","Mixed-up detail.","She taught him to bend bamboo. These materials are new."],
   ["They make his lanterns look better than hers do","Not in the text.","The author never says whose lanterns look better."]]}},
 {gq:"What does the author admit about loss?",words:["precarity","fragmentation"],
  s:["None of this means that loss is imaginary.","A language can fade within a few generations when no one nearby speaks it.","Money matters as well.","Families facing [precarity], with rent due and hours cut, may have little time to teach a craft.","In those homes, [fragmentation] can happen quietly: one child learns the songs, another learns the recipes, and no one learns the whole story."],
  move:"admit",not:["steps","setup","judge"],at:0,hint:"Is the author agreeing or disagreeing that loss is real?",
  ask:"admits that loss is real",proof:[0],phint:"That\u2019s an example of loss. Which sentence says straight out that loss is real?",
  q:{q:"In part 4, what is happening when \u201cfragmentation can happen quietly\u201d?",at:1,look:"Read what comes after the colon in part 4.",c:[
   ["Family knowledge is splitting up, and no one holds it all","One child has the songs, another has the recipes. No one has it all."],
   ["Family members are arguing and moving into separate homes","Wrong thing breaking.","Something breaks apart, but it isn\u2019t the household."],
   ["Children are refusing to learn any of the songs or recipes","Flips it.","Each child does learn something."],
   ["Rent and work hours are going up and down from month to month","That\u2019s the other word.","Money trouble goes with \u201cprecarity,\u201d one sentence earlier."]]}},
 {gq:"How far does the pattern reach?",words:["diaspora","bicultural"],
  s:["The same pattern may reach beyond one shop.","Across a [diaspora], families in different countries often keep the same holiday in different ways.","One city may float its lanterns on a river; another may hang them in a school gym.","A teenager who is [bicultural] may know both versions and switch between them.","That does not prove that every change is a healthy one.","It suggests only that difference, by itself, is weak evidence of loss."],
  move:"limit",not:["setup","define","steps"],at:3,hint:"Look for \u201cdoes not prove\u201d and \u201conly.\u201d",
  ask:"limits the claim",proof:[4,5],phint:"That one stretches the idea out. Which sentence pulls it back in?",
  q:{q:"How do the words \u201cmay,\u201d \u201coften\u201d and \u201csuggests only\u201d affect the claim?",at:0,look:"Reread the last two sentences of part 5.",c:[
   ["They keep it from going past what the evidence allows","Careful words make a claim smaller and easier to defend."],
   ["They show that the author has given up on the main claim","Too strong.","Being careful isn\u2019t giving up. Part 6 still argues for the claim."],
   ["They prove that the pattern is the same in every country","Flips it.","\u201cMay\u201d and \u201coften\u201d mean not always and not everywhere."],
   ["They warn that most changes will do harm to a custom","Flips it.","The author says difference is weak evidence of loss."]]}},
 {gq:"What should we ask instead?",words:["pervasive"],
  s:["The belief that change equals loss is [pervasive], and it sets an unfair test for young people.","Keep everything the same, it tells them, or you have let your family down.","A better question is what a custom is for.","Linh\u2019s lanterns still mark the autumn moon festival, still take two people to put together, and still carry her grandmother\u2019s pattern.","Measured that way, her lantern is not a copy of her family\u2019s tradition.","It is the latest piece of it."],
  move:"judge",not:["admit","steps","define"],at:1,hint:"Look for the word \u201cbetter.\u201d",
  ask:"gives the new question",proof:[2],phint:"Look for the sentence that names a question to ask.",
  q:{q:"How does the author judge whether Linh\u2019s lantern belongs to the tradition?",at:2,look:"Reread the \u201cbetter question\u201d in part 6.",c:[
   ["By asking if it still does what the custom is for","It still marks the festival, still takes two people, still carries the pattern."],
   ["By checking whether it looks the same as her father\u2019s","That\u2019s the old test.","The author calls that test unfair."],
   ["By counting how many families have bought one to use","Not in the text.","The author never talks about how many sold."],
   ["By showing that no part of the lantern has changed","Flips it.","Hers folds flat and has printed parts. It did change."]]}}
 ],
 end:[
  {q:"Which claim is best supported by the whole article?",at:1,look:"Use your notes for parts 4 and 6.",c:[
   ["A custom can change form and still be carried on","Linh\u2019s lantern changed, and it still does its job."],
   ["Every change to a custom makes that custom stronger","Too strong.","Part 5 says not every change is a healthy one."],
   ["Customs last only when families have enough money","Too strong.","Money matters in part 4, but \u201conly\u201d goes too far."],
   ["Old customs matter, but young people don\u2019t need them","Half right.","The first half fits. The second half doesn\u2019t: Linh carries one on."]]},
  {q:"Which sentence best supports the claim that a custom can change and still be carried on?",at:3,look:"Ask of each one: is this the author\u2019s idea, or the old idea?",c:[
   ["\u201cMeasured that way, her lantern is not a copy of her family\u2019s tradition.\u201d","This is the author\u2019s own answer, after the better question."],
   ["\u201cKeep everything the same, it tells them, or you have let your family down.\u201d","That\u2019s the old idea.","The author says it only to argue with it."],
   ["\u201cA language can fade within a few generations when no one nearby speaks it.\u201d","True, but wrong job.","It supports the other side: some loss is real."],
   ["\u201cSome older customers call her versions wrong.\u201d","True, but wrong job.","It shows people disagree, not that the custom goes on."]]},
  {q:"How do parts 3 and 4 work together?",at:0,look:"Read your two margin notes, 3 and 4.",c:[
   ["Part 3 corrects a quick judgment; part 4 admits that some loss is real","A turn, then the other side\u2019s point. Together they keep it fair."],
   ["Part 3 describes a problem; part 4 shows how families solved it","Half right.","Part 4 gives more trouble, not a fix."],
   ["Part 3 praises the father; part 4 blames parents for lost customs","Not in the text.","Part 4 points to money and time. It blames no one."],
   ["Part 3 corrects a quick judgment; part 4 proves that loss never happens","Half right.","The first half fits. Part 4 says the opposite of the second half."]]},
  {q:"What can the reader infer about Linh\u2019s father?",at:2,look:"Reread the end of part 3.",c:[
   ["He has changed his craft, maybe without noticing it","New wire and new silk, and \u201ca change we have stopped noticing.\u201d"],
   ["He refuses to let Linh change the way lanterns are made","Flips it.","They made the new lantern together."],
   ["He believes his own lanterns are better than his daughter\u2019s","Not in the text.","Some customers say hers are wrong. He never does."],
   ["He no longer makes any part of the lanterns by hand","Flips it.","Part 2 says he bends the frames by hand."]]}
 ]
};
