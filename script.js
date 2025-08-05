const typingtext= document.querySelector(".typing-text p");
const input= document.querySelector(".wrapper .input-field ");
const time= document.querySelector(".time span b");
const mistake= document.querySelector(".mistake span");
const wpm= document.querySelector(".wpm span");
const cpm= document.querySelector(".cpm span");
const btn= document.querySelector(".btn");


function loadparagraph(){
  const paragraph= ["If you like tuna and tomato sauce, try combining the two, it’s really not as bad as it sounds.",
    "The sight of his goatee made me want to run and hide under my sister-in-law's bed.",
    "As time wore on, simple dog commands turned into full paragraphs explaining why the dog couldn’t do something.",
    "You should never take advice from someone who thinks red paint dries quicker than blue paint.",
    "You realize you're not alone as you sit in your bedroom massaging your calves after a long day of playing tug-of-war with Grandpa Joe in the hospital.",
    "The teens wondered what was kept in the red shed on the far edge of the school grounds.",
    "Strawberries must be the one food that doesn't go well with this brand of paint.",
    "Random words in front of other random words create a random sentence.",
    "Combines are no longer just for farms.",
    "So long and thanks for the fish.",
    "The balloons floated away along with all my hopes and dreams.",
    'He went back to the video to see what had been recorded and was shocked at what he saw.',
    "She wanted to be rescued, but only if it was Tuesday and raining.",
    'A glittering gem is not enough.',
    "My Mum tries to be cool by saying that she likes all the same things that I do.",
    "My uncle's favorite pastime was building cars out of noodles.",
    "This is the last random sentence I will be writing and I am going to stop mid-sent",
    "The old apple revels in its authority.",
    "Gwen had her best sleep ever on her new bed of nails.",
    "Three years later, the coffin was still full of Jello.",
    "Beach-combing replaced wine tasting as his new obsession.",
    "Peanut butter and jelly caused the elderly lady to think about her past.",
    "Peanuts don't grow on trees, but cashews do.",
    "Improve your goldfish's physical fitness by getting him a bicycle.",
    "As he looked out the window, he saw a clown walk by.",
    "After exploring the abandoned building, he started to believe in ghosts.",
    "The fish listened intently to what the frogs had to say.",
    "There were three sphered rocks congregating in a cubed room.",
   " He wore the surgical mask in public not to keep from catching a virus, but to keep people away from him.",
    "The lake is a long way from here.",
    "The three-year-old girl ran down the beach as the kite flew behind her.",
    "The sudden rainstorm washed crocodiles into the ocean.",
   " If you spin around three times, you'll start to feel melancholy.",
    "100 years old is such a young age if you happen to be a bristlecone pine.",
   " Malls are great places to shop; I can find everything I need under one roof.",
    "The hummingbird's wings blurred while it eagerly sipped the sugar water from the feeder.",
   " The underground bunker was filled with chips and candy.",
    "The best part of marriage is animal crackers with peanut butter.",
    "He embraced his new life as an eggplant.",
   " The wake behind the boat told of the past while the open sea for told life in the unknown future.",
    "Nancy was proud that she ran a tight shipwreck.",
    "The father died during childbirth.",
    "Never underestimate the willingness of the greedy to throw you under the bus.",
    "Sometimes you have to just give up and win by cheating.",
    "His thought process was on so many levels that he gave himself a phobia of heights.",
    "Greetings from the real universe.",
    "The elderly neighborhood became enraged over the coyotes who had been blamed for the poodle’s disappearance.",
    "The near-death experience brought new ideas to light.",
    "She couldn't understand why nobody else could see that the sky is full of cotton candy."]
  const randomIndex= Math.floor(Math.random() * paragraph.length);

}
loadparagraph();
