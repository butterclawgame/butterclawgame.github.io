// One country a day. Your friend got kicked out of dinner and texts you. You work out where he is.
// at:    the country's three-letter code from map.js
// out:   the text he sends after you find him and he goes back in. He does one of that day's mistakes again.
// t:     five texts, hardest first. Each is [what he texts, what he should have known, source]. The fifth should nearly give it away.
//        Never name the country, its people, its language or its capital before the fifth, and not even then.
const TEXTS=[
{at:'FRA',out:'im out again. he had cut MY bread and i put it back on my plate',t:[
 ['they keep staring at my lap because thats where my hands are. where else would i put them','Hands stay where people can see them, resting on the edge of the table.','https://theculturetrip.com/france/articles/food-etiquette-surviving-french-dinner'],
 ['i put my bread on my plate like a normal person. he picked it up and put it on the tablecloth','Bread goes right on the tablecloth.','https://www.italki.com/en/blog/french-customs-and-culture'],
 ['asked what time it is and he said depends which island. this place has TWELVE time zones','Counting its islands, it has twelve time zones, more than anywhere.','https://en.wikipedia.org/wiki/List_of_time_zones_by_country'],
 ['i cut up my salad and he had to go stand in the kitchen for a minute','You fold a big leaf up with your fork. You don\'t cut it.','https://snippetsofparis.com/?p=3467'],
 ['ok big clue. i can see the eiffel tower from this trash can','The Eiffel Tower.','https://en.wikipedia.org/wiki/Eiffel_Tower']]},
{at:'ITA',out:'im out again. i put cheese on the cappuccino',t:[
 ['they gave me red underwear and a bowl of lentils for new years. nobody will tell me why','Red underwear and lentils are for luck in the new year.','https://en.wikipedia.org/wiki/New_Year%27s_Eve'],
 ['its 10 at night so i asked for a cappuccino. he told the whole kitchen','Cappuccino is a morning drink. After dinner it\'s espresso.','https://www.idealista.it/en/news/node/178629'],
 ['i put cheese on my clams and his grandma got up and left the room','Seafood pasta doesn\'t get cheese.','https://www.frommers.com/slideshows/848183-9-italian-food-rules-to-follow-plus-1-to-break'],
 ['then i cut my spaghetti with a knife. he put his own fork down so he could watch','You twirl it on your fork.','https://www.gourmettraveller.com.au/dining-out/culture/italian-dining-etiquette-21304/'],
 ['funny thing is this country is shaped like a boot and thats also how i left the restaurant','It really is shaped like a boot.','https://en.wikipedia.org/wiki/Geography_of_Italy']]},
{at:'JPN',out:'im out again. i tipped the guy who let me back in',t:[
 ['its new years eve and somebody keeps ringing a bell. hes on like 90. he says it has to be 108','Temple bells ring 108 times on New Year\'s Eve.','https://en.wikipedia.org/wiki/New_Year%27s_Eve'],
 ['i left a tip and they chased me down the street. i thought i was getting robbed. they were giving it back','There\'s no tipping. Saying thank you is plenty.','https://culturalatlas.sbs.com.au/articles/4813d1ba-1290-47df-8a52-4b5454def8df'],
 ['wore my shoes in his house. he just kept looking at my feet','Shoes come off by the door.','https://culturalatlas.sbs.com.au/articles/4813d1ba-1290-47df-8a52-4b5454def8df'],
 ['i stuck my chopsticks standing up in the rice. apparently thats how you do it for dead people','That\'s how rice is offered to the dead. Use the little rest.','https://www.jal.co.jp/at/en/guide-to-japan/plan-your-trip/tips/what-to-know-when-dining-in-japan.html'],
 ['im sitting on the curb with my ramen looking at mount fuji. its honestly really pretty','Mount Fuji.','https://en.wikipedia.org/wiki/Mount_Fuji']]},
{at:'ETH',out:'im out again. i left after the second coffee',t:[
 ['i said happy new year to everybody and they looked at me weird. theirs was in september','New Year usually falls on September 11 here.','https://en.wikipedia.org/wiki/Ethiopian_calendar'],
 ['asked her what month it is and she said well theres thirteen of them','The calendar has thirteen months. The last one is five or six days long.','https://en.wikipedia.org/wiki/Ethiopian_calendar'],
 ['had one coffee and got up to leave. there are THREE rounds and she roasted the beans in front of me','You stay for all three.','https://www.going.com/guides/ethiopian-coffee'],
 ['we were all eating off one big plate and i went in with my left hand. it got so quiet','Right hand only.','https://culturalatlas.sbs.com.au/ethiopian-culture/ethiopian-culture-etiquette'],
 ['im at the museum with lucy now. shes 3 million years old and theyre letting her stay','Lucy, one of the most famous early human fossils, was found here in 1974.','https://en.wikipedia.org/wiki/Lucy_(Australopithecus)']]},
{at:'MEX',out:'im out again. i brought the fork back in with me',t:[
 ['some guy i dont know walked by and told me to enjoy my food. i said what do you want','People say "\u00a1Provecho!" to total strangers. You say gracias.','https://www.mashed.com/2217851/rules-american-tourists-break-dining-mexico/'],
 ['we finished eating two hours ago and nobody has gotten up. so i left. now theyre definitely talking about me','Sitting and talking after a meal is called sobremesa.','https://mexiconewsdaily.com/culture/the-etiquette-of-the-sobremesa-mexicos-after-dinner-artform'],
 ['they showed me a salamander that never grows up. he said the wild ones only live in lakes around here','Axolotls. Wild ones only live near this country\'s capital.','https://en.wikipedia.org/wiki/Axolotl'],
 ['theres an eagle on the flag and its eating a snake. id like to be on whatever team the eagle is on','An eagle on a cactus with a snake.','https://en.wikipedia.org/wiki/Flag_of_Mexico'],
 ['i ate a taco with a fork. in front of her whole family','You pick a taco up.','https://www.mashed.com/473272/why-you-should-never-use-any-utensils-to-eat-tacos-in-mexico']]},
{at:'KOR',out:'im out again. grandpa was being so slow',t:[
 ['started eating and everybody stopped talking. grandpa hadnt picked up his spoon yet','The oldest person starts.','https://www.foodrepublic.com/1456676/south-korea-dining-etiquette-rule/'],
 ['an older guy poured me a drink so i looked him right in the eyes and drank it. wrong','You turn your head away to drink with someone older.','https://overseas.mofa.go.kr/no-en/brd/m_21237/view.do?seq=111'],
 ['i picked up my rice bowl and he reached over and put it back on the table','The bowl stays down and you use a spoon.','https://insidetravelgroup.foleon.com/south-korea/dining-guide/etiquette-dos-donts'],
 ['theres a grill built into the table. i thought it was my plate','Barbecue is cooked at the table.','https://en.wikipedia.org/wiki/Korean_barbecue'],
 ['there was kimchi at every single meal. also im in the south one','Kimchi comes with nearly everything.','https://en.wikipedia.org/wiki/Kimchi']]},
{at:'GEO',out:'im out again. i had one more toast in me',t:[
 ['i toasted everybody with my beer. turns out you do that to your enemies','There\'s an old superstition about beer. Friends get wine.','https://www.nationalgeographic.com/travel/destinations/asia/georgia/partner-content-georgian-feast-things-to-know/'],
 ['one guy is in charge of ALL the toasts. i did one without asking. he sat down','Only the toastmaster gives toasts, unless he hands it to you.','https://www.inyourpocket.com/georgia/tbilisi/articles/Drinking-in-Georgia'],
 ['i cant read a single sign here. they have their own alphabet, 33 letters, and none of them are mine','It has its own alphabet with 33 letters.','https://en.wikipedia.org/wiki/Georgian_scripts'],
 ['they said theyve been making wine here for 8000 years and i said it tastes like it. i meant it nice','People have made wine here for at least 8,000 years.','https://en.wikipedia.org/wiki/Georgian_wine'],
 ['i told my mom where i am and she said oh is it hot in atlanta','Same name, very different place.','https://en.wikipedia.org/wiki/Georgia_(country)']]},
{at:'THA',out:'im out again. i put my feet up to relax',t:[
 ['six dishes came out and i took a big pile of everything. now theres none','You take a little, eat it and go back.','https://thethaiger.com/guides/learn-how-to-eat-like-a-local-thai-table-manner'],
 ['their alphabet has 44 consonants. two of them are retired. good for them','It has 44, and two aren\'t used anymore.','https://en.wikipedia.org/wiki/Thai_script'],
 ['ive been eating off my fork all night. its only for pushing food onto the spoon','The fork pushes and the spoon goes in your mouth.','https://culinarylore.com/food-culture:thai-table-manners-great-info/'],
 ['we were sitting on the floor and my feet were pointing right at her. thats about the rudest thing you can do here','Feet get tucked away, never pointed at anyone.','https://culturalatlas.sbs.com.au/thai-culture/thai-culture-etiquette'],
 ['im in a tuk tuk now. hes taking me to bangkok i guess','Bangkok.','https://en.wikipedia.org/wiki/Bangkok']]},
{at:'MAR',out:'im out again. he offered me more tea and i said is there any coffee',t:[
 ['there was a pile of shoes by the door and i walked right past it onto the nice carpet','Shoes come off before the carpet.','https://www.journeybeyondtravel.com/blog/visiting-a-home-in-morocco-tips.html'],
 ['we all ate out of one big pot and i reached over and took somebodys chicken','You eat from the part in front of you.','https://www.roughguides.com/morocco/culture-etiquette/'],
 ['he brought out mint tea and i said no thanks im full. you do not say no to the tea','The tea is how they welcome you.','https://www.gadventures.com/blog/mint-tea-morocco/'],
 ['theres nine miles of water and then spain. im on the not spain side','At the narrowest point it\'s about nine miles across.','https://en.wikipedia.org/wiki/Strait_of_Gibraltar'],
 ['the pot with the pointy lid is called a tagine. was called. i broke it','A tagine.','https://en.wikipedia.org/wiki/Tajine']]},
{at:'NLD',out:'im out again. i congratulated the duck and nobody else',t:[
 ['its her birthday so i congratulated her. turns out i was supposed to congratulate everybody else in the room too','At a birthday party you congratulate everyone, not just the person whose birthday it is.','https://dutchreview.com/culture/dutch-birthday-traditions/'],
 ['they eat chocolate sprinkles on bread for breakfast. i skipped the butter and mine rolled all over the floor','Hagelslag goes on buttered bread, for breakfast or lunch.','https://en.wikipedia.org/wiki/Hagelslag'],
 ['i stopped on the red path to look at a duck and like forty bikes rang their bells at me','The red path is usually the bike lane. Stay off it on foot.','https://dutchreview.com/expat/walking-in-amsterdam-tourist-tips'],
 ['a quarter of this country is lower than the sea. everybody is so calm about it','About 26 percent of the land is below sea level.','https://www.expatica.com/nl/about/basics/30-interesting-facts-about-the-netherlands-108857/'],
 ['i landed in some tulips and now im looking up at a windmill. ok i think i know this one','It grows more tulip bulbs than any other country, and windmills helped drain the land for over 600 years.','https://kids.nationalgeographic.com/geography/countries/article/netherlands']]},
{at:'NZL',out:'im out again. i sat right back down on the table',t:[
 ['they said bring a plate so i brought a plate. it was supposed to have food on it','"Bring a plate" means bring some food to share.','https://www.live-work.immigration.govt.nz/live-in-new-zealand/tips-for-settling-in/customs-communication'],
 ['i sat up on the table to tell a story. you do not sit where the food goes. she moved the potatoes','In M\u0101ori custom you don\'t sit on tables, especially ones used for food.','https://www.wgtn.ac.nz/maori-hub/rauemi/tikanga-tips'],
 ['she said dinner was buried in the yard so i said im sorry for your loss','A h\u0101ng\u012b is food cooked over hot stones in a pit covered with earth. It\'s made for big occasions.','https://en.wikipedia.org/wiki/H%C4%81ng%C4%AB'],
 ['theres like four sheep for every person here. nobody has introduced me to mine','There were about 4.5 sheep per person in 2024.','https://www.rnz.co.nz/news/top/560252/gap-between-people-and-sheep-rapidly-closing'],
 ['theres a bird here called a kiwi and it cant fly. also im standing next to the hobbit houses','The hobbit village from The Lord of the Rings was built on a farm here, and people still visit it.','https://teara.govt.nz/node/107804']]},
{at:'PER',out:'im out again. i took the glass with me to the bathroom',t:[
 ['there was one glass for all seven of us. you drink up and pass it on. i held onto it and told a story','Friends share one glass of beer around a circle. You empty it quickly and hand it to the next person.','https://www.tastingtable.com/1607999/peru-drinking-beer-tradition/'],
 ['i said a potato is a potato. he said theres 3500 kinds here and started naming them','More than 3,500 varieties of potato grow here.','https://andina.pe/ingles/noticia-national-potato-day-peru-has-over-3500-varieties-of-this-andean-tuber-753949.aspx'],
 ['i asked for ceviche at 9 at night. he said the boat came in this morning and where was i','Ceviche is for lunch, when the fish is freshest. Many ceviche places close in the early afternoon.','https://explore.com/1759245/strict-rules-eating-south-america-country-peru-national-dish-ceviche'],
 ['theres a giant hummingbird drawn on the desert. i was standing right by it and i said what bird','The Nazca Lines. They\'re so big that they\'re hard to make out from the ground.','https://www.nationalgeographic.com/history/article/nasca-lines'],
 ['i went up a mountain to cool off and now im at machu picchu. a llama is following me','Machu Picchu, a citadel the Inca built in the 15th century.','https://www.nationalgeographic.com/travel/article/machu-picchu-secrets']]},
{at:'FIN',out:'im out again. she paused and i thought this time she was done',t:[
 ['nobody said anything for a whole minute so i jumped in. she wasnt done. she was just pausing','Quiet is part of a conversation here, and interrupting is rude.','https://finland.fi/life-society/a-guide-to-finnish-customs-and-manners/'],
 ['its my third day at their cabin. at breakfast you say youre heading out. i asked whats for dinner','At a summer cabin, a polite guest brings up leaving at breakfast on the third day.','https://finland.fi/life-society/a-guide-to-finnish-customs-and-manners/'],
 ['i asked which lake is the good one. theres 188 thousand of them. he started with his','It has about 188,000 lakes.','https://www.weforum.org/stories/2017/12/5-amazing-fact-about-finland-on-its-100th-birthday/'],
 ['he heated up the sauna just for me and i said no thanks i already showered. the whole family heard','If someone heats the sauna for you, you go, unless there\'s a medical reason not to.','https://finland.fi/life-society/a-guide-to-finnish-customs-and-manners/'],
 ['im up in lapland outside santas office. its a real office. hes open every day and he wants to know what i did','Santa Claus has an office in Rovaniemi, on the Arctic Circle, and you can visit all year.','https://santaclausoffice.com/location/']]},
{at:'PHL',out:'im out again. there was one piece left and i looked everybody in the eye and ate it',t:[
 ['there was one piece of chicken left so i ate it. everybody else had been leaving it there on purpose','People tend to leave the last piece on a shared plate in case someone else is still hungry.','https://theculturetrip.com/asia/philippines/articles/how-to-eat-like-a-true-filipino'],
 ['i asked her where the bathroom was and she pointed with her lips. i thought it was a kiss so i blew one back','Pushing your lips out toward something is a common way to point at it.','https://www.vice.com/en/article/why-filipinos-point-mouth-explained'],
 ['she said the radio starts playing christmas songs in september. i laughed and she was not joking','The Christmas season starts on September 1 and runs into the first week of January.','https://www.cnbc.com/2021/12/21/philippines-the-longest-christmas-celebrations-in-the-world-.html'],
 ['theres 7641 islands here. i asked which one im on and he told me and it did not help','The national mapping agency counted 7,641 islands.','https://primer.com.ph/blog/2017/03/11/total-number-of-philippine-islands-is-now-7641'],
 ['im on a jeepney in manila. a lady handed me some coins and i kept them. that was her fare. you pass it up to the driver','On a jeepney, passengers hand each other\'s fares along until they reach the driver.','https://asianews.network/philippine-jeepneys-as-a-social-space/']]},
{at:'ARG',out:'im out again. i told the grill guy it needed five more minutes',t:[
 ['we had gnocchi because it was the 29th. there was money under my plate and i left it as a tip','Gnocchi on the 29th is a monthly tradition. The money under your plate is for luck, and you keep it.','https://www.foodrepublic.com/recipes/the-story-behind-gnocchi-day-in-argentina'],
 ['i told the guy at the grill how id do it. then we sat down and everybody clapped for him','Guests don\'t give the person grilling advice. They give him a round of applause when everyone sits down to eat.','https://www.ciee.org/index%2Ephp/go-abroad/college-study-abroad/blog/how-asado-beginners-guide-argentinas-favorite-ritual'],
 ['she handed me a cup with a metal straw and i said thank you. that means youre done. it never came back to me','Mate goes around the group. You only say "gracias" when you don\'t want any more.','https://www.lonelyplanet.com/articles/how-to-drink-mate-in-argentina'],
 ['the national sport is played on horses and its called duck. the ball has six handles and i still dropped it','It\'s called pato, Spanish for duck. It has been the national sport since 1953.','https://en.wikipedia.org/wiki/Pato'],
 ['im in buenos aires now. two people are doing the tango and im pretty sure im in the way','Buenos Aires is one of the two cities where tango began.','https://www.nationalgeographic.com/premium/article/tango-birth-origins-dance-ballroom-buenos-aires-argentina']]},
];
// What he does when you guess one of these and it's the wrong country. Finishes "you said ___ so i".
const TRIED={FRA:'put my bread right on the tablecloth',ITA:'ordered an espresso',JPN:'put my shoes by the door and didnt tip',ETH:'asked for two more coffees',MEX:'said provecho to a stranger',KOR:'waited for the oldest guy to eat first',GEO:'held my glass up for eleven minutes',THA:'tucked my feet in',MAR:'said yes to more tea',NLD:'congratulated everybody in the room',NZL:'brought a plate with food on it',PER:'drank up and passed the glass',FIN:'let everybody finish talking',PHL:'left the last piece for somebody else',ARG:'clapped for the guy at the grill'};
