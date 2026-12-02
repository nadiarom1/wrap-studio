
const vehicles = {
    civic: {
        name: "2020 Honda Civic",
        type: "Sport Sedan",
        body: "M34 169 Q30 148 56 140 L131 122 L187 76 Q202 66 230 66 L315 69 Q337 70 356 89 L407 125 L461 137 Q478 142 481 162 L483 186 L35 186Z",
        windows: "M145 121 L194 81 Q205 75 229 75 L311 78 Q330 79 344 94 L385 122Z",
        wheels: [112, 400]
    },

    accord: {
        name: "2019 Honda Accord",
        type: "Midsize Sedan",
        body: "M20 171 Q18 151 42 141 L122 123 L184 79 Q201 68 230 68 L318 70 Q342 73 363 94 L412 123 L471 134 Q490 139 493 163 L492 186 L20 186Z",
        windows: "M140 121 L193 84 Q207 77 232 77 L316 79 Q338 84 349 98 L393 121Z",
        wheels: [105, 409]
    },

    mustang: {
        name: "2020 Ford Mustang",
        type: "Muscle Coupe",
        body: "M20 170 L31 144 L163 132 L209 81 Q224 64 251 65 L310 73 Q335 81 360 108 L396 132 L474 139 L490 157 L487 185 L22 185Z",
        windows: "M183 130 L220 87 Q235 74 254 76 L306 84 Q327 91 345 113 L362 130Z",
        wheels: [106, 408]
    }
};

const vehicleSelect = document.getElementById("vehicle");
const carPreview = document.getElementById("car-preview");
const vehicleName = document.getElementById("vehicle-name");
const vehicleType = document.getElementById("vehicle-type");
const resetButton = document.getElementById("reset");

// Create an illustrated wheel.
function createWheel(x) {
    let spokes = "";

    for (let angle = 0; angle < 360; angle += 60) {
        spokes += `
            <rect
                x="${x - 4}"
                y="160"
                width="8"
                height="25"
                fill="#b1b5ba"
                transform="rotate(${angle} ${x} 185)"
            />
        `;
    }

    return `
        <circle cx="${x}" cy="185" r="41" fill="#111214"/>
        <circle cx="${x}" cy="185" r="29"
                fill="#35383c" stroke="#92969a" stroke-width="2"/>
        ${spokes}
        <circle cx="${x}" cy="185" r="9" fill="#74797e"/>
    `;
}

// Update the vehicle preview.
function updateVehicle() {
    const car = vehicles[vehicleSelect.value];

    vehicleName.textContent = car.name;
   vehicleType.textContent = car.type;

// Display realistic vehicle images
carPreview.innerHTML = `
    <img src="images/${vehicleSelect.value}.png"
         alt="${car.name}"
         class="realistic-car"
         id="vehicle-image">
`;
return;



    carPreview.innerHTML = `
        <svg viewBox="0 0 510 270"
             role="img"
             aria-label="Illustrated side view of ${car.name}"
             xmlns="http://www.w3.org/2000/svg">

            <defs>
                <linearGradient id="paint"
                    x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#e4e6e8"/>
                    <stop offset="45%" stop-color="#959da5"/>
                    <stop offset="70%" stop-color="#c0c5cc"/>
                    <stop offset="100%" stop-color="#50565e"/>
                </linearGradient>
            </defs>

            <ellipse cx="255" cy="216" rx="242" ry="13"
                     fill="#000" opacity=".5"/>

            <path id="car-body"
                  d="${car.body}"
                  fill="url(#paint)"
                  stroke="#c1c4c8"/>

            <path d="${car.windows}"
                  fill="#202d37"
                  stroke="#666d73"
                  stroke-width="3"/>

            <path d="M264 77 L262 122"
                  stroke="#111" stroke-width="8"/>

            <path d="M42 157 L469 157"
                  stroke="#484e55"/>

            <path d="M38 144 L73 139 L58 152 L34 154Z"
                  fill="#d5f4ff"/>

            <path d="M450 139 L476 147 L480 156 L454 151Z"
                  fill="#b31d28"/>

            ${createWheel(car.wheels[0])}
            ${createWheel(car.wheels[1])}

            <line x1="10" y1="228" x2="500" y2="228"
                  stroke="#8fba42" opacity=".5"/>

        </svg>
    `;
}

// Change the vehicle when the user selects an option.
vehicleSelect.addEventListener("change", updateVehicle);

// Reset the selection to the original vehicle.
resetButton.addEventListener("click", function () {
    vehicleSelect.value = "civic";
    updateVehicle();
});

// Display the default vehicle when the page loads.
updateVehicle();

// English and Spanish translations
const translations = {
    en: {
        tagline: "Your Car. Your Style.",
        eyebrow: "THE CUSTOMIZATION EXPERIENCE",
        heading: "Build Your Vision.",
        description: "Explore different styles and personalize your vehicle.",
        preview: "01 / VEHICLE PREVIEW",
        configure: "Configure",
        selectVehicle: "Select Vehicle",
        wrapColor: "Wrap Color",
        wrapFinish: "Wrap Finish",
        wheelStyle: "Wheel Style",
        suspension: "Suspension",
        comingSoon: "Coming soon",
        reset: "Reset Customization",
        civic: "Sport Sedan",
        accord: "Midsize Sedan",
        mustang: "Muscle Coupe",
        footer: "Wrap Studio | WEB-110 Vibe Coding Project",
        disclaimer: "Illustrative vehicle previews",
        imageLabel: "Illustrated side view of"
    },

    es: {
        tagline: "Tu Auto. Tu Estilo.",
        eyebrow: "LA EXPERIENCIA DE PERSONALIZACIÓN",
        heading: "Haz Realidad Tu Visión.",
        description: "Explora diferentes estilos y personaliza tu vehículo.",
        preview: "01 / VISTA PREVIA DEL VEHÍCULO",
        configure: "Personalizar",
        selectVehicle: "Seleccionar Vehículo",
        wrapColor: "Color del Vinilo",
        wrapFinish: "Acabado del Vinilo",
        wheelStyle: "Estilo de Rines",
        suspension: "Suspensión",
        comingSoon: "Próximamente",
        reset: "Restablecer Personalización",
        civic: "Sedán Deportivo",
        accord: "Sedán Mediano",
        mustang: "Coupé Deportivo",
        footer: "Wrap Studio | Proyecto de Vibe Coding WEB-110",
        disclaimer: "Vistas previas ilustrativas de vehículos",
        imageLabel: "Vista lateral ilustrada de"
    }
};

