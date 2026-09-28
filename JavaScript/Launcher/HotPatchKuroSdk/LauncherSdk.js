"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LauncherSdkBase = exports.LauncherSdk = exports.canUseSdk = void 0;
const cpp_1 = require("cpp");
ue_1 = require("ue");
UE = require("ue");
BaseConfigController_1 = require("../BaseConfig/BaseConfigController");
BaseDefine_1 = require("../BaseConfig/BaseDefine");
Platform_1 = require("../Platform/Platform");
PlatformSdkConfig_1 = require("../Platform/PlatformSdk/PlatformSdkConfig");
PlatformSdkManagerNew_1 = require("../Platform/PlatformSdk/PlatformSdkManagerNew");
LauncherLanguageLib_1 = require("../Util/LauncherLanguageLib");
LauncherLog_1 = require("../Util/LauncherLog");
LAGUSANSBOLD = "LaguSansBold.otf";
MOTOYTA = "MotoyaAporoStdW5.otf";
SUITEBOLD = "SUITE-Bold.otf";
H7GBKHEAVY = "H7GBKHeavy.TTF";
KANIT = "Kanit-Medium.ttf";
class GameWindowStateData
{
    constructor()
    {
        this.status = void 0
    }
}
const canUseSdk = () => !PlatformSdkManagerNew_1.PlatformSdkManagerNew.IsSdkOn && ue_1.KuroStaticLibrary.IsModuleLoaded("KuroSDK") && BaseConfigController_1.BaseConfigController.GetPublicValue("UseSDK") === BaseDefine_1.USESDK;
exports.canUseSdk = canUseSdk;
class LauncherSdk
{
    static Get()
    {
        return LauncherSdk.Sff || ((0, exports.canUseSdk)() ? Platform_1.Platform.IsAndroidPlatform() ? LauncherSdk.Sff = new LauncherSdkAndroid : Platform_1.Platform.IsOpenHarmonyPlatform() ? LauncherSdk.Sff = new LauncherSdkOpenHarmony : Platform_1.Platform.IsIOSPlatform() ? LauncherSdk.Sff = new LauncherSdkIos : Platform_1.Platform.IsWindowsOnlyPlatform() ? "Android" === Platform_1.Platform.CloudGamePlatform || "IOS" === Platform_1.Platform.CloudGamePlatform || "Mac" === Platform_1.Platform.CloudGamePlatform || "Windows" === Platform_1.Platform.CloudGamePlatform ? LauncherSdk.Sff = new LauncherSdkCloud : LauncherSdk.Sff = new(this.IsGlobalSdk() ? LauncherSdkWindowsGlobal : LauncherSdkWindows) : Platform_1.Platform.IsMacPlatform() ? LauncherSdk.Sff = new LauncherSdkMac : Platform_1.Platform.IsXboxPlatform() && (LauncherSdk.Sff = new LauncherSdkXboxGlobal) : LauncherSdk.Sff = new LauncherSdkBase, LauncherSdk.Sff) || (LauncherLog_1.LauncherLog.Error("LauncherSdkInstance is undefined"); LauncherSdk.Sff = new LauncherSdkBase), LauncherSdk.Sff
    }
    static Init()
    {
        LauncherSdk.Get().Init()
    }
    static IsGlobalSdk()
    {
        return "CN" !== BaseConfigController_1.BaseConfigController.GetPublicValue("SdkArea") || PlatformSdkManagerNew_1.PlatformSdkManagerNew.IsSdkOn && PlatformSdkConfig_1.PlatformSdkConfig.IsGlobal
    }
}(exports.LauncherSdk = LauncherSdk).Sff = void 0;
class LauncherSdkBase
{
    constructor()
    {
        this.eAf = !1;
        this.CacheLoginData = void 0;
        this.Mff = void 0;
        this.LauncherTraceId = "";
        this.ifGlobalSdk = !1
    }
    Init()
    {
        LauncherLog_1.LauncherLog.Info("LauncherSdkBase Init"), (0, exports.canUseSdk)() && (this.Eff(); this.tAf(); this.g7f(); this.k_g(); this.$pg());
        this.ifGlobalSdk = LauncherSdk.IsGlobalSdk()
    }
    umr()
    {
        var e = UE.BlueprintPathsLibrary.ProjectContentDir() + "/Aki/Cursor/CursorNor.png";
        this.SetCursor(e)
    }
    GetSdkFocusState()
    {
        return this.eAf
    }
    tAf()
    {
        ue_1.KuroSDKManager.Get().GameStateChangeCallBack.Clear(), ue_1.KuroSDKManager.Get().GameStateChangeCallBack.Add(e =>
        {
            let r = "0" === this.bdy(e) ? !0 : !1;
            this.eAf = r, LauncherLog_1.LauncherLog.Info("LauncherSdkBase BindSdkFocusCallback", ["sdkGetFocus", r])
        })
    }
    bdy(e)
    {
        if (e)
        {
            if (e.startsWith("{") || e.startsWith("[")) try
            {
                return JSON.parse(e)?.status
            }
            catch
            {
                return void LauncherLog_1.LauncherLog.Warn("GameWindowState JSON解析失败", ["result", e])
            }
            for (const t of e.split(","))
            {
                var r = t.split("=");
                if (2 === r.length && "status" === r[0]) return r[1]
            }
        }
    }
    g7f()
    {
        ue_1.KuroSDKManager.Get().ExitDelegate.Clear(), ue_1.KuroSDKManager.Get().ExitDelegate.Add(() =>
        {
            LauncherLog_1.LauncherLog.Info("LauncherSdkBase BindSdkExitCallback"), cpp_1.KuroApplication.ExitWithReason(!1, "SDK")
        })
    }
    $pg()
    {
        ue_1.KuroSDKManager.Get().KickDelegate.Clear(), ue_1.KuroSDKManager.Get().KickDelegate.Add(() =>
        {
            LauncherLog_1.LauncherLog.Info("LauncherSdkBase BindSdkKickCallback");
            this.ClearCacheLoginData()
        })
    }
    k_g()
    {
        ue_1.KuroSDKManager.Get().LogoutDelegate.Clear(), ue_1.KuroSDKManager.Get().LogoutDelegate.Add(() =>
        {
            LauncherLog_1.LauncherLog.Info("LauncherSdkBase BindSdkLogoutCallback");
            this.ClearCacheLoginData()
        })
    }
    Eff()
    {
        ue_1.KuroSDKManager.Get().LoginDelegate.Clear(), ue_1.KuroSDKManager.Get().LoginDelegate.Add(e =>
        {
            e && (LauncherLog_1.LauncherLog.Info("收到登录回调", ["state", e.LoginCode], ["name", e.UserName], ["uid", e.Uid]); this.CacheLoginData = e; this.Mff?.(e))
        })
    }
    Login(e)
    {
        this.umr();
        this.LauncherTraceId = UE.KismetGuidLibrary.NewGuid().ToString();
        this.Mff = e, (0, exports.canUseSdk)() && (this.SetFont(), ue_1.KuroSDKManager.KuroSDKEvent(0, ""))
    }
    SetCursor(e)
    {
        ue_1.KuroSDKManager.SetCursor(e)
    }
    Logout()
    {
        (0, exports.canUseSdk)() && (LauncherLog_1.LauncherLog.Info("HotFixView SDKLogOut"); this.ClearCacheLoginData(), ue_1.KuroSDKManager.KuroSDKEvent(6, ""))
    }
    ClearCacheLoginData()
    {
        LauncherLog_1.LauncherLog.Info("LauncherSdkBase ClearCacheLoginData");
        this.CacheLoginData = void 0
    }
    GetChannelId()
    {
        return ""
    }
    OpenUrl(e, r, t, a, n; o = 0)
    {
        (0, exports.canUseSdk)() && (e = this.GetSdkOpenUrlWndInfo(e, r), ue_1.KuroSDKManager.KuroSDKEvent(9, e ?? ""))
    }
    GetPlatformFontStr()
    {
        return ""
    }
    SetFont()
    {
        var e;
        (0, exports.canUseSdk)() && "" !== (e = this.GetPlatformFontStr()) && (LauncherLog_1.LauncherLog.Info("LauncherSdkBase SetFont", ["fontStr", e]), ue_1.KuroSDKManager.SetFont(e))
    }
    JUu()
    {
        switch (LauncherLanguageLib_1.LauncherLanguageLib.GetPackageLanguage() ?? "")
        {
            case "en":
                return LAGUSANSBOLD;
            case "ja":
                return MOTOYTA;
            case "ko":
                return SUITEBOLD;
            case "ru":
            case "de":
            case "es":
            case "pt":
            case "id":
            case "fr":
            case "vi":
                return LAGUSANSBOLD;
            case "th":
                return KANIT;
            default:
                return H7GBKHEAVY
        }
    }
    GetCurrentFontName()
    {
        switch (this.JUu())
        {
            case LAGUSANSBOLD:
                return "Lagu Sans";
            case H7GBKHEAVY:
                return "文鼎方新书H7GBK_H";
            case MOTOYTA:
                return "Motoya Aporo Std W5";
            case SUITEBOLD:
                return "SUITE";
            case KANIT:
                return "Kanit Medium";
            default:
                return "文鼎方新书H7GBK_H"
        }
    }
    GetDeviceFontAsset()
    {
        var e = this.JUu();
        return this.RJs(e)
    }
    RJs(e)
    {
        return Platform_1.Platform.IsIOSPlatform() || Platform_1.Platform.IsMacPlatform() ? e === LAGUSANSBOLD ? "LaguSans-Bold.otf" : e === H7GBKHEAVY ? "ARFangXinShuH7GBK-Heavy.TTF" : e === MOTOYTA ? "MotoyaAporoStd-W5.otf" : e === SUITEBOLD ? "SUITE-Bold.otf" : e === KANIT ? "Kanit-Medium.ttf" : e : e
    }
    CloseWebView(e)
    {
        LauncherLog_1.LauncherLog.Info("LauncherSdkBase CloseWebView", ["reason", e]), PlatformSdkManagerNew_1.PlatformSdkManagerNew.IsSdkOn ? PlatformSdkManagerNew_1.PlatformSdkManagerNew.GetPlatformSdk().CloseWebView() : (0, exports.canUseSdk)() && ue_1.KuroSDKManager.CloseWebView("Default")
    }
    GetSdkOpenUrlWndInfo(e, r)
    {
        return JSON.stringify(
        {
            title: e,
            url: r
        })
    }
    IsValidJsonStr(e)
    {
        try
        {
            return JSON.parse(e), !0
        }
        catch
        {
            return LauncherLog_1.LauncherLog.Warn("待解析的字符串不合法", ["", e]), !1
        }
    }
    ReportChannelEvent(e)
    {
        (0, exports.canUseSdk)() && ue_1.KuroSDKManager.UpdateChannelEvent(JSON.stringify(e))
    }
    ReportMarketingEvent(e)
    {
        (0, exports.canUseSdk)() && ue_1.KuroSDKManager.LogMarketingEvent(e.GetReportString())
    }
    AdditionReportForSdk(e, r)
    {
        Platform_1.Platform.IsMacPlatform() || (this.ReportChannelEvent(e); this.ifGlobalSdk && this.ReportMarketingEvent(r))
    }
}
class LauncherSdkCloud extends(exports.LauncherSdkBase = LauncherSdkBase)
{
    OpenUrl(e, r, t, a, n; o = "Default")
    {
        e = JSON.stringify(
        {
            title: e,
            url: r,
            transparent: a,
            webAccelerated: n,
            isLandscape: t,
            identifier: o
        });
        ue_1.KuroCloudGameWrapper.SendDataToPipeBinaryWithKey("OpenWebView", e)
    }
}
class LauncherSdkAndroid extends LauncherSdkBase
{
    OpenUrl(e, r, t, a, n; o = "Default")
    {
        var s = JSON.stringify(
        {
            title: e,
            url: r,
            transparent: a,
            webAccelerated: n,
            isLandscape: t,
            identifier: o,
            refreshButtonShowed: !0,
            transparentCloseButtonAlwaysShowed: !1,
            showInDialog: !0
        });
        ue_1.KuroSDKManager.OpenWebView(r, e, t, a, n, o, s)
    }
    GetPlatformFontStr()
    {
        var e = this.GetDeviceFontAsset();
        return JSON.stringify(
        {
            fontType: "1",
            fontPath: e
        })
    }
    GetChannelId()
    {
        for (const r of ue_1.KuroSDKManager.GetSdkParams("").split(","))
        {
            var e = r.split("=");
            if (2 === e.length && "channelId" === e[0]) return e[1]
        }
        return ""
    }
}
class LauncherSdkOpenHarmony extends LauncherSdkBase
{
    CloseWebView(e)
    {
        PlatformSdkManagerNew_1.PlatformSdkManagerNew.IsSdkOn ? super.CloseWebView(e) : (LauncherLog_1.LauncherLog.Info("LauncherSdkOpenHarmony CloseWebView", ["reason", e]), (0, exports.canUseSdk)() && (e = JSON.stringify(
        {
            identifier: "Default"
        }), ue_1.KuroSDKManager.CloseWebView(e)))
    }
    OpenUrl(e, r, t, a, n; o = "Default")
    {
        var s = JSON.stringify(
        {
            title: e,
            url: r,
            transparent: a,
            webAccelerated: n,
            isLandscape: t,
            identifier: o,
            refreshButtonShowed: !0,
            transparentCloseButtonAlwaysShowed: !1,
            showInDialog: !0
        });
        ue_1.KuroSDKManager.OpenWebView(r, e, t, a, n, o, s)
    }
    GetPlatformFontStr()
    {
        var e = "Font/" + this.GetDeviceFontAsset();
        r = this.GetCurrentFontName();
        return JSON.stringify(
        {
            fontName: r,
            fontPath: e
        })
    }
    GetChannelId()
    {
        var e = ue_1.KuroSDKManager.GetSdkParams("");
        return this.IsValidJsonStr(e) ? JSON.parse(e)?.channelId ?? "" : ""
    }
}
class LauncherSdkIos extends LauncherSdkBase
{
    OpenUrl(e, r, t, a, n; o = "Default")
    {
        ue_1.KuroSDKManager.OpenWebView(e, r, t, a, n, o, "")
    }
    GetPlatformFontStr()
    {
        return this.GetDeviceFontAsset()
    }
    GetChannelId()
    {
        var e;
        if (this.ifGlobalSdk) return e = ue_1.KuroSDKManager.GetSdkParams("");
        this.IsValidJsonStr(e) ? JSON.parse(e)?.channelId ?? "" : "";
        for (const t of ue_1.KuroSDKManager.GetSdkParams("").split(","))
        {
            var r = t.split("=");
            if (2 === r.length && "channelId" === r[0]) return r[1]
        }
        return ""
    }
}
class LauncherSdkMac extends LauncherSdkBase
{
    OpenUrl(e, r, t, a, n; o = "Default")
    {
        ue_1.KuroSDKManager.OpenWebView(e, r, t, a, n, o, "")
    }
    GetPlatformFontStr()
    {
        return this.GetDeviceFontAsset()
    }
    GetChannelId()
    {
        var e;
        if (this.ifGlobalSdk) return e = ue_1.KuroSDKManager.GetSdkParams("");
        this.IsValidJsonStr(e) ? JSON.parse(e)?.channelId ?? "" : "";
        for (const t of ue_1.KuroSDKManager.GetSdkParams("").split(","))
        {
            var r = t.split("=");
            if (2 === r.length && "channelId" === r[0]) return r[1]
        }
        return ""
    }
}
class LauncherSdkWindows extends LauncherSdkBase
{
    OpenUrl(e, r, t, a, n; o = "Default")
    {
        var s = JSON.stringify(
        {
            title: e,
            url: r,
            transparent: a,
            webAccelerated: n,
            innerbrowser: !0,
            identifier: o
        });
        ue_1.KuroSDKManager.OpenWebView(r, e, t, a, n, o, s)
    }
    GetPlatformFontStr()
    {
        var e = this.GetCurrentFontName();
        r = this.GetDeviceFontAsset();
        r = UE.BlueprintPathsLibrary.RootDir() + "Client/Binaries/Win64/ThirdParty/KrPcSdk_Mainland/" + r;
        return JSON.stringify(
        {
            name: e,
            path: r
        })
    }
    GetChannelId()
    {
        return ue_1.KuroSDKManager.GetSdkParams("channel_id")
    }
}
class LauncherSdkWindowsGlobal extends LauncherSdkBase
{
    OpenUrl(e, r, t, a, n; o = "Default")
    {
        let s = !1;
        var u = {
            title: e,
            url: r,
            transparent: a,
            titleBar: s = a ? !0 : s,
            webAccelerated: n,
            identifier: o,
            innerbrowser: !0
        };
        u = JSON.stringify(u);
        ue_1.KuroSDKManager.OpenWebView(r, e, t, a, n, o, u)
    }
    GetPlatformFontStr()
    {
        var e = this.GetCurrentFontName();
        r = this.GetDeviceFontAsset();
        r = UE.BlueprintPathsLibrary.RootDir() + "Client/Binaries/Win64/ThirdParty/KrPcSdk_Global/" + r;
        return JSON.stringify(
        {
            name: e,
            path: r
        })
    }
    GetChannelId()
    {
        return ue_1.KuroSDKManager.GetSdkParams("channel_id")
    }
}
class LauncherSdkXboxGlobal extends LauncherSdkBase
{
    OpenUrl(e, r, t, a, n; o = "Default")
    {
        let s = !1;
        var u = {
            title: e,
            url: r,
            transparent: a,
            titleBar: s = a ? !0 : s,
            webAccelerated: n,
            identifier: o,
            innerbrowser: !0
        };
        u = JSON.stringify(u);
        ue_1.KuroSDKManager.OpenWebView(r, e, t, a, n, o, u)
    }
    GetPlatformFontStr()
    {
        var e = this.GetCurrentFontName();
        let r = this.GetDeviceFontAsset();
        e = {
            name: e,
            path: r = Platform_1.Platform.IsWinGDKPlatform() ? UE.BlueprintPathsLibrary.RootDir() + "Client/Binaries/WinGDK/ThirdParty/KrXboxPcSdk_Global/" + r : UE.BlueprintPathsLibrary.RootDir() + "Client/Binaries/XSX/ThirdParty/KrXsxSdk_Global/" + r
        };
        return JSON.stringify(e)
    }
    GetChannelId()
    {
        return ue_1.KuroSDKManager.GetSdkParams("channel_id")
    }
}
//# sourceMappingURL=LauncherSdk.js.map
