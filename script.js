tailwind.config = {
    theme: {
        extend: {
            colors: {
                'main-black': '#000000',
                'acscent': '#f5deb3',
                'popp': '#f16a50',
            },
            fontFamily: {
                'sans': ['Switzer', 'sans-serif'],

            }
        }
    }
}


document.addEventListener("DOMContentLoaded", function () {

    gsap.registerPlugin(ScrollTrigger)



    let mm = gsap.matchMedia()   

    mm.add("(max-width: 767px)", function () {
        var expBoxes = document.querySelectorAll(".exp-box")

        expBoxes.forEach(function (box, idx) {
            var dir = box.dataset.dir
            var xVal = dir === "left" ? -80 : 80 
            var dateEl = box.querySelector(".exp-date")

            gsap.set(box, { x: xVal })


            gsap.to(box, {
                keyframes: [
                    { x: 0, ease: "power2.out" },
                    { x: 0, ease: "none" },
                    { x: xVal, ease: "power2.in" }
                ],
                scrollTrigger: {
                    trigger: box,
                    start: "top 85%",
                    end: "top -15%",
                    scrub: 1
                }
            })

            if (dateEl) {
                gsap.to(dateEl, {
                    keyframes: [
                        { opacity: 1, ease: "power2.out" },
                        { opacity: 1, ease: "none" },
                        { opacity: 0, ease: "power2.in" }
                    ],
                    scrollTrigger: {
                        trigger: box,
                        start: "top 85%",
                        end: "top -15%",
                        scrub: 1
                    }
                })
            }
        })
    })



    mm.add("(min-width: 768px)", function () {
        var expBoxes = document.querySelectorAll(".exp-box")

        expBoxes.forEach(function (box, idx) {
            var dir = box.dataset.dir
            var xVal = dir === "left" ? -180 : 180 
            var dateEl = box.querySelector(".exp-date")

            gsap.to(box, {
                keyframes: [
                    { x: xVal, ease: "power2.out" },
                    { x: 0, ease: "power2.in" }
                ],
                scrollTrigger: {
                    trigger: box,
                    start: "top 80%",
                    end: "top -20%",
                    scrub: 1
                }
            })

            if (dateEl) {
                gsap.to(dateEl, {
                    keyframes: [
                        { opacity: 0, ease: "none" },
                        { opacity: 1, ease: "power2.out" },
                        { opacity: 1, ease: "none" },
                        { opacity: 0, ease: "power2.in" }
                    ],
                    scrollTrigger: {
                        trigger: box,
                        start: "top 80%",
                        end: "top -20%",
                        scrub: 1
                    }
                })
            }
        })
    })


    var projectCards = document.querySelectorAll(".project-card")

    projectCards.forEach(function (card, idx) {
        var xStart = idx % 2 === 0 ? -50 : 50
        var rotStart = idx % 2 === 0 ? -5 : 5

        gsap.set(card, { opacity: 0, x: xStart, rotateZ: rotStart, scale: 0.9 })

        ScrollTrigger.create({
            trigger: card,
            start: "top 85%",
            onEnter: function () {
                gsap.to(card, {
                    opacity: 1,
                    x: 0,
                    rotateZ: 0,
                    scale: 1,
                    duration: 0.7,
                    ease: "back.out(1.2)"
                })
            },
            once: true
        })
    })

    function chec_time() {
        let d = new Date()

        console.log(d.getTime())
    }

    chec_time()


    async function fetchGitHubStats() {
        var username = "BGtulk-on"

        try {
            var reposRes = await fetch("https://api.github.com/users/" + username + "/repos?per_page=100")
            var repos = await reposRes.json()

            var totalSizeKB = 0
            var langCounts = {}

            if (Array.isArray(repos)) {
                repos.forEach(repo => {
                    totalSizeKB += repo.size

                    if (repo.language) {
                        langCounts[repo.language] = (langCounts[repo.language] || 0) + 1
                    }
                })
            }
            var estimatedLOC = Math.round(totalSizeKB * 10)
            document.getElementById("github-lines").textContent = estimatedLOC.toLocaleString()

            var topLang = "N/A"
            var maxCount = 0
            for (var lang in langCounts) {
                if (langCounts[lang] > maxCount) {
                    maxCount = langCounts[lang]
                    topLang = lang
                }
            }
            document.getElementById("github-top-lang").textContent = topLang


            var contribRes = await fetch("https://github-contributions-api.jogruber.de/v4/" + username)

            if (!contribRes.ok) throw new Error("Contributions not found")

            var contribData = await contribRes.json()

            var totalContributions = 0
            if (contribData.total) {
                Object.values(contribData.total).forEach(yearTotal => {
                    totalContributions += yearTotal
                })
            } else {
                totalContributions = "100+"
            }

            document.getElementById("github-commits").textContent = totalContributions

        } catch (err) {
            console.error("GitHub Fetch Error:", err)
            document.getElementById("github-commits").textContent = "-"
            document.getElementById("github-lines").textContent = "-"
        }
    }

    fetchGitHubStats()


    var framz = []

    for (var c = 0; c < 312; c++) {
        framz.push(new Image())
    }

    // start downloading frames only after the page finished loading
    function loadFramz() {
        for (var c = 0; c < framz.length; c++) {
            var strN = c.toString()
            while (strN.length < 4) {
                strN = "0" + strN
            }
            framz[c].src = "fox/frame_" + strN + ".gif"
        }
    }

    if (document.readyState === "complete") {
        loadFramz()
    } else {
        window.addEventListener("load", loadFramz)
    }

    function drw() {
        var cns = document.getElementById("fx")
        if (cns) {
            var ctxx = cns.getContext("2d")
            var currTm = Date.now() / 35
            var indxe = Math.floor(currTm) % framz.length

            if (framz[indxe] && framz[indxe].complete && framz[indxe].naturalWidth > 0) {
                if (cns.width != framz[indxe].naturalWidth) {
                    cns.width = framz[indxe].naturalWidth
                    cns.height = framz[indxe].naturalHeight
                }

                ctxx.clearRect(0, 0, cns.width, cns.height)
                ctxx.drawImage(framz[indxe], 0, 0)

            }

            requestAnimationFrame(drw)
        }




    }

    drw()


    // GSAP directional scroll-velocity curve/warp effect (experience section only)
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        var curveTargets = Array.from(document.querySelectorAll(
            "#experience_sec h2, #experience_sec .exp-wrap"
        ))

        curveTargets.forEach(function (el) {
            el.classList.add("scroll-curve-item")
        })

        var expContainer = document.getElementById("exp-container")
        var velProxy = { target: 0, current: 0 }
        var isSettled = true

        ScrollTrigger.create({
            start: 0,
            end: "max",
            onUpdate: function (self) {
                var clamped = gsap.utils.clamp(-1, 1, self.getVelocity() / 1800)
                if (Math.abs(clamped) > Math.abs(velProxy.target) || Math.sign(clamped) !== Math.sign(velProxy.target)) {
                    velProxy.target = clamped
                }
                if (expContainer && Math.abs(self.getVelocity()) > 120) {
                    expContainer.classList.add("is-scrolling")
                }
                isSettled = false
                gsap.to(velProxy, {
                    target: 0,
                    duration: 0.7,
                    ease: "power3.out",
                    overwrite: true
                })
            }
        })

        gsap.ticker.add(function () {
            if (isSettled) return

            velProxy.current += (velProxy.target - velProxy.current) * 0.16

            var v = velProxy.current
            var absV = Math.abs(v)
            var vh = window.innerHeight || 800

            if (absV < 0.001 && Math.abs(velProxy.target) < 0.001) {
                velProxy.current = 0
                velProxy.target = 0
                isSettled = true
                if (expContainer) expContainer.classList.remove("is-scrolling")

                curveTargets.forEach(function (el) {
                    gsap.set(el, {
                        clearProps: "transform"
                    })
                })
                return
            }

            var visibleTargets = []
            for (var i = 0; i < curveTargets.length; i++) {
                var el = curveTargets[i]
                var rect = el.getBoundingClientRect()
                if (rect.bottom < -220 || rect.top > vh + 220) continue
                visibleTargets.push({ el: el, center: rect.top + rect.height * 0.5 })
            }

            for (var k = 0; k < visibleTargets.length; k++) {
                var item = visibleTargets[k]
                var normY = gsap.utils.clamp(-1, 1, (item.center - vh * 0.5) / (vh * 0.5))

                gsap.set(item.el, {
                    transformPerspective: 1400,
                    rotateX: v * -10 + absV * normY * -8,
                    skewY: v * -3,
                    y: v * normY * -14
                })
            }
        })
    }



})
