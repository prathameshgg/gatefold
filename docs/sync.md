# Connect your devices

Gatefold can sync all 15 subjects through the [GitHub Contents API](https://docs.github.com/en/rest/repos/contents). This is optional. You can practice, retry missed questions, and export progress offline without connecting a GitHub account.

## First connection

1. Open the browser and site address where you have been practicing. Go to **Backup & restore**. You can export each subject to a JSON file for an independent copy.
2. Use a dedicated **private** repository named `gatefold-progress` under your personal GitHub account. If it does not exist, [create it](https://github.com/new) and initialize it with a README. Keep the application source in a separate repository.
3. Create a [fine-grained personal access token](https://github.com/settings/personal-access-tokens/new?contents=write). Give it a device-specific name and an expiration date. Choose **Only select repositories** and select **gatefold-progress** alone. Grant **Contents → Read and write** and keep the required metadata permission. No other permissions are needed.
4. In [Backup & restore](https://gatefold.surge.sh/#backup), open **Connect with GitHub**, paste the token into the password field and select **Connect and sync**. Wait for **Synced**.
5. On the other device, repeat steps 3 and 4 with the same GitHub account. This lets you revoke access on one device independently. Check the merged history on both devices with **Sync now**.

A browser that already has progress keeps a pre-sync snapshot. Download it from the relevant subject's **Backup & restore** page. This snapshot shares the browser's storage and will disappear if site data is cleared.

## What happens during sync

Gatefold stores each attempt locally before contacting GitHub. It checks for changes at startup, after edits, when the page becomes visible, on reconnection and once a minute while visible. Closing the app before upload leaves changes on the device until the next visit. Choose **Sync now** before switching devices if you need the latest changes immediately.

The planner rebuilds from your answers, exam session and daily target on each device. Gatefold stores the two choices in `planner.json` alongside `progress.json` in the same private repository. Existing connections need no new permissions. Subject exports contain practice data only.

On the first sync, an untouched default yields to a saved choice. If two older browsers have conflicting choices without timestamps, the first one synced wins for that setting. Select your preferred value again to change it. After that, the latest edit to each setting wins independently, including a switch back to Auto. A tie keeps the choice already on GitHub.

Attempts from different devices are combined. Matching legacy attempts are counted once across imported copies. New attempts have individual event IDs. For conflicting mastery or position updates, the newer timestamp wins. Keep device clocks accurate. The current question stays in place while you practice. Return to the overview to resume a session at its latest saved position.

## Privacy and recovery

- Connect only on trusted devices. The token is stored in browser local storage. Scripts running on the same origin can read it. Never share it in chat, commit it or put it in a URL.
- The private repository contains answer history, question identifiers, timestamps, mastery and resume positions in `progress.json`. These records persist in Git history. Anyone with repository access can read them. Keep the repository private.
- **Disconnect this device** removes the stored token. It preserves local progress and repository history. [Revoke the token on GitHub](https://github.com/settings/personal-access-tokens) if a device is lost. Reconnect with a new token when one expires.
- Importing a subject backup while connected merges it with existing attempts. While disconnected, importing replaces that subject after confirmation. Reconnecting can bring back attempts retained in the repository.
- If sync pauses, continue practicing locally. Check connectivity, repository visibility and token permissions. For an invalid file, export local progress before recovering a known-good version from the repository history.
