# Chat UI Upgrade — Runnable Project

Recreation of the uploaded **“CHAT UI UPGRADE — HTML | CSS | JS”** video.

## Features

### Basic Chat UI
- Contact header with avatar, name and online status
- Incoming and outgoing message bubbles
- Message timestamps
- Message composer and send button
- Sending a message appends a new outgoing bubble

### Premium Chat UI
- Profile avatar and online indicator
- Voice call, video call and more-action icons
- Incoming and outgoing chat bubbles
- Read receipt double-check icon and timestamps
- Attachment picker
- Emoji insertion button
- Purple gradient send button
- Scrollable message history
- Responsive two-column comparison

## Run locally

No build step or package installation is required.

1. Extract the ZIP.
2. Open `index.html` in a modern browser.

Optional local server:

```bash
python3 -m http.server 8000
```

Visit `http://localhost:8000`.

## Project structure

```text
chat-ui-upgrade-project/
├── index.html
├── README.md
├── css/
│   └── styles.css
└── js/
    └── app.js
```

## Source code visible in the video

The recording shows HTML/CSS/JS editor panels, but the source text is too small in the
720x1280 recording to transcribe reliably and completely. The project therefore recreates
the visible Basic and Premium chat layouts and the interactions inferred from the screen.
No claim is made that this is the original creator's exact source code.

## Notes

- Messages are added locally in the browser only.
- There is no real-time chat server, account system, or message persistence.
- Voice/video buttons are visual controls in this frontend demo.
- Attachments are selectable locally; they are not uploaded.