let currentLanguage = localStorage.getItem("wrapLanguage") === "es"
    ? "es" : "en";

// Translate vehicle information
function translateVehicle() {
    vehicleType.textContent =
        translations[currentLanguage][vehicleSelect.value];

    const carImage = carPreview.querySelector("svg");

    if (carImage) {
        carImage.setAttribute(
            "aria-label",
            translations[currentLanguage].imageLabel +
            " " + vehicles[vehicleSelect.value].name
        );
    }
}

// Change the website language
function changeLanguage(language) {
    currentLanguage = language;
    const t = translations[language];

    document.documentElement.lang = language;

    document.getElementById("tagline").textContent = t.tagline;
    document.querySelector(".eyebrow").textContent = t.eyebrow;
    document.querySelector(".intro h2").textContent = t.heading;
    document.querySelector(".intro p:last-child").textContent = t.description;
    document.querySelector(".section-label").textContent = t.preview;
    document.querySelector(".controls h2").textContent = t.configure;
    document.querySelector('label[for="vehicle"]').textContent = t.selectVehicle;

    
// Translate customization headings independently

document.getElementById("color-options")
    .closest(".control-group")
    .querySelector("h3").textContent = t.wrapColor;

document.querySelector(".finish-options")
    .closest(".control-group")
    .querySelector("h3").textContent = t.wrapFinish;

document.getElementById("rim-design-heading").textContent =
    language === "es" ? "Diseño de Rines" : "Rim Design";

document.querySelector(".wheel-options")
    .closest(".control-group")
    .querySelector("h3").textContent =
    language === "es" ? "Color de Rines" : "Rim Color";

document.getElementById("tint-heading").textContent =
    language === "es" ? "Polarizado" : "Window Tint";

document.getElementById("suspension-heading").textContent =
    t.suspension;

document.getElementById("camber-heading").textContent =
    language === "es" ? "Caída de Ruedas" : "Camber";

document.getElementById("chrome-heading").textContent =
    language === "es"
    ? "Eliminación de Cromados"
    : "Chrome Delete";


    document.querySelectorAll(".coming-soon").forEach(function(element) {
        element.textContent = t.comingSoon;
    });

    resetButton.textContent = t.reset;

    document.querySelector("footer p:first-child").textContent = t.footer;
    document.querySelector("footer p:last-child").textContent = t.disclaimer;

    document.getElementById("english").classList.toggle(
        "active", language === "en"
    );

    document.getElementById("spanish").classList.toggle(
        "active", language === "es"
    );

    document.getElementById("english").setAttribute(
        "aria-pressed", language === "en"
    );

    document.getElementById("spanish").setAttribute(
        "aria-pressed", language === "es"
    );

    translateVehicle();

    localStorage.setItem("wrapLanguage", language);
}

// Language button events
document.getElementById("english").addEventListener("click", function() {
    changeLanguage("en");
});

document.getElementById("spanish").addEventListener("click", function() {
    changeLanguage("es");
});

// Keep vehicle information in the selected language
vehicleSelect.addEventListener("change", translateVehicle);
resetButton.addEventListener("click", translateVehicle);

// Load the saved language preference
changeLanguage(currentLanguage);

// ==================================
// WRAP COLOR CUSTOMIZATION
// ==================================

const wrapColors = [
    { en: "Metallic Silver", es: "Plata Metálico", hex: "#b8bec5" },
    { en: "Burgundy Red", es: "Rojo Vino", hex: "#751b35" },
    { en: "Midnight Black", es: "Negro Medianoche", hex: "#252529" },
    { en: "Pearl White", es: "Blanco Perla", hex: "#f1f1e9" },
    { en: "Racing Blue", es: "Azul Deportivo", hex: "#254da5" },
    { en: "Olive Green", es: "Verde Olivo", hex: "#596345" },
    { en: "Nardo Gray", es: "Gris Nardo", hex: "#85898d" },
    { en: "Sunset Orange", es: "Naranja Atardecer", hex: "#e76b29" },
    { en: "Lime Green", es: "Verde Lima", hex: "#8fba42" },
    { en: "Royal Purple", es: "Morado Real", hex: "#69438c" }
];

let selectedWrap = "#b8bec5";

const colorOptions = document.getElementById("color-options");
const customColor = document.getElementById("custom-color");
const selectedColorText = document.getElementById("selected-color");

// Display available color swatches
function renderColorOptions() {
    colorOptions.innerHTML = "";

    wrapColors.forEach(function(color) {
        const button = document.createElement("button");

        button.type = "button";
        button.className = "color-swatch";
        button.style.backgroundColor = color.hex;
        button.title = color[currentLanguage];

        button.setAttribute(
            "aria-label", color[currentLanguage]
        );

        button.setAttribute(
            "aria-pressed", color.hex === selectedWrap
        );

        if (color.hex === selectedWrap) {
            button.classList.add("selected");
        }

        button.addEventListener("click", function() {
            selectedWrap = color.hex;
            customColor.value = color.hex;
            applyWrapColor();
        });

        colorOptions.appendChild(button);
    });
}

