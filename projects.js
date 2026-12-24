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
        "id": 1798160000007,
        "title": "Scissor-lift library robot",
        "category": "Robot, designed and built",
        "images": [
            "assets/projects/scissor-robot-cad-to-build.webp",
            "assets/projects/scissor-robot-photo.webp",
            "assets/projects/scissor-robot-chassis-cad.webp"
        ],
        "description": "A line-following robot with a scissor lift, taken from SolidWorks to a working machine.\n\nFinal-year project at UET, built by a team of four. The chassis is chain-driven, infrared sensors follow the line, and a lead screw raises the lift, which was designed to reach up to 1 m. The photos and video show our prototype under test.",
        "tags": [
            "SolidWorks",
            "Machine Design",
            "Robotics",
            "Arduino"
        ],
        "videoUrl": "assets/projects/scissor-robot-line-following.mp4"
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
    }
];

// Auto-deployed from Admin Dashboard

let projects = initialProjects;

const initialAboutData = {
    "subtitle": "About Atif",
    "title": "One engineer, from first sketch to final file",
    "desc": "I'm Atif Abbas, a mechatronics and control engineer (UET Lahore) based in Lahore, Pakistan. For more than 6 years I've designed products, enclosures and machines for industry, freelance and local clients.\n\nSolidWorks is my main tool. I use ANSYS for simulation, and Blender for mesh work and scenes. You get editable CAD, STEP or STL files, and clear drawings.",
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
