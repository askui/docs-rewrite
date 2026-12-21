# Capture · AskUI Desktop UI screenshots

Capture screenshots of the AskUI Desktop app's own screens for the documentation
site. Setup has already opened the app and scoped capture to its window, so every
`save_screenshot` below contains just the app window.

Before every `save_screenshot`, move the mouse to an empty area (e.g. the page
heading) and wait a moment so no tooltip or hover highlight is visible.

## Screens to capture

1. **A genuinely live run.** This is the one exception to the "never start
   runs" rule — start exactly this demo run and let it finish:
   1. Open the **Devices** page. If the **Pixel 9** device is not connected,
      click **Start** in its row and wait until its status reads **connected**
      (a cold boot can take several minutes — the row shows the phases). While
      its button reads **Checking…**, wait for it. If it reads **Set up**, click
      it: the device's setup opens as a page. Install what it lists (Android
      platform-tools, then the Android SDK), click **Close**, then click
      **Start**.
      Caution: Use the **Pixel 9 (for Mac)** profile if you are operating a Mac!
   2. Open the **Tests** page and select `enable_airplane_mode_android.md`. Run it
      on the **Pixel 9** device (Run-on picker or right-click → Run on).
   3. Open the **Runs** page and click the run that just started in the runs
      list. Its page opens on the **Conversation log** tab; the tabs
      **Results**, **Execution reports** and **Downloads** wait while it
      runs. Wait until the log shows the running test with its first actions
      in the list and an Android screen on the device stage beside it.
   4. Call `save_screenshot[desktop-runs-live]` while the run is still
      executing.
   5. Let the run finish — do NOT stop it. When it is done, stay on the
      **Conversation log** tab. In the test's list of actions, click an action
      that taps the screen, so the stage shows the screenshot with the tap
      drawn as a ring. With the list of actions, the picked action and the
      drawn ring visible in the same frame, call
      `save_screenshot[desktop-conversation-log]`.
   6. Click the **Results** tab of the same run. Wait until the figures (Pass
      rate, Conclusive, Duration, Cost), the status ring with **Groups**
      beside it and **All tests** are shown, then call `save_screenshot[desktop-runs-results]`.
   7. In the runs list, click the funnel button (**Filter runs**) so the
      filter panel opens with its groups **When**, **Outcome**, **Kind** and
      **Started by**. Call `save_screenshot[desktop-runs-filter]`, then click
      **Done** — do NOT change a filter.

2. Open the **Dashboard** page. Wait until its tiles (Latest run, Test suite,
   Pass rate over time, Recent runs) have loaded, then call
   `save_screenshot[desktop-dashboard]`.

3. Open the **Devices** page. Wait until the device list is shown (one row per
   device, each with its status and a **Connect** or **Start** button with a ▾
   beside it), then call `save_screenshot[desktop-devices]`.

4. Still on the Devices page, click **Add device**. The device editor opens as a
   page (beside the device list on a wide window). When it shows **What should
   the agent control?** with the device kinds, call
   `save_screenshot[desktop-add-profile]`.

   For steps 5–8: pick a kind by clicking its row. The editor then has tabs
   (**General**, **Connection**, **Provisioning**, **Agent prompt**,
   **Timeouts**); **Device type** at the editor's bottom goes back to the kinds.
   The **Name** field on the **General** tab keeps whatever was typed before, so
   after switching kind it still shows the previous kind's name — a screenshot
   of one kind labelled with another kind's name teaches the reader the wrong
   thing. Before each of those captures, open **General**, clear the Name field
   and type the name given for that kind, then open the tab named in the step
   and check every visible field belongs to the kind on screen.

5. Pick **Another computer**. Set **Name** to `Build Server`, then open the
   **Connection** tab so its fields (Host, Port, Display) are shown, and call
   `save_screenshot[desktop-profile-remote-computer]`.

6. Click **Device type**, pick **A web browser**. Set **Name** to
   `Chrome Browser`, then open the **Connection** tab (Browser, Start URL,
   Headless, Save downloads with the run) and call
   `save_screenshot[desktop-profile-web-browser]`.

7. Click **Device type**, pick **An Android emulator**. Set **Name** to
   `Pixel 9`, then open the **Provisioning** tab (Device type, System image,
   Lifecycle), wait until its dropdowns have loaded, and call
   `save_screenshot[desktop-profile-android-emulator]`.

8. Click **Device type**, expand **Advanced setups** if needed, and pick
   **Multiple devices**. Set **Name** to `Build Farm`, then open the
   **Connection** tab. Under **Add to the group**, click **Add** next to two
   devices so both show as numbered rows under **Devices, in order**.
   Then call `save_screenshot[desktop-profile-multiple-devices]`.

9. Close the editor with **Cancel** — do NOT save any device. If it asks
   **Discard the new device?**, click **Discard**.

10. Open the **Tests** page and select an existing test file so its editor and
    the Run controls (Run button, Run-on picker) are visible. Call
    `save_screenshot[desktop-tests-run]`.

