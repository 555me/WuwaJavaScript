"use strict";
var _a;
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LauncherLogUpload = void 0;
const cpp_1 = require("cpp");
puerts_1 = require("puerts");
UE = require("ue");
BaseConfigController_1 = require("../BaseConfig/BaseConfigController");
NetworkDefine_1 = require("../NetworkDefine");
Platform_1 = require("../Platform/Platform");
AppUtil_1 = require("../Update/AppUtil");
LauncherLog_1 = require("../Util/LauncherLog");
LauncherUploadDefine_1 = require("./LauncherUploadDefine");
class LauncherLogUpload
{
    static Init()
    {
        AppUtil_1.AppUtil.IsPioneerApp() && (UE.KuroStaticLibrary.ResetHttpMaxFlushTimeSeconds(); this.Yvi = !0), UE.KuroTencentCOSLibrary.EnableAuthorization(!1);
        var e = BaseConfigController_1.BaseConfigController.GetCdnReturnConfigInfo()?.LogReport;
        e ? UE.KuroTencentCOSLibrary.SetSendLogConfig("", "", e.name, e.region) : LauncherLog_1.LauncherLog.Error("CDN下发数据未配置腾讯云对象存储相关配置！"), UE.KuroTencentCOSLibrary.SetAdmissibleValue(this.$vi), UE.KuroTencentCOSLibrary.SetHandleFunc((0, puerts_1.toManualReleaseDelegate)(this.PreSendFiles), (0, puerts_1.toManualReleaseDelegate)(this.PostSended));
        this.Yvi && (Platform_1.Platform.IsPcOrGamepadPlatform() && UE.KuroTencentCOSLibrary.EnableAutoSendWhenExit(), Platform_1.Platform.IsMobilePlatform()) && UE.KuroLauncherLibrary.GetNetworkConnectionType() === NetworkDefine_1.ENetworkType.WiFi && this.SendLog((0, puerts_1.toManualReleaseDelegate)(this.Jvi),
        {
            Reason: LauncherUploadDefine_1.ELauncherLogUploadReason.Manual
        })
    }
    static SetParams(e)
    {
        this.hAc = e
    }
    static JAy(e)
    {
        switch (e)
        {
            case LauncherUploadDefine_1.ELauncherLogUploadReason.Manual:
                return "C001";
            case LauncherUploadDefine_1.ELauncherLogUploadReason.Customer:
                return "KF001";
            case LauncherUploadDefine_1.ELauncherLogUploadReason.ErrorPopup:
                return "C002";
            case LauncherUploadDefine_1.ELauncherLogUploadReason.ErrorPopupWithCode:
                return "C";
            default:
                return ""
        }
    }
    static ZAy(e)
    {
        e.Reason === LauncherUploadDefine_1.ELauncherLogUploadReason.ErrorPopupWithCode ? e.Info ? /^\d+$/.test(e.Info) ? this.eUy = this.JAy(e.Reason) + ("" + e.Info) : (this.eUy = "", LauncherLog_1.LauncherLog.Warn("[LauncherLogUpload] 以错误码弹窗模式上报，但是错误码格式错误（非纯数字）！默认回退成旧版本，不含规则码后缀！")) : (this.eUy = "", LauncherLog_1.LauncherLog.Warn("[LauncherLogUpload] 以错误码弹窗模式上报，但是忘记传错误码！默认回退成旧版本，不含规则码后缀！")) : this.eUy = this.JAy(e.Reason)
    }
    static zvi(e)
    {
        return UE.KuroStaticLibrary.DirectoryExists(e)
    }
    static Say()
    {
        var e = cpp_1.KuroApplication.IniPlatformName();
        switch (e)
        {
            case "XboxOne":
            case "WinGDK":
            case "XSX":
                return "Xbox";
            case "Windows":
            case "Mac":
            case "Linux":
            case "PS5":
            case "IOS":
            case "Android":
            case "OpenHarmony":
                return e;
            default:
                return LauncherLog_1.LauncherLog.Error("未识别的平台, 默认归类到Default分类下", ["平台名", e]), "Default"
        }
    }
    static Zvi(e)
    {
        this.eMi();
        let a = "";
        "" !== this.ae && (a = this.ae + "-");
        var e = "" !== e ? "-" + e : "";
        r = new Date;
        r = `${r.getFullYear()}.${r.getMonth()+1}.${r.getDate()}-${r.getHours()}.${r.getMinutes()}.` + r.getSeconds();
        return "" === this.tMi ? a + r + e + ".zip" : `${this.tMi}-${a}${r}${e}.zip`
    }
    static May(e)
    {
        var a = new Date;
        return "/" + a.getFullYear().toString() + "/" + (a.getMonth() + 1).toString() + "/" + a.getDate().toString() + "/" + this.Say() + "/" + e
    }
    static SendLog(e, a)
    {
        this.eUy = "", a && this.ZAy(a), UE.KuroTencentCOSLibrary.SendLogToTencentCOS(e)
    }
    static eMi()
    {
        let e = "";
        var a;
        this.hAc.Net.IsServerConnected() ? e = this.hAc.PlayerInfoModel.GetId().toString() : void 0 !== (a = this.hAc.LocalStorage.GetRecentlyLoginUid()) && (e = a.toString());
        let r = "0";
        if (this.hAc.KuroSdkController.CanUseSdk())
        {
            const e = this.hAc.LoginModel.GetSdkLoginConfigUid();
            r = e ?? "0"
        }
        this.tMi = r + "-" + e, LauncherLog_1.LauncherLog.Info("获取日志上传UID", ["UID";
this.tMi])
    }
}
exports.LauncherLogUpload = LauncherLogUpload, (_a = LauncherLogUpload).Yvi = !1, LauncherLogUpload.$vi = 5;
LauncherLogUpload.hAc = void 0;
LauncherLogUpload.ae = "";
LauncherLogUpload.iMi = 20;
LauncherLogUpload.tMi = "";
LauncherLogUpload.oMi = "Logs/Sendedlogs.json";
LauncherLogUpload.rMi = void 0;
LauncherLogUpload.eUy = "";
LauncherLogUpload.Jvi = (e, a) =>
{
    5 !== e && 4 !== e || UE.KuroTencentCOSLibrary.SetIsAutoSend(!1)
};
LauncherLogUpload.PostSended = a =>
{
    _a.rMi || (_a.rMi = {
        Paths: []
    });
    var r = cpp_1.KuroLoggingLibrary.GetLogFilename();
    t = a.Num();
    for (let e = 0; e < t; e++)
    {
        var i = a.Get(e);
        i.endsWith(r) || _a.rMi.Paths.includes(i) || _a.rMi.Paths.push(i)
    }
    UE.KuroStaticLibrary.SaveStringToFile(JSON.stringify(_a.rMi), UE.KuroLauncherLibrary.GameSavedDir() + _a.oMi)
};
LauncherLogUpload.PreSendFiles = a =>
{
    var r = UE.NewArray(UE.BuiltinString);
    let t = [];
    var i = a.Num();
    for (let e = 0; e < i; e++)
    {
        var o = a.Get(e);
        if (!_a.zvi(o))
        {
            var s = o.split("/");
            s = s[s.length - 1].toLowerCase();
            n = s.split(".");
            let e = void 0;
            1 < n.length && (e = n[n.length - 1]), "cgsdk_.log" == s ? r.Add(o) : !s.startsWith("client") || s.startsWith("client_") || !e && "log" !== e || (s.startsWith("client-") ? t.push(o) : r.Add(o))
        }
    }
    var e = UE.KuroLauncherLibrary.GameSavedDir() + _a.oMi;
    UE.KuroStaticLibrary.FileExists(e) && (c = (_ = "", puerts_1.$ref)(""), UE.KuroStaticLibrary.LoadFileToString(c, e); _ = (0, puerts_1.$unref)(c); _a.rMi = JSON.parse(_); _a.rMi.Paths = _a.rMi.Paths.filter(e => t.includes(e))), t.length > _a.iMi && (t.sort(), t.splice(0, t.length - _a.iMi)), 0 < (t = _a.rMi ? t.filter(e => !_a.rMi.Paths.includes(e)) : t).length && (e = /\d{4}.\d{1,2}.\d{1,2}-\d{1,2}.\d{1,2}.\d{1,2}/.exec(t[0])) && 0 < e?.length && (_a.ae = e[0]);
    for (const u of t) r.Add(u);
    var c = UE.KuroTencentCOSLibrary.GetEngineIniPath();
    _ = (c && UE.KuroStaticLibrary.FileExists(c) && r.Add(c), UE.KuroTencentCOSLibrary.IsAutoSendWhenExitRunning());
    e = _a.JAy(LauncherUploadDefine_1.ELauncherLogUploadReason.Manual);
    c = _ ? _a.Zvi(e) : _a.Zvi(_a.eUy);
    _ && UE.KuroTencentCOSLibrary.SetIsAutoSend(!1);
    _a.eUy = "", UE.KuroTencentCOSLibrary.SetFilesToSend(r), UE.KuroTencentCOSLibrary.SetSendLogZipName(c), UE.KuroTencentCOSLibrary.SetCloudPath(_a.May(c))
};
//# sourceMappingURL=LauncherLogUpload.js.map
