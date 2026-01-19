"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BaseDiffPatchProcedure = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    BaseConfigController_1 = require("../../BaseConfig/BaseConfigController"),
    BaseDefine_1 = require("../../BaseConfig/BaseDefine"),
    LauncherEnum_1 = require("../../Define/LauncherEnum"),
    UrlPrefixDownload_1 = require("../../Download/UrlPrefixDownload"),
    UrlPrefixHttpRequest_1 = require("../../Download/UrlPrefixHttpRequest"),
    HotPatchLogReport_1 = require("../../HotPatchLogReport"),
    Platform_1 = require("../../Platform/Platform"),
    RemoteConfig_1 = require("../../RemoteConfig"),
    AppUtil_1 = require("../../Update/AppUtil"),
    LauncherLog_1 = require("../../Util/LauncherLog"),
    LauncherSerialize_1 = require("../../Util/LauncherSerialize"),
    LauncherStorageLib_1 = require("../../Util/LauncherStorageLib"),
    LauncherTextLib_1 = require("../../Util/LauncherTextLib"),
    ProcedureUtil_1 = require("../../Util/ProcedureUtil"),
    DiffUpdate_1 = require("../Update/DiffUpdate");
class BaseDiffPatchProcedure {
    constructor(e, t) {
        this.jSr = !1, this.WSr = void 0, this.KSr = void 0, this.ViewMgr = void 0, this.RegistryExtraPack = async (e, t) => Promise.resolve(), this.KSr = e, this.ViewMgr = t
    }
    async Start() {
        return await this.ViewMgr.ShowInfo(!1, "StartHotFix"), await this.ViewMgr.WaitFrame(), this.WSr = UE.KuroLauncherLibrary.GetAppVersion(), !0
    }
    async GetRemoteVersionConfig() {
        await this.ViewMgr.ShowInfo(!1, "GetRemoteVersion");
        let o = !1,
            t = 0;
        return await (0, ProcedureUtil_1.whetherRepeatDoOnFailedAsync)(async () => {
            var e = 3 === t || 2 === t;
            return t = await this.QSr(e), {
                Success: o = 4 === t,
                Others: t
            }
        }, async (e, t) => {
            let r = !1;
            return (r = 1 === e ? await this.ViewMgr.ShowDialog(!0, "HotFixTipsTitle", "UpdateRecordFailed", "HotFixQuit", "HotFixRetry", void 0).catch(e => {
                LauncherLog_1.LauncherLog.ErrorWithStack("弹窗提示远程配置获取失败异常", e)
            }) : 3 === e ? await this.ViewMgr.ShowDialog(!0, "HotFixTipsTitle", "ConfigValueError", "HotFixQuit", "HotFixRetry", void 0).catch(e => {
                LauncherLog_1.LauncherLog.ErrorWithStack("弹窗提示远程配置获取失败异常", e)
            }) : 2 === e ? await this.ViewMgr.ShowDialog(!0, "HotFixTipsTitle", "CDNNotRefreshed", "HotFixQuit", "HotFixRetry", void 0).catch(e => {
                LauncherLog_1.LauncherLog.ErrorWithStack("弹窗提示远程配置获取失败异常", e)
            }) : await this.ViewMgr.ShowDialog(!0, "HotFixTipsTitle", "GetRemoteVersionFailed", "HotFixQuit", "HotFixRetry", void 0).catch(e => {
                LauncherLog_1.LauncherLog.ErrorWithStack("弹窗提示远程配置获取失败异常", e)
            })) ? t() : (o = !1, AppUtil_1.AppUtil.QuitGame("GetRemoteVersionConfig failed"), await this.ViewMgr.WaitFrame(), {
                Success: !0
            })
        }), o
    }
    HasPreDownloadData() {
        return LauncherStorageLib_1.LauncherStorageLib.GetDeviceSaved(LauncherStorageLib_1.ELauncherStorageDeviceKey.PreDownloadRecord, "") === RemoteConfig_1.RemoteInfo.NewConfig.PackageVersion || "" !== LauncherStorageLib_1.LauncherStorageLib.GetDeviceSaved(LauncherStorageLib_1.ELauncherStorageDeviceKey.PreDownloadState, "")
    }
    IsFirstTimeUpdateForPackage() {
        var e, t, r, o, a, i = LauncherStorageLib_1.LauncherStorageLib.GetDeviceSaved(LauncherStorageLib_1.ELauncherStorageDeviceKey.PatchVersion, "");
        return void 0 === i || "" === i || (e = (LauncherEnum_1.IS_DIFF_PATCH ? RemoteConfig_1.RemoteInfo?.NewConfig : RemoteConfig_1.RemoteInfo?.Config)?.PackageVersion, [t, r] = BaseDefine_1.VersionInfo.TryParse(i), [o, a] = BaseDefine_1.VersionInfo.TryParse(e), t && o ? a.Major > r.Major || a.Minor > r.Minor : (LauncherLog_1.LauncherLog.Error("package version is invalid", ["localVer", i], ["remoteVer", e]), !1))
    }
    GetPatchUpdateMode() {
        if (Platform_1.Platform.IsMobilePlatform()) {
            var t = this.IsFirstTimeUpdateForPackage();
            if (t) {
                let e = LauncherStorageLib_1.LauncherStorageLib.GetDeviceSaved(LauncherStorageLib_1.ELauncherStorageDeviceKey.MajorVerPatchMode, DiffUpdate_1.EUpdateMode.All);
                void 0 === e && (e = DiffUpdate_1.EUpdateMode.All);
                var r = this.HasPreDownloadData();
                return r && (e = DiffUpdate_1.EUpdateMode.Diff), LauncherLog_1.LauncherLog.Info("get patch update mode", ["firstTimeUpdate", t], ["hasPreDownloadData", r], ["patchMode", e]), e
            }
        }
        return DiffUpdate_1.EUpdateMode.All
    }
    async IsAppVersionChange() {
        return await this.ViewMgr.ShowInfo(!1, "CheckAppUpdate"), !(this.WSr === RemoteConfig_1.RemoteInfo.NewConfig.PackageVersion)
    }
    async UpdateResource(e, t, r) {
        let o = !0;
        try {
            var a = await t.HasContentOnRemote(),
                i = (o = await t.DownloadManifests(a), o = await t.ResolveManifests(), await this.RegistryExtraPack(t, this.ViewMgr), this.GetPatchUpdateMode()),
                [, n, c] = await t.AnalyzeRequireFiles(i, this.IsFirstTimeUpdateForPackage(), r),
                [s, u, _] = (await t.DownloadFiles(n, c, !1), await t.ExecutePatch());
            await t.DownloadMissFiles(u, _, s, !1), await t.MoveSameFiles(), t.ProcessRecord()
        } catch (e) {
            o = !1, e instanceof Error ? LauncherLog_1.LauncherLog.ErrorWithStack("下载资源出异常", e) : LauncherLog_1.LauncherLog.Error("下载资源出异常", ["error", e])
        }
        return o
    }
    async CheckResourceVersion(e) {
        return Promise.resolve(!0)
    }
    async DownloadIndexFile(e) {
        return Promise.resolve(!0)
    }
    async ResolveIndexFile(e) {
        return Promise.resolve(!0)
    }
    async CheckResourceFiles(e) {
        return Promise.resolve(!0)
    }
    async DoesSavedDirHaveEnoughSpace(e) {
        do {
            var t = UE.KuroLauncherLibrary.DoesDiskHaveEnoughSpace(UE.KuroLauncherLibrary.GameSavedDir(), e),
                r = new HotPatchLogReport_1.HotPatchLog,
                o = (r.s_step_id = "check_have_enough_space", {
                    IsEnough: t,
                    Path: UE.KuroLauncherLibrary.GameSavedDir(),
                    NeedSize: e.toString()
                });
            if (r.s_step_result = LauncherSerialize_1.LauncherJson.Stringify(o), HotPatchLogReport_1.HotPatchLogReport.Report(r), !t)
                if (!await this.ViewMgr.ShowDialog(!0, "HotFixTipsTitle", "HotFixNotEnoughSpace", "HotFixCancel", "HotFixContinue", void 0, LauncherTextLib_1.LauncherTextLib.SpaceSizeFormat(e))) return AppUtil_1.AppUtil.QuitGame("DoesSavedDirHaveEnoughSpace failed"), await this.ViewMgr.WaitFrame(), !1
        } while (!t);
        return !0
    }
    async DownloadFiles(e, t) {
        return Promise.resolve(!0)
    }
    async CheckNeedRestartApp(e) {
        return Promise.resolve(!0)
    }
    NeedRestart(e) {
        return !0
    }
    async MountPak(e) {
        return Promise.resolve(!0)
    }
    PreComplete() {
        var e = RemoteConfig_1.RemoteInfo?.NewConfig?.ResVersions.get("launcher"),
            e = (e && LauncherStorageLib_1.LauncherStorageLib.SetDeviceSaved(LauncherStorageLib_1.ELauncherStorageDeviceKey.LauncherPatchVersion, e.Version), RemoteConfig_1.RemoteInfo?.NewConfig?.ResVersions.get("resource"));
        e && LauncherStorageLib_1.LauncherStorageLib.SetDeviceSaved(LauncherStorageLib_1.ELauncherStorageDeviceKey.PatchVersion, e.Version), RemoteConfig_1.RemoteInfo?.NewConfig?.ChangeList && 0 < RemoteConfig_1.RemoteInfo?.NewConfig?.ChangeList.length && LauncherStorageLib_1.LauncherStorageLib.SetDeviceSaved(LauncherStorageLib_1.ELauncherStorageDeviceKey.PatchP4Version, RemoteConfig_1.RemoteInfo?.NewConfig?.ChangeList), Platform_1.Platform.IsMobilePlatform() && this.IsFirstTimeUpdateForPackage() && LauncherStorageLib_1.LauncherStorageLib.SetDeviceSaved(LauncherStorageLib_1.ELauncherStorageDeviceKey.MajorVerPatchMode, DiffUpdate_1.EUpdateMode.All)
    }
    async Complete() {
        var e, t = new HotPatchLogReport_1.HotPatchLog,
            r = (t.s_step_id = "complete_hot_patch", HotPatchLogReport_1.HotPatchLogReport.Report(t), await this.ViewMgr.ShowInfo(!1, "CompleteHotFix"), await this.ViewMgr.WaitFrame(), UE.KuroLauncherLibrary.GetAppVersion()),
            o = UE.KuroLauncherLibrary.GameSavedDir() + "Resources/",
            a = UE.KuroStaticLibrary.GetDirectories(o);
        let i = LauncherStorageLib_1.LauncherStorageLib.GetDeviceSaved(LauncherStorageLib_1.ELauncherStorageDeviceKey.PreDownloadConfig, "");
        LauncherLog_1.LauncherLog.Info("pre download record", ["preVer", i]), i && ([, t] = BaseDefine_1.VersionInfo.TryParse(r), [, e] = BaseDefine_1.VersionInfo.TryParse(i), BaseDefine_1.VersionInfo.LessThanOrEqual(e, t)) && (i = "", LauncherLog_1.LauncherLog.Info("pre download record is <= appVer, preVer reset.", ["appVer", r], ["preVer", i]));
        var n = a.Num();
        for (let e = 0; e < n; e++) {
            var c = a.Get(e);
            c === r || "Video" === c || i && c === i || UE.KuroLauncherLibrary.DeleteDirectory(o + c)
        }
        return !0
    }
    async yza(e, t, r) {
        let o = void 0;
        var a = new HotPatchLogReport_1.HotPatchLog;
        a.s_step_id = "check_remote_config";
        for (const u of e) {
            LauncherLog_1.LauncherLog.Info("开始获取远程配置文件", ["prefix", u], ["configUrl", t]);
            var i, n = await (0, UrlPrefixHttpRequest_1.httpRequest)(u + t),
                c = new HotPatchLogReport_1.HotPatchLog,
                s = (c.s_url_prefix = u, c.s_step_id = "request_remote_config", {
                    success: !0
                });
            200 !== n.Code ? (LauncherLog_1.LauncherLog.Error("获取远程配置失败", ["reason", n.Result], ["errorCode", n.Code]), i = {
                Success: "failed",
                Reason: n.Result,
                HttpCode: n.Code
            }, s.success = !1, s.info = i, c.s_step_result = LauncherSerialize_1.LauncherJson.Stringify(s), HotPatchLogReport_1.HotPatchLogReport.Report(c)) : (LauncherLog_1.LauncherLog.Info("获取远程配置文件成功"), c.s_step_result = LauncherSerialize_1.LauncherJson.Stringify(s), HotPatchLogReport_1.HotPatchLogReport.Report(c), i = (0, puerts_1.$ref)(void 0), UE.KuroLauncherLibrary.Decrypt(n.Result, i) ? (n = new RemoteConfig_1.RemoteVersionConfig(JSON.parse((0, puerts_1.$unref)(i))), s.success = !0, c.s_step_result = LauncherSerialize_1.LauncherJson.Stringify(s), HotPatchLogReport_1.HotPatchLogReport.Report(c), r.set(u, n), void 0 !== n.UpdateTime && "number" == typeof n.UpdateTime && (void 0 === o || o.UpdateTime < n.UpdateTime) && (o = n)) : (LauncherLog_1.LauncherLog.Error("远程配置文件内容无法解析！"), s.success = !1, s.info = "failed, can not decrypt file", c.s_step_result = LauncherSerialize_1.LauncherJson.Stringify(s), HotPatchLogReport_1.HotPatchLogReport.Report(c), a.s_url_prefix = u, a.s_step_result = "decrypt config failed", HotPatchLogReport_1.HotPatchLogReport.Report(a)))
        }
        return o
    }
    Eza(e, t, r, o) {
        var a = new HotPatchLogReport_1.HotPatchLog,
            i = {
                success: !0
            },
            n = (a.s_step_id = "end_download_remote_config", new HotPatchLogReport_1.HotPatchLog);
        n.s_step_id = "check_remote_config";
        let c = t;
        var s, u, _ = void 0 === c || e > c.UpdateTime ? e : c.UpdateTime;
        let h = 0,
            L = 0;
        for ([s, u] of r) void 0 === u.UpdateTime || "number" != typeof u.UpdateTime ? (LauncherLog_1.LauncherLog.Error("远程配置文件UpdateTime字段非法！"), n.s_url_prefix = s, n.s_step_result = "remote config field is illegal. field: UpdateTime", HotPatchLogReport_1.HotPatchLogReport.Report(n), L++) : u.UpdateTime < _ && (LauncherLog_1.LauncherLog.Error("远程配置文件已过时！", ["prefix", s]), n.s_url_prefix = s, n.s_step_result = "out date", n.i_latest_time = _, n.i_out_date_time = u.UpdateTime, HotPatchLogReport_1.HotPatchLogReport.Report(n), h++);
        if (!c) {
            if (h <= 0 && L <= 0) return i.success = !1, i.info = "failed, get all remote configs failed.", a.s_step_result = LauncherSerialize_1.LauncherJson.Stringify(i), HotPatchLogReport_1.HotPatchLogReport.Report(a), 0;
            if (!o) return h > L ? (i.success = !1, i.info = "failed, the most of remote configs is out of date.", a.s_step_result = LauncherSerialize_1.LauncherJson.Stringify(i), HotPatchLogReport_1.HotPatchLogReport.Report(a), 2) : (i.success = !1, i.info = "failed, the most of remote config field is illegal.", a.s_step_result = LauncherSerialize_1.LauncherJson.Stringify(i), HotPatchLogReport_1.HotPatchLogReport.Report(a), 3);
            if (LauncherLog_1.LauncherLog.Info("所有远程配置更新时间戳字段都不可用，强行设置一个远程配置", ["configCount", r.size]), r.size <= 0) return LauncherLog_1.LauncherLog.Error("所有远程配置更新时间戳字段都不可用，并且没有获取到有效的配置个数。"), i.success = !1, i.info = "failed, can not assign a valid remote config.", a.s_step_result = LauncherSerialize_1.LauncherJson.Stringify(i), HotPatchLogReport_1.HotPatchLogReport.Report(a), 0;
            for (var [, g] of r) {
                c = g;
                break
            }
        }
        return i.success = !0, i.info = "success", a.s_step_result = LauncherSerialize_1.LauncherJson.Stringify(i), HotPatchLogReport_1.HotPatchLogReport.Report(a), RemoteConfig_1.RemoteInfo.NewConfig = c, !o && RemoteConfig_1.RemoteInfo.NewConfig.UpdateTime > e && LauncherStorageLib_1.LauncherStorageLib.SetDeviceSaved(LauncherStorageLib_1.ELauncherStorageDeviceKey.RemoteVersionUpdate, RemoteConfig_1.RemoteInfo.NewConfig.UpdateTime), 4
    }
    async QSr(e = !1) {
        var t, r, o = UE.BlueprintPathsLibrary.ProjectConfigDir() + "Kuro/RConfig.ini",
            a = (0, puerts_1.$ref)(void 0),
            i = (0, puerts_1.$ref)(void 0);
        return UE.BlueprintPathsLibrary.FileExists(o) && UE.KuroStaticLibrary.LoadFileToString(a, o) && UE.KuroLauncherLibrary.Decrypt((0, puerts_1.$unref)(a), i) ? (LauncherLog_1.LauncherLog.Info("灰度转版本..."), RemoteConfig_1.RemoteInfo.NewConfig = JSON.parse((0, puerts_1.$unref)(i)), 4) : (o = `${BaseConfigController_1.BaseConfigController.GetMixUri()}/${this.KSr.GetPlatform()}/config.json`, UrlPrefixDownload_1.UrlPrefixSelector.Init(), this.jSr || (UrlPrefixDownload_1.UrlPrefixSelector.Reset(), this.jSr = !0), a = UrlPrefixDownload_1.UrlPrefixSelector.GetAllPrefixList(), (i = new HotPatchLogReport_1.HotPatchLog).s_step_id = "start_download_remote_config", HotPatchLogReport_1.HotPatchLogReport.Report(i), i = {
            success: !0
        }, (r = new HotPatchLogReport_1.HotPatchLog).s_step_id = "end_download_remote_config", void 0 === (t = LauncherStorageLib_1.LauncherStorageLib.GetDeviceSaved(LauncherStorageLib_1.ELauncherStorageDeviceKey.RemoteVersionUpdate, 0)) ? (LauncherLog_1.LauncherLog.Info("获取远程配置上次更新的本地记录失败！"), i.success = !1, i.info = "failed, can not get the last remote config update time from local record.", r.s_step_result = LauncherSerialize_1.LauncherJson.Stringify(i), HotPatchLogReport_1.HotPatchLogReport.Report(r), 1) : (i = new Map, r = await this.yza(a, o, i), this.Eza(t, r, i, e)))
    }
}
exports.BaseDiffPatchProcedure = BaseDiffPatchProcedure;
//# sourceMappingURL=BaseDiffPatchProcedure.js.map