// Apply color to the vehicle body mask
function applyWrapColor() {
    const vehicle = vehicleSelect.value;

    carPreview.innerHTML = `
        <div class="vehicle-layer">
            <img src="images/${vehicle}.png"
                 alt="${currentLanguage === 'es' ? 'Vista previa personalizada de' : 'Customized preview of'} ${vehicles[vehicle].name}"
                 class="realistic-car">

            <div class="wrap-overlay"
                 aria-hidden="true"
                 style="
                    background-color: ${selectedWrap};
                    --body-mask: url('images/${vehicle}-mask.png');
                    opacity: ${selectedWrap === "#b8bec5" ? 0 : 0.9};
                 ">
            </div>
        </div>
    `;

    updateColorLabels();
    renderColorOptions();
}

// Translate color information
function updateColorLabels() {
    const color = wrapColors.find(function(item) {
        return item.hex === selectedWrap;
    });

    const prefix = currentLanguage === "es"
        ? "Color seleccionado: "
        : "Selected color: ";

    selectedColorText.textContent = prefix +
        (color ? color[currentLanguage] : selectedWrap.toUpperCase());

    document.getElementById("custom-color-label").textContent =
        currentLanguage === "es"
        ? "Color personalizado"
        : "Custom Color";
}

// Custom color picker
customColor.addEventListener("input", function() {
    selectedWrap = customColor.value;
    applyWrapColor();
});

// Preserve color when switching vehicles
vehicleSelect.addEventListener("change", applyWrapColor);

// Reset wrap color
resetButton.addEventListener("click", function() {
    selectedWrap = "#b8bec5";
    customColor.value = selectedWrap;
    applyWrapColor();
});

// Update color translations
document.getElementById("english").addEventListener("click", function() {
    updateColorLabels();
    renderColorOptions();
});

document.getElementById("spanish").addEventListener("click", function() {
    updateColorLabels();
    renderColorOptions();
});

// Initialize wrap customization
applyWrapColor();

// ==================================
// WRAP FINISH CUSTOMIZATION
// ==================================

let selectedFinish = "gloss";

const finishButtons = document.querySelectorAll(".finish-btn");

const finishTranslations = {
    en: {
        gloss: "Gloss",
        satin: "Satin",
        matte: "Matte"
    },
    es: {
        gloss: "Brillante",
        satin: "Satinado",
        matte: "Mate"
    }
};

// Apply the selected finish
function applyWrapFinish() {
    carPreview.dataset.finish = selectedFinish;

    finishButtons.forEach(function(button) {
        const isSelected =
            button.dataset.finish === selectedFinish;

        button.classList.toggle("selected", isSelected);

        button.setAttribute("aria-pressed", isSelected);
    });
}

// Finish button events
finishButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        selectedFinish = button.dataset.finish;
        applyWrapFinish();
    });
});

// Translate finish buttons
function translateFinishButtons() {
    finishButtons.forEach(function(button) {
        button.textContent =
            finishTranslations[currentLanguage][button.dataset.finish];
    });
}

document.getElementById("english").addEventListener(
    "click", translateFinishButtons
);

document.getElementById("spanish").addEventListener(
    "click", translateFinishButtons
);

// Reset to the original finish
resetButton.addEventListener("click", function() {
    selectedFinish = "gloss";
    applyWrapFinish();
});

// Initialize finish customization
applyWrapFinish();
translateFinishButtons();

// ==================================
// WHEEL CUSTOMIZATION
// ==================================

let selectedWheel = "factory";

const wheelButtons = document.querySelectorAll(".wheel-btn");

const wheelStyles = {
    factory: {
        en: "Factory",
        es: "Original",
        color: "transparent"
    },
    black: {
        en: "Gloss Black",
        es: "Negro Brillante",
        color: "#171719"
    },
    chrome: {
        en: "Chrome",
        es: "Cromado",
        color: "#e5e7eb"
    },
    bronze: {
        en: "Bronze",
        es: "Bronce",
        color: "#b18a55"
    }
};

// Apply the selected wheel color
function applyWheelStyle() {
    const vehicleLayer =
        carPreview.querySelector(".vehicle-layer");

    if (!vehicleLayer) return;

    const oldOverlay =
        vehicleLayer.querySelector(".wheel-overlay");

    if (oldOverlay) {
        oldOverlay.remove();
    }

    const overlay = document.createElement("div");

    overlay.className = "wheel-overlay";
    overlay.dataset.wheel = selectedWheel;

    overlay.setAttribute("aria-hidden", "true");

    overlay.style.backgroundColor =
        wheelStyles[selectedWheel].color;

    overlay.style.setProperty(
        "--wheel-mask",
        `url('images/${vehicleSelect.value}-wheel-mask.png')`
    );

    vehicleLayer.appendChild(overlay);

    wheelButtons.forEach(function(button) {
        const isSelected =
            button.dataset.wheel === selectedWheel;

        button.classList.toggle("selected", isSelected);
        button.setAttribute("aria-pressed", isSelected);
    });
}

// Wheel button events
wheelButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        selectedWheel = button.dataset.wheel;
        applyWheelStyle();
    });
});

// Preserve wheel selection when the preview changes
const originalApplyWrapColor = applyWrapColor;

applyWrapColor = function() {
    originalApplyWrapColor();
    applyWheelStyle();
};

vehicleSelect.addEventListener("change", applyWheelStyle);
customColor.addEventListener("input", applyWheelStyle);

