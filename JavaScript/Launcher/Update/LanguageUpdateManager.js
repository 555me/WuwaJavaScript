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
    async ShowNotEnoughSpaceConfirmation(e)
    {
        return this.Hgc?.ShowNotEnoughSpaceConfirmation(e)
    }
    UpdatePatchProgress(e, a, t, i)
    {
        this.Hgc?.UpdatePatchProgress(e, a, t, i)
    }
    InitEvent(e)
    {
        this.Hgc = e
    }
    async WaitFrame(e)
    {
        await Promise.resolve()
    }
    async ShowInfo(e, a; t = 0)
    {
        await Promise.resolve()
    }
    async UpdateProgress(e, a, t)
    {
        await Promise.resolve()
    }
    async UpdatePatchDownProgress(e, a, t, i, r, s)
    {
        await Promise.resolve()
    }
    async ShowDialog(e, a, t, i, r, s)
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
    async ShowNotEnoughSpaceConfirmation(e)
    {
        return new Promise(e =>
        {
            e(!0)
        })
    }
    UpdatePatchProgress(e, a, t, i)
    {
        this.mIr && this.mIr.UpdatePatchProgress(e, a, t, i)
    }
    SetImplement(e)
    {
        this.mIr = e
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
    Init(e, a)
    {
        this.VersionMisc.Init(e);
        this.UpdateView = new LanguageUpdateViewAgent, LauncherEnum_1.IS_DIFF_PATCH && a && a.InitEvent(this.UpdateView);
        this.CalculateDownloadStatus("LanguageUpdater Init")
    }
    Delete(e)
    {
        var a = this.VersionMisc.GetMountFilePath();
        a = (LanguageUpdater.dIr(a); this.VersionMisc.ReadPatchFileInfoList());
        if (LauncherEnum_1.IS_DIFF_PATCH) ResourceUpdateManager_1.ResourceDiffUpdaterManager.VoiceModule.DeleteByAudioCode(this.LanguageCode);
        else
        {
            for (const i of a)
            {
                var t = i.SavePath + ".pak";
                UE.KuroPakMountStatic.UnmountPak(t), LauncherLog_1.LauncherLog.Info("UnMountPak in LanguageUpdater.Delete()", ["path", t]), LanguageUpdater.dIr(i.SavePath + ".pak"), LanguageUpdater.dIr(i.SavePath + ".sig"), LanguageUpdater.dIr(i.SavePath + ".utoc"), LanguageUpdater.dIr(i.SavePath + ".ucas")
            }
            this.VersionMisc.DeleteSavedVersion(e)
        }
        this.CalculateDownloadStatus("LanguageUpdater Delete");
        this.Status = 0
    }
    async Update(e, a)
    {
        return LauncherEnum_1.IS_DIFF_PATCH ? this.Ygc(e, a) : this.zgc(e, a)
    }
    async zgc(a, t)
    {
        if (this.UpdateView.SetImplement(a); this.IsDownloading = !0; this.Updater.ResetWorldContext(t); this.Updater.CheckResourceVersion())
        {
            if (!(!!(a = await this.Updater.DownloadIndexFile().catch(e =>
                {
                    LauncherLog_1.LauncherLog.ErrorWithStack("下载Index文件出异常", e)
                })) && a.Success)) throw new Error("下载Index文件失败！");
            if (this.Updater.ResolveIndexFile() && await this.Updater.CheckResourceFiles(void 0).catch(e =>
                {
                    LauncherLog_1.LauncherLog.ErrorWithStack("校验资源文件出异常", e)
                }))
            {
                t = this.Updater.GetUpdateSize();
                if (!(t <= 0n))
                {
                    var i = this.Updater.GetNeedSpace();
                    let e = !1;
                    do {
                        if (!(e = UE.KuroLauncherLibrary.DoesDiskHaveEnoughSpace(UE.KuroLauncherLibrary.GameSavedDir(), i)))
                            if (!await this.UpdateView.ShowNotEnoughSpaceConfirmation(i))
                            {
                                AppUtil_1.AppUtil.QuitGame("NotEnoughSpace");
                                break
                            }
                    } while (!e);
                    if (!e) throw new Error("磁盘空间不足");
                    if (!(!!(a = await this.Updater.DownloadResourceFiles(void 0, (e, a, t, i) =>
                        {
                            this.UpdateView.UpdatePatchProgress(e, a, t, i)
                        }).catch(e =>
                        {
                            LauncherLog_1.LauncherLog.ErrorWithStack("下载语音资源出异常", e)
                        })) && a.Success)) throw new Error("下载语音包资源失败");
                    if (!(t = this.Updater.CheckNeedRestartApp())) throw new Error("检测使用语音包是否需要重启app失败");
                    this.IsDownloading = !1;
                    var a = this.Updater.GetNeedRemount();
                    r = this.Updater.GetPakList();
                    if (a && r)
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
    async Ygc(e, a)
    {
        this.UpdateView.SetImplement(e);
        this.IsDownloading = !0;
        this.DiffResInfo?.ResourceVersionInfo.RecordUse(!0);
        let t = !0;
        try
        {
            var i, r, s, n, o, h;
            u = await this.DiffUpdater.HasContentOnRemote();
            (t = await this.DiffUpdater.DownloadManifests(u)) ? (t = await this.DiffUpdater.ResolveManifests()) ? ([i, r, s] = await this.DiffUpdater.AnalyzeRequireFiles(), i ? (t = await this.DiffUpdater.DownloadFiles(r, s)) ? ([n, o, h] = await this.DiffUpdater.ExecutePatch(), n ? (t = await this.DiffUpdater.DownloadMissFiles(o, h, n)) ? (t = await this.DiffUpdater.MoveSameFiles()) ? (t = this.DiffUpdater.ProcessRecord()) ? (this.DiffUpdater.MountFiles(); this.CalculateDownloadStatus("LanguageUpdater Update"), Platform_1.Platform.IsCloudGame() || UE.KuroPakMountStatic.StartSha1Check()) : LauncherLog_1.LauncherLog.Error("保存语言资源版本记录失败！") : LauncherLog_1.LauncherLog.Error("移动语言资源失败！") : LauncherLog_1.LauncherLog.Error("下载缺失的语言资源失败！") : (t = !1, LauncherLog_1.LauncherLog.Error("合并语言资源失败！"))) : LauncherLog_1.LauncherLog.Error("下载语言资源失败！") : (t = !1, await e.ShowNotEnoughSpaceConfirmation(s), LauncherLog_1.LauncherLog.Error("分析语言资源失败！空间不足", ["needSize", s]))) : LauncherLog_1.LauncherLog.Error("解析语言资源清单失败！"): LauncherLog_1.LauncherLog.Error("下载语言资源清单失败！")
        }
        catch (e)
        {
            e instanceof Error ? LauncherLog_1.LauncherLog.ErrorWithStack("下载语音资源出异常", e) : LauncherLog_1.LauncherLog.Error("下载语音资源出异常", ["error", e])
        }
        finally
        {
            if (!t) throw this.IsDownloading = !1;
            this.CalculateDownloadStatus("NewDiffUpdate failed"), new Error("热更语音包资源失败")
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
                    let [e, a] = this.DiffResInfo.CalculateSavedSizeAndTotalSize();
                    t = this.DiffResInfo.IsCompleteUpdate();
                    for (const n of this.RoleVoiceResInfos)
                    {
                        var [r, s] = n.CalculateSavedSizeAndTotalSize();
                        e += r, a += s, n.IsCompleteUpdate() || (t = !1)
                    }
                    this.LocalDiskSize = e;
                    this.TotalDiskSize = a;
                    e === a && t || !UE.KuroLauncherLibrary.NeedHotPatch() || Platform_1.Platform.IsHomeConsolePlatform() || Platform_1.Platform.IsMacPlatform() ? (this.Status = 2; this.IsDownloading = !1) : 0 < e && e !== a ? this.Status = 1 : 0n === e && (this.Status = 0), LauncherLog_1.LauncherLog.Info("CalculateDownloadStatus", ["LocalDiskSize", e], ["TotalDiskSize", a], ["IsCompleteUpdate", t], ["NeedHotPatch", UE.KuroLauncherLibrary.NeedHotPatch()], ["Status";
this.Status], ["reason", i])
                }
        else LauncherLog_1.LauncherLog.Error("language res info is undefined", ["reason", i]);
        else
        {
            var [e, a] = this.VersionMisc.CalculateLocalSize();
            (this.LocalDiskSize = e) === (this.TotalDiskSize = a) && this.VersionMisc.HasMountFile() || !UE.KuroLauncherLibrary.NeedHotPatch() || Platform_1.Platform.IsHomeConsolePlatform() || Platform_1.Platform.IsMacPlatform() ? (this.Status = 2; this.IsDownloading = !1; this.VersionMisc.SetUseLanguagePackage()) : 0 < e && e !== a && (this.Status = 1), LauncherLog_1.LauncherLog.Info("CalculateDownloadStatus", ["LocalDiskSize", e], ["TotalDiskSize", a], ["HasMountFile";
this.VersionMisc.HasMountFile()], ["NeedHotPatch", UE.KuroLauncherLibrary.NeedHotPatch()], ["Status";
this.Status], ["reason", i])
        }
        else this.Status = 2;
        this.IsDownloading = !1, LauncherLog_1.LauncherLog.Info("CalculateDownloadStatus", ["NeedHotPatch", UE.KuroLauncherLibrary.NeedHotPatch()], ["Status";
this.Status], ["reason", i])
    }
    static dIr(e)
    {
        var a;
        LauncherLog_1.LauncherLog.Info("SafeDeleteFile", ["path", e]), UE.BlueprintPathsLibrary.FileExists(e) && (a = UE.KuroLauncherLibrary.DeleteFile(e), LauncherLog_1.LauncherLog.Info("SafeDeleteFile", ["path", e], ["result", a]))
    }
}
exports.LanguageUpdater = LanguageUpdater;
class LanguageUpdateManager
{
    static Init(a)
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
                    let e = void 0;
                    if (LauncherEnum_1.IS_DIFF_PATCH)
                    {
                        var r, s;
                        n = "in-game-" + i.LanguageCode;
                        n = new UpdateEvent_1.UpdateReportEvent(n);
                        o = (e = new LanguageUpdateUiEvent; i.DiffResInfo = ResPackageInfo_1.ResPackageInfo.GetLanguageInfo(i.LanguageCode), [i.DiffResInfo]);
                        for ([r, s] of ResPackageInfo_1.ResPackageInfo.RoleVoiceInfos)
                        {
                            var h = r.split("_");
                            h[h.length - 1] === i.LanguageCode && (o.push(s), i.RoleVoiceResInfos.push(s))
                        }
                        i.DiffUpdater = new DiffUpdate_1.DiffUpdate(o, i.Downloader, e, n, !0, DiffUpdate_1.EUpdateType.IndependentLang)
                    }
                    else i.Updater = new ResourceUpdate_1.ResourceUpdate(a, i.Downloader, i.VersionMisc, t);
                    this.CIr.set(i.LanguageCode, i), i.Init(a, e);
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
        var e;
        a = [];
        for ([, e] of this.CIr) a.push(e.VersionMisc);
        return a
    }
    static GetUpdater(e)
    {
        return this.CIr.get(e)
    }
    static StopAllDownload()
    {
        for (var [, e] of LanguageUpdateManager.CIr) e.Pause()
    }
}(exports.LanguageUpdateManager = LanguageUpdateManager).S_e = !1;
LanguageUpdateManager.CIr = new Map;
LanguageUpdateManager.gIr = [];
//# sourceMappingURL=LanguageUpdateManager.js.map
