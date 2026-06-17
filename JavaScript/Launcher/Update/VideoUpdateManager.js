"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.VideoUpdateManager = exports.VideoUpdater = exports.VideoUpdateUiEvent = void 0;
const UE = require("ue"),
    ResPackageInfo_1 = require("../DiffPatch/Data/ResPackageInfo"),
    DiffUpdate_1 = require("../DiffPatch/Update/DiffUpdate"),
    UpdateEvent_1 = require("../DiffPatch/Update/UpdateEvent"),
    VideoResUpdate_1 = require("../DiffPatch/Update/VideoResUpdate"),
    UrlPrefixDownload_1 = require("../Download/UrlPrefixDownload"),
    LauncherLog_1 = require("../Util/LauncherLog"),
    LauncherStorageLib_1 = require("../Util/LauncherStorageLib"),
    LauncherTextLib_1 = require("../Util/LauncherTextLib"),
    ResourceDiffUpdater_1 = require("./ResourceDiffUpdate/Updater/ResourceDiffUpdater");
class VideoUpdateUiEvent extends ResourceDiffUpdater_1.ResourceDiffUpdateUiEvent {
    async ShowDialog(e, t, i, a, s, o) {
        return LauncherLog_1.LauncherLog.Info("VideoUpdate ShowDialog"), Promise.resolve(!0)
    }
}
exports.VideoUpdateUiEvent = VideoUpdateUiEvent;
class VideoUpdater {
    constructor() {
        this.DIe = 0, this.dN1 = void 0, this.YQ1 = void 0, this.mN1 = void 0, this.Downloader = void 0, this
            .DiffUpdater = void 0, this.DiffResInfo = void 0, this.UpdateView = void 0, this.ToDoList = [], this
            .TodoResSizeType = 0, this.cY1 = 0n, this.zpu = 0, this.Jpu = 0
    }
    Init(e) {
        this.UpdateView = new ResourceDiffUpdater_1.ResourceUpdateViewAgent, e && e.InitEvent(this.UpdateView)
    }
    async Update(e, t) {
        if (this.UpdateView.SetImplement(t), 6 !== e && (this.ToDoList = VideoResUpdate_1.VideoResUpdate
                .GetVideoResPak(e)), 0 === this.ToDoList.length) return LauncherLog_1.LauncherLog.Error(
            "下载视频列表为空！"), !(this.DIe = 3);
        this.TodoResSizeType = e;
        let i = !0;
        try {
            var [a, s, o] = VideoResUpdate_1.VideoResUpdate.AnalyzeRequireFilesByNames(this.ToDoList), r = (
                LauncherLog_1.LauncherLog.Info("VideoDown Update Start", ["ResType", e], ["needSize", s], [
                    "savedSize", o
                ], ["resFiles", a]), this.cY1 = VideoResUpdate_1.VideoResUpdate.GetVideoResSize(e), o === s && (
                    this.UpdateView.CurProgress = 0n, this.UpdateView.TotalProgress = 0n), this.UpdateView
                .DownloadSpeedMax = 0n, this.UpdateView.HasShowNotEnoughSpace = !1, this.zpu = Number(s - o) /
                LauncherTextLib_1.NUMBER_MB, new Date), h = (this.DIe = 1, void 0 !== this.dN1 && this.dN1(this
                .DIe), i = await this.DiffUpdater.DownloadFiles(a, s - o), new Date), [, d, n] = (this.Jpu =
                .001 * (h.getTime() - r.getTime()), VideoResUpdate_1.VideoResUpdate.AnalyzeRequireFilesByNames(
                    this.ToDoList));
            return d === n ? this.DIe = 3 : 0 < d && d !== n && (this.DIe = 2, VideoResUpdate_1.VideoResUpdate
                    .GetFreeSpace() + 10n * 1024n * 1024n < d - n) && (LauncherLog_1.LauncherLog.Warn("下载空间不足"),
                    this.DIe = 4, void 0 !== this.YQ1) && this.YQ1(!0), LauncherLog_1.LauncherLog.Info(
                    "VideoDown Update End", ["ResType", e], ["Status", this.DIe], ["success", i]), VideoResUpdate_1
                .VideoResUpdate.ResetResPakDownloadingState(e), void 0 !== this.dN1 && this.dN1(this.DIe), 3 ===
                this.DIe ? (this.ResetDownLoadProgress(), this.UpdateDeviceSave(e), void 0 !== this.mN1 && this.mN1(
                    e), VideoResUpdate_1.VideoResUpdate.MountPaksByName(this.ToDoList)) : LauncherLog_1.LauncherLog
                .Error("下载视频资源出异常,可能是本地Size不足"), i
        } catch (e) {
            return e instanceof Error ? LauncherLog_1.LauncherLog.ErrorWithStack("下载视频资源出异常", e) : LauncherLog_1
                .LauncherLog.Error("下载视频资源出异常", ["error", e]), !1
        } finally {
            if (!i) throw new Error("热更视频资源包资源失败")
        }
    }
    SetCustomDownloadList(e) {
        LauncherLog_1.LauncherLog.Info("设置自定义视频资源下载列表", ["toDoList", e]), this.ToDoList = e
    }
    DoesSavedDirHaveEnoughSpace() {
        var [, e, t] = VideoResUpdate_1.VideoResUpdate.AnalyzeRequireFilesByNames(this.ToDoList);
        return VideoResUpdate_1.VideoResUpdate.GetFreeSpace() + 10n * 1024n * 1024n < e - t ? (LauncherLog_1
            .LauncherLog.Warn("下载空间不足"), [!1, e - t]) : [!0, 0n]
    }
    GetDownLoadState() {
        return this.DIe
    }
    SetDownLoadStateChangeCallBack(e) {
        this.dN1 = e
    }
    SetDownLoadFailedCallBack(e) {
        this.YQ1 = e
    }
    SetDownloadFinishCallBack(e) {
        this.mN1 = e
    }
    GetDownLoadProgress() {
        return [this.UpdateView.ReceiveSize + this.cY1, this.UpdateView.CurProgress + this.cY1 - this.UpdateView
            .TotalProgress, this.cY1, this.UpdateView.DownloadSpeed
        ]
    }
    GetReportLogData() {
        return [Number(this.UpdateView.DownloadSpeedMax) / LauncherTextLib_1.NUMBER_MB, this.zpu, this.Jpu, this
            .UpdateView.HasShowNotEnoughSpace
        ]
    }
    ResetDownLoadProgress() {
        this.cY1 = 0n, this.UpdateView.ReceiveSize = 0n, this.UpdateView.CurProgress = 0n, this.UpdateView
            .TotalProgress = 0n, this.UpdateView.DownloadSpeed = 0n
    }
    SetDownLoadProgress(e, t) {
        this.UpdateView.CurProgress = e, this.UpdateView.TotalProgress = t, this.cY1 = t
    }
    ResetDownLoadState() {
        this.DIe = 0, this.ResetDownLoadProgress()
    }
    Pause() {
        LauncherLog_1.LauncherLog.Info("VideoDown Pause"), this.DiffUpdater?.Stop(), this.DIe = 2, void 0 !== this
            .dN1 && this.dN1(this.DIe)
    }
    CancelDownload() {
        LauncherLog_1.LauncherLog.Info("Cancel Video Downloading."), this.DiffUpdater?.Stop();
        let e = [];
        e = 6 === this.TodoResSizeType ? this.ToDoList : VideoResUpdate_1.VideoResUpdate.GetAllSpecialVideoResPak(
            this.TodoResSizeType);
        const t = ResPackageInfo_1.ResPackageInfo.GetResSaveDir() + "Video/Paks/";
        e.forEach(e => {
            e = t + e;
            UE.BlueprintPathsLibrary.DirectoryExists(e) && UE.KuroLauncherLibrary.DeleteDirectory(e)
        }), this.ResetDownLoadProgress(), this.TodoResSizeType = 0, void(this.DIe = 0) !== this.dN1 && this.dN1(
            this.DIe)
    }
    UpdateDeviceSave(t) {
        if (3 === this.DIe) {
            var i = LauncherStorageLib_1.LauncherStorageLib.GetDeviceSaved(LauncherStorageLib_1
                .ELauncherStorageDeviceKey.UserSelectedVideoUpdate, 0);
            let e = i;
            2 === i && 3 === t ? e = 3 : 2 === i && 4 === t ? e = 4 : 4 === i && 3 === t || 3 === i && 4 === t ? e =
                1 : LauncherLog_1.LauncherLog.Info("视频下载类型和设备存储类型没有变化", ["userSelectedDownload", i], [
                    "videoResSizeType", t
                ]), LauncherLog_1.LauncherLog.Info("保存新下载类型", ["userSelectedDownload", i], [
                    "newUserSelectedDownload", e
                ]), LauncherStorageLib_1.LauncherStorageLib.SetDeviceSaved(LauncherStorageLib_1
                    .ELauncherStorageDeviceKey.UserSelectedVideoUpdate, e)
        }
    }
}
exports.VideoUpdater = VideoUpdater;
class VideoUpdateManager {
    static gN1(e) {
        var t = new VideoUpdater,
            e = (t.Downloader = new UrlPrefixDownload_1.UrlPrefixDownload, new UpdateEvent_1.UpdateReportEvent(e)),
            i = new VideoUpdateUiEvent;
        return t.DiffUpdater = new DiffUpdate_1.DiffUpdate([], t.Downloader, i, e, !0, DiffUpdate_1.EUpdateType
            .IndependentLang), t.Init(i), t
    }
    static GetInGameUpdater() {
        return this.CN1 || (this.CN1 = VideoUpdateManager.gN1("in-game")), this.CN1
    }
    static GetVideoUpdater(e) {
        var t;
        return this.y51.has(e) ? this.y51.get(e) : (t = VideoUpdateManager.gN1("" + e), this.y51.set(e, t), t)
    }
    static GetVideoUpdaterWithName(e, t) {
        e = e + "_" + t;
        return this.e2m.has(e) ? this.e2m.get(e) : (t = VideoUpdateManager.gN1(e), this.e2m.set(e, t), t)
    }
    static GetLoginLoadingUpdater() {
        return this.pN1 || (this.pN1 = VideoUpdateManager.gN1("login-loading")), this.pN1
    }
    static StopAllDownload() {
        this.CN1.Pause()
    }
}(exports.VideoUpdateManager = VideoUpdateManager)
.pN1 = void 0, VideoUpdateManager.CN1 = void 0, VideoUpdateManager.e2m = new Map, VideoUpdateManager.y51 = new Map;
//# sourceMappingURL=VideoUpdateManager.js.map
