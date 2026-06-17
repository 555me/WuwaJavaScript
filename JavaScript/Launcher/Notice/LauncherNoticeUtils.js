"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LauncherNoticeUtils = void 0;
const ue_1 = require("ue"),
    BaseConfigController_1 = require("../BaseConfig/BaseConfigController"),
    BaseDefine_1 = require("../BaseConfig/BaseDefine"),
    LauncherSdk_1 = require("../HotPatchKuroSdk/LauncherSdk"),
    CloudGameManagerLauncher_1 = require("../Platform/CloudGameManagerLauncher"),
    Platform_1 = require("../Platform/Platform"),
    PlatformSdkManagerNew_1 = require("../Platform/PlatformSdk/PlatformSdkManagerNew"),
    LauncherLanguageLib_1 = require("../Util/LauncherLanguageLib"),
    LauncherLog_1 = require("../Util/LauncherLog"),
    LauncherNoticeDefine_1 = require("./LauncherNoticeDefine");
class LauncherNoticeUtils {
    static OpenNotice(e) {
        LauncherNoticeDefine_1.ENABLE_NOTICE_AUTO_OPEN ? Platform_1.Platform.IsCloudGame() &&
            CloudGameManagerLauncher_1.CloudGameManagerLauncher.IsPreLaunch || Platform_1.Platform
        .IsXboxPlatform() || Platform_1.Platform.IsPs5Platform() || this.HasNoticeAutoOpened || (e && LauncherLog_1
                .LauncherLog.Info("热更公告日志: " + e), this.dw1(), this.HasNoticeAutoOpened = !0) : LauncherLog_1
            .LauncherLog.Info("公告自动弹出开关未开启")
    }
    static CloseNotice(e) {
        LauncherSdk_1.LauncherSdk.Get()
            .CloseWebView(e)
    }
    static OpenNoticeByUser() {
        this.dw1()
    }
    static CheckGrayBoxHit() {
        var e;
        return !LauncherNoticeDefine_1.USE_NOTICE_GRAY_BOX || "Android" !== this.z3l() || (e = this.M11(),
            BaseConfigController_1.BaseConfigController.CheckGrayBoxHitByDeviceId(LauncherNoticeDefine_1
                .NOTICE_GRAY_BOX_NAME, e))
    }
    static dw1() {
        var e;
        this.CheckGrayBoxHit() && (e = this.GetNoticeUrl(), this.v11() ? (LauncherLog_1.LauncherLog.Info(
                "热更阶段打开公告 - sdk旧", ["Url", e]), this.y11(e)) : PlatformSdkManagerNew_1.PlatformSdkManagerNew
            .IsSdkOn ? (LauncherLog_1.LauncherLog.Info("热更阶段打开公告 - sdk新", ["Url", e]), PlatformSdkManagerNew_1
                .PlatformSdkManagerNew.GetPlatformSdk()
                .OpenWebView(e)) : (LauncherLog_1.LauncherLog.Info("热更阶段打开公告 - 无sdk", ["Url", e]),
                PlatformSdkManagerNew_1.PlatformSdkManagerNew.GetPlatformSdk()
                .OpenExternalUrl(e)))
    }
    static y11(e) {
        var r = LauncherSdk_1.LauncherSdk.Get();
        r.SetFont(), r.OpenUrl("", e, !0, !0, !0)
    }
    static GetNoticeUrl() {
        var e = this.Y3l(),
            r = this.S11(),
            t = LauncherLanguageLib_1.LauncherLanguageLib.GetPackageLanguage() ?? "",
            a = this.M11(),
            i = LauncherNoticeDefine_1.PRE_LOGIN_ROLE_ID,
            n = this.KZs() ? "global" : "cn",
            o = this.E11(),
            c = this.I11(),
            _ = this.z3l();
        return e +
            `?server_id=${r}&role_id=${i}&user_id=${LauncherNoticeDefine_1.PRE_LOGIN_USER_ID}&game_id=${o}&svr_area=${n}&did=${a}&channel=${c}&platform=${_}&lang=` +
            t
    }
    static v11() {
        return !PlatformSdkManagerNew_1.PlatformSdkManagerNew.IsSdkOn && ue_1.KuroStaticLibrary.IsModuleLoaded(
                "KuroSDK") && BaseConfigController_1.BaseConfigController.GetPublicValue("UseSDK") === BaseDefine_1
            .USESDK
    }
    static KZs() {
        return "CN" !== BaseConfigController_1.BaseConfigController.GetPublicValue("SdkArea")
    }
    static T11() {
        return this.KZs() ? LauncherNoticeDefine_1.SERVER_ID_GLOBAL : LauncherNoticeDefine_1.SERVER_ID_CN
    }
    static S11() {
        var e = BaseConfigController_1.BaseConfigController.GetCdnReturnConfigInfo()
            ?.LoginServers;
        return e && 0 !== e.length ? e[0].id ?? this.T11() : this.T11()
    }
    static E11() {
        return this.KZs() ? "G153" : "G152"
    }
    static Y3l() {
        return this.KZs() ? LauncherNoticeDefine_1.NOTICE_PRE_URL_GLOBAL : LauncherNoticeDefine_1.NOTICE_PRE_URL_CN
    }
    static M11() {
        return PlatformSdkManagerNew_1.PlatformSdkManagerNew.IsSdkOn ? PlatformSdkManagerNew_1.PlatformSdkManagerNew
            .GetPlatformSdk()
            .GetDeviceId() : this.v11() ? ue_1.KuroSDKManager.GetBasicInfo()
            .DeviceId ?? "" : ""
    }
    static I11() {
        return PlatformSdkManagerNew_1.PlatformSdkManagerNew.IsSdkOn ? PlatformSdkManagerNew_1.PlatformSdkManagerNew
            .GetPlatformSdk()
            .GetChannelId() : this.v11() ? LauncherSdk_1.LauncherSdk.Get()
            .GetChannelId() : ""
    }
    static z3l() {
        return Platform_1.Platform.IsAndroidPlatform() ? "Android" : Platform_1.Platform.IsIOSPlatform() ? "iOS" :
            Platform_1.Platform.IsMacPlatform() ? "Mac" : Platform_1.Platform.IsPs5Platform() ? "PS5" : "PC"
    }
}(exports.LauncherNoticeUtils = LauncherNoticeUtils)
.HasNoticeAutoOpened = !1, LauncherNoticeUtils.NoticeOpenDownloadSizeThreshold = LauncherNoticeDefine_1
    .NOTICE_AUTO_OPEN_DOWNLOAD_SIZE_THRESHOLD;
//# sourceMappingURL=LauncherNoticeUtils.js.map
