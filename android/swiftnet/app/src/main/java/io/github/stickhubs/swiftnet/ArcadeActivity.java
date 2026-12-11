package io.github.stickhubs.swiftnet;

import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.ClipData;
import android.content.Intent;
import android.database.Cursor;
import android.graphics.Color;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.provider.OpenableColumns;
import android.view.View;
import android.view.Window;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Toast;

import androidx.webkit.WebViewAssetLoader;

import org.json.JSONArray;
import org.json.JSONObject;

import java.io.File;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.io.OutputStream;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import java.util.zip.ZipEntry;
import java.util.zip.ZipInputStream;

/**
 * The SwiftNet Arcade: BluePixel games that play offline, in their own window that only shows SwiftNet's pages.
 * The games list is arcade.html and the player is player.html. Games live in SwiftNet's "Arcade" folder.
 */
public class ArcadeActivity extends Activity {
    private static final String HOST = "https://appassets.androidplatform.net";
    private static final int PICK = 7;
    private WebView web;
    private File games;
    private boolean playing = false;

    @Override
    protected void onCreate(Bundle saved) {
        super.onCreate(saved);
        games = new File(getFilesDir(), "Arcade");
        games.mkdirs();

        Window w = getWindow();
        w.setStatusBarColor(Color.BLACK);
        w.setNavigationBarColor(Color.BLACK);
        w.addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);

