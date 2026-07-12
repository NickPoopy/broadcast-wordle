import type { Category } from './types';

/**
 * Built-in curated categories.
 *
 * Every word is a real five-letter term used on a broadcast facility floor.
 * Entries pair the answer with a concise gloss so the end-of-game reveal doubles
 * as a learning tool. Lists are deliberately conservative and hand-checked rather
 * than machine-generated — quality over quantity.
 *
 * To add a discipline: append a `Category` object below (or a new file) and it is
 * picked up automatically by the registry in `index.ts`.
 */

export const broadcastEngineering: Category = {
  id: 'broadcast-engineering',
  name: 'Broadcast Engineering',
  description: 'Core signal, timing and video-engineering fundamentals.',
  entries: [
    { word: 'TALLY', clue: 'Indicator light showing a source is on-air or previewed.' },
    { word: 'SCOPE', clue: 'Waveform monitor / vectorscope used to measure video.' },
    { word: 'FRAME', clue: 'A single complete image in a video sequence.' },
    { word: 'BLACK', clue: 'Black burst / reference signal used to lock equipment.' },
    { word: 'SYNCS', clue: 'Synchronising pulses that align a video signal.' },
    { word: 'GAMMA', clue: 'Non-linear transfer function applied to luminance.' },
    { word: 'PHASE', clue: 'Timing/colour alignment between signals.' },
    { word: 'LEVEL', clue: 'The amplitude of a video or audio signal.' },
    { word: 'PORCH', clue: 'Front/back porch — blanking intervals around sync.' },
    { word: 'FIELD', clue: 'Half of an interlaced frame.' },
    { word: 'PIXEL', clue: 'The smallest addressable element of an image.' },
    { word: 'RANGE', clue: 'Legal/full signal range (e.g. narrow vs full).' },
    { word: 'BURST', clue: 'Colour burst reference on the back porch.' },
    { word: 'SETUP', clue: 'The 7.5 IRE pedestal in legacy NTSC video.' },
    { word: 'SLATE', clue: 'Countdown/ident board recorded at the head of a take.' },
    { word: 'NOISE', clue: 'Unwanted random signal degrading a picture or sound.' },
    { word: 'SHARP', clue: 'Sharpness / detail enhancement applied to an image.' },
    { word: 'WHITE', clue: 'White balance / peak white level reference.' },
    { word: 'SCANS', clue: 'The way a raster is scanned (progressive/interlaced).' },
    { word: 'LINES', clue: 'The horizontal scan lines making up a frame.' },
    { word: 'CLAMP', clue: 'DC clamp that restores a video signal’s black level.' },
    { word: 'BLANK', clue: 'The blanking interval where no active picture is drawn.' },
    { word: 'LOCKS', clue: 'When equipment genlocks cleanly to reference.' },
    { word: 'RACKS', clue: 'The 19-inch equipment racks housing the kit.' },
    { word: 'VIDEO', clue: 'The moving-image signal itself — the picture path.' },
    {
      word: 'PLUGE',
      clue: 'Test signal for lining up black level (Picture Line-Up Generation Equipment).',
    },
    { word: 'CHIPS', clue: 'Slang for the semiconductor sensors/ICs inside the kit.' },
  ],
};

export const visionMixing: Category = {
  id: 'vision-mixing',
  name: 'Vision Mixing',
  description: 'Switcher, keying and transition terminology.',
  entries: [
    { word: 'MIXER', clue: 'The vision switcher itself.' },
    { word: 'KEYER', clue: 'Circuit that composites one source over another.' },
    { word: 'FADER', clue: 'The T-bar / lever used to dissolve between sources.' },
    { word: 'MATTE', clue: 'A solid colour fill used in keys and backgrounds.' },
    { word: 'LAYER', clue: 'A composited plane in a multi-layer key.' },
    { word: 'STILL', clue: 'A frame store / still-store source.' },
    { word: 'SUPER', clue: 'A superimposed graphic or lower third.' },
    { word: 'CROSS', clue: 'Crossfade / cross-dissolve between sources.' },
    { word: 'PANEL', clue: 'The switcher control surface.' },
    { word: 'CLEAN', clue: 'A clean feed with no graphics or keys.' },
    { word: 'WIPES', clue: 'Patterned transitions between two sources.' },
    { word: 'STORE', clue: 'A still/clip store feeding the switcher.' },
    { word: 'AUXES', clue: 'Auxiliary buses routing sources to extra outputs.' },
    { word: 'SPLIT', clue: 'A split-screen composite of two sources.' },
    { word: 'TRANS', clue: 'Shorthand for a transition (mix/wipe/cut).' },
    { word: 'CRAWL', clue: 'Scrolling text ticker along the bottom of screen.' },
    { word: 'LOWER', clue: 'A lower-third caption / name strap.' },
  ],
};