10b. Still on the **Tests** page, select the project's `ui.md` in the file tree
    (the file the Tests page marks **Context only**). Below its editor a bar
    reads "Rather not write it by hand? PromptForge drafts your UI prompt from
    screenshots." — click its **Forge from screenshots** button. Wait until the
    PromptForge page is shown (the "Screenshots (optional)" drop zone, the
    "Description (bullet points)" field and the disabled **Verify** button),
    then call `save_screenshot[desktop-tests-forge-ui]`. Return to the Tests
    page afterwards — do NOT upload a screenshot, type a description, or click
    Verify. If the project has no `ui.md`, skip this step and say so in the
    reason of the result you record.

10c. Still on the **Tests** page, close every open editor tab so the editor shows
    "No test open". Click its **Forge a test** button. Wait until the TestForge
    page is shown (the "Sources" section with its drop zone and the
    **Pick a folder** button, the "Description" field and the disabled
    **Start forging** button), then call
    `save_screenshot[desktop-tests-forge-test]`. Return to the Tests page
    afterwards — do NOT add a source, pick a folder, type a description, or
    click Start forging. If the page shows "TestForge needs an AskUI account"
    instead, take the screenshot anyway and say so in the report.

11. Right-click on an empty area of the file tree (below the last file) so the
    context menu opens with its **Create** section — "New Markdown",
    "New CSV", "New folder", and any "New setup.md"-style entries. With the
    menu open, call `save_screenshot[desktop-tests-context-menu]`, then press
    Escape to close it — do NOT click any menu entry.

12. Click **Configure triggers** (the lightning button next to the Run
    controls). **Triggers for** the open test opens as a page. Click
    **Add trigger** so the **New trigger** editor shows **Trigger type**,
    **Device profile** and **Cadence**. Call
    `save_screenshot[desktop-schedule-dialog]`, then click **Cancel** and
    **Close** — do NOT add a trigger.

12b. Open the **Test Plans** page. Wait until the plans list is shown (each row
    is a plan with its test count, device and a **Run** button with a ▾ beside it) —
    or, if the project has no plans yet, its empty state. Then call
    `save_screenshot[desktop-plans]`. Do NOT create, edit, run, or delete a
    plan.

13. Open **Extending** and pick **Tool Store** in its section list (the side
    pane; on a narrow window the section select above the page title). Wait for
    the tool list, then call `save_screenshot[desktop-utils-tools]`. Do NOT
    click a tool's row.

14. Switch to the **Secrets** section. Keep its **Secrets** tab open, then call
    `save_screenshot[desktop-utils-secrets]`. Do NOT add, edit, or reveal any
    secret, and do NOT click a secret's row.

15. Switch to the **MCP Servers** section, then call
    `save_screenshot[desktop-utils-mcp]`. Do NOT click a server's row.

15b. Switch to the **Custom Tools** section. Wait until the file list (or the
    empty drop zone) is shown, then call `save_screenshot[desktop-utils-custom]`.
    Do NOT add or remove any file.

15b2. Still on the **Custom Tools** section, click **Forge a tool**. Wait until the
    ToolForge page is shown (the "Structured description" field, the "Example
    source" folder field and the disabled **Verify** button), then call
    `save_screenshot[desktop-utils-forge-tool]`. Return to **Extending → Custom
    Tools** afterwards — do NOT type a description, pick a folder, or click
    Verify.

15c. Switch to the **Reporting** section and open its **Format** tab. Click the
    collapsed **Report format** row so the `utils/format.md` editor (or, if the
    project has no format file yet, its call-to-action to create it) opens, then
    call `save_screenshot[desktop-utils-format]`. Do NOT change any setting,
    edit a file, or create one.

15d. Switch to the **In-Flight Guidance** section, **Setup** tab. Wait until
    the "In-Flight Guidance for this project" section with its switch is shown,
    then call
    `save_screenshot[desktop-utils-inflight]`. Do NOT toggle it on or change any
    field.

15e. Switch to the **Dreaming** section, **Setup** tab. Wait until the
    "Dreaming for this project" section with its switch is shown, then call `save_screenshot[desktop-utils-dreaming]`. Do NOT turn
    Dreaming on, click "Analyze now", or change any field.

15e2. Switch to the **Usage limit** section. Wait until the "Monthly limit for
    this project" section (the checkbox "Enforce a monthly usage limit for
    this project" with the amount field below it, and the line "This month on
    this computer: …") is shown, then call
    `save_screenshot[desktop-utils-usage]`. Do NOT tick the checkbox or enter
    an amount: each change is saved at once.

15f. Open the **Runs** page. At the foot of the runs list, click **Create
    management report**. The **Management report** editor opens as a page at
    "Step 1 of 2". Click the **90 days** preset so the range includes the demo
    run from step 1. Wait until the list of runs (each with a ticked checkbox)
    is shown — or, if there are no runs in the range, the "No runs in this
    range." message. Then call `save_screenshot[desktop-management-report]`.
    Do NOT untick a run or click **Next**. Close the editor with **Cancel**
    afterwards.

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
