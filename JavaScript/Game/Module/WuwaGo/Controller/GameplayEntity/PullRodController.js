"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PullRodController = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../Core/Common/Log"),
    TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem"),
    GameplayTagUtils_1 = require("../../../../../Core/Utils/GameplayTagUtils"),
    WuWaGoGlobal_1 = require("../../WuWaGoGlobal"),
    GameplayEntityActionExecutor_1 = require("./GameplayEntityActionExecutor"),
    GameplayEntityControllerBase_1 = require("./GameplayEntityControllerBase"),
    PULL_ROD_PRESENTATION_TIMEOUT_MS = 1e3,
    PULL_ROD_PRESENTATION_POLL_INTERVAL_MS = 50,
    MILLISECONDS_PER_SECOND = 1e3,
    PLAY_RATE_FIX = 2;
class PullRodController extends GameplayEntityControllerBase_1.GameplayEntityControllerBase {
    constructor() {
        super(...arguments), this.wBi = !1, this.M$0 = 0, this.Vov = 0
    }
    get g00() {
        return this.Entity
    }
    OnCreate() {
        return this.wBi = !1, this.RegisterAttachedGridMoveParticipant(), !0
    }
    OnDestroy() {
        this.wBi = !0, this.UnregisterAttachedGridMoveParticipant()
    }
    OnRollbackRestore() {
        this.M$0++
    }
    PrepareInteractPresentation(t) {
        this.Vov = 0;
        var e = this.dA0();
        e?.GetIsSceneInteractionLoadCompleted() && (e = e.GetInteractionMainActor())
            ?.IsValid() && (e = this.Hov(e, t)) && (t = this.jov(e), this.Vov = this.$ov(e, t))
    }
    async WaitForInteractPresentation() {
        var e = this.Vov;
        if (!(e <= (this.Vov = 0))) {
            var r = this.M$0;
            let t = e;
            for (; !this.wBi && r === this.M$0 && 0 < t;) {
                var a = Math.max(TimerSystem_1.MIN_TIME, Math.min(t, PULL_ROD_PRESENTATION_POLL_INTERVAL_MS));
                await TimerSystem_1.TimerSystem.Wait(a), t -= a
            }
        }
    }
    jov(t) {
        var e = PLAY_RATE_FIX;
        return e *= this.tJ0(), t.Sequence && (t.Sequence.PlayRate = e), e
    }
    async OnExecuteAction() {
        await Promise.resolve();
        var t = this.g00.GetActionByState();
        t && (Log_1.Log.CheckInfo() && Log_1.Log.Info("WuWaGo", 18, "拉杆触发", ["entityId", this.Entity.Id], [
            "state", this.g00.State
        ]), await GameplayEntityActionExecutor_1.GameplayEntityActionExecutor.ExecuteActionList(this
            .GameMode, t.ActionList))
    }
    dA0() {
        return this.g00.EntityHandle?.Entity?.GetComponent(218)
    }
    Hov(t, e) {
        e = this.Wov(e);
        if (void 0 !== e) {
            var r = t.GetCurrentState(),
                r = (t.States?.Get(r))
                ?.TransitionMap.Get(e),
                t = t.States?.Get(r ?? e);
            if (t) return t
        }
    }
    Wov(t) {
        var e = (this.g00.EntityHandle?.Entity)
            ?.GetComponent(0);
        if (e) return t = GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(t), (t = GameplayTagUtils_1
                .GameplayTagUtils.GetGameplayTagById(t)) ? e.GetModelConfig()
            .场景交互物状态列表.Get(t) : void 0
    }
    $ov(t, e) {
        var r, t = t.Sequence;
        return !t || !(t = t?.Sequence)
            ?.IsValid() || (r = UE.MovieSceneSequenceExtensions.GetPlaybackStartSeconds(t), t = UE
                .MovieSceneSequenceExtensions.GetPlaybackEndSeconds(t) - r, !Number.isFinite(t)) || t <= 0 || (
                r = t * MILLISECONDS_PER_SECOND / e, !Number.isFinite(r)) || r <= 0 ? 0 : (t = Math.ceil(r),
                Math.min(t, PULL_ROD_PRESENTATION_TIMEOUT_MS))
    }
    tJ0() {
        var t = WuWaGoGlobal_1.WuWaGoGlobal.Setting?.MontagePlayRate;
        return void 0 !== t && 0 < t ? t : 1
    }
}
exports.PullRodController = PullRodController;
//# sourceMappingURL=PullRodController.js.map
