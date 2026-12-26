// ==UserScript==
// @name  Css清道夫
// @namespace  https://viayoo.com/xrgy5f
// @version  20261227012859
// @author  Github@lingeringsound && damengzhu && Deepseek
// @description  由AI提取并生成通用规则提取的高性能CSS隐藏 + uBO/AdGuard scriptlet 注入，无GM依赖，附带按站点拦截/放行管理界面。
// @match        *://*/*
// @icon  data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAMAAACdt4HsAAAAeFBMVEVHcEwZHi0XHCoRFSACAwYEBgwTFyMNEBoNEBoaHy7/dFS5VERYW2Xe5O49JjD/c1aMkZ34blQ5PUn6c1PR1+GVmaKDiJRfYmwnKzhQVGAoIzD9el9oMzW/ZVvvubnGdG1NP0hDMDrOhIBPTFl1eoXOg4G7wMngoqE4WKtbAAAACXRSTlMA9teLECOmY2ErhICWAAACK0lEQVR42qWX6XKbMBCAVyuJq7U9uJO+/+Nl0pm6JNTl0FGBDQaHQ9qs/1iMv4/VCsmsgCEkN8omsB8VE6jbYcQG3FgvenAwbKcCwdsYwqKWWo0CYU0CoVEh6wzY8UjgITEobhmQ7j/m4DLgRN7lwLsMpI6BGjVvOTA6D0JZIXUolSOYy/27lYKrQF4WETT53WC5CK2g1JFpYxzqqFER+MlYoSXwaWOGC5alBL7ijyTEF/kgwRIfIljk4akGJ/axKrAdnwt8hXXBSa8vyo9XcDy/Ml7A6hSYrVcf4LLnLxCz2XWc767zKq/LGw/nemMKwIVc5M+l49PvV4BW6S1BSP39l3GL9xFs8h6CbX5fsMPvCvb4PcEu/yzIq9nw+Ks/f7LDu4Dksih42gt2vhfSUrnnLy77X/LLfgaNaKbDl7fu+Y9/94OoWsxgvhei4yoPx8hjCu64/DZ+T/44Ps3uOf2N/vkIQuq/vYy+/JrAm18R+PPLggB+URDCLwmC+E+CE6RvN/7nfd2LbcH8SYSUlarnM+beRvvYOTSfNhP7yK+q4x8b52AL/wwwG/nD8MkwIIOhfi/vkw1W+AvC6v95FSj8VEDiAcdzJifxlRj/rJHCAxOTORB412uMczBNHAfzrmV4vO1PX6J9o+YMeATkqFAjYE0XMIdDKytyArKFruthraDxaE0nMFw0gnR/cL0C7xaQlEOFMDSeoFgUXMk6Yo/WF77cfPcKWvv/H7EBM8SJcT2bAAAAAElFTkSuQmCC
// @run-at  document-start
// @license  GPL-3.0-or-later
// @grant  none
// ==/UserScript==

