package io.github.stickhubs.swiftnet;

import android.app.Activity;
import android.app.AlertDialog;
import android.app.DownloadManager;
import android.content.ActivityNotFoundException;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.graphics.Bitmap;
import android.graphics.Color;
import android.graphics.Typeface;
import android.graphics.drawable.GradientDrawable;
import android.net.Uri;
import android.os.Bundle;
import android.os.Environment;
import android.text.InputType;
import android.util.TypedValue;
import android.view.Gravity;
import android.view.KeyEvent;
import android.view.View;
import android.view.ViewGroup;
import android.view.WindowManager;
import android.view.inputmethod.EditorInfo;
import android.view.inputmethod.InputMethodManager;
import android.webkit.CookieManager;
import android.webkit.URLUtil;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Button;
import android.widget.EditText;
import android.widget.FrameLayout;
import android.widget.LinearLayout;
import android.widget.PopupMenu;
import android.widget.ProgressBar;
import android.widget.TextView;
import android.widget.Toast;

import androidx.webkit.WebViewAssetLoader;

import org.json.JSONArray;
import org.json.JSONObject;

import java.io.ByteArrayInputStream;
import java.util.ArrayList;
import java.util.List;

/**
 * SwiftNet for Android: a web browser made for Stick Hubs, with tabs, bookmarks, history, an ad blocker,
 * a new tab page and the offline Arcade (ArcadeActivity) for BluePixel games.
 */
public class BrowserActivity extends Activity {
    private static final String HOST = "https://appassets.androidplatform.net";
    private static final String NEWTAB = HOST + "/assets/newtab.html";
    private static final String HOME = "https://stick-hubs.github.io/";
    private static final String[][] ENGINES = {
            {"Google", "https://www.google.com/search?q=%s"},
            {"Bing", "https://www.bing.com/search?q=%s"},
            {"DuckDuckGo", "https://duckduckgo.com/?q=%s"},
            {"Swiss (Stick Hubs)", "https://stick-hubs.github.io/swiss/?q=%s"}
    };
    private static final int FILE_PICK = 11;

    private final List<Tab> tabs = new ArrayList<>();
    private Tab current;
    private FrameLayout content;
    private EditText address;
    private ProgressBar progress;
    private Button tabsBtn;
    private LinearLayout bar;
    private SharedPreferences prefs;
    private WebViewAssetLoader loader;
    private View fullView;
    private WebChromeClient.CustomViewCallback fullCallback;
    private ValueCallback<Uri[]> fileCallback;
    private int adsBlocked;

    private static class Tab {
        WebView web;
        String title = "New tab";
        String url = NEWTAB;
    }

    private int dp(float v) { return (int) TypedValue.applyDimension(TypedValue.COMPLEX_UNIT_DIP, v, getResources().getDisplayMetrics()); }

