"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ExpressionTreeController = void 0;
const Stats_1 = require("../../../Core/Common/Stats");
ControllerBase_1 = require("../../../Core/Framework/ControllerBase");
ModelManager_1 = require("../../Manager/ModelManager");
CombatLog_1 = require("../CombatLog");
ExpressionTree_1 = require("./ExpressionTree");
class ExpressionTreeController extends ControllerBase_1.ControllerBase
{
    static GetDamageExpression(e)
    {
        var r = ModelManager_1.ModelManager.ExpressionModel?.Get(e.Id);
        return r || ((r = new ExpressionTree_1.ExpressionTree).Parse("结算" + e.Id, e.Condition, e.ConstVariables), ModelManager_1.ModelManager.ExpressionModel?.Add(e.Id, r), r)
    }
    static DoDamageExpression(e, r, a)
    {
        CombatLog_1.CombatLog.Debug("Damage", a, "执行结算表达式", ["结算id", r.Id], ["formula", r.Condition], ["Attacker", a.Id]);
        this.GMm.Start();
        r = this.GetDamageExpression(r);
        this.GMm.Stop();
        this.FMm.Start(), r.Evaluate(e,
        {
            Attacker: a
        });
        this.FMm.Stop()
    }
    static GetEffectDamageId(e, a)
    {
        var t = ModelManager_1.ModelManager.DamageModel?.GetDamageConfigById(e);
        if (t?.Condition)
        {
            let r = 0;
            return ExpressionTreeController.DoDamageExpression(
            {
                ContextType: 3,
                DamageCb: e =>
                {
                    r = e
                }
            }, t, a), CombatLog_1.CombatLog.Debug("Damage", a, "结算替换", ["原结算id", e], ["replaceDamageId", r]), r
        }
        return e
    }
    static ShouldPreResolveDamageIdByExecutionTiming(e)
    {
        e = ModelManager_1.ModelManager.DamageModel?.GetDamageConfigById(e);
        return 1 === e?.ExecutionTiming && !!e?.Condition
    }
    static CheckReplaceDamageWhenHit(e)
    {
        e = ModelManager_1.ModelManager.DamageModel?.GetDamageConfigById(e);
        return 0 !== e?.ExecutionTiming && !!e?.Condition
    }
}(exports.ExpressionTreeController = ExpressionTreeController).GMm = Stats_1.Stat.Create("GetDamageExpression");
ExpressionTreeController.FMm = Stats_1.Stat.Create("DoDamageExpression");
//# sourceMappingURL=ExpressionTreeController.js.map
