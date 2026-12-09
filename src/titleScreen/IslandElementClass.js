// Island Element Class

import { elementTypes } from "./islandTypes.js";


const animHolder = document.createElement("style");

document.head.appendChild(animHolder);
let spriteAnimationCount = 0;
export class IslandElement {
    // options.phaseFrom: [left, top] of another element whose rotation phase this one
    // should share, so its sprite frames change in lockstep with that element.
    constructor(type, left, top, options = {}) {
        this.type = elementTypes.get(type);
        this.left = left;
        this.top = top;
        this.phaseFrom = options.phaseFrom;
        this.create();
    }

    create() {
        this.offsetRotation = this.createOffsetRotation();
        island.appendChild(this.offsetRotation);
        
        this.orbitingObject = this.createOrbitingObject();
        this.offsetRotation.appendChild(this.orbitingObject);
        
        this.caclAnimPercent();
    }

    caclAnimPercent() {
        const x = this.left - 50;
        const y = this.top - 50;
        const radius = Math.sqrt((x ** 2) + (y ** 2));
        const angle = calculateAngleFixedA({ x, y }, radius) || 0;

        // Sprite frames can follow another element's phase (phaseFrom), but depth always
        // follows this element's own position, so linked elements still layer correctly.
        let spriteAngle = angle;
        if (this.phaseFrom) {
            const sx = this.phaseFrom[0] - 50;
            const sy = this.phaseFrom[1] - 50;
            spriteAngle = calculateAngleFixedA({ x: sx, y: sy }, Math.hypot(sx, sy)) || 0;
        }

        // Every element shares the same depth/sprite keyframes. A negative animation-delay
        // (--phase-delay / --sprite-phase-delay in title.css) starts each one partway through
        // the cycle, according to where it sits on the island.
        this.setStyle(this.offsetRotation, {
            '--phase': angle / 360,
            '--sprite-phase': spriteAngle / 360,
            '--z-front': heightToZindex(radius),
            '--z-back': heightToZindex(-radius),
        });

        this.createSpriteAnims();
    }

    createSpriteAnims(){
        if (this.type.animation !== "rotate") return;

        // One keyframe set per element type, shared by every element of that type.
        if (!this.type.spriteAnimation) {
            const frameCount = this.type.imgSrc.length;
            // Preload every frame so the CSS keyframe animation never steps to a
            // background-image the browser hasn't fetched yet (causes a blank flash).
            // A null frame means the element is hidden for that slice of the rotation.
            this.type.imgSrc.forEach((src) => {
                if (src) new Image().src = src;
            });

            const animationName = `updateSprite${spriteAnimationCount++}`;
            const lastFrame = this.type.imgSrc[frameCount - 1];
            // Each frame is centered on its slice of the rotation, so frame i starts half a
            // slice before its center. Before frame 0 begins, the last frame is still showing.
            let keyframes = `@keyframes ${animationName} { 0% { background-image: ${cssImage(lastFrame)} }`;
            this.type.imgSrc.forEach((src, i) => {
                const percent = (100 / frameCount) * i + 100 / (frameCount * 2);
                keyframes += ` ${percent}% { background-image: ${cssImage(src)} }`;
            });
            keyframes += ` 100% { background-image: ${cssImage(lastFrame)} } }`;
            createAnimation(keyframes);
            this.type.spriteAnimation = animationName;
        }

        this.setStyle(this.orbitingObject, {
            animation: `${this.type.spriteAnimation} var(--spin-time) steps(1) infinite`,
            animationDelay: 'var(--sprite-phase-delay)',
        });
    }

    createOffsetRotation() {
        const offsetRotation = document.createElement('div');
        offsetRotation.classList.add('offset-rotation');
        this.setStyle(offsetRotation, {
            top: `${this.top}%`,
            left: `${this.left}%`,
        });
        return offsetRotation;
    }

    createOrbitingObject() {
        // Create a div element instead of an img
        const orbitingObject = document.createElement('div');

        // Apply the background image
        this.setStyle(orbitingObject, {
            
            height: this.type.height, // Set height

            width: this.type.width,   // Set width
            transform: `translate(${this.type.offsetX}, ${this.type.offsetY})`, // Position
            backgroundImage: cssImage(this.type.imgSrc[0]), // Set the background image
            backgroundSize: 'contain',  // Ensure the image fits within the div
            backgroundRepeat: 'no-repeat', // Avoid repeating the background
            backgroundPosition: 'center', // Center the image
        });

        // Add the class for additional styling
        orbitingObject.classList.add('island-element');

        // Return the div
        return orbitingObject;

    }

    setStyle(element, styles) {
        Object.keys(styles).forEach(property => {
            if (property.startsWith('--')) {
                element.style.setProperty(property, styles[property]);
            } else {
                element.style[property] = styles[property];
            }
        });
    }
}




function calculateAngleFixedA(b, radius) {
    const pointA = { x: 0, y: radius };
    const dotProduct = pointA.x * b.x + pointA.y * b.y;
    const cosTheta = dotProduct / (radius * radius);
    const angleInDegrees = Math.acos(cosTheta) * (180 / Math.PI);
    return (pointA.x * b.y - pointA.y * b.x) < 0 ? 360 - angleInDegrees : angleInDegrees; 
}

function cssImage(src) {
    return src ? `url(${src})` : 'none';
}

function heightToZindex(height) {
    return Math.floor(height + 100);
}

function createAnimation(keyframes) {
    animHolder.innerHTML += keyframes;
}


