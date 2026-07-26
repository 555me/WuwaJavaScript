"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LanguageUpdateManager = exports.LanguageUpdater = exports.LanguageUpdateUiEvent = void 0;
const UE = require("ue");
LauncherEnum_1 = require("../Define/LauncherEnum");
ResPackageInfo_1 = require("../DiffPatch/Data/ResPackageInfo");
DiffUpdate_1 = require("../DiffPatch/Update/DiffUpdate");
UpdateEvent_1 = require("../DiffPatch/Update/UpdateEvent");
UrlPrefixDownload_1 = require("../Download/UrlPrefixDownload");
Platform_1 = require("../Platform/Platform");
LauncherLanguageLib_1 = require("../Util/LauncherLanguageLib");
LauncherLog_1 = require("../Util/LauncherLog");
AppPathMisc_1 = require("./AppPathMisc");
AppUtil_1 = require("./AppUtil");
AppVersionMisc_1 = require("./AppVersionMisc");
ResourceUpdateManager_1 = require("./ResourceDiffUpdate/ResourceUpdateManager");
ResourceUpdate_1 = require("./ResourceUpdate");
class LanguageUpdateUiEvent
{
    constructor()
    {
        this.Hgc = void 0
    }
    IsCompatible()
    {
        return !0
    }
    async ShowNotEnoughSpaceConfirmation(a)
    {
        return this.Hgc?.ShowNotEnoughSpaceConfirmation(a)
    }
    UpdatePatchProgress(a, e, t, i)
    {
        this.Hgc?.UpdatePatchProgress(a, e, t, i)
    }
    InitEvent(a)
    {
        this.Hgc = a
    }
    async WaitFrame(a)
    {
        await Promise.resolve()
    }
    async ShowInfo(a, e; t = 0)
    {
        await Promise.resolve()
    }
    async UpdateProgress(a, e, t)
    {
        await Promise.resolve()
    }
    async UpdatePatchDownProgress(a, e, t, i, r, s)
    {
        await Promise.resolve()
    }
    async ShowDialog(a, e, t, i, r, s)
    {
        throw await Promise.resolve(), new Error("语言下载不实现，弹对话框。需要弹对话框，即失败！")
    }
}
exports.LanguageUpdateUiEvent = LanguageUpdateUiEvent;
class LanguageUpdateViewAgent
{
    constructor()
    {
        this.mIr = void 0
    }
    async ShowNotEnoughSpaceConfirmation(a)
    {
        return new Promise(a =>
        {
            a(!0)
        })
    }
    UpdatePatchProgress(a, e, t, i)
    {
        this.mIr && this.mIr.UpdatePatchProgress(a, e, t, i)
    }
    SetImplement(a)
    {
        this.mIr = a
    }
}
class LanguageUpdater
{
    constructor()
    {
        this.Status = 0;
        this.IsDownloading = !1;
        this.LocalDiskSize = BigInt(0);
        this.TotalDiskSize = BigInt(0);
        this.LanguageCode = "";
        this.Downloader = void 0;
        this.Updater = void 0;
        this.DiffUpdater = void 0;
        this.VersionMisc = void 0;
        this.DiffResInfo = void 0;
        this.RoleVoiceResInfos = [];
        this.UpdateView = void 0
    }
    Init(a, e)
    {
        this.VersionMisc.Init(a);
        this.UpdateView = new LanguageUpdateViewAgent, LauncherEnum_1.IS_DIFF_PATCH && e && e.InitEvent(this.UpdateView);
        this.CalculateDownloadStatus("LanguageUpdater Init")
    }
    Delete(a)
    {
        var e = this.VersionMisc.GetMountFilePath();
        e = (LanguageUpdater.dIr(e); this.VersionMisc.ReadPatchFileInfoList());
        if (LauncherEnum_1.IS_DIFF_PATCH) ResourceUpdateManager_1.ResourceDiffUpdaterManager.VoiceModule.DeleteByAudioCode(this.LanguageCode);
        else
        {
            for (const i of e)
            {
                var t = i.SavePath + ".pak";
                UE.KuroPakMountStatic.UnmountPak(t), LauncherLog_1.LauncherLog.Info("UnMountPak in LanguageUpdater.Delete()", ["path", t]), LanguageUpdater.dIr(i.SavePath + ".pak"), LanguageUpdater.dIr(i.SavePath + ".sig"), LanguageUpdater.dIr(i.SavePath + ".utoc"), LanguageUpdater.dIr(i.SavePath + ".ucas")
            }
            this.VersionMisc.DeleteSavedVersion(a)
        }
        this.CalculateDownloadStatus("LanguageUpdater Delete");
        this.Status = 0
    }
    async Update(a, e)
    {
        return LauncherEnum_1.IS_DIFF_PATCH ? this.Ygc(a, e) : this.zgc(a, e)
    }
    async zgc(e, t)
    {
        if (this.UpdateView.SetImplement(e); this.IsDownloading = !0; this.Updater.ResetWorldContext(t); this.Updater.CheckResourceVersion())
        {
            if (!(!!(e = await this.Updater.DownloadIndexFile().catch(a =>
                {
                    LauncherLog_1.LauncherLog.ErrorWithStack("下载Index文件出异常", a)
                })) && e.Success)) throw new Error("下载Index文件失败！");
            if (this.Updater.ResolveIndexFile() && await this.Updater.CheckResourceFiles(void 0).catch(a =>
                {
                    LauncherLog_1.LauncherLog.ErrorWithStack("校验资源文件出异常", a)
                }))
            {
                t = this.Updater.GetUpdateSize();
                if (!(t <= 0n))
                {
                    var i = this.Updater.GetNeedSpace();
                    let a = !1;
                    do {
                        if (!(a = UE.KuroLauncherLibrary.DoesDiskHaveEnoughSpace(UE.KuroLauncherLibrary.GameSavedDir(), i)))
                            if (!await this.UpdateView.ShowNotEnoughSpaceConfirmation(i))
                            {
                                AppUtil_1.AppUtil.QuitGame("NotEnoughSpace");
                                break
                            }
                    } while (!a);
                    if (!a) throw new Error("磁盘空间不足");
                    if (!(!!(e = await this.Updater.DownloadResourceFiles(void 0, (a, e, t, i) =>
                        {
                            this.UpdateView.UpdatePatchProgress(a, e, t, i)
                        }).catch(a =>
                        {
                            LauncherLog_1.LauncherLog.ErrorWithStack("下载语音资源出异常", a)
                        })) && e.Success)) throw new Error("下载语音包资源失败");
                    if (!(t = this.Updater.CheckNeedRestartApp())) throw new Error("检测使用语音包是否需要重启app失败");
                    this.IsDownloading = !1;
                    var e = this.Updater.GetNeedRemount();
                    r = this.Updater.GetPakList();
                    if (e && r)
                    {
                        for (const n of r)
                        {
                            var s = n.SavePath + ".pak";
                            UE.KuroPakMountStatic.MountPak(s, n.MountOrder), Platform_1.Platform.IsCloudGame() || UE.KuroPakMountStatic.AddSha1Check(s, n.PakSha1)
                        }
                        this.CalculateDownloadStatus("LanguageUpdater Update"), Platform_1.Platform.IsCloudGame() || UE.KuroPakMountStatic.StartSha1Check()
                    }
                    if (!t) throw new Error("热更语音包资源失败")
                }
            }
        }
    }
    async Ygc(a, e)
    {
        this.UpdateView.SetImplement(a);
        this.IsDownloading = !0;
        this.DiffResInfo?.ResourceVersionInfo.RecordUse(!0);
        let t = !0;
        try
        {
            var i, r, s, n, o, h;
            u = await this.DiffUpdater.HasContentOnRemote();
            (t = await this.DiffUpdater.DownloadManifests(u)) ? (t = await this.DiffUpdater.ResolveManifests()) ? ([i, r, s] = await this.DiffUpdater.AnalyzeRequireFiles(), i ? (t = await this.DiffUpdater.DownloadFiles(r, s)) ? ([n, o, h] = await this.DiffUpdater.ExecutePatch(), n ? (t = await this.DiffUpdater.DownloadMissFiles(o, h, n)) ? (t = await this.DiffUpdater.MoveSameFiles()) ? (t = this.DiffUpdater.ProcessRecord()) ? (this.DiffUpdater.MountFiles(); this.CalculateDownloadStatus("LanguageUpdater Update"), Platform_1.Platform.IsCloudGame() || UE.KuroPakMountStatic.StartSha1Check()) : LauncherLog_1.LauncherLog.Error("保存语言资源版本记录失败！") : LauncherLog_1.LauncherLog.Error("移动语言资源失败！") : LauncherLog_1.LauncherLog.Error("下载缺失的语言资源失败！") : (t = !1, LauncherLog_1.LauncherLog.Error("合并语言资源失败！"))) : LauncherLog_1.LauncherLog.Error("下载语言资源失败！") : (t = !1, LauncherLog_1.LauncherLog.Error("分析语言资源失败！"))) : LauncherLog_1.LauncherLog.Error("解析语言资源清单失败！"): LauncherLog_1.LauncherLog.Error("下载语言资源清单失败！")
        }
        catch (a)
        {
            a instanceof Error ? LauncherLog_1.LauncherLog.ErrorWithStack("下载语音资源出异常", a) : LauncherLog_1.LauncherLog.Error("下载语音资源出异常", ["error", a])
        }
        finally
        {
            if (!t) throw new Error("热更语音包资源失败")
        }
    }
    Pause()
    {
        LauncherLog_1.LauncherLog.Info("Pause Language Downloading.");
        this.Downloader.CancelDownload();
        this.IsDownloading = !1;
        this.CalculateDownloadStatus("LanguageUpdater Pause")
    }
    CalculateDownloadStatus(i)
    {
        if (UE.KuroLauncherLibrary.NeedHotPatch())
            if (LauncherEnum_1.IS_DIFF_PATCH)
                if (this.DiffResInfo)
                {
                    let [a, e] = this.DiffResInfo.CalculateSavedSizeAndTotalSize();
                    t = this.DiffResInfo.IsCompleteUpdate();
                    for (const n of this.RoleVoiceResInfos)
                    {
                        var [r, s] = n.CalculateSavedSizeAndTotalSize();
                        a += r, e += s, n.IsCompleteUpdate() || (t = !1)
                    }
                    this.LocalDiskSize = a;
                    this.TotalDiskSize = e;
                    a === e && t || !UE.KuroLauncherLibrary.NeedHotPatch() || Platform_1.Platform.IsHomeConsolePlatform() || Platform_1.Platform.IsMacPlatform() ? (this.Status = 2; this.IsDownloading = !1) : 0 < a && a !== e && (this.Status = 1), LauncherLog_1.LauncherLog.Info("CalculateDownloadStatus", ["LocalDiskSize", a], ["TotalDiskSize", e], ["IsCompleteUpdate", t], ["NeedHotPatch", UE.KuroLauncherLibrary.NeedHotPatch()], ["Status";
this.Status], ["reason", i])
                }
        else LauncherLog_1.LauncherLog.Error("language res info is undefined", ["reason", i]);
        else
        {
            var [a, e] = this.VersionMisc.CalculateLocalSize();
            (this.LocalDiskSize = a) === (this.TotalDiskSize = e) && this.VersionMisc.HasMountFile() || !UE.KuroLauncherLibrary.NeedHotPatch() || Platform_1.Platform.IsHomeConsolePlatform() || Platform_1.Platform.IsMacPlatform() ? (this.Status = 2; this.IsDownloading = !1; this.VersionMisc.SetUseLanguagePackage()) : 0 < a && a !== e && (this.Status = 1), LauncherLog_1.LauncherLog.Info("CalculateDownloadStatus", ["LocalDiskSize", a], ["TotalDiskSize", e], ["HasMountFile";
this.VersionMisc.HasMountFile()], ["NeedHotPatch", UE.KuroLauncherLibrary.NeedHotPatch()], ["Status";
this.Status], ["reason", i])
        }
        else this.Status = 2;
        this.IsDownloading = !1, LauncherLog_1.LauncherLog.Info("CalculateDownloadStatus", ["NeedHotPatch", UE.KuroLauncherLibrary.NeedHotPatch()], ["Status";
this.Status], ["reason", i])
    }
    static dIr(a)
    {
        var e;
        LauncherLog_1.LauncherLog.Info("SafeDeleteFile", ["path", a]), UE.BlueprintPathsLibrary.FileExists(a) && (e = UE.KuroLauncherLibrary.DeleteFile(a), LauncherLog_1.LauncherLog.Info("SafeDeleteFile", ["path", a], ["result", e]))
    }
}
exports.LanguageUpdater = LanguageUpdater;
class LanguageUpdateManager
{
    static Init(e)
    {
        if (!this.S_e)
        {
            var t = new AppPathMisc_1.AppPathMisc;
            for (const u of LauncherLanguageLib_1.LauncherLanguageLib.GetAllLanguageDefines())
                if (!this.CIr.has(u.AudioCode))
                {
                    var i = new LanguageUpdater;
                    i.LanguageCode = u.AudioCode;
                    i.Downloader = new UrlPrefixDownload_1.UrlPrefixDownload;
                    i.VersionMisc = new AppVersionMisc_1.LanguageVersionMisc(i.LanguageCode);
                    let a = void 0;
                    if (LauncherEnum_1.IS_DIFF_PATCH)
                    {
                        var r, s;
                        n = "in-game-" + i.LanguageCode;
                        n = new UpdateEvent_1.UpdateReportEvent(n);
                        o = (a = new LanguageUpdateUiEvent; i.DiffResInfo = ResPackageInfo_1.ResPackageInfo.GetLanguageInfo(i.LanguageCode), [i.DiffResInfo]);
                        for ([r, s] of ResPackageInfo_1.ResPackageInfo.RoleVoiceInfos)
                        {
                            var h = r.split("_");
                            h[h.length - 1] === i.LanguageCode && (o.push(s), i.RoleVoiceResInfos.push(s))
                        }
                        i.DiffUpdater = new DiffUpdate_1.DiffUpdate(o, i.Downloader, a, n, !0, DiffUpdate_1.EUpdateType.IndependentLang)
                    }
                    else i.Updater = new ResourceUpdate_1.ResourceUpdate(e, i.Downloader, i.VersionMisc, t);
                    this.CIr.set(i.LanguageCode, i), i.Init(e, a);
                    this.gIr.push(u.LanguageType)
                } this.S_e = !0
        }
    }
    static GetAllLanguageTypeForAudio()
    {
        return this.gIr
    }
    static GetAllLanguagesVersionMisc()
    {
        var a;
        e = [];
        for ([, a] of this.CIr) e.push(a.VersionMisc);
        return e
    }
    static GetUpdater(a)
    {
        return this.CIr.get(a)
    }
    static StopAllDownload()
    {
        for (var [, a] of LanguageUpdateManager.CIr) a.Pause()
    }
}(exports.LanguageUpdateManager = LanguageUpdateManager).S_e = !1;
LanguageUpdateManager.CIr = new Map;
LanguageUpdateManager.gIr = [];
//# sourceMappingURL=LanguageUpdateManager.js.map
