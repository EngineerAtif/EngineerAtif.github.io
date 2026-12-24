const initialProjects = [
    {
        "id": 1798160000001,
        "title": "Lotus twist-open gift box",
        "category": "3D printed product",
        "images": [
            "assets/projects/lotus-blender.webp",
            "assets/projects/lotus-xray.webp",
            "assets/projects/lotus-mesh.webp",
            "assets/projects/lotus-bambu-studio.webp"
        ],
        "description": "Turn the pot about three quarters of a turn and six petals fold out while the tray rises.\n\nIt is designed for multicolour FDM printing without supports, glue, screws or magnets. The Bambu Studio 3MF has 4 colours assigned across 4 plates, with separate STL files for every part. Clearances are 0.35 mm on the lift screw, 0.2 mm on the snap hinges and 0.3 mm on the turning ring. CAD work was AI-assisted.",
        "tags": [
            "Blender",
            "3D Printing",
            "Bambu Studio",
            "Multicolour"
        ],
        "videoUrl": ""
    },
    {
        "id": 1798160000002,
        "title": "ESP32 smart sensor enclosure",
        "category": "Electronics enclosure",
        "images": [
            "assets/projects/sensor-solidworks-exploded.webp",
            "assets/projects/sensor-solidworks-open.webp",
            "assets/projects/sensor-drawing.webp",
            "assets/projects/sensor-solidworks-assembled.webp"
        ],
        "description": "A wall-mount housing for an ESP32-C3 board and a temperature sensor. This is the model you can pull apart at the top of the page.\n\nA divider and separate vents help keep the board's heat away from the sensor. The two-part shell has 2 mm walls, a recessed USB-C opening, a light pipe for the status LED, posts that hold the board without screws, and four hidden M2.5 screws from the back. Checked for interference in SolidWorks. Personal concept project, AI-assisted CAD, not test-printed yet.",
        "tags": [
            "SolidWorks",
            "3D Printing",
            "Enclosure",
            "Drawings"
        ],
        "videoUrl": ""
    },
    {
        "id": 1786972667728,
        "title": "Custom 3D printer",
        "category": "Machine design",
        "images": [
            "assets/projects/custom-3d-printer-architecture-design-1786972663894-3.web.webp",
            "assets/projects/custom-3d-printer-architecture-design-1786972656211-1.web.webp"
        ],
        "description": "Full mechanical design of a custom 3D printer, from hand sketch to 2D drawings to a complete SolidWorks assembly.\n\nThe model covers the frame, the moving axes and the interface housing. The layout is compact and modular, so assembly, maintenance and later upgrades stay simple.",
        "tags": [
            "SolidWorks",
            "Machine Design",
            "Drawings"
        ],
        "videoUrl": ""
    },
    {
        "id": 1798160000004,
        "title": "Orbit planetary gear organizer",
        "category": "3D printed product",
        "images": [
            "assets/projects/orbit-exploded.webp",
            "assets/projects/orbit-gears.webp",
            "assets/projects/orbit-hero.webp",
            "assets/projects/orbit-print-plan.webp"
        ],
        "description": "Spin the centre cup and five more cups roll around it on planetary gears.\n\nSeven printed parts, 154 mm wide, with 0.4 mm gear backlash and a 0.3 mm gap at the centre snap joint. No supports, glue, screws or magnets. The set includes a small fit test to print first. Slicer estimate on a Bambu A1: about 17 hours and 377 g. Pictures are renders and slicer previews. CAD work was AI-assisted.",
        "tags": [
            "Blender",
            "3D Printing",
            "Mechanism",
            "Multicolour"
        ],
        "videoUrl": ""
    },
    {
        "id": 1780373717034,
        "title": "LED acrylic pendant enclosure",
        "category": "Electronics enclosure",
        "images": [
            "assets/projects/minimalist-led-acrylic-pendant-enclosure-design-1780373707747-3.web.webp",
            "assets/projects/minimalist-led-acrylic-pendant-enclosure-design-1780373712699-4.web.webp"
        ],
        "description": "An enclosure for a lit acrylic car-mirror pendant, held to a strict 20 mm height.\n\nIt packs in a LiPo battery, USB-C charging port, push button and LED strip. A 6 mm slot pipes the light into the acrylic plate. Wall thicknesses and tolerances suit SLA or FDM printing. Delivered as STEP and STL.",
        "tags": [
            "SolidWorks",
            "3D Printing",
            "Enclosure"
        ],
        "videoUrl": ""
    },
    {
        "id": 1786971280392,
        "title": "Tippmann 12 hopper, barrel and nut",
        "category": "3D printed parts",
        "images": [
            "assets/projects/custom-tippmann-12-air-gun-components-hopper-1786971271356-1.web.webp",
            "assets/projects/custom-tippmann-12-air-gun-components-hopper-1786971274316-2.web.webp",
            "assets/projects/custom-tippmann-12-air-gun-components-hopper-1786971277495-3.web.webp"
        ],
        "description": "Printable upgrade parts for the Tippmann 12: a ball hopper, a threaded barrel and a retaining nut.\n\nThe hopper has internal ramps for steady gravity feeding and a hinged lid. The threads include clearance for FDM shrinkage, and the nut is fluted for grip.",
        "tags": [
            "SolidWorks",
            "3D Printing",
            "Threads"
        ],
        "videoUrl": ""
    },
    {
        "id": 1789243559354,
        "title": "Shell and tube heat exchanger CFD",
        "category": "Simulation",
        "images": [
            "assets/projects/cfd-thermal-analysis-of-shell-tube-heat-exchanger-1789243551688-1.web.webp",
            "assets/projects/cfd-thermal-analysis-of-shell-tube-heat-exchanger-1789243554146-2.web.webp",
            "assets/projects/cfd-thermal-analysis-of-shell-tube-heat-exchanger-1789243556751-3.web.webp"
        ],
        "description": "CFD study of how wide baffle spacing affects dead zones and heat transfer in an 8-tube exchanger, 900 mm long and 150 mm in diameter.\n\nSet up in ANSYS Fluent with k-omega SST and coupled walls: water at 1.5 m/s and 350 K on the hot side, 1.0 m/s and 300 K on the cold side, copper tubes. Velocity peaked at 1.77 m/s at the nozzles, with clear recirculation behind the baffles caused by the wide spacing.",
        "tags": [
            "ANSYS Fluent",
            "CFD",
            "Simulation"
        ],
        "videoUrl": ""
    },
    {
        "id": 1786973622097,
        "title": "NACA 0012 wing section FEA",
        "category": "Simulation",
        "images": [
            "assets/projects/structural-fea-of-naca-0012-airfoil-wing-section-1786973612746-1.web.webp",
            "assets/projects/structural-fea-of-naca-0012-airfoil-wing-section-1786973617612-2.web.webp"
        ],
        "description": "Static stress analysis of a light wing section with ribs, spars and lightening holes.\n\nPeak von Mises stress was 35.2 MPa against a yield strength of 280 MPa, which gives a minimum safety factor of 7.9 under the simulated lift load.",
        "tags": [
            "SolidWorks",
            "FEA",
            "Simulation"
        ],
        "videoUrl": ""
    },
    {
        "id": 1798160000005,
        "title": "Love Vault combination lock box",
        "category": "3D printed product",
        "images": [
            "assets/projects/love-vault-lock.webp",
            "assets/projects/love-vault-open.webp",
            "assets/projects/love-vault-parts.webp",
            "assets/projects/love-vault-print-plan.webp"
        ],
        "description": "A gift box with a 4-digit lock made entirely from printed parts.\n\nAll four wheels must line up before the slider moves, and the owner can change the code later. Clearances are 0.35 mm on the lock pin and number rings and 0.4 mm around the lid. No supports, glue, screws, springs or magnets. Slicer estimate on a Bambu A1: about 5.2 hours and 136 g. Pictures are renders and slicer previews. CAD work was AI-assisted.",
        "tags": [
            "Blender",
            "3D Printing",
            "Mechanism",
            "Multicolour"
        ],
        "videoUrl": ""
    },
    {
        "id": 1798160000003,
        "title": "Low-poly town and desert sets",
        "category": "Blender environments",
        "images": [
            "assets/projects/town-blender.webp",
            "assets/projects/desert-blender.webp",
            "assets/projects/town-mesh.webp"
        ],
        "description": "Two stylised environments built for short animated videos.\n\nThe town is a night street with a fuel station, garage, shops and skyline, about 250,000 triangles. The desert has a road and railway through red canyons, about 86,000 triangles. Each scene has four animated cameras, so new shots can come from the same set. Built with AI assistance and some CC0 assets.",
        "tags": [
            "Blender",
            "Low Poly",
            "Animation"
        ],
        "videoUrl": ""
    },
    {
        "id": 1798160000006,
        "title": "Dragon Lair dice tower",
        "category": "3D printed product",
        "images": [
            "assets/projects/dragon-lair-hero.webp",
            "assets/projects/dragon-lair-parts.webp",
            "assets/projects/dragon-lair-print-plan.webp"
        ],
        "description": "Dice drop into the tower, tumble down two ramps and roll out through the dragon's mouth.\n\nMade for dice up to about 22 mm. In a physics simulation, 42 of 42 dice rolled out. The tower lifts out of the tray, and everything prints without supports, screws or magnets. Slicer estimate on a Bambu A1: about 16 hours and 391 g. Pictures are renders and slicer previews. CAD work was AI-assisted.",
        "tags": [
            "Blender",
            "3D Printing",
            "Character",
            "Multicolour"
        ],
        "videoUrl": ""
    },
    {
        "id": 1786970408565,
        "title": "Multicolour card deck box",
        "category": "3D printed product",
        "images": [
            "assets/projects/multi-color-rugged-pok-mon-deck-box-1786970405999-2.web.webp",
            "assets/projects/multi-color-rugged-pok-mon-deck-box-1786970402444-1.web.webp"
        ],
        "description": "A rugged storage case for trading cards with snap-fit latches and printed hinges.\n\nModelled in SolidWorks, then set up in Bambu Studio for a 4-colour PLA print at 0.20 mm layers with a 0.4 mm nozzle. The colours are built into the print, so nothing needs painting.",
        "tags": [
            "SolidWorks",
            "3D Printing",
            "Bambu Studio",
            "Multicolour"
        ],
        "videoUrl": ""
    },
    {
        "id": 1789243882839,
        "title": "VR shotgun stock for Oculus Quest",
        "category": "3D printed product",
        "images": [
            "assets/projects/3d-printed-vr-shotgun-stock-for-oculus-quest-1789244111796-1.web.webp",
            "assets/projects/3d-printed-vr-shotgun-stock-for-oculus-quest-1789244117395-3.web.webp",
            "assets/projects/3d-printed-vr-shotgun-stock-for-oculus-quest-1789244115026-2.web.webp"
        ],
        "description": "A printable stock that holds an Oculus Quest controller without blocking its tracking ring.\n\nIt has a pump-action forend, a textured grip and a docking cradle for the controller. The parts are split and shaped for FDM printing and kept light for long sessions.",
        "tags": [
            "SolidWorks",
            "3D Printing",
            "Drawings"
        ],
        "videoUrl": ""
    },
    {
        "id": 1786971704474,
        "title": "IoT smart pill dispenser",
        "category": "Product design",
        "images": [
            "assets/projects/iot-smart-pill-dispenser-1786971698269-4.web.webp",
            "assets/projects/iot-smart-pill-dispenser-1786971701145-5.web.webp",
            "assets/projects/iot-smart-pill-dispenser-1786971696231-3.web.webp",
            "assets/projects/iot-smart-pill-dispenser-1786971694008-2.web.webp",
            "assets/projects/iot-smart-pill-dispenser-1786971691564-1.web.webp"
        ],
        "description": "A wireless pill bottle that weighs its contents to track how many pills remain.\n\nThe housing holds a load cell, the wireless board and light guides for the status LEDs. The set includes the exploded assembly, manufacturing drawings and the board layout.",
        "tags": [
            "SolidWorks",
            "Enclosure",
            "Drawings"
        ],
        "videoUrl": ""
    },
    {
        "id": 1786974103171,
        "title": "Concession packaging range",
        "category": "Product design",
        "images": [
            "assets/projects/commercial-concession-packaging-suite-1786974089267-3.web.webp",
            "assets/projects/commercial-concession-packaging-suite-1786974084082-2.web.webp",
            "assets/projects/commercial-concession-packaging-suite-1786974079530-1.web.webp",
            "assets/projects/commercial-concession-packaging-suite-1786974096212-4.web.webp"
        ],
        "description": "Food trays, popcorn boxes and drinks cups designed as one matching range.\n\nHand sketches became dimensioned drawings, then SolidWorks models. The brand variations were rendered in KeyShot.",
        "tags": [
            "SolidWorks",
            "KeyShot",
            "Drawings"
        ],
        "videoUrl": ""
    }
];

// Auto-deployed from Admin Dashboard

let projects = initialProjects;

const initialAboutData = {
    "subtitle": "About Atif",
    "title": "One engineer, from first sketch to final file",
    "desc": "I'm Atif Abbas, a mechatronics and control engineer (UET Lahore) based in Lahore, Pakistan. For more than 6 years I've designed products, enclosures and machines for industry, freelance and local clients. As the only CAD engineer at my previous company, I took its Upwork account from $0 to Top Rated.\n\nSolidWorks is my main tool. I use ANSYS for simulation, and Blender for mesh work and scenes. You get editable CAD, STEP or STL files, and clear drawings.",
    "image": "assets/about/atif-abbas.webp"
};

let aboutData = initialAboutData;

function getProjects() {
    return projects;
}

function saveProjects(newProjects) {
    projects = newProjects;
}

function getAboutData() {
    return aboutData;
}

function saveAboutData(newData) {
    aboutData = newData;
}
