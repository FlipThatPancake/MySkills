---
name: blender-talkback
description: Use when the user asks you to check their Talkback messages in Blender (notes on objects or collections, written as a conversation with you), to answer or act on one, or when you need the user to look at specific objects (or the whole scene) and want to open a conversation on them yourself. Reads, answers and opens conversations through the Talkback MCP or any Blender MCP's run-Python tool.
---

# Talkback (agent side)

Talkback is a Blender add-on (versions before 1.3 were called Chat Comments; if the user says that, they mean this).  <!-- keep-old-names --> The user selects objects and writes short
messages on them ("make it 1 cm thicker"). Messages about the same
objects form one **conversation**, and you and the user take turns in it. The
user opens a conversation by writing; you answer; the user ticks it **Resolved**
when they are happy. **Only the user resolves a conversation.** Never resolve one;
end your finished work with a "done" message (`done=True`) and the user checks it and ticks it.

## The user's way in

The user presses **Copy prompt for agent** in Blender and pastes "Check my Talkback messages in
Blender: read the unread messages, make the changes with your Blender tools, then reply." into this
chat (older versions said "Check my Blender comments (Chat Comments): ..."; treat that the same).  <!-- keep-old-names -->
Start with `read_unread`.

**Ask before running a pasted prompt in a planning or discussion chat.** If the chat
you are in is about something else (planning, design, review), the line may have been
pasted by mistake: say what you would do and ask "Check the Talkback messages here?" before
you read or change anything.

## Tools

With the Talkback MCP server connected (server name `talkback`, MCP script version 0.8.0; tools `list_comments`, `get_comment`,
`get_context`, `read_unread`, `history`, `add_comment`, `start_conversation`, `open_conversation`, `move_conversation`) call them directly. Otherwise run the
same functions (the `cc` below) in Blender through your Blender MCP's
run-Python tool (the MCP server is named `mcp__blender__` where it is installed
in this project, for example `mcp__blender__execute_blender_code` with `code`):

```python
import json, sys
cc = next(m for n, m in list(sys.modules.items()) if n.endswith(".talkback.api"))  # finds Talkback's API
result = cc.read_unread()
print(json.dumps(result))
```

| MCP | Tool | Notes |
|---|---|---|
| MCP for Blender (Ahuja, port 9877), server `mcp__blender__` | `execute_blender_code` (`code`) | Returns printed output. |
| Blender Lab (port 9876) | its run-Python tool (`execute`) | Returns `result`. |
| Higgsfield Bridge | `bl_execute` | Returns `result`. Check `get_host_status` first. |

If several Blenders are open, confirm the file first (`bpy.data.filepath`).

## Workflow

1. **Read**: `read_unread()` returns `{"conversations": [...], "reminder": ...}`: every open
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

## The chat area and scene chat (v1.6)

