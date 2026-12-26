/**
 * Words for the passphrase generator. Each one adds log2(list length) bits of
 * randomness, so removing words weakens every passphrase.
 */
export const PASSPHRASE_WORDS: readonly string[] = `
acorn actor agent alarm album alley almond alpine amber anchor angle ankle antler apple
apricot apron arch arena armour arrow artist aspen atlas atom attic autumn avocado
award axle bacon badge badger bagel baker balcony ballet balloon bamboo banana banjo
banner barley barrel basil basket bather beacon beaver bench berry bicycle bingo birch
biscuit bison blanket blazer blender blossom blouse bobcat bonfire bonnet booklet
border bottle boulder bowler bracelet bramble branch bread breeze brick bridge bronze
broom brother bubble bucket buckle buffalo bugle builder bumper bundle bunny burger
butter button cabbage cabin cable cactus camel camera campus canal candle canoe canvas
canyon caramel caravan carbon cargo carpet carrot carton cascade cashew castle catalog
cavern cedar celery cello cement ceramic cereal chalk chapel chapter charcoal chariot
cheddar cheese cherry chess chestnut chicken chimney chisel chorus cider cinema
cinnamon circle circus citrus clarinet classic clay cliff clinic cloak clock cloud
clover coach coast cobalt cobra coconut coffee collar comet compass concert condor
cookie copper coral corner cosmic cottage cotton cougar counter cousin cowboy coyote
crab cracker cradle crane crater crayon cricket crimson crocus crown cruise crystal
cupcake curtain cushion custard cyclone cymbal cypress daisy dancer dapple dawn
daylight deer delta denim depot desert desk diamond dinner dolphin domino donkey
doorbell dove dragon drawer dresser drift driver drizzle drummer duchess duckling dune
dusk eagle early easel echo eclipse editor elbow elder elephant elk elm ember emerald
emu engine envelope equator eraser errand estate evening fabric falcon farmer feather
fennel fern ferry festival fiddle field fig finch finger firefly fjord flag flame
flamingo flannel flask flint flock florist flour flower flute foam foggy folder forest
forge fossil fountain fox freckle freezer fresco frost fruit fudge funnel furnace
gadget galaxy gallery gallop garage garden garlic garnet gate gazebo gazelle gecko
gentle geyser giant giggle ginger giraffe glacier glass glider globe glove goblet goose
gopher gorge gosling granite grape graph grass gravel gravy green griddle groove grove
guitar gull gutter habit hail hallway hamlet hammer hammock hamster handle hangar
harbour harness harp harvest hatch haven hawk hazel hedge helmet herald heron hickory
highway hiker hill hippo hobby holiday hollow honey hood hook horizon hornet horse
hotel hound hummus hurdle husky iceberg icicle igloo iguana imprint inch indigo ink
inlet insect island ivory ivy jacket jaguar jasmine javelin jelly jersey jester jewel
jigsaw jockey jogger journal journey judge juggler juice jumper jungle juniper kangaroo
kayak keeper kelp kennel kernel kettle keyboard kingdom kiosk kitchen kite kitten kiwi
knapsack knight knot koala label ladder ladle lagoon lake lamp lantern lapel laptop
larch lasso lattice laundry laurel lava lavender lawn leaf ledger lemon lentil leopard
letter lettuce library lichen lighthouse lilac lily lime linen lion lizard llama lobby
lobster locket locomotive lodge logbook lotus lunar lunch lyric magnet magnolia magpie
mallet mammoth mandarin mango mantle maple marble margin marigold marina market marmot
marsh mason mast meadow melody melon member mentor merchant mermaid meteor metro
midnight mill mineral mint mirror mitten mixer moccasin model monkey monsoon moose
mortar mosaic moss motel motor mountain mouse muffin mule mural museum mushroom music
mussel mustard myrtle napkin narrow nation nature navy nebula nectar needle neon nephew
nest nettle newt nickel nomad noodle north notebook nougat novel nozzle nugget nursery
nutmeg oak oasis oat oboe ocean octave octopus office olive omelette onion opal opera
orange orbit orchard orchestra orchid oregano organ origami osprey ostrich otter
outback oval oven owl oxygen oyster packet paddle page pagoda painter palace palm
pancake panda panel panther papaya paper paprika parade parcel park parrot parsley
pasta pastry patio pavement peach peacock peanut pear pebble pecan pelican pencil
penguin pepper perch petal phoenix photo piano pickle picnic pigeon pillow pilot pine
pioneer pirate pixel pizza planet plank plaster plateau platter plaza plum plume pocket
podium poem polar polka pond pony poplar poppy porch porridge portrait possum postcard
potato pottery powder prairie pretzel prism prize propeller puddle puffin pulley
pumpkin puppet puppy purple puzzle pyramid quail quarry quartz quest quill quilt quince
quiver rabbit raccoon racket radar radio radish raft rafter railway rain raisin ranch
ranger raven ravine recipe record reef referee reindeer relay remedy reptile rescue
ribbon rice riddle ridge ripple river robin robot rocket rodeo roller rooster rosemary
rowboat ruby rudder rugby runner rustic saddle safari saffron sailor salad salmon salsa
sandal sandwich sapphire sardine satchel satin saturn sauce saucer sauna savanna
saxophone scallop scarf scenic school science scooter scout scroll sculptor seagull
seahorse season seaweed seed sequin sesame shadow shallow shamrock shark sheep shelf
shell shelter shepherd sherbet shoelace shovel shrimp shuttle signal silk silver singer
siren skateboard sketch skipper skylark slate sleigh slipper slope snail sneaker
snorkel snow soccer socket sofa solar soldier sonnet sorbet soup south spaniel sparrow
spatula spice spider spinach spiral sponge spoon spring sprinkle spruce squash squid
squirrel stable stadium stairway stallion stamp star statue steam stencil stereo stitch
stone stork storm story stove straw stream street string studio sugar suitcase summer
summit sundial sunflower sunset surfer swallow swan sweater swift swing sycamore symbol
syrup tablet tadpole tailor tangerine tango tapestry tart tavern taxi teacup teapot
temple tennis tent terrace theatre thicket thimble thistle thread throne thunder ticket
tiger tile timber toaster toffee tomato topaz torch tortoise toucan tower tractor trail
train tram trapeze travel treasure treetop trellis triangle tripod trolley trombone
trophy trout truffle trumpet tuba tulip tumble tundra tunnel turbine turkey turnip
turquoise turtle tuxedo twig twilight ukulele umbrella umpire unicorn uniform united
upstairs urban utensil vacuum valley vanilla vase velvet veranda verse vessel viking
village vine vinegar vineyard violet violin visitor volcano volume voyage vulture
waffle wagon waiter walnut walrus warbler wardrobe warrior water watermelon wave weasel
weaver wellington whale wharf wheat wheel whisker whistle wicker widget willow windmill
window winter wizard wolf wombat wonder wool workshop wreath wren wrist writer yacht
yard yarn yeast yellow yodel yogurt zebra zenith zephyr zeppelin zinc zipper zither
zucchini
`.trim().split(/\s+/);
