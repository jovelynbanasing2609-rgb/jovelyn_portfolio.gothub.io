/* =========================================================
   Jovelyn Banasing — BSEMC Portfolio
   Edit mode + interactions
   ---------------------------------------------------------
   Edit mode lets you change text, links, and images directly
   in the browser. Changes are saved to localStorage so they
   survive a refresh, and "Download HTML" exports a copy with
   the changes permanently written into the page.
   ========================================================= */

(function () {
    "use strict";

    var STORAGE_KEY = "jb-portfolio-content-v1";
    var state = loadState();
    var editing = false;
    var currentImage = null;
    var saveTimer = null;
    var toastTimer = null;
    var statusTimer = null;

    var body = document.body;
    var editToggle = document.getElementById("editToggle");
    var editToggleText = document.getElementById("editToggleText");
    var editToolbar = document.getElementById("editToolbar");
    var editStatusText = document.getElementById("editStatusText");
    var toastEl = document.getElementById("toast");
    var imagePicker = document.getElementById("imagePicker");
    var navToggle = document.getElementById("nav-toggle");
    var navBurger = document.querySelector(".nav-burger");
    var yearEl = document.getElementById("year");

    /* ---------- Storage ---------- */

    function loadState() {
        try {
            var raw = localStorage.getItem(STORAGE_KEY);
            if (!raw) return { text: {}, links: {}, images: {} };
            var parsed = JSON.parse(raw);
            return {
                text: parsed && parsed.text ? parsed.text : {},
                links: parsed && parsed.links ? parsed.links : {},
                images: parsed && parsed.images ? parsed.images : {}
            };
        } catch (error) {
            return { text: {}, links: {}, images: {} };
        }
    }

    function persist() {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
            return true;
        } catch (error) {
            toast("Could not save. Browser storage may be full — try smaller images.");
            return false;
        }
    }

    function applySaved() {
        Object.keys(state.text).forEach(function (key) {
            var el = document.querySelector('[data-edit="' + key + '"]');
            if (el) el.innerHTML = state.text[key];
        });

        Object.keys(state.links).forEach(function (key) {
            var el = document.querySelector('[data-edit-link="' + key + '"]');
            if (el) el.setAttribute("href", state.links[key]);
        });

        Object.keys(state.images).forEach(function (key) {
            var el = document.querySelector('[data-edit-img="' + key + '"]');
            if (el) el.setAttribute("src", state.images[key]);
        });
    }

    /* ---------- Toast / status ---------- */

    function toast(message) {
        if (!toastEl) return;
        toastEl.textContent = message;
        toastEl.classList.add("is-visible");
        window.clearTimeout(toastTimer);
        toastTimer = window.setTimeout(function () {
            toastEl.classList.remove("is-visible");
        }, 3600);
    }

    function setStatus(message) {
        if (!editStatusText) return;
        editStatusText.textContent = message;
        window.clearTimeout(statusTimer);
        if (editing) {
            statusTimer = window.setTimeout(function () {
                editStatusText.textContent = "Editing · changes save automatically";
            }, 2600);
        }
    }

    function statusSaved() {
        setStatus("Saved in this browser ✓");
    }

    /* ---------- Edit mode ---------- */

    function setEditing(on) {
        editing = on;
        body.classList.toggle("editing", on);
        editToolbar.hidden = !on;
        editToggle.setAttribute("aria-pressed", String(on));
        editToggleText.textContent = on ? "Done" : "Edit";

        document.querySelectorAll("[data-edit]").forEach(function (el) {
            if (on) {
                el.setAttribute("contenteditable", "true");
                el.setAttribute("spellcheck", "true");
            } else {
                el.removeAttribute("contenteditable");
                el.removeAttribute("spellcheck");
            }
        });

        if (on) {
            setStatus("Edit mode — sample content loaded");
            toast("Edit mode on. Click text to edit, links to set their URL, and images to replace them.");
        } else {
            toast("Edit mode off. Your changes are saved in this browser.");
        }
    }

    function toggleEditing() {
        setEditing(!editing);
    }

    if (editToggle) {
        editToggle.addEventListener("click", toggleEditing);
    }

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && editing) {
            setEditing(false);
        }
    });

    /* ---------- Text editing ---------- */

    document.querySelectorAll("[data-edit]").forEach(function (el) {
        el.addEventListener("input", function () {
            state.text[el.getAttribute("data-edit")] = el.innerHTML;
            setStatus("Saving…");
            window.clearTimeout(saveTimer);
            saveTimer = window.setTimeout(function () {
                if (persist()) statusSaved();
            }, 500);
        });

        /* Paste as plain text so the layout stays consistent. */
        el.addEventListener("paste", function (event) {
            event.preventDefault();
            var text = (event.clipboardData || window.clipboardData).getData("text/plain");
            text = text.replace(/\r/g, "");
            document.execCommand("insertText", false, text);
        });
    });

    /* ---------- Link editing ---------- */

    document.addEventListener("click", function (event) {
        if (!editing) return;

        var link = event.target.closest("a[data-edit-link]");
        if (link) {
            event.preventDefault();
            event.stopPropagation();

            var key = link.getAttribute("data-edit-link");
            var current = link.getAttribute("href") || "";
            var next = window.prompt(
                "Set the URL for this link.\n\nExamples:\nhttps://github.com/your-username\nmailto:you@sunn.edu.ph",
                current
            );

            if (next !== null) {
                var url = next.trim() || "#";
                link.setAttribute("href", url);
                state.links[key] = url;
                if (persist()) {
                    statusSaved();
                    toast("Link updated. Use “Download HTML” to keep it permanently.");
                }
            }
            return;
        }

        var image = event.target.closest("img[data-edit-img]");
        if (image) {
            event.preventDefault();
            pickImage(image);
        }
    });

    /* ---------- Image replacement ---------- */

    function pickImage(image) {
        currentImage = image;
        imagePicker.value = "";
        imagePicker.click();
    }

    if (imagePicker) {
        imagePicker.addEventListener("change", function () {
            var file = imagePicker.files && imagePicker.files[0];
            if (!file || !currentImage) return;

            if (!/^image\//.test(file.type)) {
                toast("Please choose an image file.");
                return;
            }

            resizeImage(file, 1500, 0.85)
                .then(function (dataUrl) {
                    currentImage.setAttribute("src", dataUrl);
                    state.images[currentImage.getAttribute("data-edit-img")] = dataUrl;
                    if (persist()) {
                        statusSaved();
                        toast("Image replaced. Use “Download HTML” to keep it permanently.");
                    }
                })
                .catch(function () {
                    toast("That image could not be loaded. Try a JPG, PNG, or WebP file.");
                });
        });
    }

    function resizeImage(file, maxSize, quality) {
        return new Promise(function (resolve, reject) {
            var reader = new FileReader();

            reader.onerror = reject;
            reader.onload = function () {
                var img = new Image();
                img.onerror = reject;
                img.onload = function () {
                    var scale = Math.min(1, maxSize / Math.max(img.width, img.height));
                    var width = Math.max(1, Math.round(img.width * scale));
                    var height = Math.max(1, Math.round(img.height * scale));
                    var canvas = document.createElement("canvas");
                    canvas.width = width;
                    canvas.height = height;

                    var ctx = canvas.getContext("2d");
                    ctx.fillStyle = "#0b1020";
                    ctx.fillRect(0, 0, width, height);
                    ctx.drawImage(img, 0, 0, width, height);

                    try {
                        resolve(canvas.toDataURL("image/jpeg", quality));
                    } catch (error) {
                        reject(error);
                    }
                };
                img.src = reader.result;
            };
            reader.readAsDataURL(file);
        });
    }

    /* ---------- Toolbar actions ---------- */

    if (editToolbar) {
        editToolbar.addEventListener("click", function (event) {
            var button = event.target.closest("[data-action]");
            if (!button) return;

            var action = button.getAttribute("data-action");

            if (action === "done") {
                setEditing(false);
                return;
            }

            if (action === "export") {
                exportHtml();
                return;
            }

            if (action === "reset") {
                var ok = window.confirm(
                    "Remove every edit saved in this browser and reload the original sample content?\n\n" +
                    "Any downloaded copies of the page are not affected."
                );
                if (ok) {
                    try {
                        localStorage.removeItem(STORAGE_KEY);
                    } catch (error) {
                        /* ignore */
                    }
                    window.location.reload();
                }
            }
        });
    }

    function exportHtml() {
        var clone = document.documentElement.cloneNode(true);

        clone.classList.remove("js");
        clone.querySelectorAll("[contenteditable]").forEach(function (el) {
            el.removeAttribute("contenteditable");
            el.removeAttribute("spellcheck");
        });

        var clonedBody = clone.querySelector("body");
        if (clonedBody) clonedBody.classList.remove("editing");

        var clonedToolbar = clone.querySelector("#editToolbar");
        if (clonedToolbar) clonedToolbar.setAttribute("hidden", "");

        var clonedToast = clone.querySelector("#toast");
        if (clonedToast) {
            clonedToast.classList.remove("is-visible");
            clonedToast.textContent = "";
        }

        var clonedNav = clone.querySelector("#nav-toggle");
        if (clonedNav) clonedNav.removeAttribute("checked");

        var clonedBurger = clone.querySelector(".nav-burger");
        if (clonedBurger) clonedBurger.setAttribute("aria-expanded", "false");

        var clonedToggle = clone.querySelector("#editToggle");
        if (clonedToggle) clonedToggle.setAttribute("aria-pressed", "false");

        var clonedToggleText = clone.querySelector("#editToggleText");
        if (clonedToggleText) clonedToggleText.textContent = "Edit";

        var clonedBar = clone.querySelector("#scrollBar");
        if (clonedBar) clonedBar.removeAttribute("style");

        var clonedPicker = clone.querySelector("#imagePicker");
        if (clonedPicker) clonedPicker.removeAttribute("value");

        var html = "<!DOCTYPE html>\n" + clone.outerHTML;
        var blob = new Blob([html], { type: "text/html;charset=utf-8" });
        var url = URL.createObjectURL(blob);
        var link = document.createElement("a");
        link.href = url;
        link.download = "index.html";
        document.body.appendChild(link);
        link.click();
        link.remove();
        window.setTimeout(function () {
            URL.revokeObjectURL(url);
        }, 1500);

        toast("Downloaded index.html with your edits baked in. Replace the original file with it to keep them.");
    }

    /* ---------- Navigation / header ---------- */

    if (yearEl) {
        yearEl.textContent = String(new Date().getFullYear());
    }

    if (navToggle && navBurger) {
        navBurger.setAttribute("role", "button");
        navBurger.setAttribute("aria-controls", "siteNav");
        navBurger.setAttribute("aria-expanded", "false");

        navToggle.addEventListener("change", function () {
            navBurger.setAttribute("aria-expanded", String(navToggle.checked));
        });

        navBurger.addEventListener("keydown", function (event) {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                navToggle.checked = !navToggle.checked;
                navBurger.setAttribute("aria-expanded", String(navToggle.checked));
            }
        });

        document.querySelectorAll(".site-nav a").forEach(function (link) {
            link.addEventListener("click", function () {
                navToggle.checked = false;
                navBurger.setAttribute("aria-expanded", "false");
            });
        });
    }

    var header = document.getElementById("siteHeader");
    function onScroll() {
        if (header) {
            header.classList.toggle("is-scrolled", window.scrollY > 8);
        }
        var bar = document.getElementById("scrollBar");
        if (bar) {
            var doc = document.documentElement;
            var max = doc.scrollHeight - doc.clientHeight;
            var progress = max > 0 ? Math.min(1, doc.scrollTop / max) : 0;
            bar.style.transform = "scaleX(" + progress + ")";
        }
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    /* ---------- Reveal on scroll ---------- */

    var revealItems = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {
        var revealObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add("in");
                    revealObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

        revealItems.forEach(function (item) {
            revealObserver.observe(item);
        });
    } else {
        revealItems.forEach(function (item) {
            item.classList.add("in");
        });
    }

    /* ---------- Active navigation ---------- */

    var navLinks = Array.prototype.slice.call(document.querySelectorAll("[data-nav]"));

    if ("IntersectionObserver" in window && navLinks.length) {
        var navObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) return;
                navLinks.forEach(function (link) {
                    if (link.getAttribute("href") === "#" + entry.target.id) {
                        link.setAttribute("aria-current", "true");
                    } else {
                        link.removeAttribute("aria-current");
                    }
                });
            });
        }, { rootMargin: "-42% 0px -52% 0px", threshold: 0 });

        navLinks.forEach(function (link) {
            var section = document.querySelector(link.getAttribute("href"));
            if (section) navObserver.observe(section);
        });
    }

    /* ---------- Boot ---------- */

    applySaved();

    if (Object.keys(state.text).length || Object.keys(state.links).length || Object.keys(state.images).length) {
        /* Let the student know restored edits are in place. */
        window.setTimeout(function () {
            toast("Saved edits restored. Open Edit mode to keep working.");
        }, 900);
    }
})();
