/* Seasons for the group-call games (Get Set for Group, Pick Your Animal).
   Winter = Dec–Feb, Spring = Mar–May, Summer = Jun–Aug, Fall = Sep–Nov.
   A season's id is its kind + the year it starts, e.g. "winter-2026" runs Dec 2026 – Feb 2027. */
(function(){
"use strict";
var ANIMALS = {fox:"🦊",frog:"🐸",panda:"🐼",unicorn:"🦄",tiger:"🐯",koala:"🐨",monkey:"🐵",penguin:"🐧",owl:"🦉",octopus:"🐙",
  butterfly:"🦋",turtle:"🐢",lion:"🦁",bunny:"🐰",bear:"🐻",pig:"🐷",cow:"🐮",chicken:"🐔",trex:"🦖",whale:"🐳",dolphin:"🐬",
  shark:"🦈",bee:"🐝",ladybug:"🐞",parrot:"🦜",flamingo:"🦩",giraffe:"🦒",elephant:"🐘",hedgehog:"🦔",otter:"🦦",sloth:"🦥",
  squirrel:"🐿️",raccoon:"🦝",hamster:"🐹",dragon:"🐲",dino:"🦕",fish:"🐠",crab:"🦀",snail:"🐌",zebra:"🦓",kangaroo:"🦘",
  crocodile:"🐊",peacock:"🦚",wolf:"🐺",sheep:"🐑",camel:"🐫"};   /* kept the same as the Turn Timer set, so they can be linked later */

var KINDS = {
  winter:{name:"Winter", ic:"❄️", items:[
    {e:"🧣",n:"a cozy scarf"},{e:"🧤",n:"warm mittens"},{e:"🛷",n:"a sled"},{e:"❄️",n:"a snowflake badge"},{e:"⛄",n:"a snow buddy"},
    {e:"☕",n:"hot cocoa"},{e:"⛸️",n:"ice skates"},{e:"🎿",n:"skis"},{e:"🥾",n:"snow boots"},{e:"🌲",n:"a pine tree"},
    {e:"🧥",n:"a puffy coat"},{e:"🏒",n:"a hockey stick"},{e:"🍪",n:"a cookie"},{e:"🕯️",n:"a candle"},{e:"🏔️",n:"a snowy mountain"},
    {e:"🎁",n:"a surprise box"},{e:"🧊",n:"an ice cube"},{e:"🌨️",n:"a snow cloud"},{e:"🏂",n:"a snowboard"},{e:"👑",n:"an ice crown"}]},
  spring:{name:"Spring", ic:"🌷", items:[
    {e:"🌷",n:"a tulip"},{e:"☂️",n:"an umbrella"},{e:"🌱",n:"a sprout badge"},{e:"🪁",n:"a kite"},{e:"🌸",n:"a blossom"},
    {e:"🥾",n:"rain boots"},{e:"🪺",n:"a little nest"},{e:"🌈",n:"a rainbow"},{e:"🧺",n:"a picnic basket"},{e:"🍓",n:"a strawberry"},
    {e:"💐",n:"a bouquet"},{e:"🚲",n:"a bike"},{e:"🌼",n:"a daisy"},{e:"🪴",n:"a plant"},{e:"🌦️",n:"a sun shower"},
    {e:"🎏",n:"a wind flag"},{e:"🥚",n:"a speckled egg"},{e:"🍀",n:"a clover"},{e:"🌻",n:"a sunflower"},{e:"🌺",n:"a flower crown"}]},
  summer:{name:"Summer", ic:"☀️", items:[
    {e:"🕶️",n:"sunglasses"},{e:"🩴",n:"flip-flops"},{e:"🍦",n:"an ice cream"},{e:"🐚",n:"a seashell"},{e:"☀️",n:"a sun badge"},
    {e:"⛱️",n:"a beach umbrella"},{e:"🪣",n:"a sand bucket"},{e:"🍉",n:"watermelon"},{e:"🧢",n:"a cap"},{e:"🎣",n:"a fishing rod"},
    {e:"🛶",n:"a canoe"},{e:"🏕️",n:"a tent"},{e:"🔦",n:"a flashlight"},{e:"🍋",n:"lemonade"},{e:"🌴",n:"a palm tree"},
    {e:"⚽",n:"a ball"},{e:"🎆",n:"fireworks"},{e:"🏖️",n:"a beach"},{e:"🪸",n:"coral"},{e:"🏆",n:"a summer trophy"}]},
  fall:{name:"Fall", ic:"🍂", items:[
    {e:"🍂",n:"a pile of leaves"},{e:"🎃",n:"a pumpkin"},{e:"🍎",n:"an apple"},{e:"🍁",n:"a maple leaf badge"},{e:"🌰",n:"an acorn"},
    {e:"🧥",n:"a jacket"},{e:"🥧",n:"a pie"},{e:"🍄",n:"a mushroom"},{e:"🌽",n:"corn"},{e:"🏈",n:"a football"},
    {e:"🎒",n:"a backpack"},{e:"📚",n:"a stack of books"},{e:"✏️",n:"a pencil"},{e:"🏮",n:"a lantern"},{e:"🍯",n:"honey"},
    {e:"🌾",n:"wheat"},{e:"🪵",n:"a log"},{e:"🍏",n:"a green apple"},{e:"🧦",n:"cozy socks"},{e:"👑",n:"a leaf crown"}]}
};

function seasonOf(d){
  d = d || new Date();
  var m = d.getMonth(), y = d.getFullYear(), kind;          /* m: 0 = Jan */
  if(m === 11 || m <= 1){ kind = "winter"; if(m <= 1) y -= 1; }
  else if(m <= 4) kind = "spring";
  else if(m <= 7) kind = "summer";
  else kind = "fall";
  return {id:kind + "-" + y, kind:kind, year:y, name:KINDS[kind].name, ic:KINDS[kind].ic, items:KINDS[kind].items,
          label:KINDS[kind].name + " " + (kind === "winter" ? y + "–" + String(y + 1).slice(-2) : y)};
}
function parse(id){
  var p = String(id).split("-"), k = KINDS[p[0]];
  if(!k) return null;
  var y = +p[1];
  return {id:id, kind:p[0], year:y, name:k.name, ic:k.ic, items:k.items, label:k.name + " " + (p[0] === "winter" ? y + "–" + String(y + 1).slice(-2) : y)};
}

window.Seasons = {ANIMALS:ANIMALS, KINDS:KINDS, now:seasonOf, parse:parse, PICK_KEY:"season-animal.v1"};
})();
