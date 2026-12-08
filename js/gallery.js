const galleryItems = [
    {
        title: "Shire Geography",
        image: "images/Shiremap.png",
        imageAlt: "Map of the Shire",
        category: "The Shire",
        description: "A  region of rolling hills, rivers, and  Hobbit holes.",
        details: [
            "The Brandywine River marks the Shire's eastern border; Hobbits also settled east of it in Buckland.",
            "The north and west have no precisely defined borders, with features such as the Tower Hills marking the edge of the region."
        ]
    },
    {
        title: "Shire History",
        image: "images/BagEndStyle.png",
        imageAlt: "Illustration of Gandalf approaching Bag End",
        category: "The Shire",
        description: "Hobbits settled the Shire in the early Third Age.",
        details: [
            "Hobbits settled the Shire in T.A. 1601 after crossing the Misty Mountains from lands including Dunland, Cardolan, and Rhudaur.",
            "The region had once been part of Arnor's hunting grounds and was later depopulated by a great plague.",
            "During an Orc invasion in T.A. 2747, Bandobras Took led the Hobbits to victory at the Battle of Greenfields."
        ]
    },
    {
        title: "A Hobbit's Day",
        image: "images/Hobbitlife.png",
        imageAlt: "A street in a Hobbit settlement",
        category: "The Shire",
        description: "See what Hobbits do.",
        details: [
            "Share a feast with the Hobbits.",
            "Take a walk through the Hobbitlands.",
            "Try blowing smoke rings with pipe-weed."
        ]
    },
    {
        title: "Gondor Geography",
        image: "images/GondorMap.png",
        imageAlt: "Map of Gondor",
        category: "Gondor",
        description: "A kingdom bordered by mountains, rivers, and the Great Sea.",
        details: [
            "The White Mountains lie to the north, with Rohan beyond them.",
            "The Anduin and the mountains around Mordor mark much of Gondor's eastern side.",
            "Gondor reaches south toward the Harnen River and the coast of Umbar, and west to the Great Sea."
        ]
    },
    {
        title: "Gondor History",
        image: "images/Argonath.png",
        imageAlt: "The Argonath beside the Anduin River",
        category: "Gondor",
        description: "Founded by people of Númenórean descent, Gondor became a major power in Middle-earth.",
        details: [
            "Gondor was established by Númenórean colonists and the Faithful, alongside the Middle Men who already lived in the region.",
            "It was attacked early in the War of the Last Alliance; Minas Ithil fell, but the enemy failed to capture Osgiliath.",
            "The kingdom later faced upheaval including the Kin-strife, the Great Plague, and invasions by the Wainriders."
        ]
    },
    {
        title: "A Visit to Gondor",
        image: "images/Whitetree.png",
        imageAlt: "The White Tree of Gondor above castle walls",
        category: "Gondor",
        description: "See the landmarks and rivers of Gondor.",
        details: [
            "Pay homage to the kings of old.",
            "Travel down the Great River Anduin and pass the Argonath.",
            "Visit the ancient port city of Pelargir."
        ]
    },
    {
        title: "Mordor Geography",
        image: "images/MordorMap.png",
        imageAlt: "Map of Mordor",
        category: "Mordor",
        description: "A harsh land enclosed on much of its western side by mountain ranges that are difficult to cross.",
        details: [
            "The Ered Lithui forms a northern boundary, while the Ephel Dúath runs along the west and south.",
            "The guarded Black Gate stands at the valley of Udûn, one of the few routes suitable for large armies.",
            "Barad-dûr and Mount Doom stand on the Plateau of Gorgoroth."
        ]
    },
    {
        title: "Mordor History",
        image: "images/OrcArmy.png",
        imageAlt: "An army of Mordor marching to war",
        category: "Mordor",
        description: "Mordor became Sauron's stronghold and the center of his power to conquer the world.",
        details: [
            "Mount Doom was created in the First Age, and Shelob later settled in Mordor with her offspring.",
            "Sauron established his power there around the year 1000 of the Second Age.",
            "Mordor led the forces of evil in the War of the Last Alliance, which ended with Sauron's defeat and the loss of the One Ring."
        ]
    },
    {
        title: "A Visit to Mordor",
        image: "images/Saurontower.png",
        imageAlt: "Barad-dûr, the tower of Sauron",
        category: "Mordor",
        description: "For the particularly stupid traveller, Mordor offers a few unforgettable destinations, as well as horrors beyond the imagination.",
        details: [
            "Avoid the patrols while crossing the land.",
            "Learn about resistance efforts in the Sea of Núrnen.",
            "See Orodruin, also known as Mount Doom."
        ]
    },
    {
        title: "Lindon Geography",
        image: "images/LindonMap.png",
        imageAlt: "Map of Lindon",
        category: "Lindon",
        description: "The western elven realm of Lindon lies between the Blue Mountains and the Great Sea.",
        details: [
            "Lindon occupies part of Ossiriand, the only region of Beleriand to survive the War of Wrath.",
            "The Gulf of Lhûn provides a haven for ships sailing west.",
            "The River Lhûn separates Lindon from Arnor to the east."
        ]
    },
    {
        title: "Lindon History",
        image: "images/ArtisticLindon.png",
        imageAlt: "Hand-drawn elven towers in the countryside",
        category: "Lindon",
        description: "An ancient elven land that endured after the land of Beleriand was destroyed by the War of Wrath.",
        details: [
            "Founded at the beginning of the Second Age, Lindon was ruled by Gil-galad until the War of the Last Alliance.",
            "Noldor lived in Forlindon, while Sindar and Green Elves lived in Harlindon.",
            "After the war, Círdan led Lindon and built ships for elves departing for Valinor."
        ]
    },
    {
        title: "A Visit to Lindon",
        image: "images/LindonScenery.jpg",
        imageAlt: "Scenery of an elven city in Lindon",
        category: "Lindon",
        description: "Take in the scenery and traditions of the Elven lands by the sea.",
        details: [
            "Set sail from the Grey Havens.",
            "Listen to the poetry of the elves.",
            "Explore the craft of elven blacksmiths."
        ]
    }
];

