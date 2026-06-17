"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.DeadReviveController = void 0;
const UE = require("ue"),
    Log_1 = require("../../../Core/Common/Log"),
    Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    Net_1 = require("../../../Core/Net/Net"),
    TimerSystem_1 = require("../../../Core/Timer/TimerSystem"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    UiControllerBase_1 = require("../../Ui/Base/UiControllerBase"),
    InputDistributeController_1 = require("../../Ui/InputDistribute/InputDistributeController"),
    UiManager_1 = require("../../Ui/UiManager"),
    BuffItemControl_1 = require("../BuffItem/BuffItemControl"),
    ConfirmBoxController_1 = require("../ConfirmBox/ConfirmBoxController"),
    ConfirmBoxDefine_1 = require("../ConfirmBox/ConfirmBoxDefine"),
    KurotatoController_1 = require("../Kurotato/KurotatoController"),
    SceneTeamController_1 = require("../SceneTeam/SceneTeamController"),
    TowerDefenceController_1 = require("../TowerDefence/TowerDefenceController"),
    DeadReviveDefine_1 = require("./DeadReviveDefine"),
    TIME_TO_REVIVE = 3e3,
    LOGIN_REVIVE = 1e3,
    OPEN_FADE_DURATION = .1,
    CLOSE_FADE_DURATION = .5;
class DeadReviveController extends UiControllerBase_1.UiControllerBase {
        static OnChangeMode() {
            return DeadReviveController.i0a(), !0
        }
        static OnAddEvents() {
            Net_1.Net.Register(17798, e => {
                DeadReviveController.r0a(e)
            }), Net_1.Net.Register(20498, e => {
                DeadReviveController.o0a(e)
            }), Net_1.Net.Register(18168, DeadReviveController.PLc), Net_1.Net.Register(17707,
                DeadReviveController.RBc), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                .PlotNetworkEnd, DeadReviveController.hWe), EventSystem_1.EventSystem.Add(EventDefine_1
                .EEventName.OnRevive, DeadReviveController.g7r)
        }
        static OnRemoveEvents() {
            Net_1.Net.UnRegister(17798), Net_1.Net.UnRegister(20498), Net_1.Net.UnRegister(18168), Net_1.Net
                .UnRegister(17707), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.PlotNetworkEnd,
                    DeadReviveController.hWe), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRevive,
                    DeadReviveController.g7r)
        }
        static ReviveRequest(e, r, o) {
            var a;
            DeadReviveController.n0a || ((a = new Protocol_1.Aki.Protocol.z1s)
                .bVn = e, void 0 !== o && (a.mwC = o), DeadReviveController.n0a = !0, Net_1.Net.Call(17060, a,
                    e => {
                        DeadReviveController.n0a = !1, e ? e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? (
                            ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e
                                .Q4n, 20168), r?.(!1)) : r?.(!0) : r?.(!1)
                    }))
        }
        static TryReviveRole(e, r, o = !1) {
            e = ModelManager_1.ModelManager.DeadReviveModel.ReviveCooldownCreatureMap.get(e);
            if (e) ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(DeadReviveDefine_1
                .REVIVE_COOLDOWN, Math.floor(.5 + MathUtils_1.MathUtils.MillisecondToSecond * e
                    .RemainMilliseconds));
            else switch (ModelManager_1.ModelManager.DeadReviveModel.ReviveMode) {
                case 0:
                    BuffItemControl_1.BuffItemControl.TryUseResurrectionItem(r);
                    break;
                case 1:
                    DeadReviveController.xLc(r, o)
            }
        }
        static TryReviveRoleWhenCurrentRoleDead(e, r) {
            var o;
            1 === ModelManager_1.ModelManager.DeadReviveModel.ReviveMode && (o = ModelManager_1.ModelManager
                .DeadReviveModel.OpenedViewName, !ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity
                ?.Entity?.Active && o && UiManager_1.UiManager.IsViewOpen(o) ? this.TryReviveRole(e, r, !0) :
                ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(DeadReviveDefine_1
                    .REVIVE_WAIT))
        }
        static CheckOtherPlayerReviveCooldown(e, r) {
            var o;
            e !== ModelManager_1.ModelManager.CreatureModel.GetPlayerId() && (e = ModelManager_1.ModelManager
                    .OnlineModel.GetCurrentTeamListById(e)) && (o = ModelManager_1.ModelManager.DeadReviveModel
                    .ReviveCooldownCreatureMap.get(r)) && ControllerHolder_1.ControllerHolder
                .ScrollingTipsController.ShowTipsByTextId(DeadReviveDefine_1.OTHER_PLAYER_REVIVE_COOLDOWN, e
                    .PlayerNumber, Math.floor(.5 + MathUtils_1.MathUtils.MillisecondToSecond * o.RemainMilliseconds)
                    )
        }
        static r0a(e) {
            var r = ModelManager_1.ModelManager.DeadReviveModel;
            if (e.W5n === ModelManager_1.ModelManager.PlayerInfoModel.GetId()) {
                r.InitReviveConfig(e.I2s), r.ReviveLimitTime = e.E2s, r.IsShowRevive = e.T2s, r.IsAutoRevive = e
                    .y2s, ModelManager_1.ModelManager.DeadReviveModel.BlockAllInput = !0,
                    InputDistributeController_1.InputDistributeController.RefreshInputTag();
                try {
                    e.y2s || !e.T2s || this.g51() || UiManager_1.UiManager.ResetToBattleView();
                    var o = ModelManager_1.ModelManager.LordGymModel;
                    o.IsChallenging() && (o.IsDeadInChallenge = !0), e.wVn ? EventSystem_1.EventSystem.Add(
                            EventDefine_1.EEventName.WorldDone, DeadReviveController.s0a) : r.SkipDeathAnim ?
                        DeadReviveController.a0a() : r.DeadDelayTimer = TimerSystem_1.GameplayTimerSystem.Delay(
                            DeadReviveController.a0a, TIME_TO_REVIVE)
                } catch (e) {
                    e instanceof Error ? Log_1.Log.CheckError() && Log_1.Log.ErrorWithStack("World", 48, "玩家死亡异常",
                            e, ["error", e.message]) : Log_1.Log.CheckError() && Log_1.Log.Error("World", 1,
                            "玩家死亡异常", ["error", e]), ModelManager_1.ModelManager.DeadReviveModel.BlockAllInput = !1,
                        InputDistributeController_1.InputDistributeController.RefreshInputTag()
                }
            }
        }
        static o0a(e) {
            var r = new UE.VectorDouble(e.P5n?.X ?? 0, e.P5n?.Y ?? 0, e.P5n?.Z ?? 0),
                o = new UE.Rotator(e.D2s?.Pitch ?? 0, e.D2s?.Yaw ?? 0, e.D2s?.Roll ?? 0);
            let a = void 0;
            var t = e.ss1;
            t && (a = Vector_1.Vector.Create(t.X, t.Y, t.Z)), Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 48,
                "执行复活流程", ["PlayerId", e.W5n], ["Location", r], ["Rotator", o], ["Gravity", a], ["ReviveType", e
                    .R2s
                ]), e.W5n === ModelManager_1.ModelManager.PlayerInfoModel.GetId() ? DeadReviveController.h0a(e,
                r, o, a) : DeadReviveController.i$s(e, r, o)
        }
        static async h0a(e, r, o, a) {
            e.P2s && ControllerHolder_1.ControllerHolder.SubLevelController.LoadOrUnloadSubLevel(e.U2s, e.W$_);
            for (const _ of ModelManager_1.ModelManager.SceneTeamModel.GetTeamEntities(!0)) {
                var t = _.Entity?.GetComponent(3);
                t?.SetInputRotator(o), t?.SetActorLocationAndRotation(r, o, "复活流程", !1)
            }
            var l, n, i;
            if (DeadReviveController.i0a(), ModelManager_1.ModelManager.DeadReviveModel.ClearReviveData(), !(e
                    .R2s <= 0)) return DeadReviveController.xFt(r) ? (Log_1.Log.CheckInfo() && Log_1.Log.Info(
                    "World", 48, "播放剧情并进行无加载传送"), (n = ModelManager_1.ModelManager.DeadReviveModel
                    .ReviveConfig?.ReviveSequencePath) && "" !== n ? (i = (n = n.split(","))[0], l = Number(
                        n[1]), n = Number(n[2]), ControllerHolder_1.ControllerHolder.LevelLoadingController
                    .OpenLoading(0, 3, "DeadRevive_SelfRevive", void 0, OPEN_FADE_DURATION), i =
                    ControllerHolder_1.ControllerHolder.FlowController.StartFlow(i, l, n), ModelManager_1
                    .ModelManager.DeadReviveModel.ReviveFlowIncId = i, ModelManager_1.ModelManager
                    .DeadReviveModel.RevivePosition = r, ModelManager_1.ModelManager.DeadReviveModel
                    .ReviveRotator = o, void(ModelManager_1.ModelManager.DeadReviveModel.ReviveGravity = a)
                    ) : void DeadReviveController.fFn(r, o, a, "RevivePerform")) : void(e.ZCa ?
                await ControllerHolder_1.ControllerHolder.TeleportController.TeleportPlayer({
                    ClientReason: "SelfRevive",
                    TargetPosition: r,
                    TargetRotation: o,
                    TargetGravityDirect: a,
                    TeleportMode: 0,
                    TeleportCfgId: e.w2s
                })
                .finally(() => {
                    Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 79, "复活传送完成，复活结束"),
                        DeadReviveController.PlayerReviveEnded()
                }) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 48, "复活执行无加载传送"),
                    DeadReviveController.fFn(r, o, a, "NoLoadingRevive")));
            TimerSystem_1.GameplayTimerSystem.Delay(DeadReviveController.PlayerReviveEnded, LOGIN_REVIVE)
        }
        static xFt(e) {
            if (!ControllerHolder_1.ControllerHolder.GameModeController.IsInInstance()) return Log_1.Log
            .CheckDebug() && Log_1.Log.Debug("World", 48, "非副本中不允许复活表演"), !1;
            let r = !1;
            for (const o of ModelManager_1.ModelManager.SceneTeamModel.GetTeamEntities(!0))
                if ((o.Entity?.GetComponent(221))
                    ?.HasTag(-58810558)) {
                    r = !0;
                    break
                } return !(!r || !ControllerHolder_1.ControllerHolder.TeleportController.QueryCanTeleportNoLoading(
                e) && (Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 48, "复活位置不可无加载传送，不允许复活表演"), 1))
        }
        static i$s(e, r, o) {
            for (const l of e.A2s) {
                var a = MathUtils_1.MathUtils.LongToNumber(l.F4n),
                    a = ModelManager_1.ModelManager.CreatureModel.GetEntity(a);
                if (a?.Valid)
                    if (a.IsInit) {
                        var t = a.Entity.GetComponent(3);
                        t.SetInputRotator(o), t.SetActorLocationAndRotation(r, o, "复活流程.复活其他角色", !1), a.Entity
                            .GetComponent(75)
                            ?.ClearReplaySamples()
                    } else {
                        t = a.Entity.GetComponent(0);
                        t?.SetLivingStatus(Protocol_1.Aki.Protocol.JEs.Proto_Alive);
                        const r = e.P5n;
                        r && t?.SetInitLocation(r)
                    }
            }
            SceneTeamController_1.SceneTeamController.ShowControlledRole(e.W5n)
        }
        static l0a() {
            var e = DeadReviveController.ULc();
            const r = e[0],
                o = e[1];
            r ? (ModelManager_1.ModelManager.DeadReviveModel.OpenedViewName = r, UiManager_1.UiManager
                .ResetToBattleView(() => {
                    1 === ModelManager_1.ModelManager.SceneTeamModel.GetGroupLivingState(ModelManager_1
                        .ModelManager.PlayerInfoModel.GetId() ?? 0, 1) ? (ModelManager_1.ModelManager
                        .DeadReviveModel.BlockAllInput = !1, InputDistributeController_1
                        .InputDistributeController.RefreshInputTag()) : UiManager_1.UiManager.OpenView(
                        r, o, () => {
                            ModelManager_1.ModelManager.DeadReviveModel.BlockAllInput = !1,
                                InputDistributeController_1.InputDistributeController.RefreshInputTag()
                        })
                })) : (ModelManager_1.ModelManager.DeadReviveModel.BlockAllInput = !1,
                InputDistributeController_1.InputDistributeController.RefreshInputTag())
        }
        static ULc() {
            var e, r, o;
            return this.g51() ? [void 0, void 0] : 1 === ModelManager_1.ModelManager.DeadReviveModel.ReviveMode ? [
                    "ShareTimesReviveView", void 0
                ] : ModelManager_1.ModelManager.GameModeModel.IsMulti ? TowerDefenceController_1
                .TowerDefenseController.CheckInInstanceDungeon() ? [TowerDefenceController_1.TowerDefenseController
                    .TryGetReviveViewName(), void 0
                ] : ["MultiReviveView", void 0] : KurotatoController_1.KurotatoController
            .CheckInKurotatoInstance() ? (o = (r = ModelManager_1.ModelManager.KurotatoModel)
                    .IsReChallengeCountUnlimited() ? 540 : 503, (e = new ConfirmBoxDefine_1.ConfirmBoxDataNew(o))
                    .IsMultipleView = !0, r.IsReChallengeCountUnlimited() || e.SetTextArgs(r
                        .GetRemainReChallengeCount()
                        .toString()), e.FunctionMap.set(1, () => {
                        KurotatoController_1.KurotatoController.RequestKurotatoSettlement()
                    }), e.FunctionMap.set(2, () => {
                        KurotatoController_1.KurotatoController.RequestKurotatoReChallenge(!0)
                    }), [ConfirmBoxController_1.ConfirmBoxController.GetUiViewName(o), e]) : ModelManager_1
                .ModelManager.DeadReviveModel.IsShowRevive ? (r = ModelManager_1.ModelManager.BabelTowerModel)
                .CheckInBattleBabelTower() && r.CheckCanRevive() ? ["BabelTowerReviveView", {
                    LevelId: (o = r.CurrentChallengeInstData)
                        .LevelId,
                    StarNum: o.CurStarNum
                }] : ModelManager_1.ModelManager.FlagChallengeBattleModel.IsInFlagChallengeDungeon ? [
                    "FlagChallengeReviveView", void 0
                ] : ["ReviveView", void 0] : [void 0, void 0]
        }
        static g51() {
            return ModelManager_1.ModelManager.DangoAbyssModel.CheckInAbyss() && ModelManager_1.ModelManager
                .DangoAbyssModel.IsChallengeFinish()
        }
        static i0a() {
            var e = ModelManager_1.ModelManager.DeadReviveModel.OpenedViewName;
            e && UiManager_1.UiManager.IsViewOpen(e) && UiManager_1.UiManager.CloseView(e), ModelManager_1
                .ModelManager.DeadReviveModel.OpenedViewName = void 0
        }
        static fFn(e, r, o, a) {
            ControllerHolder_1.ControllerHolder.TeleportController.TeleportPlayer({
                    ClientReason: a,
                    TargetPosition: e,
                    TargetRotation: r,
                    TargetGravityDirect: o,
                    TeleportMode: 2
                })
                .finally(() => {
                    SceneTeamController_1.SceneTeamController.ShowControlledRole(ModelManager_1.ModelManager
                        .PlayerInfoModel.GetId());
                    var e = new Protocol_1.Aki.Protocol.pCs,
                        e = (Net_1.Net.Call(21130, e, () => {}), ModelManager_1.ModelManager.DeadReviveModel
                            .ChangeRoleIdAfterRevive);
                    e && (e = ModelManager_1.ModelManager.SceneTeamModel.GetTeamItem(e, {
                            ParamType: 0,
                            OnlyMyRole: !0
                        }), ModelManager_1.ModelManager.DeadReviveModel.ChangeRoleIdAfterRevive = 0, e) &&
                        SceneTeamController_1.SceneTeamController.RequestChangeRole(e.GetCreatureDataId())
                })
        }
        static TryReviveCurrentRoleByShare() {
            var e = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentTeamItem;
            e && DeadReviveController.DLc(e.GetConfigId)
        }
        static xLc(e, r) {
            var o, a, t;
            ModelManager_1.ModelManager.DeadReviveModel.CurrentShareReviveTimes <= 0 ? ControllerHolder_1
                .ControllerHolder.ScrollingTipsController.ShowTipsByTextId(DeadReviveDefine_1
                .SHARE_REVIVE_NO_TIMES) : ((o = new ConfirmBoxDefine_1.ConfirmBoxDataNew(282))
                    .FunctionMap.set(2, () => {
                        r && (ModelManager_1.ModelManager.DeadReviveModel.ChangeRoleIdAfterRevive = e),
                            DeadReviveController.DLc(e)
                    }), a = ModelManager_1.ModelManager.DeadReviveModel.CurrentShareReviveTimes, t = ModelManager_1
                    .ModelManager.DeadReviveModel.MaxShareReviveTimes, o.SetTextArgs(a.toString(), t.toString()),
                    ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(o))
        }
        static DLc(e) {
            var r = new Protocol_1.Aki.Protocol.Cec;
            r.Q6n = e, Net_1.Net.Call(16833, r, () => {})
        }
    }(exports.DeadReviveController = DeadReviveController)
    .n0a = !1, DeadReviveController.s0a = () => {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WorldDone, DeadReviveController.s0a), ModelManager_1
            .ModelManager.DeadReviveModel.DeadDelayTimer = TimerSystem_1.GameplayTimerSystem.Delay(DeadReviveController
                .a0a, LOGIN_REVIVE)
    }, DeadReviveController.a0a = () => {
        ModelManager_1.ModelManager.DeadReviveModel.DeadDelayTimer = void 0, ModelManager_1.ModelManager.DeadReviveModel
            .IsAutoRevive ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 48, "自动复活"), ModelManager_1.ModelManager
                .DeadReviveModel.BlockAllInput = !1, InputDistributeController_1.InputDistributeController
                .RefreshInputTag(), DeadReviveController.ReviveRequest(!1)) : DeadReviveController.l0a()
    }, DeadReviveController.hWe = e => {
        var r = ModelManager_1.ModelManager.DeadReviveModel.ReviveFlowIncId;
        r && e.FlowIncId === r && (DeadReviveController.fFn(ModelManager_1.ModelManager.DeadReviveModel.RevivePosition,
                ModelManager_1.ModelManager.DeadReviveModel.ReviveRotator, ModelManager_1.ModelManager
                .DeadReviveModel.ReviveGravity, "RevivePerform"), ControllerHolder_1.ControllerHolder
            .LevelLoadingController.CloseLoading(0, "DeadRevive_PlotEnd", void 0, CLOSE_FADE_DURATION),
            ModelManager_1.ModelManager.DeadReviveModel.ReviveFlowIncId = 0)
    }, DeadReviveController.PlayerReviveEnded = () => {
        SceneTeamController_1.SceneTeamController.ShowControlledRole(ModelManager_1.ModelManager.PlayerInfoModel
        .GetId());
        let e = void 0;
        var r = ModelManager_1.ModelManager.DeadReviveModel.ChangeRoleIdAfterRevive;
        r && (e = ModelManager_1.ModelManager.SceneTeamModel.GetTeamItem(r, {
            ParamType: 0,
            OnlyMyRole: !0
        })), ModelManager_1.ModelManager.DeadReviveModel.ChangeRoleIdAfterRevive = 0, (e = e || ModelManager_1
            .ModelManager.GameModeModel.IsMulti ? e : ModelManager_1.ModelManager.SceneTeamModel.GetTeamItems(!0)[0]
            ) && SceneTeamController_1.SceneTeamController.RequestChangeRole(e.GetCreatureDataId())
    }, DeadReviveController.PLc = e => {
        var r = ModelManager_1.ModelManager.DeadReviveModel;
        r.CurrentShareReviveTimes = e.aAc, r.MaxShareReviveTimes = e.Sec, 0 < r.MaxShareReviveTimes && (r.ReviveMode =
            1), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnShareReviveTimesChange)
    }, DeadReviveController.RBc = e => {
        for (const a of e.gxc) {
            var r = MathUtils_1.MathUtils.LongToNumber(a.F4n),
                o = MathUtils_1.MathUtils.LongToNumber(a.ZM_);
            ModelManager_1.ModelManager.DeadReviveModel.RegisterCooldown(r, o)
        }
    }, DeadReviveController.g7r = e => {
        e = e.GetComponent(0)
            ?.GetCreatureDataId() ?? 0;
        ModelManager_1.ModelManager.DeadReviveModel.UnRegisterCooldown(e)
    };
//# sourceMappingURL=DeadReviveController.js.map
