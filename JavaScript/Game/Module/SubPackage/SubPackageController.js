"use strict";
var _a;
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SubPackageController = void 0;
const CustomPromise_1 = require("../../../Core/Common/CustomPromise"),
    Log_1 = require("../../../Core/Common/Log"),
    MultiTextLang_1 = require("../../../Core/Define/ConfigQuery/MultiTextLang"),
    Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    Net_1 = require("../../../Core/Net/Net"),
    VideoResUpdate_1 = require("../../../Launcher/DiffPatch/Update/VideoResUpdate"),
    NetworkDefine_1 = require("../../../Launcher/NetworkDefine"),
    HotFixManager_1 = require("../../../Launcher/Ui/HotFix/HotFixManager"),
    AppUtil_1 = require("../../../Launcher/Update/AppUtil"),
    ResourceUpdateManager_1 = require("../../../Launcher/Update/ResourceDiffUpdate/ResourceUpdateManager"),
    LauncherTextLib_1 = require("../../../Launcher/Util/LauncherTextLib"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    LocalStorage_1 = require("../../Common/LocalStorage"),
    LocalStorageDefine_1 = require("../../Common/LocalStorageDefine"),
    TimeUtil_1 = require("../../Common/TimeUtil"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    UiControllerBase_1 = require("../../Ui/Base/UiControllerBase"),
    UiManager_1 = require("../../Ui/UiManager"),
    ConfirmBoxDefine_1 = require("../ConfirmBox/ConfirmBoxDefine"),
    LogReportDefine_1 = require("../LogReport/LogReportDefine"),
    SubPackageDefine_1 = require("./SubPackageDefine"),
    ENTER_AREA_CD = 1e4;
class SubPackageController extends UiControllerBase_1.UiControllerBase {
    static DeleteUnneededResourceOnInit() {
        var e, a;
        this.Ugf || VideoResUpdate_1.VideoResUpdate.IsVideoClearGrayBoxHit() && (this.Ugf = !0, e =
            ModelManager_1.ModelManager.PlayerInfoModel.GetId() ?? 0, LocalStorage_1.LocalStorage.GetPlayer(
                LocalStorageDefine_1.ELocalStoragePlayerKey.SubDownLoadClearOnLogin) && (0 !== (a =
                    LocalStorage_1.LocalStorage.GetGlobal(LocalStorageDefine_1.ELocalStorageGlobalKey
                        .SubDownLoadClearLastWorldDoneUid) ?? 0) && a !== e ? LocalStorage_1.LocalStorage
                .SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.SubDownLoadClearOnLogin, !1) : this
                .DeleteUnneededResource(!1)), e) && LocalStorage_1.LocalStorage.SetGlobal(
            LocalStorageDefine_1.ELocalStorageGlobalKey.SubDownLoadClearLastWorldDoneUid, e)
    }
    static xFm() {
        if (ModelManager_1.ModelManager.SubPackageDownLoadModel.PauseSubPackageId = 0, !ModelManager_1
            .ModelManager.SubPackageDownLoadModel.DownLoadingSubPackageId) {
            var e = ModelManager_1.ModelManager.SubPackageDownLoadModel.SubPackageDownLoadList.shift();
            if (e)
                if (ModelManager_1.ModelManager.SubPackageDownLoadModel.IsKeyPackageDownLoadingPause() && e !==
                    SubPackageDefine_1.KEY_SUBPACKAGE_ID) ModelManager_1.ModelManager.SubPackageDownLoadModel
                    .SubPackageDownLoadList.unshift(e);
                else if (ModelManager_1.ModelManager.SubPackageDownLoadModel.HaveNotEnoughSpace(e))
                ModelManager_1.ModelManager.SubPackageDownLoadModel.SetSubPackageDownLoadItemStateMap(e, 2),
                UiManager_1.UiManager.IsViewOpen("SubPackageDownLoadFreeSpaceTipsView") || UiManager_1.UiManager
                .OpenView("SubPackageDownLoadFreeSpaceTipsView", e);
            else {
                ModelManager_1.ModelManager.SubPackageDownLoadModel.SetSubPackageDownLoadItemStateMap(e, 1);
                var a = ModelManager_1.ModelManager.SubPackageDownLoadModel.GetSubPackageDownLoadItemUpdater(
                    e) ?? [];
                for (const o of a) Log_1.Log.CheckInfo() && Log_1.Log.Info("SubPackageDownLoad", 5,
                    "update.UpdateResourceProcedure()", ["id", e], ["TotalProgress", o.ViewInfo.TotalSize],
                    ["CurProgress", o.ViewInfo.SavedSize], ["updater", o.Name]), o.UpdateResourceProcedure();
                for (const r of a) this.ReportSubPackageDownLoadLogEvent(e, 1, r);
                e === SubPackageDefine_1.KEY_SUBPACKAGE_ID ? (this.ClearLocalDownLoadList(), this
                    .ReportSubPackageKeySubPackageLogEvent(0, 1)) : this.SaveLocalDownLoadList()
            }
        }
    }
    static async PushSubPackageDownLoading(e, a) {
        var o = await this.nif();
        if (!o) {
            for (const r of e) 5 !== ModelManager_1.ModelManager.SubPackageDownLoadModel
                .GetSubPackageDownLoadItemStateById(r) && 1 !== ModelManager_1.ModelManager
                .SubPackageDownLoadModel.GetSubPackageDownLoadItemStateById(r) && (ModelManager_1.ModelManager
                    .SubPackageDownLoadModel.SetSubPackageDownLoadItemStateMap(r, 3), r !== ModelManager_1
                    .ModelManager.SubPackageDownLoadModel.KeyPackageStateId ? ModelManager_1.ModelManager
                    .SubPackageDownLoadModel.SubPackageDownLoadList.push(r) : ModelManager_1.ModelManager
                    .SubPackageDownLoadModel.SubPackageDownLoadList.unshift(r));
            ModelManager_1.ModelManager.SubPackageDownLoadModel.PauseSubPackageId || this.xFm(), a?.(),
                EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnRefreshSubPackageDownLoadByPriority),
                this.SaveLocalDownLoadList()
        }
    }
    static async RestartSubPackageDownLoading(e, a) {
        await this.nif() || (ModelManager_1.ModelManager.SubPackageDownLoadModel.PauseSubPackageId && (
                ModelManager_1.ModelManager.SubPackageDownLoadModel.SubPackageDownLoadList.unshift(
                    ModelManager_1.ModelManager.SubPackageDownLoadModel.PauseSubPackageId), ModelManager_1
                .ModelManager.SubPackageDownLoadModel.SetSubPackageDownLoadItemStateMap(ModelManager_1
                    .ModelManager.SubPackageDownLoadModel.PauseSubPackageId, 3)), this.xFm(), a?.(),
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnRefreshSubPackageDownLoadByPriority),
            this.SaveLocalDownLoadList())
    }
    static async PrioritySubPackageDownLoading(a, e) {
        var o = await this.nif();
        if (!o) {
            var o = ModelManager_1.ModelManager.SubPackageDownLoadModel.PauseSubPackageId,
                r = (o && !a.includes(o) && (ModelManager_1.ModelManager.SubPackageDownLoadModel
                        .SetSubPackageDownLoadItemStateMap(o, 3), ModelManager_1.ModelManager
                        .SubPackageDownLoadModel.SubPackageDownLoadList.unshift(o)), ModelManager_1.ModelManager
                    .SubPackageDownLoadModel.DownLoadingSubPackageId),
                n = (r && !a.includes(r) && (this.StopSubPackageDownLoading(r), ModelManager_1.ModelManager
                        .SubPackageDownLoadModel.SetSubPackageDownLoadItemStateMap(r, 3), ModelManager_1
                        .ModelManager.SubPackageDownLoadModel.SubPackageDownLoadList.unshift(r)), ModelManager_1
                    .ModelManager.SubPackageDownLoadModel.SubPackageDownLoadList = ModelManager_1.ModelManager
                    .SubPackageDownLoadModel.SubPackageDownLoadList.filter(e => !a.includes(e)), []);
            for (const t of a) 5 !== ModelManager_1.ModelManager.SubPackageDownLoadModel
                .GetSubPackageDownLoadItemStateById(t) && t !== r && n.push(t);
            for (const _ of n) ModelManager_1.ModelManager.SubPackageDownLoadModel
                .SetSubPackageDownLoadItemStateMap(_, 3);
            ModelManager_1.ModelManager.SubPackageDownLoadModel.SubPackageDownLoadList.unshift(...n), this
            .xFm(), e?.(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                    .OnRefreshSubPackageDownLoadByPriority), this.SaveLocalDownLoadList()
        }
    }
    static StopSubPackageDownLoading(e, a) {
        if (ModelManager_1.ModelManager.SubPackageDownLoadModel.DownLoadingSubPackageId === e && e) {
            ModelManager_1.ModelManager.SubPackageDownLoadModel.SetSubPackageDownLoadItemStateMap(e, 2);
            for (const o of ModelManager_1.ModelManager.SubPackageDownLoadModel
                    .GetSubPackageDownLoadItemUpdater(e) ?? []) o.Stop();
            ModelManager_1.ModelManager.SubPackageDownLoadModel.DownLoadingSubPackageId = 0, a?.(),
                EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnRefreshSubPackageDownLoadByPriority),
                this.SaveLocalDownLoadList()
        }
    }
    static CancelSubPackageDownLoading(a) {
        if (5 !== ModelManager_1.ModelManager.SubPackageDownLoadModel.GetSubPackageDownLoadItemStateById(a)) {
            ModelManager_1.ModelManager.SubPackageDownLoadModel.SubPackageDownLoadList = ModelManager_1
                .ModelManager.SubPackageDownLoadModel.SubPackageDownLoadList.filter(e => e !== a),
                ModelManager_1.ModelManager.SubPackageDownLoadModel.SetSubPackageDownLoadItemStateMap(a, 4),
                a === ModelManager_1.ModelManager.SubPackageDownLoadModel.PauseSubPackageId && (ModelManager_1
                    .ModelManager.SubPackageDownLoadModel.PauseSubPackageId = 0, this.xFm()), a ===
                ModelManager_1.ModelManager.SubPackageDownLoadModel.DownLoadingSubPackageId && (ModelManager_1
                    .ModelManager.SubPackageDownLoadModel.DownLoadingSubPackageId = 0, this.xFm());
            for (const e of ModelManager_1.ModelManager.SubPackageDownLoadModel
                    .GetSubPackageDownLoadItemUpdater(a) ?? []) e.Stop();
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnRefreshSubPackageDownLoadByPriority), this
                .SaveLocalDownLoadList()
        }
    }
    static CancelSubPackageDownLoadingList(e) {
        var a = [];
        for (const o of ModelManager_1.ModelManager.SubPackageDownLoadModel.SubPackageDownLoadList) e.includes(
                o) || 5 === ModelManager_1.ModelManager.SubPackageDownLoadModel
            .GetSubPackageDownLoadItemStateById(o) || a.push(o);
        ModelManager_1.ModelManager.SubPackageDownLoadModel.SubPackageDownLoadList = a;
        for (const r of e)
            if (5 !== ModelManager_1.ModelManager.SubPackageDownLoadModel.GetSubPackageDownLoadItemStateById(
                r)) {
                ModelManager_1.ModelManager.SubPackageDownLoadModel.SetSubPackageDownLoadItemStateMap(r, 4),
                    r === ModelManager_1.ModelManager.SubPackageDownLoadModel.PauseSubPackageId && (
                        ModelManager_1.ModelManager.SubPackageDownLoadModel.PauseSubPackageId = 0, this.xFm()),
                    r === ModelManager_1.ModelManager.SubPackageDownLoadModel.DownLoadingSubPackageId && (
                        ModelManager_1.ModelManager.SubPackageDownLoadModel.DownLoadingSubPackageId = 0, this
                        .xFm());
                for (const n of ModelManager_1.ModelManager.SubPackageDownLoadModel
                        .GetSubPackageDownLoadItemUpdater(r) ?? []) n.Stop()
            } EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnRefreshSubPackageDownLoadByPriority),
            this.SaveLocalDownLoadList()
    }
    static DeleteUnneededResource(e) {
        this.ReportSubPackageClearSpaceLogEvent();
        var a = ModelManager_1.ModelManager.QuestNewModel.GetFinishQuestList();
        ControllerHolder_1.ControllerHolder.ResourceManagerController.DeleteUnneededResource(a), e &&
            ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(
                "SubPackageDownLoad_Clear_Tips"), this.ReportSubPackageClearSpaceFinishLogEvent(!e)
    }
    static async nif() {
        const e = new CustomPromise_1.CustomPromise,
            a = 0 < (ModelManager_1.ModelManager.PlayerInfoModel.GetId() ?? 0);
        var o;
        return !(a ? LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
                .SubDownLoadAgreeUseCellData) ?? !1 : this.$Pg) && ModelManager_1.ModelManager
            .SubPackageDownLoadModel.NetworkListener.GetNetworkType() === NetworkDefine_1.ENetworkType.Cell ? ((
                    o = new ConfirmBoxDefine_1.ConfirmBoxDataNew(398))
                .FunctionMap.set(1, () => {
                    e?.SetResult(!0), ControllerHolder_1.ControllerHolder.ConfirmBoxController
                        .CloseConfirmBoxView(), a || AppUtil_1.AppUtil.QuitGame(
                            "DownloadSubPackageNotAllowedInCellNetwork")
                }), o.FunctionMap.set(2, () => {
                    e?.SetResult(!1), this.$Pg = !0, a && LocalStorage_1.LocalStorage.SetPlayer(
                            LocalStorageDefine_1.ELocalStoragePlayerKey.SubDownLoadAgreeUseCellData, !0),
                        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnRefreshSubPackUseCellData)
                }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowNetWorkConfirmBoxView(o)) : e
            ?.SetResult(!1), e.Promise
    }
    static ShowDownloadSubPackageNetFailedConfirm(a) {
        var e = new ConfirmBoxDefine_1.ConfirmBoxDataNew(318);
        e.FunctionMap.set(1, () => {
            AppUtil_1.AppUtil.QuitGame("DownloadSubPackageNetFailed")
        }), e.FunctionMap.set(2, () => {
            var e = ModelManager_1.ModelManager.SubPackageDownLoadModel.NetworkListener
        .GetNetworkType();
            e === NetworkDefine_1.ENetworkType.Unknown || e === NetworkDefine_1.ENetworkType.None ||
                e === NetworkDefine_1.ENetworkType.AirplaneMode ? this
                .ShowDownloadSubPackageNetFailedConfirm(a) : this.RestartSubPackageDownLoading(a)
        }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowNetWorkConfirmBoxView(e)
    }
    static AutoDownLoadKeySubPackage() {
        this.PrioritySubPackageDownLoading([SubPackageDefine_1.KEY_SUBPACKAGE_ID]), ModelManager_1.ModelManager
            .PlayerInfoModel.GetId() && !(LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1
                .ELocalStoragePlayerKey.SubDownLoadAgreeUseCellData) ?? !1) && ModelManager_1.ModelManager
            .SubPackageDownLoadModel.NetworkListener.GetNetworkType() === NetworkDefine_1.ENetworkType.Cell && (
                ModelManager_1.ModelManager.SubPackageDownLoadModel.SetSubPackageDownLoadItemStateMap(
                    SubPackageDefine_1.KEY_SUBPACKAGE_ID, 2), EventSystem_1.EventSystem.Emit(EventDefine_1
                    .EEventName.OnRefreshSubPackageDownLoadByPriority))
    }
    static OnRegisterNetEvent() {
        Net_1.Net.Register(19636, this.OFm), Net_1.Net.Register(24355, this.GFm), Net_1.Net.Register(16918, this
            .FFm), Net_1.Net.Register(21065, this.NFm)
    }
    static OnUnRegisterNetEvent() {
        Net_1.Net.UnRegister(19636), Net_1.Net.UnRegister(24355), Net_1.Net.UnRegister(16918), Net_1.Net
            .UnRegister(21065)
    }
    static OnAddEvents() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.EnterAreaNotify, this.l3m), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.OnRoleChangeEnd, this.Ylo), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.WorldDoneAndCloseLoading, this.p5a), ModelManager_1.ModelManager
            .SubPackageDownLoadModel.NetworkListener.NetworkChangeDelegate.Add(this.cso)
    }
    static OnRemoveEvents() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.EnterAreaNotify, this.l3m), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.OnRoleChangeEnd, this.Ylo), EventSystem_1.EventSystem
            .Remove(EventDefine_1.EEventName.WorldDoneAndCloseLoading, this.p5a), ModelManager_1.ModelManager
            .SubPackageDownLoadModel.NetworkListener.NetworkChangeDelegate.Clear()
    }
    static SceneBlockChangePush(e, a = []) {
        e = Protocol_1.Aki.Protocol.vDm.create({
            bDm: e,
            RDm: a
        });
        Net_1.Net.Send(24293, e)
    }
    static SceneBlockSplitClientLoginPush(e) {
        e = Protocol_1.Aki.Protocol.pDm.create({
            bDm: e
        });
        Net_1.Net.Send(29799, e)
    }
    static DownLoadFinish() {
        const a = ModelManager_1.ModelManager.SubPackageDownLoadModel.DownLoadingSubPackageId;
        if (a) {
            for (const e of ModelManager_1.ModelManager.SubPackageDownLoadModel
                    .GetSubPackageDownLoadItemUpdater(a) ?? [])
                if (!e.IsCompleteDownloaded()) return;
            Log_1.Log.CheckInfo() && Log_1.Log.Info("SubPackageDownLoad", 5, "DownLoadFinish", ["id", a]), a ===
                SubPackageDefine_1.KEY_SUBPACKAGE_ID && ModelManager_1.ModelManager.GameModeModel.WorldDone && (
                    ModelManager_1.ModelManager.SubPackageDownLoadModel.UpdaterDownLoadSize(), (o =
                        new ConfirmBoxDefine_1.ConfirmBoxDataNew(400))
                    .FunctionMap.set(1, () => {
                        ControllerHolder_1.ControllerHolder.ConfirmBoxController.CloseConfirmBoxView()
                    }), o.FunctionMap.set(2, () => {
                        UiManager_1.UiManager.IsViewOpen("SubPackageDownLoadView") && UiManager_1.UiManager
                            .CloseView("SubPackageDownLoadView"), ControllerHolder_1.ControllerHolder
                            .ResourceManagerController.LoginPrepareResCheckPromise?.SetResult()
                    }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowNetWorkConfirmBoxView(o)),
                ModelManager_1.ModelManager.SubPackageDownLoadModel.SetSubPackageDownLoadItemStateMap(a, 5),
                ModelManager_1.ModelManager.SubPackageDownLoadModel.SubPackageDownLoadList = ModelManager_1
                .ModelManager.SubPackageDownLoadModel.SubPackageDownLoadList.filter(e => e !== a);
            var o = ConfigManager_1.ConfigManager.SubPackageConfig.GetDownLoadSubPackageById(a);
            if (4 === o.Type) ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(
                "SubPackageDownLoad_Gender_Tips");
            else {
                let e = !1;
                if (2 === o.Type) {
                    var r = [];
                    for (const n of o.Area) ControllerHolder_1.ControllerHolder.ResourceManagerController
                        .IsNeedReOpenMap(n) || (r.push(n), e = !0);
                    this.SceneBlockChangePush(r)
                }
                ModelManager_1.ModelManager.GameModeModel.WorldDone && (o = MultiTextLang_1.configMultiTextLang
                    .GetLocalTextNew(o.Title), e ? ControllerHolder_1.ControllerHolder
                    .ScrollingTipsController.ShowTipsByTextId("SubPackageDownLoad_Finish_Restart_Tips", o) :
                    ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(
                        "SubPackageDownLoad_Finish_Tips", o))
            }
            ControllerHolder_1.ControllerHolder.ResourceManagerController.UpdateServerQuestState(),
                ModelManager_1.ModelManager.SubPackageDownLoadModel.DownLoadingSubPackageId = 0, this.xFm(),
                EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnRefreshSubPackageDownLoadByPriority),
                this.SaveLocalDownLoadList()
        }
    }
    static CheckBlockHaveDownLoad(e) {
        return !ResourceUpdateManager_1.ResourceDiffUpdaterManager.IsGrayBoxHit() || (e = ModelManager_1
            .ModelManager.SubPackageDownLoadModel.GetBlockBelongToSubPackage(e), 5 === ModelManager_1
            .ModelManager.SubPackageDownLoadModel.GetSubPackageDownLoadItemStateById(e))
    }
    static SaveLocalDownLoadList() {
        var e, a;
        ModelManager_1.ModelManager.PlayerInfoModel.GetId() ? ((e = [])
            .push(...ModelManager_1.ModelManager.SubPackageDownLoadModel.SubPackageDownLoadList), (a =
                ModelManager_1.ModelManager.SubPackageDownLoadModel.DownLoadingSubPackageId) && e.unshift(
            a), LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
                .SubDownLoadLastDownLoadList, e)) : Log_1.Log.CheckInfo() && Log_1.Log.Info(
            "SubPackageDownLoad", 5, "SaveLocalDownLoadList,尚未登录直接返回")
    }
    static ClearLocalDownLoadList() {
        ModelManager_1.ModelManager.PlayerInfoModel.GetId() ? LocalStorage_1.LocalStorage.SetPlayer(
                LocalStorageDefine_1.ELocalStoragePlayerKey.SubDownLoadLastDownLoadList, []) : Log_1.Log
            .CheckInfo() && Log_1.Log.Info("SubPackageDownLoad", 5, "ClearLocalDownLoadList,尚未登录直接返回")
    }
    static ReportSubPackageKeySubPackageLogEvent(e, a) {
        var o = new LogReportDefine_1.SubPackageKeySubPackageLogEvent;
        o.i_download_time = e, o.i_download_status = a, o.o_phantoms = ModelManager_1.ModelManager
            .SubPackageDownLoadModel.KeyIncludeSubPackageList, ControllerHolder_1.ControllerHolder
            .LogReportController.LogReport(o)
    }
    static ReportSubPackageDownLoadLogEvent(e, a, o) {
        var r = new LogReportDefine_1.SubPackageDownLoadLogEvent,
            a = (r.s_suit_name = o.Name, r.b_if_storage_alert = ModelManager_1.ModelManager
                .SubPackageDownLoadModel.HaveTipsOutOfSpaceList.includes(e), r.i_peak_speed = Number(o.ViewInfo
                    .DownloadSpeedMax) / LauncherTextLib_1.NUMBER_MB, r.i_download_time = 0, r
                .i_download_status = a, ConfigManager_1.ConfigManager.SubPackageConfig
                .GetDownLoadSubPackageById(e));
        r.i_resource_type = a.Type, r.i_resource_size = Number(o.ViewInfo.TotalSize) / LauncherTextLib_1
            .NUMBER_MB, r.i_state = ModelManager_1.ModelManager.GameModeModel.WorldDone ? 2 : 1, r.i_role_id =
            1 === ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender() ? 1 : 2, ControllerHolder_1
            .ControllerHolder.LogReportController.LogReport(r)
    }
    static ReportSubPackageOutOfSpaceLogEvent(e, a, o) {
        var r = new LogReportDefine_1.SubPackageOutOfSpaceLogEvent,
            e = (r.s_suit_name = e.toString(), r.b_if_storage_alert = ModelManager_1.ModelManager
                .SubPackageDownLoadModel.HaveTipsOutOfSpaceList.includes(e), ConfigManager_1.ConfigManager
                .SubPackageConfig.GetDownLoadSubPackageById(e));
        r.i_resource_type = e.Type, r.i_required_space = Number(a) / LauncherTextLib_1.NUMBER_MB, r
            .i_remaining_space = Number(o) / LauncherTextLib_1.NUMBER_MB, r.i_role_id = 1 === ModelManager_1
            .ModelManager.PlayerInfoModel.GetPlayerGender() ? 1 : 2, ControllerHolder_1.ControllerHolder
            .LogReportController.LogReport(r)
    }
    static ReportSubPackageClearSpaceLogEvent() {
        var e = new LogReportDefine_1.SubPackageClearSpaceLogEvent,
            a = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
                .SubDownLoadClearOnLogin);
        e.b_if_storage_alert = a ?? !1, e.i_required_space = Number(ModelManager_1.ModelManager
                .SubPackageDownLoadModel.GetSubPackageCanClearSpace()) / LauncherTextLib_1.NUMBER_MB,
            ControllerHolder_1.ControllerHolder.LogReportController.LogReport(e)
    }
    static ReportSubPackageClearSpaceFinishLogEvent(e) {
        var a = new LogReportDefine_1.SubPackageClearSpaceFinishLogEvent;
        a.b_if_storage_alert = e, a.i_required_space = Number(ModelManager_1.ModelManager
                .SubPackageDownLoadModel.GetSubPackageCanClearSpace()) / LauncherTextLib_1.NUMBER_MB, a
            .i_remaining_space = Number(VideoResUpdate_1.VideoResUpdate.GetFreeSpace()) / LauncherTextLib_1
            .NUMBER_MB, ControllerHolder_1.ControllerHolder.LogReportController.LogReport(a)
    }
    static ReportInitialMobileResCleanUpViewLogEvent(e, a) {
        var o = new LogReportDefine_1.InitialMobileResCleanUpViewLogEvent;
        o.i_remaining_space = e, o.i_type = a, o.s_trace_id = this.MobileResCleanUpTraceId.toString(), o
            .unique_id = ModelManager_1.ModelManager.LoginModel.GetLoginUid(), o.player_id = ModelManager_1
            .ModelManager.PlayerInfoModel.GetId()
            ?.toString() ?? "", ControllerHolder_1.ControllerHolder.LogReportController.LogReport(o)
    }
    static ReportMobileResCleanUpLogEvent(e, a, o) {
        var r = new LogReportDefine_1.MobileResCleanUpLogEvent;
        r.i_required_space = e, r.o_content = a, r.i_type = o, r.s_trace_id = this.MobileResCleanUpTraceId
            .toString(), r.unique_id = ModelManager_1.ModelManager.LoginModel.GetLoginUid(), r.player_id =
            ModelManager_1.ModelManager.PlayerInfoModel.GetId()
            ?.toString() ?? "", ControllerHolder_1.ControllerHolder.LogReportController.LogReport(r)
    }
    static ReportMobileResCleanUpFinishLogEvent() {
        var e = new LogReportDefine_1.MobileResCleanUpFinishLogEvent;
        e.s_trace_id = this.MobileResCleanUpTraceId.toString(), e.unique_id = ModelManager_1.ModelManager
            .LoginModel.GetLoginUid(), e.player_id = ModelManager_1.ModelManager.PlayerInfoModel.GetId()
            ?.toString() ?? "", ControllerHolder_1.ControllerHolder.LogReportController.LogReport(e)
    }
    static ClearSubPackage(e, a) {
        let o = a ? Number(ModelManager_1.ModelManager.SubPackageDownLoadModel.GetCanCleanVideoSpace()) : 0;
        for (const l of e) o += Number(ModelManager_1.ModelManager.SubPackageDownLoadModel
            .GetSubPackageHaveDownLoadSpace(l));
        var r = [],
            n = new Set;
        for (const i of e) {
            this.CancelSubPackageDownLoading(i);
            for (const g of ConfigManager_1.ConfigManager.SubPackageConfig.GetDownLoadSubPackageById(i)
                    .Area) {
                var t = ResourceUpdateManager_1.ResourceDiffUpdaterManager.GetBlockPackName(g);
                t && (n.add(t), (t = new LogReportDefine_1.MobileResCleanUpLogEventContentData)
                    .Type = 1, t.Id = g, r.push(t))
            }
        }
        if (Log_1.Log.CheckInfo() && Log_1.Log.Info("SubPackageDownLoad", 5, "ClearSubPackage", ["sceneIdList",
                e
            ], ["packNameSet", n]), ResourceUpdateManager_1.ResourceDiffUpdaterManager.DeleteBlocksByPakNames(
            n), a) {
            e = ModelManager_1.ModelManager.QuestNewModel.GetFinishQuestList(), a = ResourceUpdateManager_1
                .ResourceDiffUpdaterManager.GetUnusedVideos(e);
            for (const M of a) {
                var _ = new LogReportDefine_1.MobileResCleanUpLogEventContentData;
                _.Type = 2, _.Id = M, r.push(_)
            }
            ResourceUpdateManager_1.ResourceDiffUpdaterManager.DeleteVideos(a)
        }
        this.ReportMobileResCleanUpLogEvent(o, r, 2), this.ReportMobileResCleanUpFinishLogEvent(), EventSystem_1
            .EventSystem.Emit(EventDefine_1.EEventName.OnRefreshSubPackClearData)
    }
}
exports.SubPackageController = SubPackageController, (_a = SubPackageController)
    .Ugf = !1, SubPackageController.$Pg = !1, SubPackageController.cso = e => {
        const a = ModelManager_1.ModelManager.SubPackageDownLoadModel.DownLoadingSubPackageId;
        if (!ModelManager_1.ModelManager.PlayerInfoModel.GetId()) return Log_1.Log.CheckInfo() && Log_1.Log.Info(
                "SubPackageDownLoad", 5, "OnNetworkTypeChange,playerId未设置", ["newType", e], ["downLoadingId", a], [
                    "AgreeUseCell", _a.$Pg
                ]), e === NetworkDefine_1.ENetworkType.Cell && a && !_a.$Pg ? (_a.StopSubPackageDownLoading(a), (o =
                    new ConfirmBoxDefine_1.ConfirmBoxDataNew(398))
                .FunctionMap.set(1, () => {
                    AppUtil_1.AppUtil.QuitGame("DownloadSubPackageNotAllowedInCellNetwork")
                }), o.FunctionMap.set(2, () => {
                    _a.$Pg = !0, _a.RestartSubPackageDownLoading(a)
                }), void ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowNetWorkConfirmBoxView(o)) :
            void(e !== NetworkDefine_1.ENetworkType.Unknown && e !== NetworkDefine_1.ENetworkType.None && e !==
                NetworkDefine_1.ENetworkType.AirplaneMode || !a || (_a.StopSubPackageDownLoading(a), _a
                    .ShowDownloadSubPackageNetFailedConfirm(a)));
        var o = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
            .SubDownLoadAgreeUseCellData) ?? !1;
        Log_1.Log.CheckInfo() && Log_1.Log.Info("SubPackageDownLoad", 5, "OnNetworkTypeChange", ["newType", e], [
            "downLoadingId", a
        ], ["isAgreeUseCell", o]), e !== NetworkDefine_1.ENetworkType.WiFi && a && !o && (_a
            .StopSubPackageDownLoading(a), (e = new ConfirmBoxDefine_1.ConfirmBoxDataNew(398))
            .FunctionMap.set(1, () => {
                ControllerHolder_1.ControllerHolder.ConfirmBoxController.CloseConfirmBoxView()
            }), e.FunctionMap.set(2, () => {
                LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
                    .SubDownLoadAgreeUseCellData, !0), EventSystem_1.EventSystem.Emit(EventDefine_1
                    .EEventName.OnRefreshSubPackUseCellData), _a.RestartSubPackageDownLoading(a)
            }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowNetWorkConfirmBoxView(e))
    }, SubPackageController.OFm = e => {}, SubPackageController.GFm = e => {}, SubPackageController.FFm = e => {},
    SubPackageController.NFm = e => {
        var a = e.LDm;
        ControllerHolder_1.ControllerHolder.ResourceManagerController.IsNeedReOpenMap(a) ? ModelManager_1.ModelManager
            .SubPackageDownLoadModel.OpenBlockNeedReLoginConfirm() : ModelManager_1.ModelManager.SubPackageDownLoadModel
            .OpenSubPackageDownLoadConfirm("SubPackageDownLoad_CommonLock_Confirm", [e.LDm])
    }, SubPackageController.aAf = 0, SubPackageController.l3m = e => {
        if (!ControllerHolder_1.ControllerHolder.ConfirmBoxController.CheckIsConfirmBoxOpen()) {
            var a = ModelManager_1.ModelManager.SubPackageDownLoadModel.GetBlockBelongToSubPackage(e);
            if (1 === ModelManager_1.ModelManager.SubPackageDownLoadModel.GetSubPackageDownLoadItemStateById(a))
            return _a.aAf > TimeUtil_1.TimeUtil.GetServerTimeStamp() ? void 0 : (_a.aAf = TimeUtil_1.TimeUtil
                    .GetServerTimeStamp() + ENTER_AREA_CD, void ControllerHolder_1.ControllerHolder
                    .ScrollingTipsController.ShowTipsByTextId("SubPackageDownLoad_Downloading"));
            _a.CheckBlockHaveDownLoad(e) || ModelManager_1.ModelManager.SubPackageDownLoadModel
                .OpenSubPackageDownLoadConfirm("SubPackageDownLoad_CommonLock_Confirm", [e], void 0, ENTER_AREA_CD),
                ControllerHolder_1.ControllerHolder.ResourceManagerController.IsNeedReOpenMap(e) && ModelManager_1
                .ModelManager.SubPackageDownLoadModel.OpenBlockNeedReLoginConfirm()
        }
    }, SubPackageController.Ylo = () => {
        ResourceUpdateManager_1.ResourceDiffUpdaterManager.IsGrayBoxHit() && ControllerHolder_1.ControllerHolder
            .ResourceManagerController.UpdateServerQuestState()
    }, SubPackageController.p5a = () => {
        if (_a.DeleteUnneededResourceOnInit(), ResourceUpdateManager_1.ResourceDiffUpdaterManager.IsGrayBoxHit()) {
            HotFixManager_1.HotFixManager.HandleAutoClear && (LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1
                    .ELocalStoragePlayerKey.SubDownLoadClearOnLogin, !0), HotFixManager_1.HotFixManager
                .HandleAutoClear = !1);
            var e = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
                .SubDownLoadLastDownLoadList);
            if (e && !(e.length <= 0)) {
                for (const a of e) 5 === ModelManager_1.ModelManager.SubPackageDownLoadModel
                    .GetSubPackageDownLoadItemStateById(a) || a === ModelManager_1.ModelManager.SubPackageDownLoadModel
                    .DownLoadingSubPackageId || a === ModelManager_1.ModelManager.SubPackageDownLoadModel
                    .PauseSubPackageId || ModelManager_1.ModelManager.SubPackageDownLoadModel.SubPackageDownLoadList
                    .includes(a) || (ModelManager_1.ModelManager.SubPackageDownLoadModel.SubPackageDownLoadList.push(a),
                        ModelManager_1.ModelManager.SubPackageDownLoadModel.SetSubPackageDownLoadItemStateMap(a, 3));
                ModelManager_1.ModelManager.SubPackageDownLoadModel.PauseSubPackageId || _a.xFm(), EventSystem_1
                    .EventSystem.Emit(EventDefine_1.EEventName.OnRefreshSubPackageDownLoadByPriority), _a
                    .SaveLocalDownLoadList()
            }
        }
    }, SubPackageController.MobileResCleanUpTraceId = -1;
//# sourceMappingURL=SubPackageController.js.map