    @Override
    protected void onCreate(Bundle saved) {
        super.onCreate(saved);
        prefs = getSharedPreferences("swiftnet", MODE_PRIVATE);
        adsBlocked = prefs.getInt("adsBlocked", 0);
        getWindow().setStatusBarColor(Color.parseColor("#1d5fa8"));
        getWindow().setNavigationBarColor(Color.parseColor("#0d2a52"));
        getWindow().setSoftInputMode(WindowManager.LayoutParams.SOFT_INPUT_ADJUST_RESIZE);
        loader = new WebViewAssetLoader.Builder().addPathHandler("/assets/", new WebViewAssetLoader.AssetsPathHandler(this)).build();

        LinearLayout root = new LinearLayout(this);
        root.setOrientation(LinearLayout.VERTICAL);
        root.setBackgroundColor(Color.WHITE);

        // the Aero toolbar: home, the address bar, tabs and the menu
        bar = new LinearLayout(this);
        bar.setOrientation(LinearLayout.HORIZONTAL);
        bar.setGravity(Gravity.CENTER_VERTICAL);
        bar.setPadding(dp(6), dp(6), dp(6), dp(6));
        GradientDrawable aero = new GradientDrawable(GradientDrawable.Orientation.TOP_BOTTOM,
                new int[]{Color.parseColor("#a3d2f7"), Color.parseColor("#62a7e8"), Color.parseColor("#2a6ab8"), Color.parseColor("#3283d6")});
        bar.setBackground(aero);

        Button home = toolButton("⌂");
        home.setOnClickListener(v -> load(prefs.getString("home", HOME)));
        bar.addView(home);

        address = new EditText(this);
        address.setSingleLine(true);
        address.setHint("Search or type a web address");
        address.setTextSize(15);
        address.setTextColor(Color.parseColor("#1e2a3a"));
        address.setHintTextColor(Color.parseColor("#7d93ad"));
        address.setInputType(InputType.TYPE_CLASS_TEXT | InputType.TYPE_TEXT_VARIATION_URI);
        address.setImeOptions(EditorInfo.IME_ACTION_GO);
        address.setSelectAllOnFocus(true);
        address.setPadding(dp(12), 0, dp(12), 0);
        GradientDrawable box = new GradientDrawable();
        box.setColor(Color.WHITE);
        box.setCornerRadius(dp(18));
        box.setStroke(dp(1), Color.parseColor("#1b4f8f"));
        address.setBackground(box);
        LinearLayout.LayoutParams alp = new LinearLayout.LayoutParams(0, dp(38), 1);
        alp.setMargins(dp(4), 0, dp(4), 0);
        address.setLayoutParams(alp);
        address.setOnEditorActionListener((v, id, ev) -> {
            if (id == EditorInfo.IME_ACTION_GO || (ev != null && ev.getKeyCode() == KeyEvent.KEYCODE_ENTER)) {
                go(address.getText().toString());
                hideKeyboard();
                return true;
            }
            return false;
        });
        bar.addView(address);

        tabsBtn = toolButton("1");
        tabsBtn.setOnClickListener(v -> showTabs());
        bar.addView(tabsBtn);
        Button menu = toolButton("⋮");
        menu.setOnClickListener(this::showMenu);
        bar.addView(menu);
        root.addView(bar, new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT));

