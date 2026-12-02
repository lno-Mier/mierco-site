# Prompt pack: tasks for the AI tools

Every prompt here is written with **context engineering**: it gives the requirements, the repository map,
the constraints and the relevant files instead of a vague request. Use the prompts **exactly as written**.
The exact prompt and the complete response are evidence for `03_AI_Evidence.pdf`.

## Who does what

| # | Tool (browser) | Task | Phase | When | Input you give it | Output you save |
|---|---|---|---|---|---|---|
| 01 | **Bolt.new** (vibe-coding platform, free tokens) | Generate the **first usable version** of the site | Implementation (T4) | Iteration 1, now | `01_bolt_initial_build.md` (the text between the markers) | Bolt's full chat answer → `ai-evidence/01_bolt_initial_build.md`; the project → **Download** zip → unpack into `site/` |
| 02 | **Perplexity** | Check InfinityFree limits with cited sources | Planning (T1/T8) | Iteration 1, now | `04_perplexity_infinityfree_check.md` | Full answer with links → `ai-evidence/02_perplexity_hosting.md` |
| 03 | **Gemini** | Review the Kazakh and Russian translations and check the texts for bias | Testing/quality (T5) | Iteration 2, after the content is filled | `02_gemini_translation_review.md` + the three JSON files | Full answer → `ai-evidence/05_gemini_translation.md` |
| 04 | **ChatGPT** | Independent agentic code review | Review (T7) | Iteration 2, after the form and `.htaccess` exist | `03_chatgpt_code_review.md` + repository zip | Full answer → `ai-evidence/07_chatgpt_review.md` |
| — | **Claude Code** (desktop app, Claude Opus 5.5) | Planning, docs, refactoring, PHP endpoint, tests, debugging, internal review | All phases | Throughout | Repository + `AGENTS.md` | Session transcript export → `ai-evidence/` |

## How to save evidence (important for the grade)

1. Before you send a prompt, write down the **date**, the **tool** and the **model name** if it is visible
   (for example "ChatGPT, GPT-5" or "Gemini 3 Pro").
2. Copy the **exact prompt** and the **complete response**: not a summary and not a screenshot only. A
   screenshot can be added as an extra.
3. Save it as `ai-evidence/NN_tool_topic.md` using the template in `ai-evidence/README.md`.
4. Fill in the evaluation part: what you used, the problems you found, the changes you made, and how you
   verified it.
5. Add one line to `docs/04_ai_workflow.md`.

## Rules for every tool

- Don't paste passwords, the InfinityFree account password, database credentials or tokens into any AI tool.
- Don't paste the contents of `config.php`.
- If a tool invents a fact about you (school, award, date), reject it and note that in the evaluation.
  That counts as a "rejected suggestion" for T7.
