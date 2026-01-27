"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SoPatchStatic = void 0;
const cpp_1 = require("cpp"),
    UE = require("ue"),
    BaseConfigController_1 = require("../BaseConfig/BaseConfigController"),
    BaseDefine_1 = require("../BaseConfig/BaseDefine"),
    UrlPrefixDownload_1 = require("../Download/UrlPrefixDownload"),
    UrlPrefixHttpRequest_1 = require("../Download/UrlPrefixHttpRequest"),
    HotPatchKuroSdk_1 = require("../HotPatchKuroSdk/HotPatchKuroSdk"),
    HotPatchLogReport_1 = require("../HotPatchLogReport"),
    LauncherLog_1 = require("../Util/LauncherLog"),
    LauncherSerialize_1 = require("../Util/LauncherSerialize"),
    ProcedureUtil_1 = require("../Util/ProcedureUtil"),
    SoPatchDefine_1 = require("./SoPatchDefine"),
    SoPatchWrapper_1 = require("./SoPatchWrapper");
class SoPatchStatic {
    static async tYd(o, e, c, r) {
        var i = void 0,
            h = new Array,
            t = cpp_1.KuroApplication.IsBuildShipping();
        for (const a of e) !t && a.startsWith("http://") || a.startsWith("https://") ? h.push(a) : LauncherLog_1.LauncherLog.Error("包内无效前缀", ["prefix", a]);
        if (h.length < 3) LauncherLog_1.LauncherLog.Error("获取远程基础配置失败，原因：应用内置cdn前缀有效数量少于3个！");
        else {
            e = new HotPatchLogReport_1.HotPatchLog;
            e.s_step_id = "so_request_cfg_start", HotPatchLogReport_1.HotPatchLogReport.Report(e), (0, ProcedureUtil_1.randomArray)(h);
            let t = void 0;
            var n = UE.KuroSPTools.GetSoVersionUpdateTime();
            let a = n;
            for (const P of h) {
                var S = "" + P + c + `/${r}/so-version.json`;
                if (200 !== (i = await (0, UrlPrefixHttpRequest_1.httpRequest)(S)).Code) LauncherLog_1.LauncherLog.Warn("从CDN获取so配置失败", ["reason", i.Result], ["errorCode", i.Code], ["http", S]);
                else if (void 0 !== i && void 0 !== i.Result && i.Result.trim()) try {
                    var s, l, _ = SoPatchDefine_1.SoPathConfig.Parse(o, i.Result);
                    _.UpdateTime < n ? (l = ((s = new HotPatchLogReport_1.HotPatchLog).s_step_id = "so_cfg_invalid", {
                        Url: S,
                        Value: _.UpdateTime,
                        Reason: ""
                    }), _.UpdateTime < 0 ? (LauncherLog_1.LauncherLog.Error("so配置时间字段非法", ["Url", S]), l.Reason = "UpdateTime field is invalid", s.s_step_result = LauncherSerialize_1.LauncherJson.Stringify(l), HotPatchLogReport_1.HotPatchLogReport.Report(s)) : (LauncherLog_1.LauncherLog.Error("cdn上so配置过时", ["cdn", _.UpdateTime], ["local", n]), l.Reason = "cdn is out date", s.s_step_result = LauncherSerialize_1.LauncherJson.Stringify(l), HotPatchLogReport_1.HotPatchLogReport.Report(s))) : (void 0 === t || _.UpdateTime > a) && (t = _, a = _.UpdateTime, UE.KuroSPTools.SetSoVersionUpdateTime(a))
                } catch (t) {
                    t instanceof Error ? LauncherLog_1.LauncherLog.ErrorWithStack("解析so配置出错", t, ["urlPrefix", P], ["parallel", o]) : "string" == typeof t ? LauncherLog_1.LauncherLog.Error("解析so配置出错", ["err", t], ["urlPrefix", P], ["parallel", o]) : LauncherLog_1.LauncherLog.Error("解析so配置出错", ["urlPrefix", P], ["parallel", o])
                }
            }
            e = new HotPatchLogReport_1.HotPatchLog;
            e.s_step_id = "so_request_cfg_end", e.s_step_result = t ? `app '${o}' has get remote cfg` : `app '${o}' hasn't get remote cfg`, HotPatchLogReport_1.HotPatchLogReport.Report(e), void 0 !== t && (SoPatchStatic.Lo = t)
        }
    }
    static iYd() {
        var t, a;
        SoPatchStatic.rYd && 0 < SoPatchStatic.rYd.length || (UE.KuroStaticLibrary.IsModuleLoaded("KuroSDK") && BaseConfigController_1.BaseConfigController.GetPublicValue("UseSDK") === BaseDefine_1.USESDK && (t = UE.KuroSDKManager.GetBasicInfo().DeviceId, (a = UE.KuroStaticLibrary.HashStringWithSHA1(t)) || LauncherLog_1.LauncherLog.Error("灰度检查: deviceId的SHA1值不合法", ["DeviceId", t], ["SHA1", a ?? ""]), SoPatchStatic.oYd = BigInt("0x" + a.substring(0, 8))), SoPatchStatic.nYd = UE.KuroAndroidModelTools.GetManufacturer(), SoPatchStatic.jio = UE.KuroAndroidModelTools.GetModel(), SoPatchStatic.sYd = HotPatchKuroSdk_1.HotPatchKuroSdk.GetPackageId(), SoPatchStatic.rYd = UE.KuroAndroidModelTools.GetAndroidVersion(), UE.KuroSPTools.SetChannelId(SoPatchStatic.sYd))
    }
    static async aYd(t, a, o) {
        var e = new UrlPrefixDownload_1.UrlPrefixDownload,
            [o, c, r] = SoPatchStatic.Lo.GetFileInfo(o, SoPatchStatic.sYd),
            i = `${UE.KuroLauncherLibrary.GameSavedDir()}Resources/${UE.KuroLauncherLibrary.GetAppVersion()}/So`,
            h = (UE.BlueprintPathsLibrary.DirectoryExists(i) || UE.KuroLauncherLibrary.MakeDirectory(i), new UrlPrefixDownload_1.RequestFileInfo),
            o = (h.FileName = c, h.Size = BigInt(o), h.HashString = r, h.bUseDownloadCache = !0, h.SavePath = i + "/" + c, h.Url = t + `/${a}/So/` + c, await e.RequestFiles([h], !0, 3)),
            r = new HotPatchLogReport_1.HotPatchLog;
        return r.s_step_id = "so_download_patch", r.s_step_result = o.Success ? "success" : "failed", HotPatchLogReport_1.HotPatchLogReport.Report(r), (o.Success ? LauncherLog_1.LauncherLog.Info : LauncherLog_1.LauncherLog.Error)("download so patch.", ["success", o.Success]), o.Success ? h.SavePath : ""
    }
    static async hYd() {
        var a = cpp_1.KuroApplication.IniPlatformNameIncludeEditor();
        if ("Android" === a)
            if (UE.KuroTinkerTools.IsTinkerPackaged()) {
                SoPatchStatic.Ak_ = !0;
                let t = UE.KuroAndroidModelTools.GetAppParallel();
                t = "string" == typeof t ? t.trim() : "";
                var o, e, c, r = BaseConfigController_1.BaseConfigController.GetMixUri(),
                    i = (UrlPrefixDownload_1.UrlPrefixSelector.Init(), UrlPrefixDownload_1.UrlPrefixSelector.GetAllPrefixList()),
                    h = i.join(";"),
                    h = (UE.KuroSPTools.SetCDNConfig(h, r), await SoPatchStatic.tYd(t, i, r, a), new HotPatchLogReport_1.HotPatchLog),
                    i = (h.s_step_id = "so_clean_patch", UE.KuroTinkerTools.GetCurApplyingVersion());
                SoPatchStatic.Lo ? (SoPatchStatic.iYd(), [r, o] = SoPatchStatic.Lo.GetLatestAvailableVer(SoPatchStatic.sYd, SoPatchStatic.oYd, SoPatchStatic.rYd, SoPatchStatic.nYd, SoPatchStatic.jio), i === o ? LauncherLog_1.LauncherLog.Info("so using version == remote version.") : UE.KuroTinkerTools.GetCurLoadingVersion() === o ? LauncherLog_1.LauncherLog.Info("so loading version == remote version.") : ((c = SoPatchStatic.Lo.FindVerNum(i, SoPatchStatic.sYd, SoPatchStatic.oYd, SoPatchStatic.rYd, SoPatchStatic.nYd, SoPatchStatic.jio)) <= 0 && (UE.KuroTinkerTools.CleanPatch(), h.s_step_result = "local patch is invalid on remote", HotPatchLogReport_1.HotPatchLogReport.Report(h), LauncherLog_1.LauncherLog.Info("clean so patch, local: -1")), r <= 0 ? LauncherLog_1.LauncherLog.Info("there is no so patch.") : ((e = new HotPatchLogReport_1.HotPatchLog).s_step_id = "so_discover_new", c = {
                    Parallel: t,
                    NewNum: r,
                    NewVer: o,
                    OldNum: c,
                    OldVer: i
                }, e.s_step_result = LauncherSerialize_1.LauncherJson.Stringify(c), HotPatchLogReport_1.HotPatchLogReport.Report(e), LauncherLog_1.LauncherLog.Info("discover so new version.", ["info", c]), e = BaseConfigController_1.BaseConfigController.GetResUri(), !(c = await SoPatchStatic.aYd(e, a, r)) || c.length <= 0 || ((e = await SoPatchWrapper_1.SoPatchWrapper.LoadPatch(c)).IsSuccess && UE.KuroTinkerTools.SetCurLoadingVersion(o), (a = new HotPatchLogReport_1.HotPatchLog).s_step_id = "so_load_patch", c = {
                    Parallel: t,
                    NewNum: r,
                    NewVer: o,
                    Success: e.IsSuccess,
                    Message: e.Message
                }, a.s_step_result = LauncherSerialize_1.LauncherJson.Stringify(c), HotPatchLogReport_1.HotPatchLogReport.Report(a), (e.IsSuccess ? LauncherLog_1.LauncherLog.Info : LauncherLog_1.LauncherLog.Error)("load so patch.", ["info", c]))))) : (i && 0 < i.length && (UE.KuroTinkerTools.CleanPatch(), h.s_step_result = "ts - remote has no patch", HotPatchLogReport_1.HotPatchLogReport.Report(h), LauncherLog_1.LauncherLog.Info("clean so patch, remote: -1")), LauncherLog_1.LauncherLog.Info("there is no so config."))
            } else LauncherLog_1.LauncherLog.Info("so patch is not packaged, skip.")
    }
    static async Fix() {
        let t = !1;
        try {
            SoPatchStatic.Ak_ ? (t = !0, LauncherLog_1.LauncherLog.Info("so patch is processing, skip.")) : await SoPatchStatic.hYd()
        } catch (t) {
            t instanceof Error ? LauncherLog_1.LauncherLog.ErrorWithStack("so fix failed.", t) : "string" == typeof t ? LauncherLog_1.LauncherLog.Error("so fix failed.", ["err", t]) : LauncherLog_1.LauncherLog.Error("so fix failed.")
        } finally {
            t || (SoPatchStatic.Ak_ = !1)
        }
    }
    static Tick(t) {
        SoPatchStatic.le += t, SoPatchStatic.le >= SoPatchStatic.ZZt && (SoPatchStatic.le -= SoPatchStatic.ZZt, SoPatchStatic.Fix().then(() => {}).catch(() => {}).finally(() => {}))
    }
}(exports.SoPatchStatic = SoPatchStatic).Lo = void 0, SoPatchStatic.rYd = "", SoPatchStatic.nYd = "", SoPatchStatic.jio = "", SoPatchStatic.sYd = "", SoPatchStatic.oYd = 0n, SoPatchStatic.ZZt = 3e5, SoPatchStatic.le = 3e5, SoPatchStatic.Ak_ = !1;
//# sourceMappingURL=SoPatchStatic.js.map