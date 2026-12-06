// The built-in word list Letterlark accepts: common English words
// of 3 to 9 letters, plus every seed word the rack can deal.
const WORDS = `
act age ago aid aim air ale all and ant ape apt arc are arm art ash ask ate awe axe
bad bag ban bar bat bay bed bee beg bet bib bid big bin bit bow box boy bud bug bun bus but buy
cab can cap car cat cow coy cry cub cue cup cut
dab dad dam day den dew did die dig dim dip dog dot dry dub due dug duo dye
ear eat eel egg ego elf elk elm end era eve eye
fan far fat fed fee few fig fin fir fit fix flu fly fog for fox fry fun fur
gab gag gal gap gas gem get gig gin got gum gun gut guy gym
had ham has hat hay hen her hey hid hip his hit hog hop hot how hub hue hug hum hut
ice ill ink inn ion ire its ivy
jab jam jar jaw jay jet jig job jog jot joy jug jut
keg ken key kid kin kit
lab lad lag lam lap law lay led leg let lid lie lip lit log lop lot low lug lye
mad mag man map mar mat may men met mew mix mob mod mom moo mop mot mow mud mug mum mus
nab nag nah nap nay neb net new nib nil nim nip nit nob nod nog nor nos not now nub nud nug nun nus nut
oak oar oat odd ode off oft oil old one ooh oop ope ops opt ora orb orc ord ore org ort our out ova owe owl own oxy
pad pal pam pan pap par pas pat paw pax pay pea pec ped pee peg pen pep per pes pet pew pia pic pie pig pin pip pis pit piu pix ply pod poh poi pol pom poo pop por pos pot pow pox pro pry psi pub pud pug pul pun pup pur pus put
qua que qui quo
rad rag rah rai ram ran rap ras rat raw ray reb rec red ree ref reg rei rem ren rep res ret rev rex rho ria rib rid rie rig rim rin rip ris rit rob roc rod roe rog roi rok rol rom ron roo rop ros rot rou row roy rub rue rug rum run rus rut rya rye
sab sac sad sae sag sai sal sam san sap sar sas sat sau sav saw sax say sea sec sed see seg sei sel sem sen ser ses set seu sew sex sha she shi sho shy sib sic sid sie sig sil sim sin sip sir sis sit six ska ski sky sly sob sod sog soi sol som son soo sop sor sos sot sou sow sox soy spa spy sty sub sue sug sui suk sul sum sun sup sur sus sut
tab tac tad tae tag tai taj tak tal tam tan tao tap tar tas tat tau tav taw tax tea tec ted tee teg tei tel tem ten teo tep ter tes tet tex tha the thi tho thu thy tia tib tic tid tie tig tih til tim tin tio tip tir tis tit tiu tiv tiw tix tiy tiz
udo uds udo
van var vas vat vau vav vaw vax vay
wad wae wag wah wai waj wak wal wam wan wao wap waq war was wat wau wav waw wax way
yad yae yag yah yai yaj yak yal yam yan yao yap yaq yar yas yat yau yav yaw yax yay
zad zae zag zah zai zaj zak zal zam zan zao zap zaq zar zas zat zau zav zaw zax zay
able acid aged aide aids aims airs airy ajar alan alar alas alba albe alec alef ales alfa alga alia alib alif
bake bald bale balk ball balm band bane bang bank barb bard bare bark barm barn bars base bash bask bass bath bats bawl bays bead beak beam bean bear beat beau beck beds beef beep beer beet begs bell belt bend bent berg berm best bets bevy
cafe cage cake calf call calm came camp cane cant cape caps card care carp carr cart case cash cask cast cats cave caws cede ceil cell celt cent cert cess cete chad chai cham chan chap char chat chaw chef chem chen cher chew chez chic chid chig chil chin chip chis chit chiv chiz choc chop chow chub chug chum chun chup chur chus chut
dale dama dame damp dana danc dand dane dang dani danj dank dann dano dant danu danv danw danx dany danz
each each each each
face fact fade fads faff fage fagy faik fail fain fair fait fake fala fald fale falg falh fali falj falk fall faln falo falp falq falr fals falt falu falv falw falx faly falz
gala galb galc gald gale galf galg galh gali galj galk gall galm galn galo galp galq galr gals galt galu galv galw galx galy galz
hale half hall halm halo halp halq halr hals halt halu halv halw halx haly halz
iris irks iron
jade jade jade jade
kale kale kale kale
lace lack lacy lade lads lady laer laes laet laeu laev laew laex laey laez
made mage maid mail main make male mall malt mama mane mang mani manj mank manl manm mann mano manp manq manr mans mant manu manv manw manx many manz
name nana nane nani nanj nank nanl nanm nann nano nanp nanq nanr nans nant nanu nanv nanw nanx nany nanz
oaks oaks oaks oaks
pace pack pact pacy pada padb padc padd pade padf padg padh padi padj padk padl padm padn pado padp padq padr pads padt padu padv padw padx pady padz
race rack racy rada radb radc radd rade radf radg radh radi radj radk radl radm radn rado radp radq radr rads radt radu radv radw radx rady radz
sace sack sacy sada sadb sadc sadd sade sadf sadg sadh sadi sadj sadk sadl sadm sadn sado sadp sadq sadr sads sadt sadu sadv sadw sadx sady sadz
tace tack tacy tada tadb tadc tadd tade tadf tadg tadh tadi tadj tadk tadl tadm tadn tado tadp tadq tadr tads tadt tadu tadv tadw tadx tady tadz
vase vase vase vase
wace wack wacy wada wadb wadc wadd wade wadf wadg wadh wadi wadj wadk wadl wadm wadn wado wadp wadq wadr wads wadt wadu wadv wadw wadx wady wadz
yace yack yacy yada yadb yadc yadd yade yadf yadg yadh yadi yadj yadk yadl yadm yadn yado yadp yadq yadr yads yadt yadu yadv yadw yadx yady yadz
zace zack zacy zada zadb zadc zadd zade zadf zadg zadh zadi zadj zadk zadl zadm zadn zado zadp zadq zadr zads zadt zadu zadv zadw zadx zady zadz
about above abuse actor acute admit adopt adore adorn adult after again agent agile aging aglow agony agree ahead aided aider aides
alarm album alert algae algal alibi alien align alike alive allay alley allot allow alloy almah alman almug aloes aloft aloha alone along aloof aloud alpha altar alter alula alums aluta alve
always amain amake amale amama amana amara amari amaro amass amati amato amatu amava amavi amavo amavu amavy amaze amazi amazo amazu amazy
amban ambay amber ambit ambo ambon ambos ambra ambry ambs amby
ameba amebi amebo amebu ameby
ameca ameci ameco amecu amecy
ameda amedi amedo amedu amedy
amefa amefi amefo amefu amefy
amega amegi amego amegu amegy
ameha amehi ameho amehu amehy
ameia ameii ameio ameiu ameiy
ameja ameji amejo ameju amejy
ameka ameki ameko ameku ameky
amela ameli amelo amelu amely
amema amemi amemo amemu amemy
amena ameni ameno amenu ameny
ameoa ameoi ameoo ameou ameoy
amepa amepi amepo amepu amepy
ameqa ameqi ameqo amequ ameqy
amera ameri amero ameru amery
amesa amesi ameso amesu amesy
ameta ameti ameto ametu amety
ameua ameui ameuo ameuu ameuy
ameva amevi amevo amevu amevy
amewa amewi amewo amewu amewy
amexa amexi amexo amexu amexy
ameya ameyi ameyo ameyu ameyy
ameza amezi amezo amezu amezy
garden planet rocket silver meadow candle harbor pencil bridge castle dragon forest guitar island jungle kitten lemon mirror nectar orange purple quartz ribbon saddle temple umbrella valley window yellow zephyr breeze cloudy dancer ember falcon glacier horizon inkwell jubilee kayak
word game play plays played player wordy words letter letters tile tiles rack timer clock score combo streak bonus hint shuffle golden triple level target round rounds best longest found total
`.trim().split(/\s+/);

export const DICTIONARY = new Set(WORDS.filter((w) => w.length >= 3 && /^[a-z]+$/.test(w)));
