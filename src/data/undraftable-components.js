export const undraftableComponents = {
    // Abilities that are gained/optionally swapped when drafting other components
    abilities: [
        //Base + PoK + TE
        {
            name: "Awaken",
            faction: "The Titans of Ul",
            triggerComponent: "Terragenesis",
            type: "gain_extra",
        },
        {
            name: "Coalescence",
            faction: "The Titans of Ul",
            triggerComponent: "Terragenesis",
            type: "gain_extra",
        },
        {
            name: "Devour",
            faction: "The Vuil'Raith Cabal",
            triggerComponent: "Amalgamation",
            type: "gain_when_draft",
        },
        {
            name: "Devour",
            faction: "The Vuil'Raith Cabal",
            triggerComponent: "Riftmeld",
            type: "gain_extra"
        },
        {
            name: "Gashlai Physiology",
            faction: "The Embers of Muaat",
            triggerComponent: "Magmus Reactor Ω",
            type: "gain_extra",
        },
        {
            name: "Fragile",
            faction: "The Universities of Jol-Nar",
            reason: "Just Plain Garbage",
            type: "garbage",
        },
        {
            name: "Mitosis",
            faction: "The Arborec",
            triggerComponent: "Letani Warrior II",
            type: "gain_extra",
        },
        {
            name: "Hubris",
            faction: "The Mahact Gene-Sorcerers",
            reason: "Just Plain Garbage",
            type: "garbage",
        },
        {
            name: "Edict",
            faction: "The Mahact Gene-Sorcerers",
            reason: "Just Plain Garbage",
            type: "garbage",
        },
        {
            name: "Imperia",
            faction: "The Mahact Gene-Sorcerers",
            reason: "Just Plain Garbage",
            type: "garbage",
        },
        {
            name: "Propagation",
            faction: "The Nekro Virus",
            reason: "Just Plain Garbage",
            type: "garbage",
        },
        {
            name: "Nocturne",
            faction: "The Obsidian",
            reason: "Just Plain Garbage",
            type: "garbage",
        },
        {
            name: "The Blade's Orchestra",
            faction: "The Obsidian",
            reason: "Not Draftable",
            type: "garbage",
        },
        {
            name: "Research Team",
            faction: "The Deepwrought Scholarate",
            triggerComponent: "Oceanbound",
            type: "gain_extra",
        },
        {
            name: "Research Team",
            faction: "The Deepwrought Scholarate",
            triggerComponent: "Eanautic",
            type: "gain_exra",
        },
        {
            name: "Galvanize",
            faction: "Last Bastion",
            triggerComponent: "Raise the Standard",
            type: "gain_extra",
        },
        {
            name: "Galvanize",
            faction: "Last Bastion",
            triggerComponent: "Phoenix Standard",
            type: "gain_extra",
        },
        {
            name: "Puppets of the Blade",
            faction: "The Firmament",
            triggerComponent: "Plots Within Plots",
            type: "gain_extra",
        },
        {
            name: "Puppets of the Blade",
            faction: "The Firmament",
            triggerComponent: "The Sowing",
            type: "gain_extra",
        },
        {
            name: "Plots Within Plots",
            faction: "The Firmament",
            triggerComponent: "The Sowing",
            type: "gain_extra",
        },
        {
            name: "Puppets of the Blade",
            faction: "The Firmament",
            triggerComponent: "Firmament Home System",
            type: "gain_extra",
        },
        {
            name: "Plots Within Plots",
            faction: "The Firmament",
            triggerComponent: "Firmament Home System",
            type: "gain_extra",
        },
        {
            name: "Puppets of the Blade",
            faction: "The Firmament",
            triggerComponent: "Plane Splitter",
            type: "gain_extra",
        },
        {
            name: "Plots Within Plots",
            faction: "The Firmament",
            triggerComponent: "Plane Splitter",
            type: "gain_extra",
        },
        {
            name: "Puppets of the Blade",
            faction: "The Firmament",
            triggerComponent: "Neural Parasite",
            type: "gain_extra",
        },
        {
            name: "Plots Within Plots",
            faction: "The Firmament",
            triggerComponent: "Neural Parasite",
            type: "gain_extra",
        },
        {
            name: "Puppets of the Blade",
            faction: "The Firmament",
            triggerComponent: "Viper EX-23",
            type: "gain_extra",
        },
        {
            name: "Plots Within Plots",
            faction: "The Firmament",
            triggerComponent: "Viper EX-23",
            type: "gain_extra",
        },
        {
            name: "Marionettes",
            faction: "The Obsidian",
            reason: "Not Draftable",
            type: "garbage",
        },
        {
            name: "Miniaturization",
            faction: "The Ral Nel Consortium",
            triggerComponent: "Linkship II",
            type: "gain_extra",
        },
        {
            name: "Scheming",
            faction: "The Yssaril Tribes",
            triggerComponent: "Crafty",
            type: "gain_extra",
        },
        {
            name: "Primacy",
            faction: "The Mahact Gene-Sorcerers",
            triggerComponent: "Edict Y",
            type: "gain_extra",
        },
        {
            name: "Primacy",
            faction: "The Mahact Gene-Sorcerers",
            triggerComponent: "Imperia Y",
            type: "gain_extra",
        },
        {
            name: "Primacy",
            faction: "The Mahact Gene-Sorcerers",
            triggerComponent: "Il Na Viroset Y",
            type: "gain_extra",
        },
        {
            name: "Primacy",
            faction: "The Mahact Gene-Sorcerers",
            triggerComponent: "Starlancer Y",
            type: "gain_extra",
        },
        {
            name: "Quantum Entanglement",
            faction: "The Ghosts of Creuss",
            triggerComponent: "Sai Seravus",
            type: "gain_extra",
        },
        {
            name: "Incursion",
            faction: "The Crimson Rebellion",
            triggerComponent: "Exile II",
            type: "gain_extra"
        },
        {
            name: "The Sorrow",
            faction: "The Crimson Rebellion",
            triggerComponent: "Crimson Home System",
            type: "gain_extra"
        },
        // Discordant Stars
        {
            name: "Arms Dealers",
            faction: "The Shipwrights of Axis",
            triggerComponent: "Military Industrial Complex",
            type: "gain_extra",
        },
        {
            name: "Cybernetic Madness",
            faction: "The Savages of Cymiae",
            triggerComponent: "Autonetic Memory",
            type: "gain_extra",
        },
        {
            name: "Flotilla",
            faction: "The Dih-Mohn Flotilla",
            reason: "Just Plain Garbage",
            type: "garbage",
        },
        {
            name: "Free People",
            faction: "The Free Systems Compact",
            triggerComponent: "Diplomats",
            type: "gain_extra",
        },
        {
            name: "Limited Vision",
            faction: "The Augurs of Ilyxum",
            triggerComponent: "Oracle AI",
            type: "gain_extra",
        },
        {
            name: "Probability Algorithms",
            faction: "The Augurs of Ilyxum",
            triggerComponent: "Oracle AI",
            type: "gain_extra",
        },
        {
            name: "Shroud of Lith",
            faction: "The Kollec Society",
            triggerComponent: "Cloaked Fleets",
            type: "gain_extra",
        },
        {
            name: "Shroud of Lith",
            faction: "The Kollec Society",
            triggerComponent: "Nightingale V",
            type: "gain_extra",
        },
        {
            name: "Shroud of Lith",
            faction: "The Kollec Society",
            triggerComponent: "Nightshade Vanguard",
            type: "gain_extra",
        },
        {
            name: "Subterfuge",
            faction: "The Li-Zho Dynasty",
            triggerComponent: "Cunning",
            type: "gain_extra",
        },
        {
            name: "Lithoids",
            faction: "The L'tokk Khrask",
            reason: "Just Plain Garbage",
            type: "garbage",
        },
        {
            name: "Privileged Citizenry",
            faction: "The Mirveda Protectorate",
            triggerComponent: "Gauss Cannon II",
            type: "gain_extra",
        },
        {
            name: "Divination",
            faction: "The Myko-Mentori",
            triggerComponent: "Prescient Memories",
            type: "gain_extra",
        },
        {
            name: "Singularity Point",
            faction: "The Nivyn Star Kings",
            triggerComponent: "Voidflare Warden I",
            type: "gain_extra",
        },
        {
            name: "Celestial Guides",
            faction: "The Nivyn Star Kings",
            triggerComponent: "Nivyn Home System",
            type: "draftable_and_swap",
        },
        {
            name: "Orbital Foundries",
            faction: "The Roh'Dhna Mechatronics",
            triggerComponent: "Terrafactory II",
            type: "gain_extra",
        },
        {
            name: "Stealth Insertion",
            faction: "The Tnelis Syndicate",
            triggerComponent: "Daedalon",
            type: "gain_extra",
        },
        {
            name: "Fine Print",
            faction: "The Vaden Banking Clans",
            triggerComponent: "Collateralized Loans",
            type: "gain_extra",
        },
        {
            name: "Fine Print",
            faction: "The Vaden Banking Clans",
            triggerComponent: "Komdar Borodin - Banker",
            type: "gain_extra",
        },
        {
            name: "Fine Print",
            faction: "The Vaden Banking Clans",
            triggerComponent: "Putriv Sirvonsk - Clanmaster Prime",
            type: "gain_extra",
        },
        {
            name: "Binding Debts",
            faction: "The Vaden Banking Clans",
            triggerComponent: "Putriv Sirvonsk - Clanmaster Prime",
            type: "gain_extra",
        },
        {
            name: "Holding Company",
            faction: "The Veldyr Sovereignty",
            triggerComponent: "Corporate Entity",
            type: "gain_extra",
        },
        {
            name: "Targeted Acquisition",
            faction: "The Veldyr Sovereignty",
            reason: "Just Plain Garbage",
            type: "garbage",
        },
        {
            name: "Biophobic",
            faction: "The Zelian Purifier",
            reason: "Just Plain Garbage",
            type: "garbage",
        },
        {
            name: "Paranoia",
            faction: "The Zelian Purifier",
            triggerComponent: "Zelian Home System",
            type: "gain_extra",
        },
        {
            name: "Ancient Blueprints",
            faction: "The Bentor Conglomerate",
            triggerComponent: "C.O.O. Mgur - Deft Tradesperson",
            type: "gain_extra",
        },
        {
            name: "Ancient Blueprints",
            faction: "The Bentor Conglomerate",
            triggerComponent: "Wayfinder",
            type: "gain_extra",
        },
        {
            name: "Ancient Blueprints",
            faction: "The Bentor Conglomerate",
            triggerComponent: "Auctioneer",
            type: "gain_extra",
        },
        {
            name: "Byssus",
            faction: "The Cheiran Hordes",
            triggerComponent: "Operator Kkavras - Subspace Grapple",
            type: "gain_extra",
        },
        {
            name: "Decree",
            faction: "The Edyn Mandate",
            triggerComponent: "Rune Bearer",
            type: "optional_swap",
        },
        {
            name: "Radiance",
            faction: "The Edyn Mandate",
            triggerComponent: "Rune Bearer",
            type: "optional_swap",
        },
        {
            name: "Mobile Command",
            faction: "The Ghoti Wayfarers",
            triggerComponent: "Ghoti Starting Fleet",
            type: "gain_extra",
        },
        {
            name: "Abyssal Embrace",
            faction: "The Ghoti Wayfarers",
            reason: "Just Plain Garbage",
            type: "garbage",
        },
        {
            name: "Celestial Reclamation",
            faction: "The GLEdge Union",
            triggerComponent: "Mantle Cracking",
            type: "gain_extra",
        },
        {
            name: "Heroism",
            faction: "The Berserkers of Kjalengard",
            triggerComponent: "Glory",
            type: "optional_swap",
        },
        {
            name: "Valor",
            faction: "The Berserkers of Kjalengard",
            triggerComponent: "Glory",
            type: "gain_extra",
        },
        {
            name: "Plague Reservoir",
            faction: "The Kyro Sodality",
            triggerComponent: "Contagion",
            type: "gain_extra",
        },
        {
            name: "Subversive",
            faction: "The Kyro Sodality",
            triggerComponent: "Contagion",
            type: "gain_extra",
        },
        {
            name: "A New Edifice",
            faction: "The Lanefir Remnants",
            reason: "Just Plain Garbage",
            type: "garbage",
        },
        {
            name: "Desperados",
            faction: "The Nokar Sellships",
            triggerComponent: "Hired Guns",
            type: "gain_extra",
        },
        //BR
        {
            name: "Living Metals",
            faction: "Atokera Legacy",
            triggerComponent: "Synthesis",
            type: "gain_extra",
        },
        {
            name: "Arrogance",
            faction: "Belkosea Allied States",
            triggerComponent: "Classified Developments",
            type: "gain_extra",
        },
        {
            name: "Ancient Empire",
            faction: "Pharad'n Order",
            triggerComponent: "Immortal II",
            type: "gain_extra",
        },
        {
            name: "Mark of Pharad'n",
            faction: "Pharad'n Order",
            triggerComponent: "Immortal II",
            type: "gain_extra",
        },
        {
            name: "Black Ops",
            faction: "Qhet Republic",
            triggerComponent: "Data Recovery",
            type: "gain_extra",
        },
        {
            name: "Pride",
            faction: "Toldar Concordat",
            triggerComponent: "Honor-Bound",
            type: "gain_extra",
        },
        {
            name: "The Code",
            faction: "Toldar Concordat",
            triggerComponent: "Honor-Bound",
            type: "gain_extra",
        },
        {
            name: "The Starlit Path",
            faction: "Uydai Conclave",
            triggerComponent: "Prescience",
            type: "gain_extra",
        },
        {
            name: "Narrow Way",
            faction: "Uydai Conclave",
            triggerComponent: "Prescience",
            type: "gain_extra",
        },
        {
            name: "Matters of the State",
            faction: "Xin Court",
            triggerComponent: "Intrigue",
            type: "gain_extra",
        },
        {
            name: "Harmony",
            faction: "Xin Court",
            triggerComponent: "Intrigue",
            type: "gain_extra",
        },
        {
            name: "Lost Crown of Kaltrim",
            faction: "Principality of Kaltrim",
            triggerComponent: "Questing Prince",
            type: "gain_extra",
        },
        {
            name: "Shrines",
            faction: "Principality of Kaltrim",
            triggerComponent: "Questing Prince",
            type: "gain_extra",
        },
        {
            name: "Leviathan",
            faction: "Sarcosa Drift",
            triggerComponent: "Cardossa Flight - Pirate Queen",
            category: "other",
            type: "gain_extra",
        },
        {
            name: "Evasive",
            faction: "Sarcosa Drift",
            triggerComponent: "Raider Coves",
            type: "optional_swap",
        },
        // Lost Legacies
        {
            name: "Sieze Command",
            faction: "The Slavers of Ardentia",
            triggerComponent: "Borrowed Authority",
            type: "gain_extra"
        },
        {
            name: "Forbidden Knowledge",
            faction: "The Arcanum Ascension",
            triggerComponent: "Primordial Secrets",
            type: "gain_extra"
        },
        {
            name: "Traces of Ruin",
            faction: "The Thrones of Ruin",
            triggerComponent: "Thrones of Ruin",
            type: "gain_extra"
        },
        {
            name: "Traces of Ruin",
            faction: "The Thrones of Ruin",
            triggerComponent: "Seraphane the Eternal - Bearer of Thrones",
            type: "gain_extra"
        },
        {
            name: "Traces of Ruin",
            faction: "The Thrones of Ruin",
            triggerComponent: "Thronebound Covenant",
            type: "gain_extra"
        },
        {
            name: "New Moon",
            faction: "The Aeterna Reclamation",
            triggerComponent: "Cycle of Reclamation",
            type: "gain_extra"
        },
        {
            name: "Waning Moon",
            faction: "The Aeterna Reclamation",
            triggerComponent: "Cycle of Reclamation",
            type: "gain_extra"
        },
        {
            name: "Waxing Moon",
            faction: "The Aeterna Reclamation",
            triggerComponent: "Cycle of Reclamation",
            type: "gain_extra"
        },
        {
            name: "Full Moon",
            faction: "The Aeterna Reclamation",
            triggerComponent: "Cycle of Reclamation",
            type: "gain_extra"
        },
        {
            name: "Lunar Eclipse",
            faction: "The Aeterna Reclamation",
            triggerComponent: "Cycle of Reclamation",
            type: "gain_extra"
        },
        {
            name: "Allure of Darkness",
            faction: "The Revenant Glory",
            triggerComponent: "Ashara of the Silent Choir - Duke of the Necromancer",
            type: "gain_extra"
        },
        {
            name: "Testing Yard",
            faction: "The Dominion of Kryxos",
            triggerComponent: "Kryxos Starting Fleet",
            type: "optional_swap"
        },
        {
            name: "Fragmentum Unleashed",
            faction: "The Stoneborn Stratum",
            triggerComponent: "Xenolith Dormant",
            type: "gain_extra"
        },
        {
            name: "Adaptive",
            faction: "The Stoneborn Stratum",
            triggerComponent: "Xenolith Dormant",
            type: "gain_extra"
        },
        {
            name: "Fragmentum Unleashed",
            faction: "The Stoneborn Stratum",
            triggerComponent: "Stalactium II Dormant",
            type: "gain_extra"
        },
        {
            name: "Adaptive",
            faction: "The Stoneborn Stratum",
            triggerComponent: "Stalactium II Dormant",
            type: "gain_extra"
        },
        {
            name: "Fragmentum Unleashed",
            faction: "The Stoneborn Stratum",
            triggerComponent: "Hazorus Dormant",
            type: "gain_extra"
        },
        {
            name: "Adaptive",
            faction: "The Stoneborn Stratum",
            triggerComponent: "Hazorus Dormant",
            type: "gain_extra"
        },
        {
            name: "Fragmentum Unleashed",
            faction: "The Stoneborn Stratum",
            triggerComponent: "Tempus Dormant",
            type: "gain_extra"
        },
        {
            name: "Adaptive",
            faction: "The Stoneborn Stratum",
            triggerComponent: "Tempus Dormant",
            type: "gain_extra"
        },
        {
            name: "Fragmentum Unleashed",
            faction: "The Stoneborn Stratum",
            triggerComponent: "Meteorime Dormant",
            type: "gain_extra"
        },
        {
            name: "Adaptive",
            faction: "The Stoneborn Stratum",
            triggerComponent: "Meteorime Dormant",
            type: "gain_extra"
        },
        {
            name: "Fragmentum Unleashed",
            faction: "The Stoneborn Stratum",
            triggerComponent: "Golem Dormant",
            type: "gain_extra"
        },
        {
            name: "Adaptive",
            faction: "The Stoneborn Stratum",
            triggerComponent: "Golem Dormant",
            type: "gain_extra"
        },
        {
            name: "Fragmentum Unleashed",
            faction: "The Stoneborn Stratum",
            triggerComponent: "Refragment Dormant",
            type: "gain_extra"
        },
        {
            name: "Adaptive",
            faction: "The Stoneborn Stratum",
            triggerComponent: "Refragment Dormant",
            type: "gain_extra"
        },
        {
            name: "Fragmentum Unleashed",
            faction: "The Stoneborn Stratum",
            triggerComponent: "Stoneborn Home System Dormant",
            type: "gain_extra"
        },
        {
            name: "Adaptive",
            faction: "The Stoneborn Stratum",
            triggerComponent: "Stoneborn Home System Dormant",
            type: "gain_extra"
        },
        {
            name: "Drive Decoherence",
            faction: "The Scrapyard Pack",
            triggerComponent: "Custom Rigs",
            type: "gain_extra"
        },
        {
            name: "Celestial Envoys",
            faction: "The Radiant Thurviali",
            triggerComponent: "Radiant Grafting",
            type: "optional_swap"
        },
        {
            name: "Celestial Envoys",
            faction: "The Radiant Thurviali",
            triggerComponent: "Commensalists",
            type: "optional_swap"
        },
        {
            name: "Celestial Envoys",
            faction: "The Radiant Thurviali",
            triggerComponent: "Neurografting",
            type: "optional_swap"
        },
        {
            name: "Fluid Transfer",
            faction: "The Formless Morpha",
            triggerComponent: "Hydromorphic",
            type: "gain_extra"
        },
        {
            name: "Fluid Transfer",
            faction: "The Formless Morpha",
            triggerComponent: "Synaptic Relays",
            type: "gain_extra"
        },
        {
            name: "Fluid Transfer",
            faction: "The Formless Morpha",
            triggerComponent: "Morphic Symbiosis",
            type: "gain_extra"
        },
        //DR
        {
            name: "Phoenix Rising",
            faction: "The Ashen Legion",
            triggerComponent: "Cinderborn II",
            type: "gain_extra"
        },
        {
            name: "Forged In Fire",
            faction: "The Ashen Legion",
            triggerComponent: "Cinderborn II",
            type: "gain_extra"
        },
        {
            name: "Pieces of a Whole",
            faction: "The Crystellum",
            triggerComponent: "Fragmentation",
            type: "gain_extra"
        },
        {
            name: "Fragmentation",
            faction: "The Crystellum",
            triggerComponent: "The Fractal",
            type: "gain_and_draftable"
        },
        {
            name: "Dream Nexus",
            faction: "The Dreaming Throne",
            triggerComponent: "Nyar'zathul, the Crawling Dream",
            type: "gain_extra"
        },
        {
            name: "Dream Nexus",
            faction: "The Dreaming Throne",
            triggerComponent: "Liturgy II",
            type: "gain_extra"
        },
        {
            name: "Incomprehensible Form",
            faction: "The Dreaming Throne",
            triggerComponent: "Nyar'zathul, the Crawling Dream",
            type: "gain_extra"
        },
        {
            name: "Incomprehensible Form",
            faction: "The Dreaming Throne",
            triggerComponent: "Liturgy II",
            type: "gain_extra"
        },
        {
            name: "The Waking",
            faction: "The Dreaming Throne",
            triggerComponent: "Liturgy II",
            type: "gain_extra"
        },
        {
            name: "Modifications",
            faction: "The Iron Tide",
            triggerComponent: "Salvage Collectors",
            type: "gain_extra"
        },
        {
            name: "Trade Secrets",
            faction: "The Iron Tide",
            triggerComponent: "Salvage Collectors",
            type: "gain_extra"
        },
        {
            name: "Neural Instruments",
            faction: "The Kha'Zyrr Net-Runners",
            triggerComponent: "Proxy Network",
            type: "gain_extra"
        },
        {
            name: "Death's Refrain",
            faction: "The Choir of Ossyra",
            triggerComponent: "Tomb Resonance",
            type: "gain_extra"
        },
        {
            name: "Death's Refrain",
            faction: "The Choir of Ossyra",
            triggerComponent: "Oblivion's Echo",
            type: "gain_extra"
        },
        {
            name: "Death's Refrain",
            faction: "The Choir of Ossyra",
            triggerComponent: "Elegy",
            type: "gain_extra"
        },
        {
            name: "Death's Refrain",
            faction: "The Choir of Ossyra",
            triggerComponent: "Sepulchre",
            type: "gain_extra"
        },
        {
            name: "Morbid Harmony",
            faction: "The Choir of Ossyra",
            triggerComponent: "Tomb Resonance",
            type: "gain_extra"
        },
        {
            name: "Morbid Harmony",
            faction: "The Choir of Ossyra",
            triggerComponent: "Oblivion's Echo",
            type: "gain_extra"
        },
        {
            name: "Morbid Harmony",
            faction: "The Choir of Ossyra",
            triggerComponent: "Elegy",
            type: "gain_extra"
        },
        {
            name: "Hallowed Notes",
            faction: "The Choir of Ossyra",
            triggerComponent: "Tomb Resonance",
            type: "gain_extra"
        },
        {
            name: "Hallowed Notes",
            faction: "The Choir of Ossyra",
            triggerComponent: "Oblivion's Echo",
            type: "gain_extra"
        },
        {
            name: "Hallowed Notes",
            faction: "The Choir of Ossyra",
            triggerComponent: "Elegy",
            type: "gain_extra"
        }
    ],

    // Home systems with optional swaps
    home_systems: [
        //Base + PoK + TE
        {
            name: "Creuss Gate",
            faction: "The Ghosts of Creuss",
            triggerComponent: "Slipstream",
            type: "optional_swap",
        },
        {
            name: "Ghosts Home System",
            faction: "The Ghosts of Creuss",
            triggerComponent: "Slipstream",
            type: "optional_swap",
        },
        {
            name: "Obsidian Home System",
            faction: "The Obsidian",
            triggerComponent: "Firmament Home System",
            type: "gain_extra",
        },
        {
            name: "Keleres - Argent Home System",
            faction: "The Council Keleres",
            reason: "Just Plain Garbage",
            type: "garbage",
        },
        {
            name: "Keleres - Xxcha Home System",
            faction: "The Council Keleres",
            reason: "Just Plain Garbage",
            type: "garbage",
        },
        {
            name: "Keleres - Mentak Home System",
            faction: "The Council Keleres",
            reason: "Just Plain Garbage",
            type: "garbage",
        },
        //Discordant Stars
        {
            name: "Free Systems Compact Home System",
            faction: "The Free Systems Compact",
            reason: "Just Plain Garbage",
            type: "garbage",
        },
        {
            name: "Ghoti Home System",
            faction: "The Ghoti Wayfarers",
            triggerComponent: "Mobile Command",
            type: "gain_extra",
        },
        //BR
        {
            name: "Pharad'n Home System",
            faction: "Pharad'n Order",
            reason: "Just Plain Garbage",
            type: "garbage",
        },
        {
            name: "Uydai Home System",
            faction: "Uydai Conclave",
            triggerComponent: "Prescience",
            type: "optional_swap",
        },
        {
            name: "Stoneborn Home System Unleashed",
            faction: "The Stoneborn Stratum",
            reason: "Unleashed counterpart",
            type: "garbage",
        },
        //DR
        {
            name: "Mi-Go Home System",
            faction: "Mi-Go Yth",
            triggerComponent: "Pseudomorphism",
            type: "draftable_and_swap"
        },
        {
            name: "Deep Home System",
            faction: "The Deep",
            reason: "Just Plain Garbage",
            type: "garbage"
        }
    ],

    // Promissory notes
    promissory: [
        //Base + PoK + TE
        {
            name: "Gift of Prescience",
            faction: "The Naalu Collective",
            triggerComponent: "Telepathic",
            type: "optional_swap",
        },
        {
            name: "Dark Pact",
            faction: "The Empyrean",
            triggerComponent: "Dark Whispers",
            type: "gain_extra",
        },
        {
            name: "Blood Pact",
            faction: "The Empyrean",
            triggerComponent: "Dark Whispers",
            type: "optional_swap",
        },
        {
            name: "Promise of Protection",
            faction: "The Mentak Coalition",
            triggerComponent: "Pillage",
            type: "optional_swap",
        },
        {
            name: "Antivirus",
            faction: "The Nekro Virus",
            triggerComponent: "Tech Singularity",
            type: "optional_swap",
        },
        {
            name: "Black Ops (Firmament)",
            faction: "The Firmament",
            triggerComponent: "Firmament Home System",
            type: "gain_extra",
        },
        {
            name: "Malevolency",
            faction: "The Obsidian",
            triggerComponent: "Black Ops (Firmament)",
            type: "garbage",
        },
        //DS
        {
            name: "Read the Fates",
            faction: "The Augurs of Ilyxum",
            triggerComponent: "Oracle AI",
            type: "optional_swap",
        },
        {
            name: "Branch Office - Tax Haven",
            faction: "The Veldyr Sovereignty",
            triggerComponent: "Corporate Entity",
            type: "gain_extra",
        },
        {
            name: "Branch Office - Broadcast Hub",
            faction: "The Veldyr Sovereignty",
            triggerComponent: "Corporate Entity",
            type: "gain_extra",
        },
        {
            name: "Branch Office - Reserve Bank",
            faction: "The Veldyr Sovereignty",
            triggerComponent: "Corporate Entity",
            type: "gain_extra",
        },
        {
            name: "Branch Office - Orbital Shipyard",
            faction: "The Veldyr Sovereignty",
            triggerComponent: "Corporate Entity",
            type: "gain_extra",
        },
        {
            name: "Parallel Production",
            faction: "The Ghoti Wayfarers",
            triggerComponent: "Secrets of the Weave",
            type: "gain_extra",
        },
        // Lost Legacies
        {
            name: "Factory Lease: Cultural",
            faction: "The Wrought of Myrr",
            triggerComponent: "Factory Lease",
            type: "gain_extra"
        },
        {
            name: "Factory Lease: Hazardous",
            faction: "The Wrought of Myrr",
            triggerComponent: "Factory Lease",
            type: "gain_extra"
        },
        {
            name: "Factory Lease: Industrial",
            faction: "The Wrought of Myrr",
            triggerComponent: "Factory Lease",
            type: "gain_extra"
        }
    ],

    // Faction techs
    faction_techs: [
        //Base + PoK + TE
        {
            name: "Valefar Assimilator Y",
            faction: "The Nekro Virus",
            triggerComponent: "Galactic Threat",
            type: "optional_swap",
        },
        {
            name: "Valefar Assimilator X",
            faction: "The Nekro Virus",
            triggerComponent: "Tech Singularity",
            type: "optional_swap",
        },
        {
            name: "Hydrothermal Mining",
            faction: "The Deepwrought Scholarate",
            triggerComponent: "Oceanbound",
            type: "optional_swap",
        },
        {
            name: "Plane Splitter (Flipped)",
            faction: "The Obsidian",
            triggerComponent: "Plane Splitter",
            type: "gain_extra",
        },
        {
            name: "Neural Parasite (Flipped)",
            faction: "The Obsidian",
            triggerComponent: "Neural Parasite",
            type: "gain_extra",
        },
        {
            name: "Memoria II",
            faction: "The Nomad",
            triggerComponent: "Memoria I",
            type: "gain_extra",
        },
        {
            name: "Vortex",
            faction: "The Vuil'Raith Cabal",
            triggerComponent: "Riftmeld",
            type: "optional_swap"
        },
        //DS
        {
            name: "Zhrgar Stimulants",
            faction: "The Berserkers of Kjalengard",
            triggerComponent: "Glory",
            type: "optional_swap",
        },
        {
            name: "ATS Armaments",
            faction: "The Lanefir Remnants",
            reason: "Just Plain Garbage",
            type: "garbage",
        },
        {
            name: "Voidflare Warden II",
            faction: "The Nivyn Star Kings",
            triggerComponent: "Voidflare Warden I",
            type: "gain_extra",
        },
        //BR
        {
            name: "Modular Designs",
            faction: "Atokera Legacy",
            triggerComponent: "Kohi",
            type: "optional_swap",
        },
        {
            name: "Mobius Spike - The Reaper",
            faction: "Belkosea Allied States",
            triggerComponent: "Wyvern II",
            type: "optional_swap"
        },
        {
            name: "Astromantic Cloak (Steel)",
            faction: "Xin Court",
            reason: "Combined version is draftable",
            type: "garbage"
        },
        {
            name: "Astromantic Cloak",
            faction: "Xin Court",
            triggerComponent: "Intrigue",
            type: "optional_swap"
        },
        {
            name: "Astromantic Cloak (Star)",
            faction: "Xin Court",
            reason: "Combined version is draftable",
            type: "garbage"
        },
        {
            name: "Veiled Networking (Steel)",
            faction: "Xin Court",
            reason: "Combined version is draftable",
            type: "garbage"
        },
        {
            name: "Veiled Networking",
            faction: "Xin Court",
            triggerComponent: "Intrigue",
            type: "optional_swap"
        },
        {
            name: "Veiled Networking (Star)",
            faction: "Xin Court",
            reason: "Combined version is draftable",
            type: "garbage"
        },
        {
            name: "Infiltration Networks",
            faction: "Sarcosa Drift",
            reason: "Just Plain Garbage",
            type: "garbage"
        },
        // Lost Legacies
        {
            name: "Ultimate Evolution III",
            faction: "The Dominion of Kryxos",
            type: "garbage",
            reason: "Just Plain Garbage"
        },
        {
            name: "Warspawn Juggernaut III",
            faction: "The Dominion of Kryxos",
            type: "garbage",
            reason: "Just Plain Garbage"
        },
        {
            name: "Ultimate Evolution II",
            faction: "The Dominion of Kryxos",
            triggerComponent: "Ultimate Evolution I",
            type: "gain_extra"
        },
        {
            name: "Warspawn Juggernaut II",
            faction: "The Dominion of Kryxos",
            triggerComponent: "Warspawn Juggernaut I",
            type: "gain_extra"
        },
        {
            name: "Power Word: Disintegrate",
            faction: "The Arcanum Ascension",
            triggerComponent: "Primordial Secrets",
            type: "gain_extra"
        },
        {
            name: "Power Word: Miracle",
            faction: "The Arcanum Ascension",
            triggerComponent: "Primordial Secrets",
            type: "gain_extra"
        },
        {
            name: "Power Word: Fabricate",
            faction: "The Arcanum Ascension",
            triggerComponent: "Primordial Secrets",
            type: "gain_extra"
        },
        {
            name: "Power Word: Plane Shift",
            faction: "The Arcanum Ascension",
            triggerComponent: "Primordial Secrets",
            type: "gain_extra"
        },
        {
            name: "Xenolith Unleashed",
            faction: "The Stoneborn Stratum",
            reason: "Unleashed counterpart",
            type: "garbage"
        },
        {
            name: "Stalactium II Unleashed",
            faction: "The Stoneborn Stratum",
            reason: "Unleashed counterpart",
            type: "garbage"
        },
        //DR
        {
            name: "Atomization",
            faction: "The Crystellum",
            triggerComponent: "Fragmentation",
            type: "optional_swap"
        },
        {
            name: "Non-Euclidean Goemetries",
            faction: "The Dreaming Throne",
            triggerComponent: "Liturgy II",
            type: "optiona_swap"
        }
    ],

    // Leaders
    agents: [
        //Base + PoK + TE
        {
            name: "Artuno the Betrayer",
            faction: "The Nomad",
            triggerComponent: "The Company",
            type: "gain_extra",
        },
        {
            name: "The Thundarian",
            faction: "The Nomad",
            triggerComponent: "The Company",
            type: "gain_extra",
        },
        {
            name: "Suffi An",
            faction: "The Mentak Coalition",
            triggerComponent: "Pillage",
            type: "optional_swap",
        },
        {
            name: "Doctor Carrina",
            faction: "The Deepwrought Scholarate",
            triggerComponent: "Oceanbound",
            type: "optional_swap",
        },
        {
            name: "Dame Briar",
            faction: "Last Bastion",
            triggerComponent: "Phoenix Standard",
            type: "optional_swap",
        },
        {
            name: "Myru Vos",
            faction: "The Firmament",
            triggerComponent: "Captain Aroz",
            type: "optional_swap",
        },
        {
            name: "Vos Hollow",
            faction: "The Obsidian",
            triggerComponent: "Myru Vos",
            type: "gain_extra",
        },
        {
            name: "Field Marshal Mercer",
            faction: "The Nomad",
            triggerComponent: "The Company",
            type: "optional_swap",
        },
        {
            name: "Umbat",
            faction: "The Embers of Muaat",
            triggerComponent: "Muaat Starting Fleet",
            type: "optional_swap",
        },
        {
            name: "The Stillness of Stars",
            faction: "The Vuil'Raith Cabal",
            triggerComponent: "Riftmeld",
            type: "optional_swap"
        },
        //DS
        {
            name: "Lactarius Indigo - Omen Caller",
            faction: "The Myko-Mentori",
            triggerComponent: "Prescient Memories",
            type: "optional_swap",
        },
        {
            name: "Merkismathr Asvand - Marshal of Trade",
            faction: "The Berserkers of Kjalengard",
            triggerComponent: "Glory",
            type: "optional_swap",
        },
        //BR
        {
            name: "Magruda - Orator",
            faction: "Atokera Legacy",
            triggerComponent: "Ordagka - Maker",
            type: "optional_swap",
        },
        {
            name: "Nokash - Architect",
            faction: "Pharad'n Order",
            triggerComponent: "Immortal II",
            type: "draftable_and_swap",
        },
        // Lost Legacies
        {
            name: "Necrolith - Revenant of Stratum",
            faction: "The Revenant Glory",
            reason: "Just Plain Garbage",
            type: "garbage"
        },
        {
            name: "Lothos Yvollus - Revenant of the Arcanum",
            faction: "The Revenant Glory",
            reason: "Just Plain Garbage",
            type: "garbage"
        },
        {
            name: "Koral Vel - Revenant of Verydith",
            faction: "The Revenant Glory",
            reason: "Just Plain Garbage",
            type: "garbage"
        },
        {
            name: "Kruth Torrious - Revenant of Ardentia",
            faction: "The Revenant Glory",
            reason: "Just Plain Garbage",
            type: "garbage"
        },
        {
            name: "Thrash Feral Burner - Revenant of Scrapyard",
            faction: "The Revenant Glory",
            reason: "Just Plain Garbage",
            type: "garbage"
        },
        {
            name: "Hazorus Unleashed",
            faction: "The Stoneborn Stratum",
            reason: "Unleashed counterpart",
            type: "garbage"
        },
        //DR
        {
            name: "Shardwright Veyla - Fleet Control",
            faction: "The Crystellum",
            triggerComponent: "Fragmentation",
            type: "optional_swap"
        }
    ],

    commanders: [
        //Base + PoK + TE
        {
            name: "Il Na Viroset",
            faction: "The Mahact Gene-Sorcerers",
            reason: "Just Plain Garbage",
            type: "garbage",
        },
        {
            name: "That Which Molds Flesh",
            faction: "The Vuil'Raith Cabal",
            triggerComponent: "Dimensional Tear II",
            type: "optional_swap",
        },
        {
            name: "Aello",
            faction: "The Deepwrought Scholarate",
            triggerComponent: "Oceanbound",
            type: "optional_swap",
        },
        {
            name: "Nip and Tuck",
            faction: "Last Bastion",
            triggerComponent: "Phoenix Standard",
            type: "optiona_swap",
        },
        {
            name: "Captain Aroz",
            faction: "The Firmament",
            triggerComponent: "Plots Within Plots",
            type: "optional_swap",
        },
        {
            name: "Aroz Hollow",
            faction: "The Obsidian",
            triggerComponent: "Captain Aroz",
            type: "gain_extra",
        },
        {
            name: "Ahk Siever",
            faction: "The Crimson Rebellion",
            triggerComponent: "Crimson Home System",
            type: "optional_swap"
        },
        //DS
        {
            name: "Designer TckVsk - Dilligent Retro-Engineer",
            faction: "The Shipwrights of Axis",
            triggerComponent: "Military Industrial Complex",
            type: "optional_swap",
        },
        {
            name: "Jarl Vel & Jarl Jotrun - Raid Leaders",
            faction: "The Ghemina Raiders",
            triggerComponent: "The Lady & The Lord",
            type: "optional_swap",
        },
        {
            name: "Dhume Tathu - Ruthless Strategist",
            faction: "The Li-Zho Dynasty",
            triggerComponent: "Cunning",
            type: "optional_swap",
        },
        {
            name: "Vera Khage - Chief Legal Officer",
            faction: "The Veldyr Sovereignty",
            triggerComponent: "Corporate Entity",
            type: "optional_swap",
        },
        {
            name: "C.M.O. Ranc - Marketing Guru",
            faction: "The Bentor Conglomerate",
            triggerComponent: "C.O.O. Mgur - Deft Tradesperson",
            type: "optional_swap",
        },
        {
            name: "Sdallari Tvungovot - Marshal Engineer",
            faction: "The Berserkers of Kjalengard",
            triggerComponent: "Glory",
            type: "optional_swap",
        },
        {
            name: "Jack Hallard - The Commodore",
            faction: "The Nokar Sellships",
            triggerComponent: "Hired Guns",
            type: "optional_swap",
        },
        //BR
        {
            name: "Ciphus Gault - Mercenary Demon",
            faction: "Belkosea Allied States",
            triggerComponent: "Classified Developments",
            type: "optional_swap",
        },
        {
            name: "Avhkan - The Crow",
            faction: "Pharad'n Order",
            triggerComponent: "Immortal II",
            type: "optional_swap",
        },
        {
            name: "Baird Feraux - Reserved Strategist",
            faction: "Toldar Concordat",
            triggerComponent: "Honor-Bound",
            type: "optional_swap",
        },
        {
            name: "Dain Thatch - Lord Regent",
            faction: "Principality of Kaltrim",
            triggerComponent: "Questing Prince",
            type: "optional_swap",
        },
        {
            name: "Yuri Hargon - Greedy Navigator",
            faction: "Sarcosa Drift",
            triggerComponent: "Raider Coves",
            type: "optional_swap",
        },
        // Lost Legacies
        {
            name: "Melloh Terras - Revenant of Ponthous",
            faction: "The Revenant Glory",
            reason: "Just Plain Garbage",
            type: "garbage"
        },
        {
            name: "Arlir Mirrored - Revenant of Oblivion",
            faction: "The Revenant Glory",
            reason: "Just Plain Garbage",
            type: "garbage"
        },
        {
            name: "Uriel Shattershield - Revenant of Vanguards",
            faction: "The Revenant Glory",
            reason: "Just Plain Garbage",
            type: "garbage"
        },
        {
            name: "Herrith the Schismatic - Revenant of Veylor",
            faction: "The Revenant Glory",
            reason: "Just Plain Garbage",
            type: "garbage"
        },
        {
            name: "Zexan Mythis - Revenant of Xytheris",
            faction: "The Revenant Glory",
            reason: "Just Plain Garbage",
            type: "garbage"
        },
        {
            name: "Tempus Unleashed",
            faction: "The Stoneborn Stratum",
            reason: "Unleashed counterpart",
            type: "garbage"
        },
        //DR
        {
            name: "Keyn of the Hollow - The Watcher in Silence",
            faction: "The Choir of Ossyra",
            triggerComponent: "Tomb Resonance",
            type: "optional_swap"
        },
        {
            name: "Keyn of the Hollow - The Watcher in Silence",
            faction: "The Choir of Ossyra",
            triggerComponent: "Oblivion's Echo",
            type: "optional_swap"
        },
        {
            name: "Keyn of the Hollow - The Watcher in Silence",
            faction: "The Choir of Ossyra",
            triggerComponent: "Elegy",
            type: "optional_swap"
        }
    ],

    heroes: [
        //Base + PoK + TE
        {
            name: "It Feeds On Carrion",
            faction: "The Vuil'Raith Cabal",
            triggerComponent: "Amalgamation",
            type: "optional_swap",
        },
        {
            name: "Lyra Keen",
            faction: "Last Bastion",
            triggerComponent: "Phoenix Standard",
            type: "optional_swap",
        },
        {
            name: "Sharsiss",
            faction: "The Firmament",
            triggerComponent: "Plots Within Plots",
            type: "optional_swap",
        },
        {
            name: "Sharsiss Hollow",
            faction: "The Obsidian",
            triggerComponent: "Sharsiss",
            type: "gain_extra",
        },
        //DS
        {
            name: "Demi-Queen Mdcksssk - Commissioner of Profits",
            faction: "The Shipwrights of Axis",
            triggerComponent: "Military Industrial Complex",
            type: "optional_swap",
        },
        {
            name: "Korela - The Lady",
            faction: "The Ghemina Raiders",
            triggerComponent: "The Lady & The Lord",
            type: "optional_swap",
        },
        {
            name: "Kantrus - The Lord",
            faction: "The Ghemina Raiders",
            triggerComponent: "The Lady & The Lord",
            type: "optional_swap",
        },
        {
            name: "Atropha - Weaver",
            faction: "The Augurs of Ilyxum",
            triggerComponent: "Oracle AI",
            type: "optional_swap",
        },
        {
            name: "Khaz-Rin Li-Zho - Empress",
            faction: "The Li-Zho Dynasty",
            triggerComponent: "Cunning",
            type: "optional_swap",
        },
        {
            name: "Krill Drakkon - Star-Crowned King",
            faction: "The Nivyn Star Kings",
            triggerComponent: "Voidflare Warden I",
            type: "optional_swap",
        },
        {
            name: "Pahn Silverfur - Council Speaker",
            faction: "The Olradin League",
            triggerComponent: "Policies",
            type: "optional_swap",
        },
        {
            name: "Auberon Elyrin - Chairman",
            faction: "The Veldyr Sovereignty",
            triggerComponent: "Corporate Entity",
            type: "optional_swap",
        },
        {
            name: "Ygegnad, The Thunder - Honorary Skald",
            faction: "The Berserkers of Kjalengard",
            triggerComponent: "Glory",
            type: "optional_swap",
        },
        //BR
        {
            name: "Pharad'n the Immortal - Imperishable Unifier",
            faction: "Pharad'n Order",
            triggerComponent: "Immortal II",
            type: "optional_swap",
        },
        {
            name: "Jodekan-Jodar - Prince of Kaltrim",
            faction: "Principality of Kaltrim",
            triggerComponent: "Questing Prince",
            type: "optional_swap",
        },
        {
            name: "T’sao - Grand Administrator",
            faction: "Xin Court",
            triggerComponent: "Statecraft Mentor",
            type: "optional_swap",
        },
        // Lost Legacies
        {
            name: "Pryxos XIV - Revenant of Kryxos",
            faction: "The Revenant Glory",
            reason: "Just Plain Garbage",
            type: "garbage"
        },
        {
            name: "Zairos the First - Revenant of Kairn",
            faction: "The Revenant Glory",
            reason: "Just Plain Garbage",
            type: "garbage"
        },
        {
            name: "Lost Throne of Pride - Revenant of Ruin",
            faction: "The Revenant Glory",
            reason: "Just Plain Garbage",
            type: "garbage"
        },
        {
            name: "DOMI.N.O - Revenant of Myrr",
            faction: "The Revenant Glory",
            reason: "Just Plain Garbage",
            type: "garbage"
        },
        {
            name: "The Abyss Dweller - Revenant of Thurviali",
            faction: "The Revenant Glory",
            reason: "Just Plain Garbage",
            type: "garbage"
        },
        {
            name: "Meteorime Unleashed",
            faction: "The Stoneborn Stratum",
            reason: "Unleashed counterpart",
            type: "garbage"
        },
        //DR
        {
            name: "Facet - Hive Mind Nexus",
            faction: "The Crystellum",
            triggerComponent: "Fragmentation",
            type: "optional_swap"
        },
        {
            name: "Shuulgoroth - The Nightmare Made Flesh",
            faction: "The Dreaming Throne",
            triggerComponent: "Liturgy II",
            type: "optional_swap"
        },
        {
            name: "Ky Lir-et - The Technocrat",
            faction: "The Kha'Zyrr Net-Runners",
            triggerComponent: "Proxy Network",
            type: "optional_swap"
        },
        {
            name: "Angdama - The Deep",
            faction: "The Deep",
            triggerComponent: "Origin Unknown",
            type: "optional_swap"
        }
    ],

    // Mechs
    mech: [
        //Base + PoK + TE
        {
            name: "ZS Thunderbolt M2",
            faction: "The Federation of Sol",
            triggerComponent: "Orbital Drop",
            type: "optional_swap",
        },
        {
            name: "Blackshade Infiltrator",
            faction: "The Yssaril Tribes",
            triggerComponent: "Stall Tactics",
            type: "optional_swap",
        },
        {
            name: "Ember Colossus",
            faction: "The Embers of Muaat",
            triggerComponent: "Star Forge",
            type: "optional_swap",
        },
        {
            name: "Moyin's Ashes",
            faction: "The Yin Brotherhood",
            triggerComponent: "Indoctrination",
            type: "optional_swap",
        },
        {
            name: "Mordred",
            faction: "The Nekro Virus",
            triggerComponent: "Valefar Assimilator X",
            type: "optional_swap",
        },
        {
            name: "Mordred",
            faction: "The Nekro Virus",
            triggerComponent: "Valefar Assimilator Y",
            type: "optional_swap",
        },
        {
            name: "Starlancer",
            faction: "The Mahact Gene-Sorcerers",
            reason: "Just Plain Garbage",
            type: "garbage",
        },
        {
            name: "Shield Paling",
            faction: "The Universities of Jol-Nar",
            reason: "Just Plain Garbage",
            type: "garbage",
        },
        {
            name: "A3 Valiance",
            faction: "Last Bastion",
            triggerComponent: "Phoenix Standard",
            type: "optional_swap",
        },
        {
            name: "Viper Hollow",
            faction: "The Obsidian",
            triggerComponent: "Viper EX-23",
            type: "gain_extra",
        },
        {
            name: "Revenant",
            faction: "The Crimson Rebellion",
            triggerComponent: "Exile II",
            type: "optional_swap"
        },
        //DS
        {
            name: "Liberator",
            faction: "The Free Systems Compact",
            triggerComponent: "Rally to the Cause",
            type: "optional_swap",
        },
        {
            name: "Oro-Zhin Elite",
            faction: "The Li-Zho Dynasty",
            triggerComponent: "Cunning",
            type: "optional_swap",
        },
        {
            name: "Exemplar Bonum (+ Side)/Exemplar Mallus (-Side)",
            faction: "The Olradin League",
            triggerComponent: "Policies",
            type: "optional_swap",
        },
        {
            name: "Autofabricator",
            faction: "The Roh'Dhna Mechatronics",
            triggerComponent: "Recycled Materials",
            type: "optional_swap",
        },
        {
            name: "Collector",
            faction: "The Vaden Banking Clans",
            triggerComponent: "Putriv Sirvonsk - Clanmaster Prime",
            type: "optional_swap",
        },
        {
            name: "Skald",
            faction: "The Berserkers of Kjalengard",
            triggerComponent: "Glory",
            type: "optional_swap",
        },
        //BR
        {
            name: "Paladin",
            faction: "Toldar Concordat",
            triggerComponent: "Honor-Bound",
            type: "optional_swap",
        },
        {
            name: "Sentinel (Steel)",
            faction: "Xin Court",
            reason: "Combined version is draftable",
            type: "garbage",
        },
        {
            name: "Sentinel",
            faction: "Xin Court",
            triggerComponent: "Intrigue",
            type: "optional_swap",
        },
        {
            name: "Sentinel (Star)",
            faction: "Xin Court",
            reason: "Combined version is draftable",
            type: "garbage",
        },
        //LL
        {
            name: "Golem Dormant",
            faction: "The Stoneborn Stratum",
            triggerComponent: "Trovantous",
            type: "draftable_and_swap"
        },
        {
            name: "Golem Unleashed",
            faction: "The Stoneborn Stratum",
            reason: "Unleashed counterpart",
            type: "garbage"
        },
        //DR
        {
            name: "Refractum",
            faction: "The Crystellum",
            triggerComponent: "Fragmentation",
            type: "optional_swap"
        },
        {
            name: "The Recurring",
            faction: "The Dreaming Throne",
            triggerComponent: "Liturgy II",
            type: "optional_swap"
        }
    ],

    // Flagships
    flagship: [
        //Base + Pok + TE
        {
            name: "Hil Colish",
            faction: "The Ghosts of Creuss",
            triggerComponent: "any component w/ delta WH",
            type: "optional_swap",
        },
        {
            name: "D.W.S. Luminous",
            faction: "The Deepwrought Scholarate",
            triggerComponent: "Oceanbound",
            type: "optional_swap",
        },
        {
            name: "Heaven's Eye",
            faction: "The Firmament",
            triggerComponent: "The Sowing",
            type: "optional_swap",
        },
        {
            name: "Heaven's Hollow",
            faction: "The Obsidian",
            triggerComponent: "Heaven's Eye",
            type: "gain_extra",
        },
        {
            name: "Quietus",
            faction: "The Crimson Rebellion",
            triggerComponent: "Exile II",
            type: "optional_swap"
        },
        //DS
        {
            name: "Hulgade's Hammer",
            faction: "The Berserkers of Kjalengard",
            triggerComponent: "Glory",
            type: "optional_swap",
        },
        {
            name: "All-Mother",
            faction: "The Ghoti Wayfarers",
            triggerComponent: "Ghoti Starting Fleet",
            type: "draftable_and_swap",
        },
        {
            name: "Celestial Dragon",
            faction: "Xin Court",
            triggerComponent: "Intrigue",
            type: "optional_swap",
        },
        {
            name: "The Lady",
            faction: "The Ghemina Raiders",
            triggerComponent: "The Lady & The Lord",
            type: "gain_extra",
        },
        //DR
        {
            name: "Mother-of-Millions",
            faction: "The J'nahfa Bloom",
            triggerComponent: "Strain Dispersal",
            type: "optional_swap"
        }
    ],

    // Base units (completely undraftable)
    base_units: [
        //Base + PoK + TE
        {
            name: "Floating Factory I",
            faction: "The Clan of Saar",
            type: "base_unit",
        },
        { name: "Saturn Engine I", faction: "The Titans of Ul", type: "base_unit" },
        { name: "Hel-Titan I", faction: "The Titans of Ul", type: "base_unit" },
        {
            name: "Dimensional Tear I",
            faction: "The Vuil'Raith Cabal",
            type: "base_unit",
        },
        { name: "Spec Ops I", faction: "The Federation of Sol", type: "base_unit" },
        {
            name: "Prototype War Sun I",
            faction: "The Embers of Muaat",
            type: "base_unit",
        },
        {
            name: "Super-Dreadnought I",
            faction: "The L1Z1X Mindnet",
            type: "base_unit",
        },
        {
            name: "Advanced Carrier I",
            faction: "The Federation of Sol",
            type: "base_unit",
        },
        {
            name: "Strike Wing Alpha I",
            faction: "The Argent Flight",
            type: "base_unit",
        },
        { name: "Letani Warrior I", faction: "The Arborec", type: "base_unit" },
        {
            name: "Crimson Legionnaire I",
            faction: "The Mahact Gene-Sorcerers",
            type: "base_unit",
        },
        {
            name: "Hybrid Crystal Fighter I",
            faction: "The Naalu Collective",
            type: "base_unit",
        },
        { name: "Exotrireme I", faction: "Sardakk N'orr", type: "base_unit" },
        { name: "4X41C 'HELIOS' V1", faction: "Last Bastion", type: "base_unit" },
        {
            name: "Linkship I",
            faction: "The Ral Nel Consortium",
            type: "base_unit",
        },
        { name: "Exile I", faction: "The Crimson Rebellion", type: "base_unit" },
        //DS
        {
            name: "Trade Port I",
            faction: "The Celdauri Trade Confederation",
            type: "base_unit",
        },
        {
            name: "Unholy Abomination I",
            faction: "The Savages of Cymiae",
            type: "base_unit",
        },
        { name: "Aegis I", faction: "The Dih-Mohn Flotilla", type: "base_unit" },
        { name: "Corsair I", faction: "The Florzen Profiteers", type: "base_unit" },
        {
            name: "Combat Transport I",
            faction: "The Ghemina Raiders",
            type: "base_unit",
        },
        {
            name: "Heavy Bomber I",
            faction: "The Li-Zho Dynasty",
            type: "base_unit",
        },
        {
            name: "Shattered Sky I",
            faction: "The L'tokk Khrask",
            type: "base_unit",
        },
        {
            name: "Gauss Cannon I",
            faction: "The Mirveda Protectorate",
            type: "base_unit",
        },
        { name: "Mycelium Ring I", faction: "The Myko-Mentori", type: "base_unit" },
        {
            name: "Terrafactory I",
            faction: "The Roh'Dhna Mechatronics",
            type: "base_unit",
        },
        {
            name: "Blockade Runner I",
            faction: "The Tnelis Syndicate",
            type: "base_unit",
        },
        { name: "Raider I", faction: "The Vaylerian Scourge", type: "base_unit" },
        {
            name: "Lancer Dreadnought I",
            faction: "The Veldyr Sovereignty",
            type: "base_unit",
        },
        { name: "Impactor I", faction: "The Zelian Purifier", type: "base_unit" },
        { name: "Chitin Hulk I", faction: "The Cheiran Hordes", type: "base_unit" },
        {
            name: "Orion Platform I",
            faction: "The GLEdge Union",
            type: "base_unit",
        },
        {
            name: "Star Dragon I",
            faction: "The Berserkers of Kjalengard",
            type: "base_unit",
        },
        { name: "Sabre I", faction: "The Nokar Sellships", type: "base_unit" },
        //BR
        { name: "Mirrorshard I", faction: "Atokera Legacy", type: "base_unit" },
        { name: "Wyvern I", faction: "Belkosea Allied States", type: "base_unit" },
        { name: "Immortal I", faction: "Pharad'n Order", type: "base_unit" },
        { name: "Commando I", faction: "Qhet Republic", type: "base_unit" },
        { name: "Battlecruiser I", faction: "Qhet Republic", type: "base_unit" },
        { name: "Consulate I", faction: "Principality of Kaltrim", type: "base_unit" },
        { name: "Ravager I", faction: "Sarcosa Drift", type: "base_unit" },
        // LL
        { name: "Replicator I", faction: "The Wrought of Myrr", type: "base_unit" },
        { name: "Ultimate Evolution I", faction: "The Dominion of Kryxos", type: "base_unit" },
        { name: "Warspawn Juggernaut I", faction: "The Dominion of Kryxos", type: "base_unit" },
        { name: "Stingers I", faction: "The Swarm of Xytheris", type: "base_unit" },
        { name: "Graveyard I", faction: "The Aeterna Reclamation", type: "base_unit" },
        { name: "Renegade I", faction: "The Ponthous Remnant", type: "base_unit" },
        { name: "Stalactium I Dormant", faction: "The Stoneborn Stratum", type: "base_unit" },
        { name: "Cytoplasmic Transports I", faction: "The Formless Morpha", type: "base_unit" },
        { name: "Fuel Cell I", faction: "The Scrapyard Pack", type: "base_unit" },
        //DR
        { name: "Liturgy I", faction: "The Dreaming Throne", type: "base_unit"}
    ],

    // Starting techs
    starting_techs: [
        {
            name: "Sardakk Starting Tech",
            faction: "Sardakk N'orr",
            triggerComponent: "N'orr Supremacy",
            type: "forced_component"
        },
        {
            name: "Sarcosa Starting Tech",
            faction: "Sarcosa Drift",
            reason: "Just Plain Garbage",
            type: "garbage",
        },
        {
            name: "Mi-Go Starting Tech",
            faction: "Mi-Go Yth",
            reason: "Just Plain Garbage",
            type: "garbage"
        }
    ],

    //Starting Fleets
    starting_fleets: [
        //DS
        {
            name: "L'tokk Khrask Starting Fleet",
            faction: "The L'tokk Khrask",
            reason: "Just Plain Garbage",
            type: "garbage",
        },
        // Lost Legacies
        {
            name: "Kryxos Starting Fleet",
            faction: "The Dominion of Kryxos",
            triggerComponent: "Testing Yard",
            type: "optional_swap"
        }
    ],

    //Commodities
    commodities: [
        // Base + PoK + TE
        {
            name: "Commodities",
            faction: "Last Bastion",
            reason: "Just Plain Garbage",
            type: "grabage",
        },
        //DS
        {
            name: "Commodities",
            faction: "The Myko-Mentori",
            reason: "Just Plain Garbage",
            type: "garbage",
        },
    ],

    breakthrough: [
        // Base + PoK + TE
        {
            name: "The Reaping",
            faction: "The Obsidian",
            triggerComponent: "The Sowing",
            type: "gain_extra",
        },
        {
            name: "Stellar Genesis",
            faction: "The Embers of Muaat",
            triggerComponent: "Star Forge",
            type: "optional_swap",
        },
        {
            name: "Mindsieve",
            faction: "The Naalu Collective",
            triggerComponent: "The Oracle",
            type: "optional_swap",
        },
        {
            name: "Valefar Assimilator Z",
            faction: "The Nekro Virus",
            triggerComponent: "Technological Singularity",
            type: "optional_swap",
        },
        {
            name: "Deepgloom Executable",
            faction: "The Yssaril Tribes",
            triggerComponent: "Crafty",
            type: "optional_swap",
        },
        {
            name: "Thunder's Paradox",
            faction: "The Nomad",
            triggerComponent: "The Company",
            type: "optional_swap",
        },
        {
            name: "Slumberstate Computing",
            faction: "The Titans of Ul",
            triggerComponent: "Terragenesis",
            type: "optional_swap",
        },
        {
            name: "Resonance Generator",
            faction: "The Crimson Rebellion",
            triggerComponent: "Crimson Home System",
            type: "optional_swap"
        },
        //DS
        {
            name: "Professional Intrigue",
            faction: "The Li-Zho Dynasty",
            triggerComponent: "Cunning",
            type: "optional_swap",
        },
        {
            name: "Mended Grove",
            faction: "The L'tokk Khrask",
            triggerComponent: "Meteor Slings",
            type: "optional_swap",
        },
        {
            name: "Stabilization Arrays",
            faction: "The Mirveda Protectorate",
            triggerComponent: "Gauss Cannon II",
            type: "optional_swap",
        },
        {
            name: "Dreamwalkers",
            faction: "The Myko-Mentori",
            triggerComponent: "Mycelium-Ring II",
            type: "optional_swap",
        },
        {
            name: "Anomaly Stabilization",
            faction: "The Nivyn Star Kings",
            triggerComponent: "Voidflare Warden I",
            type: "optional_swap",
        },
        {
            name: "Insurrectionist Networking",
            faction: "The Olradin League",
            triggerComponent: "Policies",
            type: "optional_swap",
        },
        {
            name: "The Prodigy's Triumph",
            faction: "The Roh'Dhna Mechatronics",
            triggerComponent: "Terrafactory II",
            type: "optional_swap",
        },
        {
            name: "Strongarm Banking",
            faction: "The Vaden Banking Clans",
            triggerComponent: "Putriv Sirvonsk - Clanmaster Prime",
            type: "optional_swap",
        },
        {
            name: "Dhonraz Installations",
            faction: "The GLEdge Union",
            triggerComponent: "Mantle Cracking",
            type: "optional_swap",
        },
        {
            name: "Bannerhalls",
            faction: "The Berserkers of Kjalengard",
            triggerComponent: "Glory",
            type: "optional_swap",
        },
        {
            name: "Mercenary Captains",
            faction: "The Nokar Sellships",
            triggerComponent: "Hired Guns",
            type: "optional_swap",
        },
        //BR
        {
            name: "Trinity Stockpile",
            faction: "Belkosea Allied States",
            triggerComponent: "Classified Developments",
            type: "optional_swap",
        },
        {
            name: "Hidden Vaults",
            faction: "Pharad'n Order",
            triggerComponent: "Immortal II",
            type: "optional_swap",
        },
        {
            name: "Dyrun's War-Bell",
            faction: "Toldar Concordat",
            triggerComponent: "Honor-Bound",
            type: "optional_swap",
        },
        // Lost Legacies
        {
            name: "Power Word: Wish (Y<>G)",
            faction: "The Arcanum Ascension",
            triggerComponent: "Power Word: Wish (B<>R)",
            type: "gain_extra"
        },
        {
            name: "Refragment Unleashed",
            faction: "The Stoneborn Stratum",
            reason: "Unleashed counterpart",
            type: "garbage"
        },
        //DR
        {
            name: "Will of the Many",
            faction: "The Crystellum",
            triggerComponent: "Fragmentation",
            type: "optional_swap"
        },
        {
            name: "Dream-Space Convergence",
            faction: "The Dreaming Throne",
            triggerComponent: "Liturgy II",
            type: "optional_swap"
        },
        {
            name: "Emotet",
            faction: "The Kha'Zyr Net-Runners",
            triggerComponent: "Proxy Network",
            type: "optional_swap"
        }
    ],
};