        web = new WebView(this);
        web.setBackgroundColor(Color.BLACK);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);

        // pages come from the app itself (assets) and games from the MX launcher folder, on one address
        final WebViewAssetLoader loader = new WebViewAssetLoader.Builder()
                .addPathHandler("/assets/", new WebViewAssetLoader.AssetsPathHandler(this))
                .addPathHandler("/games/", new WebViewAssetLoader.InternalStoragePathHandler(this, games))
                .build();
        web.setWebViewClient(new WebViewClient() {
            @Override
            public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest req) {
                return loader.shouldInterceptRequest(req.getUrl());
            }

            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest req) {
                Uri u = req.getUrl();
                if (HOST.equals(u.getScheme() + "://" + u.getHost())) return false;
                // web links (like "Get games") open in the phone's browser
                try { startActivity(new Intent(Intent.ACTION_VIEW, u)); } catch (ActivityNotFoundException e) { /* no browser */ }
                return true;
            }
        });
        web.addJavascriptInterface(new Bridge(), "MXApp");
        setContentView(web);

        if (!handleIncoming(getIntent())) web.loadUrl(HOST + "/assets/arcade.html");
    }

    @Override
    protected void onNewIntent(Intent intent) {
        super.onNewIntent(intent);
        handleIncoming(intent);
    }

    /** A .bpx or .sl2 opened from a file manager or shared to MX: copy it in and play it. */
    private boolean handleIncoming(Intent intent) {
        if (intent == null) return false;
        Uri uri = null;
        if (Intent.ACTION_VIEW.equals(intent.getAction())) uri = intent.getData();
        else if (Intent.ACTION_SEND.equals(intent.getAction())) uri = intent.getParcelableExtra(Intent.EXTRA_STREAM);
        if (uri == null) return false;
        String name = copyIn(uri);
        if (name == null) {
            Toast.makeText(this, "The SwiftNet Arcade can only open BluePixel games (.bpx, .sl2) (or a Stick Hubs .zip with one inside)", Toast.LENGTH_LONG).show();
            return false;
        }
        play(name);
        return true;
    }

    private String displayName(Uri uri) {
        String name = null;
        try (Cursor c = getContentResolver().query(uri, new String[]{OpenableColumns.DISPLAY_NAME}, null, null, null)) {
            if (c != null && c.moveToFirst()) name = c.getString(0);
        } catch (Exception e) { /* fall back below */ }
        if (name == null) name = uri.getLastPathSegment();
        return name == null ? null : new File(name).getName();
    }

    /** Copy one picked file into the MX launcher folder. A Stick Hubs .zip works too: its game is taken out.
     *  Returns the game's name, or null if it isn't a game. */
    private String copyIn(Uri uri) {
        String name = displayName(uri);
        if (name == null) return null;
        String low = name.toLowerCase();
        if (low.endsWith(".zip")) {
            String found = null;
            try (InputStream in = getContentResolver().openInputStream(uri); ZipInputStream zip = new ZipInputStream(in)) {
                ZipEntry e;
                while ((e = zip.getNextEntry()) != null) {
                    String n = new File(e.getName()).getName();
                    if (e.isDirectory() || !n.toLowerCase().matches(".*\\.(bpx|sl2|sl|sb3)$")) continue;
                    n = n.replaceAll("[\\\\/:*?\"<>|]", "_");
                    try (OutputStream out = new FileOutputStream(new File(games, n))) { copy(zip, out); }
                    if (found == null) found = n;
                }
            } catch (Exception ex) { return null; }
            return found;
        }
        if (!low.matches(".*\\.(bpx|sl2|sl|sb3)$")) return null;
        name = name.replaceAll("[\\\\/:*?\"<>|]", "_");
        try (InputStream in = getContentResolver().openInputStream(uri);
             OutputStream out = new FileOutputStream(new File(games, name))) {
            copy(in, out);
            return name;
        } catch (Exception e) {
            return null;
        }
    }

    private static void copy(InputStream in, OutputStream out) throws java.io.IOException {
        byte[] buf = new byte[65536];
        int n;
        while ((n = in.read(buf)) > 0) out.write(buf, 0, n);
    }

    private void play(String name) {
        playing = true;
        immersive(true);
        web.loadUrl(HOST + "/assets/player.html?file=" + Uri.encode(name));
    }

    private void home() {
        playing = false;
        immersive(false);
        web.loadUrl(HOST + "/assets/arcade.html");
    }

    /** Full screen while playing: no status bar or navigation bar. */
    private void immersive(boolean on) {
        Window w = getWindow();
        if (Build.VERSION.SDK_INT >= 30) {
            WindowInsetsController c = w.getInsetsController();
            if (c == null) return;
            if (on) {
                c.hide(WindowInsets.Type.statusBars() | WindowInsets.Type.navigationBars());
                c.setSystemBarsBehavior(WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
            } else c.show(WindowInsets.Type.statusBars() | WindowInsets.Type.navigationBars());
        } else {
            View d = w.getDecorView();
            d.setSystemUiVisibility(on ? View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY | View.SYSTEM_UI_FLAG_FULLSCREEN | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
                    | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_LAYOUT_STABLE : 0);
        }
    }

    @Override
    public void onWindowFocusChanged(boolean focus) {
        super.onWindowFocusChanged(focus);
        if (focus && playing) immersive(true);
    }

    @Override
    public void onBackPressed() {
        if (playing) home();
        else finish();
    }

    @Override
    protected void onPause() { super.onPause(); web.onPause(); }

    @Override
    protected void onResume() { super.onResume(); web.onResume(); }

    @Override
    protected void onActivityResult(int req, int result, Intent data) {
        super.onActivityResult(req, result, data);
        if (req != PICK || result != RESULT_OK || data == null) return;
        List<Uri> uris = new ArrayList<>();
        ClipData clip = data.getClipData();
        if (clip != null) for (int i = 0; i < clip.getItemCount(); i++) uris.add(clip.getItemAt(i).getUri());
        else if (data.getData() != null) uris.add(data.getData());
        int added = 0, skipped = 0;
        for (Uri u : uris) { if (copyIn(u) != null) added++; else skipped++; }
        String msg = added + (added == 1 ? " game added" : " games added") + (skipped > 0 ? " (" + skipped + " weren't games)" : "");
        Toast.makeText(this, msg, Toast.LENGTH_SHORT).show();
        web.evaluateJavascript("window.refresh && refresh()", null);
    }

    /** What the pages can ask for (window.MXApp). */
    private class Bridge {
        @JavascriptInterface
        public String list() {
            JSONArray out = new JSONArray();
            File[] files = games.listFiles();
            if (files == null) return "[]";
            Arrays.sort(files, (a, b) -> a.getName().compareToIgnoreCase(b.getName()));
            for (File f : files) {
                if (!f.getName().toLowerCase().matches(".*\\.(bpx|sl2|sl|sb3)$")) continue;
                try {
                    JSONObject o = new JSONObject();
                    o.put("file", f.getName());
                    o.put("size", f.length());
                    o.put("time", f.lastModified());
                    out.put(o);
                } catch (Exception e) { /* skip */ }
            }
            return out.toString();
        }

        @JavascriptInterface
        public void add() {
            runOnUiThread(() -> {
                Intent i = new Intent(Intent.ACTION_OPEN_DOCUMENT);
                i.addCategory(Intent.CATEGORY_OPENABLE);
                i.setType("*/*");
                i.putExtra(Intent.EXTRA_ALLOW_MULTIPLE, true);
                try { startActivityForResult(i, PICK); } catch (ActivityNotFoundException e) {
                    Toast.makeText(ArcadeActivity.this, "No file picker on this phone", Toast.LENGTH_LONG).show();
                }
            });
        }

        @JavascriptInterface
        public boolean remove(String name) {
            File f = new File(games, new File(name).getName());
            return f.exists() && f.delete();
        }

        @JavascriptInterface
        public void play(String name) { runOnUiThread(() -> ArcadeActivity.this.play(new File(name).getName())); }

        @JavascriptInterface
        public void home() { runOnUiThread(ArcadeActivity.this::home); }

        @JavascriptInterface
        public void open(String url) {
            if (url == null || !url.startsWith("https://")) return;
            runOnUiThread(() -> {
                try { startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse(url))); } catch (ActivityNotFoundException e) { /* no browser */ }
            });
        }
    }
}
