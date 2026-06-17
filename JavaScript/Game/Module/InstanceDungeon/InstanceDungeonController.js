"use strict";
var _a;
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.InstanceDungeonController = void 0;
const ue_1 = require("ue"),
    Log_1 = require("../../../Core/Common/Log"),
    Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    Net_1 = require("../../../Core/Net/Net"),
    MathUtils_1 = require("../../../Core/Utils/MathUtils"),
    StringUtils_1 = require("../../../Core/Utils/StringUtils"),
    BaseConfigController_1 = require("../../../Launcher/BaseConfig/BaseConfigController"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../Common/TimeUtil"),
    LevelEventLockInputState_1 = require("../../LevelGamePlay/LevelEventLockInputState"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    UiControllerBase_1 = require("../../Ui/Base/UiControllerBase"),
    InputMappingsDefine_1 = require("../../Ui/InputDistribute/InputMappingsDefine"),
    UiManager_1 = require("../../Ui/UiManager"),
    WorldGlobal_1 = require("../../World/WorldGlobal"),
    BlackScreenController_1 = require("../BlackScreen/BlackScreenController"),
    ConfirmBoxDefine_1 = require("../ConfirmBox/ConfirmBoxDefine"),
    ReconnectDefine_1 = require("../ReConnect/ReconnectDefine"),
    ScrollingTipsController_1 = require("../ScrollingTips/ScrollingTipsController"),
    SeamlessTravelDefine_1 = require("../SeamlessTravel/SeamlessTravelDefine"),
    InstanceDungeonDefine_1 = require("./Define/InstanceDungeonDefine"),
    InstanceDungeonExitHandlerBase_1 = require("./Define/InstanceDungeonExitHandler/InstanceDungeonExitHandlerBase"),
    InstanceDungeonExitHandlerDefine_1 = require(
    "./Define/InstanceDungeonExitHandler/InstanceDungeonExitHandlerDefine"),
    InstanceDungeonEntranceController_1 = require("./InstanceDungeonEntranceController");
class InstanceDungeonController extends UiControllerBase_1.UiControllerBase {
    static OnAddEvents() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.GeneralLogicTreeWakeUp, this.ohi), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.WorldDoneAndCloseLoading, this.$5e), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.InputDistribute, this.rhi), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.OnInstResultNotify, this.nhi), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.LoadingViewOnAfterShow, this.Hsl)
    }
    static OnRemoveEvents() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.GeneralLogicTreeWakeUp, this.ohi),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WorldDoneAndCloseLoading, this.$5e),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.InputDistribute, this.rhi), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.OnInstResultNotify, this.nhi), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.LoadingViewOnAfterShow, this.Hsl)
    }
    static OnRegisterNetEvent() {
        Net_1.Net.Register(25427, InstanceDungeonController.shi), Net_1.Net.Register(15568,
                InstanceDungeonController.nhi), Net_1.Net.Register(23114, InstanceDungeonController.Xoh), Net_1
            .Net.Register(27313, InstanceDungeonController.pMl), Net_1.Net.Register(26728,
                InstanceDungeonController.IR1)
    }
    static OnUnRegisterNetEvent() {
        Net_1.Net.UnRegister(25427), Net_1.Net.UnRegister(15568), Net_1.Net.UnRegister(23114), Net_1.Net
            .UnRegister(27313), Net_1.Net.UnRegister(26728)
    }
    static GetBeInviteOverdueTime(e) {
        return e ? (e.GetLimitTimestamp() - TimeUtil_1.TimeUtil.GetServerTimeStamp()) / WorldGlobal_1
            .ONE_SECOND_FOR_MILLISECOND : 0
    }
    static GetInstExchangeRewardRequest(e) {
        var n = new Protocol_1.Aki.Protocol.Kos;
        n.Cal = e, Net_1.Net.Call(26966, n, e => {
            e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder
                .ErrorCodeController.OpenErrorCodeScrollingTipsView(e.Q4n, []), Log_1.Log
            .CheckDebug() && Log_1.Log.Debug("MultiPlayerTeam", 5, "协议接收", ["协议id", "10214" + Protocol_1
                    .Aki.Protocol.Qos.name
                ])
        })
    }
    static OnClickInstanceDungeonExitButton(e, n, r = !0) {
        var o, t = ModelManager_1.ModelManager.GameModeModel.InstanceDungeon,
            t = InstanceDungeonExitHandlerDefine_1.dungeonExitHandlerMap.get(t.InstSubType);
        t && t.Checker() ? ((o = new InstanceDungeonExitHandlerBase_1.InstanceDungeonExitHandlerData)
            .IsButton = r, o.ConfirmBack = e, o.CancelBack = n, t.HandleExit(o)) : (t = this
            .GetExitConfirmBoxConfigId(), this.OpenNormalInstanceDungeonExitConfirmBox(t, e, n, r))
    }
    static OpenNormalInstanceDungeonExitConfirmBox(e, n, r, o) {
        const t = this.NeedOpenReChallengeConfirmBox();
        var l = ModelManager_1.ModelManager.InstanceDungeonModel?.InstanceFinishSuccess;
        ModelManager_1.ModelManager.InstanceDungeonModel?.GetInstanceDungeonInfo()
            ?.FinishEscAction && o && 1 === l ? InstanceDungeonEntranceController_1
            .InstanceDungeonEntranceController.LeaveInstanceDungeonRequest(1) : ((o = new ConfirmBoxDefine_1
                    .ConfirmBoxDataNew(e))
                .IsEscViewTriggerCallBack = !1, o.FunctionMap.set(0, r), o.FunctionMap.set(1, () => {
                    t && (this.Syn() || InstanceDungeonEntranceController_1
                            .InstanceDungeonEntranceController.LeaveInstanceDungeonRequest(), EventSystem_1
                            .EventSystem.Emit(EventDefine_1.EEventName.LeaveInstanceDungeonConfirm)),
                        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                        .LeaveInstanceExternalCancel), r && r()
                }), o.FunctionMap.set(2, () => {
                    if (!this.Syn())
                        if (t) InstanceDungeonEntranceController_1.InstanceDungeonEntranceController
                            .RestartInstanceDungeon();
                        else {
                            if (BaseConfigController_1.BaseConfigController
                                .GetIosAuditFirstDownloadTipWithSkip()) return ue_1
                                .KuroVariableFunctionLibrary.SetBoolValue("IosAuditNeedHotPatch", !0),
                                void ControllerHolder_1.ControllerHolder.ReConnectController.Logout(
                                    ReconnectDefine_1.ELogoutReason.ExitGameConfirmBox);
                            InstanceDungeonEntranceController_1.InstanceDungeonEntranceController
                                .LeaveInstanceDungeonRequest()
                        } EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                        .LeaveInstanceDungeonConfirm), EventSystem_1.EventSystem.Emit(EventDefine_1
                        .EEventName.LeaveInstanceExternalConfirm), n && n()
                }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(o))
    }
    static NeedOpenReChallengeConfirmBox() {
        var e = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(ModelManager_1.ModelManager
                .CreatureModel.GetInstanceId())
            .InstSubType;
        return (4 === e || 43 === e) && !ModelManager_1.ModelManager.GameModeModel.IsMulti
    }
    static GetExitConfirmBoxConfigId() {
        let e = void 0;
        var n = ModelManager_1.ModelManager.InstanceDungeonModel.GetCurrentDungeonExitConfirmId();
        return e = void 0 !== n && 0 < n ? n : this.NeedOpenReChallengeConfirmBox() ? 219 :
            BaseConfigController_1.BaseConfigController.GetIosAuditFirstDownloadTipWithSkip() ? 296 : 4
    }
    static Syn() {
        let e = ModelManager_1.ModelManager.InstanceDungeonEntranceModel.SelectInstanceId;
        ControllerHolder_1.ControllerHolder.GameModeController.IsInInstance() && (e = ModelManager_1
            .ModelManager.CreatureModel.GetInstanceId());
        var n = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(e);
        return 19 === n?.InstSubType || 20 === n?.InstSubType || 24 === n?.InstSubType || 21 === n
            ?.InstSubType || 22 === n?.InstSubType || 25 === n?.InstSubType || 33 === n?.InstSubType || 42 === n
            ?.InstSubType
    }
    static async PrewarTeamFightRequest(e, n, r = 0, o = 0, t, l) {
        if (!InstanceDungeonController.SkipTrailRoleCheckEnterDungeon() && ControllerHolder_1.ControllerHolder
            .RoleController.IsInRoleTrial() && !InstanceDungeonController.CanTrialRoleEnterDungeon(r, e))
        return ModelManager_1.ModelManager.InstanceDungeonModel.ClearInstanceEnterContentText(),
            ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByCode(
                "TrialRoleDungeonsLimit"), !1;
        if (ModelManager_1.ModelManager.SceneTeamModel.IsPhantomTeam) return ModelManager_1.ModelManager
            .InstanceDungeonModel.ClearInstanceEnterContentText(), ScrollingTipsController_1
            .ScrollingTipsController.ShowTipsById("PhantomFormationEnterInstanceTip"), !1;
        if (this.IsForbidDungeon(e)) return ModelManager_1.ModelManager.InstanceDungeonModel
            .ClearInstanceEnterContentText(), ScrollingTipsController_1.ScrollingTipsController
            .ShowTipsById("PhantomFormationEnterInstanceTip"), !1;
        InstanceDungeonEntranceController_1.InstanceDungeonEntranceController.RestoreDungeonEntranceEntity();
        var a = [];
        for (const _ of n) 0 !== _ && a.push(_);
        var i = Protocol_1.Aki.Protocol.Oos.create(),
            e = (i.d5n = e, i.C5n = a, i.L9n = r, i.g5n = o, i.f5n = t, i.Tzs = l ?? [], i.$ah = ModelManager_1
                .ModelManager.InstanceDungeonModel.InstanceEnterContentText, i.eUc = ModelManager_1.ModelManager
                .InstanceDungeonModel.InstanceContinue, BlackScreenController_1.BlackScreenController
                .AddBlackScreen("None", "PreWarLeaveScene"), InstanceDungeonController.jsl = !0, await Net_1.Net
                .CallAsync(29337, i)
                .finally(() => {
                    BlackScreenController_1.BlackScreenController.RemoveBlackScreen("None",
                        "PreWarLeaveScene")
                }));
        return ModelManager_1.ModelManager.InstanceDungeonModel.InstanceContinue = !1, ModelManager_1
            .ModelManager.InstanceDungeonModel.ClearInstanceEnterContentText(), e.Q4n !== Protocol_1.Aki
            .Protocol.Q4n.KRs ? (ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e
                    .Q4n, 17046, void 0, !0, InstanceDungeonController.Stc(e.Q4n)), EventSystem_1.EventSystem
                .Emit(EventDefine_1.EEventName.EnterInstanceDungeonFail, e.Q4n), !1) : (ModelManager_1
                .ModelManager.InstanceDungeonModel.LastEnterRoleList = n, EventSystem_1.EventSystem.Emit(
                    EventDefine_1.EEventName.EnterInstanceDungeon), !0)
    }
    static async SingleInstReChallengeRequest() {
        if (ModelManager_1.ModelManager.SceneTeamModel.IsPhantomTeam) return ScrollingTipsController_1
            .ScrollingTipsController.ShowTipsById("PhantomFormationEnterInstanceTip"), !1;
        InstanceDungeonEntranceController_1.InstanceDungeonEntranceController.RestoreDungeonEntranceEntity();
        var e = Protocol_1.Aki.Protocol.ins.create(),
            e = (BlackScreenController_1.BlackScreenController.AddBlackScreen("None",
                    "SingleInstReChallengeRequest"), await Net_1.Net.CallAsync(23802, e)
                .finally(() => {
                    BlackScreenController_1.BlackScreenController.RemoveBlackScreen("None",
                        "SingleInstReChallengeRequest")
                }));
        return e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? (ControllerHolder_1.ControllerHolder
            .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 29836), !1) : (EventSystem_1.EventSystem.Emit(
            EventDefine_1.EEventName.EnterInstanceDungeon), !0)
    }
    static TeleportDungeonRequest(e, n = !0) {
        var r = Protocol_1.Aki.Protocol.oC_.create();
        r.w5n = this.TeleportDungeonActionIncIdHandle, r.ORs = this.TeleportDungeonActionHostIdHandle, r.C5n =
            e, r.ybs = n, r.eUc = this.TeleportDungeonContinueLastInst, Net_1.Net.Call(17820, r, e => {
                e.Cvs !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder
                    .ErrorCodeController.OpenErrorCodeTipView(e.Cvs, 17046)
            }), ModelManager_1.ModelManager.InstanceDungeonModel.LastEnterRoleList = e, this
            .TeleportDungeonContinueLastInst = !1, this.TeleportDungeonActionHostIdHandle = 0, this
            .TeleportDungeonActionIncIdHandle = 0
    }
    static IsForbidDungeon(e) {
        if (!this.XJa) {
            if (!this.YJa) return !0;
            if (!this.YJa.includes(e)) return !0
        }
        return !1
    }
    static UpdateForbidDungeon(e, n) {
        this.XJa = e, this.YJa = n
    }
    static UpdateTrialRoleDungeonWhiteList(e) {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("InstanceDungeon", 48, "更新试用角色副本白名单", ["DungeonList", e]);
        var n = ModelManager_1.ModelManager.InstanceDungeonModel.TrialRoleDungeonWhiteList;
        n.length = 0;
        for (const r of e) n.push(r)
    }
    static SkipTrailRoleCheckEnterDungeon() {
        var e = ModelManager_1.ModelManager.CreatureModel.GetInstanceId();
        return !(e <= 0 || (e = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(e), !
            InstanceDungeonDefine_1.trialRoleSkipCheckInstanceType.includes(e.InstSubType)))
    }
    static CanTrialRoleEnterDungeon(e, n) {
        if (e <= 0 || n <= 0) return !1;
        if (!ModelManager_1.ModelManager.InstanceDungeonModel.TrialRoleDungeonWhiteList.includes(n)) return !1;
        let r = !0;
        var n = ModelManager_1.ModelManager.CreatureModel.GetInstanceId(),
            n = (0 < n && 12 === (n = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(n))
                ?.InstSubType && 0 < n?.WorldDungeonSubType && (r = !1), ConfigManager_1.ConfigManager
                .InstanceDungeonEntranceConfig.GetConfig(e));
        return !(r && (!n || 2 !== n.FlowId))
    }
    static Stc(e) {
        return e !== Protocol_1.Aki.Protocol.Q4n.Proto_TeamParkMemberErr
    }
    static CheckAndShowDungeonArchiveExpireTips(e) {
        var n;
        !ModelManager_1.ModelManager.InstanceDungeonEntranceModel.IsDungeonArchiveActivate(e) || e <= 0 ||
            ModelManager_1.ModelManager.InstanceDungeonEntranceModel.IsDungeonArchiveExpire(e) && !
            ModelManager_1.ModelManager.InstanceDungeonEntranceModel.IsDungeonArchiveExpireTipsShow(e) && (n =
                ModelManager_1.ModelManager.InstanceDungeonEntranceModel.GetDungeonArchiveExpireLocalTips(e),
                StringUtils_1.StringUtils.IsEmpty(n) || ControllerHolder_1.ControllerHolder
                .ScrollingTipsController.ShowTipsByTextId(n), ModelManager_1.ModelManager
                .InstanceDungeonEntranceModel.SetDungeonArchiveExpireTipsShow(e))
    }
}
exports.InstanceDungeonController = InstanceDungeonController, (_a = InstanceDungeonController)
    .XJa = !0, InstanceDungeonController.jsl = !1, InstanceDungeonController.YJa = [], InstanceDungeonController.rhi =
    e => {
        !ControllerHolder_1.ControllerHolder.GameModeController.IsInInstance() || e !== InputMappingsDefine_1
            .actionMappings.功能菜单 || LevelEventLockInputState_1.LevelEventLockInputState.InputLimitEsc ||
            ControllerHolder_1.ControllerHolder.ConfirmBoxController.CheckIsConfirmBoxOpen() ||
            InstanceDungeonController.OnClickInstanceDungeonExitButton()
    }, InstanceDungeonController.ohi = () => {
        var e;
        ControllerHolder_1.ControllerHolder.GameModeController.IsInInstance() && ((e = ModelManager_1.ModelManager
            .InstanceDungeonModel.GetInstanceDungeonInfo()) || Log_1.Log.CheckDebug() && Log_1.Log.Debug(
            "InstanceDungeon", 27, "加载结束但是副本行为树为空"), e?.SetTrack(!0))
    }, InstanceDungeonController.$5e = () => {
        ControllerHolder_1.ControllerHolder.GameModeController.IsInInstance() && (ModelManager_1.ModelManager
                .InstanceDungeonModel.ConstructCurrentDungeonAreaName(), ModelManager_1.ModelManager
                .InstanceDungeonModel.GetInstanceDungeonName() && UiManager_1.UiManager.OpenView(
                    "InstanceDungeonAreaView"), ModelManager_1.ModelManager.InstanceDungeonModel
                .CurrentInstanceIsFinish = ModelManager_1.ModelManager.ExchangeRewardModel?.IsFinishInstance(
                    ModelManager_1.ModelManager.InstanceDungeonEntranceModel.InstanceId)), _a
            .TeleportDungeonActionDungeonIdHandle && (ControllerHolder_1.ControllerHolder.EditBattleTeamController
                .PlayerOpenEditBattleTeamView(_a.TeleportDungeonActionDungeonIdHandle, !1, !1), _a
                .TeleportDungeonActionDungeonIdHandle = 0)
    }, InstanceDungeonController.shi = e => {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("InstanceDungeon", 5, "副本信息通知", ["副本玩法Id:", e.s5n]), ModelManager_1
            .ModelManager.InstanceDungeonModel.CreateInstanceInfo(e.s5n)
    }, InstanceDungeonController.nhi = e => {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("InstanceDungeon", 5, "副本结束通知", ["副本Id:", e.s5n]), e.s5n !==
            ModelManager_1.ModelManager.CreatureModel.GetInstanceId() ? Log_1.Log.CheckDebug() && Log_1.Log.Debug(
                "InstanceDungeon", 63, "副本结束通知跳过更新,与当前副本id不一致", ["副本Id:", e.s5n], ["当前副本Id:", ModelManager_1
                    .ModelManager.CreatureModel.GetInstanceId()
                ]) : (ModelManager_1.ModelManager.InstanceDungeonModel.InstanceFinishSuccess = e.tMs ? 1 : 2, 1 ===
                ModelManager_1.ModelManager.InstanceDungeonModel.InstanceFinishSuccess && "" !== ControllerHolder_1
                .ControllerHolder.OnlineController.HandleTips && (ControllerHolder_1.ControllerHolder
                    .ScrollingTipsController.ShowTipsByTextId("OnlineSomeOneLeaveInstance"), ControllerHolder_1
                    .ControllerHolder.OnlineController.HandleTips = ""), ModelManager_1.ModelManager
                .InstanceDungeonModel.InstanceRewardHaveTake = e.Ews, EventSystem_1.EventSystem.Emit(EventDefine_1
                    .EEventName.OnDungeonFinish))
    }, InstanceDungeonController.Hsl = () => {
        InstanceDungeonController.jsl && (BlackScreenController_1.BlackScreenController.RemoveBlackScreen("None",
            "PreWarLeaveScene"), InstanceDungeonController.jsl = !1)
    }, InstanceDungeonController.TeleportDungeonActionHostIdHandle = 0, InstanceDungeonController
    .TeleportDungeonActionIncIdHandle = 0, InstanceDungeonController.TeleportDungeonActionDungeonIdHandle = 0,
    InstanceDungeonController.TeleportDungeonContinueLastInst = !1, InstanceDungeonController.Xoh = n => {
        var e, r = n.M9n;
        _a.TeleportDungeonActionHostIdHandle = n.ORs, _a.TeleportDungeonActionIncIdHandle = n.w5n, ModelManager_1
            .ModelManager.SundryModel?.IsBlockTpDungeon() ? (ScrollingTipsController_1.ScrollingTipsController
                .ShowTipsByText("TeleportDungeon被GM屏蔽，跳过执行"), _a.TeleportDungeonRequest([], !1)) : ControllerHolder_1
            .ControllerHolder.InstanceDungeonController.IsForbidDungeon(r) ? (ScrollingTipsController_1
                .ScrollingTipsController.ShowTipsById("PhantomFormationEnterInstanceTip"), _a.TeleportDungeonRequest([],
                    !1)) : !ControllerHolder_1.ControllerHolder.ConfirmBoxController.CheckIsConfirmBoxOpen() && (e =
                ModelManager_1.ModelManager.InstanceDungeonEntranceModel.InstanceId, e = ConfigManager_1.ConfigManager
                .InstanceDungeonConfig.GetConfig(e)) && e.InstType ? (_a.TeleportDungeonContinueLastInst = n.eUc, n
                .gS_ ? ((e = new ConfirmBoxDefine_1.ConfirmBoxDataNew(164))
                    .FunctionMap.set(2, () => {
                        var e = n.M9n;
                        ModelManager_1.ModelManager.InstanceDungeonEntranceModel.InstanceId = e, _a
                            .TeleportDungeonRequest(ModelManager_1.ModelManager.InstanceDungeonModel
                                .LastEnterRoleList)
                    }), e.FunctionMap.set(1, () => {
                        _a.TeleportDungeonRequest([], !1), ControllerHolder_1.ControllerHolder.ConfirmBoxController
                            .CloseConfirmBoxView()
                    }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(e)) : n.CS_ ? (
                    ModelManager_1.ModelManager.EditBattleTeamModel.IsFormTeleportAction = !0, ModelManager_1
                    .ModelManager.LoadingModel?.IsLoading ? _a.TeleportDungeonActionDungeonIdHandle = r :
                    ControllerHolder_1.ControllerHolder.EditBattleTeamController.PlayerOpenEditBattleTeamView(r, !1, !1)
                    ) : n.f5n?.p5n === Protocol_1.Aki.Protocol.p5n.Proto_Seamless && n.f5n.R$s?.PG1.includes(Protocol_1
                    .Aki.Protocol.xG1.Proto_Kite) ? ((e = new SeamlessTravelDefine_1.SeamlessTravelContext)
                    .ParseConfig(n.f5n.R$s), ControllerHolder_1.ControllerHolder.SeamlessTravelController
                    .EnableSeamlessTravel(e, !0)
                    .then(e => {
                        _a.TeleportDungeonRequest([])
                    })) : _a.TeleportDungeonRequest(ModelManager_1.ModelManager.InstanceDungeonModel.LastEnterRoleList)
                ) : _a.TeleportDungeonRequest([], !1)
    }, InstanceDungeonController.pMl = e => {
        e = e.M9n, e = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(e), e = e && e.InstType ===
            Protocol_1.Aki.Protocol.i4s.Proto_BigWorldInstance ? "TrialRoleTransmitLimit" : "TrialRoleDungeonsLimit";
        ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByCode(e)
    }, InstanceDungeonController.IR1 = e => {
        ModelManager_1.ModelManager.InstanceDungeonModel?.ClearInstanceIdsWithSaveData();
        for (const r of e.BVn) {
            var n = MathUtils_1.MathUtils.LongToNumber(r);
            ModelManager_1.ModelManager.InstanceDungeonModel?.AddInstanceIdsWithSaveData(n)
        }
    };
//# sourceMappingURL=InstanceDungeonController.js.map