export const networking: Category = {
  id: 'networking',
  name: 'IP Networking',
  description: 'Switching, routing and transport plumbing.',
  entries: [
    { word: 'VLANS', clue: 'Virtual LANs segmenting a switch fabric.' },
    { word: 'FIBRE', clue: 'Optical cabling for high-bandwidth links.' },
    { word: 'TRUNK', clue: 'A link carrying multiple VLANs between switches.' },
    { word: 'ROUTE', clue: 'A path packets take across a network.' },
    { word: 'STACK', clue: 'Several switches managed as one logical unit.' },
    { word: 'JUMBO', clue: 'Jumbo frames — MTU larger than 1500 bytes.' },
    { word: 'PATCH', clue: 'A physical cross-connect in a patch panel.' },
    { word: 'PORTS', clue: 'Physical or logical connection endpoints.' },
    { word: 'FLOWS', clue: 'Distinct streams tracked across the fabric.' },
    { word: 'SPINE', clue: 'The core tier in a spine-leaf topology.' },
    { word: 'LEAFS', clue: 'The access tier switches in a spine-leaf fabric.' },
    { word: 'QUEUE', clue: 'A buffer where packets wait, adding latency.' },
    { word: 'PROXY', clue: 'An intermediary that relays network requests.' },
    { word: 'FIBER', clue: 'Optical cabling (US spelling of fibre).' },
  ],
};

export const ipMedia: Category = {
  id: 'ip-media',
  name: 'ST 2110 / IP Media',
  description: 'Uncompressed media over IP essences and standards.',
  entries: [
    { word: 'SMPTE', clue: 'The standards body behind ST 2110.' },
    { word: 'MEDIA', clue: 'The video/audio/data essences carried over IP.' },
    { word: 'REDUX', clue: 'Slang for a redundant (SMPTE 2022-7) media path.' },
    { word: 'ANCIL', clue: 'Ancillary data essence (ST 2110-40).' },
    { word: 'GROUP', clue: 'A multicast group addressing an IP essence.' },
    { word: 'SENDR', clue: 'A sender endpoint publishing an IP flow.' },
    { word: 'PATHS', clue: 'Redundant (2022-7) paths for hitless protection.' },
    { word: 'BYTES', clue: 'The units of an RTP payload carrying essence.' },
    { word: 'CARDS', clue: 'The I/O cards bridging SDI and IP.' },
  ],
};

export const timing: Category = {
  id: 'timing',
  name: 'PTP / Timing',
  description: 'Precision Time Protocol and synchronisation.',
  entries: [
    { word: 'CLOCK', clue: 'The reference from which timing is derived.' },
    { word: 'EPOCH', clue: 'The PTP time origin (1 Jan 1970 TAI).' },
    { word: 'DELAY', clue: 'Path delay measured between PTP nodes.' },
    { word: 'DRIFT', clue: 'Slow divergence of a clock from reference.' },
    { word: 'LEAPS', clue: 'Leap seconds tracked in the PTP timescale.' },
    { word: 'PHASE', clue: 'Sub-second alignment maintained by PTP.' },
    { word: 'TIMES', clue: 'Timestamps exchanged to compute path delay.' },
    { word: 'SYNCE', clue: 'Synchronous Ethernet — frequency over the physical layer.' },
    { word: 'TIMER', clue: 'Countdown / stopwatch clock in the gallery.' },
  ],
};

