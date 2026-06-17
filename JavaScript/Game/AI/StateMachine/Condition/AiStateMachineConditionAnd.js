"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.AiStateMachineConditionAnd = void 0;
const ModelManager_1 = require("../../../Manager/ModelManager");
AiStateMachineCondition_1 = require("./AiStateMachineCondition");
class AiStateMachineConditionAnd extends AiStateMachineCondition_1.AiStateMachineCondition
{

    constructor()
    {

        super(...arguments);
        this.Conditions = void 0
    }
    OnInit(i)
    {

        var s = i.CondAnd.Conditions.length;
        if (0 < s)
        {

            this.Conditions = [];
            for (let t = 0; t < s; t++)
            {

                var e = i.CondAnd.Conditions[t];
                n = this.Transition.ConditionDatas[e];
                n = ModelManager_1.ModelManager.AiStateMachineModel.AiStateMachineFactory.CreateCondition(this.Transition, n, e, this);
                this.HasTaskFinishCondition ||= n.HasTaskFinishCondition;
                this.Conditions.push(n)
            }
        }
        return !0
    }
    OnEnter()
    {

        this.HasSignaled = !1;
        for (const t of this.Conditions) t.Enter()
    }
    OnExit()
    {

        this.HasSignaled = !1;
        for (const t of this.Conditions) t.Exit()
    }
    OnTick()
    {

        this.ResultSelf = !0;
        for (const t of this.Conditions) t.Tick();
        this.ResultSelf &&= t.Result
    }
    OnClear()
    {

        this.HasSignaled = !1;
        for (const t of this.Conditions) t.Clear();
        this.Conditions.length = 0
    }
    HandleServerDebugInfo(i)
    {

        this.ResultServer = i[this.Index];
        var s = this.Conditions.length;
        for (let t = 0; t < s; t++) this.Conditions[t].HandleServerDebugInfo(i)
    }
    OnSignaled()
    {

        this.ResultSelf = !0;
        for (const t of this.Conditions) this.ResultSelf &&= t.Result;
        this.Signaled()
    }
    ToString(i; s = 0)
    {

        super.ToString(i, s), i.Append(`与
`);
        var e = this.Conditions.length;
        for (let t = 0; t < e; t++) this.Conditions[t].ToString(i, s + 1)
    }
}
exports.AiStateMachineConditionAnd = AiStateMachineConditionAnd;
//# sourceMappingURL=AiStateMachineConditionAnd.js.map