// Translate wheel buttons
function translateWheelButtons() {
    wheelButtons.forEach(function(button) {
        button.textContent =
            wheelStyles[button.dataset.wheel][currentLanguage];
    });
}

document.getElementById("english").addEventListener(
    "click", translateWheelButtons
);

document.getElementById("spanish").addEventListener(
    "click", translateWheelButtons
);

// Reset wheels
resetButton.addEventListener("click", function() {
    selectedWheel = "factory";
    applyWheelStyle();
});

// Initialize wheel customization
applyWheelStyle();
translateWheelButtons();

// ==================================
// WINDOW TINT CUSTOMIZATION
// ==================================

let selectedTint = "factory";

const tintButtons = document.querySelectorAll(".tint-btn");

const tintStyles = {
    factory: {
        en: "Factory",
        es: "Original",
        opacity: 0
    },
    light: {
        en: "Light (50%)",
        es: "Claro (50%)",
        opacity: 0.30
    },
    medium: {
        en: "Medium (35%)",
        es: "Medio (35%)",
        opacity: 0.55
    },
    dark: {
        en: "Dark (5%)",
        es: "Oscuro (5%)",
        opacity: 0.88
    }
};

// Apply window tint
function applyWindowTint() {
    const vehicleLayer =
        carPreview.querySelector(".vehicle-layer");

    if (!vehicleLayer) return;

    const oldOverlay =
        vehicleLayer.querySelector(".tint-overlay");

    if (oldOverlay) {
        oldOverlay.remove();
    }

    const overlay = document.createElement("div");

    overlay.className = "tint-overlay";
    overlay.setAttribute("aria-hidden", "true");

    overlay.style.opacity =
        tintStyles[selectedTint].opacity;

    overlay.style.setProperty(
        "--window-mask",
        `url('images/${vehicleSelect.value}-window-mask.png')`
    );

    vehicleLayer.appendChild(overlay);

    tintButtons.forEach(function(button) {
        const isSelected =
            button.dataset.tint === selectedTint;

        button.classList.toggle("selected", isSelected);
        button.setAttribute("aria-pressed", isSelected);
    });
}

// Tint button events
tintButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        selectedTint = button.dataset.tint;
        applyWindowTint();
    });
});

// Preserve tint when changing other customizations
const previousApplyWrapColor = applyWrapColor;

applyWrapColor = function() {
    previousApplyWrapColor();
    applyWindowTint();
};

vehicleSelect.addEventListener("change", applyWindowTint);
customColor.addEventListener("input", applyWindowTint);

// Translate tint buttons
function translateTintButtons() {
    document.getElementById("tint-heading").textContent =
        currentLanguage === "es"
        ? "Polarizado"
        : "Window Tint";

    tintButtons.forEach(function(button) {
        button.textContent =
            tintStyles[button.dataset.tint][currentLanguage];
    });
}

document.getElementById("english").addEventListener(
    "click", translateTintButtons
);

document.getElementById("spanish").addEventListener(
    "click", translateTintButtons
);

// Reset window tint
resetButton.addEventListener("click", function() {
    selectedTint = "factory";
    applyWindowTint();
});

// Initialize window tint
applyWindowTint();
translateTintButtons();

// ==================================
// SUSPENSION CUSTOMIZATION
// ==================================

let selectedSuspension = "stock";

const suspensionButtons =
    document.querySelectorAll(".suspension-btn");


const suspensionStyles = {
    stock: {
        en: "Stock",
        es: "Original",
        drop: "0%"
    },
    lowered: {
        en: "Lowered",
        es: "Rebajado",
        drop: "1.5%"
    },
    slammed: {
        en: "Slammed",
        es: "Súper Bajo",
        drop: "3%"
    }
};


// Apply suspension height
function applySuspension() {
    const layer =
        carPreview.querySelector(".vehicle-layer");

    if (!layer) return;

    // Remove previous suspension effects
    const oldWheels =
        layer.querySelector(".stance-wheels");

    if (oldWheels) oldWheels.remove();

    const oldBody =
        layer.querySelector(".stance-body");

    if (oldBody) {
        while (oldBody.firstChild) {
            layer.appendChild(oldBody.firstChild);
        }
        oldBody.remove();
    }

    if (selectedSuspension !== "stock") {
        const vehicle = vehicleSelect.value;

        const body = document.createElement("div");
        body.className = "stance-body";

        body.style.setProperty(
            "--stance-mask",
            `url('images/${vehicle}-stance-body.png')`
        );

        body.style.setProperty(
            "--suspension-drop",
            suspensionStyles[selectedSuspension].drop
        );

        const wheels = document.createElement("div");
        wheels.className = "stance-wheels";
        wheels.setAttribute("aria-hidden", "true");

        wheels.style.backgroundImage =
            `url('images/${vehicle}.png')`;

        wheels.style.setProperty(
            "--stance-mask",
            `url('images/${vehicle}-stance-wheels.png')`
        );

        const rimOverlay =
            layer.querySelector(".wheel-overlay");

        const rimCopy = rimOverlay
            ? rimOverlay.cloneNode(true)
            : null;

        if (rimOverlay) rimOverlay.remove();

        Array.from(layer.children).forEach(function(element) {
            body.appendChild(element);
        });

        if (rimCopy) wheels.appendChild(rimCopy);

        layer.appendChild(wheels);
        layer.appendChild(body);
    }

    suspensionButtons.forEach(function(button) {
        const isSelected =
            button.dataset.suspension === selectedSuspension;

        button.classList.toggle("selected", isSelected);
        button.setAttribute("aria-pressed", isSelected);
    });
}

// Suspension button events
suspensionButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        selectedSuspension = button.dataset.suspension;
        applyWrapColor();
    });
});