export const control: Category = {
  id: 'control',
  name: 'NMOS / Control',
  description: 'IP discovery, registration and connection control.',
  entries: [
    { word: 'NODES', clue: 'NMOS devices registered on the network (IS-04).' },
    { word: 'QUERY', clue: 'The IS-04 query API used to discover resources.' },
    { word: 'PATCH', clue: 'A connection made via the IS-05 connection API.' },
    { word: 'REGIS', clue: 'The registry that NMOS nodes register with.' },
    { word: 'LABEL', clue: 'Human-readable name on an NMOS resource.' },
    { word: 'STATE', clue: 'The active/staged connection state of a receiver.' },
  ],
};

export const replay: Category = {
  id: 'replay',
  name: 'Replay',
  description: 'Slow-motion, EVS and highlights operation.',
  entries: [
    { word: 'CLIPS', clue: 'Marked segments saved for replay or highlights.' },
    { word: 'ANGLE', clue: 'One camera feed recorded for multi-angle replay.' },
    { word: 'SUPER', clue: 'Super-slow-motion, high-frame-rate replay.' },
    { word: 'MARKS', clue: 'In/out points defining a replay clip.' },
    { word: 'SPEED', clue: 'Playback rate of a slow-motion replay.' },
    { word: 'SLOMO', clue: 'Slow-motion replay footage.' },
    { word: 'PAUSE', clue: 'Freeze the timeline on a still frame.' },
    { word: 'SCRUB', clue: 'Shuttle back and forth through recorded media.' },
    { word: 'LOOPS', clue: 'Repeating playback of a marked segment.' },
    { word: 'TAKES', clue: 'Recorded attempts you can cut between.' },
    { word: 'TAPES', clue: 'Legacy videotape media — "roll the tapes".' },
  ],
};

export const camera: Category = {
  id: 'camera',
  name: 'Camera',
  description: 'Acquisition, shading and lens terminology.',
  entries: [
    { word: 'FOCUS', clue: 'Adjusting lens sharpness on the subject.' },
    { word: 'PAINT', clue: 'Matching cameras via the CCU (a.k.a. shading).' },
    { word: 'GAINS', clue: 'Electronic amplification of the sensor signal.' },
    { word: 'SHADE', clue: 'The operator who matches and balances cameras.' },
    { word: 'ZOOMS', clue: 'Varying the lens focal length.' },
    { word: 'IRISS', clue: 'The lens aperture controlling exposure.' },
    { word: 'BLACK', clue: 'Black balance / master black adjustment.' },
    { word: 'MACRO', clue: 'Close-focus macro lens mode.' },
    { word: 'STOPS', clue: 'F-stops — units of lens aperture/exposure.' },
    { word: 'CRANE', clue: 'A camera crane / jib for sweeping moves.' },
    { word: 'DUTCH', clue: 'A canted "Dutch angle" framing.' },
    { word: 'CRABS', clue: 'Crabbing — moving the camera/dolly sideways.' },
    { word: 'DOLLY', clue: 'Wheeled platform for smooth camera moves.' },
    { word: 'TRUCK', clue: 'Trucking — tracking the camera parallel to the subject.' },
    { word: 'BOOMS', clue: 'Camera booms/jibs that sweep the shot vertically.' },
  ],
};

export const audio: Category = {
  id: 'audio',
  name: 'Audio',
  description: 'Mixing, monitoring and audio-engineering terms.',
  entries: [
    { word: 'AUDIO', clue: 'The sound signal itself.' },
    { word: 'CODEC', clue: 'Encoder/decoder for compressing audio.' },
    { word: 'STEMS', clue: 'Grouped sub-mixes (e.g. FX, music, dialogue).' },
    { word: 'BUSES', clue: 'Signal-routing paths on a mixing console.' },
    { word: 'STRIP', clue: 'A single channel strip on the desk.' },
    { word: 'DECAY', clue: 'How quickly a reverb or envelope fades.' },
    { word: 'GAINS', clue: 'Input amplification / trim on a channel.' },
    { word: 'MUTES', clue: 'Silences a channel on the console.' },
    { word: 'LIMIT', clue: 'A limiter capping peaks to avoid clipping.' },
    { word: 'TONES', clue: 'Line-up tone used to set reference levels.' },
    { word: 'SENDS', clue: 'Aux sends feeding effects or monitor mixes.' },
    { word: 'BLEED', clue: 'Unwanted spill of one source into another mic.' },
    { word: 'SEGUE', clue: 'A smooth transition straight from one item into the next.' },
  ],
};

