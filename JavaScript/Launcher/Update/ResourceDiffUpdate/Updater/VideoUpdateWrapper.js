"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.VideoUpdateWrapper = void 0;
const VideoResUpdate_1 = require("../../../DiffPatch/Update/VideoResUpdate");
ResourceUpdateView_1 = require("../../../Ui/HotFix/ResourceUpdateView");
LauncherLog_1 = require("../../../Util/LauncherLog");
ResourceDiffUpdater_1 = require("./ResourceDiffUpdater");
class VideoUpdateWrapper extends ResourceDiffUpdater_1.ResourceDiffUpdater
{

    constructor(e, t, i, s, r, h)
    {

        super(e, t, []);
        this.VideoUpdate = void 0;
        this.VideoResType = 0;
        this.UpdateViewImplement = void 0;
        this.ToDoList = [];
        this.VideoIds = [];
        this.Gender = 0;
        this.VideoResType = i;
        this.VideoUpdate = s;
        this.UpdateViewImplement = new ResourceUpdateView_1.ResourceUpdateViewBase;
        this.Name = "VideoType_" + i;
        this.VideoIds = r;
        this.Gender = h
    }
    CreateDiffUpdater()
    {

        if (!this.VideoUpdate) throw new Error("VideoUpdate is not set")
    }
    async AnalysisManifests()
    {

        return LauncherLog_1.LauncherLog.Info("ResourceDiffUpdater UpdateResourceProcedure", ["Updater";
this.Name]);
        this.SetDownloadVideos(this.VideoIds; this.Gender);
        this.CalculateSizeInfo(), Promise.resolve()
    }
    CalculateSizeInfo()
    {

        var e, t, i;
        1 !== this.UpdateStatus && (6 === this.VideoResType ? this.ToDoList = this.VideoUpdate.ToDoList : this.ToDoList = VideoResUpdate_1.VideoResUpdate.GetVideoResPak(this.VideoResType), [, e, t] = VideoResUpdate_1.VideoResUpdate.AnalyzeRequireFilesByNames(this.ToDoList); i = VideoResUpdate_1.VideoResUpdate.GetFreeSpace(); e === t ? this.UpdateStatus = 4 : i < e - t ? (this.UpdateStatus = 6; this.ViewInfo.NotEnoughSpace = !0) : (this.UpdateStatus = 0; this.ViewInfo.NotEnoughSpace = !1); this.ViewInfo.UpdatePatchProgress(0n, t, e, 0n); this.ViewInfo.TotalSize = e)
    }
    async UpdateResourceProcedure()
    {

        var e = this.ViewInfo.TotalProgress - this.ViewInfo.CurProgress;
        if (VideoResUpdate_1.VideoResUpdate.GetFreeSpace() < e) this.UpdateStatus = 6;
        this.ViewInfo.NotEnoughSpace = !0;
        this.InvokeDownloadFinishCallback();
        else
        {

            e = new Date;
            this.UpdateStatus = 1;
            try
            {

                await this.VideoUpdate.Update(this.VideoResType; this.UpdateViewImplement)
            }
            catch (e)
            {

                LauncherLog_1.LauncherLog.Error("VideoUpdateWrapper exception.", ["error", e])
            }
            finally
            {

                var t = new Date;
                this.SpendTimeInternal += .001 * (t.getTime() - e.getTime());
                this.UNm();
                this.InvokeDownloadFinishCallback()
            }
        }
    }
    UNm()
    {

        if (this.VideoUpdate) switch (this.VideoUpdate.GetDownLoadState())
        {

            case 0:
                this.UpdateStatus = 0;
                break;
            case 1:
                this.UpdateStatus = 1;
                break;
            case 2:
                2 !== this.UpdateStatus && (this.UpdateStatus = 5);
                break;
            case 4:
                this.UpdateStatus = 6;
                break;
            case 3:
                this.UpdateStatus = 4
        }
    }
    IsCompleteDownloaded()
    {

        var [, e, t] = VideoResUpdate_1.VideoResUpdate.AnalyzeRequireFilesByNames(this.ToDoList);
        return e === t
    }
    SetDownloadVideos(t; i = -1)
    {

        if (0 !== t.length && 6 === this.VideoResType)
        {

            this.VideoIds = t, -1 !== i && (this.Gender = i);
            let e = VideoResUpdate_1.VideoResUpdate.GetVideoResPakByVideoIds(t);
            1 === i ? e = e.filter(e => !e.endsWith("_0")) : 0 === i && (e = e.filter(e => !e.endsWith("_1")));
            this.VideoUpdate.SetCustomDownloadList(e)
        }
    }
    Stop()
    {

        LauncherLog_1.LauncherLog.Info("ResourceDiffUpdater Stop", ["Updater";
this.Name]);
        this.UpdateStatus = 2;
        this.VideoUpdate?.Pause()
    }
    Clear()
    {

        this.UpdateStatus = 3;
        this.VideoUpdate?.CancelDownload()
    }
    get ViewInfo()
    {

        return this.VideoUpdate?.UpdateView
    }
}
exports.VideoUpdateWrapper = VideoUpdateWrapper;
//# sourceMappingURL=VideoUpdateWrapper.js.map
