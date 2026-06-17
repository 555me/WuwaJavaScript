"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.AiStateMachineConditionOr = void 0;
const ModelManager_1 = require("../../../Manager/ModelManager");
AiStateMachineCondition_1 = require("./AiStateMachineCondition");
class AiStateMachineConditionOr extends AiStateMachineCondition_1.AiStateMachineCondition
{

    constructor()
    {

        super(...arguments);
        this.Conditions = void 0
    }
    OnInit(i)
    {

        var s = i.CondOr.Conditions.length;
        if (0 < s)
        {

            this.Conditions = [];
            for (let t = 0; t < s; t++)
            {

                var e = i.CondOr.Conditions[t];
                o = this.Transition.ConditionDatas[e];
                o = ModelManager_1.ModelManager.AiStateMachineModel.AiStateMachineFactory.CreateCondition(this.Transition, o, e, this);
                this.HasTaskFinishCondition ||= o.HasTaskFinishCondition;
                this.Conditions.push(o)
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

        this.ResultSelf = !1;
        for (const t of this.Conditions) t.Tick();
        this.ResultSelf ||= t.Result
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

        this.ResultSelf = !1;
        for (const t of this.Conditions) this.ResultSelf ||= t.Result;
        this.Signaled()
    }
    ToString(i; s = 0)
    {

        super.ToString(i, s), i.Append(`或
`);
        var e = this.Conditions.length;
        for (let t = 0; t < e; t++) this.Conditions[t].ToString(i, s + 1)
    }
}
exports.AiStateMachineConditionOr = AiStateMachineConditionOr;
//# sourceMappingURL=AiStateMachineConditionOr.js.map
