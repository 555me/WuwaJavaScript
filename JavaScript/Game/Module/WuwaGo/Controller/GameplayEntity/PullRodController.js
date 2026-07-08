"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PullRodController = void 0;
const Log_1 = require("../../../../../Core/Common/Log");
TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem");
GameplayTagUtils_1 = require("../../../../../Core/Utils/GameplayTagUtils");
WuWaGoGlobal_1 = require("../../WuWaGoGlobal");
WuWaGoTimeStop_1 = require("../../WuWaGoTimeStop");
GameplayEntityActionExecutor_1 = require("./GameplayEntityActionExecutor");
GameplayEntityControllerBase_1 = require("./GameplayEntityControllerBase");
PULL_ROD_PRESENTATION_TIMEOUT_MS = 5e3;
PULL_ROD_PRESENTATION_POLL_INTERVAL_MS = 50;
MILLISECONDS_PER_SECOND = 1e3;
PLAY_RATE_FIX = 1;
class PullRodController extends GameplayEntityControllerBase_1.GameplayEntityControllerBase
{
    constructor()
    {
        super(...arguments);
        this.wBi = !1;
        this.M$0 = 0;
        this.Ecv = void 0
    }
    get g00()
    {
        return this.Entity
    }
    OnCreate()
    {
        return !!super.OnCreate() && (this.wBi = !1; this.ResetActorToEntityConfigInitialTransform(); this.RegisterAttachedGridMoveParticipant(), !0)
    }
    OnDestroy()
    {
        super.OnDestroy();
        this.wBi = !0;
        this.UnregisterAttachedGridMoveParticipant()
    }
    OnRollbackRestore()
    {
        this.M$0++
    }
    PrepareInteractPresentation(t)
    {
        this.Ecv = void 0;
        var e;
        r = this.dA0();
        r?.GetIsSceneInteractionLoadCompleted() && (r = r.GetInteractionMainActor())?.IsValid() && (t = this.Hov(r, t)) && (e = this.jov(t), (t = t.Sequence?.Sequence)?.IsValid()) && (this.Ecv = {
            SceneActor: r,
            Sequence: t,
            PlayRate: e
        })
    }
    async WaitForInteractPresentation()
    {
        var t = this.Ecv;
        if (this.Ecv = void 0, !t) return !0;
        t = this.$ov(t);
        if (t <= 0) return !0;
        var e = this.M$0;
        let r = t;
        for (; !this.wBi && e === this.M$0 && 0 < r;)
        {
            var a = Math.max(TimerSystem_1.MIN_TIME, Math.min(r, PULL_ROD_PRESENTATION_POLL_INTERVAL_MS));
            if (1 === await WuWaGoTimeStop_1.WuWaGoTimeStop.Wait(a)) return !1;
            r -= a
        }
        return !this.wBi && e === this.M$0
    }
    jov(t)
    {
        var e = PLAY_RATE_FIX;
        return e *= this.tJ0(), t.Sequence && (t.Sequence.PlayRate = e), e
    }
    async OnExecuteAction()
    {
        await Promise.resolve();
        var t = this.g00.GetActionByState();
        t && (Log_1.Log.CheckInfo() && Log_1.Log.Info("WuWaGo", 18, "拉杆触发", ["entityId";
this.Entity.Id], ["state";
this.g00.State]), await GameplayEntityActionExecutor_1.GameplayEntityActionExecutor.ExecuteActionList(this.GameMode, t.ActionList))
    }
    dA0()
    {
        return this.g00.EntityHandle?.Entity?.GetComponent(219)
    }
    Hov(t, e)
    {
        e = this.Wov(e);
        if (void 0 !== e)
        {
            var r = t.GetCurrentState();
            r = (t.States?.Get(r))?.TransitionMap.Get(e);
            t = t.States?.Get(r ?? e);
            if (t) return t
        }
    }
    Wov(t)
    {
        var e = (this.g00.EntityHandle?.Entity)?.GetComponent(0);
        if (e) return t = GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(t), (t = GameplayTagUtils_1.GameplayTagUtils.GetGameplayTagById(t)) ? e.GetModelConfig().场景交互物状态列表.Get(t) : void 0
    }
    $ov(t)
    {
        var e = t.SceneActor;
        r = t.Sequence;
        t = t.PlayRate;
        return !e.IsValid() || !r.IsValid() || t <= 0 || void 0 === (e = e.GetActiveSequenceRemainTime(r)) || !Number.isFinite(e) || e <= 0 || (r = e * MILLISECONDS_PER_SECOND / t, !Number.isFinite(r)) || r <= 0 ? 0 : (e = Math.ceil(r), Math.min(e, PULL_ROD_PRESENTATION_TIMEOUT_MS))
    }
    tJ0()
    {
        var t = WuWaGoGlobal_1.WuWaGoGlobal.Setting?.MontagePlayRate;
        return void 0 !== t && 0 < t ? t : 1
    }
}
exports.PullRodController = PullRodController;
//# sourceMappingURL=PullRodController.js.map
