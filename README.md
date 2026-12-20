# 🖱️ AutoScroll – Smart Automatic Page Scrolling Tool

> **Automatically scroll any webpage. Load dynamic content. Reach the end without manual scrolling.**

AutoScroll is a lightweight browser-based JavaScript utility designed to automate webpage scrolling. It intelligently identifies the actual scrollable container, continuously scrolls through the page, and helps load additional content on websites that use lazy loading or infinite scrolling.

The tool includes automatic network activity monitoring, offline detection, adaptive scrolling delays, and automatic interaction with common pagination buttons such as "Load More", "Next Page", and "Retry".

Whether you're browsing long pages, loading dynamically generated content, or navigating infinite-scroll feeds, AutoScroll makes the process easier and more convenient.

## ✨ Features

- **Automatic Scrolling** – Continuously scrolls through webpages without manual interaction.
- **Smart Scroll Detection** – Automatically identifies the actual scrollable element on the webpage.
- **Dynamic Content Loading** – Helps trigger lazy-loaded content and infinite scrolling.
- **Network Activity Monitoring** – Tracks ongoing Fetch and XMLHttpRequest network requests.
- **Automatic Button Detection** – Detects and clicks buttons such as Load More, Show More, Next Page, and Retry.
- **Adaptive Scrolling Speed** – Automatically increases waiting time when no new content is detected.
- **Offline Detection** – Pauses scrolling when the internet connection is unavailable.
- **Automatic Resume** – Resumes scrolling when the internet connection returns.
- **Content Change Detection** – Monitors page height and DOM element count to identify new content.
- **Automatic Stop Detection** – Stops when no new content or network activity is detected for the configured timeout.
- **Manual Stop Control** – Stop the scrolling process at any time using a browser console command.
- **Configurable Settings** – Customize scrolling delays, timeout duration, and continuous scrolling behaviour.
- **Lightweight Script** – Runs directly inside the browser without requiring additional libraries.

## 🛠️ Technologies Used

- JavaScript (ES6+)
- Browser DOM API
- Window and Document API
- Fetch API
- XMLHttpRequest
- JavaScript Promises and Async/Await
- Mutation / DOM Element Inspection
- Browser Network Status API
- CSSOM (Computed Styles)
- Event Dispatching API

## 💻 Requirements

- Windows, macOS, or Linux computer
- Google Chrome, Microsoft Edge, or another compatible browser
- Active internet connection for loading online content
- Access to the webpage you want to scroll

**Note:** This utility is intended for desktop browsers and works on pages where JavaScript execution through the browser console is permitted.

## 🚀 How to Use

### Step 1 – Open a Webpage

1. Open Google Chrome or Microsoft Edge.
2. Visit the website or webpage you want to scroll.
3. Allow the webpage to load completely.

### Step 2 – Open Developer Console

1. Press `F12` to open Developer Tools.
2. Select the **Console** tab.
3. Open the `Autoscroll.js` file from this repository.
4. Copy the complete JavaScript code.
5. Paste the code into the browser console.
6. Press `Enter` to execute it.

### Step 3 – Start Automatic Scrolling

Once executed, AutoScroll automatically:

1. Identifies the main scrollable area.
2. Starts scrolling down the webpage.
3. Triggers lazy-loaded content.
4. Detects and clicks supported Load More buttons.
5. Monitors network activity.
6. Continues scrolling until the page reaches its stopping condition.

### Step 4 – Stop Scrolling Manually

To stop the scrolling process at any time:

1. Open the browser console.
2. Enter the following command:

```javascript
stopScroll = true;
```

3. Press `Enter`.

The scrolling process will stop safely.

## ⚙️ Configuration

You can customize the behaviour by modifying the configuration variables at the beginning of `Autoscroll.js`.

| Variable | Default Value | Description |
|---|---:|---|
| `DELAY` | `2000` | Base waiting time between scrolls (milliseconds). |
| `END_TIMEOUT` | `60000` | Time without detected changes before stopping (milliseconds). |
| `NEVER_STOP` | `false` | Keeps scrolling until manually stopped when enabled. |

### Example Configuration

```javascript
const DELAY = 2000;
const END_TIMEOUT = 60000;
const NEVER_STOP = false;
```

**Continuous Scrolling Mode:**

To keep scrolling continuously until you manually stop it, change:

```javascript
const NEVER_STOP = true;
```

Then execute:

```javascript
stopScroll = true;
```

whenever you want to stop.

## 🔍 How It Works

1. Initializes the scrolling configuration and manual stop variable.
2. Monitors Fetch and XMLHttpRequest activity to track pending network requests.
3. Identifies the webpage's actual scrollable container.
4. Scrolls near the bottom and performs a small upward and downward movement to trigger lazy-loading observers.
5. Detects and clicks supported pagination and retry buttons.
6. Waits for network requests to complete before continuing.
7. Checks changes in page height and DOM element count.
8. Increases the waiting interval when no new content appears.
9. Pauses automatically when the browser goes offline.
10. Resumes scrolling when the internet connection becomes available.
11. Stops automatically when the configured inactivity timeout is reached.

## ⚠️ Important Notes

- AutoScroll does not bypass website restrictions, authentication, or access controls.
- Content loading depends on the website's implementation of lazy loading and infinite scrolling.
- Some websites may use custom scrolling mechanisms that cannot be detected automatically.
- Automatic button detection is based on supported button text patterns.
- Network monitoring tracks Fetch and XMLHttpRequest requests initiated after the script patches these APIs.
- Requests that never finish may affect network waiting behaviour, although a maximum waiting period is configured.
- Some websites may block JavaScript execution through browser console restrictions.
- The automatic stopping mechanism uses page height and DOM element count as indicators of new content; it does not guarantee that every newly loaded item is detected.
- Use the latest version of Chrome or Edge for better compatibility.

## 🔐 Privacy & Responsible Use

AutoScroll runs locally inside your browser.

- No external libraries or third-party services are required.
- The script does not intentionally transmit your browsing data to an external server.
- Use it only on websites you are authorized to access.
- Respect website policies, rate limits, and content ownership.
- Avoid excessive automated requests that could affect website performance.

## 📜 License

This project is distributed under the license included in this repository. Please review the `LICENSE` file for details.

## 👨‍💻 Author

**Sam Wilson**

GitHub: [@rsamwilson2323-cloud](https://github.com/rsamwilson2323-cloud)

Project Repository: [Autoscroll](https://github.com/rsamwilson2323-cloud/Autoscroll)

---

⭐ If you find this project useful, consider giving the repository a star!