// Preserve suspension during customization
const wrapBeforeSuspension = applyWrapColor;

applyWrapColor = function() {
    wrapBeforeSuspension();
    applySuspension();
};

// Rebuild the preview after other changes
vehicleSelect.addEventListener("change", function() {
    applyWrapColor();
});

wheelButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        applyWrapColor();
    });
});

tintButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        applyWrapColor();
    });
});

// Translate suspension buttons
function translateSuspensionButtons() {
    suspensionButtons.forEach(function(button) {
        button.textContent =
            suspensionStyles[button.dataset.suspension][currentLanguage];
    });
}

document.getElementById("english").addEventListener(
    "click", translateSuspensionButtons
);

document.getElementById("spanish").addEventListener(
    "click", translateSuspensionButtons
);

// Reset suspension
resetButton.addEventListener("click", function() {
    selectedSuspension = "stock";
    applyWrapColor();
});

// Initialize suspension
applyWrapColor();
translateSuspensionButtons();

// ==================================
// CAMBER CUSTOMIZATION
// ==================================

let selectedCamber = "stock";

const camberButtons =
    document.querySelectorAll(".camber-btn");

const camberStyles = {
    stock: {
        en: "Stock",
        es: "Original",
        angle: 0
    },
    moderate: {
        en: "Moderate",
        es: "Moderada",
        angle: 5
    },
    aggressive: {
        en: "Aggressive",
        es: "Agresiva",
        angle: 15
    }
};

// Approximate wheel pivot positions
const wheelPositions = {
    civic: {
        front: "58% 69%",
        rear: "90% 65%",
        far: "15% 75%"
    },
    accord: {
        front: "57% 75%",
        rear: "90% 68%",
        far: "14% 79%"
    },
    mustang: {
        front: "57% 73%",
        rear: "90% 66%",
        far: "14% 79%"
    }
};

// Apply camber effect
function applyCamber() {
    const layer =
        carPreview.querySelector(".vehicle-layer");

    if (!layer) return;

    if (selectedCamber !== "stock") {

        const vehicle = vehicleSelect.value;

        // Create separate body and wheel layers
        if (!layer.querySelector(".stance-body")) {

            const previousSuspension = selectedSuspension;

            selectedSuspension = "lowered";
            applySuspension();
            selectedSuspension = previousSuspension;

            const body = layer.querySelector(".stance-body");

            if (body) {
                body.style.setProperty(
                    "--suspension-drop", "0%"
                );
            }
        }

        const wheels = layer.querySelector(".stance-wheels");

        if (wheels) {

            const rimOverlay =
                wheels.querySelector(".wheel-overlay");

            const rimCopy = rimOverlay
                ? rimOverlay.cloneNode(true)
                : null;

            wheels.style.backgroundImage = "none";
            wheels.style.maskImage = "none";
            wheels.style.webkitMaskImage = "none";

            wheels.innerHTML = "";

            ["far", "rear", "front"].forEach(function(position) {

                const wheel = document.createElement("div");

                wheel.className = "camber-wheel";

                wheel.style.backgroundImage =
                    `url('images/${vehicle}.png')`;

                wheel.style.setProperty(
                    "--camber-mask",
                    `url('images/${vehicle}-camber-${position}.png')`
                );

                wheel.style.transformOrigin =
                    wheelPositions[vehicle][position];

                const angle =
                    camberStyles[selectedCamber].angle;

                wheel.style.transform =
                    `skewX(${position === "far" ? -angle : angle}deg)`;

                if (rimCopy) {
                    wheel.appendChild(rimCopy.cloneNode(true));
                }

                wheels.appendChild(wheel);
            });
        }
    }

    suspensionButtons.forEach(function(button) {
        const active =
            button.dataset.suspension === selectedSuspension;

        button.classList.toggle("selected", active);
        button.setAttribute("aria-pressed", active);
    });

    camberButtons.forEach(function(button) {
        const active =
            button.dataset.camber === selectedCamber;

        button.classList.toggle("selected", active);
        button.setAttribute("aria-pressed", active);
    });
}

// Camber button events
camberButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        selectedCamber = button.dataset.camber;
        applyWrapColor();
    });
});

// Preserve camber during other modifications
const wrapBeforeCamber = applyWrapColor;

applyWrapColor = function() {
    wrapBeforeCamber();
    applyCamber();
};

// Translate camber controls
function translateCamberButtons() {

    document.getElementById("camber-heading").textContent =
        currentLanguage === "es"
        ? "Caída de Ruedas"
        : "Camber";

    camberButtons.forEach(function(button) {
        button.textContent =
            camberStyles[button.dataset.camber][currentLanguage];
    });
}

document.getElementById("english").addEventListener(
    "click", translateCamberButtons
);

document.getElementById("spanish").addEventListener(
    "click", translateCamberButtons
);

// Reset camber
resetButton.addEventListener("click", function() {
    selectedCamber = "stock";
    applyWrapColor();
});

// Initialize camber
applyWrapColor();
translateCamberButtons();

// ==================================
// CHROME DELETE CUSTOMIZATION
// ==================================

let selectedChrome = "factory";

const chromeButtons =
    document.querySelectorAll(".chrome-btn");

const chromeStyles = {
    factory: {
        en: "Original",
        es: "Original",
        opacity: 0
    },
    blackout: {
        en: "Blackout",
        es: "Negro",
        opacity: 0.90
    }
};