const galleryGrid = document.querySelector("#gallery-grid");
const galleryStatus = document.querySelector("#gallery-status");
const filterButtons = document.querySelectorAll(".filter-button");
const sortSelect = document.querySelector("#gallery-sort");

function createElement(tagName, className, text) {
    const element = document.createElement(tagName);
    if (className) {
        element.className = className;
    }
    if (text) {
        element.textContent = text;
    }
    return element;
}

function renderGallery() {
    const selectedCategory = document.querySelector(".filter-button.is-active").dataset.category;
    const items = galleryItems.filter((item) => (
        selectedCategory === "all" || item.category === selectedCategory
    ));

    if (sortSelect.value === "az") {
        items.sort((first, second) => first.title.localeCompare(second.title));
    }

    galleryGrid.replaceChildren();

    items.forEach((item, index) => {
        const card = createElement("article", "location-card gallery-card");
        const image = createElement("img", "location-image");
        image.src = item.image;
        image.alt = item.imageAlt;
        image.loading = "lazy";

        const content = createElement("div", "location-card-content");
        content.append(createElement("p", "gallery-card-category", item.category));

        const title = createElement("h3", "", item.title);
        title.className = "gallery-card-title";
        content.append(title);
        content.append(createElement("p", "location-description", item.description));

        const detailsId = `gallery-details-${index}`;
        const detailsButton = createElement("button", "details-button", "View details");
        detailsButton.type = "button";
        detailsButton.setAttribute("aria-expanded", "false");
        detailsButton.setAttribute("aria-controls", detailsId);

        const details = createElement("ul", "location-details");
        details.id = detailsId;
        details.hidden = true;
        item.details.forEach((detail) => details.append(createElement("li", "", detail)));

        content.append(detailsButton, details);
        card.append(image, content);
        galleryGrid.append(card);
    });

    galleryStatus.textContent = `Showing ${items.length} ${items.length === 1 ? "item" : "items"}.`;
}

document.querySelector(".gallery-filters").addEventListener("click", (event) => {
    const button = event.target.closest(".filter-button");
    if (!button) {
        return;
    }

    filterButtons.forEach((filterButton) => {
        const isActive = filterButton === button;
        filterButton.classList.toggle("is-active", isActive);
        filterButton.setAttribute("aria-pressed", String(isActive));
    });
    renderGallery();
});

sortSelect.addEventListener("change", renderGallery);

galleryGrid.addEventListener("click", (event) => {
    const button = event.target.closest(".details-button");
    if (!button) {
        return;
    }

    const expanded = button.getAttribute("aria-expanded") === "true";
    button.setAttribute("aria-expanded", String(!expanded));
    button.textContent = expanded ? "View details" : "Hide details";
    document.getElementById(button.getAttribute("aria-controls")).hidden = expanded;
});

renderGallery();