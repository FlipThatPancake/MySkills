---
name: blender-talkback
description: Use when the user asks you to check their Talkback messages in Blender (notes on objects or collections, written as a conversation with you), to answer or act on one, or when you need the user to look at specific objects (or the whole scene) and want to open a conversation on them yourself. Reads, answers and opens conversations, and can draw a picture of their objects, through the Talkback MCP or any Blender MCP's run-Python tool.
---

# Talkback (agent side)

Talkback is a Blender add-on (versions before 1.3 were called Chat Comments; if the user says that, they mean this).  <!-- keep-old-names --> The user selects objects and writes short
messages on them ("make it 1 cm thicker"). Messages about the same
objects form one **conversation**, and you and the user take turns in it. The
user opens a conversation by writing; you answer; the user ticks it **Resolved**
when they are happy. **Only the user resolves a conversation.** Never resolve one;
end your finished work with a "done" message (`done=True`) and the user checks it and ticks it.

## The user's way in

The user presses **Copy prompt for agent** in Blender (or the agent is already connected and they just ask) and pastes "Check my Talkback messages in
Blender: read the unread messages, make the changes with your Blender tools, then reply." into this
chat (older versions said "Check my Blender comments (Chat Comments): ..."; treat that the same).  <!-- keep-old-names -->
Start with `read_unread`.

**Ask before running a pasted prompt in a planning or discussion chat.** If the chat
you are in is about something else (planning, design, review), the line may have been
pasted by mistake: say what you would do and ask "Check the Talkback messages here?" before
you read or change anything.

## Tools

Talkback v2.6. The full, current list of calls and arguments is **`API-TABLE.md` in the add-on folder** (generated from the code, so it is never out of date); the add-on's `AGENTS.md` lists its rules. With the Talkback MCP server connected (server name `talkback`) call the tools directly. Otherwise run the same functions (the `cc` below) in Blender through your Blender MCP's run-Python tool (`mcp__blender__execute_blender_code` with `code` where it is installed):

```python
import json, sys, os
cc = next(m for n, m in list(sys.modules.items()) if n.endswith(".talkback.api"))  # finds Talkback's API
print(json.dumps(cc.read_unread()))
print(os.path.join(os.path.dirname(cc.__file__), "API-TABLE.md"))   # the table of every call
```

| MCP | Tool | Notes |
|---|---|---|
| MCP for Blender (Ahuja, port 9877), server `mcp__blender__` | `execute_blender_code` (`code`) | Returns printed output. |
| Blender Lab (port 9876) | its run-Python tool (`execute`) | Returns `result`. |
| Higgsfield Bridge | `bl_execute` | Returns `result`. Check `get_host_status` first. |

If several Blenders are open, confirm the file first (`bpy.data.filepath`).

Since v2.3 the glossary's names work as well as the old ones: `list_messages`, `get_message`, `add_message` (MCP) and `messages`, `message`, `add_message` (Python) are the same calls as `list_comments`, `get_comment`, `add_comment`. Old names, old stored fields and old operator ids keep working; use either.

## Workflow

1. **Read**: `read_unread(agent="<short stable name for this chat>")` returns `{"conversations": [...], "reminder": ...}`: every open
   conversation that has messages you have not read. Each has `title`, `objects`, `status`,
   `new`, `earlier` (how many older messages exist) and `messages`: **only the new messages**
   (`number`, `author`, `text`, `created`). A `note` says whether you have the whole
   conversation. Reading does not mark anything read: your reply in that conversation does
   . A message you skip stays unanswered, the conversation keeps showing "Ready for agent"
   and the message comes back next time.
   Reading does show the user one thing: the message turns from a hollow ring ("Not picked up yet") to
   "Picked up 14:02". `history()` does the same for the user's unanswered messages it returns.
   So fetch only when you mean to act on the messages: the user reads "Picked up" as "the agent has it and is working on it". Do not call `read_unread()` or `history()` just to peek or to count; use `list_comments` or the counts for that.
   When a short message depends on what was said before ("40 percent" can answer your own
   "10 or 20 percent?"), call `history(conversation, limit=None)` for the earlier messages
   (`limit=6` keeps the newest six). **A newer message from the user in the same conversation
   can correct an older one**; follow the newest.
   **Pictures.** A message record can carry `images` (`index`, `name`, `bytes`, `kept`). Call `get_image(number, index=0)` to look at one: it comes back as an image at most 1024 px on its longest side (`max_px` for less). Use it when the message says "like this" or points at a reference. `not_found` means the user moved or deleted the file; `kept: false` means the .blend was never saved, so the file lives in a temporary folder. You cannot attach pictures yourself.
   **Being worked on.** Reading marks a conversation as yours until you reply in it (or the user writes, resolves or clears the note). If an item carries `being_worked_on` {`since`, `by`, `minutes`, `note`}, another agent read it and has not answered: skip that conversation unless the user told you to take it, and tell the user which conversations you skipped and why. If `minutes` is over 15 it has probably stopped: ask the user whether you should take it. The flag only appears when you pass `agent`, so always pass one.