export const lighting: Category = {
  id: 'lighting',
  name: 'Lighting',
  description: 'Studio and outside-broadcast lighting.',
  entries: [
    { word: 'LUMEN', clue: 'SI unit of luminous flux.' },
    { word: 'GOBOS', clue: 'Cut-out stencils that shape a projected beam.' },
    { word: 'FLOOD', clue: 'A wide, soft light source.' },
    { word: 'BEAMS', clue: 'Focused shafts of light from a fixture.' },
    { word: 'WATTS', clue: 'Power drawn/rated by a lamp.' },
    { word: 'GELSS', clue: 'Coloured filters placed over a lamp.' },
    { word: 'SPOTS', clue: 'Tightly focused spotlight fixtures.' },
    { word: 'FROST', clue: 'Diffusion gel that softens a light.' },
    { word: 'SCRIM', clue: 'A mesh that reduces a lamp’s intensity.' },
    { word: 'SNOOT', clue: 'A tube that narrows a light into a beam.' },
    { word: 'HAZER', clue: 'A haze machine revealing light beams in air.' },
    { word: 'SPILL', clue: 'Stray light falling outside the intended area.' },
  ],
};

export const transmission: Category = {
  id: 'transmission',
  name: 'Transmission',
  description: 'Cabling, contribution and distribution.',
  entries: [
    { word: 'TRIAX', clue: 'Triaxial camera cable carrying power and signals.' },
    { word: 'CABLE', clue: 'The physical medium carrying a signal.' },
    { word: 'POWER', clue: 'The electrical supply feeding equipment.' },
    { word: 'TOWER', clue: 'The mast radiating a broadcast transmission.' },
    { word: 'UPLNK', clue: 'The satellite uplink path (uplink).' },
    { word: 'FEEDS', clue: 'Contribution/distribution signal feeds.' },
    { word: 'RELAY', clue: 'A relay point that regenerates a signal.' },
    { word: 'MUXES', clue: 'Multiplexers combining streams for transport.' },
    { word: 'DEMUX', clue: 'Demultiplexer splitting a transport stream.' },
    { word: 'LINKS', clue: 'Point-to-point radio/RF contribution links.' },
    { word: 'BONDS', clue: 'Bonded cellular modems aggregating uplink.' },
  ],
};

export const slang: Category = {
  id: 'slang',
  name: 'Engineering Slang',
  description: 'The vocabulary you only learn on the floor.',
  entries: [
    { word: 'SPARK', clue: 'Slang for an electrician / lighting technician.' },
    { word: 'GHOST', clue: 'A faint unwanted image or reflection artefact.' },
    { word: 'HISSY', clue: 'Excessive high-frequency audio noise.' },
    { word: 'GRASS', clue: 'Random noise on a picture ("snow"/"grass").' },
    { word: 'FLUFF', clue: 'A presenter stumble requiring a retake.' },
    { word: 'JUICE', clue: 'Slang for electrical power.' },
    { word: 'BODGE', clue: 'A rough temporary fix that somehow holds.' },
    { word: 'SNAKE', clue: 'A multicore audio cable run ("the snake").' },
    { word: 'LOOMS', clue: 'Bundled cable looms dressed together.' },
    { word: 'DRUMS', clue: 'Cable drums you spool camera/SMPTE fibre off.' },
    { word: 'GAFFA', clue: 'Gaffa tape — the crew’s universal fixative.' },
    { word: 'GRAMS', clue: 'Radio slang for pre-recorded audio/jingles.' },
    { word: 'GENNY', clue: 'Slang for the generator powering an OB.' },
    { word: 'FLOOR', clue: 'The studio floor — where the floor manager runs the show.' },
    { word: 'ASTON', clue: 'UK slang for an on-screen name caption / lower third.' },
  ],
};

/** All built-in categories in display order. */
export const ALL_CATEGORIES: readonly Category[] = [
  broadcastEngineering,
  visionMixing,
  networking,
  ipMedia,
  timing,
  control,
  replay,
  camera,
  audio,
  lighting,
  transmission,
  slang,
];
