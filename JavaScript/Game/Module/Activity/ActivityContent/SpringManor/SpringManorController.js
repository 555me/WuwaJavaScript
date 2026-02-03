"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SpringManorController = void 0;
const Log_1 = require("../../../../../Core/Common/Log"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    Net_1 = require("../../../../../Core/Net/Net"),
    TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem"),
    GameplayTagUtils_1 = require("../../../../../Core/Utils/GameplayTagUtils"),
    Rotator_1 = require("../../../../../Core/Utils/Math/Rotator"),
    Vector_1 = require("../../../../../Core/Utils/Math/Vector"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    InputMappingsDefine_1 = require("../../../../Ui/InputDistribute/InputMappingsDefine"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    SkipTaskManager_1 = require("../../../SkipInterface/SkipTaskManager"),
    ActivityControllerBase_1 = require("../../ActivityControllerBase"),
    ActivityControllerHolder_1 = require("../../ActivityControllerHolder"),
    SpringManorData_1 = require("./SpringManorData"),
    SpringManorDefine_1 = require("./SpringManorDefine"),
    SpringManorSubView_1 = require("./View/SpringManorSubView"),
    AUTO_CHECK_TRACK_RANGE_INTERVAL = 500,
    VECTOR_DIMENSION = 3;
class SpringManorController extends ActivityControllerBase_1.ActivityControllerBase {
    constructor() {
        super(...arguments), this.ewg = e => {
            var r = ModelManager_1.ModelManager.SpringManorModel,
                t = r.ActivityData,
                o = t.GetAtmosphere(),
                a = e.ybf,
                t = t.GetAtmosphereLevel(),
                e = e.YIg,
                n = r.IsMaxLevel(e) ? e : e + 1,
                n = ConfigManager_1.ConfigManager.SpringManorConfig.GetLevelConfigById(n).AtmosphereNeed,
                i = r.CheckInInstance();
            o < a && i && (i = {
                OldLevel: t,
                NewLevel: e,
                OldAtmosphere: o,
                NewAtmosphere: a,
                MaxAtmosphere: n
            }, UiManager_1.UiManager.OpenView("Spring26AtmosphereLevelUpView", i), n = 0 < ConfigManager_1.ConfigManager.SpringManorConfig.GetLevelConfigById(e).UnlockFunction.length, t < e && n && UiManager_1.UiManager.OpenView("Spring26UnlockView"), r.GetAtmosphereLevelStage(t) < (i = r.GetAtmosphereLevelStage(e))) && r.SetAtmosphereStageUpParam({
                OldAtmosphere: o,
                NewAtmosphere: a,
                OldLevel: t,
                NewLevel: e,
                Stage: i
            }), ModelManager_1.ModelManager.SpringManorModel?.ActivityData.OnAtmosphereUpdateNotify(a, e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.SpringManorAtmosphereUpdate)
        }, this.L0g = e => {
            void 0 !== e.cmg ? this.w0g(e.cmg) : void 0 !== e.vlu ? this.Gqf(e.vlu) : void 0 !== e.TBg ? this.ZBg(e.TBg) : void 0 !== e.smg && this.XFg(e.smg)
        }, this.DSe = (e, r) => {
            r !== Protocol_1.Aki.Protocol.hTs.a3_ && r !== Protocol_1.Aki.Protocol.hTs.Proto_Delete || this.StopTrackSubQuest(e)
        }, this.nye = () => {
            ModelManager_1.ModelManager.SpringManorModel.CheckInInstance() && this.P0g(!0)
        }, this.LatestUnlockBookItemId = 0, this.LatestUnlockBrochureId = 0, this.Eyg = r => {
            if (r) {
                var t = ModelManager_1.ModelManager.SpringManorModel.ActivityData;
                if (t) {
                    let e = 0;
                    for (const n of r.hug) {
                        var o = n.nug,
                            a = t.GetBookItemStateById(o);
                        t?.SetBookItemDataById(o, n), 0 === a && n.sug === Protocol_1.Aki.Protocol.sug.Proto_BookItemUnlock && (e = o)
                    }
                    0 < e && this.Iyg(r.w6n, r.rug, e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnBrochureBookItemStateUpdate)
                }
            }
        }, this.kkg = void 0
    }
    OnOpenView(e) {}
    OnGetActivityResource(e) {
        return "UiItem_Spring26ActivityEntry"
    }
    OnCreateSubPageComponent(e) {
        return new SpringManorSubView_1.SpringManorSubView
    }
    OnCreateActivityData(e) {
        return new SpringManorData_1.SpringManorData
    }
    OnGetIsOpeningActivityRelativeView() {
        return !1
    }
    RequestExhibitionSave(e) {
        var r = new Protocol_1.Aki.Protocol.J1g;
        r.i_g = e, Net_1.Net.Call(24813, r, e => {
            e && e.G9n !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.G9n, 24294)
        })
    }
    OnRegisterNetEvent() {
        Net_1.Net.Register(15245, this.L0g), Net_1.Net.Register(27004, this.ewg), Net_1.Net.Register(23179, this.Eyg)
    }
    OnUnRegisterNetEvent() {
        Net_1.Net.UnRegister(15245), Net_1.Net.UnRegister(27004), Net_1.Net.UnRegister(23179)
    }
    ZBg(e) {
        ModelManager_1.ModelManager.SpringManorModel?.ActivityData.OnSkipEntryUpdateNotify(e)
    }
    XFg(e) {
        ModelManager_1.ModelManager.SpringManorModel?.ActivityData.UpdateGuessJokerGameData(e.WFg)
    }
    w0g(e) {
        ModelManager_1.ModelManager.SpringManorModel?.ActivityData.OnFunctionUpdateNotify(e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.SpringManorFunctionOpenNotify), SpringManorDefine_1.furnitureFunctionTypeList.includes(e) && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.FurnitureFunctionOpenNotify, e)
    }
    Gqf(e) {
        ModelManager_1.ModelManager.SpringManorModel?.ActivityData.OnTaskUpdateNotify(e), this.UpdateRewardTrack(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.SpringManorTaskUpdateNotify)
    }
    RequestTaskRewardReceive(e, r) {
        var t = new Protocol_1.Aki.Protocol.Zdg;
        t.w6n = ModelManager_1.ModelManager.SpringManorModel.ActivityData.Id;
        const o = ModelManager_1.ModelManager.SpringManorModel.ActivityData.GetTabCanClaimableTaskId(e);
        t.B6n = o, Net_1.Net.Call(22651, t, e => {
            e && (e.G9n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.G9n, 21295) : (ModelManager_1.ModelManager.SpringManorModel?.ActivityData.OnRewardTaskClaimed(o), r?.()))
        })
    }
    RequestScoreRewardReceive(r) {
        var e = new Protocol_1.Aki.Protocol.tmg;
        e.w6n = ModelManager_1.ModelManager.SpringManorModel.ActivityData.Id;
        const t = ModelManager_1.ModelManager.SpringManorModel.ActivityData.GetCanClaimedScoreRewardList();
        e._mg = t, Net_1.Net.Call(20670, e, e => {
            e && (e.G9n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.G9n, 22225) : (ModelManager_1.ModelManager.SpringManorModel?.ActivityData.OnScoreRewardClaimed(t), r?.()))
        })
    }
    RequestAtmosphereRewardReceive(r) {
        var e = new Protocol_1.Aki.Protocol.omg;
        e.w6n = ModelManager_1.ModelManager.SpringManorModel.ActivityData.Id;
        const t = ModelManager_1.ModelManager.SpringManorModel.GetCanClaimedLevelIdList();
        e.umg = t, Net_1.Net.Call(19625, e, e => {
            e && (e.G9n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.G9n, 27559) : (ModelManager_1.ModelManager.SpringManorModel?.ActivityData.OnAtmosphereLevelRewardUpdateNotify(t), r?.()))
        })
    }
    RequestTrackQuest(e, r) {
        ModelManager_1.ModelManager.SpringManorModel.IsMainQuest(e) ? ControllerHolder_1.ControllerHolder.QuestNewController.RequestTrackQuest(e, r, 2) : r ? this.TrackSubQuest(e) : this.StopTrackSubQuest(e)
    }
    OnAddEvents() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WorldDone, this.nye), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnQuestStateChange, this.DSe)
    }
    OnRemoveEvents() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WorldDone, this.nye), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnQuestStateChange, this.DSe)
    }
    OnShowActivityFirstUnlockView(e) {
        UiManager_1.UiManager.OpenView("Spring26ActivityOpenView")
    }
    LeaveInstanceDungeonRequest() {
        this.P0g(!1), this.ClearCustomTrack(), ControllerHolder_1.ControllerHolder.InstanceDungeonEntranceController.LeaveInstanceDungeon()
    }
    P0g(e) {
        this.gBe(1098729489, e), this.gBe(-8769906, e), this.gBe(-866600078, e), this.gBe(-79759327, e)
    }
    gBe(e, r) {
        var t = ModelManager_1.ModelManager.CreatureModel.GetPlayerId();
        ControllerHolder_1.ControllerHolder.FormationDataController.IsPlayerExist(t) ? r ? ControllerHolder_1.ControllerHolder.FormationDataController.HasPlayerTag(t, e, !0) || (Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelEvent", 90, "添加Tag", ["TagName", GameplayTagUtils_1.GameplayTagUtils.GetNameByTagId(e)]), ControllerHolder_1.ControllerHolder.FormationDataController.AddPlayerTag(t, e)) : ControllerHolder_1.ControllerHolder.FormationDataController.HasPlayerTag(t, e, !0) && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelEvent", 90, "删除Tag", ["TagName", GameplayTagUtils_1.GameplayTagUtils.GetNameByTagId(e)]), ControllerHolder_1.ControllerHolder.FormationDataController.RemovePlayerTag(t, e)) : Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 90, "找不到当前玩家", ["PlayerId", t], ["TagName", GameplayTagUtils_1.GameplayTagUtils.GetNameByTagId(e)])
    }
    EnterBigWorldInstRequestAndUnTrackQuest() {
        var e = ModelManager_1.ModelManager.QuestNewModel.GetCurTrackedQuest();
        e && !ModelManager_1.ModelManager.SpringManorModel?.IsMainQuest(e.Id) ? ControllerHolder_1.ControllerHolder.QuestNewController.RequestTrackQuest(e.Id, !1, 2, 0, () => {
            this.EnterBigWorldInstRequest()
        }) : this.EnterBigWorldInstRequest()
    }
    EnterBigWorldInstRequest() {
        var e = new Protocol_1.Aki.Protocol.Wpg,
            r = new Protocol_1.Aki.Protocol.Kpg;
        r.Xpg = new Protocol_1.Aki.Protocol.Xpg, r.Xpg.w6n = ModelManager_1.ModelManager.SpringManorModel.ActivityData.Id, e.Kpg = r, Net_1.Net.Call(24560, e, e => {
            e && e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 22152)
        })
    }
    Iyg(e, r, t) {
        var o, a = ConfigManager_1.ConfigManager.SpringManorConfig?.GetSpringManorBrochureById(r);
        if (a && this.C3g(a.Type)) switch (a.Type) {
            case 0:
            case 1:
                UiManager_1.UiManager.IsViewOpen("Spring26AlbumPropView") || (o = {
                    ActivityId: e,
                    ConfigId: this.LatestUnlockBookItemId = t,
                    BrochureId: this.LatestUnlockBrochureId = r
                }, UiManager_1.UiManager.OpenView("Spring26AlbumPropView", o));
                break;
            case 2:
                UiManager_1.UiManager.IsViewOpen("Spring26BrochureCompletedView") || (o = {
                    ConfigId: t
                }, UiManager_1.UiManager.OpenView("Spring26BrochureCompletedView", o))
        }
    }
    C3g(e) {
        switch (e) {
            case 0:
            case 1:
                return ModelManager_1.ModelManager.SpringManorModel.ActivityData.IsFunctionUnlocked(7);
            case 2:
                return ModelManager_1.ModelManager.SpringManorModel.ActivityData.IsFunctionUnlocked(8)
        }
        return !1
    }
    static RequestBrochureReward(e, r, t, o) {
        r = ConfigManager_1.ConfigManager.SpringManorConfig?.GetSpringManorBrochureByActivityAndType(e, r);
        if (r) {
            const i = ModelManager_1.ModelManager.SpringManorModel.ActivityData;
            if (i) {
                var a = Protocol_1.Aki.Protocol.J_g.create();
                a.w6n = e, a.rug = r.Id;
                const _ = [];
                if (o)
                    for (const t of r.BookItemIds) {
                        var n = i?.GetBookItemDataById(t);
                        n && n.sug === Protocol_1.Aki.Protocol.sug.Proto_BookItemUnlock && _.push(t)
                    } else _.push(t);
                a.hug = _, Net_1.Net.Call(16616, a, e => {
                    if (e)
                        if (e.G9n === Protocol_1.Aki.Protocol.Q4n.KRs) {
                            for (const r of _) i?.SetTargetBookItemState(r, Protocol_1.Aki.Protocol.sug.Proto_BookItemRewarded), ActivityControllerHolder_1.ActivityControllerHolder.SpringManorController.LatestUnlockBookItemId === r && (ActivityControllerHolder_1.ActivityControllerHolder.SpringManorController.LatestUnlockBookItemId = 0, ActivityControllerHolder_1.ActivityControllerHolder.SpringManorController.LatestUnlockBrochureId = 0);
                            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnBrochureBookItemStateUpdate)
                        } else ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.G9n, 19661)
                })
            }
        }
    }
    ClearCustomTrack() {
        this.StopTrackRewardTask(), this.StopTrackSkipEntry(), this.StopCurrentTrackSubQuest(), void 0 !== this.kkg && TimerSystem_1.GameplayTimerSystem.Remove(this.kkg)
    }
    TryStartTrackCheckTimer() {
        if (void 0 === this.kkg) {
            const r = ModelManager_1.ModelManager.SpringManorModel;
            r.HasAnyCanAutoEndTrack() && (this.kkg = TimerSystem_1.GameplayTimerSystem.Forever(() => {
                var e;
                r.HasAnyCanAutoEndTrack() ? ((e = r.GetCurrentTrackRewardPosition()) && r.CheckPositionIsInAutoEndRange(e) && this.StopTrackRewardTask(), (e = r.GetCurrentTrackGetWayPosition()) && r.CheckPositionIsInAutoEndRange(e) && this.StopTrackSkipEntry()) : (void 0 !== this.kkg && TimerSystem_1.GameplayTimerSystem.Remove(this.kkg), this.kkg = void 0)
            }, AUTO_CHECK_TRACK_RANGE_INTERVAL))
        }
    }
    ExecuteSkipEntry(e, r) {
        var t, o = ConfigManager_1.ConfigManager.SpringManorConfig?.GetSkipEntryConfigById(e);
        o && (0 < o.JumpId ? SkipTaskManager_1.SkipTaskManager.RunByConfigId(o.JumpId) : (o.IsTeleport ? (o = o.TrackPosition, t = Vector_1.Vector.Create(Number(o[0]), Number(o[1]), Number(o[2])), o = Rotator_1.Rotator.Create(Number(o[3]), Number(o[4]), Number(o[5])), ControllerHolder_1.ControllerHolder.TeleportController.TeleportPlayer({
            ClientReason: "SpringManorSkipEntry",
            TargetPosition: t.ToUeVector(),
            TargetRotation: o.ToUeRotator(),
            TeleportMode: 1
        })) : ActivityControllerHolder_1.ActivityControllerHolder.SpringManorController?.TrackSkipEntry(e), r?.()))
    }
    TrackSkipEntry(e) {
        var r, t = ModelManager_1.ModelManager.SpringManorModel,
            o = t.GetCurrentTrackGetWayId();
        o === e || !(r = ConfigManager_1.ConfigManager.SpringManorConfig.GetSkipEntryConfigById(e)) || r.TrackPosition.length < VECTOR_DIMENSION || (0 < o && this.StopTrackSkipEntry(), o = r.TrackPosition, o = Vector_1.Vector.Create(Number(o[0]), Number(o[1]), Number(o[2])), ControllerHolder_1.ControllerHolder.TrackController.StartTrack({
            TrackSource: 0,
            Id: e,
            TrackTarget: o,
            IconPath: r.TrackIconPath
        }), t.SetCurrentTrackGetWayId(e, o), this.TryStartTrackCheckTimer())
    }
    StopTrackSkipEntry() {
        var e = ModelManager_1.ModelManager.SpringManorModel,
            r = e.GetCurrentTrackGetWayId();
        0 !== r && (e.ClearCurrentTrackGetWayId(), ControllerHolder_1.ControllerHolder.TrackController.EndTrack(0, r))
    }
    TrackRewardTask(e) {
        var r, t = ModelManager_1.ModelManager.SpringManorModel,
            o = t.GetCurrentTrackRewardId();
        o !== e && (r = ConfigManager_1.ConfigManager.SpringManorConfig.GetRewardTaskConfigById(e)) && 2 === r.SkipType && (0 < o && this.StopTrackRewardTask(), o = r.SkipParam, r = Vector_1.Vector.Create(Number(o[0]), Number(o[1]), Number(o[2])), o = t.GetActivityConfig(), ControllerHolder_1.ControllerHolder.TrackController.StartTrack({
            TrackSource: 0,
            Id: e,
            TrackTarget: r,
            IconPath: o.TrackRewardIconPath
        }), t.SetCurrentTrackRewardId(e, r), this.TryStartTrackCheckTimer())
    }
    StopTrackRewardTask() {
        var e = ModelManager_1.ModelManager.SpringManorModel,
            r = e.GetCurrentTrackRewardId();
        0 !== r && (e.ClearCurrentTrackRewardId(), ControllerHolder_1.ControllerHolder.TrackController.EndTrack(0, r))
    }
    UpdateRewardTrack() {
        var e = ModelManager_1.ModelManager.SpringManorModel,
            r = e.GetCurrentTrackRewardId();
        r <= 0 || 1 !== e.ActivityData?.GetRewardTaskData(r)?.Status && this.StopTrackRewardTask()
    }
    TrackSubQuest(e) {
        var r = ModelManager_1.ModelManager.SpringManorModel,
            t = r.GetTrackingSubQuestId();
        t !== e && ModelManager_1.ModelManager.QuestNewModel.GetQuest(e) && (r.CheckTrackingSubQuest() && this.StopTrackSubQuest(t), this.EU_(e), this.Nxg(e), r.SetTrackingSubQuestId(e))
    }
    StopCurrentTrackSubQuest() {
        var e = ModelManager_1.ModelManager.SpringManorModel.GetTrackingSubQuestId();
        this.StopTrackSubQuest(e)
    }
    StopTrackSubQuest(e) {
        var r = ModelManager_1.ModelManager.SpringManorModel;
        r.IsTrackingSubQuest(e) && (this.Vxg(), this.IU_(), r.ClearTrackingSubQuest())
    }
    Nxg(e) {
        var r = ModelManager_1.ModelManager.SpringManorModel,
            r = (r.CheckTrackingSubQuest() && this.Vxg(), r.GetQuestTrackPosition(e)),
            t = ModelManager_1.ModelManager.QuestNewModel.GetQuest(e),
            t = ConfigManager_1.ConfigManager.QuestNewConfig.GetQuestTypeMark(t.QuestMarkId);
        ControllerHolder_1.ControllerHolder.TrackController.StartTrack({
            TrackSource: 5,
            Id: e,
            TrackTarget: r,
            IconPath: t
        })
    }
    Vxg() {
        var e = ModelManager_1.ModelManager.SpringManorModel;
        e.CheckTrackingSubQuest() && ControllerHolder_1.ControllerHolder.TrackController.EndTrack(5, e.GetTrackingSubQuestId())
    }
    EU_(e) {
        var e = ModelManager_1.ModelManager.QuestNewModel.GetQuest(e);
        e && e.HasBehaviorTree() && (e = e.Tree?.GetBlackBoard()?.CreateShowData(!1)) && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.GeneralLogicTreeStartShowTrackText, e, 0, !1)
    }
    IU_() {
        var e = ModelManager_1.ModelManager.SpringManorModel.GetTrackingSubQuestId(),
            e = ModelManager_1.ModelManager.QuestNewModel.GetQuest(e);
        e && e.HasBehaviorTree() && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.GeneralLogicTreeEndShowTrackText, e.TreeId, 0, !1)
    }
    async ChangeRoleRequest(e) {
        var r = ModelManager_1.ModelManager.EditFormationModel,
            t = r.GetCurrentFormationData;
        if (t) {
            var o = r.GetCurrentFormationId;
            if (o) {
                if (o !== e) {
                    var a = [];
                    for (const i of t.GetRoleIdList) a.push(i);
                    var n, o = a.includes(e),
                        t = t.GetCurrentRolePosition - 1,
                        o = (o ? (o = a.indexOf(e), n = a[t], a[t] = a[o], a[o] = n) : a[t] = e, await ControllerHolder_1.ControllerHolder.EditFormationController.UpdateFormationRequest(r.GetCurrentFormationId, !0, a, e));
                    o && await ModelManager_1.ModelManager.SceneTeamModel.LoadTeamPromise?.Promise
                }
            } else Log_1.Log.CheckError() && Log_1.Log.Error("SpringManor", 90, "尝试切换角色，但没有当前角色ID！")
        } else Log_1.Log.CheckError() && Log_1.Log.Error("SpringManor", 90, "尝试切换角色，但没有当前编队数据！")
    }
}(exports.SpringManorController = SpringManorController).SpringManorInputHandler = e => {
    var r = ModelManager_1.ModelManager.SpringManorModel?.ActivityData;
    if (r) switch (e) {
        case InputMappingsDefine_1.actionMappings.切换角色1:
            r.IsFunctionUnlocked(0) && UiManager_1.UiManager.OpenView("Spring26GameplayEntryView");
            break;
        case InputMappingsDefine_1.actionMappings.切换角色2:
            r.IsFunctionUnlocked(3) && ControllerHolder_1.ControllerHolder.FurnitureController.OpenFurnitureAreaSelectView();
            break;
        case InputMappingsDefine_1.actionMappings.切换角色3:
            UiManager_1.UiManager.OpenView("Spring26RewardView")
    }
};
//# sourceMappingURL=SpringManorController.js.map