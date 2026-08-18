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
        this._W0 = 0;
        this.HCv = void 0
    }
    get M00()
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
        this._W0++
    }
    PrepareInteractPresentation(t)
    {
        this.HCv = void 0;
        var e;
        r = this.$A0();
        r?.GetIsSceneInteractionLoadCompleted() && (r = r.GetInteractionMainActor())?.IsValid() && (t = this.Dnv(r, t)) && (e = this.xnv(t), (t = t.Sequence?.Sequence)?.IsValid()) && (this.HCv = {
            SceneActor: r,
            Sequence: t,
            PlayRate: e
        })
    }
    async WaitForInteractPresentation()
    {
        var t = this.HCv;
        if (this.HCv = void 0, !t) return !0;
        t = this.Bnv(t);
        if (t <= 0) return !0;
        var e = this._W0;
        let r = t;
        for (; !this.wBi && e === this._W0 && 0 < r;)
        {
            var a = Math.max(TimerSystem_1.MIN_TIME, Math.min(r, PULL_ROD_PRESENTATION_POLL_INTERVAL_MS));
            if (1 === await WuWaGoTimeStop_1.WuWaGoTimeStop.Wait(a)) return !1;
            r -= a
        }
        return !this.wBi && e === this._W0
    }
    xnv(t)
    {
        var e = PLAY_RATE_FIX;
        return e *= this.FJ0(), t.Sequence && (t.Sequence.PlayRate = e), e
    }
    async OnExecuteAction()
    {
        await Promise.resolve();
        var t = this.M00.GetActionByState();
        t && (Log_1.Log.CheckInfo() && Log_1.Log.Info("WuWaGo", 19, "拉杆触发", ["entityId";
this.Entity.Id], ["state";
this.M00.State]), await GameplayEntityActionExecutor_1.GameplayEntityActionExecutor.ExecuteActionList(this.GameMode, t.ActionList))
    }
    $A0()
    {
        return this.M00.EntityHandle?.Entity?.GetComponent(219)
    }
    Dnv(t, e)
    {
        e = this.knv(e);
        if (void 0 !== e)
        {
            var r = t.GetCurrentState();
            r = (t.States?.Get(r))?.TransitionMap.Get(e);
            t = t.States?.Get(r ?? e);
            if (t) return t
        }
    }
    knv(t)
    {
        var e = (this.M00.EntityHandle?.Entity)?.GetComponent(0);
        if (e) return t = GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(t), (t = GameplayTagUtils_1.GameplayTagUtils.GetGameplayTagById(t)) ? e.GetModelConfig().场景交互物状态列表.Get(t) : void 0
    }
    Bnv(t)
    {
        var e = t.SceneActor;
        r = t.Sequence;
        t = t.PlayRate;
        return !e.IsValid() || !r.IsValid() || t <= 0 || void 0 === (e = e.GetActiveSequenceRemainTime(r)) || !Number.isFinite(e) || e <= 0 || (r = e * MILLISECONDS_PER_SECOND / t, !Number.isFinite(r)) || r <= 0 ? 0 : (e = Math.ceil(r), Math.min(e, PULL_ROD_PRESENTATION_TIMEOUT_MS))
    }
    FJ0()
    {
        var t = WuWaGoGlobal_1.WuWaGoGlobal.Setting?.MontagePlayRate;
        return void 0 !== t && 0 < t ? t : 1
    }
}
exports.PullRodController = PullRodController;
//# sourceMappingURL=PullRodController.js.map
