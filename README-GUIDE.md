<a name="pedros-readme-guide"></a>

<div align="center">

# 📝 Pedro’s README guide

### Can I see it? Can I try it? Can I check it?

**Show the result. Give me one thing to try. Tell me what to look for.**

**by [Pedro Avelino](https://www.linkedin.com/in/pedroavelino/)**

<a href="https://www.linkedin.com/in/pedroavelino/"><img src="docs/assets/linkedin.png" height="24" alt="Pedro Avelino on LinkedIn"></a>
<a href="https://github.com/4velinux/.github"><img src="docs/assets/github.png" height="24" alt="4velinux/.github on GitHub"></a>
<a href="https://ko-fi.com/psavasp"><img src="docs/assets/ko-fi.png" height="24" alt="Support Pedro on Ko-fi"></a>

<a href="README.md#projects"><img src="docs/assets/count.png" height="24" alt="Explore four projects"></a>
<a href="README-TEMPLATE.md"><img src="docs/assets/kit.png" height="24" alt="Open the README kit"></a>

<img src="docs/assets/projects.png" width="900" alt="Format a post with Inkognito, track a due date with Insurance widget, review a tool with Preflight or plan a brief with AI Power Phrases.">

### 👇 [**Copy the template**](README-TEMPLATE.md) → start with a real example.

**If it fits in one line, let it.**

[See the directory](README.md) · [Check before publishing](#check-before-publishing)

</div>

---

<a name="build-the-first-screen"></a>

## 🧭 Build the first screen

**Start with [the original Inkognito README](https://github.com/4velinux/Inkognito/blob/09a60d7725de0c882c97c2f817d9b53516fe5950/README.md).** That’s the reference for voice, layout and order. You can see the editor, grab the file and start writing before the first section. Borrow that rhythm. Write fresh copy for the project in front of you.

1. **Identity.** Inside `<div align="center">`, use one `#` title with a project emoji, a punchy `###` subtitle, a bold practical promise and a bold linked Pedro Avelino byline. Leave blank lines around Markdown.
2. **Two badge rows.** The live sample above links LinkedIn, GitHub and Ko-fi in color with icons. Leave a blank line. Row two links to the four projects and the kit. Replace that row with facts readers can verify, such as a working test, an actual release or a license linked to its file. Never assume MIT.
3. **Visual.** Show the real output and describe the result in alt text. Reuse a good screenshot. For a prompt, label a sample answer. For a directory, draw a map. Keep it readable on phones, in light and dark mode.
4. **Action.** Immediately below the visual, use `### 👇 [**Try the example**](#examples) → check the result.` Follow with one friendly line. Put optional navigation underneath. Close the div.

GitHub controls the page fonts. For new artwork, use Inter, black ink on a white tile, violet `#6325D9` and lime `#D7FF38`. Use black text on lime. Label illustrations and keep private data out of screenshots.

## 🗝️ Emoji key

Keep the words beside the icon. Pick only the sections your reader needs.

- **🕵️ Why this exists** — Open with a familiar snag. Use first person for real experience only.
- **🔒 The receipts** — Link the method, results and caveats for a privacy claim. For a demonstration, use **🧪 Worked example** with input and expected output.
- **✨ What’s inside** — Group related tasks under bold labels like **🖋️ Formatting**, **👀 Preview** and **✅ Checks**.
- **🚀 Get started** — Give exact steps. Use **⬇️ Download** for a file or **👇 Try it** for an example.
- **💡 Good to know** — Explain data handling and limits. Put **🛠️ Optional setup** inside `<details>`. Keep essential warnings before the risky step.
- **🙏 Acknowledgments**, **🤝 Contributing**, **📄 License** — Keep credits, give a specific contribution route and state the actual terms. Close with author and support links.

Emoji change GitHub’s heading slugs. Keep an explicit `<a name="quick-start"></a>` above the new heading so old links to `#quick-start` still work. Preserve existing inbound links when renaming sections.

<a name="choose-the-right-example"></a>

## 🧪 Choose the right example

- **🕶️ App** — Link the exact build. Show a sample post in the preview. Separate local processing from hosted access and link the privacy check.
- **📅 Skill** — Start with the supported plan and device. Use a fictional policy. Name the cloud provider, approvals and dates to verify before saving.
- **💬 Prompt library** — Give one complete prompt and safe input. Show an illustrative response, how to spot a miss and where human review matters. Answers vary.

<a name="what-informed-the-layout"></a>

## 💡 What informed the layout

[Inkognito](https://github.com/4velinux/Inkognito/blob/09a60d7725de0c882c97c2f817d9b53516fe5950/README.md) sets the standard. [Orca](https://github.com/stablyai/orca) keeps identity and links compact. [Hermes Agent](https://github.com/NousResearch/hermes-agent) separates setup from first use, useful for an account-based skill. [CLI-Anything](https://github.com/HKUDS/CLI-Anything) pairs actions with demos. Lead with one and link the collection below.

<a name="render-the-directory-art"></a>

## 🛠️ Render the directory art

The [source](docs/render.cjs) renders the map and five badges locally using Inter and [Simple Icons](https://github.com/simple-icons/simple-icons). The PNGs already work offline. To rebuild them from the repository root, use Node.js, npm and Chromium in a POSIX shell. Adjust the browser path as needed.

```sh
deps=$(mktemp -d)
npm install --prefix "$deps" --no-audit --no-fund \
  playwright-core@1.66.0 \
  @fontsource-variable/inter@5.3.2 \
  simple-icons@13.21.0
NODE_PATH="$deps/node_modules" \
  CHROMIUM=/usr/bin/chromium \
  node docs/render.cjs
```

**Moving the template?** Copy `docs/assets/` with it. Change the GitHub badge label in `badges`, edit the project badges and rerender. Update the links and alt text in the Markdown. Replace the map with your visual. Keep reproducible source for new artwork.

<a name="check-before-publishing"></a>

## ✅ Check before publishing

- [ ] Search for `{{` and remove placeholders, sample paths, author notes and unused modules.
- [ ] Run the example from a clean setup. Verify promises, privacy, permissions and limitations.
- [ ] Check images, alt text, links, badges, downloads, legacy anchors, credits and license.
- [ ] Preview desktop and mobile in light and dark mode. Check both badge rows, code and expanded details.
- [ ] Review the diff for secrets and unintended funding, workflow or license changes.
