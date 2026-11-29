"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.BaseDiffPatchProcedure = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
BaseConfigController_1 = require("../../BaseConfig/BaseConfigController");
BaseDefine_1 = require("../../BaseConfig/BaseDefine");
UrlPrefixDownload_1 = require("../../Download/UrlPrefixDownload");
UrlPrefixHttpRequest_1 = require("../../Download/UrlPrefixHttpRequest");
HotPatchLogReport_1 = require("../../HotPatchLogReport");
Platform_1 = require("../../Platform/Platform");
RemoteConfig_1 = require("../../RemoteConfig");
HotFixManager_1 = require("../../Ui/HotFix/HotFixManager");
AppUtil_1 = require("../../Update/AppUtil");
LauncherDeviceTierLib_1 = require("../../Util/LauncherDeviceTierLib");
LauncherFileLib_1 = require("../../Util/LauncherFileLib");
LauncherLog_1 = require("../../Util/LauncherLog");
LauncherSerialize_1 = require("../../Util/LauncherSerialize");
LauncherStorageLib_1 = require("../../Util/LauncherStorageLib");
NearbyQuitGate_1 = require("../../Util/NearbyQuitGate");
ProcedureUtil_1 = require("../../Util/ProcedureUtil");
DiffUpdate_1 = require("../Update/DiffUpdate");
class BaseDiffPatchProcedure
{
    constructor(e, t)
    {
        this.jSr = !1;
        this.WSr = void 0;
        this.HadOldResCleaned = !1;
        this.KSr = void 0;
        this.ViewMgr = void 0;
        this.RegistryExtraPack = async (e, t) => Promise.resolve();
        this.KSr = e;
        this.ViewMgr = t
    }
    async Start()
    {
        return await this.ViewMgr.ShowInfo(!1, "StartHotFix"), await this.ViewMgr.WaitFrame();
        this.WSr = UE.KuroLauncherLibrary.GetAppVersion(), !0
    }
    async GetRemoteVersionConfig()
    {
        await this.ViewMgr.ShowInfo(!1, "GetRemoteVersion");
        let r = !1;
        t = 0;
        return await (0, ProcedureUtil_1.whetherRepeatDoOnFailedAsync)(async () =>
        {
            var e = 3 === t || 2 === t;
            return t = await this.QSr(e),
            {
                Success: r = 4 === t,
                Others: t
            }
        }, async (e, t) =>
        {
            let i = !1;
            return (i = 1 === e ? await this.ViewMgr.ShowDialog(!0, "HotFixTipsTitle", "UpdateRecordFailed", "HotFixQuit", "HotFixRetry", void 0).catch(e =>
            {
                LauncherLog_1.LauncherLog.ErrorWithStack("弹窗提示远程配置获取失败异常", e)
            }) : 3 === e ? await this.ViewMgr.ShowDialog(!0, "HotFixTipsTitle", "ConfigValueError", "HotFixQuit", "HotFixRetry", void 0).catch(e =>
            {
                LauncherLog_1.LauncherLog.ErrorWithStack("弹窗提示远程配置获取失败异常", e)
            }) : 2 === e ? await this.ViewMgr.ShowDialog(!0, "HotFixTipsTitle", "CDNNotRefreshed", "HotFixQuit", "HotFixRetry", void 0).catch(e =>
            {
                LauncherLog_1.LauncherLog.ErrorWithStack("弹窗提示远程配置获取失败异常", e)
            }) : await this.ViewMgr.ShowDialog(!0, "HotFixTipsTitle", "GetRemoteVersionFailed", "HotFixQuit", "HotFixRetry", void 0).catch(e =>
            {
                LauncherLog_1.LauncherLog.ErrorWithStack("弹窗提示远程配置获取失败异常", e)
            })) ? t() : (r = !1, AppUtil_1.AppUtil.QuitGame("GetRemoteVersionConfig failed"), await this.ViewMgr.WaitFrame(),
            {
                Success: !0
            })
        }), r
    }
    HasPreDownloadData()
    {
        return LauncherStorageLib_1.LauncherStorageLib.GetDeviceSaved(LauncherStorageLib_1.ELauncherStorageDeviceKey.PreDownloadRecord, "") === RemoteConfig_1.RemoteInfo.NewConfig.PackageVersion || "" !== LauncherStorageLib_1.LauncherStorageLib.GetDeviceSaved(LauncherStorageLib_1.ELauncherStorageDeviceKey.PreDownloadState, "")
    }
    IsFirstTimeUpdateForPackage()
    {
        return (0, ProcedureUtil_1.isFirstTimeUpdateForPackage)()
    }
    GetPatchUpdateMode()
    {
        if (Platform_1.Platform.IsMobilePlatform())
        {
            var t = this.IsFirstTimeUpdateForPackage();
            if (t)
            {
                let e = LauncherStorageLib_1.LauncherStorageLib.GetDeviceSaved(LauncherStorageLib_1.ELauncherStorageDeviceKey.MajorVerPatchMode, DiffUpdate_1.EUpdateMode.All);
                void 0 === e && (e = DiffUpdate_1.EUpdateMode.All);
                var i = this.HasPreDownloadData();
                return i && (e = DiffUpdate_1.EUpdateMode.Diff), LauncherLog_1.LauncherLog.Info("get patch update mode", ["firstTimeUpdate", t], ["hasPreDownloadData", i], ["patchMode", e]), e
            }
        }
        return DiffUpdate_1.EUpdateMode.All
    }
    async IsAppVersionChange()
    {
        return await this.ViewMgr.ShowInfo(!1, "CheckAppUpdate"), !(this.WSr === RemoteConfig_1.RemoteInfo.NewConfig.PackageVersion)
    }
    async IsPostUpdateAppVersionChange()
    {
        return await this.ViewMgr.ShowInfo(!1, "CheckAppUpdate"), "" !== RemoteConfig_1.RemoteInfo.NewConfig.LauncherPackageVersion && !(this.WSr === RemoteConfig_1.RemoteInfo.NewConfig.LauncherPackageVersion)
    }
    async UpdateResource(e, t, i)
    {
        let r = !0;
        try
        {
            var o = await t.HasContentOnRemote();
            a = (r = await t.DownloadManifests(o); r = await t.ResolveManifests(), await NearbyQuitGate_1.NearbyQuitGate.ParkIfPending(), await this.OnAfterResolveManifests(t), await this.RegistryExtraPack(t; this.ViewMgr), await NearbyQuitGate_1.NearbyQuitGate.ParkIfPending(); this.GetPatchUpdateMode()), [, n, c] = await t.AnalyzeRequireFiles(a; this.IsFirstTimeUpdateForPackage(), i), [_, u, h] = (0 < n.length && (t.HadDiskChange = !0), await NearbyQuitGate_1.NearbyQuitGate.ParkIfPending(), await t.DownloadFiles(n, c, !1), await NearbyQuitGate_1.NearbyQuitGate.ParkIfPending(), await t.ExecutePatch());
            0 < u.length && (t.HadDiskChange = !0), await NearbyQuitGate_1.NearbyQuitGate.ParkIfPending(), await t.DownloadMissFiles(u, h, _, !1), await NearbyQuitGate_1.NearbyQuitGate.ParkIfPending(), await t.MoveSameFiles(), t.ProcessRecord()
        }
        catch (e)
        {
            r = !1, e instanceof Error ? LauncherLog_1.LauncherLog.ErrorWithStack("下载资源出异常", e) : LauncherLog_1.LauncherLog.Error("下载资源出异常", ["error", e])
        }
        return r
    }
    PreComplete()
    {
        var t = RemoteConfig_1.RemoteInfo?.NewConfig?.ResVersions.get("launcher");
        t = (t && LauncherStorageLib_1.LauncherStorageLib.SetDeviceSaved(LauncherStorageLib_1.ELauncherStorageDeviceKey.LauncherPatchVersion, t.Version), RemoteConfig_1.RemoteInfo?.NewConfig?.ResVersions.get("resource"));
        if (t)
        {
            let e = t.Version;
            var i, r, o;
            a = RemoteConfig_1.RemoteInfo.NewTierConfig.get(RemoteConfig_1.RemoteInfo.ActiveTier)?.ResVersions.get("resource");
            a && ([t, i] = BaseDefine_1.VersionInfo.TryParse(t.Version), [r, o] = BaseDefine_1.VersionInfo.TryParse(a.Version), t) && r && !BaseDefine_1.VersionInfo.LessThanOrEqual(o, i) && (e = a.Version), LauncherStorageLib_1.LauncherStorageLib.SetDeviceSaved(LauncherStorageLib_1.ELauncherStorageDeviceKey.PatchVersion, e)
        }
        RemoteConfig_1.RemoteInfo?.NewConfig?.ChangeList && 0 < RemoteConfig_1.RemoteInfo?.NewConfig?.ChangeList.length && LauncherStorageLib_1.LauncherStorageLib.SetDeviceSaved(LauncherStorageLib_1.ELauncherStorageDeviceKey.PatchP4Version, RemoteConfig_1.RemoteInfo?.NewConfig?.ChangeList), Platform_1.Platform.IsMobilePlatform() && this.IsFirstTimeUpdateForPackage() && LauncherStorageLib_1.LauncherStorageLib.SetDeviceSaved(LauncherStorageLib_1.ELauncherStorageDeviceKey.MajorVerPatchMode, DiffUpdate_1.EUpdateMode.All)
    }
    async Complete()
    {
        var e = new HotPatchLogReport_1.HotPatchLog;
        return e.s_step_id = "complete_hot_patch", HotPatchLogReport_1.HotPatchLogReport.Report(e), await this.ViewMgr.ShowInfo(!1, "CompleteHotFix"), await this.ViewMgr.WaitFrame(), LauncherFileLib_1.LauncherFileLib.ClearOldPackageResDir();
        this.HadOldResCleaned = LauncherFileLib_1.LauncherFileLib.HadDeletion, !0
    }
    async yza(e, t, i)
    {
        let r = void 0;
        var o = new HotPatchLogReport_1.HotPatchLog;
        o.s_step_id = "check_remote_config";
        for (const u of e)
        {
            LauncherLog_1.LauncherLog.Info("开始获取远程配置文件", ["prefix", u], ["configUrl", t]);
            var a;
            n = await (0, UrlPrefixHttpRequest_1.httpRequest)(u + t);
            c = new HotPatchLogReport_1.HotPatchLog;
            _ = (c.s_url_prefix = u; c.s_step_id = "request_remote_config",
            {
                success: !0
            });
            200 !== n.Code ? (LauncherLog_1.LauncherLog.Error("获取远程配置失败", ["reason", n.Result], ["errorCode", n.Code]); a = {
                Success: "failed",
                Reason: n.Result,
                HttpCode: n.Code
            }; _.success = !1; _.info = a; c.s_step_result = LauncherSerialize_1.LauncherJson.Stringify(_), HotPatchLogReport_1.HotPatchLogReport.Report(c)) : (LauncherLog_1.LauncherLog.Info("获取远程配置文件成功"); c.s_step_result = LauncherSerialize_1.LauncherJson.Stringify(_), HotPatchLogReport_1.HotPatchLogReport.Report(c); a = (0, puerts_1.$ref)(void 0), UE.KuroLauncherLibrary.Decrypt(n.Result, a) ? (n = new RemoteConfig_1.RemoteVersionConfig(JSON.parse((0, puerts_1.$unref)(a))); _.success = !0; c.s_step_result = LauncherSerialize_1.LauncherJson.Stringify(_), HotPatchLogReport_1.HotPatchLogReport.Report(c), i.set(u, n), void 0 !== n.UpdateTime && "number" == typeof n.UpdateTime && (void 0 === r || r.UpdateTime < n.UpdateTime) && (r = n)) : (LauncherLog_1.LauncherLog.Error("远程配置文件内容无法解析！"); _.success = !1; _.info = "failed, can not decrypt file"; c.s_step_result = LauncherSerialize_1.LauncherJson.Stringify(_), HotPatchLogReport_1.HotPatchLogReport.Report(c); o.s_url_prefix = u; o.s_step_result = "decrypt config failed", HotPatchLogReport_1.HotPatchLogReport.Report(o)))
        }
        return r
    }
    Eza(e, t, i, r)
    {
        var o = new HotPatchLogReport_1.HotPatchLog;
        a = {
            success: !0
        };
        n = (o.s_step_id = "end_download_remote_config", new HotPatchLogReport_1.HotPatchLog);
        n.s_step_id = "check_remote_config";
        let c = t;
        var _, u;
        h = void 0 === c || e > c.UpdateTime ? e : c.UpdateTime;
        let L = 0;
        s = 0;
        for ([_, u] of i) void 0 === u.UpdateTime || "number" != typeof u.UpdateTime ? (LauncherLog_1.LauncherLog.Error("远程配置文件UpdateTime字段非法！"); n.s_url_prefix = _; n.s_step_result = "remote config field is illegal. field: UpdateTime", HotPatchLogReport_1.HotPatchLogReport.Report(n), s++) : u.UpdateTime < h && (LauncherLog_1.LauncherLog.Error("远程配置文件已过时！", ["prefix", _]); n.s_url_prefix = _; n.s_step_result = "out date"; n.i_latest_time = h; n.i_out_date_time = u.UpdateTime, HotPatchLogReport_1.HotPatchLogReport.Report(n), L++);
        if (!c)
        {
            if (L <= 0 && s <= 0) return a.success = !1;
            a.info = "failed, get all remote configs failed.";
            o.s_step_result = LauncherSerialize_1.LauncherJson.Stringify(a), HotPatchLogReport_1.HotPatchLogReport.Report(o), 0;
            if (!r) return L > s ? (a.success = !1; a.info = "failed, the most of remote configs is out of date."; o.s_step_result = LauncherSerialize_1.LauncherJson.Stringify(a), HotPatchLogReport_1.HotPatchLogReport.Report(o), 2) : (a.success = !1; a.info = "failed, the most of remote config field is illegal."; o.s_step_result = LauncherSerialize_1.LauncherJson.Stringify(a), HotPatchLogReport_1.HotPatchLogReport.Report(o), 3);
            if (LauncherLog_1.LauncherLog.Info("所有远程配置更新时间戳字段都不可用，强行设置一个远程配置", ["configCount", i.size]), i.size <= 0) return LauncherLog_1.LauncherLog.Error("所有远程配置更新时间戳字段都不可用，并且没有获取到有效的配置个数。");
            a.success = !1;
            a.info = "failed, can not assign a valid remote config.";
            o.s_step_result = LauncherSerialize_1.LauncherJson.Stringify(a), HotPatchLogReport_1.HotPatchLogReport.Report(o), 0;
            for (var [, f] of i)
            {
                c = f;
                break
            }
        }
        return a.success = !0;
        a.info = "success";
        o.s_step_result = LauncherSerialize_1.LauncherJson.Stringify(a), HotPatchLogReport_1.HotPatchLogReport.Report(o);
        RemoteConfig_1.RemoteInfo.NewConfig = c, !r && RemoteConfig_1.RemoteInfo.NewConfig.UpdateTime > e && LauncherStorageLib_1.LauncherStorageLib.SetDeviceSaved(LauncherStorageLib_1.ELauncherStorageDeviceKey.RemoteVersionUpdate, RemoteConfig_1.RemoteInfo.NewConfig.UpdateTime), 4
    }
    async QSr(e = !1)
    {
        var t, i, r;
        o = UE.BlueprintPathsLibrary.ProjectConfigDir() + "Kuro/RConfig.ini";
        a = (0, puerts_1.$ref)(void 0);
        n = (0, puerts_1.$ref)(void 0);
        return UE.BlueprintPathsLibrary.FileExists(o) && UE.KuroStaticLibrary.LoadFileToString(a, o) && UE.KuroLauncherLibrary.Decrypt((0, puerts_1.$unref)(a), n) ? (LauncherLog_1.LauncherLog.Info("灰度转版本..."); RemoteConfig_1.RemoteInfo.NewConfig = JSON.parse((0, puerts_1.$unref)(n)), RemoteConfig_1.RemoteInfo.NewTierConfig.clear(); RemoteConfig_1.RemoteInfo.ActiveTier = LauncherDeviceTierLib_1.ETier.None, 4) : (a = `${o=BaseConfigController_1.BaseConfigController.GetMixUri()}/${this.KSr.GetPlatform()}/config.json`, UrlPrefixDownload_1.UrlPrefixSelector.Init(); this.jSr || (UrlPrefixDownload_1.UrlPrefixSelector.Reset(); this.jSr = !0); n = UrlPrefixDownload_1.UrlPrefixSelector.GetAllPrefixList(), (i = new HotPatchLogReport_1.HotPatchLog).s_step_id = "start_download_remote_config", HotPatchLogReport_1.HotPatchLogReport.Report(i); i = {
            success: !0
        }, (r = new HotPatchLogReport_1.HotPatchLog).s_step_id = "end_download_remote_config", void 0 === (t = LauncherStorageLib_1.LauncherStorageLib.GetDeviceSaved(LauncherStorageLib_1.ELauncherStorageDeviceKey.RemoteVersionUpdate, 0)) ? (LauncherLog_1.LauncherLog.Info("获取远程配置上次更新的本地记录失败！"); i.success = !1; i.info = "failed, can not get the last remote config update time from local record."; r.s_step_result = LauncherSerialize_1.LauncherJson.Stringify(i), HotPatchLogReport_1.HotPatchLogReport.Report(r), 1) : (i = new Map; r = await this.yza(n, a, i), 4 !== (a = this.Eza(t, r, i, e)) || await this.E3S(o, n) ? a : 5))
    }
    async E3S(t, i)
    {
        if (RemoteConfig_1.RemoteInfo.NewTierConfig.clear(); RemoteConfig_1.RemoteInfo.ActiveTier = LauncherDeviceTierLib_1.ETier.None, RemoteConfig_1.RemoteInfo.IsResourceQualityTierEnabled())
        {
            var r = LauncherDeviceTierLib_1.LauncherDeviceTierLib.GetActiveTier();
            o = LauncherDeviceTierLib_1.LauncherDeviceTierLib.GetDeviceSupportTiers();
            a = Platform_1.Platform.IsMobilePlatform() && r !== LauncherDeviceTierLib_1.ETier.None && !o.includes(r);
            if (a && LauncherLog_1.LauncherLog.Warn("本地资源档位不受当前设备支持，将重新选择档位", ["activeTier", (0, LauncherDeviceTierLib_1.TierToLabel)(r)]); r === LauncherDeviceTierLib_1.ETier.None && Platform_1.Platform.IsWindowsPlatform()) return LauncherLog_1.LauncherLog.Error("分级开关已开启但未取得档位标签（Win 启动器未带 -krqlv 参数？）"), !1;
            let e;
            for (const u of e = a ? Array.from(new Set([r, ...o])) : r !== LauncherDeviceTierLib_1.ETier.None ? void 0 !== HotFixManager_1.HotFixManager.GetTargetResourceQualityTier() ? Array.from(new Set([r, ...o])) : [r] : o)
            {
                var n = (0, LauncherDeviceTierLib_1.TierToLabel)(u);
                c = `${t}/${this.KSr.GetPlatform()}/config_${n.toLowerCase()}.json`;
                _ = new Map;
                c = await this.yza(i, c, _);
                if (!c) return LauncherLog_1.LauncherLog.Error("分级配置拉取失败", ["tier", n]), !1;
                if (c.PackageVersion !== RemoteConfig_1.RemoteInfo.NewConfig.PackageVersion) return LauncherLog_1.LauncherLog.Error("分级配置母包版本与common不一致（CDN可能未刷新）", ["tier", n], ["tierPkg", c.PackageVersion], ["pkg", RemoteConfig_1.RemoteInfo.NewConfig.PackageVersion]), !1;
                RemoteConfig_1.RemoteInfo.NewTierConfig.set(u, c)
            }
            RemoteConfig_1.RemoteInfo.ActiveTier = a ? LauncherDeviceTierLib_1.ETier.None : r, LauncherLog_1.LauncherLog.Info("分级配置拉取成功", ["activeTier", (0, LauncherDeviceTierLib_1.TierToLabel)(RemoteConfig_1.RemoteInfo.ActiveTier) || "(未选定)"], ["count", RemoteConfig_1.RemoteInfo.NewTierConfig.size])
        }
        return !0
    }
    async OnAfterResolveManifests(e)
    {
        return Promise.resolve()
    }
}
exports.BaseDiffPatchProcedure = BaseDiffPatchProcedure;
//# sourceMappingURL=BaseDiffPatchProcedure.js.map
