"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.UnopenedAreaPullback = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    Net_1 = require("../../../Core/Net/Net"),
    TimerSystem_1 = require("../../../Core/Timer/TimerSystem"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    Global_1 = require("../../Global"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    CharacterUnifiedStateTypes_1 = require(
        "../../NewWorld/Character/Common/Component/Abilities/CharacterUnifiedStateTypes"),
    SceneEffectStateManager_1 = require("../../Render/Effect/PostProcess/SceneEffectStateManager"),
    UiManager_1 = require("../../Ui/UiManager"),
    DISTANCE_FACOR = 100,
    TOLERANCE_DISTANCE = 5,
    TELEPORT_DELAY_TIME = 2e4,
    TELEPORT_DELAY_TIME_GONDOLA = 5e3,
    END_DISTANCE = 250,
    TIPS_NAME = "NotOpenArea";
class UnopenedAreaPullback {
    constructor() {
        this.pLe = "Input Limited Action", this.rBe = TOLERANCE_DISTANCE * DISTANCE_FACOR, this.nBe = !1, this
            .sBe = !1, this.aBe = !1, this.hBe = !1, this.lBe = void 0, this._Be = Vector_1.Vector.Create(), this
            .uBe = Vector_1.Vector.Create(), this.jye = Vector_1.Vector.Create(), this.RTe = Vector_1.Vector
            .Create(), this.Hte = void 0, this.cBe = void 0, this.mBe = void 0, this.dBe = void 0, this.xie = (e,
            t) => {
                this.hBe && (this.CBe(e), this.sBe && (t?.Valid && (t.Entity.GetComponent(192)
                            .StopMoveToLocation("UnopenedAreaPullback.OnChangeRole"), this.gBe(t, !1)), this
                        .gBe(e, !0), this.fBe(e)), t?.Valid && EventSystem_1.EventSystem.EmitWithTarget(t
                        .Entity, EventDefine_1.EEventName.OnEnterOrExitUnopenedArea, !1), e?.Valid) && EventSystem_1
                    .EventSystem.EmitWithTarget(e.Entity, EventDefine_1.EEventName.OnEnterOrExitUnopenedArea, !0)
            }
    }
    Tick(e) {
        var t, i;
        this.hBe && this.dBe?.Valid && (ModelManager_1.ModelManager.TeleportModel.IsTeleport || ModelManager_1
            .ModelManager.PlotModel.IsInPlot ? this.t2m(!0) : (this.t2m(!1), t = Vector_1.Vector.Dist2D(this
                    ._Be, this.Hte.ActorLocationProxy), this.aBe && (i = MathUtils_1.MathUtils.SafeDivide(t,
                        this.rBe), i = MathUtils_1.MathUtils.Clamp(i, 0, 1), SceneEffectStateManager_1.default
                    .SetSceneEffectState(0, i)), !this.sBe && t > this.rBe ? (this.pBe(), this.vBe()) : this
                .sBe && t < END_DISTANCE && this.MBe() && this.EBe()))
    }
    MBe() {
        return !!ModelManager_1.ModelManager.MapModel.IsInMapPolygon(this.Hte.ActorLocationProxy) || (this.jye
            .DeepCopy(this.Hte.ActorLocationProxy), this.jye.Subtraction(this._Be, this.jye), this.jye.Z = 0,
            this.RTe.DeepCopy(this.uBe), this.RTe.Z = 0, this.RTe.DotProduct(this.jye) < 0)
    }
    pBe() {
        var e = ControllerHolder_1.ControllerHolder.GenericPromptController.GetViewNameByPromptId(TIPS_NAME);
        e && !UiManager_1.UiManager.IsViewOpen(e) && ControllerHolder_1.ControllerHolder.GenericPromptController
            .ShowPromptByCode(TIPS_NAME)
    }
    vBe() {
        this.sBe = !0, Log_1.Log.CheckInfo() && Log_1.Log.Info("Map", 42, "开始执行拉回移动操作,禁用玩家输入");
        var e = this.dBe?.Entity?.GetComponent(247)
            ?.IsOnVehicle ?? !1;
        this.SBe(!0, e), this.yBe(!1), this.IBe(), e || this.fBe(this.dBe)
    }
    EBe() {
        this.sBe = !1, Log_1.Log.CheckInfo() && Log_1.Log.Info("Map", 42, "退出拉回移动操作,恢复玩家控制"), this.SBe(!1), this
            .yBe(!0), this.TBe(this.dBe)
    }
    Clear() {
        return EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnChangeRole, this.xie) && EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.OnChangeRole, this.xie), !0
    }
    OnEnterUnopenedArea() {
        var e;
        this.hBe || (this._Be.DeepCopy(ModelManager_1.ModelManager.MapModel.GetLastSafeLocation()), !this._Be
            .IsNearlyZero() && (EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnChangeRole, this
                .xie) || EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnChangeRole, this.xie), this
                .hBe = !0, this.lBe = void 0, this.CBe(), this.LBe(!0), Log_1.Log.CheckInfo() && Log_1.Log.Info(
                    "Map", 42, "--------进入了未开放区域--------", ["EnterLoc", this._Be]), e = Global_1.Global
                .BaseCharacter?.GetEntityNoBlueprint()) && EventSystem_1.EventSystem.EmitWithTarget(e,
                EventDefine_1.EEventName.OnEnterOrExitUnopenedArea, !0))
    }
    OnExitUnopenedArea() {
        var e;
        this.hBe && (EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnChangeRole, this.xie) && EventSystem_1
                .EventSystem.Remove(EventDefine_1.EEventName.OnChangeRole, this.xie), this.hBe = !1, Log_1.Log
                .CheckInfo() && Log_1.Log.Info("Map", 42, "- - - - 离开了未开放区域- - - - "), this.LBe(!1), this.sBe &&
                this.EBe(), e = Global_1.Global.BaseCharacter?.GetEntityNoBlueprint()) && EventSystem_1.EventSystem
            .EmitWithTarget(e, EventDefine_1.EEventName.OnEnterOrExitUnopenedArea, !1)
    }
    fBe(e) {
        this.DBe(e);
        var e = e.Entity.GetComponent(192),
            t = {
                Index: 0,
                Position: this._Be
            };
        e.MoveAlongPath({
            Points: t,
            Navigation: !1,
            IsFly: !1,
            DebugMode: !0,
            Loop: !1,
            Distance: 0,
            Callback: e => {
                this.sBe && this.EBe()
            },
            ReturnFalseWhenNavigationFailed: !1
        }, "UnopenedAreaPullback.MoveToEnterLocation")
    }
    DBe(e) {
        (e.Entity?.CheckGetComponent(189))
        ?.PositionState === CharacterUnifiedStateTypes_1.ECharPositionState.Climb && (e.Entity?.GetComponent(38))
            ?.ClimbPress(!0)
    }
    RBe() {
        ModelManager_1.ModelManager.SceneTeamModel.IsAllDid() || (this.sBe && this.EBe(), Log_1.Log.CheckInfo() &&
            Log_1.Log.Info("Map", 42, "在未开放区域待太久，开始传送"), this.UBe())
    }
    UBe() {
        Net_1.Net.Call(16437, Protocol_1.Aki.Protocol.ECs.create(), e => {
            e.Q4n !== Protocol_1.Aki.Protocol.Q4n.Proto_ErrPlayerIsTeleportCanNotDoTeleport && e.Q4n !==
                Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder.ErrorCodeController
                .OpenErrorCodeTipView(e.Q4n, 26433)
        })
    }
    TBe(e) {
        var t = e.Entity.GetComponent(192),
            t = (t.StopMove(!1, "UnopenedAreaPullback.OnChangeRole"), t.StopMoveWithCallback(1,
                "UnopenedAreaPullback.OnChangeRole"), e.Entity.GetComponent(69));
        t.ClearMoveVectorCache(), t.SetActive(!0), this.gBe(e, !1), ControllerHolder_1.ControllerHolder
            .InputDistributeController.RefreshInputTag()
    }
    IBe() {
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.ForceReleaseInput, this.pLe), this.mBe
            .DirectionState === CharacterUnifiedStateTypes_1.ECharDirectionState.AimDirection ? this.mBe
            .ExitAimStatus() : this.mBe.SetDirectionState(this.mBe.DirectionState), this.cBe && this.cBe
            .CurrentSkill && (this.cBe.EndOwnerAndFollowSkills(), this.ABe(0, 0)), this.Hte.ClearInput();
        var e = this.dBe.Entity.GetComponent(69);
        e.ClearMoveVectorCache(), e.SetActive(!1), this.gBe(this.dBe, !0), ControllerHolder_1.ControllerHolder
            .InputDistributeController.RefreshInputTag()
    }
    CBe(e) {
        e && e.Valid ? this.dBe = e : this.dBe = ModelManager_1.ModelManager.CreatureModel.GetEntityById(Global_1
                .Global.BaseCharacter.EntityId), this.Hte = this.dBe.Entity.GetComponent(3), this.cBe = this.dBe
            .Entity.GetComponent(45), this.mBe = this.dBe.Entity.GetComponent(189)
    }
    ABe(e, t) {
        var i = this.Hte.Entity.GetComponent(221);
        0 === e || i?.HasTag(-2100129479) ? this.Hte.Actor.KuroSetMovementMode({
            Mode: 1,
            CustomMode: t,
            Context: "[UnopenedAreaPullback.ResetCharacterState] if true"
        }) : this.Hte.Actor.KuroSetMovementMode({
            Mode: e,
            CustomMode: t,
            Context: "[UnopenedAreaPullback.ResetCharacterState]"
        })
    }
    yBe(e) {
        e && this.nBe && (ModelManager_1.ModelManager.BattleUiModel.ChildViewData.ShowBattleView(12), this.nBe = !
            1), e || this.nBe || (ModelManager_1.ModelManager.BattleUiModel.ChildViewData.HideBattleView(12, [18]),
                this.nBe = !0)
    }
    LBe(e) {
        (this.aBe = e) || SceneEffectStateManager_1.default.SetSceneEffectState(0, 0)
    }
    SBe(e, t = !1) {
        e ? this.lBe || (Log_1.Log.CheckInfo() && Log_1.Log.Info("Map", 42, "开启定时器传送", ["Time",
            TELEPORT_DELAY_TIME]), this.lBe = TimerSystem_1.TimerSystem.Delay(() => {
            this.RBe(), this.lBe = void 0
        }, t ? TELEPORT_DELAY_TIME_GONDOLA : TELEPORT_DELAY_TIME)) : (this.lBe && TimerSystem_1.TimerSystem.Has(
            this.lBe) && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Map", 42, "移除定时器传送"), TimerSystem_1
            .TimerSystem.Remove(this.lBe)), this.lBe = void 0)
    }
    t2m(e) {
        this.lBe && TimerSystem_1.TimerSystem.Has(this.lBe) && (e ? this.lBe.IsPause() || (Log_1.Log.CheckInfo() &&
            Log_1.Log.Info("Map", 39, "暂停传送定时器"), this.lBe.Pause()) : this.lBe.IsPause() && (Log_1.Log
            .CheckInfo() && Log_1.Log.Info("Map", 39, "恢复传送定时器"), this.lBe.Resume()))
    }
    gBe(e, t) {
        var i;
        e && e.Valid && (t && ((i = e.Entity.GetComponent(221))
            ?.AddTag(-1697149502), i?.AddTag(-541178966), i?.AddTag(-542518289)), t || ((i = e.Entity
                .GetComponent(221))
            ?.RemoveTag(-1697149502), i?.RemoveTag(-541178966), i?.RemoveTag(-542518289)))
    }
    get GetInPullback() {
        return this.sBe
    }
}
exports.UnopenedAreaPullback = UnopenedAreaPullback;
//# sourceMappingURL=UnopenedAreaPullback.js.map
