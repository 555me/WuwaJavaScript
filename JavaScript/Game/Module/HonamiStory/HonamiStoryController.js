"use strict";
var _a;
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.HonamiStoryController = void 0;
const AudioSystem_1 = require("../../../Core/Audio/AudioSystem"),
    Log_1 = require("../../../Core/Common/Log"),
    CommonParamById_1 = require("../../../Core/Define/ConfigCommon/CommonParamById"),
    HonamiStoryDangerLevelById_1 = require("../../../Core/Define/ConfigQuery/HonamiStoryDangerLevelById"),
    HonamiStoryPollutionByActivityId_1 = require("../../../Core/Define/ConfigQuery/HonamiStoryPollutionByActivityId"),
    HonamiStoryPollutionStageById_1 = require("../../../Core/Define/ConfigQuery/HonamiStoryPollutionStageById"),
    Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    Net_1 = require("../../../Core/Net/Net"),
    TimerSystem_1 = require("../../../Core/Timer/TimerSystem"),
    MathUtils_1 = require("../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    LocalStorage_1 = require("../../Common/LocalStorage"),
    LocalStorageDefine_1 = require("../../Common/LocalStorageDefine"),
    TimeUtil_1 = require("../../Common/TimeUtil"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    UiManager_1 = require("../../Ui/UiManager"),
    ActivityControllerBase_1 = require("../Activity/ActivityControllerBase"),
    ConfirmBoxDefine_1 = require("../ConfirmBox/ConfirmBoxDefine"),
    RewardItemData_1 = require("../ItemReward/RewardData/RewardItemData"),
    HonamiStoryActivityData_1 = require("./Data/HonamiStoryActivityData"),
    HonamiStoryUtil_1 = require("./HonamiStoryUtil"),
    HonamiStoryActivityView_1 = require("./View/HonamiStoryActivityView");
class HonamiStoryController extends ActivityControllerBase_1.ActivityControllerBase {
    constructor() {
        super(...arguments), this.Tif = (e, t) => {
            if (10124 === e && t) {
                e = Protocol_1.Aki.Protocol.fif.create(), t = ConfigManager_1.ConfigManager
                    .HonamiStoryConfig.GetAllActivityConfig();
                let o = 0;
                for (const r of t) o = r.ActivityId;
                0 !== o && (e.w6n = o, Net_1.Net.Call(24170, e, e => {
                    e && e.I$d && ModelManager_1.ModelManager.HonamiStoryModel.InitActivityInfo(
                        o, e.I$d)
                }))
            }
        }
    }
    OnShowActivityFirstUnlockView(e) {
        UiManager_1.UiManager.OpenView("HonamiStoryUnlockTipView")
    }
    OnOpenView(e) {}
    OnGetActivityResource(e) {
        return "UiItem_ActivityHonamiStoryGuide"
    }
    OnCreateSubPageComponent(e) {
        return new HonamiStoryActivityView_1.HonamiStoryActivityView
    }
    OnCreateActivityData(e) {
        var o = new HonamiStoryActivityData_1.HonamiStoryActivityData;
        return ModelManager_1.ModelManager.HonamiStoryModel.SetActivityData(o), o
    }
    OnGetIsOpeningActivityRelativeView() {
        throw new Error("Method not implemented.")
    }
    OnAddEvents() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.LeaveInstanceDungeon, HonamiStoryController.Ja1),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnInstanceChange, HonamiStoryController.o1m),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WorldDoneAndCloseLoading,
                HonamiStoryController.FWe), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                .OnFunctionOpenSet, this.Tif), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                .OnFunctionOpenUpdate, this.Tif)
    }
    OnRemoveEvents() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.LeaveInstanceDungeon, HonamiStoryController
            .Ja1), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnInstanceChange,
            HonamiStoryController.o1m), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
            .WorldDoneAndCloseLoading, HonamiStoryController.FWe), EventSystem_1.EventSystem.Remove(
            EventDefine_1.EEventName.OnFunctionOpenSet, this.Tif), EventSystem_1.EventSystem.Remove(
            EventDefine_1.EEventName.OnFunctionOpenUpdate, this.Tif)
    }
    OnRegisterNetEvent() {
        Net_1.Net.Register(24415, HonamiStoryController.mQd), Net_1.Net.Register(17565, HonamiStoryController
                .OnHonamiStoryInstInfoNotify), Net_1.Net.Register(26023, HonamiStoryController.gQd), Net_1.Net
            .Register(15730, HonamiStoryController.CQd), Net_1.Net.Register(15621, HonamiStoryController.pQd),
            Net_1.Net.Register(23463, HonamiStoryController.dwm), Net_1.Net.Register(25446,
                HonamiStoryController.vQd), Net_1.Net.Register(18872, HonamiStoryController
                .OnHonamiStoryScoreRewardInfoUpdateNotify), Net_1.Net.Register(19355, HonamiStoryController
            .yQd), Net_1.Net.Register(27116, HonamiStoryController.SQd), Net_1.Net.Register(15606,
                HonamiStoryController.MQd), Net_1.Net.Register(29317, HonamiStoryController.EQd), Net_1.Net
            .Register(22660, HonamiStoryController.IQd), Net_1.Net.Register(20536, HonamiStoryController.Rem),
            Net_1.Net.Register(25791, HonamiStoryController.wnm), Net_1.Net.Register(28981,
                HonamiStoryController.tam), Net_1.Net.Register(20486, HonamiStoryController.Elm), Net_1.Net
            .Register(19650, HonamiStoryController.hLm), Net_1.Net.Register(17825, HonamiStoryController.lLm),
            Net_1.Net.Register(25645, HonamiStoryController._Lm), Net_1.Net.Register(16679,
                HonamiStoryController.yQm), Net_1.Net.Register(29192, HonamiStoryController.N1f)
    }
    OnUnRegisterNetEvent() {
        Net_1.Net.UnRegister(24415), Net_1.Net.UnRegister(17565), Net_1.Net.UnRegister(26023), Net_1.Net
            .UnRegister(22660), Net_1.Net.UnRegister(15730), Net_1.Net.UnRegister(15621), Net_1.Net.UnRegister(
                23463), Net_1.Net.UnRegister(25446), Net_1.Net.UnRegister(18872), Net_1.Net.UnRegister(19355),
            Net_1.Net.UnRegister(27116), Net_1.Net.UnRegister(15606), Net_1.Net.UnRegister(29317), Net_1.Net
            .UnRegister(20536), Net_1.Net.UnRegister(25791), Net_1.Net.UnRegister(28981), Net_1.Net.UnRegister(
                20486), Net_1.Net.UnRegister(19650), Net_1.Net.UnRegister(17825), Net_1.Net.UnRegister(25645),
            Net_1.Net.UnRegister(16679)
    }
    static TryHonamiStoryInstLeave(e = !1) {
        e = {
            LeaveType: ModelManager_1.ModelManager.HonamiStoryModel.CanSafeLeave ? 0 : 1,
            ShowSafeLeaveUpdate: e,
            ConfirmCallback: () => {
                var e = new Protocol_1.Aki.Protocol.v$d;
                Net_1.Net.Call(17471, e, () => {})
            }
        };
        UiManager_1.UiManager.OpenView("HonamiStoryLeaveTip", e)
    }
    static async OpenHonamiStoryBag() {
        let e = void 0;
        if (!HonamiStoryUtil_1.HonamiStoryUtil.CheckInHonamiStoryDungeon()) return void 0 !== (e =
            await UiManager_1.UiManager.OpenViewAsync("HonamiStoryBackpackView"));
        var o = ConfigManager_1.ConfigManager.HonamiStoryConfig.GetPickUpRange(),
            o = HonamiStoryUtil_1.HonamiStoryUtil.GetHonamiStoryItemDataInRange(o),
            t = ModelManager_1.ModelManager.HonamiStoryModel.GetBackPackData(3),
            r = ModelManager_1.ModelManager.HonamiStoryModel.GetBackPackData(2);
        if (o.length <= 0) return t.SetCapacity(r.GetCapacity()), t.ClearBackpack(), ModelManager_1.ModelManager
            .HonamiStoryModel.GetIsLastPickUpViewDirty() && ModelManager_1.ModelManager.HonamiStoryModel
            .SetQuickAllDirty(), ModelManager_1.ModelManager.HonamiStoryModel.SetIsLastPickUpViewDirty(!1),
            void 0 !== (e = await UiManager_1.UiManager.OpenViewAsync("HonamiStoryBackpackView"));
        t.SetCapacity(r.GetCapacity()), t.ClearBackpack();
        r = ModelManager_1.ModelManager.HonamiStoryModel.GetIsLastPickUpViewDirty();
        let a = !1;
        for (const l of o) {
            var n = t.PushItemData(l);
            if (1 === l.GetItemType() && (a = !0), !n) break
        }
        return (r || a) && ModelManager_1.ModelManager.HonamiStoryModel.SetQuickAllDirty(), ModelManager_1
            .ModelManager.HonamiStoryModel.SetIsLastPickUpViewDirty(a), t.ShaveCapacity(), void 0 !== (e =
                HonamiStoryUtil_1.HonamiStoryUtil.IsMobileView() ? await UiManager_1.UiManager.OpenViewAsync(
                    "HonamiStoryPickUpMobileView") : await UiManager_1.UiManager.OpenViewAsync(
                    "HonamiStoryPickUpBackpackView"))
    }
    static SetHonamiStoryLoadingInfoByResult(e) {
        e = e ? 4 : 3;
        HonamiStoryController.SetHonamiStoryLoadingInfoByTimingOnly(e)
    }
    static SetHonamiStoryLoadingInfoByTimingOnly(e) {
        e = {
            Timing: e
        };
        ModelManager_1.ModelManager.HonamiStoryModel.SetGamePlayLoadingData(e)
    }
    static SetHonamiStoryLoadingInfoByBtId(e) {
        e = {
            Timing: 2,
            BtId: e
        };
        ModelManager_1.ModelManager.HonamiStoryModel.SetGamePlayLoadingData(e)
    }
    static p_f(e, o) {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("HonamiStory", 48, "穗波安全撤离更新", ["Safe", e]), ModelManager_1
            .ModelManager.HonamiStoryModel.CanSafeLeave === e ? e && o && this.TryHonamiStoryInstLeave(!1) : (
                ModelManager_1.ModelManager.HonamiStoryModel.CanSafeLeave = e) && (o ? this
                .TryHonamiStoryInstLeave(!0) : this.ShowSafeLeaveUpdate())
    }
    static ShowSafeLeaveUpdate() {
        ModelManager_1.ModelManager.GameModeModel.WorldDoneAndLoadingClosed ? (UiManager_1.UiManager.OpenView(
                "HonamiStorySafeLeaveUpdateView"), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                .OnHonamiStoryLeaveButtonUpdate)) : ModelManager_1.ModelManager.HonamiStoryModel
            .CacheShowSafeLeaveUpdate = !0
    }
    static SendHonamiStoryMascotRewardRequest(o, t) {
        var e = new Protocol_1.Aki.Protocol.i$d;
        e.H$d = o, Net_1.Net.Call(28966, e, e => {
            e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder
                .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 22451) : (ModelManager_1
                    .ModelManager.HonamiStoryModel.GetActivityData()
                    .GetHonamiStoryMascotData(o)
                    .UpdateState(2), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                        .OnHonamiStoryMascotRewardReceive, o), t()))
        })
    }
    static SendHonamiStoryAreaSecretRewardRequest(o, t) {
        var e = new Protocol_1.Aki.Protocol.n$d;
        e.k4d = o, Net_1.Net.Call(16920, e, e => {
            e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder
                .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 29232) : (ModelManager_1
                    .ModelManager.HonamiStoryModel.GetActivityData()
                    .GetHonamiStoryAreaData(o)
                    .UpdateCollectMascotState(2), EventSystem_1.EventSystem.Emit(EventDefine_1
                        .EEventName.OnHonamiStoryAreaSecretRewardReceive, o), t()))
        })
    }
    static async LeaveHonamiDungeon() {
        var e = await ControllerHolder_1.ControllerHolder.InstanceDungeonEntranceController
            .LeaveInstanceDungeon();
        return ModelManager_1.ModelManager.HonamiStoryModel.SetQuickAllDirty(!1), e
    }
    static async SendHonamiStoryBagOperateRequest(e) {
        var o = new Protocol_1.Aki.Protocol.kHd,
            e = (o.V$d = e, o.w6n = ModelManager_1.ModelManager.HonamiStoryModel.ActivityId, await Net_1.Net
                .CallAsync(21361, o));
        if (ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(e, 17697)) return !1;
        ModelManager_1.ModelManager.HonamiStoryModel.UpdateBackPackContext(o.V$d);
        let t = !1;
        for (const e of o.V$d) 3 === e.Qmd && (t = !0), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
            .OnHonamiStoryBackpackUpdate, e);
        return t && ModelManager_1.ModelManager.HonamiStoryModel.SetQuickAllDirty(), !0
    }
    static RequestHonamiStoryEquipRole(e) {
        var o = new Protocol_1.Aki.Protocol.GHd;
        o.w6n = ModelManager_1.ModelManager.HonamiStoryModel.ActivityId, o.Q6n = e, Net_1.Net.Call(26719, o,
            e => {
                e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder
                    .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 27332) : (e = e.Q6n, ModelManager_1
                        .ModelManager.HonamiStoryModel.UpdateRoleList(e), EventSystem_1.EventSystem
                        .Emit(EventDefine_1.EEventName.OnHonamiStoryRoleEquipChanged), ModelManager_1
                        .ModelManager.HonamiStoryModel.SetQuickAllDirty()))
            })
    }
    static async SendHonamiStoryPickUpItemRequest(e, o, t) {
        var r = new Protocol_1.Aki.Protocol.u$d,
            a = (r.G$d = HonamiStoryUtil_1.HonamiStoryUtil.GetHonamiStoryItemAddInfo(o, t), await Net_1.Net
                .CallAsync(29385, r));
        return ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(a, 21231) ? (Log_1.Log
            .CheckDebug() && Log_1.Log.Debug("HonamiStory", 77, "Send wrong PickUpItemRequest", ["itemId", o
                .GetItemId()
            ], ["itemPos", t], ["itemNormalCross", o.GetIsCross()], ["dragCross", o.GetIsDragCross()], [
                "baseWidth", o.GetBaseGridWidth(!1)
            ], ["baseHeight", o.GetBaseGridHeight(!1)]), !1) : (ModelManager_1.ModelManager.HonamiStoryModel
            .GetBackPackData(e)
            .UpdateByContext([r.G$d]), !0)
    }
    static async HonamiStoryPickAndEquipRequest(e, o) {
        var t = new Protocol_1.Aki.Protocol.kHd,
            r = [],
            a = new Protocol_1.Aki.Protocol.V$d,
            n = (a.Qmd = 3, new Protocol_1.Aki.Protocol.V$d),
            l = (n.Qmd = 4, HonamiStoryUtil_1.HonamiStoryUtil.GetHonamiStoryItemRemoveInfo(e)),
            l = (a.G$d.push(l), HonamiStoryUtil_1.HonamiStoryUtil.GetHonamiStoryItemAddInfo(e, o)),
            e = (n.G$d.push(l), r.push(a), r.push(n), t.V$d = r, t.w6n = ModelManager_1.ModelManager
                .HonamiStoryModel.ActivityId, await Net_1.Net.CallAsync(21361, t));
        return !ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(e, 17697) && (
            ModelManager_1.ModelManager.HonamiStoryModel.UpdateBackPackContext(t.V$d), ModelManager_1
            .ModelManager.HonamiStoryModel.SetQuickAllDirty(), !0)
    }
    static SendHonamiStoryDiscardItemRequest(l) {
        const i = new Protocol_1.Aki.Protocol.d$d;
        i.V$d = l, Net_1.Net.Call(25658, i, e => {
            if (e)
                if (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs) ControllerHolder_1.ControllerHolder
                    .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 23922);
                else {
                    let e = 4 === l.Qmd;
                    if (e || 3 === l.Qmd)
                        for (const a of l.G$d) {
                            var o = ModelManager_1.ModelManager.HonamiStoryModel
                                .GetEquipItemDataByIncId(a.Xmd);
                            o && ModelManager_1.ModelManager.HonamiStoryModel.ShowDiscardTips(o)
                        } else {
                            var t = ModelManager_1.ModelManager.HonamiStoryModel.GetBackPackData(2);
                            for (const n of l.G$d) {
                                var r = t?.GetItemDataByInstanceId(n.Xmd);
                                if (r && (ModelManager_1.ModelManager.HonamiStoryModel.ShowDiscardTips(
                                        r), 1 === r.GetItemType())) {
                                    e = !0;
                                    break
                                }
                            }
                        }
                    ModelManager_1.ModelManager.HonamiStoryModel.UpdateBackPackContext([i.V$d]),
                        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                            .OnHonamiStoryBackpackUpdate, l), e && ModelManager_1.ModelManager
                        .HonamiStoryModel.SetQuickAllDirty()
                }
        })
    }
    static async RequestHonamiStoryUnlockSlot(e, o) {
        var t = new Protocol_1.Aki.Protocol.NHd,
            r = e.GetSlotId(),
            r = (t.b4d = o, t.T4d = r, await Net_1.Net.CallAsync(19940, t));
        if (ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(r, 19984)) return !1;
        e.SetIsUnlock(!0);
        t = ModelManager_1.ModelManager.HonamiStoryModel.GetBackpackLogic();
        return t && t.OnUnlockSlot(o), ModelManager_1.ModelManager.HonamiStoryModel.SetQuickAllDirty(), !0
    }
    static async RequestHonamiStoryQuickUnloadAll(e, o, t) {
        var r = new Protocol_1.Aki.Protocol.kHd,
            a = [],
            n = new Protocol_1.Aki.Protocol.V$d,
            l = (n.Qmd = 4, new Protocol_1.Aki.Protocol.V$d);
        l.Qmd = t;
        let i = 0;
        for (const M of o) {
            var _ = e[i],
                m = HonamiStoryUtil_1.HonamiStoryUtil.GetHonamiStoryItemRemoveInfo(_),
                m = (n.G$d.push(m), HonamiStoryUtil_1.HonamiStoryUtil.GetHonamiStoryItemAddInfo(_, M));
            l.G$d.push(m), i++
        }
        a.push(n), a.push(l), r.V$d = a, r.w6n = ModelManager_1.ModelManager.HonamiStoryModel.ActivityId;
        t = await Net_1.Net.CallAsync(21361, r);
        if (ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(t, 17697)) return !1;
        ModelManager_1.ModelManager.HonamiStoryModel.UpdateBackPackContext(a);
        for (const d of a) EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnHonamiStoryBackpackUpdate,
            d);
        return !0
    }
    static SendHonamiStoryPermanentTaskRewardRequest(t, r) {
        const a = ModelManager_1.ModelManager.HonamiStoryModel.GetActivityData();
        var e = new Protocol_1.Aki.Protocol.ibm;
        e.w6n = a.Id, e.abm = t, Net_1.Net.Call(28478, e, e => {
            if (e)
                if (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs) ControllerHolder_1.ControllerHolder
                    .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 23478);
                else {
                    for (const o of t) a.GetPermanentTaskData(o)
                        .UpdateState(2);
                    r()
                }
        })
    }
    static SendHonamiStoryLimitTaskRewardRequest(t, r) {
        const a = ModelManager_1.ModelManager.HonamiStoryModel.GetActivityData();
        var e = new Protocol_1.Aki.Protocol.a$d;
        e.w6n = a.Id, e.hbm = t, Net_1.Net.Call(27575, e, e => {
            if (e)
                if (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs) ControllerHolder_1.ControllerHolder
                    .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 19808);
                else {
                    for (const o of t) a.GetLimitTaskData(o)
                        .UpdateState(2);
                    r()
                }
        })
    }
    static SendHonamiStoryScoreRewardRequest(r, a) {
        var e = ModelManager_1.ModelManager.HonamiStoryModel.GetActivityData(),
            o = new Protocol_1.Aki.Protocol.l$d;
        o.w6n = e.Id, o.q4d = r, Net_1.Net.Call(23924, o, e => {
            if (e)
                if (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs) ControllerHolder_1.ControllerHolder
                    .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 19677);
                else {
                    var o = ModelManager_1.ModelManager.HonamiStoryModel.GetActivityData();
                    for (const t of r) o.GetScoreRewardData(t)
                        .UpdateState(2);
                    a()
                }
        })
    }
    static SendHonamiStoryWeaponDressRequest(e, o, a) {
        var t = new Protocol_1.Aki.Protocol.HHd;
        t.w4d = e, t.b4d = o, t.w6n = ModelManager_1.ModelManager.HonamiStoryModel.ActivityId, Net_1.Net.Call(
            29103, t, e => {
                var o, t, r;
                e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder
                    .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 17959) : (o = e.w4d, e = e.b4d, (
                            t = ModelManager_1.ModelManager.HonamiStoryModel.GetWeaponEquipState(o)) &&
                        (t = t.GetPosition(), r = ModelManager_1.ModelManager.HonamiStoryModel
                            .GetRoleEquipDataByPosition(e)
                            ?.GetWeaponId() ?? 0, ModelManager_1.ModelManager.HonamiStoryModel
                            .UpdateWeaponByPosition(r, t)), ModelManager_1.ModelManager.HonamiStoryModel
                        .UpdateWeaponByPosition(o, e), a(), EventSystem_1.EventSystem.Emit(EventDefine_1
                            .EEventName.OnHonamiStoryRoleEquipChanged), ModelManager_1.ModelManager
                        .HonamiStoryModel.SetQuickAllDirty()))
            })
    }
    static SendHonamiStoryItemEnterRequest(e, o, t) {
        var r = ModelManager_1.ModelManager.HonamiStoryModel.GetActivityData(),
            a = r.GetHonamiStoryAreaDataList()
            .length;
        !e && o <= a && !r.GetHonamiStoryAreaData(o)
            .IsAreaCanEnter ? ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(
                "HonamiStory_LevelUnlockedPrompt") : (a = {
                    $4d: e,
                    G4d: o,
                    Zhm: t,
                    w6n: r.Id
                }, ModelManager_1.ModelManager.InstanceDungeonModel.InstanceEnterContentText.X$d = a, e =
                ModelManager_1.ModelManager.HonamiStoryModel.GetAllRoleIdList(), o = r.AreaInstId,
                ControllerHolder_1.ControllerHolder.InstanceDungeonController.PrewarTeamFightRequest(o, e)
                .then(e => {
                    ModelManager_1.ModelManager.HonamiStoryModel.SetQuickAllDirty()
                }))
    }
    SendHonamiStoryItemCollectionRequest(e) {
        const t = ModelManager_1.ModelManager.HonamiStoryModel.GetActivityData();
        var o = new Protocol_1.Aki.Protocol.ZHd;
        o.j$d = e, o.w6n = t.Id, Net_1.Net.Call(26645, o, e => {
            if (e)
                if (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs) ControllerHolder_1.ControllerHolder
                    .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 17007);
                else if (!(e.j$d.length <= 0)) {
                for (const o of e.j$d) t.GetItemCollectionData(o)
                    .UpdateState(2);
                EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                    .OnHonamiStoryItemCollectGetReward)
            }
        })
    }
    static SendHonamiStoryActivateTalentRequest(e, o) {
        var t = new Protocol_1.Aki.Protocol.YHd;
        t.P4d = e, Net_1.Net.Call(28744, t, e => {
            e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder
                .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 22498) : o())
        })
    }
    static async RequestHonamiStoryLifeSupportUp() {
        var e = new Protocol_1.Aki.Protocol.KHd,
            e = (e.w6n = ModelManager_1.ModelManager.HonamiStoryModel.ActivityId, await Net_1.Net.CallAsync(
                25748, e));
        return !ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(e, 24666) && (
            ModelManager_1.ModelManager.HonamiStoryModel.GetPlayerData()
            .SetLifeSupportLevel(e.y4d), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                .OnHonamiStoryLifeSupportLevelUp), !0)
    }
    static async RequestSwitchItem(e, o, t, r, a, n) {
        var l = new Protocol_1.Aki.Protocol.kHd,
            i = [],
            _ = new Protocol_1.Aki.Protocol.V$d,
            m = (_.Qmd = a, new Protocol_1.Aki.Protocol.V$d),
            M = (m.Qmd = n, HonamiStoryUtil_1.HonamiStoryUtil.GetHonamiStoryItemRemoveInfo(e)),
            M = (_.G$d.push(M), HonamiStoryUtil_1.HonamiStoryUtil.GetHonamiStoryItemAddInfo(e, r)),
            M = (m.G$d.push(M), o && (e = HonamiStoryUtil_1.HonamiStoryUtil.GetHonamiStoryItemRemoveInfo(o), m
                    .G$d.push(e), r = HonamiStoryUtil_1.HonamiStoryUtil.GetHonamiStoryItemAddInfo(o, t), _.G$d
                    .push(r)), i.push(_), i.push(m), l.V$d = i, l.w6n = ModelManager_1.ModelManager
                .HonamiStoryModel.ActivityId, await Net_1.Net.CallAsync(21361, l));
        if (ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(M, 17697)) return !1;
        ModelManager_1.ModelManager.HonamiStoryModel.UpdateBackPackContext(i);
        for (const d of i) EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnHonamiStoryBackpackUpdate,
            d);
        return 3 !== a && 3 !== n || ModelManager_1.ModelManager.HonamiStoryModel.SetQuickAllDirty(), !0
    }
    static async RequestSwitchInSameBag(e, o, t) {
        var r = new Protocol_1.Aki.Protocol.kHd,
            a = [],
            n = new Protocol_1.Aki.Protocol.V$d,
            t = (n.Qmd = t, HonamiStoryUtil_1.HonamiStoryUtil.GetHonamiStoryItemSwapInfo(e, o)),
            e = (n.G$d.push(t), a.push(n), r.V$d = a, r.w6n = ModelManager_1.ModelManager.HonamiStoryModel
                .ActivityId, await Net_1.Net.CallAsync(21361, r));
        if (ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(e, 17697)) return !1;
        ModelManager_1.ModelManager.HonamiStoryModel.UpdateBackPackContext(a);
        for (const l of a) EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnHonamiStoryBackpackUpdate,
            l);
        return !0
    }
    static async RequestEquipFromPickUpBox(e, o, t, r) {
        var a = new Protocol_1.Aki.Protocol.kHd,
            n = [],
            l = new Protocol_1.Aki.Protocol.V$d,
            i = (l.Qmd = 3, new Protocol_1.Aki.Protocol.V$d),
            _ = (i.Qmd = 4, new Protocol_1.Aki.Protocol.V$d),
            m = (_.Qmd = 2, HonamiStoryUtil_1.HonamiStoryUtil.GetHonamiStoryItemRemoveInfo(e)),
            m = (l.G$d.push(m), HonamiStoryUtil_1.HonamiStoryUtil.GetHonamiStoryItemAddInfo(e, t)),
            e = (i.G$d.push(m), HonamiStoryUtil_1.HonamiStoryUtil.GetHonamiStoryItemRemoveInfo(o)),
            t = (i.G$d.push(e), HonamiStoryUtil_1.HonamiStoryUtil.GetHonamiStoryItemAddInfo(o, r)),
            m = (_.G$d.push(t), n.push(l), n.push(i), n.push(_), a.V$d = n, a.w6n = ModelManager_1.ModelManager
                .HonamiStoryModel.ActivityId, await Net_1.Net.CallAsync(21361, a));
        if (ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(m, 17697)) return !1;
        ModelManager_1.ModelManager.HonamiStoryModel.UpdateBackPackContext(a.V$d);
        for (const M of a.V$d) EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
            .OnHonamiStoryBackpackUpdate, M);
        return ModelManager_1.ModelManager.HonamiStoryModel.SetQuickAllDirty(), !0
    }
    static RequestDiscardItem(e, o) {
        var t = new Protocol_1.Aki.Protocol.V$d,
            o = (t.Qmd = o, HonamiStoryUtil_1.HonamiStoryUtil.GetHonamiStoryItemRemoveInfo(e));
        t.G$d.push(o), HonamiStoryController.SendHonamiStoryDiscardItemRequest(t)
    }
    static async RequestHonamiStorySellItem(e) {
        var o = new Protocol_1.Aki.Protocol.WHd,
            t = (o.w6n = ModelManager_1.ModelManager.HonamiStoryModel.ActivityId, {}),
            r = new Map,
            a = [];
        for (const d of e) {
            var n = d.BackpackType,
                l = (r.has(n) || ((l = new Protocol_1.Aki.Protocol.V$d)
                        .Qmd = n, r.set(n, l), t[String(n)] = new Protocol_1.Aki.Protocol.gYd, a.push(l)), r
                    .get(n)),
                i = HonamiStoryUtil_1.HonamiStoryUtil.GetHonamiStoryItemRemoveInfo(d.ItemData);
            l.G$d.push(i), t[String(n)].L4d.push(d.ItemData.GetIncId())
        }
        o.mYd = t;
        o = await Net_1.Net.CallAsync(25304, o);
        if (ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(o, 17735)) return !1;
        let _ = 0;
        for (const S of e) {
            var m = S.ItemData;
            _ += m.GetSellPrice()
        }
        ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("HonamiStory_SellSuccess",
            _);
        let M = !1;
        for (const y of e)
            if (1 === y.ItemData.GetItemType()) {
                M = !0;
                break
            } AudioSystem_1.AudioSystem.PostEvent("play_ui_honamistory_backpack_coin"), ModelManager_1
            .ModelManager.HonamiStoryModel.UpdateBackPackContext(a);
        for (const s of a) EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnHonamiStoryBackpackUpdate,
            s);
        return M && ModelManager_1.ModelManager.HonamiStoryModel.SetQuickAllDirty(), !0
    }
    static async RequestHonamiStoryLockItem(e, o, t) {
        var r = new Protocol_1.Aki.Protocol._Yd,
            o = (r.cYd = o, r.Y5n = t, r.dYd = e, await Net_1.Net.CallAsync(22602, r));
        return !ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(o, 29741) && (e = t ?
            "HonamiStory_ItemLocked" : "HonamiStory_ItemUnLocked", ControllerHolder_1.ControllerHolder
            .ScrollingTipsController.ShowTipsByTextId(e), !0)
    }
    static iif(e) {
        e = ModelManager_1.ModelManager.ItemRewardModel.RefreshCommonRewardDataFromConfig(1009,
            "HonamiWeaponRewardView", e, void 0);
        e && UiManager_1.UiManager.OpenView("HonamiWeaponRewardView", e)
    }
}
exports.HonamiStoryController = HonamiStoryController, (_a = HonamiStoryController)
    .OnHonamiStoryInstInfoNotify = e => {
        ModelManager_1.ModelManager.HonamiStoryModel.SetIsLastPickUpViewDirty(!1), ModelManager_1.ModelManager
            .HonamiStoryModel.InitBackPackInfoList(e.N$d), ModelManager_1.ModelManager.HonamiStoryModel
            .SetQuickAllDirty(), _a.p_f(e.v4d, !1);
        var t = e.$pm;
        if (0 < t) {
            t = HonamiStoryDangerLevelById_1.configHonamiStoryDangerLevelById.GetConfig(t);
            t && (ModelManager_1.ModelManager.HonamiStoryModel.MonsterBaseEnhanceLevel = t.MonsterEnhanceLevel,
                    ModelManager_1.ModelManager.HonamiStoryModel.DangerLevel = t.Level), ModelManager_1.ModelManager
                .HonamiStoryModel.PollutionLevel = e.F4d, ModelManager_1.ModelManager.HonamiStoryModel
                .PollutionStarTime = MathUtils_1.MathUtils.LongToNumber(e.fYd);
            let o = ModelManager_1.ModelManager.HonamiStoryModel.PollutionLevelMap;
            o ? o?.clear() : (o = new Map, ModelManager_1.ModelManager.HonamiStoryModel.PollutionLevelMap = o);
            var r = e.lbm,
                t = HonamiStoryPollutionStageById_1.configHonamiStoryPollutionStageById.GetConfig(r),
                t = (t && (ModelManager_1.ModelManager.HonamiStoryModel.PollutionWarningLevel = t.WarningLevel,
                        ModelManager_1.ModelManager.HonamiStoryModel.PollutionDangerLevel = t.DangerLevel),
                    HonamiStoryPollutionByActivityId_1.configHonamiStoryPollutionByActivityId.GetConfigList(e.w6n));
            if (t) {
                var a = [];
                for (const n of t) n.Group === r && a.push({
                    PollutionLevel: n.Level,
                    PersistMilliseconds: n.PersistSecond * MathUtils_1.MathUtils.SecondToMillisecond,
                    MonsterEnhanceLevel: n.MonsterEnhanceLevel
                });
                a.sort((e, o) => e.PollutionLevel - o.PollutionLevel);
                let e = void 0;
                for (const l of a) e && (l.MonsterEnhanceLevel += e.MonsterEnhanceLevel), o.set(l.PollutionLevel, l),
                    e = l;
                ModelManager_1.ModelManager.HonamiStoryModel.PollutionMaxLevel = a[a.length - 1].PollutionLevel
            }
        }
        ModelManager_1.ModelManager.HonamiStoryModel.MonsterLevelSafeOffset = CommonParamById_1.configCommonParamById
            .GetIntConfig("HonamiStorySafeLevelOffset") ?? 0, ModelManager_1.ModelManager.HonamiStoryModel
            .MonsterLevelDangerOffset = -(CommonParamById_1.configCommonParamById.GetIntConfig(
                "HonamiStoryDangerLevelOffset") ?? 0), ModelManager_1.ModelManager.HonamiStoryModel.CurAreaId = e.$$d,
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnHonamiStoryInstInfoUpdate)
    }, HonamiStoryController.gQd = e => {
        _a.p_f(e.v4d, !0)
    }, HonamiStoryController.Rem = e => {
        var o = ModelManager_1.ModelManager.HonamiStoryModel.PollutionLevel,
            t = e.F4d,
            e = MathUtils_1.MathUtils.LongToNumber(e.fYd),
            r = (ModelManager_1.ModelManager.HonamiStoryModel.PollutionLevel = t, ModelManager_1.ModelManager
                .HonamiStoryModel.PollutionStarTime = e, ModelManager_1.ModelManager.HonamiStoryModel.PollutionLevelMap
                ),
            a = r?.get(t)
            ?.MonsterEnhanceLevel ?? 0;
        0 !== o && o < t && 0 < e && (e = {
                PollutionLevel: t,
                MonsterIncreaseLevel: a - (r?.get(o)
                    ?.MonsterEnhanceLevel ?? 0)
            }, UiManager_1.UiManager.OpenView("HonamiStoryPollutionLevelUpdateView", e)), EventSystem_1.EventSystem
            .Emit(EventDefine_1.EEventName.OnHonamiStoryPollutionUpdate, a)
    }, HonamiStoryController.IQd = e => {
        ModelManager_1.ModelManager.HonamiStoryModel.SetQuickAllDirty();
        var o = [],
            t = (o.push({
                Name: "HonamiStory_EvacuationInterface_2",
                Value: TimeUtil_1.TimeUtil.GetTimeString(e.Y2s)
            }), o.push({
                Name: "HonamiStory_EvacuationInterface_8",
                Value: e._bm.toString()
            }), o.push({
                Name: "HonamiStory_EvacuationInterface_1",
                Value: e.D9d.toString()
            }), e.V4d);
        if (0 < t && o.push({
                Name: "HonamiStory_EvacuationInterface_3",
                Value: t.toString()
            }), HonamiStoryController.SetHonamiStoryLoadingInfoByResult(e.Mws), e.Mws) {
            const r = {
                DisplayItems: o,
                TotalReward: e.j4d,
                IsNewRecord: e.A9d
            };
            void UiManager_1.UiManager.OpenView("HonamiStorySettleSuccessView", r)
        } else {
            const r = {
                DisplayItems: o,
                TotalReward: e.j4d,
                IsNewRecord: e.A9d,
                FailAddProportion: Math.round(e.U9d / 100)
            };
            e.Vfm ? (UiManager_1.UiManager.ResetToBattleView(), TimerSystem_1.GameplayTimerSystem.Delay(() => {
                UiManager_1.UiManager.ResetToBattleView(() => {
                    UiManager_1.UiManager.OpenView("HonamiStorySettleFailView", r)
                })
            }, 3e3)) : UiManager_1.UiManager.OpenView("HonamiStorySettleFailView", r)
        }
    }, HonamiStoryController.Elm = e => {
        ModelManager_1.ModelManager.HonamiStoryModel.SetQuickAllDirty();
        let o = 0,
            t = 0;
        var r = ModelManager_1.ModelManager.HonamiStoryModel.DangerLevel;
        if (0 < r) {
            r = HonamiStoryDangerLevelById_1.configHonamiStoryDangerLevelById.GetConfig(r)
                ?.ConsumeItems;
            if (r && 0 < r.size)
                for (var [a, n] of r) {
                    o = a, t = n;
                    break
                }
        }
        r = [];
        r.push({
            ButtonTextId: "ConfirmBox_217_ButtonText_0",
            DescriptionTextId: void 0,
            IsTimeDownCloseView: !1,
            IsClickedCloseView: !1,
            OnClickedCallback: () => {
                HonamiStoryController.SetHonamiStoryLoadingInfoByTimingOnly(9), ControllerHolder_1
                    .ControllerHolder.InstanceDungeonEntranceController.LeaveInstanceDungeon()
            }
        });
        const l = 0 < o && 0 < t;
        var i = [];
        if (l) {
            var _ = ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(o);
            let e = _.toString();
            _ < t && (e = `<color=#c25757>${_}</color>`), i.push(e);
            _ = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfigData(o)
                .IconSmall;
            i.push(`<texture=${_}/>`)
        }
        r.push({
            ButtonTextId: "ConfirmBox_133_ButtonText_1",
            DescriptionTextId: l ? "Text_RemainText_Text" : void 0,
            DescriptionArgs: l ? i : void 0,
            IsTimeDownCloseView: !1,
            IsClickedCloseView: !1,
            OnClickedCallback: () => {
                var e;
                l ? ((e = new ConfirmBoxDefine_1.ConfirmBoxDataNew(422))
                        .FunctionMap.set(2, () => {
                            ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(o) < t ?
                                ControllerHolder_1.ControllerHolder.ScrollingTipsController
                                .ShowTipsByTextId("HonamiStory_InsufficientBalance") : (
                                    HonamiStoryController.SetHonamiStoryLoadingInfoByTimingOnly(7),
                                    ControllerHolder_1.ControllerHolder
                                    .InstanceDungeonEntranceController.RestartInstanceDungeon())
                        }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(e)) :
                    (HonamiStoryController.SetHonamiStoryLoadingInfoByTimingOnly(7), ControllerHolder_1
                        .ControllerHolder.InstanceDungeonEntranceController.RestartInstanceDungeon())
            }
        });
        var m = [];
        for (const d of e.gws) {
            var M = new RewardItemData_1.RewardItemData(d.s5n, d.m9n);
            m.push(M)
        }
        _ = [], _.push({
            RecordName: "HonamiStory_EvacuationInterface_5",
            RecordValue: e.G4d.toString()
        }), _.push({
            RecordName: "HonamiStory_EvacuationInterface_6",
            RecordValue: e.x9d.toString()
        }), _.push({
            RecordName: "HonamiStory_EvacuationInterface_7",
            RecordValue: TimeUtil_1.TimeUtil.GetTimeString(e.Y2s)
        }), i = {
            RecordItemList: _,
            RewardItemList: m
        };
        ModelManager_1.ModelManager.ItemRewardModel.ClearCurrentRewardData(), ControllerHolder_1.ControllerHolder
            .ItemRewardController.OpenExploreRewardViewNew({
                ConfigId: 3031,
                IsSuccess: !0,
                ButtonInfoList: r,
                HonamiTowerSuccessData: i,
                IsBagFull: !1
            })
    }, HonamiStoryController.Ja1 = () => {
        var e;
        HonamiStoryUtil_1.HonamiStoryUtil.CheckInHonamiStoryDungeon() && ((e = ModelManager_1.ModelManager
                .HonamiStoryModel.CurTrackTaskData) && (e = e.GetLevelPlayInfo()) && e.ResetTrackPriorityOverride(),
            ModelManager_1.ModelManager.HonamiStoryModel.RemoveBackPack(2), ModelManager_1.ModelManager
            .HonamiStoryModel.RemoveBackPack(3), ControllerHolder_1.ControllerHolder.FormationAttributeController
            .RemoveValueListener(13, HonamiStoryController.n1m))
    }, HonamiStoryController.o1m = () => {
        HonamiStoryUtil_1.HonamiStoryUtil.CheckInHonamiStoryDungeon() && ControllerHolder_1.ControllerHolder
            .FormationAttributeController.AddValueListener(13, HonamiStoryController.n1m)
    }, HonamiStoryController.FWe = () => {
        ModelManager_1.ModelManager.HonamiStoryModel.CacheShowSafeLeaveUpdate && _a.ShowSafeLeaveUpdate(),
            HonamiStoryUtil_1.HonamiStoryUtil.CheckInHonamiStoryAreaDungeon() && (Log_1.Log.CheckInfo() && Log_1.Log
                .Info("HonamiStory", 78, "OnWorldDoneAndCloseLoading 自动追踪第一个未完成的支线任务"), ModelManager_1.ModelManager
                .HonamiStoryModel.InitSubQuestTrack())
    }, HonamiStoryController.n1m = (e, o, t) => {
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnHonamiStoryLifeSupportChanged, t, o)
    }, HonamiStoryController.CQd = e => {
        ModelManager_1.ModelManager.HonamiStoryModel.GetActivityData()
            .UpdateHonamiStoryMascotDataList(e.R$d);
        var o = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
            .HonamiStoryMascotUnlockSet) ?? new Set;
        for (const t of e.R$d) 1 === t.H6n && o.add(t.H$d);
        LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.HonamiStoryMascotUnlockSet, o)
    }, HonamiStoryController.pQd = e => {
        ModelManager_1.ModelManager.HonamiStoryModel.GetActivityData()
            .UpdateHonamiStoryAreaDataList(e.W$d)
    }, HonamiStoryController.CanOpenBackpack = e => ModelManager_1.ModelManager.FunctionModel.IsOpen(10102),
    HonamiStoryController.hLm = e => {
        var o = ModelManager_1.ModelManager.HonamiStoryModel.GetPlayerBackpackData();
        o.RefreshEquipInfo(e.O$d), e.Wmd && o.RefreshGridItemInfo(e.Wmd.k$d), ModelManager_1.ModelManager
            .HonamiStoryModel.SetQuickAllDirty()
    }, HonamiStoryController.mQd = e => {
        ModelManager_1.ModelManager.HonamiStoryModel.UpdateBackpackInfo(e), ModelManager_1.ModelManager.HonamiStoryModel
            .SetQuickAllDirty()
    }, HonamiStoryController.wnm = e => {
        e = e.rrm;
        ModelManager_1.ModelManager.HonamiStoryModel.UpdateBackpackSize(e)
    }, HonamiStoryController.dwm = e => {
        var o = ModelManager_1.ModelManager.HonamiStoryModel.GetActivityData();
        o.UpdatePermanentTaskDataList(e.nAu), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
            .RefreshCommonActivityRedDot, o.Id)
    }, HonamiStoryController.vQd = e => {
        var o = ModelManager_1.ModelManager.HonamiStoryModel.GetActivityData();
        o.UpdateLimitTaskDataList(e.nAu), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
            .RefreshCommonActivityRedDot, o.Id)
    }, HonamiStoryController.OnHonamiStoryScoreRewardInfoUpdateNotify = e => {
        var o = ModelManager_1.ModelManager.HonamiStoryModel.GetActivityData();
        o.UpdateScoreRewardDataList(e.P$d), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
            .RefreshCommonActivityRedDot, o.Id)
    }, HonamiStoryController.tam = e => {
        ModelManager_1.ModelManager.HonamiStoryModel.UpdateWeaponDataList(e.R4d);
        var o = [];
        for (const r of e.R4d) {
            var t = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
                    .HonamiStoryWeaponUnlockSet) ?? new Set,
                t = (t.add(r), LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
                    .HonamiStoryWeaponUnlockSet, t), ModelManager_1.ModelManager.HonamiStoryModel.GetWeaponData(r));
            t && t.IsShowReward && (t = new RewardItemData_1.RewardItemData(r, 1), o.push(t))
        }
        0 < o.length && HonamiStoryController.iif(o)
    }, HonamiStoryController.yQd = e => {
        ModelManager_1.ModelManager.HonamiStoryModel.GetActivityData()
            .UpdateItemCollectionDataList(e.b$d)
    }, HonamiStoryController.lLm = e => {
        ModelManager_1.ModelManager.HonamiStoryModel.RefreshTalentInfos(e.kMm), EventSystem_1.EventSystem.Emit(
            EventDefine_1.EEventName.OnHonamiStoryTechNodeLevelUpdate)
    }, HonamiStoryController._Lm = e => {
        ModelManager_1.ModelManager.HonamiStoryModel.SetTotalRevenueInternal(e.sbm)
    }, HonamiStoryController.SQd = e => {
        ModelManager_1.ModelManager.HonamiStoryModel.GetActivityData()
            .InitSubQuestTaskDataList(e.nAu)
    }, HonamiStoryController.MQd = e => {
        var o = ModelManager_1.ModelManager.HonamiStoryModel.GetActivityData();
        o.UpdateSubQuestTaskDataList(e.nAu);
        for (const r of e.nAu) {
            var t = o.GetSubQuestTaskData(r.s5n);
            t?.IsFinished() && (UiManager_1.UiManager.OpenView("HonamiStoryQuestFinishView", t), ModelManager_1
                .ModelManager.HonamiStoryModel.InitSubQuestTrack())
        }
    }, HonamiStoryController.EQd = e => {
        ModelManager_1.ModelManager.HonamiStoryModel.GetPlayerBackpackData()
            .RefreshRoleInfo(e.Q6n)
    }, HonamiStoryController.yQm = e => {
        ModelManager_1.ModelManager.HonamiStoryModel.GetPlayerData()
            .SetLifeSupportLevel(e.y4d), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                .OnHonamiStoryLifeSupportLevelUp)
    }, HonamiStoryController.N1f = e => {
        ModelManager_1.ModelManager.HonamiStoryModel.GetActivityData()
            .RefreshTowerData(e.i1m)
    };
//# sourceMappingURL=HonamiStoryController.js.map