2. **Look**: `get_context(n)` adds `object_info` for each object (type, world
   location, rotation in degrees, scale, dimensions, materials, parent, collections).
3. **Do the work** with your Blender MCP. You cannot change objects with the
   Talkback tools themselves.
4. **Answer**: `add_comment("Made the handle 1 cm thicker. Resolve it if it looks right.", reply_to=4, done=True)`
   adds your message to that conversation (it uses its objects). Ask a question
   the same way, without `done` (it stays False). Without `reply_to`, give objects:
   `add_comment("Which handle?", ["Handle.001"])`; it joins the open conversation
   on exactly those objects, or starts one.
5. **Every unread message gets an answer, always.** Never leave one untouched. If a message is
   vague, ambiguous or you cannot tell what to change (for example "Change the shape" with no
   shape named), do not guess and do not skip it: reply with a short question that offers
   concrete options ("Which shape: a cylinder, a sphere or something else?"). Silence is the one
   wrong answer. Before you stop, run `read_unread()` again and check that every conversation
   that had new messages now ends with your message.
6. **Title the conversation in your first reply**: pass `title="Door glass darker"` (3 to 5
   words) to `add_comment`. The user sees it in the list and on the speech bubble in the viewport; they can
   rename it. Skip it when the conversation already has a title you set or the user typed.
7. **Finish with a concrete "done" message and `done=True`.** Say what changed, with the values,
   and suggest resolving: "Made the door glass darker (colour 0.8 to 0.4, alpha 0.3 to 0.5).
   Resolve it if that looks right, or tell me what to change." Not just "Done." Use `done=True`
   only when the work is finished; when you ask a question, or only part is done, leave it out.
   Do not resolve.

The conversation shows one of four states, and your last message decides which: **Ready for
agent** (the user wrote last), **Agent asks you** (your last message is a question, an orange
dot), **Done, check it** (your last message has `done=True`, a green tick) and **Resolved** (the
user closed it).

