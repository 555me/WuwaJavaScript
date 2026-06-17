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
    HotPatchLogReport_1 = require("../HotPatchLogReport"),
    AppUtil_1 = require("../Update/AppUtil"),
    LauncherLog_1 = require("../Util/LauncherLog"),
    LauncherSerialize_1 = require("../Util/LauncherSerialize"),
    ProcedureUtil_1 = require("../Util/ProcedureUtil"),
    SoPatchDefine_1 = require("./SoPatchDefine"),
    SoPatchWrapper_1 = require("./SoPatchWrapper");
class SoPatchStatic {
    static async tYd(a, o, c, r) {
        var i = void 0,
            n = new Array,
            t = cpp_1.KuroApplication.IsBuildShipping();
        for (const e of o) !t && e.startsWith("http://") || e.startsWith("https://") ? n.push(e) : LauncherLog_1
            .LauncherLog.Error("包内无效前缀", ["prefix", e]);
        if (n.length < 3) LauncherLog_1.LauncherLog.Error("获取远程基础配置失败，原因：应用内置cdn前缀有效数量少于3个！");
        else {
            o = new HotPatchLogReport_1.HotPatchLog;
            o.s_step_id = "so_request_cfg_start", HotPatchLogReport_1.HotPatchLogReport.Report(o), (0,
                ProcedureUtil_1.randomArray)(n);
            let t = void 0;
            var h = UE.KuroSPTools.GetSoVersionUpdateTime();
            let e = h;
            for (const P of n) {
                var s = "" + P + c + `/${r}/so-version.json`;
                if (200 !== (i = await (0, UrlPrefixHttpRequest_1.httpRequest)(s))
                    .Code) LauncherLog_1.LauncherLog.Warn("从CDN获取so配置失败", ["reason", i.Result], ["errorCode", i
                    .Code], ["http", s]);
                else if (void 0 !== i && void 0 !== i.Result && i.Result.trim()) try {
                    var S, l, _ = SoPatchDefine_1.SoPathConfig.Parse(a, i.Result);
                    _.UpdateTime < h ? (l = ((S = new HotPatchLogReport_1.HotPatchLog)
                            .s_step_id = "so_cfg_invalid", {
                                Url: s,
                                Value: _.UpdateTime,
                                Reason: ""
                            }), _.UpdateTime < 0 ? (LauncherLog_1.LauncherLog.Error("so配置时间字段非法", ["Url",
                                s]), l.Reason = "UpdateTime field is invalid", S.s_step_result =
                            LauncherSerialize_1.LauncherJson.Stringify(l), HotPatchLogReport_1
                            .HotPatchLogReport.Report(S)) : (LauncherLog_1.LauncherLog.Error("cdn上so配置过时", [
                                "cdn", _.UpdateTime
                            ], ["local", h]), l.Reason = "cdn is out date", S.s_step_result =
                            LauncherSerialize_1.LauncherJson.Stringify(l), HotPatchLogReport_1
                            .HotPatchLogReport.Report(S))) : _.IsValid ? (void 0 === t || _.UpdateTime > e) && (
                            t = _, e = _.UpdateTime, UE.KuroSPTools.SetSoVersionUpdateTime(e)) : LauncherLog_1
                        .LauncherLog.Warn("无效so配置", ["urlPrefix", P], ["parallel", a])
                } catch (t) {
                    t instanceof Error ? LauncherLog_1.LauncherLog.ErrorWithStack("解析so配置出错", t, ["urlPrefix",
                            P], ["parallel", a]) : "string" == typeof t ? LauncherLog_1.LauncherLog.Error(
                            "解析so配置出错", ["err", t], ["urlPrefix", P], ["parallel", a]) : LauncherLog_1
                        .LauncherLog.Error("解析so配置出错", ["urlPrefix", P], ["parallel", a])
                }
            }
            o = new HotPatchLogReport_1.HotPatchLog;
            o.s_step_id = "so_request_cfg_end", o.s_step_result = t ? `app '${a}' has get remote cfg` :
                `app '${a}' hasn't get remote cfg`, HotPatchLogReport_1.HotPatchLogReport.Report(o), void 0 !== t &&
                (SoPatchStatic.Lo = t)
        }
    }
    static iYd() {
        var t, e;
        SoPatchStatic.rYd && 0 < SoPatchStatic.rYd.length || (UE.KuroStaticLibrary.IsModuleLoaded("KuroSDK") &&
            BaseConfigController_1.BaseConfigController.GetPublicValue("UseSDK") === BaseDefine_1.USESDK && (t =
                UE.KuroSDKManager.GetBasicInfo()
                .DeviceId, (e = UE.KuroStaticLibrary.HashStringWithSHA1(t)) || LauncherLog_1.LauncherLog.Error(
                    "灰度检查: deviceId的SHA1值不合法", ["DeviceId", t], ["SHA1", e ?? ""]), SoPatchStatic.oYd = BigInt(
                    "0x" + e.substring(0, 8))), SoPatchStatic.nYd = UE.KuroAndroidModelTools.GetManufacturer(),
            SoPatchStatic.jio = UE.KuroAndroidModelTools.GetModel(), SoPatchStatic.rYd = UE
            .KuroAndroidModelTools.GetAndroidVersion())
    }
    static async aYd(t, e, a) {
        var o = new UrlPrefixDownload_1.UrlPrefixDownload,
            [a, c, r] = SoPatchStatic.Lo.GetFileInfo(a),
            i = `${UE.KuroLauncherLibrary.GameSavedDir()}Resources/${UE.KuroLauncherLibrary.GetAppVersion()}/So`,
            n = (UE.BlueprintPathsLibrary.DirectoryExists(i) || UE.KuroLauncherLibrary.MakeDirectory(i),
                new UrlPrefixDownload_1.RequestFileInfo),
            a = (n.FileName = c, n.Size = BigInt(a), n.HashString = r, n.bUseDownloadCache = !0, n.SavePath = i +
                "/" + c, n.Url = t + `/${e}/So/` + c, await o.RequestFiles([n], !0, 3)),
            r = new HotPatchLogReport_1.HotPatchLog;
        return r.s_step_id = "so_download_patch", r.s_step_result = a.Success ? "success" : "failed",
            HotPatchLogReport_1.HotPatchLogReport.Report(r), (a.Success ? LauncherLog_1.LauncherLog.Info :
                LauncherLog_1.LauncherLog.Error)("download so patch.", ["success", a.Success]), a.Success ? n
            .SavePath : ""
    }
    static async lNC(t) {
        return SoPatchStatic._NC || (SoPatchStatic._NC = new UE.KuroVerify), new Promise(e => {
            const a = t => {
                SoPatchStatic._NC.CheckCallback.Remove(a), e(t)
            };
            SoPatchStatic._NC.CheckCallback.Add(a), SoPatchStatic._NC.CheckLib(t)
        })
    }
    static async hYd() {
        var e = cpp_1.KuroApplication.IniPlatformNameIncludeEditor();
        if ("Android" === e)
            if (UE.KuroTinkerTools.IsTinkerPackaged()) {
                SoPatchStatic.Ak_ = !0;
                let t = UE.KuroAndroidModelTools.GetAppParallel();
                t = "string" == typeof t ? t.trim() : "";
                var a = BaseConfigController_1.BaseConfigController.GetMixUri(),
                    o = (UrlPrefixDownload_1.UrlPrefixSelector.Init(), UrlPrefixDownload_1.UrlPrefixSelector
                        .GetAllPrefixList()),
                    c = o.join(";"),
                    c = (UE.KuroSPTools.SetCDNConfig(c, a), await SoPatchStatic.tYd(t, o, a, e),
                        new HotPatchLogReport_1.HotPatchLog),
                    o = (c.s_step_id = "so_clean_patch", UE.KuroTinkerTools.GetCurApplyingVersion());
                if (SoPatchStatic.Lo) {
                    SoPatchStatic.iYd();
                    var [a, r] = SoPatchStatic.Lo.GetLatestAvailableVer(SoPatchStatic.oYd, SoPatchStatic.rYd,
                            SoPatchStatic.nYd, SoPatchStatic.jio), [i, n] = SoPatchStatic.Lo.FindVerNum(o,
                            SoPatchStatic.oYd, SoPatchStatic.rYd, SoPatchStatic.nYd, SoPatchStatic.jio), h =
                        new HotPatchLogReport_1.HotPatchLog, s = (h.s_step_id = "so_local_check", {
                            Parallel: t,
                            VerNum: i,
                            So: n,
                            Check: !1,
                            RetCode: -1
                        });
                    if ("" !== n) {
                        LauncherLog_1.LauncherLog.Info("so using.");
                        var n = await SoPatchStatic.lNC(n);
                        if (s.Check = !0, s.RetCode = n, h.s_step_result = LauncherSerialize_1.LauncherJson
                            .Stringify(s), HotPatchLogReport_1.HotPatchLogReport.Report(h), n < 0)
                        return LauncherLog_1.LauncherLog.Error("check lib failed!"), void AppUtil_1.AppUtil
                            .QuitGame("check lib failed!")
                    } else h.s_step_result = LauncherSerialize_1.LauncherJson.Stringify(s), HotPatchLogReport_1
                        .HotPatchLogReport.Report(h), LauncherLog_1.LauncherLog.Info("so not using.");
                    o === r ? LauncherLog_1.LauncherLog.Info("so using version == remote version.") : UE
                        .KuroTinkerTools.GetCurLoadingVersion() === r ? LauncherLog_1.LauncherLog.Info(
                            "so loading version == remote version.") : (i <= 0 && (UE.KuroTinkerTools.CleanPatch(),
                            c.s_step_result = "local patch is invalid on remote", HotPatchLogReport_1
                            .HotPatchLogReport.Report(c), LauncherLog_1.LauncherLog.Info(
                                "clean so patch, local: -1")), a <= 0 ? LauncherLog_1.LauncherLog.Info(
                            "there is no so patch.") : ((n = new HotPatchLogReport_1.HotPatchLog)
                            .s_step_id = "so_discover_new", s = {
                                Parallel: t,
                                NewNum: a,
                                NewVer: r,
                                OldNum: i,
                                OldVer: o
                            }, n.s_step_result = LauncherSerialize_1.LauncherJson.Stringify(s),
                            HotPatchLogReport_1.HotPatchLogReport.Report(n), LauncherLog_1.LauncherLog.Info(
                                "discover so new version.", ["info", s]), h = BaseConfigController_1
                            .BaseConfigController.GetResUri(), !(i = await SoPatchStatic.aYd(h, e, a)) || i
                            .length <= 0 || ((n = await SoPatchWrapper_1.SoPatchWrapper.LoadPatch(i))
                                .IsSuccess && UE.KuroTinkerTools.SetCurLoadingVersion(r), (s =
                                    new HotPatchLogReport_1.HotPatchLog)
                                .s_step_id = "so_load_patch", h = {
                                    Parallel: t,
                                    NewNum: a,
                                    NewVer: r,
                                    Success: n.IsSuccess,
                                    Message: n.Message
                                }, s.s_step_result = LauncherSerialize_1.LauncherJson.Stringify(h),
                                HotPatchLogReport_1.HotPatchLogReport.Report(s), (n.IsSuccess ? LauncherLog_1
                                    .LauncherLog.Info : LauncherLog_1.LauncherLog.Error)("load so patch.", [
                                    "info", h
                                ]))))
                } else o && 0 < o.length && (UE.KuroTinkerTools.CleanPatch(), c.s_step_result =
                    "ts - remote has no patch", HotPatchLogReport_1.HotPatchLogReport.Report(c), LauncherLog_1
                    .LauncherLog.Info("clean so patch, remote: -1")), LauncherLog_1.LauncherLog.Info(
                    "there is no so config.")
            } else LauncherLog_1.LauncherLog.Info("so patch is not packaged, skip.")
    }
    static async Fix() {
        let t = !1;
        try {
            SoPatchStatic.Ak_ ? (t = !0, LauncherLog_1.LauncherLog.Info("so patch is processing, skip.")) :
                await SoPatchStatic.hYd()
        } catch (t) {
            t instanceof Error ? LauncherLog_1.LauncherLog.ErrorWithStack("so fix failed.", t) : "string" ==
                typeof t ? LauncherLog_1.LauncherLog.Error("so fix failed.", ["err", t]) : LauncherLog_1.LauncherLog
                .Error("so fix failed.")
        } finally {
            t || (SoPatchStatic.Ak_ = !1)
        }
    }
    static Tick(t) {
        SoPatchStatic.le += t, SoPatchStatic.le >= SoPatchStatic.ZZt && (SoPatchStatic.le -= SoPatchStatic.ZZt,
            SoPatchStatic.Fix()
            .then(() => {})
            .catch(() => {})
            .finally(() => {}))
    }
}(exports.SoPatchStatic = SoPatchStatic)
._NC = void 0, SoPatchStatic.Lo = void 0, SoPatchStatic.rYd = "", SoPatchStatic.nYd = "", SoPatchStatic.jio = "",
    SoPatchStatic.oYd = 0n, SoPatchStatic.ZZt = 3e5, SoPatchStatic.le = 3e5, SoPatchStatic.Ak_ = !1;
//# sourceMappingURL=SoPatchStatic.js.map
