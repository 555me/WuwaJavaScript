"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BowTrapController = void 0;
const Log_1 = require("../../../../../Core/Common/Log"),
    TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem"),
    GameplayTagUtils_1 = require("../../../../../Core/Utils/GameplayTagUtils"),
    Vector_1 = require("../../../../../Core/Utils/Math/Vector"),
    WuWaGoRole_1 = require("../../Model/Role/WuWaGoRole"),
    WuWaGoGlobal_1 = require("../../WuWaGoGlobal"),
    WuWaGoUtil_1 = require("../../WuWaGoUtil"),
    GameplayEntityControllerBase_1 = require("./GameplayEntityControllerBase"),
    MAX_SHOOT_DISTANCE = 100,
    arrowSequenceTagName = "关卡.Common.状态.完成",
    ARROW_SEQUENCE_TOTAL_DISTANCE_METER = 20,
    ARROW_SEQUENCE_EMPTY_FRAME_COUNT = 15,
    ARROW_SEQUENCE_TOTAL_FRAME_COUNT = 30,
    ARROW_SEQUENCE_START_PROGRESS = ARROW_SEQUENCE_EMPTY_FRAME_COUNT / ARROW_SEQUENCE_TOTAL_FRAME_COUNT,
    ARROW_SEQUENCE_PLAYABLE_PROGRESS = 1 - ARROW_SEQUENCE_START_PROGRESS,
    DEFAULT_ARROW_SEQUENCE_NO_HIT_WAIT_MS = 300,
    DEFAULT_GRID_SIZE_METER = 3,
    SECOND_TO_MILLISECOND = 1e3;
