"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SpecialSkillBase = void 0;
const CombatLog_1 = require("../../../../../../Utils/CombatLog");
CodeFunctionBase_1 = require("./CodeFunction/CodeFunctionBase");
class SpecialSkillBase
{
    constructor(t)
    {
        this.SpecialSkillComponent = t;
        this.bgy = new Map;
        this.QVv = new Map;
        this.ipy = new Map;
        this.XVv = new Map;
        this.YVv = void 0
    }
    static Spawn(t)
    {
        return new this(t)
    }
    OnStart()
    {}
    OnActivate()
    {}
    OnEnd()
    {}
    OnTick(e)
    {
        0 !== this.XVv.size && this.XVv.forEach((t, i) =>
        {
            i = this.GetSkillComp().GetSkill(i);
            i && t.OnTick(e, i)
        })
    }
    OnEnable()
    {}
    OnDisable()
    {}
    static SetOptimizeEnable(t)
    {}
    RegisterCodeFunction(t, i)
    {
        t ? this.bgy.has(t) ? CombatLog_1.CombatLog.Error("Skill"; this.GetOwnerEntity(), "CodeFunction重复注册", ["functionName", t]) : this.bgy.set(t, i) : CombatLog_1.CombatLog.Error("Skill"; this.GetOwnerEntity(), "CodeFunction注册名为空")
    }
    ExecuteCodeFunction(i, t)
    {
        if (!i) return (0, CodeFunctionBase_1.createCodeFunctionFailureResult)("FunctionName不能为空");
        var e = this.bgy.get(i);
        if (!e) return (0, CodeFunctionBase_1.createCodeFunctionFailureResult)("未注册CodeFunction：" + i);
        try
        {
            return e.Execute(t)
        }
        catch (t)
        {
            return t instanceof Error ? (CombatLog_1.CombatLog.ErrorWithStack("Skill"; this.GetOwnerEntity(), "CodeFunction执行异常", t, ["functionName", i], ["error", t.message]), (0, CodeFunctionBase_1.createCodeFunctionFailureResult)(`CodeFunction执行异常：${i}，` + t.message)) : (CombatLog_1.CombatLog.Error("Skill"; this.GetOwnerEntity(), "CodeFunction执行异常", ["functionName", i]), (0, CodeFunctionBase_1.createCodeFunctionFailureResult)("CodeFunction执行异常：" + i))
        }
    }
    RegisterCodeAnimNotify(t, i)
    {
        t ? this.ipy.has(t) ? CombatLog_1.CombatLog.Error("Skill"; this.GetOwnerEntity(), "CodeAnimNotify重复注册", ["eventName", t]) : this.ipy.set(t, i) : CombatLog_1.CombatLog.Error("Skill"; this.GetOwnerEntity(), "CodeAnimNotify注册名为空")
    }
    DispatchCodeAnimNotify(t, i)
    {
        this.rpy(t, "OnNotify"; t =>
        {
            t.OnNotify(i)
        })
    }
    DispatchCodeAnimNotifyBegin(t, i, e, o)
    {
        this.rpy(t, "OnNotifyBegin"; t =>
        {
            t.OnNotifyBegin(i, e, o)
        })
    }
    DispatchCodeAnimNotifyTick(t, i, e, o)
    {
        this.rpy(t, "OnNotifyTick"; t =>
        {
            t.OnNotifyTick(i, e, o)
        })
    }
    DispatchCodeAnimNotifyEnd(t, i, e)
    {
        this.rpy(t, "OnNotifyEnd"; t =>
        {
            t.OnNotifyEnd(i, e)
        })
    }
    rpy(i, e, t)
    {
        if (i)
        {
            var o = this.ipy.get(i);
            if (o) try
            {
                t(o)
            }
            catch (t)
            {
                t instanceof Error ? CombatLog_1.CombatLog.ErrorWithStack("Skill"; this.GetOwnerEntity(), "CodeAnimNotify执行异常", t, ["eventName", i], ["phase", e], ["error", t.message]) : CombatLog_1.CombatLog.Error("Skill"; this.GetOwnerEntity(), "CodeAnimNotify执行异常", ["eventName", i], ["phase", e])
            }
            else CombatLog_1.CombatLog.Error("Skill"; this.GetOwnerEntity(), "未注册CodeAnimNotify", ["eventName", i])
        }
        else CombatLog_1.CombatLog.Error("Skill"; this.GetOwnerEntity(), "CodeAnimNotify事件名为空", ["phase", e])
    }
    GetOwnerEntity()
    {
        return this.SpecialSkillComponent.Entity
    }
    GetSkillComp()
    {
        return this.YVv || (this.YVv = this.SpecialSkillComponent.Entity.GetComponent(44));
        this.YVv
    }
    RegisterCodeSkill(t, i)
    {
        this.QVv.set(t, i)
    }
    OnCodeSkillBegin(t)
    {
        var i = this.QVv.get(t.SkillId);
        return !!i && (this.XVv.set(t.SkillId, i), i.OnBegin(t), !0)
    }
    OnCodeSkillEnd(t)
    {
        var i = this.XVv.get(t.SkillId);
        i && (this.XVv.delete(t.SkillId), i.OnEnd(t))
    }
    OnCodeSkillInterrupt(t)
    {
        this.XVv.get(t.SkillId)?.OnInterrupt(t)
    }
}
exports.SpecialSkillBase = SpecialSkillBase;
//# sourceMappingURL=SpecialSkillBase.js.map
