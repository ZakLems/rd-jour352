gsap.registerPlugin(ScrollTrigger);
gsap.registerPlugin(TextPlugin);
gsap.registerPlugin(Flip);

const viz = document.querySelector("#viz div");

for (let i = 0; i < 144; i++) {
	let execution = document.createElement("span");
	execution.classList.add("execution");
	//execution.textContent = i;

	viz.appendChild(execution);
}

const rows = gsap.utils.toArray("#topper .intro");

const exs = gsap.utils.toArray(".execution");

let tInitial = gsap.timeline();

tInitial.from(".total", { opacity: 0, duration: 1, ease: "power2.inOut" }).fromTo(
	exs,
	{ scale: 0 },
	{
		scale: 1,
		duration: 1,
		ease: "power2.inOut",
		stagger: { grid: [12, 12], from: "start", axis: "y", amount: 0.5 },
		delay: 0.5,
	},
	"<",
);

let topperTimeline = gsap.timeline({
	scrollTrigger: {
		trigger: "#topper",
		start: "clamp(top bottom)",
		endTrigger: "#header",
		end: "top bottom",
		pin: "#viz",
		pinReparent: false,
		snap: 1 / (rows.length - 1),
	},
});

//Used Gemini "using gsap how can I make a grid of squares change to a different grid"

function toggleYears(zoom) {
	const state = Flip.getState(exs);

	exs.slice(37).forEach((y) => {
		y.style.display = zoom ? "none" : "";
	});

	viz.classList.toggle("zoomingIn", zoom);

	Flip.from(state, {
		duration: 2,
		ease: "power1.inOut",
		targets: exs,
		absolute: true,
		onEnter: (elements) => gsap.fromTo(elements, { opacity: 0, scale: 0 }, { opacity: 1, scale: 1, duration: 1 }),
		onLeave: (elements) => gsap.to(elements, { opacity: 0, scale: 0, duration: 1 }),
	});
}

let tYear = gsap.timeline({
	scrollTrigger: {
		trigger: rows[1],
		toggleActions: "play pause resume reverse",
		start: "top center",
	},
});

tYear
	.from(".year h1", {
		opacity: 0,
		duration: 1,
	})
	.to(exs.slice(0, 37), { backgroundColor: "var(--gold)", duration: 0.2, stagger: 0.05 });

ScrollTrigger.create({
	trigger: rows[2],
	start: "top center",
	onEnter: () => toggleYears(true),
	onLeaveBack: () => toggleYears(false),
});

let tIssues = gsap.timeline({
	scrollTrigger: {
		trigger: rows[2],
		toggleActions: "play pause resume reset",
		start: "top center",
	},
});

tIssues
	.from(".issues h1", {
		opacity: 0,
		duration: 1,
	})
	.to(
		exs
			.slice(0, 37)
			.sort(() => 0.5 - Math.random())
			.slice(0, 8),
		{ backgroundColor: "var(--red)", stagger: 0.4 },
	)
	.from(
		".issues h2",
		{
			opacity: 0,
			duration: 1,
			stagger: 0.7,
		},
		"<",
	);

ScrollTrigger.create({
	trigger: "#header",
	toggleActions: "play pause resume reset",
	start: "clamp(top bottom)",

	snap: { snapTo: 0.5, duration: { min: 0.75, max: 1 }, ease: "power2.inOut" },
});

let tHeader = gsap.timeline({
	scrollTrigger: {
		trigger: "#header img",
		toggleActions: "play pause resume reset",
		start: "clamp(top center)",
	},
});

tHeader
	.from("#header .text>*", { opacity: 0, duration: 2 })
	.fromTo("#header img", { scale: 0.8 }, { scale: 1, duration: 2 }, "<");