// Apply chrome delete
function applyChromeDelete() {
    const layer =
        carPreview.querySelector(".vehicle-layer");

    if (!layer) return;

    // Remove previous chrome overlay
    layer.querySelectorAll(".chrome-overlay").forEach(function(overlay) {
    overlay.remove();
});


    // Keep chrome aligned with lowered suspension
    const body =
        layer.querySelector(".stance-body") || layer;

    const overlay = document.createElement("div");

    overlay.className = "chrome-overlay";
    overlay.setAttribute("aria-hidden", "true");

    overlay.style.opacity =
        chromeStyles[selectedChrome].opacity;

    overlay.style.setProperty(
        "--chrome-mask",
        `url('images/${vehicleSelect.value}-chrome-mask.png')`
    );

    body.appendChild(overlay);

    chromeButtons.forEach(function(button) {
        const active =
            button.dataset.chrome === selectedChrome;

        button.classList.toggle("selected", active);
        button.setAttribute("aria-pressed", active);
    });
}

// Chrome delete button events
chromeButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        selectedChrome = button.dataset.chrome;
        applyChromeDelete();
    });
});

// Preserve chrome delete during customization
const wrapBeforeChrome = applyWrapColor;

applyWrapColor = function() {
    wrapBeforeChrome();
    applyChromeDelete();
};

// Translate chrome delete controls
function translateChromeButtons() {
    document.getElementById("chrome-heading").textContent =
        currentLanguage === "es"
        ? "Eliminación de Cromados"
        : "Chrome Delete";

    chromeButtons.forEach(function(button) {
        button.textContent =
            chromeStyles[button.dataset.chrome][currentLanguage];
    });
}

document.getElementById("english").addEventListener(
    "click", translateChromeButtons
);

document.getElementById("spanish").addEventListener(
    "click", translateChromeButtons
);

// Reset chrome delete
resetButton.addEventListener("click", function() {
    selectedChrome = "factory";
    applyWrapColor();
});

// Initialize chrome delete
applyChromeDelete();
translateChromeButtons();

// ==================================
// CUSTOM RIM DESIGNS
// ==================================

let selectedRimDesign = "factory";

const rimDesignButtons =
    document.querySelectorAll(".rim-design-btn");

const rimDesigns = {
    factory: {
        en: "Factory",
        es: "Original",
        spokes: 0
    },
    sport: {
        en: "Sport",
        es: "Deportivo",
        spokes: 5
    },
    multispoke: {
        en: "Multi-spoke",
        es: "Multirradio",
        spokes: 20
    },
    deepdish: {
        en: "Deep Dish",
        es: "Labio Profundo",
        spokes: 6
    }
};

// Rim design colors
const rimDesignColors = {
    factory: "#a4a9ae",
    black: "#292b2e",
    chrome: "#e5e7eb",
    bronze: "#b18a55"
};

// Generate a custom SVG rim
function createCustomRim(design, color, id) {

    const spokeCount = rimDesigns[design].spokes;
    const metal = rimDesignColors[color];
const caliperColor = {
    factory: "#777777",
    red: "#d92332",
    yellow: "#efc52b",
    blue: "#2464dd",
    green: "#8fba42"
}[document.querySelector(".caliper-btn.selected")
    ?.dataset.caliper || "factory"];
    let spokes = "";

    for (let i = 0; i < spokeCount; i++) {

        const angle = i * 360 / spokeCount;

        const spokeWidth =
            design === "sport" ? 12 : 5;

        const spokeTop =
            design === "deepdish" ? 25 : 12;

        spokes += `
            <path
                d="M${60 - spokeWidth / 2} 60
                   L${60 - spokeWidth} ${spokeTop}
                   L${60 + spokeWidth} ${spokeTop}
                   L${60 + spokeWidth / 2} 60Z"
                fill="url(#metal-${id})"
                transform="rotate(${angle} 60 60)"
            />
        `;
    }

    return `
        <svg viewBox="0 0 120 120" preserveAspectRatio="none"
             xmlns="http://www.w3.org/2000/svg"
             aria-hidden="true">

            <defs>
                <linearGradient id="metal-${id}"
                    x1="0" y1="0" x2="1" y2="1">

                    <stop offset="0%"
                          stop-color="${metal}"/>

                    <stop offset="40%"
                          stop-color="${metal}"/>

                    <stop offset="55%"
                          stop-color="#ffffff"
                          stop-opacity=".25"/>

                    <stop offset="75%"
                          stop-color="${metal}"/>

                    <stop offset="100%"
                          stop-color="#444444"/>

                </linearGradient>
            </defs>

            <circle cx="60" cy="60" r="57"
                    fill="#202124"/>

            <circle cx="60" cy="60" r="52"
                    fill="#292929"
                    stroke="url(#metal-${id})"
                    stroke-width="${design === "deepdish" ? 10 : 4}"/>

            <circle cx="60" cy="60" r="36"
                    fill="#454545"
                    stroke="#666666"/>

           <path d="M88 36 Q101 36 101 46
         L101 73 Q98 83 88 83
         L81 73 L81 46 Z"
      fill="${caliperColor}"
      stroke="#222222"
      stroke-width="1.5"/>

<path d="M89 44 L94 44 L94 74 L89 74"
      fill="none"
      stroke="#ffffff"
      stroke-width="2"
      opacity=".3"/>

${spokes}

            <circle cx="60" cy="60" r="15"
                    fill="url(#metal-${id})"
                    stroke="#777777"/>

            <circle cx="60" cy="60" r="6"
                    fill="#222222"/>

        </svg>
    `;
}

// ==================================
// CUSTOM RIM POSITIONING
// ==================================

