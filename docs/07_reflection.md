# T8. Reflection

> Draft by Claude Code from the project history. To be rewritten in my own words.

My first prompt, on 27 November, was not about a personal website. I asked whether a Telegram bot could cut YouTube videos into shorts. After that came questions about a website, a server and a free prototype, and then a design and a logo for my nickname, Mierco. When I received the TSIS brief, the idea had to change: the task was a personal website. I kept the logo and the style, and the clip tool became one project on my site, clearly marked as a concept.

The way of working changed too. I first planned to generate the site in Bolt.new, but decided to use Claude Code, where the prompts, code and history stay in one place. Before any code there were requirements, user stories, a sitemap and design decisions. This made the first version usable, because the AI had exact rules instead of "make me a website". I supplied the facts about myself, and the AI was not allowed to invent the rest. When my major was missing, the site showed a TODO until I gave it.

The most useful part was checking the result with other tools. ChatGPT reviewed the repository and found that my patronymic was public, although my own rules said it should not be. Perplexity explained that the hosting sets a technical cookie, while my privacy text said there were no cookies. Gemini improved the Kazakh text, but some suggestions sounded unnatural, so not all of them were used. This showed me that one AI can miss its own mistakes, and that a second opinion also needs checking.

Testing on the real site found problems that reading the code did not. After a validation error, the first click on "Send" was lost because the button moved. The contact form also failed on the server because its configuration file was missing. The automated tests covered all 15 pages at four screen widths, language switching, accessibility rules and loading speed. Lighthouse gave 99 to 100 for performance and 100 for accessibility on the tested pages.

Some limits remain. The site runs on free hosting with a browser check and no outgoing email, so I have to read messages in the database. Old messages are deleted only when a new one arrives. I have not tested the site with a screen reader or on an iPhone. The Kazakh text still needs a careful reader.

The next improvement I want is to turn Mierco Clips from a concept into a small working prototype and show a real result on the Projects page. I would also add photos and more details about my game development work as I learn Unreal Engine.

The main thing I learned is that AI writes code quickly, but I am still responsible for what is published. I need to understand the decisions, check the facts and test the real result before I call it finished.