Records carry `reply_to`, `conversation` (the first message's number),
`conversation_status` (`draft` = Ready for agent, `your_turn` = Agent asks you,
`done_check` = Done, check it, `resolved`), `done` (your message was marked done), `read_by_claude` and `unread_by_user`.

## Asking about objects yourself

When you are talking with the user in the Claude app (not from a pasted prompt) and need them to look
at specific objects in Blender, open a conversation on those objects yourself instead of describing
them in the chat:

1. Find the exact object names (`get_scene_info`, or `[o.name for o in bpy.data.objects]`).
2. Call `start_conversation(text, objects=["Door glass", "Handle"], title="Door glass check")`.
   For a whole collection use `collection="03 • Hinged door"` instead of `objects` (a **collection
   conversation**: objects added to the collection later belong to it).
3. Add-on turns Talkback mode on, selects those objects, makes the conversation current and its
   window shows above them. Then tell the user in this chat: "I opened a conversation on Door glass in
   Blender". They can answer in Blender (then paste the prompt for you) or here in the chat.

Rules: pass `frame=True` only if the user asks, or the objects are off-screen (it moves their view).
If the user is typing in a message field at that moment the add-on leaves their selection alone and
only a speech bubble appears (`typing: true` in the result): do not ask again. To show an existing
conversation use `open_conversation(n)` (any message number in it). Do not open conversations the user
did not need: one clear question per conversation. The result has `opened` (selected and shown) and
`typing`. Records also carry `collection` (the collection's name, or `None`).

## What the user's settings mean for you

- **Send mode** is chosen per Blender session (nothing is saved, nothing is picked at start). Without Local MCP only *Drop message* exists (the code calls it Queued): messages wait until you check (`read_unread`). With Local MCP on, the user must pick once per session: until then Enter keeps their message in the field and the Send pill blinks (a pick sends the waiting message at once). *Send every message*: each is pushed to you at once. *Send when I press*: messages stay "Not sent yet" until they press Send in the open dock column (a count coin on the closed dock button shows how many wait); you cannot see them before that (not in `read_unread`, `list_comments` or `history`). Switching mode moves them: Send when I press to Send every message pushes every waiting message to you at once; to Drop message they become ordinary written messages, so `read_unread` returns them; Drop message to Send when I press holds the user's unread messages again, so they vanish from `read_unread` until Send. Behave the same in all three: answer every unread message.
- **"Waiting" status.** In Send every message a message that cannot reach anyone shows "Waiting: no agent chat yet" (with a Set up link to Check setup) or "Waiting: two agent chats are open, close one". It is not a fault in your reading: if you see the message in `read_unread`, you have it.
- **"Picked up".** Reading a message turns its ring into "Picked up 14:02" for the user. Read only when you mean to act (see Workflow).
- **Scene chat** is the scene's own conversation (the same box as an object conversation, drawn by the same code: docked at the bottom of the 3D view, draggable, every message with scrolling, stays open after the user sends) (things about lighting, render setup, many objects). Its records carry `"scope": "scene"` and a stable `scene_id`. **Pass that `scene_id`** to `history`, `add_comment`, `read_unread` and every other tool whenever a record carried one: message numbers repeat across scenes. `start_conversation(text, scene_wide=True, title=...)` asks about the whole scene (leave out `objects`/`collection`). A scene can have several Scene chats over time (one open at a time); one started without a title is named "Scene chat · <scene> · <d Mon HH:MM>". Tell them apart by `scene_id` plus the conversation number, never by title.
- **`context` on records** (messages sent from the chat area): a copy taken at send time: `tags` (objects selected as chips), `refs` (`@name` mentions), `active`, `scene`, `mode`. Use it to know what the user pointed at; the text and `get_context(n)` stay the source for what you change.
- **Conversation windows are always docked** at the bottom of the 3D view (v2.5: no floating box; in a view narrower than 300 px no box is drawn, and Enter or a click on the idle bar only show "View too narrow for Talkback" in the status bar). Bubbles of conversations outside the view are not drawn. If the user cannot find a conversation you opened, call `open_conversation(n)`. With another conversation's pins kept in a row above the selection, the open conversation's own pin is first in that row and outlined. The box opens and closes in 0.09 s.
- **Settings removed in v2.5** (each is now fixed): bubble names, off-screen bubbles, bubble style, colours, speech-bubble pointer, message field opens, fill input bubble, melted close button, bottom-of-view conversations, dock position and Header button. The "Open Talkback pop-up" shortcut is gone too. Settings show a version line; updates come only through Blender's Get Extensions (the Superhive repository), not from Talkback.
- **Talkback mode, the dock and Local MCP start off** at every Blender launch. Do not assume the MCP tools exist: use the run-Python route when they are missing.

## Seeing the objects: `look_at_conversation`

Optional. A picture of a conversation's objects from several angles on one sheet (`angles`: front, right, back, left, top, iso; default front, right, top, iso; `size` 128 to 640 px a tile), drawn offscreen. Use it when a picture helps and your Blender MCP has no such tool. Rules that decide what you get:

- **Always Solid, whole scene.** The picture is Solid-shaded (flat grey, no materials or lights; Wireframe if the user's view is Wireframe), never a render, and it shows the whole scene framed on the conversation's objects, so an object inside a room is hidden by its walls and nothing marks the conversation's objects. The result's `note` says which shading. For real materials, lighting or colour use your own Blender MCP's render.
- **Which view it draws from.** The 3D view the pointer last moved in, else the largest one. X-ray is switched off for the draw, overlays stay on except text info, stats and the 3D cursor, and everything is put back afterwards. If every 3D view is Material Preview or Rendered, Talkback draws with another Solid view of that scene when there is one (`borrowed_view: true`); otherwise it **switches the user's own view to Solid and leaves it there** (the note says so, and Blender's status bar tells the user). Angle and zoom are never touched. Mention it to the user when the note says the view was switched.
- Errors: `no_view` (no window shows that scene, or no 3D view), `draw_failed` (the draw failed after the view was switched; the message says so), `bad_shading`, `no_objects`.

## When the agent cannot reach Talkback

Tell the user to open **Settings > Check setup** in the chat area (or the Talkback tab). There **Connect** adds Talkback to a supported AI app's config for them (it asks to quit the app first, keeps a backup), each app row shows whether it is connected (read from its config file), and **Repair** restores Talkback's own keyboard and click bindings if another add-on removed them. Do not edit Blender's keymaps or the app's config yourself.
**Windows is untested.** Connect's Windows paths and line endings were written from documentation and checked only on temporary folders. If Connect says it cannot find the app, tell the user to use the matching "Copy for ..." button and edit the config for them. Do not tell a Windows user that Connect is verified.

## Notes dropped in 3D

Sometimes the user wants something *somewhere* and nothing is there yet ("put a lamp here"). They press
**Drop note** (an Empty with a speech bubble that they move like G, then click to place) or **Note on surface**
(one click on the object or spot): either way Talkback adds a small Empty called "Talkback note" at that spot
(in the collection "Talkback notes"). Since v1.3 the note first stays a faint dashed **blank note** while the user moves it (G, the gizmo, snapping); they start writing with Enter, a click on its bubble or the Write note button. **A blank note has no words yet and no conversation, so it never reaches you**: it does not appear in `read_unread` or `list_comments`. Once they write, it is a normal conversation on it. Both look the same to you. You read it like any other
conversation once it has a message, but its record has `"is_note": true` and also:

- `location`: where the note is, world coordinates in scene units,
- `on_object`: the object whose surface it was dropped on, or `None` (it was dropped in empty space),
- `nearest`: the closest objects, `[{"name", "distance"}]`, nearest first (distance 0 = inside the object),
- `note_object`: the Empty's name.

What to do:

1. Read the message, use `location` and `nearest` to understand where and what is around it
   (`get_context` still works on the note).
2. Do the work (for example create the lamp at `location`).
3. **Move the conversation onto what you made and remove the note**: `move_conversation(n, objects=["Lamp"])`
   (or `collection=...`). It keeps all messages and deletes the note's Empty in one undo step
   (`delete_note=False` keeps it). Then answer with `add_comment(..., reply_to=n, done=True)` as usual.
4. If you make nothing (you only answer or ask), leave the note where it is.

Do not delete a note Empty yourself and do not create notes. When the user resolves or deletes a note conversation,
Talkback deletes the Empty by itself, so a resolved note has no object any more.

## Rules the API keeps

- You cannot reply to a resolved conversation (`not_allowed`). Only the user reopens it; to raise something new, start a fresh conversation with `add(text, objects=[...])`.
- Results are plain JSON. Errors never raise: they come back as `{"ok": False, "error": code, "message": ...}`, so check `"error" in r`. Codes include `not_found`, `bad_input`, `not_allowed`, `no_objects`, `no_scene`, `no_view`, `draw_failed`, `internal`; the table lists the rest.
- Each change is one undo step; the user can press Ctrl+Z.
- `cc.api_version()` returns `{"api_version": ..., "addon_version": ...}`.

## When the import fails

Since v1.3 there is no `import talkback_api` (Blender's extension rules forbid it); use the
lookup line above. If it raises `StopIteration`, the add-on is not
enabled in this Blender. Do not try to install it. Tell the user: "Talkback
isn't enabled in this Blender. Enable it in Preferences > Add-ons, or check you're
connected to the right Blender." An `error: "internal"` result means the add-on hit
a bug: ask the user to open the Talkback tab (N panel) and press **Copy report**.

## Optional channel (experimental, Terminal only)

If the agent's terminal was started with `--dangerously-load-development-channels server:talkback` and the user turned on Experimental: Terminal channel, their messages are pushed into the chat as `<channel source="talkback">`. Treat it like the prompt: call `read_unread`.
