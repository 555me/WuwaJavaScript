"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.QuestResourceModel = void 0;
const CustomPromise_1 = require("../../../../Core/Common/CustomPromise"),
    Log_1 = require("../../../../Core/Common/Log"),
    QuestRefVideoConfigAll_1 = require("../../../../Core/Define/ConfigQuery/QuestRefVideoConfigAll"),
    ModelBase_1 = require("../../../../Core/Framework/ModelBase"),
    VideoResUpdate_1 = require("../../../../Launcher/DiffPatch/Update/VideoResUpdate"),
    AppUtil_1 = require("../../../../Launcher/Update/AppUtil"),
    VideoUpdateManager_1 = require("../../../../Launcher/Update/VideoUpdateManager"),
    LauncherStorageLib_1 = require("../../../../Launcher/Util/LauncherStorageLib"),
    LauncherTextLib_1 = require("../../../../Launcher/Util/LauncherTextLib"),
    ProcedureUtil_1 = require("../../../../Launcher/Util/ProcedureUtil"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiManager_1 = require("../../../Ui/UiManager"),
    ConfirmBoxDefine_1 = require("../../ConfirmBox/ConfirmBoxDefine"),
    LogReportDefine_1 = require("../../LogReport/LogReportDefine"),
    ResourceUpdateManager_1 = require("../../../../Launcher/Update/ResourceDiffUpdate/ResourceUpdateManager"),
    Net_1 = require("../../../../Core/Net/Net"),
    Protocol_1 = require("../../../../Core/Define/Net/Protocol");
class QuestResourceUpdateProxy {
    async ShowNotEnoughSpaceConfirmation(r) {
        var e = new LogReportDefine_1.DownloadVideoResNotEnoughSpaceLogData,
            o = (e.i_popup_type = 2, e.b_if_storage_alert = !0, e.i_required_space = Number(r) / LauncherTextLib_1
                .NUMBER_MB, VideoResUpdate_1.VideoResUpdate.GetFreeSpace());
        return e.i_remaining_space = Number(o) / LauncherTextLib_1.NUMBER_MB, ControllerHolder_1.ControllerHolder
            .LogReportController.LogReport(e), ModelManager_1.ModelManager.QuestResourceModel
            .SetIsReportDownloadNotEnoughSpace(!0), ModelManager_1.ModelManager.QuestResourceModel
            .SetIsDownloadNotEnoughSpaceError(!0), new Promise(e => {
                var o = new ConfirmBoxDefine_1.ConfirmBoxDataNew(321),
                    t = () => {
                        e(!1), AppUtil_1.AppUtil.QuitGame("DownloadVideo")
                    },
                    s = LauncherTextLib_1.LauncherTextLib.SpaceSizeFormat(r);
                o.SetTextArgs(s), o.FunctionMap.set(2, () => {
                        e(!0)
                    }), o.FunctionMap.set(1, t), o.FunctionMap.set(0, t), ControllerHolder_1.ControllerHolder
                    .ConfirmBoxController.ShowNetWorkConfirmBoxView(o)
            })
    }
    UpdatePatchProgress(e, o, t, s) {}
}
class QuestResourceModel extends ModelBase_1.ModelBase {
    constructor() {
        super(...arguments), this.GF1 = new Map, this.FF1 = new Map, this.Zqm = new Map, this.KQ1 = !1, this
            .f1u = 0, this.UserClickPromise = void 0, this.UserDownloadSucPromise = void 0, this
            .UserClickOutOfMemoryViewPromise = void 0, this.UserClickNetWorkErrorPromise = void 0, this
            .LoginQuests = new Set, this.LoginFinishedQuests = new Set, this.Lkp = !1, this.bkp = !1, this.Qeu =
            void 0, this.RIm = 0, this.wIm = void 0, this.Keu = !1, this.Ypu = void 0
    }
    get IsSeparateVideo() {
        return VideoResUpdate_1.VideoResUpdate.GetIsSeparateVideo()
    }
    OnInit() {
        if (VideoResUpdate_1.VideoResUpdate.GetIsSeparateVideo()) {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("QuestResource", 38, "任务资源初始化");
            var e = QuestRefVideoConfigAll_1.configQuestRefVideoConfigAll.GetConfigList();
            if (!e) return Log_1.Log.CheckError() && Log_1.Log.Error("QuestResource", 38, "找不到任务视频对照配置"), !1;
            var o = new Set,
                t = new Set;
            for (const a of e) {
                0 === a.GirlOrBoy ? (this.FF1.has(a.QuestId) ? this.FF1.get(a.QuestId)
                    .push(a.PakName) : ((s = new Array)
                        .push(a.PakName), this.FF1.set(a.QuestId, s)), a.PakName.endsWith("2") || t.add(a
                        .PakName)) : 1 === a.GirlOrBoy && (this.GF1.has(a.QuestId) ? this.GF1.get(a.QuestId)
                    .push(a.PakName) : ((s = new Array)
                        .push(a.PakName), this.GF1.set(a.QuestId, s)), a.PakName.endsWith("2") || o.add(a
                        .PakName));
                var s, r, i = Number(a.PakName.split("_")[0]);
                isNaN(i) || (this.Zqm.has(a.QuestId) ? this.Zqm.get(a.QuestId)
                    .add(i) : ((r = new Set)
                        .add(i), this.Zqm.set(a.QuestId, r)))
            }
            VideoResUpdate_1.VideoResUpdate.SetAllSpecialVideoResPak(3, [...t]), VideoResUpdate_1.VideoResUpdate
                .SetAllSpecialVideoResPak(4, [...o]), VideoResUpdate_1.VideoResUpdate.CheckVideoManifestsData(),
                this.f1u = LauncherStorageLib_1.LauncherStorageLib.GetDeviceSaved(LauncherStorageLib_1
                    .ELauncherStorageDeviceKey.UserFirstSelectedVideoUpdate, 0), Log_1.Log.CheckInfo() && Log_1
                .Log.Info("QuestResource", 38, "用户最初选择任务资源状态", ["state", this.f1u])
        }
        return !0
    }
    get FemaleQuestIdToPack() {
        return this.FF1
    }
    get MaleQuestIdToPack() {
        return this.GF1
    }
    get QuestIdToCgIds() {
        return this.Zqm
    }
    OnClear() {
        return VideoResUpdate_1.VideoResUpdate.GetIsSeparateVideo(), !0
    }
    ClearCheckQuests() {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("QuestResource", 38, "清理检查数据"), this.LoginQuests.clear()
    }
    FillCheckQuests(e) {
        this.LoginQuests.clear(), e.forEach(e => {
            this.LoginQuests.add(e)
        }), Log_1.Log.CheckInfo() && Log_1.Log.Info("QuestResource", 38, "收到登录任务通知，填充任务视频检查数据", ["questIds",
            this.LoginQuests
        ]), this.Lkp = !0
    }
    FillFinishedQuests(e) {
        this.LoginFinishedQuests.clear(), e.forEach(e => {
            this.LoginFinishedQuests.add(e)
        }), Log_1.Log.CheckInfo() && Log_1.Log.Info("QuestResource", 70, "收到登录任务通知，填充已完成任务视频检查数据", [
            "questIds", this.LoginFinishedQuests
        ]), this.bkp = !0
    }
    U9g(e = 2) {
        var o = new Set;
        if (0 === e || 2 === e)
            for (var [t, s] of this.FF1)
                if (!this.LoginFinishedQuests.has(t))
                    for (const a of s) o.add(a);
        if (1 === e || 2 === e)
            for (var [r, i] of this.GF1)
                if (!this.LoginFinishedQuests.has(r))
                    for (const u of i) o.add(u);
        return 0 < o.size ? [...o] : []
    }
    D51() {
        if (0 === this.LoginQuests.size) return [];
        var e = new Set,
            o = ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender();
        if (0 === o)
            for (const r of this.LoginQuests) {
                var t = this.FF1.get(r);
                if (t)
                    for (const i of t) e.add(i)
            } else if (1 === o)
                for (const a of this.LoginQuests) {
                    var s = this.GF1.get(a);
                    if (s)
                        for (const u of s) e.add(u)
                }
        return 0 < e.size ? [...e] : []
    }
    NeedCheckQuestResource() {
        var e = this.GetLoginNeedDownloadPakNames(),
            [, e, o] = VideoResUpdate_1.VideoResUpdate.AnalyzeRequireFilesByNames(e);
        return e !== o
    }
    GetLoginNeedDownloadPakNames() {
        return ResourceUpdateManager_1.ResourceDiffUpdaterManager.IsGrayBoxHit() ? this.D51() : this.U9g()
    }
    UserClicked() {
        this.UserClickPromise ? this.UserClickPromise.SetResult() : Log_1.Log.CheckError() && Log_1.Log.Error(
            "QuestResource", 38, "检查任务数据点击回调错误")
    }
    UserDownloadSuc() {
        this.UserDownloadSucPromise ? this.UserDownloadSucPromise.SetResult() : Log_1.Log.CheckError() && Log_1
            .Log.Error("QuestResource", 38, "检查任务下载回调错误")
    }
    UserClickOutOfMemoryView(e) {
        this.UserClickOutOfMemoryViewPromise ? this.UserClickOutOfMemoryViewPromise.SetResult(e) : Log_1.Log
            .CheckError() && Log_1.Log.Error("QuestResource", 38, "检查任务硬盘不足回调错误")
    }
    UserClickNetWorkError(e) {
        this.UserClickNetWorkErrorPromise ? this.UserClickNetWorkErrorPromise.SetResult(e) : Log_1.Log
            .CheckError() && Log_1.Log.Error("QuestResource", 38, "检查任务网络异常回调错误")
    }
    SetIsDownloadNotEnoughSpaceError(e) {
        this.Keu = e
    }
    SetIsReportDownloadNotEnoughSpace(e) {
        this.Ypu = e
    }
    async CheckQuestResource() {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("QuestResource", 38, "登录后，尝试检查任务数据"), ControllerHolder_1
            .ControllerHolder.ResourceManagerController.ChangeHttpTickFrequency();
        var e = [];
        this.UserClickPromise = new CustomPromise_1.CustomPromise, this.UserDownloadSucPromise =
            new CustomPromise_1.CustomPromise, e.push(this.UserDownloadSucPromise.Promise), e.push(this
                .UserClickPromise.Promise), this.TryCheckQuestResource(), UiManager_1.UiManager.OpenView(
                "ResDownLoadLoadingView"), await Promise.all(e), this.UserClickPromise = void 0, this
            .UserDownloadSucPromise = void 0, ControllerHolder_1.ControllerHolder.ResourceManagerController
            .RestoreHttpTickFrequency()
    }
    LIm() {
        if (Log_1.Log.CheckInfo() && Log_1.Log.Info("QuestResource", 39, "检查网络: 打开蜂窝网络下载同意弹窗"), this.wIm
            ?.IsPending()) Log_1.Log.CheckWarn() && Log_1.Log.Warn("QuestResource", 39,
            "检查网络: 已存在蜂窝网络下载同意弹窗的Promise, 不重复打开");
        else {
            this.wIm = new CustomPromise_1.CustomPromise;
            const t = () => {
                var e;
                this.RIm = 0, this.wIm?.IsPending() && (e = this.wIm, this.wIm = void 0, e.SetResult(!1))
            };
            var e = new ConfirmBoxDefine_1.ConfirmBoxDataNew(396);
            e.FunctionMap.set(0, t), e.FunctionMap.set(1, t), e.FunctionMap.set(2, () => {
                var e;
                this.RIm = 0, this.wIm?.IsPending() && (VideoResUpdate_1.VideoResUpdate
                    .SetIsAllowCellDownload(!0), e = this.wIm, this.wIm = void 0, e.SetResult(!0))
            }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowNetWorkConfirmBoxView(e, (e,
                o) => {
                    e ? this.wIm?.IsPending() ? this.RIm = o : ControllerHolder_1.ControllerHolder
                        .ConfirmBoxController.CloseNetWorkConfirmBoxView(o) : (Log_1.Log.CheckError() &&
                            Log_1.Log.Error("QuestResource", 39, "检查网络: 蜂窝网络下载同意弹窗打开失败"), t())
                })
        }
    }
    PIm(e) {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("QuestResource", 39, "检查网络: 程序主动关闭蜂窝网络下载同意弹窗", ["bConfirm", e]);
        var o = this.wIm;
        this.wIm = void 0, ControllerHolder_1.ControllerHolder.ConfirmBoxController.CloseNetWorkConfirmBoxView(
            this.RIm), o?.SetResult(e)
    }
    async AIm() {
        if (this.wIm) {
            if (Log_1.Log.CheckInfo() && Log_1.Log.Info("QuestResource", 39, "检查网络：等待用户确认蜂窝网络下载"), !await this
                .wIm.Promise) return Log_1.Log.CheckInfo() && Log_1.Log.Info("QuestResource", 39,
                "检查网络：用户拒绝蜂窝网络下载"), !1;
            Log_1.Log.CheckInfo() && Log_1.Log.Info("QuestResource", 39, "检查网络：用户同意蜂窝网络下载")
        }
        return !0
    }
    async TryCheckQuestResource() {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("QuestResource", 38, "尝试检查任务数据，开始检查");
        const a = this.GetLoginNeedDownloadPakNames();
        if (0 === a.length) Log_1.Log.CheckInfo() && Log_1.Log.Info("QuestResource", 38, "没有任务需要检查"), this
            .UserDownloadSuc();
        else {
            VideoResUpdate_1.VideoResUpdate.SetVideoResPak(5, [...a]);
            const u = ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender(),
                n = VideoUpdateManager_1.VideoUpdateManager.GetVideoUpdater(5),
                d = () => {
                    this.wIm?.IsPending() ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("QuestResource", 39,
                                "检查网络：已有开启中的蜂窝网络下载同意弹窗，再次检测"), VideoResUpdate_1.VideoResUpdate
                            .GetIsCellNetworkType() && !VideoResUpdate_1.VideoResUpdate
                        .GetIsAllowCellDownload() || (Log_1.Log.CheckInfo() && Log_1.Log.Info("QuestResource",
                                39, "检查网络：再次检测后可以继续下载，关闭蜂窝网络下载同意弹窗"), this.PIm(!0))) : VideoResUpdate_1
                        .VideoResUpdate.GetIsCellNetworkType() && !VideoResUpdate_1.VideoResUpdate
                        .GetIsAllowCellDownload() && (this.LIm(), n?.Pause())
                };
            Log_1.Log.CheckInfo() && Log_1.Log.Info("QuestResource", 38, "开始 下载缺失视频"), void 0 === this.Qeu && (
                this.Qeu = new QuestResourceUpdateProxy), this.SetIsDownloadNotEnoughSpaceError(!1), await (
                0, ProcedureUtil_1.whetherRepeatDoOnFailedAsync)(async () => {
                var [, e, o] = VideoResUpdate_1.VideoResUpdate.AnalyzeRequireFilesByNames([...a]);
                if (VideoUpdateManager_1.VideoUpdateManager.GetVideoUpdater(5)
                    .SetDownLoadProgress(o, e), VideoResUpdate_1.VideoResUpdate.SetVideoResSize(5,
                        e), this.SetIsReportDownloadNotEnoughSpace(!1), d(), this.wIm?.IsPending())
                    return {
                        Success: !1
                    };
                VideoResUpdate_1.VideoResUpdate.ResetNetworkTypeRecord(), VideoResUpdate_1
                    .VideoResUpdate.SetCallbackOnNetworkTypeChange(d);
                var o = await n.Update(5, this.Qeu),
                    e = new LogReportDefine_1.DownloadVideoResLogData,
                    [t, s, r, i] = (e.i_task_id = 0, e.b_if_storage_alert = this.Ypu || !1, 0 ===
                        u ? (e.i_role_id = 2, e.i_resource_type = 2) : (e.i_role_id = 1, e
                            .i_resource_type = 1), VideoUpdateManager_1.VideoUpdateManager
                        .GetVideoUpdater(5)
                        .GetReportLogData());
                return e.i_peak_speed = t, e.i_resource_size = s, e.i_download_time = r, e
                    .b_if_storage_alert = i, e.i_download_status = 1, ControllerHolder_1
                    .ControllerHolder.LogReportController.LogReport(e), VideoResUpdate_1
                    .VideoResUpdate.ResetNetworkTypeRecord(), n.ResetDownLoadState(), o && this
                    .UserDownloadSuc(), {
                        Success: o
                    }
            }, async (e, o) => {
                if (this.wIm) return await this.AIm() ? o() : (AppUtil_1.AppUtil.QuitGame(
                    "DownloadVideoNotAllowedInCellNetwork"), {
                    Success: !0
                });
                if (this.Keu) return this.SetIsDownloadNotEnoughSpaceError(!1), o();
                this.UserClickNetWorkErrorPromise = new CustomPromise_1.CustomPromise;
                var t = new ConfirmBoxDefine_1.ConfirmBoxDataNew(318),
                    t = (t.FunctionMap.set(0, () => {
                            this.UserClickNetWorkError(!1)
                        }), t.FunctionMap.set(1, () => {
                            this.UserClickNetWorkError(!1)
                        }), t.FunctionMap.set(2, () => {
                            this.UserClickNetWorkError(!0)
                        }), ControllerHolder_1.ControllerHolder.ConfirmBoxController
                        .ShowNetWorkConfirmBoxView(t), await this.UserClickNetWorkErrorPromise
                        .Promise);
                return this.UserClickNetWorkErrorPromise = void 0, t ? o() : (AppUtil_1.AppUtil
                    .QuitGame("DownloadVideoFailed"), {
                        Success: !0
                    })
            }), this.Qeu = void 0, Log_1.Log.CheckInfo() && Log_1.Log.Info("QuestResource", 38, "结束 下载缺失视频")
        }
    }
    async CheckQuestData() {
        var e;
        return this.Lkp && this.bkp ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("QuestResource", 70,
            "检查任务数据，登录任务数据已经准备好"), !0) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("QuestResource", 70,
            "检查任务数据，登录任务数据还没有准备好"), e = Protocol_1.Aki.Protocol.HUp.create({
            $Up: !0
        }), e = await Net_1.Net.CallAsync(29519, e), this.wkp(e))
    }
    wkp(e) {
        return e ? e.BEs !== Protocol_1.Aki.Protocol.Q4n.KRs ? (Log_1.Log.CheckError() && Log_1.Log.Error(
            "QuestResource", 70, "检查任务数据，拉取登录任务数据失败", ["errCode", e.BEs]), !1) : (this.FillCheckQuests(e
            .KUp), this.FillFinishedQuests(e.WUp), !0) : (Log_1.Log.CheckError() && Log_1.Log.Error(
            "QuestResource", 70, "检查任务数据，拉取登录任务数据失败，response为空"), !1)
    }
    CalcPrepareResource() {
        if (VideoResUpdate_1.VideoResUpdate.GetIsSeparateVideo()) {
            var e = ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender();
            if (!this.KQ1) {
                var o = new Set;
                for (const d of this.FF1) {
                    var t = ModelManager_1.ModelManager.QuestNewModel.CheckQuestFinished(d[0]),
                        s = 0 === e && this.LoginQuests.has(d[0]);
                    if (Log_1.Log.CheckInfo() && Log_1.Log.Info("QuestResource", 70,
                            "CalcPrepareResource Female", ["questId", d[0]], ["isQuestFinished", t], [
                                "isLoginFinished", s
                            ]), !t && !s)
                        for (const _ of d[1]) o.add(_)
                }
                var [, r, i] = VideoResUpdate_1.VideoResUpdate.AnalyzeRequireFilesByNames([...o]), a = (
                    VideoResUpdate_1.VideoResUpdate.SetVideoResSize(3, r), VideoResUpdate_1.VideoResUpdate
                    .SetVideoResSavedSize(3, i), VideoResUpdate_1.VideoResUpdate.SetVideoResPak(3, [...o]),
                    0 === VideoUpdateManager_1.VideoUpdateManager.GetVideoUpdater(3)
                    .GetDownLoadState() && VideoUpdateManager_1.VideoUpdateManager.GetVideoUpdater(3)
                    .SetDownLoadProgress(i, r), Log_1.Log.CheckInfo() && Log_1.Log.Info("QuestResource", 38,
                        "VideoDown CalcPrepareRes Female", ["needSize", r], ["savedSize", i]), new Set);
                for (const h of this.GF1) {
                    var u = ModelManager_1.ModelManager.QuestNewModel.CheckQuestFinished(h[0]),
                        n = 1 === e && this.LoginQuests.has(h[0]);
                    if (Log_1.Log.CheckInfo() && Log_1.Log.Info("QuestResource", 70, "CalcPrepareResource Male",
                            ["questId", h[0]], ["isQuestFinished", u], ["isLoginFinished", n]), !u && !n)
                        for (const c of h[1]) a.add(c)
                }
                var [, r, i] = VideoResUpdate_1.VideoResUpdate.AnalyzeRequireFilesByNames([...a]);
                VideoResUpdate_1.VideoResUpdate.SetVideoResSize(4, r), VideoResUpdate_1.VideoResUpdate
                    .SetVideoResSavedSize(4, i), VideoResUpdate_1.VideoResUpdate.SetVideoResPak(4, [...a]),
                    0 === VideoUpdateManager_1.VideoUpdateManager.GetVideoUpdater(4)
                    .GetDownLoadState() && VideoUpdateManager_1.VideoUpdateManager.GetVideoUpdater(4)
                    .SetDownLoadProgress(i, r), Log_1.Log.CheckInfo() && Log_1.Log.Info("QuestResource", 38,
                        "VideoDown CalcPrepareRes Male", ["needSize", r], ["savedSize", i]), this.KQ1 = !0
            }
        }
    }
    RefreshCachePrepareResourceSize() {
        this.KQ1 = !1
    }
    GetQuestRefPakNames(e, o) {
        let t = [];
        var s;
        return 0 === o && (s = this.FF1.get(e)) && (t = s), 1 === o && (s = this.GF1.get(e)) && (t = s), 2 ===
            o && ((s = this.GF1.get(e)) && (t = s), o = this.FF1.get(e)) && (t = t.concat(o)), Array.from(
                new Set(t))
    }
    GetQuestRefCgIds(e) {
        e = this.Zqm.get(e);
        return e ? Array.from(e) : []
    }
    FilterVideoByFinishedQuest(e) {
        var o, t, s = [],
            r = new Set;
        for ([o, t] of this.Zqm)
            if (ModelManager_1.ModelManager.QuestNewModel.CheckQuestFinished(o))
                for (const i of t) r.add(i);
        for (const a of e) r.has(a) || s.push(a);
        return Log_1.Log.CheckInfo() && Log_1.Log.Info("QuestResource", 70, "过滤已完成任务视频", ["inputVideos", e], [
            "outputVideos", s
        ]), s
    }
}
exports.QuestResourceModel = QuestResourceModel;
//# sourceMappingURL=QuestResourceModel.js.map
