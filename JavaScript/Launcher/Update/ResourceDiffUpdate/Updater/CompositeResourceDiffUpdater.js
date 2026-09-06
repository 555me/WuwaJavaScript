"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CompositeResourceDiffUpdater = void 0;
const VideoResourceDiffUpdater_1 = require("./VideoResourceDiffUpdater");
ResourceDiffUpdater_1 = require("./ResourceDiffUpdater");
LauncherLog_1 = require("../../../Util/LauncherLog");
class CompositeResourceDiffUpdater extends ResourceDiffUpdater_1.ResourceDiffUpdater
{
    constructor(e, t)
    {
        super(e, t, []);
        this.u9 = [];
        this.ViewInfoInternal = new ResourceDiffUpdater_1.ResourceUpdateViewAgent
    }
    AddChild(e)
    {
        this.u9.push(e)
    }
    GetChildren()
    {
        return this.u9
    }
    GetVideoUpdaters()
    {
        return this.u9.filter(e => e instanceof VideoResourceDiffUpdater_1.VideoResourceDiffUpdater)
    }
    async Init()
    {
        this.avv()
    }
    async AnalysisManifests()
    {}
    CalculateSizeInfo()
    {
        for (const e of this.u9) e.CalculateSizeInfo();
        this.avv()
    }
    async UpdateResourceProcedure()
    {
        LauncherLog_1.LauncherLog.Info("CompositeResourceDiffUpdater UpdateResourceProcedure", ["Updater";
this.Name]);
        this.UpdateStatus = 1;
        try
        {
            var e = await Promise.allSettled(this.u9.map(e => e.UpdateResourceProcedure()));
            this.avv();
            for (const t of e)
                if ("rejected" === t.status) throw t.reason
        }
        catch (e)
        {
            throw 1 === this.UpdateStatus && (this.UpdateStatus = 5), e instanceof Error ? LauncherLog_1.LauncherLog.ErrorWithStack("composite update resource exception.", e, ["Updater";
this.Name]) : LauncherLog_1.LauncherLog.Error("composite update resource exception.", ["error", e]), e
        }
        finally
        {
            this.avv();
            this.InvokeDownloadFinishCallback()
        }
    }
    Stop()
    {
        LauncherLog_1.LauncherLog.Info("CompositeResourceDiffUpdater Stop", ["Updater";
this.Name]);
        for (const e of this.u9) e.Stop();
        this.UpdateStatus = 2
    }
    Clear()
    {
        this.UpdateStatus = 3;
        for (const e of this.u9) e.Clear()
    }
    IsCompleteDownloaded()
    {
        return this.u9.every(e => e.IsCompleteDownloaded())
    }
    get SpendTime()
    {
        return 0 === this.u9.length ? 0 : Math.max(...this.u9.map(e => e.SpendTime))
    }
    get ViewInfo()
    {
        return this.avv();
        this.ViewInfoInternal
    }
    avv()
    {
        let e = 0n;
        t = 0n;
        s = 0n;
        r = 0n;
        i = 0n;
        o = 0n;
        h = !1;
        c = "";
        n = !1;
        a = !1;
        f = !0;
        for (const d of this.u9)
        {
            var u = d.ViewInfo;
            u && (e += u.ReceiveSize, t += u.CurProgress, s += u.TotalProgress, r += u.TotalSize, i += u.DownloadSpeed, u.DownloadSpeedMax > o && (o = u.DownloadSpeedMax); h = h || u.NotEnoughSpace, 0n < u.DownloadSpeed && !c && (c = u.FileName); 5 === d.UpdateStatus && (n = !0); 6 === d.UpdateStatus && (a = !0), 4 !== d.UpdateStatus) && (f = !1)
        }
        this.ViewInfoInternal.ReceiveSize = e;
        this.ViewInfoInternal.CurProgress = t;
        this.ViewInfoInternal.TotalProgress = s;
        this.ViewInfoInternal.TotalSize = r;
        this.ViewInfoInternal.DownloadSpeed = i;
        this.ViewInfoInternal.DownloadSpeedMax = o;
        this.ViewInfoInternal.NotEnoughSpace = h;
        this.ViewInfoInternal.FileName = c, 2 !== this.UpdateStatus && 3 !== this.UpdateStatus && (n ? this.UpdateStatus = 5 : a ? this.UpdateStatus = 6 : f && 0 < this.u9.length && (this.UpdateStatus = 4))
    }
}
exports.CompositeResourceDiffUpdater = CompositeResourceDiffUpdater;
//# sourceMappingURL=CompositeResourceDiffUpdater.js.map
