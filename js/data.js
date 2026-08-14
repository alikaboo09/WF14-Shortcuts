// --- SVG Icons (Bootstrap) stored in variables for cleaner objects ---
const iconScissors = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M3.5 3.5c-.614-.884-.074-1.962.858-2.5L8 7.226 11.642 1c.932.538 1.472 1.616.858 2.5L8.81 8.61l1.556 2.661a2.5 2.5 0 1 1-.794.637L8 9.73l-1.572 2.177a2.5 2.5 0 1 1-.794-.637L7.19 8.61 3.5 3.5zm2.5 0c-.614-.884-.074-1.962.858-2.5L8 7.226 11.642 1c.932.538 1.472 1.616.858 2.5L8.81 8.61l1.556 2.661a2.5 2.5 0 1 1-.794.637L8 9.73l-1.572 2.177a2.5 2.5 0 1 1-.794-.637L7.19 8.61 6 3.5z"/></svg>`;
const iconCopy = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path fill-rule="evenodd" d="M4 2a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2zm2-1a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1V2a1 1 0 0 0-1-1zM2 5a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1v-1h1v1a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h1v1z"/></svg>`;
const iconPlay = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M10.804 8 5 4.633v6.734zm.792-.696a.802.802 0 0 1 0 1.392l-6.363 3.692C4.713 12.69 4 12.345 4 11.692V4.308c0-.653.713-.998 1.233-.696z"/></svg>`;
const iconLayout = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M1.5 3A1.5 1.5 0 0 1 3 1.5h10A1.5 1.5 0 0 1 14.5 3v10a1.5 1.5 0 0 1-1.5 1.5H3A1.5 1.5 0 0 1 1.5 13zm2 7.5V13h8v-2.5zM13 9.5V4H3v5.5z"/></svg>`;
const iconMusic = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M9 13c0 1.105-1.12 2-2.5 2S4 14.105 4 13s1.12-2 2.5-2 2.5.895 2.5 2"/><path fill-rule="evenodd" d="M9 3v10H8V3z"/><path d="M8 2.82a1 1 0 0 1 .804-.98l3-.6A1 1 0 0 1 13 2.22V4L8 5z"/></svg>`;
const iconTrack = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M8.235 1.559a.5.5 0 0 0-.47 0l-7.5 4a.5.5 0 0 0 0 .882L3.188 8 .264 9.559a.5.5 0 0 0 0 .882l7.5 4a.5.5 0 0 0 .47 0l7.5-4a.5.5 0 0 0 0-.882L12.813 8l2.922-1.559a.5.5 0 0 0 0-.882zm3.515 7.008L14.438 10 8 13.433 1.562 10 4.25 8.567l3.515 1.874a.5.5 0 0 0 .47 0zM8 9.433 1.562 6 8 2.567 14.438 6z"/></svg>`;