const rimPositions = {
    
civic: {
    front: {
        x: 58,
        y: 69.5,
        width: 10.5,
        height: 21,
        rotation: 5
    },
    rear: {
        x: 90.5,
        y: 64.5,
        width: 7,
        height: 18,
        rotation: 5
    }
},


   accord: {
    front: {
        x: 57.8,
        y: 75.2,
        width: 11,
        height: 32,
        rotation: 8
    },
    rear: {
        x: 90,
        y: 67,
        width: 7.5,
        height: 26,
        rotation: 5
    }
},

    mustang: {
    front: {
        x: 57.2,
        y: 73,
        width: 12,
        height: 35,
        rotation: 8
    },
    rear: {
        x: 90,
        y: 66,
        width: 7.8,
        height: 30,
        rotation: 5
    }
}
};

// Apply custom rim design
function applyRimDesign() {

    const layer =
        carPreview.querySelector(".vehicle-layer");

    if (!layer) return;

    // Remove previous custom rims
    layer.querySelectorAll(".custom-rim").forEach(function(rim) {
        rim.remove();
    });

    if (selectedRimDesign !== "factory") {

        const vehicle = vehicleSelect.value;

        const wheels =
            layer.querySelector(".stance-wheels") || layer;

        ["front", "rear"].forEach(function(position) {

            const settings =
                rimPositions[vehicle][position];

            const rim = document.createElement("div");

            rim.className = "custom-rim";

            rim.setAttribute("aria-hidden", "true");

            rim.style.left = settings.x + "%";
            rim.style.top = settings.y + "%";
            rim.style.width = settings.width + "%";
            rim.style.height = settings.height + "%";

            rim.style.transform =
                `translate(-50%, -50%)
                 rotate(${settings.rotation}deg)`;

            rim.innerHTML = createCustomRim(
                selectedRimDesign,
                selectedWheel,
                vehicle + "-" + position
            );

            // Follow the corresponding camber wheel
            const camberWheel =
                wheels.querySelector(
                    position === "front"
                    ? ".camber-wheel:nth-child(3)"
                    : ".camber-wheel:nth-child(2)"
                );

            if (camberWheel) {
                camberWheel.appendChild(rim);
            } else {
                wheels.appendChild(rim);
            }
        });
    }

    rimDesignButtons.forEach(function(button) {

        const active =
            button.dataset.design === selectedRimDesign;

        button.classList.toggle("selected", active);

        button.setAttribute("aria-pressed", active);
    });
}

// Rim design button events
rimDesignButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        selectedRimDesign = button.dataset.design;

        applyRimDesign();
    });
});

// Preserve custom rims during other modifications
const wrapBeforeRimDesign = applyWrapColor;

applyWrapColor = function() {
    wrapBeforeRimDesign();
    applyRimDesign();
};

// Keep rim colors synchronized
wheelButtons.forEach(function(button) {

    button.addEventListener("click", function() {
        applyWrapColor();
    });
});

// Translate rim design buttons
function translateRimDesignButtons() {

    rimDesignButtons.forEach(function(button) {

        button.textContent =
            rimDesigns[button.dataset.design][currentLanguage];
    });
}

document.getElementById("english").addEventListener(
    "click", translateRimDesignButtons
);

document.getElementById("spanish").addEventListener(
    "click", translateRimDesignButtons
);

// Reset custom rim design
resetButton.addEventListener("click", function() {

    selectedRimDesign = "factory";

    applyWrapColor();
});

// Initialize rim design
applyRimDesign();
translateRimDesignButtons();
// ==================================
// BRAKE CALIPER CUSTOMIZATION
// ==================================

const caliperButtons =
    document.querySelectorAll(".caliper-btn");

const caliperTranslations = {
    en: {
        factory: "Factory",
        red: "Racing Red",
        yellow: "Sport Yellow",
        blue: "Electric Blue",
        green: "Lime Green"
    },
    es: {
        factory: "Original",
        red: "Rojo Deportivo",
        yellow: "Amarillo Deportivo",
        blue: "Azul Eléctrico",
        green: "Verde Lima"
    }
};

// Select caliper color
function selectCaliper(color) {

    caliperButtons.forEach(function(button) {

        const active =
            button.dataset.caliper === color;

        button.classList.toggle("selected", active);

        button.setAttribute("aria-pressed", active);
    });

    applyRimDesign();
}

// Caliper button events
caliperButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        selectCaliper(button.dataset.caliper);
    });
});

// Translate caliper controls
function translateCaliperButtons() {

    document.getElementById("caliper-heading").textContent =
        currentLanguage === "es"
        ? "Color de Calipers"
        : "Brake Caliper Color";

    caliperButtons.forEach(function(button) {

        button.textContent =
            caliperTranslations[currentLanguage]
            [button.dataset.caliper];
    });
}

document.getElementById("english").addEventListener(
    "click", translateCaliperButtons
);

document.getElementById("spanish").addEventListener(
    "click", translateCaliperButtons
);

// Reset caliper color
resetButton.addEventListener("click", function() {
    selectCaliper("factory");
});

// Initialize translations
translateCaliperButtons();

// ==================================
// PREVIEW ENVIRONMENT CUSTOMIZATION
// ==================================

let selectedBackground = "studio";

const backgroundButtons =
    document.querySelectorAll(".background-btn");

const backgroundTranslations = {
    en: {
        studio: "Dark Studio",
        garage: "Garage",
        outdoor: "Outdoor",
        showroom: "White Showroom"
    },
    es: {
        studio: "Estudio Oscuro",
        garage: "Taller",
        outdoor: "Exterior",
        showroom: "Estudio Blanco"
    }
};

// Apply selected background
function applyBackground() {

    carPreview.dataset.background = selectedBackground;

    backgroundButtons.forEach(function(button) {

        const active =
            button.dataset.background === selectedBackground;

        button.classList.toggle("selected", active);
        button.setAttribute("aria-pressed", active);
    });
}

// Background button events
backgroundButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        selectedBackground = button.dataset.background;

        applyBackground();
    });
});

