"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const UE = require("ue");
class TsDecoratorCheckEntitySpeed extends UE.BTDecorator_BlueprintBase
{
    constructor()
    {
        super(...arguments);
        this.TargetBlackboardKey = "";
        this.Operation = 5;
        this.SpeedThreshold = 0
    }
    Constructor()
    {}
    PerformConditionCheckAI(e, t)
    {
        return !1
    }
}
exports.default = TsDecoratorCheckEntitySpeed;
//# sourceMappingURL=TsDecoratorCheckEntitySpeed.js.map