export const isComponentUndraftable = (componentName, faction = null) => {
    const allMatches = [];

    for (const category of Object.values(undraftableComponents)) {
        const matches = category.filter(
            (comp) => comp.name === componentName && (faction ? comp.faction === faction : true),
        );
        allMatches.push(...matches);
    }

    // `gain_and_draftable` components are granted by a trigger but remain
    // available in the normal draft pool, so they must not be treated as
    // undraftable by consumers of this helper.
    const undraftableMatches = allMatches.filter(
        (match) => match.type !== "gain_and_draftable",
    );

    if (undraftableMatches.length > 0) {
        const [found] = undraftableMatches;
        const triggerComponents = [
            ...new Set(
                undraftableMatches
                    .map((match) => match.triggerComponent)
                    .filter(Boolean),
            ),
        ];

        return {
            ...found,
            triggerComponents,
        };
    }

    return null;
};

export const getSwapOptions = (componentName, faction) => {
    const undraftable = isComponentUndraftable(componentName, faction);
    if (undraftable && undraftable.type === "optional_swap") {
        return undraftable;
    }
    return null;
};

// Get swap options based on what component triggers the swap
export const getSwapOptionsForTrigger = (triggerComponentName, faction) => {
    const swapOptions = [];
    const swapTypes = new Set(["optional_swap", "draftable_and_swap"]);

    for (const [category, components] of Object.entries(undraftableComponents)) {
        components.forEach((comp) => {
            if (
                comp.triggerComponent === triggerComponentName &&
                comp.faction === faction &&
                swapTypes.has(comp.type)
            ) {
                swapOptions.push({
                    ...comp,
                    category: category,
                });
            }
        });
    }

    return swapOptions;
};

export const getForcedComponentsForTrigger = (triggerComponentName, faction) => {
    const forcedComponents = [];

    for (const [category, components] of Object.entries(undraftableComponents)) {
        components.forEach((comp) => {
            if (
                comp.triggerComponent === triggerComponentName &&
                comp.faction === faction &&
                comp.type === "forced_component"
            ) {
                forcedComponents.push({
                    ...comp,
                    category,
                });
            }
        });
    }

    return forcedComponents;
};

export const getExtraComponents = (componentName, faction) => {
    const results = [];
    for (const [category, components] of Object.entries(undraftableComponents)) {
        const extras = components.filter(
            (comp) =>
                comp.triggerComponent === componentName &&
                comp.faction === faction &&
                [
                    "gain_extra",
                    "gain_when_draft",
                    "gain_and_draftable",
                ].includes(comp.type),
        );
        results.push(...extras.map((extra) => ({ ...extra, category })));
    }
    return results;
};