        progress = new ProgressBar(this, null, android.R.attr.progressBarStyleHorizontal);
        progress.setMax(100);
        progress.setVisibility(View.GONE);
        root.addView(progress, new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, dp(3)));

        content = new FrameLayout(this);
        root.addView(content, new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, 0, 1));
        setContentView(root);

        // open the tabs from last time, or a link another app sent
        Intent in = getIntent();
        String link = in != null && Intent.ACTION_VIEW.equals(in.getAction()) && in.getData() != null ? in.getData().toString() : null;
        try {
            JSONArray last = new JSONArray(prefs.getString("tabs", "[]"));
            for (int i = 0; i < last.length(); i++) newTab(last.getString(i), false);
        } catch (Exception e) { /* start fresh */ }
        if (link != null) newTab(link, true);
        else if (tabs.isEmpty()) newTab(prefs.getString("home", HOME), true);
        else switchTo(tabs.get(tabs.size() - 1));
    }

    @Override
    protected void onNewIntent(Intent intent) {
        super.onNewIntent(intent);
        if (Intent.ACTION_VIEW.equals(intent.getAction()) && intent.getData() != null) newTab(intent.getData().toString(), true);
    }

    private Button toolButton(String label) {
        Button b = new Button(this);
        b.setText(label);
        b.setTextSize(18);
        b.setTextColor(Color.WHITE);
        b.setTypeface(Typeface.DEFAULT_BOLD);
        b.setAllCaps(false);
        b.setPadding(0, 0, 0, 0);
        GradientDrawable g = new GradientDrawable();
        g.setColor(Color.parseColor("#33ffffff"));
        g.setCornerRadius(dp(6));
        g.setStroke(dp(1), Color.parseColor("#66ffffff"));
        b.setBackground(g);
        b.setLayoutParams(new LinearLayout.LayoutParams(dp(40), dp(38)));
        return b;
    }

    private void hideKeyboard() {
        InputMethodManager imm = (InputMethodManager) getSystemService(Context.INPUT_METHOD_SERVICE);
        if (imm != null) imm.hideSoftInputFromWindow(address.getWindowToken(), 0);
        address.clearFocus();
    }

    // ---------------------------------------------------------------- tabs
    private Tab newTab(String url, boolean show) {
        Tab t = new Tab();
        t.web = makeWebView(t);
        t.url = url;
        tabs.add(t);
        t.web.loadUrl(url);
        if (show) switchTo(t);
        return t;
    }

    private void switchTo(Tab t) {
        current = t;
        content.removeAllViews();
        content.addView(t.web, new FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));
        showUrl(t);
        tabsBtn.setText(String.valueOf(tabs.size()));
    }

    private void closeTab(Tab t) {
        int i = tabs.indexOf(t);
        tabs.remove(t);
        t.web.destroy();
        if (tabs.isEmpty()) newTab(NEWTAB, true);
        else if (t == current) switchTo(tabs.get(Math.max(0, i - 1)));
        tabsBtn.setText(String.valueOf(tabs.size()));
    }

    private void showTabs() {
        List<String> names = new ArrayList<>();
        for (Tab t : tabs) names.add((t == current ? "▶ " : "") + (t.title == null || t.title.isEmpty() ? t.url : t.title));
        names.add("＋ New tab");
        new AlertDialog.Builder(this).setTitle("Tabs (" + tabs.size() + ")")
                .setItems(names.toArray(new String[0]), (d, which) -> {
                    if (which == tabs.size()) { newTab(NEWTAB, true); return; }
                    switchTo(tabs.get(which));
                })
                .setNeutralButton("Close this tab", (d, w) -> closeTab(current))
                .setNegativeButton("Close all", (d, w) -> {
                    for (Tab t : new ArrayList<>(tabs)) { tabs.remove(t); t.web.destroy(); }
                    newTab(NEWTAB, true);
                })
                .show();
    }

    private void showUrl(Tab t) {
        if (address.hasFocus()) return;
        address.setText(t.url != null && t.url.startsWith(NEWTAB) ? "" : t.url);
    }

    // ---------------------------------------------------------------- going places
    private void go(String text) {
        String s = text.trim();
        if (s.isEmpty()) return;
        String url;
        if (s.matches("^[a-zA-Z][a-zA-Z0-9+.-]*://.*")) url = s;
        else if (!s.contains(" ") && s.contains(".") && !s.endsWith(".")) url = "https://" + s;
        else url = search(s);
        load(url);
    }

    private String search(String q) {
        int e = Math.max(0, Math.min(ENGINES.length - 1, prefs.getInt("engine", 0)));
        return ENGINES[e][1].replace("%s", Uri.encode(q));
    }

    private void load(String url) {
        if (current == null) newTab(url, true);
        else current.web.loadUrl(url);
    }

    private WebView makeWebView(Tab tab) {
        WebView w = new WebView(this);
        WebSettings s = w.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setDatabaseEnabled(true);
        s.setBuiltInZoomControls(true);
        s.setDisplayZoomControls(false);
        s.setLoadWithOverviewMode(true);
        s.setUseWideViewPort(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setAllowFileAccess(false);
        s.setUserAgentString(s.getUserAgentString().replace("; wv", "") + " SwiftNet/1.2");
        if (prefs.getBoolean("desktop", false)) s.setUserAgentString(desktopAgent());
        CookieManager.getInstance().setAcceptThirdPartyCookies(w, false);

        w.setWebViewClient(new WebViewClient() {
            @Override
            public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest req) {
                Uri u = req.getUrl();
                if ("appassets.androidplatform.net".equals(u.getHost())) return loader.shouldInterceptRequest(u);
                // the ad blocker: stop ads and trackers, never the page itself
                if (!req.isForMainFrame() && prefs.getBoolean("adblock", true) && AdBlock.blocked(u.getHost())) {
                    adsBlocked++;
                    return new WebResourceResponse("text/plain", "utf-8", new ByteArrayInputStream(new byte[0]));
                }
                return null;
            }

            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest req) {
                String url = req.getUrl().toString();
                if (url.startsWith("swiftnet:arcade")) { openArcade(); return true; }
                if (url.startsWith("swiftnet:search")) { String q = Uri.parse(url.replace("swiftnet:search", "https://x/")).getQueryParameter("q"); if (q != null) go(q); return true; }
                if (url.startsWith("http://") || url.startsWith("https://")) return false;
                // other apps: maps, mail, phone, Play links …
                try {
                    Intent i = url.startsWith("intent:") ? Intent.parseUri(url, Intent.URI_INTENT_SCHEME) : new Intent(Intent.ACTION_VIEW, Uri.parse(url));
                    i.addCategory(Intent.CATEGORY_BROWSABLE);
                    i.setComponent(null);
                    startActivity(i);
                } catch (Exception e) { Toast.makeText(BrowserActivity.this, "No app can open this link", Toast.LENGTH_SHORT).show(); }
                return true;
            }

            @Override
            public void onPageStarted(WebView view, String url, Bitmap favicon) {
                tab.url = url;
                if (tab == current) showUrl(tab);
            }

            @Override
            public void onPageFinished(WebView view, String url) {
                tab.url = url;
                if (tab == current) showUrl(tab);
                if (!url.startsWith(HOST) && view.getTitle() != null) addHistory(view.getTitle(), url);
                saveTabs();
            }
        });
        w.setWebChromeClient(new WebChromeClient() {
            @Override
            public void onProgressChanged(WebView view, int p) {
                if (tab != current) return;
                progress.setProgress(p);
                progress.setVisibility(p < 100 ? View.VISIBLE : View.GONE);
            }

            @Override
            public void onReceivedTitle(WebView view, String title) { tab.title = title; }

            // full screen videos and games
            @Override
            public void onShowCustomView(View view, CustomViewCallback cb) {
                if (fullView != null) { cb.onCustomViewHidden(); return; }
                fullView = view; fullCallback = cb;
                ((ViewGroup) getWindow().getDecorView()).addView(view, new FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));
                getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_FULLSCREEN | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY);
            }

            @Override
            public void onHideCustomView() { exitFullscreen(); }

            // "choose a file" buttons on web pages
            @Override
            public boolean onShowFileChooser(WebView view, ValueCallback<Uri[]> cb, FileChooserParams params) {
                if (fileCallback != null) fileCallback.onReceiveValue(null);
                fileCallback = cb;
                try { startActivityForResult(params.createIntent(), FILE_PICK); } catch (ActivityNotFoundException e) { fileCallback = null; return false; }
                return true;
            }
        });
        // downloads go to the phone's Downloads folder
        w.setDownloadListener((url, agent, disposition, mime, length) -> {
            String name = URLUtil.guessFileName(url, disposition, mime);
            try {
                DownloadManager.Request r = new DownloadManager.Request(Uri.parse(url));
                r.setMimeType(mime);
                r.addRequestHeader("User-Agent", agent);
                String cookies = CookieManager.getInstance().getCookie(url);
                if (cookies != null) r.addRequestHeader("Cookie", cookies);
                r.setNotificationVisibility(DownloadManager.Request.VISIBILITY_VISIBLE_NOTIFY_COMPLETED);
                r.setDestinationInExternalPublicDir(Environment.DIRECTORY_DOWNLOADS, name);
                ((DownloadManager) getSystemService(DOWNLOAD_SERVICE)).enqueue(r);
                boolean game = name.toLowerCase().matches(".*\\.(bpx|sl2|zip)$");
                Toast.makeText(this, game ? "Downloading " + name + ". Open the Arcade and tap Add games to play it." : "Downloading " + name, Toast.LENGTH_LONG).show();
            } catch (Exception e) {
                // blob: and data: downloads can't go through the download manager
                Toast.makeText(this, "This download can't be saved by SwiftNet", Toast.LENGTH_SHORT).show();
            }
        });
        return w;
    }

    private String desktopAgent() {
        return "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36 SwiftNet/1.2";
    }

    private void exitFullscreen() {
        if (fullView == null) return;
        ((ViewGroup) getWindow().getDecorView()).removeView(fullView);
        fullView = null;
        getWindow().getDecorView().setSystemUiVisibility(0);
        if (fullCallback != null) fullCallback.onCustomViewHidden();
        fullCallback = null;
    }

    @Override
    protected void onActivityResult(int req, int result, Intent data) {
        super.onActivityResult(req, result, data);
        if (req == FILE_PICK && fileCallback != null) {
            fileCallback.onReceiveValue(WebChromeClient.FileChooserParams.parseResult(result, data));
            fileCallback = null;
        }
    }

    // ---------------------------------------------------------------- the menu
    private void showMenu(View anchor) {
        PopupMenu m = new PopupMenu(this, anchor);
        m.getMenu().add(0, 1, 0, "New tab");
        m.getMenu().add(0, 2, 0, "Forward");
        m.getMenu().add(0, 3, 0, "Reload");
        m.getMenu().add(0, 4, 0, isBookmarked() ? "★ Remove bookmark" : "☆ Bookmark this page");
        m.getMenu().add(0, 5, 0, "Bookmarks");
        m.getMenu().add(0, 6, 0, "History");
        m.getMenu().add(0, 7, 0, "Downloads");
        m.getMenu().add(0, 8, 0, "🎮 Arcade (play offline)");
        m.getMenu().add(0, 9, 0, "Find on page");
        m.getMenu().add(0, 10, 0, "Share");
        m.getMenu().add(0, 11, 0, (prefs.getBoolean("desktop", false) ? "✓ " : "") + "Desktop site");
        m.getMenu().add(0, 12, 0, "Settings");
        m.getMenu().add(0, 13, 0, "About SwiftNet");
        m.setOnMenuItemClickListener(item -> {
            WebView w = current.web;
            switch (item.getItemId()) {
                case 1: newTab(NEWTAB, true); break;
                case 2: if (w.canGoForward()) w.goForward(); break;
                case 3: w.reload(); break;
                case 4: toggleBookmark(); break;
                case 5: showBookmarks(); break;
                case 6: showHistory(); break;
                case 7: try { startActivity(new Intent(DownloadManager.ACTION_VIEW_DOWNLOADS)); } catch (Exception e) { /* no downloads app */ } break;
                case 8: openArcade(); break;
                case 9: findInPage(); break;
                case 10: {
                    Intent s = new Intent(Intent.ACTION_SEND);
                    s.setType("text/plain");
                    s.putExtra(Intent.EXTRA_TEXT, current.url);
                    startActivity(Intent.createChooser(s, "Share"));
                    break;
                }
                case 11: {
                    boolean d = !prefs.getBoolean("desktop", false);
                    prefs.edit().putBoolean("desktop", d).apply();
                    for (Tab t : tabs) t.web.getSettings().setUserAgentString(d ? desktopAgent() : null);
                    w.reload();
                    break;
                }
                case 12: showSettings(); break;
                case 13:
                    new AlertDialog.Builder(this).setTitle("SwiftNet 1.2 for Android")
                            .setMessage("A fast web browser made for Stick Hubs by Helvetic Software, with an offline Arcade for BluePixel games and an ad blocker (" + adsBlocked + " ads blocked so far).\n\nOnly download SwiftNet from Stick Hubs: that's the safe version.")
                            .setPositiveButton("OK", null).show();
                    break;
            }
            return true;
        });
        m.show();
    }

    private void openArcade() { startActivity(new Intent(this, ArcadeActivity.class)); }

    private void findInPage() {
        EditText e = new EditText(this);
        e.setHint("Find on page");
        e.setSingleLine(true);
        new AlertDialog.Builder(this).setView(e)
                .setPositiveButton("Find", (d, w) -> current.web.findAllAsync(e.getText().toString()))
                .setNeutralButton("Next", (d, w) -> current.web.findNext(true))
                .setNegativeButton("Clear", (d, w) -> current.web.clearMatches())
                .show();
    }

    private void showSettings() {
        String[] names = new String[ENGINES.length];
        for (int i = 0; i < ENGINES.length; i++) names[i] = ENGINES[i][0];
        int engine = prefs.getInt("engine", 0);
        boolean ads = prefs.getBoolean("adblock", true);
        LinearLayout box = new LinearLayout(this);
        box.setOrientation(LinearLayout.VERTICAL);
        box.setPadding(dp(20), dp(10), dp(20), 0);
        TextView t1 = new TextView(this);
        t1.setText("Home page");
        box.addView(t1);
        EditText homeBox = new EditText(this);
        homeBox.setSingleLine(true);
        homeBox.setText(prefs.getString("home", HOME));
        box.addView(homeBox);
        new AlertDialog.Builder(this).setTitle("Settings")
                .setView(box)
                .setPositiveButton("Save", (d, w) -> {
                    String h = homeBox.getText().toString().trim();
                    if (!h.isEmpty()) prefs.edit().putString("home", h.matches("^https?://.*") ? h : "https://" + h).apply();
                })
                .setNeutralButton("Search: " + names[Math.max(0, Math.min(names.length - 1, engine))], (d, w) ->
                        new AlertDialog.Builder(this).setTitle("Search with")
                                .setSingleChoiceItems(names, engine, (d2, which) -> { prefs.edit().putInt("engine", which).apply(); d2.dismiss(); })
                                .show())
                .setNegativeButton(ads ? "Turn ad blocker off" : "Turn ad blocker on", (d, w) -> {
                    prefs.edit().putBoolean("adblock", !ads).apply();
                    Toast.makeText(this, !ads ? "Ad blocker is on" : "Ad blocker is off", Toast.LENGTH_SHORT).show();
                })
                .show();
    }

    // ---------------------------------------------------------------- bookmarks and history (kept on this phone)
    private JSONArray list(String key) {
        try { return new JSONArray(prefs.getString(key, key.equals("bookmarks") ? defaultBookmarks() : "[]")); } catch (Exception e) { return new JSONArray(); }
    }

    private String defaultBookmarks() {
        return "[{\"t\":\"Stick Hubs\",\"u\":\"https://stick-hubs.github.io/\"},{\"t\":\"Game Hub\",\"u\":\"https://stick-hubs.github.io/games.html\"},"
                + "{\"t\":\"Web Store\",\"u\":\"https://stick-hubs.github.io/webstore/\"},{\"t\":\"Friends\",\"u\":\"https://stick-hubs.github.io/friends.html\"}]";
    }

    private boolean isBookmarked() {
        JSONArray b = list("bookmarks");
        for (int i = 0; i < b.length(); i++) if (current.url.equals(b.optJSONObject(i).optString("u"))) return true;
        return false;
    }

    private void toggleBookmark() {
        JSONArray b = list("bookmarks"), out = new JSONArray();
        boolean removed = false;
        for (int i = 0; i < b.length(); i++) {
            JSONObject o = b.optJSONObject(i);
            if (current.url.equals(o.optString("u"))) removed = true; else out.put(o);
        }
        if (!removed) {
            try { out.put(new JSONObject().put("t", current.title).put("u", current.url)); } catch (Exception e) { /* skip */ }
        }
        prefs.edit().putString("bookmarks", out.toString()).apply();
        Toast.makeText(this, removed ? "Bookmark removed" : "Bookmarked", Toast.LENGTH_SHORT).show();
    }

    private void showBookmarks() { showList("Bookmarks", list("bookmarks"), false); }

    private void showHistory() { showList("History", list("history"), true); }

    private void showList(String title, JSONArray items, boolean history) {
        int n = items.length();
        if (n == 0) { Toast.makeText(this, "Nothing here yet", Toast.LENGTH_SHORT).show(); return; }
        String[] names = new String[n];
        for (int i = 0; i < n; i++) { JSONObject o = items.optJSONObject(history ? n - 1 - i : i); names[i] = o.optString("t", o.optString("u")); }
        AlertDialog.Builder b = new AlertDialog.Builder(this).setTitle(title)
                .setItems(names, (d, which) -> load(items.optJSONObject(history ? n - 1 - which : which).optString("u")));
        if (history) b.setNegativeButton("Clear history", (d, w) -> prefs.edit().putString("history", "[]").apply());
        b.show();
    }

    private void addHistory(String title, String url) {
        JSONArray h = list("history");
        try { h.put(new JSONObject().put("t", title).put("u", url)); } catch (Exception e) { return; }
        JSONArray out = new JSONArray();
        for (int i = Math.max(0, h.length() - 300); i < h.length(); i++) out.put(h.optJSONObject(i));
        prefs.edit().putString("history", out.toString()).apply();
    }

    private void saveTabs() {
        JSONArray a = new JSONArray();
        for (Tab t : tabs) a.put(t.url);
        prefs.edit().putString("tabs", a.toString()).putInt("adsBlocked", adsBlocked).apply();
    }

    @Override
    public void onBackPressed() {
        if (fullView != null) { exitFullscreen(); return; }
        if (current != null && current.web.canGoBack()) { current.web.goBack(); return; }
        if (tabs.size() > 1) { closeTab(current); return; }
        super.onBackPressed();
    }

    @Override
    protected void onPause() {
        super.onPause();
        saveTabs();
        if (current != null) current.web.onPause();
    }

    @Override
    protected void onResume() {
        super.onResume();
        if (current != null) current.web.onResume();
    }
}