(function () {
	'use strict';

	// 规则来源于合并规则 https://raw.githubusercontent.com/Aloazny/Aloazny_Adblock/main/Rules/Adblock_attach.txt
	// 原始规则来源于Github@lingeringsound(@coolapk 10007) https://raw.githubusercontent.com/lingeringsound/adblock_auto/main/base/%E5%85%B6%E4%BB%96.prop
	// 以及Github@damengzhu(@coolapk 大萌主) https://raw.githubusercontent.com/damengzhu/banad/main/jiekouAD.txt
	// 感谢大佬的规则！
	const SELECTORS = [
	"#AdBlockDialog",
	"#AdDiv",
	"#AdLayer1",
	"#AdLayer2",
	"#GoogleAd",
	"#aabl-container",
	"#aafoot.top_box",
	"#aatop.top_box",
	"#abp-killer",
	"#ad-2",
	"#ad-4",
	"#ad-SNSSplashAd",
	"#ad-recommend",
	"#ad01",
	"#ad11",
	"#ad32",
	"#ad6",
	"#adBlockAlert",
	"#adBlockAlertWrap",
	"#adBlockDetect",
	"#adBlockerModal",
	"#adContent",
	"#adLeft",
	"#adText",
	"#adTop2",
	"#adUn_1",
	"#adUn_2",
	"#ad_03",
	"#ad_1",
	"#ad_2",
	"#ad_3",
	"#ad_4",
	"#ad_5",
	"#ad_6",
	"#ad_banner",
	"#ad_blocker",
	"#ad_box_2",
	"#ad_close",
	"#ad_left",
	"#ad_right",
	"#ad_text:not(textarea)",
	"#ad_topslot",
	"#ad_wp_base",
	"#ad_wrap",
	"#adb-actived",
	"#adb-enabled",
	"#adb-enabled3",
	"#adb-warning",
	"#adbWarnContainer",
	"#adbcontainer-popup",
	"#adblock-alert",
	"#adblock-box",
	"#adblock-honeypot",
	"#adblock-modal",
	"#adblock-msg",
	"#adblock-notice",
	"#adblock-overlay",
	"#adblock-warning",
	"#adblock1",
	"#adblockDetect",
	"#adblockWrap",
	"#adblock_detected",
	"#adblock_message",
	"#adblock_msg",
	"#adblock_screen",
	"#adblock_tooltip",
	"#adblockerModal",
	"#adblocker_announce",
	"#adblocker_message",
	"#adblocker_modal_overlay",
	"#adblockinfo",
	"#adblockpopup",
	"#adbottom",
	"#adbox",
	"#adbpopup",
	"#adcode",
	"#adheader",
	"#adhzh",
	"#adimg",
	"#adright",
	"#adrights14",
	"#ads-banner",
	"#ads-blocked",
	"#ads-bottom",
	"#ads1",
	"#ads2",
	"#ads3",
	"#ads_banner",
	"#adsblocker_detected",
	"#adsense",
	"#adstop",
	"#adtop",
	"#adtop1",
	"#advert-2",
	"#advert1",
	"#advert_1",
	"#advertise",
	"#advertisement_box",
	"#advertisementjsalert",
	"#advtop",
	"#anti_adblock",
	"#atwAdFrame0",
	"#b8l",
	"#banner-ad",
	"#bannerAd",
	"#banner_ads",
	"#bd-hl-content",
	"#bottom-ads-container",
	"#bottom-gg1",
	"#bottomad",
	"#box-adblocker-wrap",
	"#checkadblockernow",
	"#container > #pic_container",
	"#container > a.block",
	"#container > a.item",
	"#content_ad",
	"#content_adblock_message",
	"#contentad",
	"#detectAdblock",
	"#detectadblock",
	"#detection-block",
	"#detection-block-overlay",
	"#divAd",
	"#doyoo_monitor",
	"#floatLeft3",
	"#floatRight3",
	"#fnAdblockingOverlay",
	"#fondAdblock",
	"#footad",
	"#footer_ad",
	"#footerad",
	"#gg1",
	"#gg2",
	"#gg3",
	"#gg4",
	"#gg5",
	"#gg_ad",
	"#google-anno-sa",
	"#google_ad",
	"#google_esf",
	"#gothamadblock_msg",
	"#gothamadblock_overlayh_n",
	"#head_ad",
	"#headad",
	"#header_ad",
	"#homepage-sidebar-ads",
	"#index-ad",
	"#js-popup-blocker",
	"#js_ads_banner_top",
	"#js_ads_banner_top_slide",
	"#leftCouple",
	"#leftFloat + #rightFloat",
	"#left_float + #right_float",
	"#left_up_float_ad",
	"#leftad",
	"#leftdiv",
	"#lovexin102",
	"#lovexin11",
	"#lovexin122",
	"#lovexin13",
	"#lovexin14",
	"#lxdxJyy",
	"#mdp-deblocker-ads",
	"#mdp-deblocker-js-disabled",
	"#message_adblock",
	"#mobile-ad-container",
	"#modal-adblocker",
	"#movieInfoRight",
	"#nav_ad",
	"#netease_mail_footer",
	"#notify-adblock",
	"#perm_ad",
	"#player-advertising",
	"#player_banner[style*=\"fixed;\"]",
	"#quads-ad2",
	"#rightAD",
	"#rightCouple",
	"#right_couple",
	"#right_couple + #left_float",
	"#right_up_float_ad",
	"#rightad1",
	"#rightad2",
	"#rightdiv",
	"#showAd",
	"#sidebar-ad",
	"#sitefocus.focus",
	"#slide_ad",
	"#sponsorAdDiv",
	"#sponsorText",
	"#spotlight_ad",
	"#textggs",
	"#tie-popup-adblock",
	"#top-ad",
	"#topImgAd",
	"#top_ad",
	"#top_ad_wrapper",
	"#top_right_ad",
	"#topad",
	"#toptb + div[align=\"center\"]",
	"#wrapperBlocker",
	"#wrapper_right_bg[target=\"_blank\"]",
	".AdblockBanner",
	".AdblockMessage",
	".AdblockMessage_msg",
	".BrokenAd",
	".TopAds",
	".a_cn",
	".a_fl",
	".a_fr",
	".a_h",
	".a_sxc",
	".a_xsfl",
	".ab-detected",
	".ab-detector-wrap",
	".ad-1",
	".ad-300",
	".ad-LREC2",
	".ad-alert-message-text",
	".ad-alert-wrapper",
	".ad-below-adjacent-post",
	".ad-below-header-menu",
	".ad-below-post-title",
	".ad-block",
	".ad-block-detected",
	".ad-block-enabled",
	".ad-block-message",
	".ad-block__overlay",
	".ad-blocked",
	".ad-blocked-container",
	".ad-blocked-wrapper",
	".ad-blocker-warning",
	".ad-blocking-advisor-wrapper",
	".ad-body",
	".ad-border",
	".ad-bot",
	".ad-btn",
	".ad-button",
	".ad-card",
	".ad-cell",
	".ad-contain",
	".ad-content",
	".ad-div",
	".ad-flag",
	".ad-header",
	".ad-icon",
	".ad-iframe",
	".ad-img",
	".ad-inner",
	".ad-item",
	".ad-layer",
	".ad-leaderboard",
	".ad-line",
	".ad-location",
	".ad-main",
	".ad-masthead",
	".ad-mod",
	".ad-module",
	".ad-r",
	".ad-right",
	".ad-row",
	".ad-side",
	".ad-sidebar",
	".ad-site",
	".ad-slot",
	".ad-text",
	".ad-top",
	".ad-top-banner",
	".ad-unit",
	".ad-wrap",
	".ad-wrapper",
	".ad01",
	".ad02",
	".ad03",
	".ad10",
	".ad1000",
	".ad200",
	".ad240",
	".ad250left",
	".ad250x250",
	".ad300",
	".ad300x250",
	".ad310",
	".ad360",
	".ad468",
	".ad590",
	".ad640x60",
	".ad960",
	".adBlock-banner",
	".adBlockDetectModal",
	".adBlockDetectedSign",
	".adBlockNotification",
	".adBlockNotificationOverlay",
	".adBlockWarning",
	".adBox",
	".adClose",
	".adColumn",
	".adCont",
	".adDingT",
	".adDiv",
	".adHead",
	".adImg",
	".adLink",
	".adNone",
	".adSense",
	".adSpace",
	".adText",
	".adTitle",
	".adTxt",
	".ad[style=\"margin-bottom: 10px; width: 100%;\"]",
	".ad_2",
	".ad_200",
	".ad_250",
	".ad_3",
	".ad_300",
	".ad_728",
	".ad_area",
	".ad_banner",
	".ad_bar",
	".ad_bg",
	".ad_block_detected",
	".ad_block_off",
	".ad_blocker",
	".ad_bottom",
	".ad_box",
	".ad_col",
	".ad_content",
	".ad_desktop",
	".ad_float",
	".ad_footer",
	".ad_headerbanner",
	".ad_hover_href",
	".ad_img",
	".ad_item",
	".ad_l",
	".ad_label",
	".ad_large",
	".ad_line",
	".ad_link",
	".ad_main",
	".ad_mobile",
	".ad_news",
	".ad_r",
	".ad_title",
	".ad_top",
	".ad_txt2",
	".ad_wrap",
	".ad_wrapper",
	".adace-adi-popup-wrapper",
	".adace-popup-detector",
	".adarea",
	".adb-detect.simple-alert-boxes",
	".adb-enabled",
	".adbanner",
	".adbar",
	".adbd-background",
	".adbd-message",
	".adbd-wrapper",
	".adblock-message",
	".adblock-modal",
	".adblock-modal-content",
	".adblock-notification-wrapper",
	".adblock-player",
	".adblock-stop",
	".adblock-warning-partial-component",
	".adblock-warning-teaser",
	".adblockInfo",
	".adblockOverlay",
	".adblock_detector",
	".adblock_enabled",
	".adblock_floating_message",
	".adblock_msg",
	".adblockalert",
	".adblocker-message",
	".adblocker-root",
	".adblocker-wrap",
	".adbottom",
	".adbox2",
	".adcenter",
	".adclass",
	".add300",
	".addtitle",
	".adfoot",
	".adlist",
	".adpic",
	".adright",
	".ads > a > img[src*=\".sinaimg.\"]",
	".ads-300x250",
	".ads-728x90",
	".ads-block-warning",
	".ads-content",
	".ads-footer",
	".ads-header",
	".ads-item",
	".ads-margin",
	".ads-post",
	".ads1",
	".ads3",
	".ads300",
	".ads960",
	".adsBanner",
	".ads_1",
	".ads_2",
	".ads_3",
	".ads_box",
	".ads_content",
	".adsblocked",
	".adsbygoogle",
	".adsc",
	".adset",
	".adsider",
	".adslider",
	".adslot",
	".adslot_1",
	".adsmall",
	".adstop",
	".adtop",
	".adv-banner",
	".adv-block",
	".adv-box",
	".adv-cont",
	".adv-container",
	".adv-right",
	".adv-top",
	".adv1",
	".adv250",
	".advBox",
	".adv_box",
	".adv_left",
	".adv_right",
	".adv_top",
	".adv_txt",
	".adver",
	".advert-info",
	".afs_ads",
	".artad",
	".article-ad",
	".article-ad-box",
	".article_ad",
	".articlead",
	".baiduad",
	".banner-ad",
	".banner-advert",
	".banner468",
	".bannerAd",
	".banner_ads",
	".banneradv",
	".blockingAd",
	".bm.a_c",
	".bot_ad",
	".bottom-ad",
	".bottom-adv",
	".bottomAd",
	".bottomAds",
	".bottomSponsor",
	".bottom_ad",
	".box-ad",
	".boxAd",
	".btn-ad",
	".c-ad",
	".centerAd",
	".channel_ad_2016",
	".chat-ad",
	".con_ad",
	".content > a > .topline",
	".content-video > .ads",
	".content-video > .ads-player",
	".counterAdblocks",
	".couplet_9cb0d",
	".crumb-ad",
	".d_banner_inner",
	".ddb",
	".deadblocker-header-bar",
	".deadblocker-header-bar-inner",
	".detail-ad",
	".detail_ad",
	".detectBlockBox",
	".detected-block-modal",
	".dfp-ad",
	".dispositifAdblock",
	".dispositifAdblockContent",
	".dispositifAdblockMessageBox",
	".diysdk_webServices_banners1und1MainContent",
	".error > #qqs",
	".fa-google-ad",
	".float-adv",
	".floatLeft1",
	".floatLeft2",
	".floatRight1",
	".floatRight2",
	".footad",
	".footer-ads",
	".footerAd",
	".footer_ad",
	".footer_adv",
	".frAd",
	".fuckYouAdBlock",
	".fuckYouAdBlock2",
	".full-ad",
	".g-ad",
	".gg430",
	".ggad",
	".ggbox",
	".global_video_bottom_dbtc",
	".google-ad",
	".google-anno",
	".google_ad",
	".gpost-below",
	".gpt_ads_box",
	".head-ad",
	".head_ad",
	".head_adv",
	".headad",
	".header-ad",
	".header-ads",
	".header-blocked-ad",
	".headerad",
	".headerads",
	".heg > .div-list",
	".hide_ad",
	".home_ad",
	".imgad",
	".index_ad",
	".indexad",
	".inlinead",
	".it618_firstad_flex",
	".item-ad",
	".js-ad",
	".js-ad-whitelist-notice",
	".js-checkad-warning",
	".kill-adblock-container",
	".label-ad",
	".left-ad",
	".leftad",
	".list-ad",
	".listad",
	".listok",
	".logo-ad",
	".logoad",
	".m-ad",
	".main-ad",
	".main_adbalert",
	".midad",
	".middlead",
	".mks_ads_widget",
	".mobile-ad",
	".mobile-adv",
	".mod_ad",
	".mod_index_ad",
	".modal__body-adblock",
	".module-ad",
	".msg-adblock",
	".navad",
	".news-ad",
	".newsAd",
	".no-ad-reminder",
	".noadblock",
	".pane-emediate",
	".panel + .ads",
	".player + .sponsor",
	".post-ad",
	".postad",
	".pub_300x250",
	".quads-ad1_widget",
	".quads-ad2",
	".quads-location",
	".r-ad",
	".readmidad",
	".remove-adblock-msg",
	".right-ad",
	".right_ad",
	".right_picAd",
	".rightad",
	".rt_ad",
	".searchad",
	".section-ad",
	".section-ads",
	".side-ad",
	".side_ad",
	".sidead",
	".sideads",
	".sidebar-ad",
	".sidebarAd",
	".sidebar_ad",
	".single-ad",
	".slide-ad",
	".sponsor-text",
	".sponsored-tag",
	".sponsored-text",
	".svg-adblock-full",
	".svg-adblock-full--box",
	".td-header-ad-wrap",
	".test-adblock-overlay",
	".text-ad",
	".text-ad-links",
	".text-ads",
	".textad",
	".title-ad",
	".tm-ad",
	".top-ad",
	".top-ads",
	".top-adv",
	".top-bar-adblock",
	".top-float-box",
	".top960",
	".topAD",
	".topSponsor",
	".top_ads",
	".top_box",
	".topad1",
	".topad2",
	".topadbox",
	".trc-content-sponsored",
	".trc_rbox .syndicatedItem",
	".trc_rbox_border_elm .syndicatedItem",
	".trc_rbox_div .syndicatedItem",
	".trc_related_container div[data-item-syndicated=\"true\"]",
	".w-mobileadbanner",
	".wd-adunit",
	".widget_adbox",
	".widget_ads",
	".widget_advert",
	".wp.a_f",
	".wp.a_h",
	".wp_adblock_detect",
	".yd_ad",
	"[class$=\"ad-container\"][style$=\"display: inherit;\"]",
	"[class][data-sitename][data-header-version] > div[id^=\"detection-block\"]",
	"[style=\"display:none\"] + iframe[scrolling=\"no\"][src*=\"//\"][src*=\"?\"][src*=\"=\"][src*=\"&\"][width][height][frameborder=\"0\"]",
	"a[href*=\".com/?Extend=\"]",
	"a[href*=\".com/?Intr=\"]",
	"a[href*=\".com/?p=\"][target=\"_blank\"] > img[src$=\".gif\"]",
	"a[href*=\".com/Register/?a=\"]",
	"a[href*=\".com/Register?a=\"]",
	"a[href*=\"/?Intr=\"]",
	"a[href*=\"/Register?a=\"]",
	"a[href*=\"/mobads.php?\"]",
	"a[href*=\"count.php\"][target=\"_blank\"]",
	"a[href^=\"/dasp.php?a=\"]",
	"a[href^=\"http://172.247.157.176/\"]",
	"a[href^=\"http://adfarm.mediaplex.com/\"]",
	"a[href^=\"http://www.upupoo.com\"]",
	"a[href^=\"http://www.upupoo.com/?\"]",
	"a[href^=\"http://www.zergnet.com/i/\"]",
	"a[href^=\"https://ad.doubleclick.net/\"]",
	"adblock-detect",
	"adblock-modal-component",
	"adblocker",
	"div[class^=\"ADTOPLB_\"]",
	"div[class^=\"banner mt\"]",
	"div[data-ad-render=\"adsense\"]",
	"div[data-spotim-slot]",
	"div[id$=\"1\"][class$=\"1\"][style=\"height: auto;\"]",
	"div[id][style=\"width: 100%;\"] > div > div > iframe[scrolling=\"no\"][src^=\"http\"][src*=\"?\"][src*=\"=\"][src*=\"&\"][width][height][frameborder=\"0\"]",
	"div[id][style=\"width: 100%;\"] > div > iframe[scrolling=\"no\"][src^=\"http\"][src*=\"?\"][src*=\"=\"][src*=\"&\"][width][height][frameborder=\"0\"]",
	"div[id][style=\"width: 100%;\"] > iframe[scrolling=\"no\"][src^=\"http\"][src*=\"?\"][src*=\"=\"][src*=\"&\"][width][height][frameborder=\"0\"]",
	"div[id^=\"MarketGid\"]",
	"div[id^=\"ad_thread\"]",
	"div[id^=\"ads300_250-widget\"]",
	"div[id^=\"cpro_u\"]",
	"div[id^=\"div-gpt-ad\"]",
	"div[id^=\"google_ads_iframe_\"]",
	"div[id^=\"zergnet-widget\"]",
	"div[style*=\"box-shadow: rgb(136, 136, 136) 0px 0px 12px; color: \"]",
	"div[style=\"width: 100%;\"]:not([id]):not([class]) > iframe[scrolling=\"no\"][src*=\"//\"][src*=\"?\"][src*=\"=\"][src*=\"&\"][width][height][frameborder=\"0\"]",
	"div[style^=\"width: 100%;\"]:not([id]):not([class]) > iframe[scrolling=\"no\"][src^=\"http\"][src*=\"?\"][src*=\"=\"][src*=\"&\"][width][height][frameborder=\"0\"]",
	"div[style^=\"width: 100%;\"][style$=\"overflow: hidden;\"] iframe[scrolling=\"no\"][src*=\"//\"][src*=\"?\"][src*=\"=\"][src*=\"&\"][width][height][frameborder=\"0\"]",
	"header + .container > .ads:first-child",
	"iframe[id^=\"google_ads_frame\"]",
	"iframe[id^=\"google_ads_iframe\"]",
	"iframe[src*=\"cpro.baidu.com\"]",
	"iframe[src*=\"pos.baidu.com\"]",
	"script + .sptable_do_not_remove[cellpadding=\"5\"]"
	];

	// ====== 预置常用规则（勾选式载入） ======
	const PRESET_RULES = [
		{ title: '对抗流氓网站', desc: '拦截 navigator.platform 读取，常用对抗流氓网站的规则', rule: '##+js(aopr, navigator.platform)' },
		{ title: '禁用 WebRTC', desc: '禁用该网站的 WebRTC，防止真实 IP 泄露', rule: '##+js(nowebrtc)' },
		{ title: '禁用新标签页打开', desc: '禁用网页通过 window.open 打开新标签页', rule: '##+js(nowoif)' },
		{ title: '移除悬浮元素', desc: '移除底部悬浮广告、诱导点击层等常见悬浮元素', rule: 'body > [style*="position:fixed; bottom:0vw; left:0vw; z-index:"],div[style*="bottom:0vw;"][style*="9.6vw;"][style$="background: #000;opacity:0.01;"],body > [style*="background"][style*="#000"][style$="opacity:0.01;"],[style$="z-index:100;display:block;width:9.6vw;height:7.96875vw;background: #000;opacity:0.01;"]' }
	];

	const CONFIG = { IDLE_TIME: 3000, MANAGED_STYLE_ID: '__css_logger_managed__', HIDE_DECL: ' {display:none!important;}', SHOW_DECL: ' {display:revert!important;}', STORAGE_PREFIX: 'css_logger_' };

	// ================= 通用工具 =================
	function generateToken() {
		return String.fromCharCode(Date.now() % 26 + 97) + Math.floor(982451653 * Math.random() + 982451653).toString(36);
	}
	function hookOnError(token) {
		const orig = window.onerror;
		window.onerror = function (msg) {
			if (typeof msg === 'string' && msg.indexOf(token) !== -1) return true;
			if (orig instanceof Function) return orig.apply(this, arguments);
		};
	}
	function toRegex(pattern) {
		if (!pattern || pattern === '') return /^/;
		if (pattern.length >= 2 && pattern[0] === '/' && pattern[pattern.length - 1] === '/') {
			try { return new RegExp(pattern.slice(1, -1)); } catch (e) { return /^/; }
		}
		// 用户已手动转义（\. \( \) \* 等），视为正则片段直接编译，不再二次转义
		if (/\\[.*+?^${}()|[\]\\]/.test(pattern)) { try { return new RegExp(pattern); } catch (e) {} }
		return new RegExp(pattern.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
	}
	const _hostReCache = new Map();
	function hostMatch(hostPattern) {
		if (!hostPattern || hostPattern === '*') return true;
		const hostname = location.hostname;
		if (hostPattern.indexOf(',') !== -1) return hostPattern.split(',').some(h => hostMatch(h.trim()));
		if (hostPattern.indexOf('*') !== -1) {
			let re = _hostReCache.get(hostPattern);
			if (!re) { re = new RegExp('^' + hostPattern.replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '[^.]*') + '$', 'i'); _hostReCache.set(hostPattern, re); }
			return re.test(hostname);
		}
		return hostname === hostPattern || hostname.endsWith('.' + hostPattern);
	}

	// ================= Scriptlet 库 =================
	const Scriptlets = Object.create(null);

	// aopr / abort-on-property-read：属性 getter 抛错
	function aoprImpl(prop) {
		if (!prop) return;
		const token = generateToken();
		const throwErr = function () { throw new ReferenceError(token); };
		const install = function (obj, path) {
			const dot = path.indexOf('.');
			if (dot === -1) {
				const desc = Object.getOwnPropertyDescriptor(obj, path);
				if (!desc || desc.get !== throwErr) {
					try { Object.defineProperty(obj, path, { get: throwErr, set: function () {}, configurable: true }); } catch (e) {}
				}
				return;
			}
			const key = path.slice(0, dot);
			let val = obj[key];
			path = path.slice(dot + 1);
			if (val) { install(val, path); return; }
			const desc = Object.getOwnPropertyDescriptor(obj, key);
			if (desc && desc.set !== undefined) return;
			try {
				Object.defineProperty(obj, key, {
					get: function () { return val; },
					set: function (v) { val = v; if (v instanceof Object) install(v, path); },
					configurable: true
				});
			} catch (e) {}
		};
		install(window, prop);
		hookOnError(token);
	}
	Scriptlets['aopr'] = aoprImpl;
	Scriptlets['abort-on-property-read'] = aoprImpl;

	// aopw / abort-on-property-write：属性 setter 抛错
	function aopwImpl(prop) {
		if (!prop) return;
		const token = generateToken();
		let obj = window, key = prop;
		for (;;) {
			const dot = key.indexOf('.');
			if (dot === -1) break;
			obj = obj[key.slice(0, dot)];
			if (obj instanceof Object === false) return;
			key = key.slice(dot + 1);
		}
		try { delete obj[key]; } catch (e) {}
		try { Object.defineProperty(obj, key, { set: function () { throw new ReferenceError(token); }, configurable: true }); } catch (e) { return; }
		hookOnError(token);
	}
	Scriptlets['aopw'] = aopwImpl;
	Scriptlets['abort-on-property-write'] = aopwImpl;

	// acis / abort-current-inline-script：内联脚本内容命中正则则抛错
	function acisImpl(prop, pattern) {
		if (!prop) return;
		const regex = toRegex(pattern || '');
		const parts = prop.split('.');
		let obj = window, key;
		for (;;) {
			key = parts.shift();
			if (parts.length === 0) break;
			obj = obj[key];
			if (obj instanceof Object === false) return;
		}
		const desc = Object.getOwnPropertyDescriptor(obj, key);
		let saved, hasGetter = false;
		if (desc instanceof Object && desc.get instanceof Function) hasGetter = true;
		else saved = obj[key];
		const token = generateToken();
		const check = function () {
			const s = document.currentScript;
			if (s instanceof HTMLScriptElement && s.src === '' && regex.test(s.textContent)) throw new ReferenceError(token);
		};
		try {
			Object.defineProperty(obj, key, {
				get: function () { check(); return hasGetter ? desc.get() : saved; },
				set: function (v) { check(); if (hasGetter) desc.set(v); else saved = v; },
				configurable: true
			});
		} catch (e) { return; }
		hookOnError(token);
	}
	Scriptlets['acis'] = acisImpl;
	Scriptlets['abort-current-inline-script'] = acisImpl;

	// noop / noopjs
	const noopImpl = function () {};
	Scriptlets['noop'] = noopImpl;
	Scriptlets['noopjs'] = noopImpl;

	// noeval / silent-noeval
	function noevalImpl() { window.eval = new Proxy(window.eval, { apply: function () {} }); }
	Scriptlets['noeval'] = noevalImpl;
	Scriptlets['silent-noeval'] = noevalImpl;

	// set-constant / set
	function setConstantImpl(prop, value) {
		if (!prop) return;
		let v;
		if (value === 'undefined') v = undefined;
		else if (value === 'false') v = false;
		else if (value === 'true') v = true;
		else if (value === 'null') v = null;
		else if (value === 'noopFunc') v = function () {};
		else if (value === 'trueFunc') v = function () { return true; };
		else if (value === 'falseFunc') v = function () { return false; };
		else if (value === "''") v = '';
		else if (/^\d+$/.test(value)) { v = parseFloat(value); if (Math.abs(v) > 32767) return; }
		else return;
		const parts = prop.split('.');
		let obj = window, key;
		for (;;) {
			key = parts.shift();
			if (parts.length === 0) break;
			obj = obj[key];
			if (obj instanceof Object === false) return;
		}
		try { Object.defineProperty(obj, key, { get: function () { return v; }, set: function () {}, configurable: true }); } catch (e) {}
	}
	Scriptlets['set'] = setConstantImpl;
	Scriptlets['set-constant'] = setConstantImpl;

	// no-fetch-if：命中条件则返回空 Response
	function noFetchIfImpl() {
		const args = Array.prototype.slice.call(arguments).join(' ').trim();
		const needles = [];
		if (args) for (const cond of args.split(/\s+/)) {
			if (!cond) continue;
			let key = 'url', value = cond;
			const pos = cond.indexOf(':');
			if (pos !== -1) { key = cond.slice(0, pos); value = cond.slice(pos + 1); }
			needles.push({ key, re: toRegex(value) });
		}
		self.fetch = new Proxy(self.fetch, {
			apply: function (target, thisArg, args2) {
				if (needles.length === 0) return Reflect.apply(target, thisArg, args2);
				let proceed = true;
				try {
					let details;
					if (args2[0] instanceof Request) details = args2[0];
					else details = Object.assign({ url: args2[0] }, args2[1] || {});
					for (const { key, re } of needles) {
						const val = details[key];
						if (typeof val !== 'string' || !re.test(val)) { proceed = true; break; }
						proceed = false;
					}
				} catch (e) { proceed = true; }
				return proceed ? Reflect.apply(target, thisArg, args2) : Promise.resolve(new Response());
			}
		});
	}
	Scriptlets['no-fetch-if'] = noFetchIfImpl;

	// nowebrtc：用空壳替换 RTCPeerConnection，避免真实 IP 泄露
	function nowebrtcImpl() {
		const name = window.RTCPeerConnection ? 'RTCPeerConnection' : window.webkitRTCPeerConnection ? 'webkitRTCPeerConnection' : '';
		if (!name) return;
		const nop = function () {};
		const Faker = function () {};
		Faker.prototype = { close: nop, createDataChannel: nop, createOffer: nop, setRemoteDescription: nop, toString: function () { return '[object RTCPeerConnection]'; } };
		const orig = window[name];
		window[name] = Faker;
		if (orig.prototype) orig.prototype.createDataChannel = function () { return { close: nop, send: nop }; };
	}
	Scriptlets['nowebrtc'] = nowebrtcImpl;

	// aeld / addEventListener-defuser：类型+函数字符串均命中则丢弃
	function aeldImpl(type, pattern) {
		const typeRe = toRegex(type || ''), patternRe = toRegex(pattern || '');
		const orig = self.EventTarget.prototype.addEventListener;
		self.EventTarget.prototype.addEventListener = new Proxy(orig, {
			apply: function (target, thisArg, args) {
				const t = String(args[0]), fn = String(args[1]);
				if (typeRe.test(t) && patternRe.test(fn)) return;
				return target.apply(thisArg, args);
			}
		});
	}
	Scriptlets['aeld'] = aeldImpl;
	Scriptlets['addEventListener-defuser'] = aeldImpl;

	// nowoif / no-window-open-if：拦截 window.open
	function nowoifImpl(pattern) {
		let pat = pattern || '', inverted = false;
		if (pat.charAt(0) === '!') { inverted = true; pat = pat.slice(1); }
		let re;
		if (!pat) re = /^/;
		else if (pat.length >= 2 && pat.charAt(0) === '/' && pat.charAt(pat.length - 1) === '/') {
			try { re = new RegExp(pat.slice(1, -1)); } catch (e) { re = /^/; }
		} else re = new RegExp(pat.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
		window.open = new Proxy(window.open, {
			apply: function (target, thisArg, args) {
				const url = String(args[0] || '');
				if (re.test(url) !== inverted) return null;
				return Reflect.apply(target, thisArg, args);
			}
		});
	}
	Scriptlets['nowoif'] = nowoifImpl;
	Scriptlets['no-window-open-if'] = nowoifImpl;

	// ================= 规则解析 =================
	// 引号/括号感知的参数切分：Date.parse(new Date()) 不会被逗号误切
	function splitScriptletArgs(str) {
		const args = [];
		let depth = 0, quote = '', cur = '';
		for (let i = 0; i < str.length; i++) {
			const c = str[i];
			if (quote) { cur += c; if (c === quote && str[i - 1] !== '\\') quote = ''; continue; }
			if (c === '"' || c === "'") { quote = c; cur += c; continue; }
			if (c === '(' || c === '[') { depth++; cur += c; continue; }
			if (c === ')' || c === ']') { depth--; cur += c; continue; }
			if (c === ',' && depth === 0) { args.push(cur.trim()); cur = ''; continue; }
			cur += c;
		}
		if (cur.trim() !== '') args.push(cur.trim());
		return args.filter(a => a !== '');
	}

	// uBO：host##+js(name, arg1, arg2)    AdGuard：host#%#//scriptlet('name','arg1')
	function parseScriptlet(line) {
		let m = line.match(/^(.*?)##\+js\(\s*([^,)]+)\s*(?:,\s*(.*))?\)\s*$/);
		if (m) {
			const argsStr = m[3] || '';
			return { host: (m[1] || '').trim(), name: m[2].trim(), args: argsStr ? splitScriptletArgs(argsStr) : [] };
		}
		m = line.match(/^(.*?)#%#\/\/scriptlet\(\s*['"]([^'"]+)['"]\s*(?:,\s*(.+))?\)\s*$/);
		if (m) {
			const args = [];
			if (m[3]) { const re = /['"]([^'"]*)['"]/g; let mm; while ((mm = re.exec(m[3])) !== null) args.push(mm[1]); }
			return { host: (m[1] || '').trim(), name: m[2].trim(), args };
		}
		return null;
	}

	function parseCssRule(line, defaultType) {
		const allowMatch = line.match(/^(.*?)#@#(.+)$/);
		if (allowMatch) {
			const sel = allowMatch[2].trim();
			if (!sel) return null;
			const host = allowMatch[1].trim();
			if (host && !hostMatch(host)) return null;
			return { type: 'allow', selector: sel };
		}
		const blockMatch = line.match(/^(.*?)##(.+)$/);
		if (blockMatch) {
			const sel = blockMatch[2].trim();
			if (!sel || sel.startsWith('+js')) return null;
			const host = blockMatch[1].trim();
			if (host && !hostMatch(host)) return null;
			return { type: 'block', selector: sel };
		}
		return { type: defaultType || 'block', selector: line };
	}

	// ================= 存储 =================
	const Store = {
		get(key, def) {
			try { const v = localStorage.getItem(CONFIG.STORAGE_PREFIX + key); return v === null ? def : JSON.parse(v); }
			catch (e) { return def; }
		},
		set(key, val) { try { localStorage.setItem(CONFIG.STORAGE_PREFIX + key, JSON.stringify(val)); } catch (e) {} }
	};

	// ============ 阶段一：通用 CSS 注入（document-start，最高优先级） ============
	// 一次性 join 出完整 CSS 文本，交给浏览器单表解析；避免逐条 insertRule 触发 N 次样式重算
	(function injectBase() {
		if (!SELECTORS.length) return;
		const STYLE_ID = '__adblock_generic_hide__';
		const cssText = SELECTORS.map(function (s) { return s + '{display:none!important;}'; }).join('\n');
		if (document.getElementById(STYLE_ID)) return;
		const style = document.createElement('style');
		style.id = STYLE_ID;
		style.type = 'text/css';
		// 用 textContent 而非 innerHTML，跳过 HTML 解析器
		style.textContent = cssText;
		const target = document.head || document.documentElement;
		if (target) target.appendChild(style);
		else {
			const obs = new MutationObserver(function () {
				const t = document.head || document.documentElement;
				if (t) { t.appendChild(style); obs.disconnect(); }
			});
			obs.observe(document, { childList: true, subtree: true });
		}
	})();

	// ============ 阶段二：document-start 执行 scriptlet ============
	(function runScriptletsAtStart() {
		const hostname = location.hostname;
		const allLines = (Store.get('userBlocks', {})[hostname] || [])
			.concat(Store.get('userAllows', {})[hostname] || [], Store.get('globalBlocks', []) || []);
		const seen = new Set();
		for (const line of allLines) {
			const p = parseScriptlet(line);
			if (!p) continue;
			if (p.host && !hostMatch(p.host)) continue;
			const key = p.name + '|' + p.args.join('|');
			if (seen.has(key)) continue;
			seen.add(key);
			const fn = Scriptlets[p.name];
			if (typeof fn !== 'function') continue;
			try { fn.apply(null, p.args); } catch (e) {}
		}
	})();

	// ============ 阶段三：用户 CSS 注入 ============
	function injectManagedCss() {
		const hostname = location.hostname;
		const parts = [];
		const addRules = (lines, defaultType) => {
			for (const line of lines) {
				const r = parseCssRule(line, defaultType);
				if (!r) continue;
				parts.push(r.selector + (r.type === 'block' ? CONFIG.HIDE_DECL : CONFIG.SHOW_DECL));
			}
		};
		addRules(Store.get('userBlocks', {})[hostname] || [], 'block');
		addRules(Store.get('userAllows', {})[hostname] || [], 'allow');
		let style = document.getElementById(CONFIG.MANAGED_STYLE_ID);
		if (!style) {
			style = document.createElement('style');
			style.id = CONFIG.MANAGED_STYLE_ID;
			style.type = 'text/css';
			const target = document.head || document.documentElement;
			if (target) target.appendChild(style);
			else return;
		}
		style.textContent = parts.join('\n');
	}
	if (document.documentElement) injectManagedCss();

	// ================= 面板打开时的跳转保护 =================
	const Protect = {
		active: false, hiddenNodes: [], origOpen: null, clickHandler: null,
		isCrossOrigin(url) {
			if (!url || typeof url !== 'string') return false;
			if (/^(javascript|data|about|blob|mailto|tel|#)/i.test(url)) return false;
			try { return new URL(url, location.href).hostname !== location.hostname; } catch (e) { return false; }
		},
		enable() {
			if (this.active) return;
			this.active = true;
			const self = this;
			this.origOpen = window.open;
			window.open = function (url) { return self.isCrossOrigin(url) ? null : self.origOpen.apply(this, arguments); };
			this.clickHandler = function (e) {
				let t = e.target;
				while (t && t.tagName !== 'A') t = t.parentNode;
				if (!t || !t.href) return;
				const href = t.getAttribute('href') || t.href;
				if (self.isCrossOrigin(href)) { e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation(); }
			};
			document.addEventListener('click', this.clickHandler, true);
			this.hideFloating();
		},
		disable() {
			if (!this.active) return;
			this.active = false;
			if (this.origOpen) window.open = this.origOpen;
			if (this.clickHandler) document.removeEventListener('click', this.clickHandler, true);
			this.restoreFloating();
		},
		hideFloating() {
			try {
				document.querySelectorAll('body > *').forEach(el => {
					if (el.id === 'css-logger-container') return;
					try {
						const cs = window.getComputedStyle(el);
						if (cs.position !== 'fixed' && cs.position !== 'sticky') return;
						const zi = parseInt(cs.zIndex, 10);
						if (isNaN(zi) || zi < 1000) return;
						if (el.style.display === 'none') return;
						this.hiddenNodes.push(el);
						el.style.setProperty('display', 'none', 'important');
					} catch (e) {}
				});
			} catch (e) {}
		},
		restoreFloating() {
			for (const el of this.hiddenNodes) { try { el.style.removeProperty('display'); } catch (e) {} }
			this.hiddenNodes = [];
		}
	};

	// ================= UI =================
	const Core = {
		// 规则高亮：uBO scriptlet 与 CSS 两套着色
		highlightAdRule(rule) {
			const slt = rule.match(/^(.*?)##\+js\(\s*([^,)]+)\s*(?:,\s*(.*))?\)\s*$/);
			if (slt) {
				const host = slt[1] || '', name = slt[2].trim();
				const args = slt[3] ? splitScriptletArgs(slt[3]) : [];
				let inner = '<span class="hl-slt-name">' + name + '</span>';
				for (const a of args) {
					inner += '<span class="hl-comma">, </span>';
					if (a.length >= 2 && a[0] === '/' && a[a.length - 1] === '/') inner += '<span class="hl-regex">' + a + '</span>';
					else if (/^[a-zA-Z_$][\w$]*(\.[a-zA-Z_$][\w$]*)+$/.test(a)) inner += '<span class="hl-path">' + a + '</span>';
					else if (/^(noopFunc|trueFunc|falseFunc|true|false|null|undefined|'')$/.test(a)) inner += '<span class="hl-const">' + a + '</span>';
					else inner += '<span class="hl-arg">' + a + '</span>';
				}
				return '<span class="hl-domain">' + host + '</span><span class="hl-slt-sep">##+js</span>'
					+ '<span class="hl-paren">(</span>' + inner + '<span class="hl-paren">)</span>';
			}
			const m = rule.match(/^(.*?)(###?)(.*)$/);
			if (!m) return '<span>' + rule + '</span>';
			const rest = m[3].replace(/("(.*?)")/g, '<span class="hl-url">"$2"</span>')
				.replace(/(:(?:has|not|is|where|nth-child|hover|focus|active))(\(.*?\))?/g, '<span class="hl-pseudo">$1</span><span class="hl-paren">$2</span>');
			return '<span class="hl-domain">' + m[1] + '</span><span class="hl-sep">' + m[2] + '</span><span class="hl-selector">' + rest + '</span>';
		},
		async copyText(text) {
			try { if (navigator.clipboard && window.isSecureContext) { await navigator.clipboard.writeText(text); return true; } } catch (e) {}
			try {
				const input = document.createElement('textarea');
				input.value = text;
				input.style.cssText = 'position:fixed;opacity:0';
				document.body.appendChild(input);
				input.select();
				document.execCommand('copy');
				document.body.removeChild(input);
				return true;
			} catch (e) { return false; }
		}
	};

	const UI_CSS = `
	#mask { position: fixed; inset: 0; background: rgba(0,0,0,0.4); display: none; z-index: 999998; backdrop-filter: blur(4px); -webkit-backdrop-filter: blur(4px); }
	#fab { position: fixed; right: 0; top: 35%; transform: translateY(-50%); width: 42px; height: 46px; background: rgba(255, 255, 255, 0.6); color: #000; border-radius: 21px 0 0 21px; display: flex; align-items: center; justify-content: center; cursor: pointer; box-shadow: -2px 0 12px rgba(0,0,0,0.1); z-index: 999997; transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1); padding-left: 4px; backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px); border: 1px solid rgba(255,255,255,0.3); border-right: none; font-size: 13px; font-weight: 700; user-select: none; touch-action: none; }
	#fab::before { content: "CSS"; }
	#fab.idle { opacity: 0.3; transform: translateY(-50%) translateX(25px); }
	#panel { display: none; position: fixed; left: 50%; top: 50%; transform: translate(-50%, -50%); width: 400px; max-width: 92vw; height: 560px; max-height: 85vh; background: rgba(255,255,255,0.85); backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px); border-radius: 24px; z-index: 999999; border: 1px solid rgba(255,255,255,0.4); font-family: -apple-system, system-ui; box-shadow: 0 20px 60px rgba(0,0,0,0.25); overflow: hidden; }
	.header { display: flex; justify-content: space-between; align-items: center; padding: 20px 20px 10px 20px; }
	.header h3 { margin: 0; font-size: 18px; font-weight: 800; color: #1d1d1f; }
	.close-btn { cursor: pointer; padding: 4px; border-radius: 50%; display: flex; align-items: center; justify-content: center; transition: background 0.2s; color: #1d1d1f; }
	.close-btn:hover { background: rgba(0,0,0,0.1); }
	.tabs { display: flex; padding: 0 20px; border-bottom: 1px solid rgba(0,0,0,0.05); gap: 15px; }
	.tab { font-size: 13px; font-weight: bold; color: #536471; padding-bottom: 8px; cursor: pointer; border-bottom: 2px solid transparent; }
	.tab.active { color: #1d9bf0; border-bottom-color: #1d9bf0; }
	.view-slider { display: flex; width: 400%; height: calc(100% - 95px); transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1); }
	.page { width: 25%; height: 100%; box-sizing: border-box; padding: 15px 20px; overflow-y: auto; display: flex; flex-direction: column; gap: 10px; }
	label { display: block; font-size: 12px; font-weight: bold; color: #536471; margin-bottom: 4px; }
	.hint { font-size: 11px; color: #888; margin-bottom: 4px; line-height: 1.4; }
	.hint code { background: rgba(0,0,0,0.05); padding: 1px 4px; border-radius: 4px; font-family: monospace; }
	textarea { width: 100%; flex: 1; min-height: 180px; border: 1px solid rgba(0,0,0,0.1); border-radius: 12px; padding: 10px; box-sizing: border-box; resize: none; outline: none; transition: all 0.2s; background: rgba(255,255,255,0.5); font-size: 12px; font-family: monospace; line-height: 1.5; }
	textarea:focus { border-color: #1d9bf0; background: #fff; box-shadow: 0 0 0 3px rgba(29,155,240,0.1); }
	.save { background: #1d9bf0; color: #fff; padding: 11px; border-radius: 12px; border: none; font-weight: bold; cursor: pointer; transition: all 0.2s; font-size: 13px; }
	.save:hover { background: #1a8cd8; }
	.save:active { transform: scale(0.96); }
	.save.danger { background: #ff3b30; }
	.save.danger:hover { background: #d92d23; }
	.preset-btn { background: #af52de; color: #fff; padding: 11px; border-radius: 12px; border: none; font-weight: bold; cursor: pointer; transition: all 0.2s; font-size: 13px; }
	.preset-btn:hover { background: #9b45c8; }
	.preset-btn:active { transform: scale(0.96); }
	.btn-row { display: flex; gap: 8px; }
	.btn-row > button { flex: 1; }
	.list-container { flex: 1; overflow-y: auto; display: flex; flex-direction: column; gap: 10px; padding-right: 4px; }
	.list-container::-webkit-scrollbar { width: 4px; }
	.list-container::-webkit-scrollbar-thumb { background: rgba(0,0,0,0.1); border-radius: 10px; }
	.active-card { background: rgba(255,255,255,0.6); border-radius: 14px; padding: 12px; display: flex; flex-direction: column; gap: 8px; border: 1px solid rgba(0,0,0,0.05); transition: all 0.2s; }
	.active-card:hover { background: #fff; box-shadow: 0 6px 16px rgba(0,0,0,0.06); }
	.active-card.done { opacity: 0.35; pointer-events: none; }
	.active-card.scriptlet { border-left: 3px solid #af52de; }
	.active-line { font-family: "SF Mono", SFMono-Regular, Consolas, monospace; font-size: 12px; line-height: 1.4; word-break: break-all; }
	.active-footer { display: flex; justify-content: space-between; align-items: center; }
	.active-badge { background: rgba(0,122,255,0.08); color: #007AFF; font-size: 11px; padding: 3px 8px; border-radius: 8px; font-weight: 600; }
	.active-badge.slt { background: rgba(175,82,222,0.1); color: #af52de; }
	.active-footer .btn-group { display: flex; gap: 6px; }
	.copy-btn { background: #34c759; color: #fff; padding: 6px 14px; border-radius: 10px; border: none; font-size: 12px; font-weight: 600; cursor: pointer; transition: all 0.2s; }
	.copy-btn:hover { background: #2aa94a; }
	.copy-btn:active { transform: scale(0.95); }
	.allow-btn { background: #ff9500; color: #fff; padding: 6px 14px; border-radius: 10px; border: none; font-size: 12px; font-weight: 600; cursor: pointer; transition: all 0.2s; }
	.allow-btn:hover { background: #e68600; }
	.allow-btn:active { transform: scale(0.95); }
	.remove-btn { background: #ff3b30; color: #fff; padding: 6px 14px; border-radius: 10px; border: none; font-size: 12px; font-weight: 600; cursor: pointer; transition: all 0.2s; }
	.remove-btn:hover { background: #d92d23; }
	.remove-btn:active { transform: scale(0.95); }
	.empty { text-align: center; color: #888; font-size: 13px; padding: 40px 0; }
	.hl-domain { color: #ff8c00; font-weight: 600; }
	.hl-sep { color: #007bff; font-weight: 700; }
	.hl-selector { color: #808080; }
	.hl-url { color: #ff0000; font-weight: 600; }
	.hl-pseudo { color: #d197d9; font-weight: 600; }
	.hl-paren { color: #deb887; }
	.hl-slt-sep { color: #007bff; font-weight: 700; }
	.hl-slt-name { color: #af52de; font-weight: 700; }
	.hl-regex { color: #ff6b35; font-weight: 600; }
	.hl-path { color: #34c759; font-weight: 600; }
	.hl-const { color: #ff1493; font-weight: 600; }
	.hl-arg { color: #34c759; font-weight: 600; }
	.hl-comma { color: #808080; }
	.toast-msg { position: fixed; top: 80vh; left: 50vw; transform: translate(-50%,-50%); background: rgba(255,255,255,0.3); backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px); padding: 12px 20px; border-radius: 22px; box-shadow: 0 6px 24px rgba(0,0,0,0.15); color: #1C2526; font-family: -apple-system, system-ui; font-size: 15px; font-weight: 500; text-align: center; border: 1px solid rgba(255,255,255,0.25); opacity: 0; transition: opacity 0.3s ease-in-out; white-space: pre-wrap; z-index: 2147483647; }
	#preset-modal { display: none; position: absolute; inset: 0; background: rgba(0,0,0,0.35); backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px); z-index: 20; align-items: center; justify-content: center; padding: 16px; box-sizing: border-box; }
	#preset-modal.show { display: flex; }
	.preset-dialog { width: 100%; max-width: 340px; max-height: 100%; background: #fff; border-radius: 16px; padding: 16px; display: flex; flex-direction: column; gap: 10px; box-shadow: 0 12px 32px rgba(0,0,0,0.2); overflow: hidden; }
	.preset-dialog h4 { margin: 0; font-size: 15px; font-weight: 800; color: #1d1d1f; }
	.preset-list { display: flex; flex-direction: column; gap: 8px; overflow-y: auto; padding-right: 2px; }
	.preset-list::-webkit-scrollbar { width: 4px; }
	.preset-list::-webkit-scrollbar-thumb { background: rgba(0,0,0,0.1); border-radius: 10px; }
	.preset-item { display: flex; gap: 10px; padding: 10px; border-radius: 10px; background: rgba(0,0,0,0.03); cursor: pointer; transition: background 0.15s; align-items: flex-start; }
	.preset-item:hover { background: rgba(0,0,0,0.06); }
	.preset-item.disabled { opacity: 0.5; cursor: default; }
	.preset-item input[type="checkbox"] { margin: 3px 0 0 0; flex-shrink: 0; }
	.preset-item .info { flex: 1; display: flex; flex-direction: column; gap: 3px; min-width: 0; }
	.preset-item .title { font-weight: 700; font-size: 13px; color: #1d1d1f; display: flex; align-items: center; gap: 6px; }
	.preset-item .title .done-tag { color: #34c759; font-size: 11px; font-weight: 600; }
	.preset-item .desc { font-size: 11px; color: #888; line-height: 1.4; }
	.preset-item .rule { font-size: 10px; color: #aaa; font-family: "SF Mono", Consolas, monospace; word-break: break-all; line-height: 1.3; }
	.preset-actions { display: flex; gap: 8px; justify-content: flex-end; margin-top: 4px; }
	.preset-actions button { padding: 9px 16px; border-radius: 10px; border: none; font-weight: 600; font-size: 13px; cursor: pointer; transition: all 0.2s; }
	.preset-actions .cancel { background: #eee; color: #333; }
	.preset-actions .cancel:hover { background: #e0e0e0; }
	.preset-actions .confirm { background: #af52de; color: #fff; }
	.preset-actions .confirm:hover { background: #9b45c8; }
	@media (prefers-color-scheme: dark) {
		#fab { background: rgba(0, 0, 0, 0.6); color: #fff; }
		#panel { background: rgba(21, 32, 43, 0.85); color: #fff; border: 1px solid rgba(255,255,255,0.1); }
		.header h3 { color: #fff; }
		.close-btn { color: #fff; }
		.close-btn:hover { background: rgba(255,255,255,0.1); }
		.tabs { border-bottom-color: rgba(255,255,255,0.05); }
		.tab { color: #8b98a5; }
		.tab.active { color: #1d9bf0; }
		label { color: #8b98a5; }
		.hint { color: #6b7580; }
		.hint code { background: rgba(255,255,255,0.08); }
		textarea { background: rgba(0,0,0,0.3); color: #fff; border-color: rgba(255,255,255,0.1); }
		textarea:focus { background: rgba(0,0,0,0.5); }
		.active-card { background: rgba(44,44,46,0.6); border-color: rgba(255,255,255,0.05); }
		.active-card:hover { background: rgba(58,58,60,0.8); }
		.hl-selector { color: #d1d1d6; }
		.toast-msg { background: rgba(44,44,46,0.5); color: #fff; border-color: rgba(255,255,255,0.1); }
		.preset-dialog { background: #2c2c2e; }
		.preset-dialog h4 { color: #fff; }
		.preset-item { background: rgba(255,255,255,0.05); }
		.preset-item:hover { background: rgba(255,255,255,0.1); }
		.preset-item .title { color: #fff; }
		.preset-item .desc { color: #8b98a5; }
		.preset-item .rule { color: #6b7580; }
		.preset-actions .cancel { background: rgba(255,255,255,0.1); color: #fff; }
		.preset-actions .cancel:hover { background: rgba(255,255,255,0.18); }
	}
	`;

	const UI = {
		container: null, shadow: null,
		ensureShadow() {
			if (this.container) return;
			this.container = document.createElement('div');
			this.container.id = 'css-logger-container';
			document.documentElement.appendChild(this.container);
			this.shadow = this.container.attachShadow({ mode: 'closed' });
			const style = document.createElement('style');
			style.textContent = UI_CSS;
			this.shadow.appendChild(style);
		},
		toast(msg) {
			this.ensureShadow();
			const toast = document.createElement('div');
			toast.className = 'toast-msg';
			toast.textContent = msg;
			this.shadow.appendChild(toast);
			requestAnimationFrame(() => toast.style.opacity = '1');
			setTimeout(() => { toast.style.opacity = '0'; setTimeout(() => toast.remove(), 300); }, 2200);
		},

		buildPanelSkeleton() {
			const wrap = document.createElement('div');
			wrap.innerHTML = `
				<div id="mask"></div>
				<div id="fab"></div>
				<div id="panel">
					<div class="header">
						<h3>CSS + Scriptlet 管理</h3>
						<div class="close-btn" id="closeX"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M18 6L6 18M6 6l12 12"/></svg></div>
					</div>
					<div class="tabs">
						<div class="tab active" data-idx="0">拦截规则</div>
						<div class="tab" data-idx="1">放行规则</div>
						<div class="tab" data-idx="2">移除规则</div>
						<div class="tab" data-idx="3">生效规则</div>
					</div>
					<div class="view-slider" id="slider">
						<div class="page">
							<label>拦截规则（每行一条）</label>
							<div class="hint">CSS：<code>.ad-banner</code>　uBO：<code>##+js(aopr, navigator.platform)</code>　AG：<code>#%#//scriptlet('aopw','adblock')</code><br>⚠ Scriptlet 修改后需 <b>刷新页面</b> 才能生效</div>
							<textarea id="block-ta" placeholder=".ad-banner&#10;example.com##+js(aopr, __Ybid_)&#10;example.com##+js(acis, document.onkeydown, /popup/)&#10;example.com#%#//scriptlet('aopw', 'foo.bar')"></textarea>
							<div class="btn-row">
								<button class="preset-btn" id="loadPreset">载入常用</button>
								<button class="save" id="saveBlocks">保存并应用</button>
							</div>
						</div>
						<div class="page">
							<label>放行规则（每行一条）</label>
							<div class="hint">用 <code>#@#</code> 放行被拦截的 CSS；scriptlet 不支持放行</div>
							<textarea id="allow-ta" placeholder=".some-important-element&#10;example.com#@#.ad-banner"></textarea>
							<button class="save" id="saveAllows">保存并应用</button>
						</div>
						<div class="page">
							<label>移除规则（每行一条）</label>
							<div class="hint">支持 CSS 与 Adblock 语法混用：<code>.ad-banner</code>　<code>example.com##.ad-banner</code><br>在通用隐藏 + 用户拦截生效之后，把匹配元素从 DOM 中直接移除（类似 uBO 的 <code>:remove()</code>）<br>⚠ 放行名单中的选择器不会移除；动态插入的匹配元素会被持续清理</div>
							<textarea id="remove-ta" placeholder=".ad-banner&#10;example.com##div[id^=&quot;popup-&quot;]&#10;body > [style*=&quot;position:fixed; bottom:0vw; left:0vw; z-index:&quot;]"></textarea>
							<button class="save danger" id="saveRemoves">保存并应用</button>
						</div>
						<div class="page">
							<div class="list-container" id="active-list"></div>
						</div>
					</div>
					<div id="preset-modal">
						<div class="preset-dialog">
							<h4>选择要添加的规则</h4>
							<div class="preset-list" id="preset-list"></div>
							<div class="preset-actions">
								<button class="cancel" id="presetCancel">取消</button>
								<button class="confirm" id="presetConfirm">添加选中</button>
							</div>
						</div>
					</div>
				</div>
			`;
			while (wrap.firstChild) this.shadow.appendChild(wrap.firstChild);

			const slider = this.shadow.getElementById('slider');
			const tabs = this.shadow.querySelectorAll('.tab');
			tabs.forEach(t => {
				t.onclick = () => {
					tabs.forEach(tab => tab.classList.remove('active'));
					t.classList.add('active');
					slider.style.transform = 'translateX(-' + (parseInt(t.getAttribute('data-idx'), 10) * 25) + '%)';
					if (t.getAttribute('data-idx') === '3') this.renderActiveList();
				};
			});
			this.shadow.getElementById('mask').onclick = () => this.hidePanel();
			this.shadow.getElementById('closeX').onclick = () => this.hidePanel();

			const presetModal = this.shadow.getElementById('preset-modal');
			this.shadow.getElementById('loadPreset').onclick = () => {
				const currentLines = this.shadow.getElementById('block-ta').value.split('\n').map(s => s.trim()).filter(Boolean);
				const list = this.shadow.getElementById('preset-list');
				list.innerHTML = '';
				PRESET_RULES.forEach((item, idx) => {
					const exists = currentLines.indexOf(item.rule) !== -1;
					const el = document.createElement('label');
					el.className = 'preset-item' + (exists ? ' disabled' : '');
					const cb = document.createElement('input');
					cb.type = 'checkbox';
					cb.setAttribute('data-idx', idx);
					cb.disabled = exists;
					cb.checked = !exists;
					const info = document.createElement('div');
					info.className = 'info';
					const title = document.createElement('div');
					title.className = 'title';
					title.textContent = item.title;
					if (exists) { const tag = document.createElement('span'); tag.className = 'done-tag'; tag.textContent = '已添加'; title.appendChild(tag); }
					const desc = document.createElement('div');
					desc.className = 'desc';
					desc.textContent = item.desc;
					const ruleEl = document.createElement('div');
					ruleEl.className = 'rule';
					ruleEl.textContent = item.rule.length > 70 ? item.rule.slice(0, 70) + '…' : item.rule;
					info.appendChild(title); info.appendChild(desc); info.appendChild(ruleEl);
					el.appendChild(cb); el.appendChild(info);
					list.appendChild(el);
				});
				presetModal.classList.add('show');
			};
			this.shadow.getElementById('presetCancel').onclick = () => presetModal.classList.remove('show');
			this.shadow.getElementById('presetConfirm').onclick = () => {
				const cbs = this.shadow.querySelectorAll('#preset-list input[type="checkbox"]');
				const ta = this.shadow.getElementById('block-ta');
				const current = ta.value.split('\n').map(s => s.trim()).filter(Boolean);
				let added = 0;
				cbs.forEach(cb => {
					if (cb.disabled || !cb.checked) return;
					const rule = PRESET_RULES[parseInt(cb.getAttribute('data-idx'), 10)].rule;
					if (current.indexOf(rule) === -1) { current.push(rule); added++; }
				});
				ta.value = current.join('\n');
				presetModal.classList.remove('show');
				this.toast(added > 0 ? '已添加 ' + added + ' 条规则\n点击「保存并应用」生效' : '没有新增规则');
			};

			this.shadow.getElementById('saveBlocks').onclick = () => {
				App.setUserBlocks(this.shadow.getElementById('block-ta').value.split('\n').map(s => s.trim()).filter(Boolean));
				App.applyRules();
				this.toast('拦截规则已保存\nScriptlet 需刷新页面才生效');
			};
			this.shadow.getElementById('saveAllows').onclick = () => {
				App.setUserAllows(this.shadow.getElementById('allow-ta').value.split('\n').map(s => s.trim()).filter(Boolean));
				App.applyRules();
				this.toast('放行规则已保存');
			};
			this.shadow.getElementById('saveRemoves').onclick = () => {
				App.setUserRemoves(this.shadow.getElementById('remove-ta').value.split('\n').map(s => s.trim()).filter(Boolean));
				App.applyRemovals();
				this.toast('移除规则已保存并生效');
			};
		},

		renderActiveList() {
			if (!this.shadow) return;
			const list = this.shadow.getElementById('active-list');
			if (!list) return;
			list.innerHTML = '';

			// scriptlet 卡片
			const allLines = (App.getUserBlocks() || []).concat(App.getUserAllows() || []);
			const sltRules = [];
			for (const line of allLines) {
				const p = parseScriptlet(line);
				if (!p) continue;
				if (p.host && !hostMatch(p.host)) continue;
				sltRules.push(p);
			}
			sltRules.forEach(p => {
				const card = document.createElement('div');
				card.className = 'active-card scriptlet';
				const fullRule = (p.host || '*') + '##+js(' + p.name + (p.args.length ? ', ' + p.args.join(', ') : '') + ')';
				card.innerHTML = `
					<div class="active-line">${Core.highlightAdRule(fullRule)}</div>
					<div class="active-footer">
						<div class="active-badge slt">Scriptlet</div>
						<div class="btn-group"><button class="copy-btn">复制</button></div>
					</div>
				`;
				card.querySelector('.copy-btn').onclick = async (e) => {
					e.stopPropagation();
					this.toast((await Core.copyText(fullRule)) ? '已复制规则' : '复制失败');
				};
				list.appendChild(card);
			});

			// CSS 生效卡片
			const rules = App.getActiveCssRules();
			if (rules.length === 0 && sltRules.length === 0) {
				const empty = document.createElement('div');
				empty.className = 'empty';
				empty.textContent = '当前页面暂无生效的规则';
				list.appendChild(empty);
				return;
			}
			rules.forEach(r => {
				const card = document.createElement('div');
				card.className = 'active-card';
				const fullRule = location.hostname + '##' + r.selector;
				card.innerHTML = `
					<div class="active-line">${Core.highlightAdRule(fullRule)}</div>
					<div class="active-footer">
						<div class="active-badge">${r.count} 个元素</div>
						<div class="btn-group">
							<button class="copy-btn">复制</button>
							<button class="allow-btn">放行</button>
							<button class="remove-btn">移除</button>
						</div>
					</div>
				`;
				card.querySelector('.copy-btn').onclick = async (e) => {
					e.stopPropagation();
					this.toast((await Core.copyText(fullRule)) ? '已复制规则' : '复制失败');
				};
				card.querySelector('.allow-btn').onclick = (e) => {
					e.stopPropagation();
					App.addAllow(r.selector);
					this.toast('已放行此规则');
					card.classList.add('done');
					if (list.querySelectorAll('.active-card:not(.done)').length === 0) setTimeout(() => this.renderActiveList(), 400);
				};
				card.querySelector('.remove-btn').onclick = (e) => {
					e.stopPropagation();
					App.removeRule(r.selector);
					this.toast('已从 DOM 移除匹配元素\n并写入本站移除规则');
					card.classList.add('done');
					if (list.querySelectorAll('.active-card:not(.done)').length === 0) setTimeout(() => this.renderActiveList(), 400);
				};
				list.appendChild(card);
			});
		},

		showPanel(skipProtect) {
			this.ensureShadow();
			if (!this.shadow.getElementById('panel')) this.buildPanelSkeleton();
			this.shadow.getElementById('block-ta').value = App.getUserBlocks().join('\n');
			this.shadow.getElementById('allow-ta').value = App.getUserAllows().join('\n');
			this.shadow.getElementById('remove-ta').value = App.getUserRemoves().join('\n');
			this.renderActiveList();
			this.shadow.getElementById('mask').style.display = 'block';
			this.shadow.getElementById('panel').style.display = 'block';
			if (!skipProtect) Protect.enable();
		},
		hidePanel(skipProtect) {
			if (!this.shadow) return;
			const mask = this.shadow.getElementById('mask');
			const panel = this.shadow.getElementById('panel');
			const presetModal = this.shadow.getElementById('preset-modal');
			if (mask) mask.style.display = 'none';
			if (panel) panel.style.display = 'none';
			if (presetModal) presetModal.classList.remove('show');
			if (!skipProtect) Protect.disable();
		},

		initFloatBtn() {
			this.ensureShadow();
			this.buildPanelSkeleton();
			const fab = this.shadow.getElementById('fab');
			let idleTimer;
			const resetIdle = () => {
				fab.classList.remove('idle');
				clearTimeout(idleTimer);
				idleTimer = setTimeout(() => {
					const panel = this.shadow.getElementById('panel');
					if (!panel || panel.style.display !== 'block') fab.classList.add('idle');
				}, CONFIG.IDLE_TIME);
			};
			let isDragging = false, startY, startTop, moved = false;
			fab.ontouchstart = (e) => {
				isDragging = true; moved = false;
				startY = e.touches[0].clientY;
				startTop = fab.offsetTop;
				fab.style.transition = 'none';
				resetIdle();
			};
			window.addEventListener('touchmove', (e) => {
				if (!isDragging) return;
				moved = Math.abs(e.touches[0].clientY - startY) > 5;
				fab.style.top = (startTop + e.touches[0].clientY - startY) + 'px';
			}, { passive: false });
			window.addEventListener('touchend', () => {
				if (!isDragging) return;
				isDragging = false;
				fab.style.transition = 'all 0.4s cubic-bezier(0.2, 0.8, 0.2, 1)';
				fab.style.top = Math.max(50, Math.min(window.innerHeight - 50, fab.offsetTop)) + 'px';
				resetIdle();
			});
			fab.onclick = (e) => { if (moved) return; e.stopPropagation(); this.showPanel(); resetIdle(); };
			fab.onmouseenter = () => fab.classList.remove('idle');
			fab.onmouseleave = resetIdle;
			resetIdle();
		}
	};

	function autoInitAndHide() {
		const host = UI.container;
		if (!host || !UI.shadow) return;
		const origHostVisibility = host.style.visibility;
		const panel = UI.shadow.getElementById('panel');
		const origPanelVisibility = panel ? panel.style.visibility : '';
		host.style.setProperty('visibility', 'hidden', 'important');
		if (panel) panel.style.setProperty('visibility', 'hidden', 'important');
		try { UI.showPanel(true); UI.hidePanel(true); }
		finally {
			host.style.visibility = origHostVisibility;
			if (panel) panel.style.visibility = origPanelVisibility;
		}
	}

	const App = {
		_removeObserver: null, _removeFrame: 0, _pendingRemoves: [],

		getUserBlocks()  { return Store.get('userBlocks', {})[location.hostname]  || []; },
		getUserAllows()  { return Store.get('userAllows', {})[location.hostname]  || []; },
		getUserRemoves() { return Store.get('userRemoves', {})[location.hostname] || []; },
		setUserBlocks(arr)  { const all = Store.get('userBlocks', {});  all[location.hostname] = arr; Store.set('userBlocks', all); },
		setUserAllows(arr)  { const all = Store.get('userAllows', {});  all[location.hostname] = arr; Store.set('userAllows', all); },
		setUserRemoves(arr) { const all = Store.get('userRemoves', {}); all[location.hostname] = arr; Store.set('userRemoves', all); },

		addAllow(selector) {
			const allows = this.getUserAllows();
			const line = location.hostname + '#@#' + selector;
			const normalized = allows.map(l => l.trim());
			if (normalized.indexOf(line) !== -1 || normalized.indexOf(selector) !== -1) return;
			allows.push(line);
			this.setUserAllows(allows);
			this.applyRules();
			const ta = UI.shadow && UI.shadow.getElementById('allow-ta');
			if (ta) ta.value = allows.join('\n');
		},

		removeRule(selector) {
			const removes = this.getUserRemoves();
			if (removes.indexOf(selector) === -1) {
				removes.push(selector);
				this.setUserRemoves(removes);
				const ta = UI.shadow && UI.shadow.getElementById('remove-ta');
				if (ta) ta.value = removes.join('\n');
			}
			this.applyRemovals();
		},

		// 移除规则：一次性匹配 + MutationObserver + rAF 合批，避免每帧全文档扫
		applyRemovals() {
			const lines = this.getUserRemoves();
			// 收集当前页面上真正生效的放行选择器（host 不匹配的会在 parseCssRule 中被过滤）
			const allowSet = new Set();
			for (const line of this.getUserAllows()) {
				const r = parseCssRule(line, 'allow');
				if (r && r.type === 'allow') allowSet.add(r.selector);
			}
			// 支持 CSS 与 Adblock 语法混用
			const valid = [];
			for (const line of lines) {
				const r = parseCssRule(line, 'block');
				if (!r || r.type !== 'block') continue;
				if (allowSet.has(r.selector)) continue;
				try { document.querySelectorAll(r.selector); valid.push(r.selector); } catch (e) {}
			}
			if (this._removeObserver) { this._removeObserver.disconnect(); this._removeObserver = null; }
			if (this._removeFrame) { cancelAnimationFrame(this._removeFrame); this._removeFrame = 0; }
			this._pendingRemoves = [];
			if (valid.length === 0) return;
			const combined = valid.join(',');
			try {
				const nodes = document.querySelectorAll(combined);
				nodes.forEach(el => { if (el.parentNode) el.parentNode.removeChild(el); });
			} catch (e) {}
			if (!document.documentElement) return;
			const self = this;
			this._removeObserver = new MutationObserver(function (mutations) {
				for (const m of mutations) {
					if (m.type !== 'childList') continue;
					for (const node of m.addedNodes) {
						if (node.nodeType !== 1) continue;
						self._pendingRemoves.push(node);
					}
				}
				if (self._removeFrame) return;
				self._removeFrame = requestAnimationFrame(function () {
					self._removeFrame = 0;
					const pending = self._pendingRemoves;
					self._pendingRemoves = [];
					for (const node of pending) {
						if (!node.parentNode) continue;
						try {
							if (node.matches && node.matches(combined)) { node.parentNode.removeChild(node); continue; }
							if (node.querySelectorAll) {
								const hit = node.querySelectorAll(combined);
								for (let i = 0; i < hit.length; i++) {
									const el = hit[i];
									if (el.parentNode) el.parentNode.removeChild(el);
								}
							}
						} catch (e) {}
					}
				});
			});
			this._removeObserver.observe(document.documentElement, { childList: true, subtree: true });
		},

		applyRules() {
			const parts = [];
			const addRules = (lines, defaultType) => {
				for (const line of lines) {
					const r = parseCssRule(line, defaultType);
					if (!r) continue;
					parts.push(r.selector + (r.type === 'block' ? CONFIG.HIDE_DECL : CONFIG.SHOW_DECL));
				}
			};
			addRules(this.getUserBlocks(), 'block');
			addRules(this.getUserAllows(), 'allow');
			let style = document.getElementById(CONFIG.MANAGED_STYLE_ID);
			if (!style) {
				style = document.createElement('style');
				style.id = CONFIG.MANAGED_STYLE_ID;
				(document.head || document.documentElement).appendChild(style);
			}
			style.textContent = parts.join('\n');
		},

		getActiveCssRules() {
			const blocks = [], allows = [];
			const collect = (lines, defaultType) => {
				for (const line of lines) {
					const r = parseCssRule(line, defaultType);
					if (!r) continue;
					(r.type === 'block' ? blocks : allows).push(r.selector);
				}
			};
			collect(this.getUserBlocks(), 'block');
			collect(this.getUserAllows(), 'allow');
			const seen = new Set();
			const all = [];
			const push = s => { if (!seen.has(s)) { seen.add(s); all.push(s); } };
			blocks.forEach(push);
			SELECTORS.forEach(push);
			const allowSet = new Set(allows);
			const effective = all.filter(s => !allowSet.has(s));
			const result = [];
			effective.forEach(selector => {
				try {
					const n = document.querySelectorAll(selector).length;
					if (n > 0) result.push({ selector, count: n });
				} catch (e) {}
			});
			result.sort((a, b) => b.count - a.count);
			return result;
		},

		init() {
			this.applyRules();
			this.applyRemovals();
			if (Store.get('floatEnabled', true)) UI.initFloatBtn();
			autoInitAndHide();
		}
	};

	if (document.readyState === 'loading') {
		document.addEventListener('DOMContentLoaded', function () {
			injectManagedCss();
			setTimeout(function () { App.init(); }, 0);
		});
	} else {
		injectManagedCss();
		setTimeout(function () { App.init(); }, 0);
	}
})();
