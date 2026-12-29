// Search index for the guide, written by tools/build_docs_index.py. Do not edit.
window.INK_SEARCH = [
{
"p": "Your art library",
"h": "Your art library",
"u": "assets.html",
"t": "Finding art, bringing in your own, and saving groups of props to use again."
},
{
"p": "Your art library",
"h": "Finding art",
"u": "assets.html#find",
"t": "The Assets panel along the bottom holds everything. Type in Search assets: names and tags both work, so kitchen finds pots as well as the word. The list beside it narrows things down to one collection. Click a picture, then click the map. Hold Shift to place several. Double-click a picture to edit it (size, height, relief). Manage opens the Asset Manager. + New adds your own art. Try itSearch barrel, place three with Shift held, then turn each a different way with R."
},
{
"p": "Your art library",
"h": "Asset Manager",
"u": "assets.html#manager",
"t": "Tools > Asset Manager... or Ctrl+Shift+A. The whole library with room to work: collections on the left, art in the middle, the picked asset on the right. Collections. Untick a collection you never use and it leaves the Assets panel. Maps that use its art still open correctly. Names and tags. Click an asset and add tags on the right. Pick several to tag them all at once. Height. The height in feet decides how long its shadow is. A rug is 0, a table about 3, a wardrobe about 6. Height map. Gives the picture relief, so a lamp catches its edges. Design 3D shape. Right-click an asset for this when "
},
{
"p": "Your art library",
"h": "Bring in your own art",
"u": "assets.html#new",
"t": "Tools > New assets... or + New on the Assets panel. Use PNG pictures with a see-through background for props; JPG is fine for ground. Say what you are adding: props, flat decals, ground textures, a wall set, a path set, doors and windows or a cliff set. Name the folder it goes in. Click Import images... or Import a folder.... Your originals are copied, never changed. Use a folder in place leaves them where they are. Props or flat decals?If it stands up, it is a prop and casts a shadow. If you could walk over it (a rug, a stain, chalk marks), it is a decal."
},
{
"p": "Your art library",
"h": "Set the sizes",
"u": "assets.html#setup",
"t": "Art from elsewhere rarely knows how big it is. Tools > Set up assets (import)... shows a folder's pictures on a grid where one square is 5 feet. Pick the folder on the left and check what it is under This folder is. Set Px per square if the whole set was drawn at one scale, or click a picture and set its Size (squares). Set Height (ft) for things that stand up. Click Apply. The pictures themselves are not touched. Try itA bed is about 1.3 squares long and 2 feet high. Set one bed right, then judge everything else in the set against it."
},
{
"p": "Your art library",
"h": "Slice a sheet",
"u": "assets.html#slice",
"t": "For one picture with many props on it. Tools > Slice a sheet... finds each piece and cuts it out. Eight pieces found by themselves on a plain background. Open sheet.... A plain, bright background that is not used in the art works best. Check the boxes. One prop in two boxes: select both and click Merge, or raise Join gap. Two props in one: select it, delete it and drag new boxes. Click a piece in the list to name it. Choose the Type and Pack name, then Import pieces. Try itDraw six potion bottles on one sheet of paper, photograph it straight down, and slice it. Your own art, in your own map, t"
},
{
"p": "Your art library",
"h": "Prefabs",
"u": "assets.html#prefabs",
"t": "A prefab is a group you can place in one click: a laid table, a loaded cart, a campsite. The ones that come with Ink Hammer are in the Prefabs tab of the Assets panel. From something on your map: select the pieces, right-click and choose Make prefab from these.... From scratch: Tools > Prefab builder... gives you a clean sheet. Your map is put aside and comes back when you finish. Build the group on the sheet with any tool. Type a name in the bar at the top. Click Save prefab. Also save as one image draws faster when you use dozens, but each piece can no longer be moved. Changing a prefab late"
},
{
"p": "Your art library",
"h": "Pink squares",
"u": "assets.html#missing",
"t": "A pink square is art the map uses that this computer does not have. Turn its pack on in File > Modules..., or ask whoever sent the map to use File > Package map with its assets...."
},
{
"p": "Caves and light rays",
"h": "Caves and light rays",
"u": "caves.html",
"t": "Paint the floor of a cave and Ink Hammer builds the walls, the rock and the darkness for you. Open holes in the cave's ceiling to let the sun in, or paint shafts of light on any map."
},
{
"p": "Caves and light rays",
"h": "Cave systems New in 0.9.25",
"u": "caves.html#cave-system",
"t": "The cave tool is the Cave systems plugin. It adds Tools > Specialized > Cave system..., a panel with everything you need. If the menu does not show it, turn on Cave systems in File > Modules.... It is an early version. A cave painted, generated and lit with five lamps."
},
{
"p": "Caves and light rays",
"h": "Make a floor layer",
"u": "caves.html#make-a-floor-layer",
"t": "Open Tools > Specialized > Cave system.... Pick a ground layer under Floor layer, or click New cave floor for a new one with the texture in Floor texture."
},
{
"p": "Caves and light rays",
"h": "Paint the floor",
"u": "caves.html#paint-the-floor",
"t": "Click Paint the floor: the Paint brush goes on, on the floor layer. Paint the chambers and the passages. Right-drag rubs out. Rock you leave inside a chamber becomes a pillar. A passage you paint off the edge of the map stays open there."
},
{
"p": "Caves and light rays",
"h": "Pick the walls",
"u": "caves.html#pick-the-walls",
"t": "Under Walls, pick a style: Rough cave: dark broken rock. Worked stone: tidy fitted blocks, for a passage someone keeps. Earth wall: packed earth, for a dug tunnel. Wall depth (sq) is how far the walls climb into the rock, in squares. Wall height (ft) is how tall they are. The cave's ceiling sits at that height."
},
{
"p": "Caves and light rays",
"h": "Generate",
"u": "caves.html#generate",
"t": "Click Generate cave system. The walls stand on the edge you painted and climb into the rock, and the rock fades into darkness above them. One Ctrl+Z takes it all back. The walls go on a new Cave walls layer. The rock is a Cave rock layer that covers everything outside the floor. No sun or daylight gets in under the rock. The cave is dark until you add lamps: one every two or three squares along the routes is a good start."
},
{
"p": "Caves and light rays",
"h": "Reshape the walls",
"u": "caves.html#cave-edit",
"t": "The walls are ordinary cliffs with a few points each. Select one and drag its points. While the cave is linked, the floor and the darkness follow the walls you move. Pick the Cave walls layer in Layers and Properties shows All walls on this layer: one set of wall controls (look, depth, rubble, textures and the rest) that changes every wall at once. Pick a single wall to change it alone. Move a wall to another layer and it leaves the cave: it is a plain cliff after that and no longer moves the floor or the darkness. If you painted the floor again since the last Generate, moving a wall leaves th"
},
{
"p": "Caves and light rays",
"h": "Repaint the floor, Regenerate walls",
"u": "caves.html#cave-repaint",
"t": "The Cave walls layer and the floor layer each have a Cave section in Properties. Repaint the floor shows the painted floor in teal over everything, with the Paint brush ready. Paint new tunnels and rooms, right-drag rubs out. Regenerate walls builds the walls again from the floor as it is painted now, with the same style, depth and height. The Height of the sun holes stays as it was. Back to the walls (on the floor layer) picks the Cave walls layer again. Regenerate rebuilds every wallWall points you moved by hand are rebuilt from the paint. Generate cave system in the panel does the same, and"
},
{
"p": "Caves and light rays",
"h": "Unlink",
"u": "caves.html#cave-unlink",
"t": "Unlink in the panel makes the walls, the floor and the rock separate pieces. Editing one no longer changes the others: use it to build a house in the cave or to reshape the pieces by hand. Generate on an unlinked cave makes a new set of walls and leaves the old ones."
},
{
"p": "Caves and light rays",
"h": "Carve a cave into a rock outcrop",
"u": "caves.html#cave-carve",
"t": "A cave can be cut into one rock mass on a surface map instead of solid rock filling the whole map. The rock mass is a raised cliff shape: a closed cliff whose inside is high ground. Draw the outcrop as a closed cliff with Inside is set to high ground. Give its top a rock texture if you like. In the Cave system panel set Carve into to the outcrop. Paint the passages and chambers inside it. Where a way in or out should be, paint across the outcrop's edge and on a little way past its rock face (a square or two). The rock face opens there. Click Generate cave system. The cave is open from above: y"
},
{
"p": "Caves and light rays",
"h": "For a virtual tabletop",
"u": "caves.html#cave-vtt",
"t": "For an underground cave: the Cave rock layer is a void layer, so Tools > Specialized > Generate VTT walls from void makes the sight walls along it. Check them with Walls view before you export."
},
{
"p": "Caves and light rays",
"h": "Sun holes New in 0.9.25",
"u": "caves.html#sun-holes",
"t": "Sun holes are where the cave's ceiling is open to the sky: a hole in the roof, a crack in a wall, a volcano's mouth. Generate the cave first, then click Paint sun holes in the Cave system panel. It makes a Sun holes layer and turns the brush on. Paint where the ceiling is open; right-drag rubs out. With the sun on and 3D lighting, the sun comes through the holes at its slant, with soft edges, and lights what it really hits. Move the sun and the light moves. A low sun often lands on a wall, not the floor. A shaft of light runs down from each hole to where the sun lands and ends in a warm hot sp"
},
{
"p": "Caves and light rays",
"h": "Sun holes settings",
"u": "caves.html#sun-hole-settings",
"t": "Pick the Sun holes layer in Layers. Its painted holes show outlined in sun colour on the map, and Properties shows its settings: SettingWhat it does Paint the holes (B)The usual brush, on this layer. Height (ft)How high the holes are: the cave's ceiling. The light falls this far at the sun's angle, so lower lands nearer the hole. The real sunlight and the beam's hot spot land in the same place. Beam strengthHow strong the shafts in the air are. 0 turns them off. Ground glowThe hot spot where the light lands. DustSpecks floating in the light. FadeHow much the beams and their dust fade on the wa"
},
{
"p": "Caves and light rays",
"h": "Light rays New in 0.9.25",
"u": "caves.html#light-rays",
"t": "Painted shafts of light on any map, with or without a cave: light through a gap in a forest canopy, a broken roof, a high window or a crypt grate. Each shaft runs down at the sun's angle and ends in a warm spot on the ground, with dust drifting in it. Tools > Specialized > Light rays picks the map's light-rays layer, or makes one called Light rays. It selects the layer and turns the Paint brush on. Paint where the light comes in from above; right-drag rubs out. Small soft blobs read as fingers of light. A wide area gives an even haze, so lower Beam strength there. The settings are in the layer"
},
{
"p": "Connect Claude",
"h": "Connect Claude",
"u": "claude.html",
"t": "With the connection on, Claude (in the Claude desktop app) can build, check and export maps in Ink Hammer while you watch. Every change shows up live, and Ctrl+Z undoes it like your own edits. What you needThe Claude desktop app for Windows and a Claude plan that can use connectors. Setup takes about ten minutes, once."
},
{
"p": "Connect Claude",
"h": "1. Install uv",
"u": "claude.html#1-install-uv",
"t": "uv runs the small connector program that ships in Ink Hammer's mcp folder. It brings its own Python, so you do not need to install Python. Open PowerShell from the Start menu and paste: powershell -ExecutionPolicy ByPass -c \"irm https://astral.sh/uv/install.ps1 | iex\" When it finishes, close PowerShell. uv lands in C:\\Users\\you\\.local\\bin\\uv.exe."
},
{
"p": "Connect Claude",
"h": "2. Turn on the Local API",
"u": "claude.html#2-turn-on-the-local-api",
"t": "In Ink Hammer, tick Tools > Local API for Claude. It stays on between runs. It only listens on your own computer and needs a private token, which Ink Hammer writes for the connector."
},
{
"p": "Connect Claude",
"h": "3. Add Ink Hammer to Claude",
"u": "claude.html#3-add-ink-hammer-to-claude",
"t": "In the Claude desktop app open Settings > Developer > Edit Config. That opens claude_desktop_config.json. Fill in the two boxes below and copy the result into the file. Your Windows user name Your Ink Hammer folder Put this in the file, with your own Windows user name and Ink Hammer folder in the two paths (every backslash written twice). The guide in your browser (Help > User guide) can fill them in for you. { \"mcpServers\": { \"ink-hammer\": { \"command\": \"C:\\\\Users\\\\you\\\\.local\\\\bin\\\\uv.exe\", \"args\": [\"run\", \"--no-project\", \"--quiet\", \"C:\\\\Users\\\\you\\\\Documents\\\\Ink Hammer\\\\mcp\\\\ink_hammer_mcp."
},
{
"p": "Connect Claude",
"h": "4. Restart Claude",
"u": "claude.html#4-restart-claude",
"t": "Quit the Claude app fully (right-click its icon by the clock, then Quit) and open it again. Ink Hammer's tools now show under the connectors (tools) button in a new chat."
},
{
"p": "Connect Claude",
"h": "Try it",
"u": "claude.html#try-it",
"t": "With Ink Hammer open, ask Claude things like: \"Make a 30 by 20 map of a roadside tavern at dusk with a stable and a well.\" \"Add a campfire in the yard and turn the sun down to evening.\" \"Check the walls for gaps, then export gridless at 140 px and a Universal VTT file.\" Claude drafts; you refine by hand, then export. Claude can also take screenshots of the map to check its own work. Each Ink Hammer update brings a new connector in its mcp folder: quit and reopen Claude after updating so it loads the new tools (for example round rooms and object masks)."
},
{
"p": "Connect Claude",
"h": "If it does not work",
"u": "claude.html#if-it-does-not-work",
"t": "\"Ink Hammer isn't answering\"Ink Hammer is closed, or the Local API is off. Open Ink Hammer and tick Tools > Local API for Claude. \"Refused the token\"Untick and tick Tools > Local API for Claude again, then ask Claude to retry. Claude does not list the Ink Hammer toolsCheck the paths in the config: every backslash is written twice (\\\\).Check uv is where the config says: run uv --version in a new PowerShell window.Quit Claude fully and reopen it; closing the window is not enough. \"Lost Ink Hammer during ...\"Ink Hammer stopped mid-task. Restart it; your work is in the autosave if it was not saved"
},
{
"p": "Cliffs, dunes and hills",
"h": "Cliffs, dunes and hills",
"u": "cliffs.html",
"t": "Raised ground, drops, sand dunes and grassy hills are all one thing in Ink Hammer: a cliff line. Draw the top edge, pick a look, then tune it."
},
{
"p": "Cliffs, dunes and hills",
"h": "Drawing a cliff",
"u": "cliffs.html#draw",
"t": "Draw a line with the Pen (P), then tick Cliff in Properties, or pick Pen > Cliff before you draw. The line is the top edge, unless you say otherwise. Face depth is how far the side reaches down from it. Close the shape for a plateau. With Inside is: Low ground a closed shape is a pit instead. The sun lights a cliff by its real shape: the sunny side is bright, ledges catch the light and a shadow falls where the rock meets the ground. Edit the line like any Pen line: drag points, pull curves, change the width of each point. In line edit the orange foot points set where the face meets the ground."
},
{
"p": "Cliffs, dunes and hills",
"h": "Top edge or bottom edge New in 0.9.27",
"u": "cliffs.html#line-edge",
"t": "Line is says which edge of the rock you are drawing. It is in the Pen's options for a new cliff and in Properties for one you have. The same line twice, in red. Left: Top edge, the rock hangs down from it. Right: Bottom edge, the rock stands on it and builds back. Use Top edge when the high ground matters: the rim of a plateau, a ledge people stand on. Use Bottom edge when something runs along the foot: a road, a river, a building. The rock never covers what you drew it beside. On a closed shape the choice also says whether the rock builds inward or outward. A foot line you dragged by hand is "
},
{
"p": "Cliffs, dunes and hills",
"h": "Looks",
"u": "cliffs.html#looks",
"t": "Properties > Cliff > Look sets a whole style in one go. Every setting stays yours to change afterwards. Each picture is a closed outcrop on grass with the afternoon sun from the top left. New cliff: what a new cliff starts with Sand dune: sand all the way down, Round top on Grassy hill: no face: it raises the ground (only its shadow shows here) Earth slope Painted dark rock Grey slabs Sandstone strata Earth bank Mountain blocks Snowy rock"
},
{
"p": "Cliffs, dunes and hills",
"h": "Breakup: ground on the ledges New in 0.9.25",
"u": "cliffs.html#breakup",
"t": "The ground on top (grass, sand, snow) breaks onto the first ledges in patches and thins out down the face, so a cliff top blends into its rock instead of ending on a hard line. The ground at the foot can creep up the lowest ledges the same way. Properties > Breakup: ground on the ledges: Top ground and Foot ground (0 is off), Reach down and Reach up (how far along the face), Patch size. It uses the ground that is there. Pick a Top texture or Foot texture to use another. The rock looks start with a little top breakup already on. Off: the rock ends on a clean line Top ground 1: grass on the uppe"
},
{
"p": "Cliffs, dunes and hills",
"h": "Round top for dunes and banks New in 0.9.25",
"u": "cliffs.html#round-top",
"t": "For a side made of the same stuff as the top (sand, earth, turf), Round top rolls the side over from the top like a dome, so a dune flows into its top with no edge. It is in the Sides: texture section. 0 is a straight bank, 1 a full dome. The Sand dune look starts with it on. Round top 0: a straight bank Round top 1: rolls into the top"
},
{
"p": "Cliffs, dunes and hills",
"h": "Soft slopes, dunes and hills",
"u": "cliffs.html#soft",
"t": "Hills: Style > Soft slope (or the Grassy hill look) draws no face at all. The shape only raises the ground, so your ground layers show on the slope and the sun shades it. With Low ground it makes a hollow. Dunes and banks: Style > Texture with a sand or soil texture in Sides, Shadow at 0, and Fade top and Fade foot to blend the side into the top and the ground. Add Round top for a rolling dune. Keep a hill low (Height 4 to 8 ft). At the default 15 ft a hill throws a wall's shadow."
},
{
"p": "Cliffs, dunes and hills",
"h": "Opacity and tint New in 0.9.25",
"u": "cliffs.html#look",
"t": "Cliffs and the spills over them take Opacity and Tint in Properties > Look, like props. Use tint to match a cliff to a palette (a cold blue for a night map, a red rock for a desert). Opacity fades the whole cliff."
},
{
"p": "Cliffs, dunes and hills",
"h": "Props on cliffs and slopes",
"u": "cliffs.html#props",
"t": "A prop on a clifftop edge stands on the top when most of it is over the top, and below when most of it is over the drop. In Properties a prop on a slope can Stand, Hug the slope or be Set into the face. A prop lying across the foot of a cliff sits over it cleanly, with no dark band cut across it."
},
{
"p": "Cliffs, dunes and hills",
"h": "Submerge: sink a prop into the ground New in 0.9.25",
"u": "cliffs.html#submerge",
"t": "Half-buried statues, a boulder sunk into sand, a log in mud: Properties > Submerge fades a prop into the ground from one side, with a ragged soft edge and a touch of dirt along the line. Its shadow shrinks with it. Side: Bottom, Top, Left, Right or All round. How far: how much of the picture is under the ground. Soft edge, Ragged edge and Dirt shape the line where it meets the ground. Off: lying on the sand Bottom, How far 0.4: sunk into it"
},
{
"p": "Cliffs, dunes and hills",
"h": "Tips",
"u": "cliffs.html#tips",
"t": "Keep the top's soft edge smaller than the face depth, or the top texture spreads onto the ground below. Overlapping cliff shapes meet as solids. A dark patch that comes and goes on a clifftop as you edit is usually a tall prop's shadow: move the prop or lower its height."
},
{
"p": "Exporting for play",
"h": "Exporting for play",
"u": "export.html",
"t": "File > Export (Ctrl+E) writes everything a table needs in one run: pictures for print or screen, and, as an extra, a file for virtual tabletops with the walls, doors and lights."
},
{
"p": "Exporting for play",
"h": "The outputs",
"u": "export.html#the-outputs",
"t": "OutputUse it for GridlessVirtual tabletops that draw their own grid. GriddedPrinting, or tabletops without a grid. Roll20A JPG at Roll20's 70 px per square, no grid. Master PNGA lossless copy to keep or edit elsewhere. Universal VTTA .dd2vtt file: the picture plus walls, doors, windows and lights. Book (grayscale PNG)A black and white picture for a printed book, with the look set in Book view (top bar): brightness, contrast and midtones. 74 px per square by default. Each output has its own size in pixels per square. Higher is sharper and bigger on disk."
},
{
"p": "Exporting for play",
"h": "Before you export: Check map",
"u": "export.html#check",
"t": "Tools > Check map lists mistakes that are easy to miss: missing art, props off the map edge or hidden under a building's floor, two copies of a prop on top of each other, props drawn far bigger or smaller than usual, glows that blow out to white, lamps right beside a tall prop (they throw a hard wedge of shadow), lamps off the map and empty layers. Its lighting pass flags lamps with shadows off, lamps above a roof or inside a prop, and furniture that casts no shadow; it also lists art with no size in its pack. Click a line to select the thing and go there. It changes nothing; fix what matters "
},
{
"p": "Exporting for play",
"h": "Into a virtual tabletop",
"u": "export.html#vtt",
"t": "The VTT file is an extraIt is not an officially supported feature. Try it in your tabletop before a game. The .dd2vtt file is the Universal VTT format. Tools that read this format include: Foundry VTT with the Universal Battlemap Importer module. Owlbear Rodeo, Arkenforge, Fantasy Grounds and most tools that take Dungeondraft exports. Before exporting, turn on Walls view (top bar) to check what the tabletop will get: walls, doors, windows and openings in colour. The export also writes a short report of problems it found (gaps in walls, doors off a wall). Windows in the VTT file: as closed door"
},
{
"p": "Exporting for play",
"h": "Finish the map in Foundry New in 0.9.27",
"u": "export.html#fences",
"t": "A .dd2vtt file can't hold everything Foundry can do. When a map needs more, the export writes a small Foundry macro beside it, ending in _foundry_setup.js. It sets up: Windows players see through from about two squares away. Doors that are open, locked or secret, and portcullises you can see through. Fences and other walls players can see over, things they see but not past, and walls that block sight only. Lights that only show where players can see. Any map exported with lights gets a macro. Import the .dd2vtt in Foundry and open that scene. If the scene has several levels, open the level thi"
},
{
"p": "Exporting for play",
"h": "Other settings",
"u": "export.html#other-settings",
"t": "Maps to export: only this map, or this map with its levels above and below and the maps beside it. Overview of how they join adds one picture of them all laid out together. Scenes: every scene (one set each) or only the current one. Shadow and water detail: High and Max render sharper shadows and water for the export. Labels: a DM copy with labels, a clean player copy, or both in their own folders. Grid: line colour, opacity and width for the gridded copy. Watermarked copy: a smaller copy with your logo or text for posting online. Exports always render everythingThe speed switches only change "
},
{
"p": "Exporting for play",
"h": "Package a map",
"u": "export.html#package-a-map",
"t": "File > Package map with its assets writes a folder with the map and every piece of art it uses. Open the .anvilmap inside it on any computer and its art joins the library on its own."
},
{
"p": "Your first map",
"h": "Your first map",
"u": "first-map.html",
"t": "A roadside tavern, from a blank map to files you can play on. Tick each step off as you go; this page remembers where you got to. Want something quicker first? See Ways to get started."
},
{
"p": "Your first map",
"h": "Make the map",
"u": "first-map.html#make-the-map",
"t": "On the start screen click New map... (or File > New map, Ctrl+N). Name it, pick Medium 30x20 and click Create map. A new map comes with a stack of empty layers ready to use: Floor at the bottom, then Paths, Walls, Floor Decals, an Objects group (Furniture and Props), Canopy, and Above Walls on top."
},
{
"p": "Your first map",
"h": "Paint the ground",
"u": "first-map.html#paint-the-ground",
"t": "Pick the Paint tool (B) and click the first button under Add a paint layer (New ground layer). Choose a grass texture for it, then drag over the map to paint. Left-drag shows the texture, right-drag hides it. [ and ] change the brush size. Add a second ground layer (dirt or cobbles) for a road and the yard. Each ground layer holds one texture, so you can repaint one without touching the other."
},
{
"p": "Your first map",
"h": "Build the tavern",
"u": "first-map.html#build-the-tavern",
"t": "Pick Build (U) and drag a rectangle for the main hall. Walls, floor and ink lines appear on their own. Drag another rectangle touching the first to add a kitchen; the shared wall becomes a thin inner wall. Draw a rectangle inside a room to split it into two. Press 8 (or click Door in the bar over the map), pick a door, and click a wall. It cuts its own opening."
},
{
"p": "Your first map",
"h": "Furnish it",
"u": "first-map.html#furnish-it",
"t": "In the Assets panel at the bottom, type table in Search assets. Click a table, then click inside the hall. Hold Shift to place several. R turns the selection 15 degrees, F mirrors it, Ctrl+drag drags out a copy. New props go on the layer picked in Layers. Pick Furniture for tables and beds and Props for small things, and you can hide or lock them separately later. In a hurry? In Build, click a room, pick a Room kit and click Furnish."
},
{
"p": "Your first map",
"h": "Add a roof",
"u": "first-map.html#add-a-roof",
"t": "Select the building and click Add a roof in Properties, or use the Roofs tool to drag one out. Shape it in Edit lines: drag the ridge, make an end a gable with a right-click. For play you usually want to see inside: click the eye on the Roofs layer to hide it. A hidden roof still keeps the sun out, so the inside stays shaded."
},
{
"p": "Your first map",
"h": "Light it",
"u": "first-map.html#light-it",
"t": "Pick Lights (L). Click Dusk under Scene darkness, then click Fireplace or Candle under New light and click the map where it goes. Lamps follow the layer orderA lamp lights its own layer and everything below it. New lamps go on a Lights layer at the top, so they light everything. Drag that layer under the roofs if the lamps should not light the roof tops. See Light and layer order."
},
{
"p": "Your first map",
"h": "Label it (optional)",
"u": "first-map.html#label-it-optional",
"t": "Pick Labels (N), click the map and type. Pull an arrow out of the box and point it at the trapdoor. Labels can go into your exports or stay in the editor only."
},
{
"p": "Your first map",
"h": "Save and export",
"u": "first-map.html#save-and-export",
"t": "Save with Ctrl+S. Then File > Export (Ctrl+E), keep the ticked outputs and click Export. You get a gridless and a gridded picture, a Roll20 picture and, as an extra, a Universal VTT file with the walls, doors and lights. Details in Exporting for play. Let Claude draft itWith the Claude connection on, you can ask Claude for \"a two-room roadside tavern at dusk with a stable\", watch it build the map live, then refine it by hand. See Connect Claude."
},
{
"p": "Install and first launch",
"h": "Install and first launch",
"u": "getting-started.html",
"t": "Ink Hammer runs from its own folder. There is no installer: unzip it and start it. If you bought it on Steam, Steam installs and updates everything: press Play and skip to What is in the folder. Windows will warn you the first time. This is expected. Ink Hammer has no installer and changes nothing on your system: you unzip the folder and run Ink Hammer.exe. Because it is not code-signed yet, Windows SmartScreen shows a blue box saying Windows protected your PC and \"unknown publisher\". Click More info, then Run anyway. You only need to do this once. Some antivirus programs may also ask about it"
},
{
"p": "Install and first launch",
"h": "Install",
"u": "getting-started.html#install",
"t": "Download three files from the store page: the Ink Hammer app, Anvil Pack Core (textures, walls, paths, doors) and Anvil Pack Items (props and furniture). Unzip all three to the same place you keep, for example Documents. Each zip has an Ink Hammer folder inside, so they end up in one Ink Hammer folder (the packs go into Ink Hammer\\Modules). Choose Replace if Windows asks. Open the folder and double-click Ink Hammer.exe. If Windows shows Windows protected your PC, click More info, then Run anyway. This appears because the Early Access build is not code-signed yet. If a pack is missing, Ink Hamm"
},
{
"p": "Install and first launch",
"h": "Updating",
"u": "getting-started.html#updating",
"t": "From 0.9.27 on, a button in the top bar tells you when a new version is out. Click it, or Help > Check for updates..., to see how big the download is, then Update now. Ink Hammer downloads only what changed, closes, puts the new files in and opens again. Save your map first. Nothing downloads until you say so. The Steam version is updated by Steam. New in 0.9.27 Coming from 0.9.25 or newer, download only the new app zip. Unzip it over your Ink Hammer folder and choose Replace. The packs, your own imports and your maps stay as they are. Coming from 0.9.23 or older, download both art packs again"
},
{
"p": "Install and first launch",
"h": "Where your files are saved",
"u": "getting-started.html#save-folder",
"t": "Ink Hammer keeps your own work in one save folder, outside the program folder, so updates never touch it. It holds Maps, Exports and Anvil Pack (art you import, and prefabs and path sets you make). Normally that is Documents\\Ink Hammer, or Documents\\Ink Hammer Files when you unzipped the program itself into Documents. New in 0.9.27 To use another folder, such as one on a backup drive, open Settings > Files > Choose folder..., or click the yellow notice at the bottom right of the start screen. The notice stays until you choose a folder. Files already in the old folder stay there and still open."
},
{
"p": "Install and first launch",
"h": "What is in the folder",
"u": "getting-started.html#what-is-in-the-folder",
"t": "Folder or fileWhat it holds Ink Hammer.exeThe program. ModulesThe art packs (anvilnink.pack-core, anvilnink.pack-items) and the built-in tool plugins. Turn any of them off in File > Modules... Anvil PackYour own imports, saved prefabs and wall or path sets. Images you copy in here show up the next time you start Ink Hammer (or after Rescan). maps, exportsOnly in an install from before 0.9.27: where new maps and exports used to go. Keep them; they still open. mcpThe connector that lets Claude work in Ink Hammer (see Connect Claude). docsThis guide. Open docs\\index.html any time, or use Help > U"
},
{
"p": "Install and first launch",
"h": "What you need",
"u": "getting-started.html#what-you-need",
"t": "Windows 10 or 11 (64-bit). A graphics card with Vulkan support (most cards from the last ten years; DirectX 12 is used if Vulkan is missing). Water and lighting are drawn on the graphics card, so a dedicated card is smoothest. On a laptop with built-in graphics, see The editor feels slow."
},
{
"p": "Install and first launch",
"h": "The start screen",
"u": "getting-started.html#the-start-screen",
"t": "Ink Hammer opens on the start screen. Click the numbers to see what each part does. New mapOpens the new map form: name, folder, size in squares and grid look. Open mapOpens any .anvilmap file on your computer. Asset ManagerBrowse, tag and import art before you start a map. User guideOpens this guide in your browser. It is also in Help > User guide. Continue to the editorGoes to the editor with an empty map, or the map you had open. Recent mapsYour last maps with a small picture and their size. Double-click one to open it. Maps joined as floors or side maps show as one card (the main map, with"
},
{
"p": "Install and first launch",
"h": "Make a new map",
"u": "getting-started.html#make-a-new-map",
"t": "The new map form on the start screen. Name and Save in: the map is saved straight away, so it has a file from the start. Save in starts in Documents\\Ink Hammer\\Maps, then in the last folder you made a map in. Exports go to Documents\\Ink Hammer\\Exports unless you pick another folder. Both stay put when you update. New in 0.9.27 Presets set common sizes. One square is 256 pixels in the map, the same scale Dungeondraft uses. Feet per square is usually 5. It sets how long shadows are and how heights read. Grid lines sets whether the grid shows, how strong it is and its colour. You can change all o"
},
{
"p": "Install and first launch",
"h": "Saving and lost work",
"u": "getting-started.html#saving-and-lost-work",
"t": "Ctrl+S saves. The previous version is kept next to it as a .bak file. Ink Hammer also autosaves a separate copy every 2 minutes. It never overwrites your map file. If Ink Hammer closes without saving (a crash or a power cut), the next start shows Recover unsaved work. Recover opens the autosaved copy; save it to keep it. Discard throws the copy away. Moving a map to another computerUse File > Package map with its assets. It writes one folder with the map and every piece of art it uses, so it opens complete anywhere."
},
{
"p": "Welcome",
"h": "Ink Hammer user guide",
"u": "index.html",
"t": "Build battle maps for tabletop games: paint the ground, draw buildings, dress them with art, light them, and export for print or for play on a screen. This guide covers 0.9.27In an older version? Look for New in 0.9.27. Your version is in Help > About Ink Hammer."
},
{
"p": "Welcome",
"h": "Start here",
"u": "index.html#start-here",
"t": "Step 1Install and first launchUnzip, run Ink Hammer.exe, and find your way around the start screen. Step 2Ways to get startedFour ways in, from five minutes of looking around to an inn you can play in. Step 3Your first mapA tavern from blank map to finished export, one tool at a time. Step 4The main windowClick around a screenshot of the editor to learn every panel."
},
{
"p": "Welcome",
"h": "Look things up",
"u": "index.html#look-things-up",
"t": "The toolsPaint, Pen, Height, Place, Build, Roofs, Lights, Walls, Labels and Grid. Specialized toolsCaves, fire, weather, fog, the sea, rocks, scatter brush, trees and builders. The menusEvery menu and window, with a picture and what it is for. Your art libraryFind art, import your own, slice sheets, make prefabs. LayersLayer kinds, order, and why order decides what a lamp lights. Cliffs, dunes and hillsEvery cliff look, breakup on the ledges, rolling dunes, sinking props into the ground. Walls and buildingsEvery wall style, walls off the ground, flipping, roof blends. Water and waterfallsEvery"
},
{
"p": "Welcome",
"h": "How Ink Hammer thinks",
"u": "index.html#how-ink-hammer-thinks",
"t": "Everything is a layer. Ground, water, walls, furniture, roofs, lights and mist each sit on a layer, and the order of layers is the order things are drawn. A lamp lights its own layer and everything under it. Buildings are made from rooms. Draw the rooms with the Build tool and the walls, floors and doors are made for you. Heights are real. Props, walls, roofs and terrain have heights in feet, so the sun and lamps cast shadows the right length. Nothing is lost. Every edit can be undone with Ctrl+Z, and your map is autosaved every 2 minutes. TipPress / anywhere in this guide to search it."
},
{
"p": "The main window",
"h": "The main window",
"u": "interface.html",
"t": "The map fills the window and the panels float around it. Click a number, or use the arrow keys, to step through every part. MenusFile (new, open, save, export, package, settings), Edit (undo, copy, paste, copy settings), View (fit, grid, size references, fast editing), Window (show or hide panels), Tools (Claude connection, Asset Manager, prefab builder, specialized tools), Plugins and Help. Every entry is explained in The menus. Map name and scenesThe open map's name. When the map is one of a set (the maps in the same folder), < 3 / 6 > sits under the name: the arrows go to the previous and n"
},
{
"p": "The main window",
"h": "The top bar New in 0.9.25",
"u": "interface.html#top-bar",
"t": "The map's name sits over the < 3 / 6 > row, so a long name and the arrows both stay in view. Ctrl+Page Down and Ctrl+Page Up step through the set too. Ctrl+Shift+Page Down and Page Up step through the scenes of the open map. Grid, Snap and Wall snap are small chips. Click one to turn it on or off; it lights up when on. Wall snap: a prop you place or drag near a wall inside a building turns its back to the wall and sits flush against it. Hold Alt while you place or drag to put it down freely, or turn the chip off to lay props out freely all the time. It is the same switch as Snap to walls in th"
},
{
"p": "The main window",
"h": "Panels",
"u": "interface.html#panels",
"t": "Panels dock like Photoshop's: along the left, along the right and along the bottom, stacked, or floating over the map. Move a panel: press on any empty part of its title bar and drag. Near the left or right column or the bottom, a blue box shows where it will go and the panels there make room when you let go. Let go over the map and it floats. Resize: edges light up orange under the mouse. Drag the line between two docked panels to share the room differently, a column's edge to make it wider or narrower, the top of the bottom panels to make them taller. A panel's own height: drag the outer top"
},
{
"p": "The main window",
"h": "Levels",
"u": "interface.html#levels",
"t": "+ Level above and + Level below (top right of the map) make a floor above or below this one, each its own map in the same folder. The < 3 / 6 > row under the map name steps through them, and its number opens any of them. Wherever a level has no ground painted (or a hole in a building's floor), the level below shows through, lined up with it at 100% scale. Level look... sets its blur, haze, scale and shift, or a Background image of your own (a sea, clouds, a city far below) instead. The picture of a level is taken when you save it or leave it. After changing a lower level, save it so the levels"
},
{
"p": "The main window",
"h": "Moving around the map",
"u": "interface.html#moving-around-the-map",
"t": "To do thisDo this PanMiddle mouse drag, or hold Space and drag ZoomMouse wheel, or the - and + in the status bar See the whole mapF1 or Fit in the status bar Get out of anythingEsc cancels what you are doing, then goes back to the Select tool"
},
{
"p": "The main window",
"h": "Selecting and changing things",
"u": "interface.html#selecting-and-changing-things",
"t": "With the Select tool (V): Click to select, drag to move. Drag a corner to scale, drag just outside a corner to turn. Drag on an empty part of the map to draw a box round several things. Shift+click adds or removes one. Alt+click picks the next thing in a stack. Ctrl+drag drags out a copy. Ctrl+D duplicates. R and Shift+R turn 15 degrees, F mirrors, [ and ] scale, arrow keys nudge. Right-click anything for its menu: tint, flip, turn 90 degrees, bring to front, move to a layer, group into a layer, add a mask, link, make a prefab, distort, hide, lock, delete. Buildings and roofs have one too, wit"
},
{
"p": "Layers",
"h": "Layers",
"u": "layers.html",
"t": "Everything on a map sits on a layer. The order of the layers is the order things are drawn, and it also decides what each lamp lights."
},
{
"p": "Layers",
"h": "The Layers panel",
"u": "layers.html#the-layers-panel",
"t": "The top of the list is drawn last, over everything else. Drag a layer up or down to reorder it. Drag objects between layers too. The eye hides a layer, the lock stops it being changed. The number after a name is how many things it holds. Double-click a name to rename it. Right-click for copy, duplicate, move into a group, select everything on it, and new layers of each kind. Click the arrow on a layer to list what is on it; click a row to pick that one thing. The buttons along the bottom add a layer, a mask, and ground, water, void and mist layers. The ... button beside them has the rest, roof"
},
{
"p": "Layers",
"h": "Dragging rows",
"u": "layers.html#dragging-rows",
"t": "While you drag, a blue line shows where the row will land, indented to the level it lands on. A blue box means it goes inside that group (or layer). The top half of a row drops above it, the bottom half below. Passing over a group does not drop into it: rest on the middle of its row for a moment and the blue box appears. Rest on a closed group (or a layer's list of objects) for about a second and a half and it opens, so you can drop the row in among what it holds. Just under an open group's title is its first row. Below the last row of an open group, move the pointer left to drop at the group'"
},
{
"p": "Layers",
"h": "Working with several at once",
"u": "layers.html#working-with-several-at-once",
"t": "Ctrl+click adds a layer or object to the pick, or takes it out. Shift+click picks every row between the last click and this one. Ctrl+A picks every layer in the list, Esc lets go. Drag any picked row and they all move together, in the same order. Drop on the middle of a group to put them inside it. The eye, the lock, Copy, Duplicate, Delete and the moves all work on every picked layer. Keys while the panel is in use: Alt+Up / Alt+Down move, Alt+Right into the group above, Alt+Left out of its group, Ctrl+G group the picked layers, Ctrl+Shift+G ungroup, Ctrl+D duplicate, Ctrl+C / Ctrl+V copy and"
},
{
"p": "Layers",
"h": "Kinds of layer",
"u": "layers.html#kinds-of-layer",
"t": "KindWhat it is for LayerObjects: furniture, props, trees, decals, walls, lights and labels. GroupA folder of layers (the new map's Objects group holds Props and Furniture). Hide, lock or fade the whole group at once. GroundOne painted texture (grass, dirt, flagstones). Stack several and paint where each shows. WaterPainted water with depth, flow around rocks, foam and ripples. RoofPainted roof cover that keeps the sun and rain off, even while hidden. (For drawn roofs with slopes, use the Roofs tool.) VoidThe darkness around a cave. What it covers fades into nothing, and the open area is cave f"
},
{
"p": "Layers",
"h": "Order matters",
"u": "layers.html#order",
"t": "Layers draw from the bottom of the list up. Three things follow from that: What covers what. Canopy over Walls hides the wall tops under the trees. What a lamp lights. A lamp lights its own layer and every layer under it, never the layers above it. Details in Light and layer order. Where mist and rain sit. Mist at the top of the list drifts over everything; low in the list it shows only where the ground is cleared."
},
{
"p": "Layers",
"h": "Opacity and blend modes",
"u": "layers.html#opacity-and-blend-modes",
"t": "Object, group, ground, roof and mist layers, and most objects, have an opacity and a blend mode (Multiply, Screen, Overlay and nine more) in Properties. Water, void and rain layers have no blend; cliffs, waterfalls, spills, fire and buildings have none either, and drawn roofs offer Normal, Multiply, Add and Subtract (see Roof blend). Every layer panel ends with the same Layer block: name, opacity, blend, tint, lit by the sun, scenes and mask. A half-transparent group fades as one picture, so the things inside it do not show through each other. Ground layers take a blend mode too, on the layer "
},
{
"p": "Layers",
"h": "Layer masks",
"u": "layers.html#masks",
"t": "A mask hides part of an object layer or a group without deleting anything, like a layer mask in Photoshop: half a statue buried in sand, a prop tucked under a cave wall, a rug cut off at a doorway, trees fading out at the map edge. White on the mask shows, black hides, grey is see-through."
},
{
"p": "Layers",
"h": "Adding a mask",
"u": "layers.html#adding-a-mask",
"t": "Pick the layer or group and click Mask at the bottom of the Layers panel (next to New group). The mask starts showing everything and the Paint tool opens on it. Or right-click the layer > Add mask, or Properties > Mask > Add mask (starts with everything showing). To start with everything hidden, use the layer's right-click menu. Masks go on object layers and groups. Ground, water and void layers are already painted, so to mask them, put them in a group and mask the group."
},
{
"p": "Layers",
"h": "Masking single objects or a few together",
"u": "layers.html#masking-single-objects-or-a-few-together",
"t": "Right-click an object, a wall piece or a building > Add mask to this object (or select it and click Mask). It moves onto its own masked layer just above its old one, with the same settings and a linked mask that follows it. The mask starts as a copy of the old layer's mask, so nothing changes until you paint. Good for blending one wall into the wall behind it. Several selected: Add mask to these gives them one shared mask. Group into a layer puts them on one new layer without a mask; then click Mask (with nothing selected on the map) to mask the whole group. The moved pieces draw over the rest"
},
{
"p": "Layers",
"h": "The thumbnails",
"u": "layers.html#the-thumbnails",
"t": "A masked layer shows two thumbnails on its row with a chain between them, as in Photoshop: Layer thumbnail: click it to work on the layer's objects (move, place, select). Chain: gold means Linked. Click it to link or unlink. Mask thumbnail: a small black and white picture of the mask. Click it to paint the mask. A gold frame shows which one you are working on. Alt+click the mask thumbnail to see the mask in black and white over the map. Shift+click turns the mask off and on (an off mask shows a red cross). Drag the mask thumbnail onto another layer or group to move the mask there. Hold Ctrl as"
},
{
"p": "Layers",
"h": "Painting the mask",
"u": "layers.html#painting-the-mask",
"t": "While you paint a mask, the map shows red wherever the mask hides, so you can see exactly what is cut. Left-drag shows, right-drag hides. Soft brushes give soft edges; a hard brush gives a clean cut. The Paint panel adds Show all, Hide all, Invert, Black and white (or back to the red overlay) and Back to the layer."
},
{
"p": "Layers",
"h": "How masks behave",
"u": "layers.html#how-masks-behave",
"t": "Linked (on by default): move, turn or scale everything on the layer together and the mask goes with it. Moving only some things leaves the mask where it is. On a group, select the group to move all of it with its mask. Unlink to move things under a mask that stays put. Masks stack: a mask on a group and masks on layers inside it all apply. Hidden parts cast no sun shadow, block no lamp light (props, walls and buildings) and make no shore in water, so a half-buried rock casts half a shadow and a buried stretch of wall lets lamp light through. Masks work on layers with a blend mode (Multiply, Sc"
},
{
"p": "Layers",
"h": "Per-layer switches",
"u": "layers.html#per-layer-switches",
"t": "Pick a layer and Properties shows its switches: Lit by the sun and Casts sun shadows. Layers named Paths, Floor, Decals, Rug, Water, Ground or Light start with Casts sun shadows off (the box says so): what is on them lies flat. Tick it to make them cast. An object there with a Height or Lift is still shaded at that height. Affects water: off for trees over a stream, so their trunks make no ripples. A single object can differ from its layer: pick it, then set Affects water under Sun in Properties (Same as layer, Yes or No). It only shows when the map has water. Sailing: for a ship at sea. Pick "
},
{
"p": "Light and shadow",
"h": "Light and shadow",
"u": "lighting.html",
"t": "Daylight sets how bright the shadows are, the sun or moon throws shadows from everything with a height, and lamps light what is under them in the layer stack."
},
{
"p": "Light and shadow",
"h": "Scene darkness",
"u": "lighting.html#scene-darkness",
"t": "In the Lights tool (L), Day, Dusk, Night and Cave set the whole scene at once. Daylight is the light that reaches everywhere, shadows included. 100% means shadows are only as dark as the sun's extra light makes them. Ambient tint colours that light: blue for night, warm for a sunset. Daylight can go down to 0%: everything outside your lamps is black and the lamps keep their full colour (3D lighting). Evenly lit and Overall brightness light the whole map while you build. See Evenly lit and the work light. New in 0.9.25 Overall brightness, Overall contrast, Overall saturation and Colour tone (co"
},
{
"p": "Light and shadow",
"h": "The sun or moon",
"u": "lighting.html#the-sun-or-moon",
"t": "From is the direction it shines from, Elevation how high it is. A low sun throws long shadows: at 14 degrees a shadow is about four times as long as the thing is tall. Intensity and Color set its strength and colour. Shadow colour and Shadow depth set how dark and what colour every shadow is. Cast shadows turns sun shadows on for this map. Shadow fade and Fade over: long shadows are darkest at the foot of what casts them and lighten toward the tip, as in life. 0 gives even shadows. Soft edges: shadow edges blur the further they reach from the caster. 0 keeps them crisp. Lamp shadow fade and La"
},
{
"p": "Light and shadow",
"h": "Evenly lit and the work light New in 0.9.25",
"u": "lighting.html#evenly-lit",
"t": "Two sliders in the Lights tool help you see a dark map while you build. Evenly lit (just above Overall brightness) blends the whole map toward one flat, even light, to see its layout. Up the slider, the sun, its shadows and the contact shade fade away, caves light up and painted rock fades to a see-through tint. 100% is fully even. 0% is your lighting and mood exactly as you set them. Evenly lit is saved with the map and exports that way too. Set it back to 0% before the final export if you want the mood. Lamps still add their light on top, and Overall brightness still works. Overall brightnes"
},
{
"p": "Light and shadow",
"h": "Lamps",
"u": "lighting.html#lamps",
"t": "Pick a preset under New light (torch, candle, campfire, brazier, magic, spotlight, floodlight, window, fireplace, moonlight) and click the map. Each preset has a sensible height: a candle 3 ft, a torch 7 ft. Drag a lamp to move it; drag its handles for reach, falloff, aim and width. Lamps cast shadows from walls and from every prop's outline. A lamp above a crate is not blocked by it. A lamp with Shadows off is a clean area light: only walls and buildings stop it. Tick Through walls as well and nothing stops it, for an overall fill light. Stays on its level: the light reaches only the ground i"
},
{
"p": "Light and shadow",
"h": "How high does its light sit? New in 0.9.27",
"u": "lighting.html#light-height",
"t": "A light's height decides how long its shadows are. An object that gives light now tells you where that light really sits, in amber, under Lamp or Glow in Properties. With Make lamp, change the object's Height or Lift to move the light. A glow that casts light follows the art's height in the library. Height and Lift do not move it, so for a hanging lantern use Make lamp. Under a roof a light stays 1 ft below it, and the note says so. Try itGive a signpost Make lamp and read the note. Raise Lift by 6 ft and watch the shadows round it shorten."
},
{
"p": "Light and shadow",
"h": "Maps with many lamps New in 0.9.27",
"u": "lighting.html#many-lamps",
"t": "On maps with about 40 lamps or more, some used to lose their shadows and shine through walls. At normal Render quality every lamp keeps them now. A busy night map can look darker where light was coming through a wall: add a lamp there if you miss it."
},
{
"p": "Light and shadow",
"h": "3D lighting",
"u": "lighting.html#light-3d",
"t": "Lamps and the sun are lit and shadowed by a hidden 3D copy of the map: walls are solid with real door and window holes, props stand at their real height and lift, cliffs and terrain have their real slopes. Shadows soften as they widen, buildings with roofs only let the sun in through their doors and windows, and exports carry the same look. Render quality (top bar, and Settings > Speed), 10% to 100%: low settings give chunkier, softer shadows and much faster lighting while you work. Exports always render at full quality. 3D lighting in the Lights tool, under Master light (sun or moon), turns i"
},
{
"p": "Light and shadow",
"h": "Light rays New in 0.9.25",
"u": "lighting.html#light-rays",
"t": "Tools > Specialized > Light rays paints shafts of light with drifting dust: light through a gap in the trees, a broken roof or a high window. They fall at the sun's angle and work with the sun off. They need 3D lighting. See Light rays."
},
{
"p": "Light and shadow",
"h": "Light and layer order",
"u": "lighting.html#layer-order",
"t": "With 3D lighting, height decides what a lamp lights inside a room: a lamp on a table lights the floor, a chandelier lights the table. Layer order still keeps lamps under roofs and high mist: those stay unlit by lamps under them. With classic 2D lighting a lamp lights its own layer and every layer under it, never the layers above it. In this stack the lamps sit under the roofs, so the roof tops stay dark while the floor and furniture are lit. Drag the Lights layer above Roofs and the lamps light the roofs too. Bounce light (light spilling off lit surfaces) follows the top lamp: layers above eve"
},
{
"p": "Light and shadow",
"h": "Contact shade and bounce light",
"u": "lighting.html#contact-shade-and-bounce-light",
"t": "Ambient occlusion (contact shade) darkens where things meet the ground and in tight corners. Strength and Reach in the Lights panel. Bounce light lifts shadows next to a lamp's pool or a sunlit wall and tints them with its colour."
},
{
"p": "Light and shadow",
"h": "Props in the scene New in 0.9.27",
"u": "lighting.html#props-in-scene",
"t": "Lights > Props in the scene settles props into the ground so they stop looking pasted on. Each has its own slider; 0 turns it off. Ground colour: props take on a little of the ground colour round them. Edge wrap: the colour behind a prop bleeds over its outline. Ground at the foot: the ground at a prop's foot is disturbed (or drifted, with a cover). Soften props: props are softened to the ground's sharpness. Grain: a fine grain over the whole map."
},
{
"p": "Light and shadow",
"h": "Environment effects: snow, frost, dust, wet, moss New in 0.9.27",
"u": "lighting.html#environment-effects",
"t": "Pick the scene's weather once, then say where it lands. With nothing set, the map stays clean. Pick the cover. Lights > Props in the scene > Cover: Snow, Frost, Dust, Wet or Moss. Cover amount is its strength. Give it a place. Properties > Environment > Effects on a layer or a layer folder sets how much it gets (a slider). A folder passes it to everything inside: ground paint, paths, cliffs, props and folders within it, until a layer sets its own. Buildings: Build > Floor effects. Left unset, rooms open to the sky get full cover and roofed rooms none, which is right for most maps. One prop or "
},
{
"p": "Light and shadow",
"h": "Speed switches",
"u": "lighting.html#speed-switches",
"t": "The row of switches at the top right of the window turns heavy effects off while you work: sun shadows, lamp shadows, contact shade, animation, draft detail and the void, then the render scale. A lit switch is on. No sun shadows?Check the first switch (the sun). When it is off, no sun shadows show in the editor, even with Cast shadows ticked. The Lights panel says so and has a Show sun shadows button. Exports always have every effect. View > Fast editing turns all of them off and drops the render scale to 50%. View > Full quality turns them back on. The switches are saved on your computer, not"
},
{
"p": "The menus",
"h": "The menus",
"u": "menus.html",
"t": "Every menu, entry by entry, with a picture of each and the windows they open. You rarely need more than Save, Undo and Export; the rest is here for when you do."
},
{
"p": "The menus",
"h": "File",
"u": "menus.html#file",
"t": "EntryWhat it does and when to use it New map...Name, size and grid for a new map. Ctrl+N Open...Any .anvilmap file. Ctrl+O SaveSaves, and keeps the version before as a .bak file beside it. Ctrl+S Save as...A copy under another name. Good before a big change. On a map with levels it offers to copy the whole set. Ctrl+Shift+S Export...Pictures and virtual tabletop files. See Exporting for play. Ctrl+E Package map with its assets...One folder with the map and all the art it uses, to move to another computer or send to a friend who has Ink Hammer. Modules...Turn art packs and tool plugins on and o"
},
{
"p": "The menus",
"h": "The Modules window",
"u": "menus.html#modules",
"t": "Art packs and plugins you own, each with a tick. Untick one to switch it off: maps keep working, only its tool or art is hidden. Install module file... adds one you downloaded."
},
{
"p": "The menus",
"h": "Edit",
"u": "menus.html#edit",
"t": "EntryWhat it does and when to use it UndoBack one step. Each stroke, move or setting is one step. Ctrl+Z RedoForward again. Ctrl+Y CutCtrl+X CopyWorks between maps: copy, open another map, paste. Ctrl+C PasteCtrl+V DuplicateA copy beside the original. Ctrl+D Copy settingsCopies how a thing looks (size, tint, light colour), not the thing. Ctrl+Shift+C Paste settingsPuts that look on others of the same kind. Ctrl+Shift+V DeleteDel Select allCtrl+A Try itGet one torch exactly right. Click it, Copy settings, box-select the other torches, Paste settings. They all match."
},
{
"p": "The menus",
"h": "View",
"u": "menus.html#view",
"t": "EntryWhat it does and when to use it Fit mapThe whole map in the window. F1 GridShows or hides the grid lines. Snap to gridThings you place or move jump to the grid. Off to start with; hold Alt to ignore it. Show shadow shapes (3D)Draws the 3D shape each object uses for its shadow. Use it when a shadow looks wrong. Size referencesPuts a figure on the map (a person, a horse...) to judge size by. They are never exported. Remove all size references clears them. Fast editing (effects off, 50% render)For big maps or slow computers. Exports are not affected. Full qualityTurns everything back on. Try"
},
{
"p": "The menus",
"h": "Window",
"u": "menus.html#window",
"t": "Ticks show or hide each panel: Tools, Tool options, Tool bar, Layers, Properties, Assets and 3D view. Put floating panels back docks any panel you pulled out over the map.Reset layout puts everything back where it started, sizes too. How to move and dock panels: Panels.Try itLost a panel? Window > Reset layout brings back every one."
},
{
"p": "The menus",
"h": "Tools",
"u": "menus.html#tools-menu",
"t": "EntryWhat it does and when to use it Local API for ClaudeLets the Claude desktop app work in Ink Hammer. Off unless you tick it. See Connect Claude. Brush settings...Brush shape, size and splatter. See below. Scenes...A new version of this map. See below. Map background...What shows where nothing is painted. See below. Prefab builder...A clean sheet to build a reusable group on. See Prefabs. Check map...Looks for mistakes. See below. Asset Manager...The whole art library. See Your art library. Ctrl+Shift+A Slice a sheet...Cuts one picture with many props on it into separate assets. New assets."
},
{
"p": "The menus",
"h": "Brush settings",
"u": "menus.html#brush",
"t": "One brush is shared by every painting tool. Size, Strength and Softness are also on the bar over the map; the rest is here. Rough edge breaks up the outline.Scatter, Size jitter and Dabs throw the paint about, like a splatter brush.Soft, Hard, Rough and Spray set the lot in one click. Image... uses your own picture as the brush.Try itFor mud at the edge of a road, click Spray and dab along the verge on a mud layer."
},
{
"p": "The menus",
"h": "Scenes",
"u": "menus.html#scenes",
"t": "Scenes are versions of one place: day and night, before and after the fire. Tools > Scenes... or the + beside the map's name makes the next one. A ticked layer is shared: change it in one scene and it changes in both.An unticked layer is copied, so each scene has its own.Night version sets night lighting and switches lamps on for you.Double-click a scene's tab to rename it; right-click to delete it.Try itYour tavern burns down in act two. Make a scene called Burnt, untick Furniture and Props, then swap the tables for wreckage and paint a fire. The first scene stays tidy."
},
{
"p": "The menus",
"h": "Map background",
"u": "menus.html#background",
"t": "The background sits under everything. It shows wherever no ground is painted, and through void layers. Colour sets a flat colour.From assets... or From a file... uses a picture. It is copied beside the map, so it travels with it.Darken pushes it back so the map stands out.Try itFor a tower top, use a picture of a town far below as the background and paint only the roof."
},
{
"p": "The menus",
"h": "Check map",
"u": "menus.html#check",
"t": "Lists things that are easy to miss: missing art, props off the edge, two copies on top of each other, lamps that throw a hard wedge of shadow, empty layers. Click a line to jump to it. It never changes anything. Empty layers in this list are harmless: a new map starts with several."
},
{
"p": "The menus",
"h": "Plugins",
"u": "menus.html#plugins",
"t": "The same tools as Tools > Specialized, grouped by the plugin that adds them. Plugins you install yourself show up here too. Modules and plugins... opens the Modules window."
},
{
"p": "The menus",
"h": "Help",
"u": "menus.html#help",
"t": "EntryWhat it does and when to use it Help topics...This guide in a window inside Ink Hammer, opened at the tool you are using. Shift+F1 User guide (in your browser)The copy that came with your version. The newest is at help.inkhammer.com. Keyboard shortcutsA short list. The full one is here. Connect Claude (MCP)...A reminder of the setup steps. Report a bug...A short form with an optional picture. Your version and graphics card are added for you. Register Ink Hammer...For copies bought on Payhip or itch.io. Optional. The Steam version does not have it. License agreement...What you may do with "
},
{
"p": "The menus",
"h": "Settings",
"u": "menus.html#settings",
"t": "File > Settings..., Ctrl+, or the gear at the top right. Map size, grid lines and Levels are saved with the open map. The rest is kept on your computer."
},
{
"p": "The menus",
"h": "Map",
"u": "menus.html#settings-map",
"t": "Name, feet per square and size. To make a map bigger, set the new Width (squares) and Height (squares), choose which side grows under Where, and click Change map size. Undo works on it."
},
{
"p": "The menus",
"h": "Grid and snapping",
"u": "menus.html#settings-grid",
"t": "Square or hex, how strong the lines are and their colour, and what things snap to."
},
{
"p": "The menus",
"h": "Interface",
"u": "menus.html#settings-interface",
"t": "Show tool names under icons puts words under the tool buttons, a help while you learn. Show tips in Tool Options prints how-to notes in the panel. Usage stats are off unless you turn them on."
},
{
"p": "The menus",
"h": "Files",
"u": "menus.html#settings-files",
"t": "Where your maps, exports and imported art are kept. Choose folder... moves it, for example to a drive that is backed up. New in 0.9.27"
},
{
"p": "The menus",
"h": "Speed",
"u": "menus.html#settings-speed",
"t": "The same switches as the top bar, with words, plus helpers for big maps such as Rest when idle. None of them change your exports."
},
{
"p": "The menus",
"h": "Levels",
"u": "menus.html#settings-levels",
"t": "How the floor below shows through this one: blur, haze, scale and shift, or a picture of your own instead. See Levels."
},
{
"p": "Keyboard shortcuts",
"h": "Keyboard shortcuts",
"u": "shortcuts.html",
"t": "Type to filter the list. Hovering any tool or button in Ink Hammer also shows its shortcut. KeysWhat it does VSelect tool BPaint tool PPen tool (paths, walls, cliffs, stairs) THeight tool (terrain) UBuild tool (rooms and buildings) LLights tool WWalls tool (walls, doors, windows) NLabels tool GGrid tool (turn and resize the snap grid) EscCancel what you are doing, then back to Select Ctrl+ZUndo Ctrl+Y or Ctrl+Shift+ZRedo Ctrl+NNew map Ctrl+OOpen a map Ctrl+SSave Ctrl+Shift+SSave as Ctrl+EExport Ctrl+,Settings Ctrl+QQuit Ctrl+C / X / VCopy, cut, paste (works between maps) Ctrl+Shift+C / VCopy a"
},
{
"p": "Keyboard shortcuts",
"h": "In the Layers panel",
"u": "shortcuts.html#layers-panel",
"t": "These work while the Layers panel is in use and a layer (not an object) is picked. KeyWhat it does Ctrl+clickAdd a layer or object to the pick, or take it out Shift+clickPick every row between the last click and this one Ctrl+A / EscPick every layer / let go of the pick Alt+Up / DownMove the picked layers up or down Alt+Right / LeftInto the group above / out of its group Ctrl+G / Ctrl+Shift+GGroup the picked layers / ungroup Ctrl+DDuplicate the picked layers Ctrl+C / VCopy the picked layers / paste them above the current one F2Rename DelDelete the picked layers"
},
{
"p": "Specialized tools",
"h": "Specialized tools",
"u": "specialized.html",
"t": "Caves, fire, weather, the sea, rocks and builders. What each one is for, how to use it, and something to try. These live in Tools > Specialized so they do not crowd the tool rail. Most are built-in plugins: File > Modules... switches each one off or on. Switching one off only hides the tool. Maps that use it still look the same. I want...Use A cave or mineCave system Something burningFire, Fire builder Bad weatherWeather, Fog SunbeamsLight rays A beach or the open seaOcean & coast, Wave direction A waterfallWaterfall Rocky groundRocks & outcrops Lots of small things, quicklyScatter brush A tre"
},
{
"p": "Specialized tools",
"h": "Cave system",
"u": "specialized.html#cave",
"t": "Paint where people can walk. The walls, the rock and the darkness are made around it. Where: Tools > Specialized > Cave system... Click New cave floor, then Paint the floor, and paint the chambers and tunnels.Pick Walls: Rough cave, Worked stone or Earth wall.Click Generate cave system.It will be dark. That is right: add lamps every two or three squares. Sun holes, carving into an outcrop and reshaping walls: Caves and light rays. New in 0.9.25 Try itPaint one big chamber and two thin tunnels off opposite sides of the map. Leave an unpainted island in the chamber and it becomes a pillar to hid"
},
{
"p": "Specialized tools",
"h": "Fire",
"u": "specialized.html#fire",
"t": "Flames, smoke, sparks and flickering light, painted where it burns. Where: Tools > Specialized > Fire, or Paint fire... in the Paint tool Pick a look in the panel: Burnt out, Embers, Campfire, Blaze or Inferno.Drag on the map. Each stroke is one fire; [ and ] change the width.Click a fire with Select to change its look, smoke and light in Properties. For a fire along an exact line, draw it with the Pen and pick Fire. Try itDrag a Blaze along one wall of a barn, then a short Embers stroke where it started."
},
{
"p": "Specialized tools",
"h": "Fire builder",
"u": "specialized.html#fire-builder",
"t": "Makes your own fire look and saves it by name beside the built-in ones. Where: Tools > Specialized > Fire builder..., or the button in the Fire panel Open the look closest to what you want.Move the sliders; the picture at the top changes as you go. + adds flame pictures of your own.Type a new name and click Save. Use for new fires makes the Fire tool paint with it. Reset to factory brings back a built-in look you saved over.Try itOpen Blaze, set Flame colour to green and save it as Witchfire."
},
{
"p": "Specialized tools",
"h": "Weather New in 0.9.27",
"u": "specialized.html#weather",
"t": "Rain, snow, ash, embers, leaves, blowing sand or drifting dust, over the whole map or part of it. Up to 0.9.26 this tool is called Rain... and makes rain only. Where: Tools > Specialized > Weather... Choose what falls from the list at the top left.Click a look. Snow has Light snow, Snowfall and Blizzard; rain runs from Drizzle to Thunderstorm.Set Amount, Direction and Speed. Settled is how much snow, ash or sand lies on the ground. For rain, set Puddles.Under Where choose the whole map or only where you paint.Click Apply. Open the window again to change the weather you have. Rain Snow Ash Embe"
},
{
"p": "Specialized tools",
"h": "Fog",
"u": "specialized.html#fog",
"t": "Fog, smoke, magic mist and poison gas that flow round walls and rocks and pool in hollows. Where: Tools > Specialized > Fog Under Gives off pick Fog, Smoke, Magic mist or Poison gas.Pick a Type: it pours out of the point, or covers its reach.Click the map to drop an emitter, or drag out its reach. The fog follows a moment later.Fog settings opens its flow and look in Properties, where it can also roll in from a map edge, rise off water or seep from cave walls. Try itDrop one Poison gas emitter in a doorway at the top of some stairs. It sinks to the low ground and stays there."
},
{
"p": "Specialized tools",
"h": "Light rays",
"u": "specialized.html#light-rays",
"t": "Shafts of light with drifting dust, coming down through a gap overhead. The sun can be off. Where: Tools > Specialized > Light rays Open it. You get a Light rays layer and the Paint brush.Dab small soft spots where the light comes in.In Properties set Height (ft), Beam strength and Beam colour. While the layer is picked, the painted spots show in yellow so you can see them. More in Light rays. New in 0.9.25 Try itThree small dabs over a ruined chapel's altar, with Beam colour a pale blue. Instant moonlight."
},
{
"p": "Specialized tools",
"h": "Ocean & coast",
"u": "specialized.html#ocean",
"t": "A sea, its beach and its seabed along one side of the map, in one go. Where: Tools > Specialized > Ocean & coast... Choose the Sea look, the Sea side and the Beach texture.Set How much is sea and Wavy coast. New coast shape rolls a different shoreline.Click Apply. Surf, swell and foam are then in the water layer's Properties. To restyle a sea you already have, open it again and choose that under Do. See The sea. Try itSet How much is sea to 0.6 and Beach (squares) to 3 for a landing fight, with room for boats and a beach to run up."
},
{
"p": "Specialized tools",
"h": "Wave direction",
"u": "specialized.html#waves",
"t": "Where: Tools > Specialized > Wave direction. Turns the waves of a sea you already have. The pink arrows show which way they roll (they never export). Pick the sea under Water if the map has more than one.Drag on the map in the direction the waves should go, or set Toward (deg).Turn the current with it turns the drift as well. Try itDrag from the open sea toward the harbour mouth, so the waves come straight at the players' boat."
},
{
"p": "Specialized tools",
"h": "Waterfall",
"u": "specialized.html#waterfall",
"t": "A fall between two levels of water, with a pool, spray and mist. Where: Tools > Specialized > Waterfall Paint the water above and below first.Click the lip where the water tips over, then click where it lands. More clicks bend it.Double-click, Enter or right-click to finish. Backspace takes back a point.Set foam, speed, spray and mist in Properties. If your water already runs over a cliff, Generate waterfalls in the water layer's Properties makes the falls for you. See Waterfalls. Try itPut a boulder in the fall. The water slides over it and foams round its dry top."
},
{
"p": "Specialized tools",
"h": "Rocks & outcrops",
"u": "specialized.html#rocks",
"t": "Rocky high ground and holes without drawing cliffs by hand. Where: Tools > Specialized > Rocks & outcrops Under Make pick an outcrop, a rock pit, a ridge or a boulder field.Pick a Look, then set the size, Height (ft) and Roughness.Click the map to place it. Drag for a ridge.Each one is an ordinary cliff now: select it to reshape it. More about cliffs and their looks: Cliffs, dunes and hills. Try itPlace one large outcrop and two small ones in an empty field. That is cover, high ground and a flank, in three clicks."
},
{
"p": "Specialized tools",
"h": "Scatter brush",
"u": "specialized.html#scatter",
"t": "Paints props instead of colour. For everything there is a lot of. Where: Tools > Specialized > Scatter brush Pick a brush: Rubble, Grass tufts, Reeds (bank), Lily pads or Leaves.Drag to paint. One stroke is one undo step.Shift+drag removes that brush's props under the circle.Each dab sets how many and how far apart. Each item sets the range of sizes and turns. Try itPlace four different mushrooms by hand, select them, click New from selection and name it. Now you have a mushroom brush for every map."
},
{
"p": "Specialized tools",
"h": "Tree Composer",
"u": "specialized.html#trees",
"t": "Designs trees, bushes, stumps and fallen logs, seen from above and with a real 3D shape for their shadows. The finished picture is top left. The other views show the shape its shadow comes from.Where: Tools > Specialized > Tree Composer Pick a Shape, then Leaves and Bark.Click Randomise until one is close, then move the sliders.Click Save to My Trees. It goes into My Trees and shows up in the Assets panel. Try itSave three versions of the same tree with different seeds. A wood made of three trees looks natural; a wood made of one looks stamped."
},
{
"p": "Specialized tools",
"h": "Wall and path builder",
"u": "specialized.html#wall-path-builder",
"t": "Makes a wall or path style from pictures of its pieces: straights that repeat, corners and end caps. Where: Tools > Specialized > Wall and path builder..., or the button under the styles in the Walls and Pen tools Pick a style to change under Style, or start a new one and name it.Add wall or path pieces with +. Two or three different ones stop it looking repeated.Add corner pieces and caps if you have them.Drag the gold box to trim a piece. The preview shows the join.Save, then Use for walls or Use for paths.Try itOpen a stone wall, click Save as new, swap one straight piece for a cracked one."
},
{
"p": "Specialized tools",
"h": "Path builder (laid pieces)",
"u": "specialized.html#path-builder",
"t": "Makes a path by laying props side by side: planks, stepping stones, a rope with knots, a fence with posts. The strip at the top is what repeats. The box under it shows it on a corner, a curve or a circle.Where: Tools > Specialized > Path builder (laid pieces)... Click a prop in the Assets panel, then + Picked asset. Or lay some out on the map, select them and click + Selected props.Arrange them inside the gold strip.Set Post every (sq) if it needs posts.Save, then Draw with it. Try itFour planks, each turned a degree or two and one a little short, make a better walkway than one perfect plank r"
},
{
"p": "Specialized tools",
"h": "Generate VTT walls from void",
"u": "specialized.html#vtt-walls",
"t": "Sight walls along the edge of the dark, so a cave can block sight in a virtual tabletop. The VTT file is an extra. Where: Tools > Specialized > Generate VTT walls from void... You need a void layer. A generated cave has one already (Cave rock).Open the tool. The pink line on the map is what you will get.Raise Offset (px) a little to let players see the face of the rock.Click Generate walls. Run it again after you change the cave; it replaces the old ones. Try itTurn on Walls view in the top bar afterwards and follow the line round. A gap is easier to fix now than on game night."
},
{
"p": "The tools",
"h": "The tools",
"u": "tools.html",
"t": "The tool rail on the left, in the order you usually build a map. Each tool below says what it is for, how to use it, and gives you something small to try. Click any picture to see it full size."
},
{
"p": "The tools",
"h": "Select",
"u": "tools.html#select",
"t": "Click, move, scale and turn anything on the map. This is where you end up after placing something, and Esc always brings you back here. Click a thing on the map. A blue box shows what you have.Drag it to move, drag a corner to size it, drag just outside a corner to turn it.Change the rest in Properties on the right. Drag a corner to scale, just outside a corner to turn. Arrow keys nudge (Shift moves further). Drag on empty map to box-select: the box picks everything it touches, by its real shape (part of a road or a wall is enough). Ctrl+drag drags out a copy. Right-click for the object menu: "
},
{
"p": "The tools",
"h": "Paint",
"u": "tools.html#paint",
"t": "Paints ground textures, water, roofs and the void (the darkness around a cave) onto the current layer. Pick a ground, water or void layer in Layers first; the panel changes with the layer kind. Click a layer button under Add a paint layer: ground, water, void, mist, roof or weather (rain up to 0.9.26).Pick a texture from the pictures.Left-drag to paint, right-drag to rub out. [ and ] change the brush size.Fill all covers the map in one go; Clear all empties the layer. Brush size, strength, softness and a rough edge that follows the texture (stones and tufts show first). Ctrl+drag on the map ch"
},
{
"p": "The tools",
"h": "Pen",
"u": "tools.html#pen",
"t": "Draw any line, then decide what it is: a path, bridge, wall, cliff, waterfall, fire, a line of assets, a floor or stairs. Pick what you are drawing on the bar over the map: a path, bridge, wall, cliff, waterfall, fire, assets, floor, stairs or VTT walls.Pick a style in the panel.Click along the map to add points. Double-click or Enter finishes. Click to add points. Double-click, Enter or right-click finishes; click the first point to close the shape. Hold Shift as you finish to draw another. Change what a line is (path, wall, cliff...) any time in Properties. Each point has its own width. Righ"
},
{
"p": "The tools",
"h": "Curves and handles",
"u": "tools.html#pen",
"t": "Click and drag while drawing to pull a point out into a curve. The yellow handle shows the curve's direction. Drag the square at the end of a yellow handle to turn the curve. The other side turns with it, so the line stays smooth. Hold Alt to break the point and move one side on its own, for a sharp twist. Handles snap back to a standard length (about a third of the way to the next point) when you let go. Hold Shift as you let go to keep the length you dragged. On a finished line, double-click it to edit, then click a point in Move points or Curve mode to see its handles. A sharp point shows f"
},
{
"p": "The tools",
"h": "Ropes, beams and garlands",
"u": "tools.html#pen",
"t": "A line that lies on something (a rope along a dock, a beam across a gap) gets Lift (ft) and Thickness (ft) in Properties > Height, in steps down to 0.05 ft. Set Lift to the height of what it lies on, so it takes the light up there instead of that thing's shadow. A Thickness above 0 makes it cast its own thin shadow (about 0.2 for a rope). Both work with 3D lighting."
},
{
"p": "The tools",
"h": "Cliffs, dunes and banks",
"u": "tools.html#pen",
"t": "Every cliff look with a picture, and the newer Breakup, Round top and Submerge settings: Cliffs, dunes and hills. Make a line a cliff in Properties. Close the shape for a plateau (or a pit with Inside is: Low ground). The line is the top edge; Face depth is how far the side reaches down. Look sets a whole style in one go: painted rock, grey slabs, sandstone, earth bank, mountain blocks, snowy rock, Sand dune and Earth slope. Sides: pick a rock face texture, or the Texture style for sand, earth or turf sides with no rock. Runs down the slope lays the texture along the drop; Slope shade darkens "
},
{
"p": "The tools",
"h": "Height",
"u": "tools.html#height",
"t": "Raise and lower the ground. Hills shade themselves, cliff tops get an ink line, and low ground is hazier, like a hand-drawn map. Pick a mode on the bar over the map.Set Amount (or Height for Level), then drag on the map.Turn on Show heights (colours and contour lines) to see what you have done. Modes: Level (paint to an exact height), Raise, Lower, Flatten (to the height where you start), Smooth and Cliff (terraces with sharp steps). Steep ground can show a cliff texture or a cliff set laid along every drop. Show heights draws the height map over the map; the status bar shows the height under "
},
{
"p": "The tools",
"h": "Place",
"u": "tools.html#place",
"t": "Places the art you picked in the Assets panel at the bottom of the window. Choose a folder or type in Search assets (names and tags both work). Click a picture, then click the map. You go back to Select with the object ready to move. Hold Shift while clicking the map to place several in a row. The Prefabs tab places ready-made groups the same way. Each asset knows its size in squares and its height in feet, so it lands at the right scale and casts the right shadow."
},
{
"p": "The tools",
"h": "Snap to walls New in 0.9.25",
"u": "tools.html#place",
"t": "With Snap to walls on (in the Place options, the Build options and as Wall snap in the top bar), a prop you place or drag near a wall inside a building turns its back to the wall and sits flush against it. Hold Alt to place it freely. All three switches are the same setting, and it is kept on your computer."
},
{
"p": "The tools",
"h": "New props tint New in 0.9.25",
"u": "tools.html#place",
"t": "New props start tinted cecece, a little darker than the art, so they sit in the scene instead of glaring against the ground. New props tint in the Place options changes it. White gives the art as painted. Props already on your maps keep their own tint. The Assets panel runs along the bottom of the window. Try itType bookcase, turn Snap to walls on and click near a wall inside a room. It turns its back to the wall by itself."
},
{
"p": "The tools",
"h": "Build",
"u": "tools.html#build",
"t": "Draw rooms; the walls, floors, ink lines and doors are made for you. Thick walls go outside, thin ones between rooms. Pick Room on the bar over the map (or press 2) and drag a rectangle.Drag another beside it. The wall between them is shared.Press 8 and click a wall to add a door, 9 for a window.Click a room in Select / move (1) to change its floor, walls and height."
},
{
"p": "The tools",
"h": "Templates and room kits",
"u": "tools.html#build",
"t": "Template and Add template drop in a ready-made Cottage, Inn, Tower, Barn, Longhouse or Chapel. Everything in it can be changed. Click a room and pick a Room kit: Bedroom, Kitchen, Tavern hall, Storeroom, Chapel, Study or Guard room. Furnish fills the room with real props, clear of the doors. Reroll tries another arrangement. While you build, the rest of the map dims so the building stands out. It goes back when you pick another tool. Touching buildings decides what happens when a new room touches another building: ask, join them or keep them separate."
},
{
"p": "The tools",
"h": "Rooms",
"u": "tools.html#build",
"t": "Draw a rectangle or click the corners of any shape. Draw inside a room to split it, beside it to add on. Round room: drag a box for a circle or oval with smooth curved walls (a tower, a well house, a hut). Right-click a room in the Build tool > Make round turns a room drawn as many short sides into a clean circle or oval. Doors and windows stay where they were. The bar over the map has the modes. Number keys pick the common ones: 1 select, 2 room, 3 room shape, 4 add to room, 5 cut away, 6 wall line, 7 remove corner, 8 door, 9 window, 0 archway. M merges the picked rooms. Merge joins the picke"
},
{
"p": "The tools",
"h": "Doors, windows and walls",
"u": "tools.html#build",
"t": "Doors have a hinge side, swing and open angle; windows have glass; archways leave a gap. What a door is in Foundry New in 0.9.27: click the door and set In a VTT to Door, Locked door, Secret door or See-through gate. Left on From its art, a portcullis is a see-through gate and a secret door is secret. It reaches Foundry through the setup macro. Right-click a wall > Delete this wall segment (corner to corner) opens that wall. It stays open when you drag the other walls or corners, and light and shadow pass through the whole gap. To put it back, click the gap and press Delete. Floors and walls w"
},
{
"p": "The tools",
"h": "Floors, colours and heights",
"u": "tools.html#build",
"t": "Pictures for the floor, the wall fill and the wall art are buttons: click one to open the picker, with a search box and Textures or Everything (any picture in your library, such as grass as a floor). The panel is split into Building, Floor and Walls. Colours: right-click a building > Tint colours its floors and walls; Floor > Colour colours the floor only, for the whole building or one room (select it). Pick a room for Raised floor (a quarterdeck, a stage, a dais) and Wall height (a ship's rail at 3 ft, a cabin at 8 ft). Props, lamps and stairs on a raised floor stand that high and its edge ca"
},
{
"p": "The tools",
"h": "Stairs",
"u": "tools.html#build",
"t": "Stairs: Fade to runs the steps toward a colour along the flight, going up or down. Lower its alpha (transparency) and the steps fade out toward the far end; steps faded nearly out cast no shadow. Distort a flight (right-click > Distort...) to bend it: the steps, the well and their shadows follow the new shape. Edit > Copy settings on stairs copies their look (art, colour, fade) onto every flight you paste it on."
},
{
"p": "The tools",
"h": "The whole building",
"u": "tools.html#build",
"t": "Move, turn, flip or scale a whole building and the walls keep their thickness. Turning or sizing it turns and sizes the floor picture with it (a flip leaves the floor picture as it was). Add a roof covers the building with a roof you can then shape in the Roofs tool. A ship at sea: pick the building and tick Under way under Sailing in Properties (shown when the map has water). The water draws a bow wave, a foam line along the hull, a V of waves behind it and churned water astern. Drag the blue arrow to turn the heading; V lines sets how far the two white lines of the V run back from the bow. S"
},
{
"p": "The tools",
"h": "Roofs",
"u": "tools.html#roofs",
"t": "Draw roofs and shape them: hip, gable, shed, flat, cone, dome and barrel. Click Add a roof on a building, or drag one out with Shapes.Pick the Shape and Pitch and a texture.Drag the yellow lines in Edit lines to change it. Shapes: drag out a rectangle, round, octagon, L, T, U or cross. Hold Shift to add to a roof, Alt to cut from it. Edit lines: drag the ridge, hips and corners; double-click a line to add a point and bend it; drag two points together to join them. Right-click an end to make it a gable or a hip. Draw line: draw a line across a roof to split a slope. Faces: give any slope its ow"
},
{
"p": "The tools",
"h": "Lights",
"u": "tools.html#lights",
"t": "Set the daylight and the sun, and place lamps. Click Day, Dusk, Night or Cave to set the mood.Pick a lamp under New light and click the map.Drag its ring to change how far it reaches. Scene darkness: Day, Dusk, Night, Cave. Daylight is how bright the shadows are. Master light: the sun or moon, where it comes from, how high, how strong, and whether it casts shadows. New light: torch, candle, campfire, brazier, magic, spotlight, floodlight, window, fireplace, moonlight. Click a preset, then click the map. Drag a lamp's handles to change its reach, falloff, aim and width. More in Light and shadow"
},
{
"p": "The tools",
"h": "Walls",
"u": "tools.html#walls",
"t": "Draw single walls (outside the Build tool), and add doors, windows and openings to any wall. Pick a style and set the Thickness (px).Draw walls: click along the map, double-click to finish. Draw a room: drag a rectangle.Add doors and windows: pick one and click a wall. Every wall style with a picture, Lift, Flip and roof blend: Walls and buildings. A wall can be 0 ft tall (Properties > Height): a textured line on the map. It casts no shadow, lets light through and is left out of VTT walls. Walls edit like Pen lines: points, widths, curves. Doors and windows snap to a wall, cut their own openin"
},
{
"p": "The tools",
"h": "Labels",
"u": "tools.html#labels",
"t": "Notes for the game master (a trap, a monster, stairs down) that sit over everything and are never lit. Click the map and type.Drag a dot on the edge of the box to pull out an arrow.Drag the box where it does not cover anything. Click to add a label, double-click to type in it. Ctrl+B, I and U for bold, italic and underline. Pull arrows out of the box edge and aim them. Drop a tip back on the box to remove it. Show in exports decides whether a label goes into exported pictures. Export can also write a DM copy and a clean player copy. Try itLabel the trap your players have not found and pull an "
},
{
"p": "The tools",
"h": "Grid",
"u": "tools.html#grid",
"t": "Turns and resizes the snap guide, so you can line things up with a building drawn at an angle. The map's own grid never moves, so exports and virtual tabletops stay aligned. Square, pointy hex and flat hex grids. Snap to corners, centres or edge middles. Hold Alt while placing to ignore the snap. Grid line colour and strength are in File > Settings. Set Turn to the angle of your building, or click one of the angle buttons.Set Size if you want finer steps: 1/2 or 1/4.Turn on Snap in the top bar and place things.Line up with the map puts it back. Try itYour ship is drawn at 15 degrees. Click 15,"
},
{
"p": "The tools",
"h": "Specialized tools",
"u": "tools.html#specialized-tools",
"t": "Caves, fire, weather, fog, light rays, the sea, waterfalls, rocks, the Scatter brush, the Tree Composer and the builders live in Tools > Specialized. Each has a picture, steps and an example on its own page: Specialized tools. For importing art, slicing sheets and making prefabs, see Your art library."
},
{
"p": "Troubleshooting",
"h": "Troubleshooting",
"u": "troubleshooting.html",
"t": "The usual problems and their fixes. Click a question to open it."
},
{
"p": "Troubleshooting",
"h": "Lighting",
"u": "troubleshooting.html#lighting",
"t": "I don't see any sun shadows The sun switch at the top right (the first of the speed switches) may be off. The Lights panel says so and has a Show sun shadows button. See Speed switches. In the Lights tool, check On and Cast shadows under Master light. With Daylight at 100% shadows are faint. Lower it, or raise Shadow depth. The object needs a height: props use Height (ft), and the layer needs Casts sun shadows. A lamp does not light something With 3D lighting (the default) a lamp lights by height: check the lamp's Height and whether a wall, roof or tall prop is between them. With classic 2D li"
},
{
"p": "Troubleshooting",
"h": "Speed",
"u": "troubleshooting.html#speed",
"t": "The editor feels slow View > Fast editing turns heavy effects off and draws at 50%. View > Full quality puts them back. Or turn single speed switches off at the top right: animation and contact shade cost the most on big maps. Lower the render scale (the % box at the top right). The map looks softer; exports are not affected. Lower Render quality (the slider beside it). Shadows get chunkier and lighting gets much faster. The status bar shows frames per second and how long the map takes to draw, so you can see what helped. The map looks soft or blurry The render scale (top right) is below 100%,"
},
{
"p": "Troubleshooting",
"h": "Files",
"u": "troubleshooting.html#files",
"t": "Ink Hammer closed and I lost my work Start Ink Hammer again. If there is an autosaved copy newer than your file, it asks Recover unsaved work. Click Recover, then save. Ink Hammer autosaves every 2 minutes. Your last saved version is also kept beside the map as a .bak file. Art is missing when I open a map on another computer Package the map on the first computer with File > Package map with its assets, then open the packaged copy. Windows won't start Ink Hammer.exe On the Windows protected your PC screen click More info, then Run anyway. The beta is not code-signed yet."
},
{
"p": "Troubleshooting",
"h": "Claude",
"u": "troubleshooting.html#claude",
"t": "Claude can't reach Ink Hammer See Connect Claude: if it does not work."
},
{
"p": "Troubleshooting",
"h": "Reporting a bug",
"u": "troubleshooting.html#reporting-a-bug",
"t": "Help > Report a bug... opens a short form: the area, what happened, the steps, how to reach you and an optional picture. Your Ink Hammer version, Windows version and graphics card are added for you. Send sends it; Copy instead copies it all: paste it into #bug-reports on the Anvil N Ink Discord if sending does not work."
},
{
"p": "Walls and buildings",
"h": "Walls and buildings",
"u": "walls.html",
"t": "Single walls, fences and hedges come from the Walls tool or any Pen line. Whole buildings with rooms, doors and roofs come from the Build and Roofs tools. This page shows the wall styles and the newer ways to shape them."
},
{
"p": "Walls and buildings",
"h": "Drawing walls",
"u": "walls.html#walls",
"t": "Walls tool (W): click to add points, double-click or Enter to finish. Walls edit like Pen lines: points, widths, curves. Pick a style in the tool panel or in Properties. Height (ft) sets how tall it is for shadows and lighting; a 0 ft wall is a textured line that casts no shadow. Doors and windows snap to a wall, cut their own opening and slide along it. Wall kinds: normal, invisible (for the virtual tabletop only) and Blocks sight only (called terrain up to 0.9.26). Walls view in the top bar shows what a virtual tabletop gets."
},
{
"p": "Walls and buildings",
"h": "Walls players can see over New in 0.9.27",
"u": "walls.html#see-over",
"t": "A fence, a railing or a low wall stops people walking through, but not looking across. A wall you can see: click it, and in Properties set In a VTT to Blocks movement only (fence, railing). A line that is not in the picture, such as the edge of a balcony in your art: use Pen > VTT walls and set Blocks to Movement only (see over it). These walls need one extra step in Foundry, and other tabletops leave them out: see Finish the map in Foundry. Try itPut a fieldstone wall round the inn's yard and set it to block movement only. The players see the bandits coming, and still have to use the gate."
},
{
"p": "Walls and buildings",
"h": "See it, not past it New in 0.9.27",
"u": "walls.html#see-past",
"t": "For a boulder, a bush or a tent. Players see the thing itself, but not what is hiding behind it. Pick Pen > VTT walls and set Blocks to See it, not past it. Draw a closed loop round the thing. A single line hides nothing. Turn on Walls view to check: these loops are green, and walls that block movement only are orange. Export, and run the setup macro in Foundry. Other tabletops leave these loops out. A wall you have already drawn can do it too: Properties > In a VTT. Walls view. Green: players see the boulder, not what is behind it. Orange: they can look over the wall, not walk through it. Try"
},
{
"p": "Walls and buildings",
"h": "Locked, secret and barred doors New in 0.9.27",
"u": "walls.html#door-kinds",
"t": "A door drawn in a wall has Type and Locked in Properties, and both now reach Foundry through the setup macro. One-way does not. For a door in a building, use In a VTT in the Build tool."
},
{
"p": "Walls and buildings",
"h": "Snow, frost and moss on walls New in 0.9.27",
"u": "walls.html#wall-effects",
"t": "Walls now take the scene's environment effects, like the ground and the props do. A wall has its own Effects slider in Properties, and a building has Wall effects in the Build tool. Until you set one, the wall follows its layer. Effects 0 The wall stays bare. Effects 1 Snow lies on it."
},
{
"p": "Walls and buildings",
"h": "Wall styles",
"u": "walls.html#styles",
"t": "Every style in the Anvil Pack, drawn as the same corner with the afternoon sun from the top left. Adobe wall Bone wall Braded Rope Candle ledge wall Castle battlement wall Cave rock wall Dark stone wall Fieldstone wall Gallery balustrade Grey-gold marble wall Hedge Iron bars Iron fence Library bookshelf wall Light stone wall Log palisade Picket fence Plank wall Red brick wall Red brick wall (muted) Root tunnel wall Rough stone wall Ruined stone wall Sandstone wall Thick castle wall Timber frame wall Train line Wattle and daub wall Wood wall"
},
{
"p": "Walls and buildings",
"h": "Lift: walls off the ground New in 0.9.25",
"u": "walls.html#lift",
"t": "A railing along a walkway, a beam across a gap, a screen hanging from a ceiling: Properties > Height > Lift (ft) hangs a wall that many feet up. Its shadow lands apart from it and light passes under it, in both the flat and the 3D lighting. Height is still how tall the wall itself is."
},
{
"p": "Walls and buildings",
"h": "Flip New in 0.9.25",
"u": "walls.html#flip",
"t": "Properties > Look > Flip has Left-right and Top-bottom buttons for walls, lines, buildings and roofs. With several things selected they flip as one piece across the middle of the selection: a house with its roof, walls and props mirrors together, and doors keep swinging the mirrored way. F flips a single building or roof. Before Flip left-right: building and roof together Flip side New in 0.9.27: Properties > Line > Art side puts the art of a wall or line on its other side and leaves its shape where it is. Use it when a battlement's parapet is on the inside and should face out. Doors keep thei"
},
{
"p": "Walls and buildings",
"h": "Roof blend New in 0.9.25",
"u": "walls.html#roof-blend",
"t": "A drawn roof (Roofs tool) has Blend in Properties > Look: Normal, Multiply, Add or Subtract. The roof keeps its sun and lamp shading. Multiply with a lower opacity makes a shadowy overhang that lets the floor and walls show through. Normal Multiply, opacity 0.8: rooms show through Screen, Overlay and the other blends are not offered for drawn roofs: a roof is lit as it is drawn, and those blends would light what is under it a second time. Roof layers (painted roofs) take every blend."
},
{
"p": "Walls and buildings",
"h": "Selecting several things",
"u": "walls.html#selection",
"t": "A box drag picks everything the box touches, by its real shape. With different kinds of things selected, Properties shows only the settings they all have. Turning or scaling a building with R and [ ] works like the mouse: the walls keep their thickness, and a turned building's box turns with it."
},
{
"p": "Water, the sea and waterfalls",
"h": "Water, the sea and waterfalls",
"u": "water.html",
"t": "Rivers, ponds, swamps and the sea are water layers you paint. Waterfalls form where water runs over a cliff. Everything here takes the sun and lamps."
},
{
"p": "Water, the sea and waterfalls",
"h": "Painting water",
"u": "water.html#paint",
"t": "Pick the Paint tool (B) and click the water button under Add a paint layer for a new water layer, or pick an existing one in Layers. Left-drag paints water, right-drag takes it away. [ and ] change the brush size. Select the water layer to see its settings in Properties. Pick a look... at the top sets them all at once; Save look... keeps your own. Banks get a wet edge, a band of light shallows and brush-stroke ripples on their own. The middle stays deep."
},
{
"p": "Water, the sea and waterfalls",
"h": "Water looks New in 0.9.25",
"u": "water.html#looks",
"t": "Every look in Pick a look..., on grass or sand with the afternoon sun from the top left. Rivers and streams flow; lakes, swamps and still water do not. The sea looks share one painted style. Clear stream Lake Murky river Swamp Sea: the default sea Ocean shore Painted sea Stormy sea: whitecaps and heavy surf Calm lagoon"
},
{
"p": "Water, the sea and waterfalls",
"h": "Rivers and flow New in 0.9.25",
"u": "water.html#flow",
"t": "Flowing water shows which way it runs: light streaks and tone along the current, also on wide slow rivers. Properties > Flow: Flows toward (deg), Speed (0 is still water) and Flow lines. Floating things and rocks in the water get foam around them, and Wake length sets how far their wake trails downstream."
},
{
"p": "Water, the sea and waterfalls",
"h": "The sea",
"u": "water.html#sea",
"t": "The quickest sea is Tools > Specialized > Ocean & coast: the sea, its beach and its seabed along one side of the map in one go. Its Sea look changes a sea already made. A sea layer's own settings are in Properties > Ocean: Waves toward (the wind; the arrow buttons set it to a map edge), Surf, Wave crests, Swell, Chop, Whitecaps, Tide line and Wet sand reach for the beach. Waves keep their direction past ships, logs and rocks, and a ship's wake fades into dashes behind it. New in 0.9.25"
},
{
"p": "Water, the sea and waterfalls",
"h": "Waterfalls",
"u": "water.html#waterfalls",
"t": "Streams over two cliff lines, with spills, spray and mist. From water over a cliff: paint the water across a cliff's top edge onto its face, then press Generate waterfalls in the water layer's Properties. A fall forms wherever the water goes over: its lip on the cliff's top line, its foot at the cliff's foot. Water that stops partway down turns to mist. Press it again after you repaint. On its own: Tools > Specialized > Waterfall. Click the lip, then where it lands (more clicks bend it). Falls take the colour of the water they pour into. Pick your own colour in Properties; Match the water puts"
},
{
"p": "Water, the sea and waterfalls",
"h": "Spills over a cliff",
"u": "water.html#spills",
"t": "Where water runs over a long cliff edge it spills as a sheet. The white water where it lands has a smooth, broken edge, and rocks in the spill show through the water with white streaks. Spills take Opacity and Tint in Properties. New in 0.9.25"
},
{
"p": "Water, the sea and waterfalls",
"h": "Things under the water New in 0.9.25",
"u": "water.html#under-water",
"t": "A wreck under the sea, a sunken statue in a lake: Under water in an object's Properties shows it through the water as if it sat that deep. Put the object on a layer under the water layer in Layers. In its Properties, set Under water > Depth (ft) to how far under the surface it is. Over the object the water is only as dark and murky as that depth, so it shows through deep water. Less depth shows it more clearly. 0 turns it off: the object sits on the bottom, as before. The section shows only on maps with water. If the object is on a layer above the water, Properties says so: drag its layer belo"
},
{
"p": "Water, the sea and waterfalls",
"h": "Tips",
"u": "water.html#tips",
"t": "To turn the waves of a sea, use Tools > Specialized > Wave direction and drag on the map. See Wave direction. Water is drawn on the graphics card. On a slow laptop, switch off Anim among the speed switches at the top right: moving water and torch flicker stop while you work. Exports are still pictures either way. See Speed switches."
},
{
"p": "Ways to get started",
"h": "Ways to get started",
"u": "ways-to-start.html",
"t": "There is no single right order. Pick the way in that suits you, make something small, and learn the rest when you need it. 5 minutesLook around a finished mapOpen the sample map, switch things on and off, see how it is put together. 10 minutesStart from a buildingDrop in a ready-made inn, furnish it with one button, light it. 15 minutesStart from the groundFor a road, a camp or a riverbank: paint first, then dress it. Any timeStart from your own sketchYou know the rooms already: draw them."
},
{
"p": "Ways to get started",
"h": "1. Look around a finished map",
"u": "ways-to-start.html#look",
"t": "The quickest way to understand Ink Hammer is to poke at a map that is already done. On the start screen click Open map... and go to maps\\Sample maps in the Ink Hammer folder. Open 01 - Bandit Caves of Thornwater. Smugglers Jungle Cove, beside it, is a bigger one to look at next. Turn the mouse wheel to zoom, drag with the middle button to move, press F1 to see it all. In the Layers panel on the right, click the eye on a few layers. That is the whole idea of the program: a map is a stack of layers. Click the Day and Night tabs beside the map's name. One map, two scenes. Click anything on the ma"
},
{
"p": "Ways to get started",
"h": "2. Start from a building",
"u": "ways-to-start.html#building",
"t": "Best for a first map of your own. A template gives you walls, floors, doors and windows, and you change what you don't like. This is a wayside inn, start to finish."
},
{
"p": "Ways to get started",
"h": "Make a map",
"u": "ways-to-start.html#make-a-map",
"t": "On the start screen click New map..., type a name, click Medium 30x20, then Create map."
},
{
"p": "Ways to get started",
"h": "Give it some ground",
"u": "ways-to-start.html#give-it-some-ground",
"t": "Press B for Paint. Click the first button under Add a paint layer, pick a grass texture and click Fill all at the bottom of the panel. Click the first button again for a second layer, pick gravel, and drag a road across the bottom of the map. Two ground layers: grass everywhere, gravel only where you painted it."
},
{
"p": "Ways to get started",
"h": "Drop in an inn",
"u": "ways-to-start.html#drop-in-an-inn",
"t": "Press U for Build. Set Template to Inn and click Add template. Everything else dims while you build; that is only to help you see. A common room, a kitchen and a storeroom, with doors and windows in place."
},
{
"p": "Ways to get started",
"h": "Furnish the rooms",
"u": "ways-to-start.html#furnish-the-rooms",
"t": "Still in Build, click inside the big room. Room kit appears in the panel: pick Tavern hall and click Furnish. Do the same for the other two with Kitchen and Storeroom. Don't like the arrangement? Click Reroll. Furniture stands against the walls and keeps clear of the doors."
},
{
"p": "Ways to get started",
"h": "Make it yours",
"u": "ways-to-start.html#make-it-yours",
"t": "Press V for Select. Move a table, turn a bench, delete what you don't want. Then type wagon in Search assets at the bottom, click a wagon and click the map. Add a well and a signpost."
},
{
"p": "Ways to get started",
"h": "Light it",
"u": "ways-to-start.html#light-it",
"t": "Press L for Lights. Click Dusk, untick On under Master light (sun or moon), then click Torch under New light and click the middle of the hall. Add a Candle to each back room and a torch by the front door. The same map two minutes later. Light does more for a map than anything else."
},
{
"p": "Ways to get started",
"h": "Take it to the table",
"u": "ways-to-start.html#take-it-to-the-table",
"t": "Ctrl+S saves. Ctrl+E opens Export: leave the ticks as they are and click Export. See Exporting for play."
},
{
"p": "Ways to get started",
"h": "3. Start from the ground",
"u": "ways-to-start.html#outside",
"t": "For a forest road, a camp, a coast or a mountain pass there is no building to begin with, so start with what is underfoot and work up. Big shapes. Fill a ground layer. Paint a second and third over it: path, mud, dry grass. Use a big brush and be quick. Water and height. Add a water layer in Paint for a stream. Use the Height tool (T) for a hill, or Rocks & outcrops for a rocky one. The few things that matter. The campfire, the broken cart, the standing stone. Place these by hand, where the players will fight. Then the clutter. The Scatter brush does grass tufts, rubble and leaves in seconds. "
},
{
"p": "Ways to get started",
"h": "4. Start from your own sketch",
"u": "ways-to-start.html#sketch",
"t": "You already know the layout: three rooms and a corridor, on the back of an envelope. Press U for Build, then 2 for Room. Drag each room as a rectangle. One square is 5 feet. Rooms that touch share a wall. Draw a rectangle inside a room to split it. Press 8 and click a wall for a door, 9 for a window, 0 for an open archway. Get every room and door down before you decorate anything. Walk the party through it in your head: can they get stuck, and is there a second way in? Now furnish, light and export as above."
},
{
"p": "Ways to get started",
"h": "Habits worth having early",
"u": "ways-to-start.html#habits",
"t": "Rough first, pretty later. Lay out the whole map before finishing one corner of it. It is quicker to move an empty room than a furnished one. Think about play. Leave tokens room to move: two squares wide for a corridor people fight in, one clear square around a table. Undo is your friend. Ctrl+Z goes back a long way. Try the thing. Pick the layer, then place. New props go on the layer you have picked. If something lands under a rug, check which layer was picked. Stop at good enough. Your players will look at it for one evening, and mostly at their own tokens. Press Esc when lost. It backs out "
},
{
"p": "Release notes",
"h": "Release notes",
"u": "whats-new.html",
"t": "Every version of Ink Hammer that has been put out, newest first, and what each one added. Your version is in Help > About Ink Hammer."
},
{
"p": "Release notes",
"h": "0.9.27: weather, better lights and small updates",
"u": "whats-new.html#v0-9-27",
"t": "December 29, 2026. A big one: everything since 0.9.25. Smugglers Jungle Cove, the new sample map. Updates get small from here On 0.9.25 or newer? You need only the new app zip. New to Ink Hammer, or on 0.9.23 or older? Download all three files: the app, Anvil Pack Core and Anvil Pack Items. From here on, a button in the top bar tells you when a new version is out. Ink Hammer then downloads only what changed and updates itself, once you say yes. The two art packs stay separate downloads on the store page and should rarely change. When one does, we will tell you. How to update Rain was the only "
},
{
"p": "Release notes",
"h": "0.9.25: buildings, living water and caves",
"u": "whats-new.html#v0-9-25",
"t": "December 1, 2026. Everything since 0.9.23. Whole buildings, furnished, in one click. Building templates: a Cottage, Inn, Tower, Barn, Longhouse or Chapel with real rooms, doors and stairs. Furnish a room in one click. Water: rivers carry their foam down the current, lamps glint on the water, and the sea has a painted look. Cave system and Light rays: paint the passages, press Generate, and let shafts of sunlight fall in. Fire and fog: fires are drawn live and lean with the breeze. Fog breaks into wisps and spills out of doors. Path builder: design your own paths from boards, bricks and cobbles"
},
{
"p": "Release notes",
"h": "Caves and light rays",
"u": "whats-new.html#caves-and-light-rays",
"t": "Cave systems: paint a cave's floor, pick a wall style (Rough cave, Worked stone, Earth wall), depth and height, and Generate. The walls stand on the painted edge and climb into the rock, which fades into darkness. Rock left in a chamber becomes a pillar. Cave systems Move the wall points and, while the cave is linked, the floor and the darkness follow. Picking the Cave walls layer gives one set of controls for all its walls. Repaint the floor and Regenerate walls add tunnels and rooms later; Unlink makes walls, floor and rock separate pieces. Reshape the walls The sun and daylight no longer li"
},
{
"p": "Release notes",
"h": "Lighting",
"u": "whats-new.html#lighting",
"t": "Evenly lit (Lights panel, above Overall brightness): blends the whole map toward one flat, even light to see its layout while you build. It is saved with the map and exports that way. Evenly lit Overall brightness above 100% works like a room light switched on: more even light over the whole map, caves included. It no longer turns dark walls into blocky pixels. Flat and spot lamps keep their shape in 3D lighting: width, cone and the soft fade work again. Overall contrast, Overall saturation and Colour tone grade the whole map. 3D roofs: every roof shape casts sun shadows and takes them, props "
},
{
"p": "Release notes",
"h": "Top bar and placing props",
"u": "whats-new.html#top-bar-and-placing-props",
"t": "The map's name sits over the < 3 / 6 > map arrows, so both stay in view. Maps in the same folder form a set: step through them with the arrows or Ctrl+Page Down / Page Up. The top bar Grid, Snap and Wall snap are small chips that light up when on. Wall snap: props placed or dragged near a wall inside a building turn their back to the wall and sit flush. Hold Alt to place freely. Snap to walls New props start tinted cecece, a little darker than the art, so they sit in the scene. Place options > New props tint changes it; white is the art as painted. Props already on your maps keep their tint. N"
},
{
"p": "Release notes",
"h": "Buildings",
"u": "whats-new.html#buildings",
"t": "Templates (Build tool): a Cottage, Inn, Tower, Barn, Longhouse or Chapel made of real rooms, doors, windows, floors and stairs, ready to change. Upper floor makes the level above with the same outline. Roof just the selected rooms, and pick a roof shape (hip, gable, shed, flat). Join two buildings into one: outer walls side by side become one shared wall. One Ctrl+Z splits them again. Faster room editing: Split, Bay / alcove, pick several rooms and drag, turn, mirror or flip them, and copy, cut and paste rooms between buildings. Room kits: pick a room, choose Bedroom, Kitchen, Tavern hall, Sto"
},
{
"p": "Release notes",
"h": "Paths",
"u": "whats-new.html#paths",
"t": "New Path builder (Tools > Specialized, or the button under Paint > Path): lay out a path from pieces (boards, bricks, cobbles, posts, rope), see it repeat, and save it as a path style that bends and rounds corners. Right-click a path > Edit path design opens it again. New build parts in the library: boards, nails, brackets, rope lashings, bricks, cobbles and flagstones."
},
{
"p": "Release notes",
"h": "Cliffs, dunes and hills",
"u": "whats-new.html#cliffs-dunes-and-hills",
"t": "Cliffs are lit by their real shape: ledges catch the light, risers turn with the sun (also by lamplight), and a shadow lies where the rock meets the ground on the shaded side. Sandstone strata and Earth bank light layer by layer. Cliffs, dunes and hills New Breakup: the ground on top breaks onto the first ledges in patches, and the ground at the foot can creep up the lowest ones. Breakup New Round top for dunes and banks: the side rolls over from the top like a dome. Round top Cliff looks retuned: Earth slope is brown earth, Grassy hill is a low hill, the rock looks have breakup on, and a new "
},
{
"p": "Release notes",
"h": "Props",
"u": "whats-new.html#props",
"t": "New Submerge: sink a prop into the ground from any side, with a ragged soft edge and a touch of dirt. Submerge A prop lying across the foot of a cliff no longer has a dark band cut across it. New Under water: show a prop through the water as if it sat that deep, like a wreck under the sea. Things under the water Props across the library share one size standard. Older maps keep the look they had. Check map warns when a prop is far bigger or smaller than things of its kind."
},
{
"p": "Release notes",
"h": "Water",
"u": "whats-new.html#water",
"t": "The sea: waves keep their direction past ships and rocks, crests and troughs show in a still, a ship's wake fades into dashes. The sea looks are retuned to one painted style. Rivers show which way they flow. Clear stream, Lake, Murky river and Swamp have the painted look; banks have light shallows and brush-stroke ripples. Waterfalls break into falling strands, show a bright roll over the lip and take the colour of the water they pour into. Spills over cliffs land in smooth broken white water, and rocks show through the water running over them. The painted sea: Foam lace, Foam at rocks, Depth "
},
{
"p": "Release notes",
"h": "Fire and fog",
"u": "whats-new.html#fire-and-fog",
"t": "New fires are drawn live: a hot core, licking flames, sparks and embers flying downwind. Breeze lays the fire over sideways. Fires already on your maps keep the painted flames; Properties > Shape and motion > Flames switches between Drawn and Painted. Fog looks like real fog: wisps with ragged edges, lighter tops and darker folds, and a slow drift while Animation is on. Fog from an emitter fills its room and spills out of open doors. A lamp in fog gives a soft halo."
},
{
"p": "Release notes",
"h": "Selecting and Properties",
"u": "whats-new.html#selecting-and-properties",
"t": "A box drag picks everything it touches by its real shape. With different kinds of things selected, Properties shows only the settings they all have. Every kind of thing shows its settings in the same order, and settings that do nothing for it are hidden. A turned building's selection box turns with it. R and [ ] turn and scale a building like the mouse does. Waterfalls, fire and cliffs are clicked near their centre line, so small falls stay easy to pick. Properties gets most of the right column; the 3D view starts folded."
},
{
"p": "Release notes",
"h": "Speed and fixes",
"u": "whats-new.html#speed-and-fixes",
"t": "Maps open about a third faster. Water no longer flashes white as a map opens, and the map no longer blinks a few seconds after opening. Several undo fixes: a coast, a sea look change and the Fog command are each one Ctrl+Z. Large exports no longer show faint straight lines where lamp light meets the next piece of the picture, and fires no longer break into blocks. The Claude connector knows caves, light rays, the new building tools and drawn fire. Full notes on itch.io"
},
{
"p": "Release notes",
"h": "0.9.23: brighter maps and new art",
"u": "whats-new.html#v0-9-23",
"t": "November 16, 2026. Walls and props take the light the way the floor does. Overall brightness lifts a dark map in one move. Lamp exposure turns every lamp up or down together. Lighting: walls take the same light as the floor beside them, lamp light stops at walls, and every table and chair casts a solid shadow. Art: 451 props redrawn and 64 new ones, 32 new or replaced textures, new wall sets and paths. Design 3D shape: rotate a shape, and move several parts at once. Smaller downloads: the art moved out of the app into two packs. Placing and deleting things is about three times quicker on busy "
},
{
"p": "Release notes",
"h": "0.9.22: fog and your own trees",
"u": "whats-new.html#v0-9-22",
"t": "November 2026. Trees made with the Tree Composer. Fog: fog, smoke, magic mist and poison gas that flow round buildings and stones and pool in hollows. Tree Composer: make your own oaks, willows, dead trees, bushes, logs and glowing fantasy trees. Lights: lamps that stay on their own level, fill lights that pass through walls, and Daylight down to 0%. Building: floors without walls for docks and decks, buildings lifted over water, and roofs on or off for each room. Fixed: sand rings round boats and rocks in the sea, floors that jumped when a building was turned, and deleted wall pieces that cam"
},
{
"p": "Release notes",
"h": "0.9.21: 3D lighting",
"u": "whats-new.html#v0-9-21",
"t": "October 31, 2026. Left: what the light sees. Right: what you get. 3D lighting: light comes from a hidden 3D copy of the map, so everything casts shadows from its real height. Any object can be a lamp: a fire in a hearth, a lantern on a post. Cliffs, waterfalls and bridges reworked: cliffs with a foot you can shape, waterfalls you bend by hand, rocks that sit in the water, bridges that ramp. Soft slopes for hills and hollows. Design 3D shape: change the shadow shape of any asset. Stacked levels line up and stay sharp, with floor holes for hatches and stairwells. Panels dock to the sides of the "
},
{
"p": "Release notes",
"h": "0.9.19: masks, ships and faster maps",
"u": "whats-new.html#v0-9-19",
"t": "October 25, 2026. This entry covers everything made since 0.9.10, including the small test builds in between. Round rooms, on a beach fort. Masks: hide part of a layer, a group or a single object by painting, without deleting anything. Round rooms, curved walls, raised floors and a wall height for each room. Ships under way: a bow wave, foam along the hull and a wake behind. Scatter brush: paint rubble, grass and reeds in one stroke. Check map finds mistakes that are easy to miss. Book view shows how a map prints in grayscale. Layers: pick, move and group several at once. Right-click a buildin"
},
{
"p": "Release notes",
"h": "0.9.10: the first public version",
"u": "whats-new.html#v0-9-10",
"t": "October 2026. Water, waterfalls and cliffs, from the first version. Painted ground, hills, cliffs, rivers, seas and waterfalls. Buildings with walls, roofs and stairs, and lamps, sun and shadows. About 1,600 pieces of art, and prefabs. Scenes for day and night, side maps, and floors above and below. Export to pictures, with a Universal VTT file as an extra. Build and edit maps by talking to Claude."
}
];