class BowTrapController extends GameplayEntityControllerBase_1.GameplayEntityControllerBase {
    constructor() {
        super(...arguments), this.wBi = !1, this.y$0 = 0
    }
    get Ap0() {
        return this.Entity
    }
    OnCreate() {
        return this.RegisterAttachedGridMoveParticipant(), !0
    }
    OnDestroy() {
        this.UnregisterAttachedGridMoveParticipant(), this.wBi = !0, this.lA0()
    }
    OnRollbackRestore() {
        this.y$0++, this.lA0()
    }
    async OnExecuteAction() {
        var e = this.GameData.Round;
        this.Ap0.CanShootInRound(e) && (this.Ap0.MarkShotInRound(e), await this.Up0())
    }
    async Up0() {
        this.Ap0.SetState("关卡.Common.状态.常态"), this.Ap0.SetState("关卡.Common.状态.激活");
        var t = this.Ap0.Direction,
            a = Vector_1.Vector.Create(),
            r = (a.DeepCopy(this.Entity.Coordinate), WuWaGoUtil_1.WuWaGoUtil.RoundIfNotInteger(a), --a.Z, {
                TargetProgress: 1
            }),
            i = this._A0();
        Log_1.Log.CheckInfo() && Log_1.Log.Info("WuWaGo", 18, "弓箭陷阱射击", ["trapId", this.Entity.Id], [
            "direction", t
        ]);
        for (let e = 0; e < MAX_SHOOT_DISTANCE; e++) {
            a.AdditionEqual(t);
            var _ = (e + 1) * i - i;
            if (_ > ARROW_SEQUENCE_TOTAL_DISTANCE_METER) break;
            var o = this.GameData.GetGrid(a);
            if (o) {
                if (o.IsOccupied) {
                    o = this.GameData.AllUnits.get(o.OccupiedUnitId);
                    if (o instanceof WuWaGoRole_1.WuWaGoRole) {
                        r.HitRole = o, r.TargetProgress = this.uA0(_), Log_1.Log.CheckInfo() && Log_1.Log.Info(
                            "WuWaGo", 18, "弓箭命中目标", ["trapId", this.Entity.Id], ["targetId", o.Id], [
                                "position", a
                            ], ["targetProgress", r.TargetProgress]);
                        break
                    }
                }
            } else Log_1.Log.CheckDebug() && Log_1.Log.Debug("WuWaGo", 18, "弓箭路径中存在断格，继续向后探测", ["trapId", this
                .Entity.Id
            ], ["position", a], ["travelDistanceMeter", _])
        }
        r.HitRole ? (await this.cA0(r.TargetProgress), await this.BB0(r.HitRole)) : (this.cA0(r.TargetProgress),
            await this.$V0())
    }
    async BB0(e) {
        await this.GameMode.GetRoleController(e.Id)
            ?.TakeAttack(!1)
    }
    async $V0() {
        await TimerSystem_1.TimerSystem.Wait(this.Yz0())
    }
    async cA0(e) {
        var t, a, r = this.y$0,
            i = this.dA0();
        i && (t = GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(arrowSequenceTagName), (t =
            GameplayTagUtils_1.GameplayTagUtils.GetGameplayTagById(t)) ? (i.PlayExtraEffect(t, !1), this
            .mA0(i, t, !1), i.PauseActiveTagSequence(t), i.SetActiveTagSequencePlaybackProgress(t, 0),
            this.zz0(i, t), a = this.Jz0(i, t), e = Math.min(Math.max(e, 0), 1), i
            .PlayActiveTagSequenceTo(t, e, !1), void 0 !== a && 0 < a ? 0 < (e = e * a) &&
            await TimerSystem_1.TimerSystem.Wait(e) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("WuWaGo",
                18, "弓箭陷阱无法获取Sequence时长，使用即时结束兜底", ["trapId", this.Entity.Id], ["tagName",
                    arrowSequenceTagName
                ]), this.wBi || r !== this.y$0 ? this.lA0() : (i.StopExtraEffect(t), this.mA0(i, t, !0))
            ) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("WuWaGo", 18, "弓箭陷阱射击Tag未配置", ["tagName",
            arrowSequenceTagName
        ]))
    }
    uA0(e) {
        e = Math.min(Math.max(e / ARROW_SEQUENCE_TOTAL_DISTANCE_METER, 0), 1);
        return ARROW_SEQUENCE_START_PROGRESS + e * ARROW_SEQUENCE_PLAYABLE_PROGRESS
    }
    _A0() {
        var e = WuWaGoGlobal_1.WuWaGoGlobal.Setting?.SingleGridSize;
        return !e || e <= 0 ? DEFAULT_GRID_SIZE_METER : e / 100
    }
    Yz0() {
        var e = WuWaGoGlobal_1.WuWaGoGlobal.Setting?.ArrowNoHitWaitMs;
        return void 0 !== e && 0 < e ? e : DEFAULT_ARROW_SEQUENCE_NO_HIT_WAIT_MS
    }
    dA0() {
        return this.Ap0.EntityHandle?.Entity?.GetComponent(218)
    }
    Jz0(e, t) {
        var a = e.GetActiveTagSequenceDurationTime(t);
        if (!(void 0 === a || a <= 0)) return a / this.Zz0(e, t) * SECOND_TO_MILLISECOND
    }
    zz0(e, t) {
        var a = e.GetActiveTagSequenceDurationTime(t);
        void 0 === a || a <= 0 || e.SetActiveTagSequenceDurationTime(t, a / this.Zz0(e, t))
    }
    Zz0(e, t) {
        return this.eJ0(e, t) * this.tJ0()
    }
    eJ0(e, t) {
        e = e.GetInteractionMainActor()
            ?.TagsAndCorrespondingEffects?.Get(t)
            ?.Sequence?.PlayRate;
        return void 0 !== e && (t = Math.abs(e)) && isFinite(t) && !isNaN(t) ? t : 1
    }
    tJ0() {
        var e = WuWaGoGlobal_1.WuWaGoGlobal.Setting?.MontagePlayRate;
        return void 0 !== e && 0 < e ? e : 1
    }
    lA0() {
        var e, t = this.dA0();
        t && (e = GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(arrowSequenceTagName), e =
            GameplayTagUtils_1.GameplayTagUtils.GetGameplayTagById(e)) && (t.StopExtraEffect(e), this.mA0(t,
            e, !0))
    }
    mA0(a, e, r) {
        var i = a.GetRefActorsInSceneInteractionByTag(e);
        if (i)
            for (let e = 0, t = i.Num(); e < t; e++) {
                var _, o = i.Get(e);
                o?.IsValid() && ((_ = a.GetActorInSceneInteractionOriginalRelTransform(o)) && (o
                    .D_K2_SetActorRelativeLocation(_.GetLocation(), !1, void 0, !1), o
                    .K2_SetActorRelativeRotation(_.Rotator(), !1, void 0, !1)), o.SetActorHiddenInGame(
                    r), o.SetActorEnableCollision(!r))
            }
    }
}
exports.BowTrapController = BowTrapController;
//# sourceMappingURL=BowTrapController.js.map