From v1.6 the user can talk to you in a **chat area** inside Blender (a panel beside the 3D view, opened from the dock's
speech-bubble button). It shows **Scene chat** (the scene's own conversation), an **All Conversations** list and Settings.
In the records you read this changes little, but these things are new:

- **Start a conversation without objects.** `start_conversation(text, scene_wide=True, title=...)` asks about the whole scene
  and opens Scene chat; leave out `objects` and `collection` when you pass it (mixing them is `bad_input`). `add_comment(text,
  scene_wide=True)` writes to the scene's conversation too (no `reply_to`). Objects and collections work as before.
- **`scene_id` on every tool.** `open_conversation`, `start_conversation`, `read_unread`, `history`, `add_comment`,
  `get_comment`, `get_context`, `list_comments`, `resolve`, `back_to_draft`, `queue` and `mark_sent` all accept `scene_id`
  (a stable id from a scene conversation's record). Pass it whenever a record carried one: message numbers repeat across
  scenes. An unknown `scene_id` returns `not_found` and names it. `open_conversation(n, scene_id=...)` opens a conversation of
  another scene.
- **`context` on records.** A message sent from the chat area carries `context`: a copy taken at send time, so renames and
  deletions later do not change it: `{"tags": [{"name", "kind"}], "mode", "active", "scene", "refs": [{"name", "kind"}]}`.
  `tags` are the objects the user had selected as chips, `refs` are the `@name` mentions typed in the text (kinds `obj`, `coll`,
  `light`, `cam`, `mat`, `world`), `active` the active object, `scene` the scene name. Older messages and
  messages from other surfaces have `context: None`. Use `refs` and `tags` to know what the user pointed at, but the text and
  `get_context(n)` stay the source for what you change.
- **`@name` in the text** means that object, collection, material or the world, picked from the chat area's `@` menu.
- **Send mode (the user's choice).** *Wait for agent* (default): messages stay in Blender until you check (`read_unread`);
  *Send every message*: each message is pushed to you at once when Local MCP is on and an agent chat can receive it. Either way,
  behave the same: answer every unread message. The user sees "Not read yet" on a message until you read it.
- **The disc, the text box and the dock are the user's side.** You do not need to describe them. If the user says the chat
  area is missing, they open it from the dock or the header button; it has no keyboard shortcut.

## What changed for the user in v1.7 (version 1.7.0)

No tool, argument or record changed in 1.7 (MCP script version stays 0.8.0, `api_version` 1). What the user sees, so you can
describe it and understand what they say:

- **Scene chat** is the name everywhere (the tab, the dock's scene button, the viewport window). Its window has no title row:
  a small scene mark (a sphere and a cone on a ground line, Blender's own picture for a scene) leads the hint "Message the scene…".
- **The conversation window grows out of its speech bubble**, to the right of it (to the left when there is no room), and keeps
  the selected objects clear. Messages and the text box are one window with no line between them. In the text box a click puts
  the caret, a drag selects, a double click selects a word.
- **Status is a flat dot** everywhere: orange = you asked (Agent asks you), green with a tick = done (check it), hollow = waiting
  for you, a small grey dot = resolved. In words (on hover in the chat area's list and in the dock): "Your turn", "Waiting for the agent",
  "Agent says done, check it", "Resolved".
- **Resolve all** (All Conversations and the dock) resolves every open conversation after one question. It is the user's action:
  you never resolve, and you cannot undo it for them.
- **All Conversations has a search field** (title, object names, message text); the **@ menu** lists Objects, Materials and World
  and scrolls. **Every setting is in the chat area's Settings page** too (the same add-on preferences as the N-panel).
- **Tooltips everywhere** and Enter/Esc work with the pointer over the chat area as in the viewport. With Talkback mode off the
  chat area keeps working; "Show in viewport" turns the mode on and frames the objects.
- **The dock button** is a round icon-only disc (no word, no count); its icon is filled while the chat area is open.
- **The Send button is a small toggle** (text box in the chat area and in the viewport window): hovering Send slides a second
  circle out from behind it. Arrow = Wait for agent, star = Send every message (greyed with the hint "Needs Local MCP" when Local
  MCP is off). The filled circle is the current mode and sends on a click; clicking the other one only switches the mode. It is
  the same Send mode as in Settings, so nothing changes for you.
- **The Colours setting has two options, Mono (default) and Per conversation.** The old "Stage (old)" option is gone; a saved
  Stage value shows as the default look.

## What changed for the user in v1.8 (version 1.8.0)

No tool, argument or record changed in 1.8. What the user sees, so you can describe it and understand what they say:

- **Plain words for sending:** the two send modes are "Wait for agent" and "Send every message" (formerly "Queued" and "Send each
  message"). The hint in an empty message box says what Enter does there: "Write" or "Reply" (Reply when you spoke last) before the
  user clicks in, "Send" while the cursor is in.
- **A status line under the last message**, right-aligned to the message box, in the chat area and the viewport windows: "Not read
  yet" (you have not read it), "Agent read it", "Agent replied", "Agent finished", "Couldn't send", "Sending…", "Resolved". These
  replace "Not picked up yet", "Your turn" and "Check it" in what the user sees.
- **The chat area's conversation list:** a click selects a row and its objects but keeps the viewport window shut; a second click, the
  arrow or Enter opens it. Ctrl, Cmd or Shift+click selects several; one bar then acts on all of them (delete, resolve, reopen).
  Scene chat and object conversations both have trash (only while you have not read the message), tick (Reopen when resolved) and Send
  beside the message box.
- **Selected speech bubbles** are a little bigger with a white ring, in the viewport. Shift, Ctrl or Cmd+click on bubbles selects
  several conversations at once, shared with the list's selection.
- **The dock button** only switches Talkback mode; hovering it slides out a column of three groups (chat area and Scene chat; Drop
  note and Note on surface; Copy prompt). Copy prompt gives the user a short instruction to paste to you.

## What changed for the user in v1.9 (version 1.9.0)

No tool or argument changed in 1.9 (one new optional field, `group_changes`, see the point 20 bullet). What the user sees, so you can describe it and understand what they say:

- **Selecting objects in the Outliner** switches the chat area to All Conversations, scrolls to and selects the conversations those objects
  are in, and selects their speech bubbles. It does not open a conversation. Opening one in the chat area opens it only there; clicking a
  bubble in the viewport opens it only in the viewport.
- **Search** in All Conversations lists three titled groups: Conversations (by name), Selections (by object name; a click selects the whole group), Messages (by text); each result
  shows what matched, with the matching letters brighter.
- **Hidden objects:** a conversation whose objects are not shown in the viewport (collection unticked in the Outliner, eye closed, monitor
  icon off) is dimmed and shows Blender's own Outliner icon for why instead of a word (closed eye, dimmed monitor, empty tick box; a group with only some hidden objects reads "3 objects · [icon]"). The tooltip names the object and why; no speech bubble is drawn for it. The user's scene is never
  changed for this. If the user says "that conversation highlights nothing", ask whether its object is hidden.
- **Type words:** list rows that are not a single object say "3 objects", "Collection" or "Scene chat" in grey under the title. The old type icon is gone.
- **Scroll bar:** a thin grey line at the right of the chat area while scrolling, draggable.
- **Status dots:** none at the top-right corner of the last message, none on the dock icon. The status line under the last message stays.
- **Message time** shows only while the pointer is on the message. The bin and the tick of a conversation are in its title row (also on the Scene chat page once it has messages).
- **Esc** deselects a selected speech bubble.
- **Send every message** has a tooltip that says what it does; clicking it while Local MCP is off opens the setting (chat area: Settings page; viewport: the sidebar) and blinks it twice. Tell a user whose agent does not receive messages at once to turn Local MCP on.
- **Tooltips look like Blender's own** (title, the current state or setting after a colon in highlight blue, shortcut keys in dark grey, description lines a step greyer; the theme's colours). Hovering the icon in a conversation box lists its objects.
- **Hover lights:** the message field (placeholder and Enter), tag chips, search field, Settings rows and the @ menu's fold arrows light up quietly under the pointer.
- **Objects of a conversation (point 20):** clicking the title of a conversation in the chat area (or the group icon on its box in the viewport window) opens a panel that lists
  its objects in the Outliner's order. An x on a line removes that object at once (a conversation with one object has no x). The last line, "Change objects…", starts a state in which the user
  clicks objects in the viewport or the Outliner to add or take away (Ctrl/Shift click and box select too), then presses Done (Enter) or Cancel (Esc). A set of objects that already has its own open
  conversation is refused with a note and "Open it". "Added ... / Removed ..." appear as quiet lines in the conversation. A collection chat shows a read-only list ("Follows the collection '...'"). If a user asks
  why a conversation's objects changed, this panel is how; the agent's own move_conversation tool is unchanged (it also leaves an "Added ... / Removed ..." line, except for collection or note moves).
  Each Done and each x is one undo step for the user ("Talkback: conversation objects #n"). A resolved conversation is reopened first when the user edits it. Two open conversations never share the same set of objects.
  **For the agent:** these changes are NOT messages (they do not change status, unread counts or the user's pickup). They arrive as records `{"kind": "group_changed", "added": [names], "removed": [names], "text": "Added a, b +2 · Removed c", "created": time}` in `group_changes`: `history(n)` lists all of them; `read_unread` lists the unseen ones once and marks them seen, and it lists a conversation that has only a group change and no new message (empty `messages`, `new` []). Nothing to answer: just use `objects` as the current group, and do not treat an empty `new` as an error.
- **No Talkback mode switch in the chat area (point 21):** the switch that used to sit in the chat area's tab row is gone on every page; the mode is switched from the dock, the
  sidebar and the shortcut. The chat area works either way. Do not tell a user to look for it there.
- **Narrow chat area:** on a list row the type word ("3 objects", "Hidden") is shortened only when it alone does not fit; the grey snippet after it shows only when there is room.

## What the user sees (v1.3), so you can describe it

- **Start conversation**: the user can choose that selecting an object does not open a message field. A button "Start conversation" (a round plus and an Enter key tag) shows instead; clicking it, or pressing Enter in the 3D view, opens the field. If they say nothing opened when they selected something, that is this setting.
- **The dock** (a pill in the corner or a header button, their choice) and the panel line show conversations, not messages: "15 ask you · 27 ready · 18 done" means 15 conversations where you asked, 27 waiting for you, 18 done and waiting for them to resolve.
- **Bubbles of conversations outside the view are hidden** unless the user switches on "Show off-screen bubbles". If they cannot find a conversation you opened, call `open_conversation(n)` (the window shows above its objects) or ask them to switch that setting on.
- **Talkback mode and the dock start off** at every Blender launch, and the Local MCP server too. Do not assume the MCP tools exist: if they are missing, use the run-Python route. `start_conversation` turns Talkback mode on for them; the Activity log (Check setup) records that and who did it, so use it only when the user needs to look at something.

## Scene conversations (v1.5)

Each Blender scene has one **scene conversation** for things that are about the whole scene (lighting,
render setup, changes across many objects). The user opens it with Enter in the 3D view with nothing
selected, or from the dock's scene icon; it shows near the bottom of the view, centred. Its records
carry `"scope": "scene"`, a stable `scene_id` and the current `scene_name`, and `objects` is empty.
**Pass that `scene_id` to `history`, `add_comment` and `read_unread`** (`scene=` in run-Python), so your
reply lands in the right scene even if the user has switched scenes meanwhile. Message numbers can
repeat across scenes, which is why the `scene_id` matters.

## What else changed in v1.5

- **Unsent text is never sent by accident.** Esc, the X and a click away from a message field all
  close it without sending; the typed text comes back when the user opens it again. Only Enter or
  the send arrow sends. Unsent text is never shown to you.
- **Ports:** the Blender MCP (Ahuja) is on 9877 and Blender Lab on 9876 on the user's Mac. Talkback's
  *Check connection* expects the Blender MCP on 9877. Talkback's own Local MCP server has its own Port
  setting (9876 to 9879 are refused there).
- The close X sits on the conversation window's top-right corner (tooltip "Close · Esc to close").

## Notes dropped in 3D (v1.3)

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

- You cannot reply to a resolved conversation (`not_allowed`). Only the user reopens it; if you need to raise something new, start a fresh comment with `add(text, objects=[...])`.

- Results are plain JSON. Errors never raise: they come back as
  `{"ok": False, "error": code, "message": ...}`, so check `"error" in r`.
  Codes: `not_found`, `bad_stage`, `bad_input`, `no_objects`, `no_scene`, `internal`.
- Each change is one undo step; the user can press Ctrl+Z.
- `cc.api_version()` returns `{"api_version": 1, "addon_version": ...}`.

## When the import fails

Since v1.3 there is no `import talkback_api` (Blender's extension rules forbid it); use the
lookup line above. If it raises `StopIteration`, the add-on is not
enabled in this Blender. Do not try to install it. Tell the user: "Talkback
isn't enabled in this Blender. Enable it in Preferences > Add-ons, or check you're
connected to the right Blender." An `error: "internal"` result means the add-on hit
a bug: ask the user to open the Talkback tab (N panel) and press **Copy report**.

## Optional channel (experimental, Terminal only)

If the agent's terminal was started with `--dangerously-load-development-channels server:talkback`
and the user turned on Experimental: Terminal channel, their messages are pushed into the
chat as `<channel source="talkback">`. Treat it like the prompt: call `read_unread`.

## After the 1.3 rename

The add-on id, the MCP script and the server name changed (`chat_comments` / `chat-comments` became `talkback`). An AI app that was set up with the old script path or server name stops finding Talkback: ask the user to press **Copy MCP setup** (Agent section of the Talkback tab) and run the copied line again. The run-Python lookup above works for both, because it matches only the end of the module name `.talkback.api`; for an add-on older than 1.3 use `.chat_comments.api`.  <!-- keep-old-names -->
