/**
 * A curated list of common five-letter English words used to widen what a player
 * is *allowed to type as a guess*.
 *
 * Important: these are **guess-only** words. They never become answers — the
 * solution is always drawn from the curated broadcast dictionaries. This list
 * exists so a player can open with an ordinary word like VIDEO, CRANE or SLATE
 * without it being rejected as "not in word list".
 *
 * It is deliberately a high-frequency starter set rather than an exhaustive
 * Scrabble dictionary; see docs/ROADMAP.md for swapping in a fuller word list.
 * The exported {@link COMMON_FIVE_LETTER_WORDS} is filtered defensively so a typo
 * of the wrong length is dropped rather than corrupting the guess set.
 */

const RAW = `
about above abuse actor acute admit adopt adult after again agent agree ahead
alarm album alert alike alive allow alone along alter among anger angle angry
ankle apart apple apply arena argue arise armed array arrow aside asset audio
avoid awake award aware badly baker basic batch beach beard beast began begin
begun being belly below bench birth black blade blame blank blast blaze bleak
blend bless blind block blood bloom board boost booth bound brain brake brand
brass brave bread break breed brick bride brief bring broad broke brown brush
build built bunch burnt burst buyer cabin cable candy canoe cargo carry catch
cause cease chain chair chalk charm chart chase cheap cheat check chess chest
chief child chill china choir chose civic civil claim clash class clean clear
clerk click cliff climb cling clock close cloth cloud clown coach coast could
count court cover crack craft crane crash crawl crazy cream creek creep crept
crime crisp cross crowd crown crude cruel crush crust cubic curly curve cycle
daily dairy daisy dance dated dealt death debit debut decay delay dense depth
devil diary digit dirty ditch dizzy dodge doing donor doubt dough dozen draft
drain drama drank drawn dread dream dress dried drift drill drink drive drone
drove drown drums drunk dryer eager eagle early earth easel eaten eater ebony
edict edify eerie eight elbow elder elect elite email empty enemy enjoy enter
entry equal equip erase error essay event every exact exams excel exist extra
fable faced faint fairy faith false fancy fatal fault favor feast fetch fever
fewer fiber field fifth fifty fight final first fixed flame flash fleet flesh
flick fling flint float flock flood floor flour flown fluid flush focus force
forge forth forty forum found frame frank fraud fresh fried frost fruit fully
funny furry gamer gauge geese genre ghost giant given glass gleam globe gloom
glory glove going grace grade grain grand grant grape graph grasp grass grave
graze great greed green greet grief grill grind groan groom gross group grove
grown gruff guard guess guest guide guilt habit hairy handy happy harsh haste
hatch haunt heart heavy hedge hello hence hobby honey honor horse hotel house
hover human humid humor hurry ideal image imply index inner input intro irony
issue ivory jazzy jeans jelly jewel joint joker jolly judge juice juicy jumbo
keeps kneel knees knelt knife knock known label labor laden ladle lance large
laser later laugh layer learn lease least leave ledge legal lemon level lever
light limit linen liner lived liver lobby local logic loose lorry loser lower
loyal lucky lunar lunch lying lyric macro magic major maker manor maple march
marsh match maybe mayor meant medal media medic mercy merge merit metal meter
midst might minor minus mixed model moist money month moral motor mount mouse
mouth movie mover music naive nasty naval nerve never newer newly niche night
noble noise north noted novel nudge nurse ocean offer often olive onion opera
orbit order organ other ought ounce outer owner paint panel panic paper party
pasta patch pause peace pearl pedal penny perch peril phase phone photo piano
picky piece pilot pinch pitch pivot pixel pizza place plain plane plank plant
plate plaza plead pluck plumb point polar porch pound power press price pride
prime print prior prism prize probe promo proof proud prove proxy pulse punch
pupil puppy purse queen query quest queue quick quiet quill quilt quirk quite
quota radar radio rainy raise rally ranch range rapid ratio reach react ready
realm rebel refer reign relax relay renew repay reply reset resin retro rider
ridge rifle right rigid rinse rival river roast robin robot rocky rogue roman
rough round route royal rugby ruler rumor rural sadly saint salad sassy sauce
scale scalp scare scarf scene scent scoop scope score scout scrap scrub seize
sense serve setup seven sever shade shady shaft shake shall shame shape share
shark sharp sheep sheet shelf shell shift shine shiny shirt shock shone shook
shoot shore short shout shown shrub sight silly since sixth sixty skill skirt
skull slate sleek sleep slice slide slime sling slope small smart smash smell
smile smoke snack snake sneak snowy solar solid solve sonar sorry sound south
space spare spark speak spear speck speed spell spend spent spice spike spill
spine spire spite splat split spoil spoke spoon spore sport spray sprig squad
stack staff stage stain stair stake stale stalk stall stamp stand stare stark
start state steam steel steep steer stems stern stick stiff still sting stink
stock stomp stone stony stood stool stoop store stork storm story stove strap
straw stray strip stuck study stuff stump stung style sugar suite sunny super
surge sushi swamp swarm swear sweat sweep sweet swell swept swift swing sword
table taken tally tango tardy taste tasty teach teams tempo tenor tense terms
thank theft their theme there these thick thief thigh thing think third thorn
those three threw throw thumb tidal tiger tight tiled timer tired title toast
today token tonal tonic torch total touch tough towel tower toxic trace track
trade trail train trait tramp trash tread treat trend trial tribe trick tried
tries troop trout truck truly trunk trust truth tulip tumor tunic turbo tutor
twice twist tying ultra uncle under undue unfit union unite unity until upper
upset urban usage usher usual utter vague valid value valve vapor vault venom
venue verge verse video vigil villa vinyl viola viper viral virus visit vital
vivid vocal vodka vogue voice voter wagon waist waltz waste watch water weary
weave wedge weigh weird whale wharf wheat wheel where which while whine whirl
white whole whose widen width wield winch windy witch woman world worry worse
worth would wound woven wrath wreck wrist write wrong wrote yacht yeast yield
young youth zebra zesty
`;

/** De-duplicated, upper-cased, length-validated common five-letter words. */
export const COMMON_FIVE_LETTER_WORDS: readonly string[] = Array.from(
  new Set(
    RAW.trim()
      .split(/\s+/)
      .map((w) => w.toUpperCase())
      .filter((w) => /^[A-Z]{5}$/.test(w)),
  ),
).sort();
