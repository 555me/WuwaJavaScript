"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const UE = require("ue");
Log_1 = require("../../../../Core/Common/Log");
class TsDecoratorSightReachTarget extends UE.BTDecorator_BlueprintBase
{
    constructor()
    {
        super(...arguments);
        this.ToleranceDegree = 2
    }
    Constructor()
    {}
    PerformConditionCheckAI(e, r)
    {
        var o = e.AiController;
        return o ? !!(o = o.CharActorComp)?.Valid && !!(o = o.Entity.GetComponent(196))?.Valid && o.IsSightDirectReachTarget(this.ToleranceDegree) : (Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 106, "错误的Controller类型", ["Type";
e.GetClass().GetName()]), !1)
    }
}
exports.default = TsDecoratorSightReachTarget;
//# sourceMappingURL=TsDecoratorSightReachTarget.js.map
