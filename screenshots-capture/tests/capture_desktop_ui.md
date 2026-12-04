# Capture · AskUI Desktop UI screenshots

Capture screenshots of the AskUI Desktop app's own screens for the documentation
site. Setup has already opened the app and scoped capture to its window, so every
`save_screenshot` below contains just the app window.

Before every `save_screenshot`, move the mouse to an empty area (e.g. the page
heading) and wait a moment so no tooltip or hover highlight is visible.

## Screens to capture

1. **A genuinely live run.** This is the one exception to the "never start
   runs" rule — start exactly this demo run and let it finish:
   1. Open the **Devices** page. If the **Pixel 9** profile is not connected,
      click **Start** and wait until it shows Ready (a cold boot can take
      several minutes — the card shows the phases). While its button reads
      **Checking…**, wait for it. If it reads **Set up**, click it, install
      what the dialog lists (Android platform-tools, then the Android SDK),
      close the dialog, then click **Start**.
      Caution: Use the **Pixel 9 (for Mac)** profile if you are operating a Mac!
   2. Open the **Tests** page and select `enable_airplane_mode_android.md`. Run it
      on the **Pixel 9** device (Run-on picker or right-click → Run on).
   3. Open the **Runs** page and select the run that just started. Wait until
      the conversation is visibly streaming — at least one agent message and
      one Android screenshot in the log, run still in progress.
   4. Call `save_screenshot[desktop-runs-live]` while the run is still
      executing.
   5. Let the run finish — do NOT stop it. When it is done, open the finished
      run's conversation log and scroll to a stretch that shows **both** an
      inline screenshot image **and** at least one tool call (the collapsible
      rows naming a tool, e.g. `move_mouse` / `mouse_click` / `screenshot`) —
      that pairing is the point of the shot: it shows what the agent looked at
      next to what it did. Expand a tool call if they render collapsed. With both
      visible in the same frame, call `save_screenshot[desktop-conversation-log]`.
      If no single frame can show both, capture the frame containing the image
      plus the nearest tool calls rather than a log of plain text.

2. Open the **Dashboard** page. Wait until its cards/counters have loaded, then
   call `save_screenshot[desktop-dashboard]`.

3. Open the **Devices** page (Device Center). Wait until the device list is
   shown, then call `save_screenshot[desktop-devices]`.

4. Still on the Devices page, click **Add device**. When the dialog with the
   device-kind cards is shown, call `save_screenshot[desktop-add-profile]`.

   For steps 5–8: the **Name** field keeps whatever was typed before, so after
   switching kind it still shows the previous kind's name — a Multi-computer
   screenshot labelled "An Android Device" teaches the reader the wrong thing.
   Before each of those captures, clear the Name field and type the name given
   for that kind, and check every other visible field belongs to the kind on
   screen (no leftover host, port, or image from the previous one).

5. In the same dialog, select the **Remote computer** kind so its fields (Host,
   Port, Display) are shown. Set **Name** to `Build Server`, then call
   `save_screenshot[desktop-profile-remote-computer]`.

6. Select the **Web browser** kind (Browser, Start URL, Headless fields). Set
   **Name** to `Chrome Browser`, then call
   `save_screenshot[desktop-profile-web-browser]`.

7. Select the **An Android emulator** kind (Device type, System image, Lifecycle),
   wait until its dropdowns have loaded. Set **Name** to `Pixel 9`, then call
   `save_screenshot[desktop-profile-android-emulator]`.

8. Select the **Multi computer** kind (rows of Name/Host/Port/Display/Prompt).
   Set the profile **Name** to `Build Farm`, and give the per-computer rows names
   that read as machines (e.g. `builder-01`, `builder-02`) — not a phone or
   browser name. Fill the first row's **Prompt** with a short machine note (e.g.
   `Windows 11; the build runs here.`) so the per-row field is visible in the
   shot. Then call `save_screenshot[desktop-profile-multi-computer]`.

9. Close the dialog with **Cancel** — do NOT save any profile.

10. Open the **Tests** page and select an existing test file so its editor and
    the Run controls (Run button, Run-on picker) are visible. Call
    `save_screenshot[desktop-tests-run]`.

10b. Still on the **Tests** page, select the project's `ui.md` in the file tree
    (the file the Tests page marks **Context only**). Below its editor a bar
    reads "Rather not write it by hand? PromptForge drafts your UI prompt from
    screenshots." — click its **Forge from screenshots** button. Wait until the
    PromptForge page is shown (the "Add screenshots" drop zone, the
    "Description (bullet points)" field and the disabled **Verify** button),
    then call `save_screenshot[desktop-tests-forge-ui]`. Return to the Tests
    page afterwards — do NOT upload a screenshot, type a description, or click
    Verify. If the project has no `ui.md`, skip this step and say so in the
    reason of the result you record.