const waveformShortcuts = [
    // ==========================================
    // 1. FILE & PROJECT (Global Actions)
    // ==========================================
    { action: "New Project", category: "Global", keysWin: ["Ctrl", "N"], keysMac: ["Cmd", "N"], icon: iconLayout },
    { action: "Open Project", category: "Global", keysWin: ["Ctrl", "O"], keysMac: ["Cmd", "O"], icon: iconLayout },
    { action: "Save Project", category: "Global", keysWin: ["Ctrl", "S"], keysMac: ["Cmd", "S"], icon: iconLayout },
    { action: "Save Project As", category: "Global", keysWin: ["Ctrl", "Shift", "S"], keysMac: ["Cmd", "Shift", "S"], icon: iconLayout },
    { action: "Export Render", category: "Global", keysWin: ["Ctrl", "Alt", "R"], keysMac: ["Cmd", "Option", "R"], icon: iconLayout },
    { action: "Open Settings / Preferences", category: "Global", keysWin: ["Ctrl", "P"], keysMac: ["Cmd", ","], icon: iconLayout },
    { action: "Undo Last Action", category: "Global", keysWin: ["Ctrl", "Z"], keysMac: ["Cmd", "Z"], icon: iconCopy },
    { action: "Redo Last Action", category: "Global", keysWin: ["Ctrl", "Shift", "Z"], keysMac: ["Cmd", "Shift", "Z"], icon: iconCopy },
    { action: "Quit Waveform", category: "Global", keysWin: ["Alt", "F4"], keysMac: ["Cmd", "Q"], icon: iconLayout },

    // ==========================================
    // 2. TRANSPORT (Playback & Recording)
    // ==========================================
    { action: "Play / Stop", category: "Transport", keysWin: ["Spacebar"], keysMac: ["Spacebar"], icon: iconPlay },
    { action: "Toggle Record", category: "Transport", keysWin: ["R"], keysMac: ["R"], icon: iconPlay },
    { action: "Toggle Loop (Cycle) Mode", category: "Transport", keysWin: ["L"], keysMac: ["L"], icon: iconPlay },
    { action: "Toggle Metronome / Click Track", category: "Transport", keysWin: ["C"], keysMac: ["C"], icon: iconPlay },
    { action: "Toggle Snap to Grid", category: "Transport", keysWin: ["Q"], keysMac: ["Q"], icon: iconPlay },
    { action: "Toggle Punch In/Out", category: "Transport", keysWin: ["P"], keysMac: ["P"], icon: iconPlay },
    { action: "Toggle Automation Read", category: "Transport", keysWin: ["A"], keysMac: ["A"], icon: iconPlay },
    { action: "Return to Start of Project", category: "Transport", keysWin: ["Home"], keysMac: ["Return"], icon: iconPlay },
    { action: "Jump to End of Project", category: "Transport", keysWin: ["End"], keysMac: ["Option", "Return"], icon: iconPlay },
    { action: "Fast Forward", category: "Transport", keysWin: ["Shift", "Right Arrow"], keysMac: ["Shift", "Right Arrow"], icon: iconPlay },
    { action: "Rewind", category: "Transport", keysWin: ["Shift", "Left Arrow"], keysMac: ["Shift", "Left Arrow"], icon: iconPlay },
    { action: "Nudge Cursor Right", category: "Transport", keysWin: ["Right Arrow"], keysMac: ["Right Arrow"], icon: iconPlay },
    { action: "Nudge Cursor Left", category: "Transport", keysWin: ["Left Arrow"], keysMac: ["Left Arrow"], icon: iconPlay },
    { action: "Insert Marker", category: "Transport", keysWin: ["Insert"], keysMac: ["Cmd", "Return"], icon: iconPlay },
    { action: "Next Marker", category: "Transport", keysWin: ["Page Down"], keysMac: ["Page Down"], icon: iconPlay },
    { action: "Previous Marker", category: "Transport", keysWin: ["Page Up"], keysMac: ["Page Up"], icon: iconPlay },
    { action: "Abort Current Recording", category: "Transport", keysWin: ["Ctrl", "Spacebar"], keysMac: ["Cmd", "Spacebar"], icon: iconPlay },

    // ==========================================
    // 3. EDITING (Clips & Timelines)
    // ==========================================
    { action: "Split Clip at Cursor", category: "Editing", keysWin: ["/"], keysMac: ["/"], icon: iconScissors },
    { action: "Cut Selected Clip", category: "Editing", keysWin: ["Ctrl", "X"], keysMac: ["Cmd", "X"], icon: iconScissors },
    { action: "Copy Selected Clip", category: "Editing", keysWin: ["Ctrl", "C"], keysMac: ["Cmd", "C"], icon: iconCopy },
    { action: "Paste from Clipboard", category: "Editing", keysWin: ["Ctrl", "V"], keysMac: ["Cmd", "V"], icon: iconCopy },
    { action: "Paste Insert (Push Clips Right)", category: "Editing", keysWin: ["Ctrl", "Shift", "V"], keysMac: ["Cmd", "Shift", "V"], icon: iconCopy },
    { action: "Delete Selected Clip", category: "Editing", keysWin: ["Delete"], keysMac: ["Backspace"], icon: iconScissors },
    { action: "Delete and Close Gap (Ripple)", category: "Editing", keysWin: ["Shift", "Delete"], keysMac: ["Shift", "Backspace"], icon: iconScissors },
    { action: "Duplicate Selection", category: "Editing", keysWin: ["Ctrl", "D"], keysMac: ["Cmd", "D"], icon: iconCopy },
    { action: "Select All in Track", category: "Editing", keysWin: ["Ctrl", "A"], keysMac: ["Cmd", "A"], icon: iconCopy },
    { action: "Select All in Project", category: "Editing", keysWin: ["Ctrl", "Shift", "A"], keysMac: ["Cmd", "Shift", "A"], icon: iconCopy },
    { action: "Mute / Unmute Selected Clip", category: "Editing", keysWin: ["Alt", "M"], keysMac: ["Option", "M"], icon: iconScissors },
    { action: "Lock / Unlock Selected Clip", category: "Editing", keysWin: ["Ctrl", "L"], keysMac: ["Cmd", "L"], icon: iconScissors },
    { action: "Move Clip Up One Track", category: "Editing", keysWin: ["Alt", "Up Arrow"], keysMac: ["Option", "Up Arrow"], icon: iconCopy },
    { action: "Move Clip Down One Track", category: "Editing", keysWin: ["Alt", "Down Arrow"], keysMac: ["Option", "Down Arrow"], icon: iconCopy },
    { action: "Trim Clip to Left of Cursor", category: "Editing", keysWin: ["Alt", "["], keysMac: ["Option", "["], icon: iconScissors },
    { action: "Trim Clip to Right of Cursor", category: "Editing", keysWin: ["Alt", "]"], keysMac: ["Option", "]"], icon: iconScissors },
    { action: "Create Crossfade", category: "Editing", keysWin: ["X"], keysMac: ["X"], icon: iconScissors },
    { action: "Heal / Merge Split Clips", category: "Editing", keysWin: ["Ctrl", "J"], keysMac: ["Cmd", "J"], icon: iconCopy },
    { action: "Pitch Up 1 Semitone", category: "Editing", keysWin: ["Shift", "+"], keysMac: ["Shift", "+"], icon: iconScissors },
    { action: "Pitch Down 1 Semitone", category: "Editing", keysWin: ["Shift", "-"], keysMac: ["Shift", "-"], icon: iconScissors },

    // ==========================================
    // 4. UI & VIEW (Navigation & Windows)
    // ==========================================
    { action: "Toggle Browser Panel", category: "View", keysWin: ["B"], keysMac: ["B"], icon: iconLayout },
    { action: "Toggle Mixer Panel", category: "View", keysWin: ["M"], keysMac: ["M"], icon: iconLayout },
    { action: "Toggle Properties Panel", category: "View", keysWin: ["I"], keysMac: ["I"], icon: iconLayout },
    { action: "Toggle MIDI Editor Window", category: "View", keysWin: ["E"], keysMac: ["E"], icon: iconLayout },
    { action: "Enter Full Screen", category: "View", keysWin: ["F11"], keysMac: ["Cmd", "Ctrl", "F"], icon: iconLayout },
    { action: "Zoom In Horizontally", category: "View", keysWin: ["Up Arrow"], keysMac: ["Up Arrow"], icon: iconLayout },
    { action: "Zoom Out Horizontally", category: "View", keysWin: ["Down Arrow"], keysMac: ["Down Arrow"], icon: iconLayout },
    { action: "Zoom to Fit Project", category: "View", keysWin: ["F"], keysMac: ["F"], icon: iconLayout },
    { action: "Zoom to Fit Selection", category: "View", keysWin: ["Shift", "F"], keysMac: ["Shift", "F"], icon: iconLayout },
    { action: "Scroll View Left", category: "View", keysWin: ["Alt", "Left Arrow"], keysMac: ["Option", "Left Arrow"], icon: iconLayout },
    { action: "Scroll View Right", category: "View", keysWin: ["Alt", "Right Arrow"], keysMac: ["Option", "Right Arrow"], icon: iconLayout },
    { action: "Increase Track Height", category: "View", keysWin: ["Ctrl", "Up Arrow"], keysMac: ["Cmd", "Up Arrow"], icon: iconLayout },
    { action: "Decrease Track Height", category: "View", keysWin: ["Ctrl", "Down Arrow"], keysMac: ["Cmd", "Down Arrow"], icon: iconLayout },
    { action: "Fit All Tracks Vertically", category: "View", keysWin: ["Shift", "Down Arrow"], keysMac: ["Shift", "Down Arrow"], icon: iconLayout },
    { action: "Toggle Video Window", category: "View", keysWin: ["V"], keysMac: ["V"], icon: iconLayout },
    { action: "Toggle Chord Track", category: "View", keysWin: ["H"], keysMac: ["H"], icon: iconLayout },
    { action: "Toggle Marker Track", category: "View", keysWin: ["K"], keysMac: ["K"], icon: iconLayout },

    // ==========================================
    // 5. TRACKS (Routing & Management)
    // ==========================================
    { action: "Create New Audio Track", category: "Track", keysWin: ["T"], keysMac: ["T"], icon: iconTrack },
    { action: "Create New Folder Track", category: "Track", keysWin: ["Shift", "T"], keysMac: ["Shift", "T"], icon: iconTrack },
    { action: "Create New Submix Track", category: "Track", keysWin: ["Ctrl", "Shift", "M"], keysMac: ["Cmd", "Shift", "M"], icon: iconTrack },
    { action: "Mute Selected Track", category: "Track", keysWin: ["Shift", "M"], keysMac: ["Shift", "M"], icon: iconTrack },
    { action: "Solo Selected Track", category: "Track", keysWin: ["Shift", "S"], keysMac: ["Shift", "S"], icon: iconTrack },
    { action: "Arm Selected Track", category: "Track", keysWin: ["Shift", "R"], keysMac: ["Shift", "R"], icon: iconTrack },
    { action: "Delete Selected Track", category: "Track", keysWin: ["Ctrl", "Delete"], keysMac: ["Cmd", "Backspace"], icon: iconTrack },
    { action: "Duplicate Track", category: "Track", keysWin: ["Ctrl", "Shift", "D"], keysMac: ["Cmd", "Shift", "D"], icon: iconTrack },
    { action: "Select Next Track", category: "Track", keysWin: ["Tab"], keysMac: ["Tab"], icon: iconTrack },
    { action: "Select Previous Track", category: "Track", keysWin: ["Shift", "Tab"], keysMac: ["Shift", "Tab"], icon: iconTrack },
    { action: "Freeze Track", category: "Track", keysWin: ["Ctrl", "F"], keysMac: ["Cmd", "F"], icon: iconTrack },
    { action: "Unfreeze Track", category: "Track", keysWin: ["Ctrl", "Shift", "F"], keysMac: ["Cmd", "Shift", "F"], icon: iconTrack },
    { action: "Insert Plugin to Track", category: "Track", keysWin: ["Ctrl", "I"], keysMac: ["Cmd", "I"], icon: iconTrack },
    { action: "Bypass All Track Plugins", category: "Track", keysWin: ["Alt", "B"], keysMac: ["Option", "B"], icon: iconTrack },

    // ==========================================
    // 6. MIDI & PIANO ROLL
    // ==========================================
    { action: "Insert New MIDI Clip", category: "MIDI", keysWin: ["G"], keysMac: ["G"], icon: iconMusic },
    { action: "Quantize Selected Notes", category: "MIDI", keysWin: ["Ctrl", "Q"], keysMac: ["Cmd", "Q"], icon: iconMusic },
    { action: "Open Note Velocity Dialog", category: "MIDI", keysWin: ["Ctrl", "Shift", "V"], keysMac: ["Cmd", "Shift", "V"], icon: iconMusic },
    { action: "Make Notes Legato", category: "MIDI", keysWin: ["Alt", "L"], keysMac: ["Option", "L"], icon: iconMusic },
    { action: "Transpose Up One Octave", category: "MIDI", keysWin: ["Shift", "Up Arrow"], keysMac: ["Shift", "Up Arrow"], icon: iconMusic },
    { action: "Transpose Down One Octave", category: "MIDI", keysWin: ["Shift", "Down Arrow"], keysMac: ["Shift", "Down Arrow"], icon: iconMusic },
    { action: "Transpose Up One Semitone", category: "MIDI", keysWin: ["Alt", "Up Arrow"], keysMac: ["Option", "Up Arrow"], icon: iconMusic },
    { action: "Transpose Down One Semitone", category: "MIDI", keysWin: ["Alt", "Down Arrow"], keysMac: ["Option", "Down Arrow"], icon: iconMusic },
    { action: "Select All MIDI Notes", category: "MIDI", keysWin: ["Ctrl", "A"], keysMac: ["Cmd", "A"], icon: iconMusic },
    { action: "Invert Note Selection", category: "MIDI", keysWin: ["Ctrl", "I"], keysMac: ["Cmd", "I"], icon: iconMusic },
    { action: "Toggle Step Entry Mode", category: "MIDI", keysWin: ["S"], keysMac: ["S"], icon: iconMusic },
    { action: "Nudge Note Left", category: "MIDI", keysWin: ["Left Arrow"], keysMac: ["Left Arrow"], icon: iconMusic },
    { action: "Nudge Note Right", category: "MIDI", keysWin: ["Right Arrow"], keysMac: ["Right Arrow"], icon: iconMusic },
    { action: "Increase Note Length", category: "MIDI", keysWin: ["Alt", "Right Arrow"], keysMac: ["Option", "Right Arrow"], icon: iconMusic },
    { action: "Decrease Note Length", category: "MIDI", keysWin: ["Alt", "Left Arrow"], keysMac: ["Option", "Left Arrow"], icon: iconMusic },
    { action: "Mute Selected Notes", category: "MIDI", keysWin: ["Alt", "M"], keysMac: ["Option", "M"], icon: iconMusic },
    { action: "Preview MIDI Note", category: "MIDI", keysWin: ["Alt", "Spacebar"], keysMac: ["Option", "Spacebar"], icon: iconMusic }
];