// Translate background controls
function translateBackgroundButtons() {

    document.getElementById("background-heading").textContent =
        currentLanguage === "es"
        ? "Ambiente de Vista Previa"
        : "Preview Environment";

    backgroundButtons.forEach(function(button) {

        button.textContent =
            backgroundTranslations[currentLanguage]
            [button.dataset.background];
    });
}

document.getElementById("english").addEventListener(
    "click", translateBackgroundButtons
);

document.getElementById("spanish").addEventListener(
    "click", translateBackgroundButtons
);

// Reset background
resetButton.addEventListener("click", function() {

    selectedBackground = "studio";

    applyBackground();
});

// Initialize background
applyBackground();
translateBackgroundButtons();
// ==================================
// SAVE MY BUILD
// ==================================

const saveBuildButton =
    document.getElementById("save-build");

function translateSaveButton() {
    saveBuildButton.textContent =
        currentLanguage === "es"
        ? "Guardar Mi Diseño"
        : "Save My Build";
}

// Export customized vehicle as PNG
async function saveBuild() {

    saveBuildButton.disabled = true;

    saveBuildButton.textContent =
        currentLanguage === "es"
        ? "Guardando..."
        : "Saving...";

    try {

        const image = await htmlToImage.toPng(carPreview, {
            pixelRatio: 2,
            cacheBust: true
        });

        const link = document.createElement("a");

        link.download =
            "wrap-studio-" + vehicleSelect.value + ".png";

        link.href = image;

        link.click();

    } catch (error) {

        console.error("Export failed:", error);

        alert(
            currentLanguage === "es"
            ? "No se pudo guardar el diseño."
            : "Unable to save your build."
        );

    } finally {

        saveBuildButton.disabled = false;

        translateSaveButton();
    }
}

// Save button event
saveBuildButton.addEventListener("click", saveBuild);

// Language translations
document.getElementById("english").addEventListener(
    "click", translateSaveButton
);

document.getElementById("spanish").addEventListener(
    "click", translateSaveButton
);

translateSaveButton();

// ==================================
// LIVE BUILD SUMMARY
// ==================================

const summaryContent =
    document.getElementById("build-summary-content");

// Get the text of a selected button
function getSelectedOption(selector) {

    const button = document.querySelector(
        selector + ".selected"
    );

    return button ? button.textContent.trim() : "—";
}

// Update the build summary
function updateBuildSummary() {

    const isSpanish = currentLanguage === "es";

    document.getElementById("summary-title").textContent =
    isSpanish ? "Tu Diseño" : "Your Build";

    const summaryItems = [
        {
            label: isSpanish ? "Color del Vinilo" : "Wrap Color",
            value: selectedColorText.textContent
                .split(":").pop().trim(),
            color: selectedWrap
        },
        {
            label: isSpanish ? "Acabado" : "Wrap Finish",
            value: getSelectedOption(".finish-btn")
        },
        {
            label: isSpanish ? "Diseño de Rines" : "Rim Design",
            value: getSelectedOption(".rim-design-btn")
        },
        {
            label: isSpanish ? "Color de Rines" : "Rim Color",
            value: getSelectedOption(".wheel-btn")
        },
        {
            label: isSpanish ? "Polarizado" : "Window Tint",
            value: getSelectedOption(".tint-btn")
        },
        {
            label: isSpanish ? "Suspensión" : "Suspension",
            value: getSelectedOption(".suspension-btn")
        },
        {
            label: isSpanish ? "Caída de Ruedas" : "Camber",
            value: getSelectedOption(".camber-btn")
        },
        {
            label: isSpanish ? "Cromados" : "Chrome Delete",
            value: getSelectedOption(".chrome-btn")
        },
        {
            label: isSpanish ? "Calipers" : "Brake Calipers",
            value: getSelectedOption(".caliper-btn")
        },
        {
            label: isSpanish ? "Ambiente" : "Environment",
            value: getSelectedOption(".background-btn")
        }
    ];

    summaryContent.innerHTML = "";

    summaryItems.forEach(function(item) {

        const card = document.createElement("div");

        card.className = "summary-item";

        const label = document.createElement("span");
        label.className = "summary-label";
        label.textContent = item.label;

        const value = document.createElement("span");
        value.className = "summary-value";

        if (item.color) {

            const swatch = document.createElement("span");

            swatch.className = "summary-swatch";
            swatch.style.backgroundColor = item.color;

            value.appendChild(swatch);
        }

        value.appendChild(
            document.createTextNode(item.value)
        );

        card.appendChild(label);
        card.appendChild(value);

        summaryContent.appendChild(card);
    });
}

// Update after customization changes
document.addEventListener("click", function() {
    updateBuildSummary();
});

vehicleSelect.addEventListener("change", updateBuildSummary);

customColor.addEventListener("input", updateBuildSummary);

// Initialize the summary
updateBuildSummary();
// ==================================
// COLLAPSIBLE BUILD SUMMARY
// ==================================

const summaryToggle =
    document.getElementById("summary-toggle");

const mobileSummary =
    window.matchMedia("(max-width: 900px)");

function setSummaryExpanded(expanded) {

    summaryToggle.setAttribute(
        "aria-expanded", expanded
    );

    summaryContent.hidden = !expanded;
}

// Expand or collapse summary
summaryToggle.addEventListener("click", function() {

    const expanded =
        summaryToggle.getAttribute("aria-expanded") === "true";

    setSummaryExpanded(!expanded);
});

// Adjust summary for screen size
function adjustSummaryLayout() {

    setSummaryExpanded(!mobileSummary.matches);
}

mobileSummary.addEventListener(
    "change", adjustSummaryLayout
);

// Initialize summary layout
adjustSummaryLayout();