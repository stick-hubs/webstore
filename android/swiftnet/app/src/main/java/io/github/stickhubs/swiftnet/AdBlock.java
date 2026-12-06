package io.github.stickhubs.swiftnet;

import java.util.Arrays;
import java.util.HashSet;
import java.util.Set;

/** SwiftNet's ad blocker: well-known ad and tracker companies, the same list as SwiftNet on the computer. */
final class AdBlock {
    private static final Set<String> HOSTS = new HashSet<>(Arrays.asList(
            "doubleclick.net",
            "googlesyndication.com",
            "googleadservices.com",
            "adservice.google.com",
            "pagead2.googlesyndication.com",
            "google-analytics.com",
            "googletagservices.com",
            "adnxs.com",
            "adsrvr.org",
            "amazon-adsystem.com",
            "taboola.com",
            "outbrain.com",
            "criteo.com",
            "criteo.net",
            "pubmatic.com",
            "rubiconproject.com",
            "openx.net",
            "casalemedia.com",
            "moatads.com",
            "scorecardresearch.com",
            "quantserve.com",
            "quantcount.com",
            "adform.net",
            "smartadserver.com",
            "yieldmo.com",
            "sharethrough.com",
            "teads.tv",
            "zedo.com",
            "revcontent.com",
            "mgid.com",
            "propellerads.com",
            "popads.net",
            "popcash.net",
            "adsterra.com",
            "exoclick.com",
            "media.net",
            "adcolony.com",
            "advertising.com",
            "bidswitch.net",
            "3lift.com",
            "indexww.com",
            "contextweb.com",
            "sovrn.com",
            "lijit.com",
            "gumgum.com",
            "spotxchange.com",
            "springserve.com",
            "undertone.com",
            "yieldlab.net",
            "adroll.com",
            "bluekai.com",
            "krxd.net",
            "demdex.net",
            "everesttech.net",
            "mathtag.com",
            "rlcdn.com",
            "serving-sys.com",
            "adsafeprotected.com",
            "doubleverify.com",
            "ads-twitter.com",
            "adition.com",
            "adtech.de",
            "adzerk.net",
            "bidr.io",
            "buysellads.com",
            "carbonads.net",
            "chartbeat.com",
            "clickbank.net",
            "connatix.com",
            "dianomi.com",
            "districtm.io",
            "emxdgt.com",
            "id5-sync.com",
            "imrworldwide.com",
            "infolinks.com",
            "innovid.com",
            "ipredictive.com",
            "kargo.com",
            "lkqd.net",
            "mookie1.com",
            "nativo.com",
            "onetag-sys.com",
            "outbrainimg.com",
            "primis.tech",
            "pubnative.net",
            "richaudience.com",
            "seedtag.com",
            "smaato.net",
            "stickyadstv.com",
            "tapad.com",
            "tribalfusion.com",
            "trafficjunky.net",
            "turn.com",
            "unrulymedia.com",
            "vidoomy.com",
            "yieldlove.com",
            "zemanta.com",
            "adhigh.net",
            "adskeeper.com"
    ));

    static boolean blocked(String host) {
        if (host == null) return false;
        String h = host.toLowerCase();
        while (!h.isEmpty()) {
            if (HOSTS.contains(h)) return true;
            int i = h.indexOf('.');
            if (i < 0) return false;
            h = h.substring(i + 1);
        }
        return false;
    }

    private AdBlock() {}
}