10c. Still on the **Tests** page, close every open editor tab so the editor shows
    "No test open". Click its **Forge a test** button. Wait until the TestForge
    page is shown (the "Experimental" badge, the "Sources" section with
    "Choose files or a .zip" and "pick a folder", the optional "Description"
    field and the disabled **Start forging** button), then call
    `save_screenshot[desktop-tests-forge-test]`. Return to the Tests page
    afterwards — do NOT add a source, pick a folder, type a description, or
    click Start forging. If the page shows "TestForge needs an AskUI account"
    instead, take the screenshot anyway and say so in the report.

11. Right-click on an empty area of the file tree (below the last file) so the
    context menu opens with its **Create** section — "New Markdown",
    "New CSV", "New folder", and any "New setup.md"-style entries. With the
    menu open, call `save_screenshot[desktop-tests-context-menu]`, then press
    Escape to close it — do NOT click any menu entry.

12. Click the alarm-clock button next to the Run controls to open the
    **Scheduled runs** dialog. When it is shown, call
    `save_screenshot[desktop-schedule-dialog]`, then close it — do NOT add a
    schedule.

12b. Open the **Test Plans** page. Wait until the plans list is shown (each row
    is a `plans/<name>.yaml` plan with its test count, device and Run button) —
    or, if the project has no plans yet, its empty state. Then call
    `save_screenshot[desktop-plans]`. Do NOT create, edit, run, or delete a
    plan.

13. Open the **Extending** page, **Tool Store** tab. Wait for the tool list, then call
    `save_screenshot[desktop-utils-tools]`.

14. Switch to the **Secrets** tab, then call
    `save_screenshot[desktop-utils-secrets]`. Do NOT add, edit, or reveal any
    secret.

15. Switch to the **MCP Servers** tab, then call `save_screenshot[desktop-utils-mcp]`.

15b. Switch to the **Custom Tools** tab. Wait until the file list (or the
    empty drop zone) is shown, then call `save_screenshot[desktop-utils-custom]`.
    Do NOT add or remove any file.

15b2. Still on the **Custom Tools** tab, click **Forge a tool**. Wait until the
    ToolForge page is shown (the "Structured description" field, the "Example
    source" folder field and the disabled **Verify** button), then call
    `save_screenshot[desktop-utils-forge-tool]`. Return to **Extending → Custom
    Tools** afterwards — do NOT type a description, pick a folder, or click
    Verify.

15c. Switch to the **Reporting** tab. Wait until the "Create report" and
    "Reporting model" cards and the collapsed **Report format** row are shown.
    Click the collapsed **Report format** row at the bottom so the `utils/format.md` editor (or, if the project has no
    format file yet, its "Create utils/format.md" call-to-action) opens, then
    call `save_screenshot[desktop-utils-format]`. Do NOT change any setting,
    edit a file, or click Create.

15d. Switch to the **In-Flight Guidance** tab. Wait until the "In-Flight
    Guidance" card is shown (the "Enable In-Flight Guidance for this project"
    switch with its description), then call
    `save_screenshot[desktop-utils-inflight]`. Do NOT toggle it on or change any
    field.

15e. Switch to the **Dreaming** tab. Wait until the "Dreaming" card (with its
    "Experimental" badge and the "Enable Dreaming for this project" toggle) is
    shown, then call `save_screenshot[desktop-utils-dreaming]`. Do NOT turn
    Dreaming on, click "Analyze now", or change any field.

15e2. Switch to the **Usage limit** tab. Wait until the "Monthly limit for
    this project" section (the checkbox "Enforce a monthly usage limit for
    this project" with the amount field below it, and the line "This month on
    this computer: …") is shown, then call
    `save_screenshot[desktop-utils-usage]`. Do NOT tick the checkbox or enter
    an amount: each change is saved at once.

15f. Open the **Runs** page with no test selected. In the report pane on the
    right, under "No test selected", click **Generate Management Report** so
    the Management report dialog opens. Click
    the **90 days** preset so the range includes the demo run from step 1.
    Wait until the list of runs (each with a ticked checkbox) and the
    "Additional information" section are shown — or, if there are no runs in
    the range, the "No runs in this range." message. Then call
    `save_screenshot[desktop-management-report]`. Do NOT untick a run, type a
    software version, tick **Bundle the execution reports**, or click **Generate**. Close the
    dialog with **Cancel** afterwards.

16. With the demo project open, click the git branch chip in the top bar so
    the source-control flyout opens (changes list, commit field, sync row).
    Call `save_screenshot[desktop-git-chip]`, then press Escape — do NOT
    commit or sync.

17. On the **Tests** page with a test open, click the chevron of the **Run**
    split button so the profile dropdown (Run on) opens. Call
    `save_screenshot[desktop-run-dropdown]`, then press Escape — do NOT
    start a run this way.

## Done
The capture is successful when each screen above was shown and saved. Record
the result PASSED when every screen was saved. Otherwise record FAILED, and name
the missing screens in the reason.
