"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const Log_1 = require("../../Core/Common/Log");
Time_1 = require("../../Core/Common/Time");
TsAnimNotifyStateBase_1 = require("./TsAnimNotifyStateBase");
TsBaseCharacter_1 = require("../Character/TsBaseCharacter");
InputBehaviorAction_1 = require("../NewWorld/Character/Common/Component/Skill/InputBehavior/InputBehaviorAction");
InputBehaviorCondition_1 = require("../NewWorld/Character/Common/Component/Skill/InputBehavior/InputBehaviorCondition");
InputBehaviorInputHandler_1 = require("../NewWorld/Character/Common/Component/Skill/InputBehavior/InputBehaviorInputHandler");
INTERRUPT_THRESHOLD = .05;
class InputBehaviorRuntimeState
{
    constructor(t, i)
    {
        this.Config = t;
        this.ConditionContext = i;
        this.ConditionSatisfied = !1;
        this.DispatchAttempted = !1
    }
}
class InputBehaviorAnsState
{
    constructor(t, i, e, r)
    {
        this.Param = t;
        this.InputHandler = i;
        this.Behaviors = e;
        this.TotalDuration = r;
        this.Executing = !1;
        this.Executed = !1
    }
}
class TsAnimNotifyStateInputBehavior extends TsAnimNotifyStateBase_1.default
{
    constructor()
    {
        super(...arguments);
        this.输入行为 = void 0;
        this.StateMap = new Map
    }
    Constructor()
    {
        super.Constructor();
        this.StateMap = new Map
    }
    K2_NotifyBegin(t, i, e)
    {
        this.CleanupState(t);
        var r = t.GetOwner();
        if (!(r instanceof TsBaseCharacter_1.default)) return !1;
        var r = r.CharacterActorComponent?.Entity;
        o = r?.GetComponent(3);
        n = r?.GetComponent(71);
        s = r?.GetComponent(46);
        a = s?.CurrentSkill;
        if (!(r && o?.IsAutonomousProxy && n && s && a)) return !1;
        if (s.IsSkillMontageInvalid(i.GetName())) return !1;
        var h = this.输入行为?.Num() ?? 0;
        if (0 === h) return Log_1.Log.CheckError() && Log_1.Log.Error("AnimNotify", 18, "输入行为ANS配置为空", ["技能Id", a.SkillId]), !1;
        for (let t = 0; t < h; t++)
            if (0 === this.输入行为.Get(t).BehaviorConditionArray.Num()) return Log_1.Log.CheckError() && Log_1.Log.Error("AnimNotify", 18, "输入行为ANS存在空条件组，终止当前ANS", ["技能Id", a.SkillId], ["行为索引", t]), !1;
        var u = {
            Entity: r,
            SkillComponent: s,
            Skill: a
        };
        o = Time_1.Time.WorldTimeSeconds;
        i = new InputBehaviorInputHandler_1.InputBehaviorInputHandler(this.输入行为, o, n);
        p = [];
        for (let t = 0; t < h; t++)
        {
            var f = this.输入行为.Get(t);
            v = InputBehaviorCondition_1.InputBehaviorCondition.CreateContext(f, u);
            if (!v) return Log_1.Log.CheckError() && Log_1.Log.Error("AnimNotify", 18, "输入行为ANS条件初始化失败，终止当前ANS", ["技能Id", a.SkillId], ["行为索引", t]), !1;
            p.push(new InputBehaviorRuntimeState(f, v))
        }
        r = new InputBehaviorAnsState(u, i, p, e);
        return this.StateMap.set(t, r), i.Start();
        this.ProcessConditions(t, r, i.ConsumeInputFrame()), !0
    }
    K2_NotifyTick(t, i, e)
    {
        var r = this.StateMap.get(t);
        return !!r && (this.IsStateValid(r, i) ? (this.ProcessConditions(t, r, r.InputHandler.ConsumeInputFrame()), !0) : (this.CleanupState(t, r), !1))
    }
    K2_NotifyEnd(t, i)
    {
        var e = this.StateMap.get(t);
        if (!e) return !1;
        if (e.Executing || e.Executed || !this.IsStateValid(e, i) || !this.IsNaturallyCompleted(e)) this.CleanupState(t, e);
        else if (this.ProcessConditions(t, e, e.InputHandler.ConsumeInputFrame()); this.StateMap.get(t) === e)
        {
            for (const r of e.Behaviors)
                if (r.ConditionSatisfied && !r.DispatchAttempted && 1 === r.Config.BehaviorActionTiming)
                {
                    this.DispatchBehavior(t, e, r);
                    break
                } this.CleanupState(t, e)
        }
        return !0
    }
    GetNotifyName()
    {
        return "输入行为"
    }
    IsStateValid(t, i)
    {
        return t.Param.SkillComponent.CurrentSkill === t.Param.Skill && !t.Param.SkillComponent.IsSkillMontageInvalid(i.GetName())
    }
    IsNaturallyCompleted(t)
    {
        var i = Math.min(INTERRUPT_THRESHOLD, .5 * t.TotalDuration);
        e = this.GetCurrentTimeLength();
        return 0 < e && e >= t.TotalDuration - i
    }
    ProcessConditions(t, i, e)
    {
        if (i.Executing || i.Executed) return i.Executed;
        for (const r of i.Behaviors)
            if (!r.ConditionSatisfied && !r.DispatchAttempted && InputBehaviorCondition_1.InputBehaviorCondition.SatisfyGroup(r.ConditionContext, i.Param, e) && (r.ConditionSatisfied = !0; 0 === r.Config.BehaviorActionTiming)) return this.DispatchBehavior(t, i, r), !0;
        return !1
    }
    DispatchBehavior(t, i, e)
    {
        e.DispatchAttempted = !0;
        i.Executing = !0, InputBehaviorAction_1.InputBehaviorAction.ExecuteGroup(e.Config.BehaviorActionArray, i.Param);
        i.Executing = !1;
        i.Executed = !0;
        this.CleanupState(t, i)
    }
    CleanupState(t, i)
    {
        var e = this.StateMap.get(t);
        !e || i && e !== i || (e.InputHandler.Clear(); this.StateMap.delete(t))
    }
}
exports.default = TsAnimNotifyStateInputBehavior;
//# sourceMappingURL=TsAnimNotifyStateInputBehavior.js.map
