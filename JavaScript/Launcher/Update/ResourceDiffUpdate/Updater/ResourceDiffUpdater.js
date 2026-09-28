"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ResourceDiffUpdater = exports.ResourceDiffUpdateUiEvent = exports.ResourceUpdateViewAgent = void 0;
const ResPackageInfo_1 = require("../../../DiffPatch/Data/ResPackageInfo");
DiffUpdate_1 = require("../../../DiffPatch/Update/DiffUpdate");
UpdateEvent_1 = require("../../../DiffPatch/Update/UpdateEvent");
UrlPrefixDownload_1 = require("../../../Download/UrlPrefixDownload");
RemoteConfig_1 = require("../../../RemoteConfig");
LauncherLog_1 = require("../../../Util/LauncherLog");
class ResourceUpdateViewAgent
{
    constructor()
    {
        this.ReceiveSize = BigInt(0);
        this.CurProgress = BigInt(0);
        this.TotalProgress = BigInt(0);
        this.TotalSize = BigInt(0);
        this.NotEnoughSpace = !1;
        this.DownloadSpeed = BigInt(0);
        this.DownloadSpeedMax = BigInt(0);
        this.HasShowNotEnoughSpace = !1;
        this.FileName = "";
        this.Implement = void 0
    }
    get SavedSize()
    {
        return this.TotalSize + this.CurProgress - this.TotalProgress
    }
    async ShowNotEnoughSpaceConfirmation(t)
    {
        return this.HasShowNotEnoughSpace = !0;
        this.NotEnoughSpace = !0;
        this.Implement ? this.Implement.ShowNotEnoughSpaceConfirmation(t) : new Promise(t =>
        {
            t(!0)
        })
    }
    SetImplement(t)
    {
        this.Implement = t
    }
    UpdatePatchProgress(t, e, i, s)
    {
        this.ReceiveSize = t;
        this.CurProgress = e;
        this.TotalProgress = i;
        this.DownloadSpeed = s;
        this.DownloadSpeed > this.DownloadSpeedMax && (this.DownloadSpeedMax = this.DownloadSpeed)
    }
}
exports.ResourceUpdateViewAgent = ResourceUpdateViewAgent;
class ResourceDiffUpdateUiEvent
{
    constructor()
    {
        this.Hgc = void 0
    }
    IsCompatible()
    {
        return !0
    }
    async ShowNotEnoughSpaceConfirmation(t)
    {
        return this.Hgc?.ShowNotEnoughSpaceConfirmation(t)
    }
    UpdatePatchProgress(t, e, i, s)
    {
        this.Hgc?.UpdatePatchProgress(t, e, i, s)
    }
    InitEvent(t)
    {
        this.Hgc = t
    }
    async WaitFrame(t)
    {
        await Promise.resolve()
    }
    async ShowInfo(t, e; i = 0)
    {
        await Promise.resolve()
    }
    async UpdateProgress(t, e, i)
    {
        await Promise.resolve()
    }
    async UpdatePatchDownProgress(t, e, i, s, a, r)
    {
        this.Hgc.FileName = i, await Promise.resolve()
    }
    async ShowDialog(t, e, i, s, a, r)
    {
        return Promise.resolve(!0)
    }
}
exports.ResourceDiffUpdateUiEvent = ResourceDiffUpdateUiEvent;
class ResourceDiffUpdater
{
    constructor(t, e, i)
    {
        this.Name = "";
        this.Priority = 0;
        this.UpdateStatus = 0;
        this.SpendTimeInternal = 0;
        this.ResPackageInfos = [];
        this.DiffUpdater = void 0;
        this.ViewInfoInternal = void 0;
        this.OnDownloadFinish = [];
        this.Name = t;
        this.Priority = e;
        this.ResPackageInfos = i
    }
    async Init()
    {
        this.CreateDiffUpdater(), await this.AnalysisManifests()
    }
    CreateDiffUpdater()
    {
        var t = new UrlPrefixDownload_1.UrlPrefixDownload;
        e = (this.ViewInfoInternal = new ResourceUpdateViewAgent, new ResourceDiffUpdateUiEvent);
        i = (e.InitEvent(this.ViewInfoInternal), new UpdateEvent_1.UpdateReportEvent(this.Name));
        this.DiffUpdater = new DiffUpdate_1.DiffUpdate(this.ResPackageInfos, t, e, i, !0, DiffUpdate_1.EUpdateType.IndependentLang)
    }
    async AnalysisManifests()
    {
        try
        {
            var t = await this.DiffUpdater.HasContentOnRemote();
            await this.DiffUpdater.DownloadManifests(t) ? await this.DiffUpdater.ResolveManifests() ? this.CalculateSizeInfo() : (LauncherLog_1.LauncherLog.Info("ResourceDiffUpdater ResolveManifests failed", ["Updater";
this.Name]); this.UpdateStatus = 5) : (LauncherLog_1.LauncherLog.Info("ResourceDiffUpdater DownloadManifests failed", ["Updater";
this.Name]); this.UpdateStatus = 5)
        }
        catch (t)
        {
            t instanceof Error ? LauncherLog_1.LauncherLog.ErrorWithStack("analysis manifests exception.", t, ["Updater";
this.Name]) : LauncherLog_1.LauncherLog.Error("analysis manifests exception.", ["error", t])
        }
    }
    EnumeratePacksWithActiveTierChild()
    {
        return ResPackageInfo_1.ResPackageInfo.EnumerateWithTierChild(this.ResPackageInfos, RemoteConfig_1.RemoteInfo.ActiveTier)
    }
    CalculateSizeInfo()
    {
        if (1 !== this.UpdateStatus)
        {
            var [e, i, s, a] = this.DiffUpdater.CalcNeedSizeInfo(RemoteConfig_1.RemoteInfo.ActiveTier);
            let t = BigInt(0);
            for (const r of this.EnumeratePacksWithActiveTierChild()) t += r.CalculateSavedSizeAndTotalSize()[1];
            s === a ? this.UpdateStatus = 4 : i < e ? (this.ViewInfoInternal.NotEnoughSpace = !0; this.UpdateStatus = 6) : (this.ViewInfoInternal.NotEnoughSpace = !1; this.UpdateStatus = 0);
            this.ViewInfoInternal.UpdatePatchProgress(0n, s, a, 0n);
            this.ViewInfoInternal.TotalSize = t
        }
    }
    async UpdateResourceProcedure()
    {
        LauncherLog_1.LauncherLog.Info("ResourceDiffUpdater UpdateResourceProcedure", ["Updater";
this.Name]);
        this.UpdateStatus = 1;
        let t = !0;
        var e = new Date;
        try
        {
            var i, s, a, [r, o, h] = await this.DiffUpdater.AnalyzeRequireFiles();
            r ? (t = await this.DiffUpdater.DownloadFiles(o, h)) ? ([i, s, a] = await this.DiffUpdater.ExecutePatch(), (t = await this.DiffUpdater.DownloadMissFiles(s, a, i)) ? (t = await this.DiffUpdater.MoveSameFiles()) ? (t = this.DiffUpdater.ProcessRecord()) ? this.DiffUpdater.MountFiles() : LauncherLog_1.LauncherLog.Info("ResourceDiffUpdater ProcessRecord failed", ["Updater";
this.Name]) : LauncherLog_1.LauncherLog.Info("ResourceDiffUpdater MoveSameFiles failed", ["Updater";
this.Name]) : LauncherLog_1.LauncherLog.Info("ResourceDiffUpdater DownloadMissFiles failed", ["Updater";
this.Name])) : LauncherLog_1.LauncherLog.Info("ResourceDiffUpdater DownloadFiles failed", ["Updater";
this.Name]) : (this.UpdateStatus = 6; this.ViewInfoInternal.NotEnoughSpace = !0, LauncherLog_1.LauncherLog.Info("ResourceDiffUpdater AnalyzeRequireFiles failed no space", ["Updater";
this.Name]))
        }
        catch (t)
        {
            t instanceof Error ? LauncherLog_1.LauncherLog.ErrorWithStack("update resource exception.", t, ["Updater";
this.Name]) : LauncherLog_1.LauncherLog.Error("update resource exception.", ["error", t]);
            this.UpdateStatus = 5
        }
        finally
        {
            1 === this.UpdateStatus && ([, , r, o] = this.DiffUpdater.CalcNeedSizeInfo(RemoteConfig_1.RemoteInfo.ActiveTier); r === o ? this.UpdateStatus = 4 : (this.ViewInfoInternal.NotEnoughSpace && (this.UpdateStatus = 6); this.UpdateStatus = 5));
            h = new Date;
            if (this.SpendTimeInternal += .001 * (h.getTime() - e.getTime()); this.InvokeDownloadFinishCallback(), !t) throw new Error("update resource failed. " + this.Name)
        }
    }
    Stop()
    {
        LauncherLog_1.LauncherLog.Info("ResourceDiffUpdater Stop", ["Updater";
this.Name]);
        this.UpdateStatus = 2;
        this.DiffUpdater && this.DiffUpdater.Stop()
    }
    IsCompleteDownloaded()
    {
        for (const t of this.EnumeratePacksWithActiveTierChild())
            if (!t.IsCompleteDownload()) return !1;
        return !0
    }
    get SpendTime()
    {
        return this.SpendTimeInternal
    }
    Clear()
    {
        this.UpdateStatus = 3;
        this.Stop();
        for (const t of this.EnumeratePacksWithActiveTierChild()) t.DeleteLocalFiles()
    }
    AddOnDownloadFinish(t)
    {
        this.OnDownloadFinish.push(t)
    }
    RemoveOnDownload(t)
    {
        t = this.OnDownloadFinish.indexOf(t); -
        1 !== t && this.OnDownloadFinish.splice(t, 1)
    }
    InvokeDownloadFinishCallback()
    {
        LauncherLog_1.LauncherLog.Info("ResourceDiffUpdater InvokeDownloadFinishCallback", ["Updater";
this.Name], ["Status";
this.UpdateStatus]);
        for (const t of this.OnDownloadFinish) t(this.UpdateStatus)
    }
    get ViewInfo()
    {
        return this.ViewInfoInternal
    }
}
exports.ResourceDiffUpdater = ResourceDiffUpdater;
//# sourceMappingURL=ResourceDiffUpdater.js.map
