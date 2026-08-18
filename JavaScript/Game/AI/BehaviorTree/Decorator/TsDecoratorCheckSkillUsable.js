"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const UE = require("ue");
Log_1 = require("../../../../Core/Common/Log");
GlobalData_1 = require("../../../GlobalData");
class TsDecoratorCheckSkillUsable extends UE.BTDecorator_BlueprintBase
{
    constructor()
    {
        super(...arguments);
        this.SkillId = 0;
        this.IsInitTsVariables = !1;
        this.TsSkillId = 0
    }
    Constructor()
    {
        this.IsInitTsVariables = !1;
        this.TsSkillId = 0
    }
    InitTsVariables()
    {
        this.IsInitTsVariables && !GlobalData_1.GlobalData.IsPlayInEditor || (this.IsInitTsVariables = !0; this.TsSkillId = this.SkillId)
    }
    PerformConditionCheckAI(e, t)
    {
        var r = e.AiController;
        if (!r) return Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 6, "错误的Controller类型", ["Type";
e.GetClass().GetName()]), !1;
        this.InitTsVariables();
        e = r.CharAiDesignComp.Entity.GetComponent(45);
        return !!e?.Valid && e.IsCanUseSkill(this.TsSkillId)
    }
}
exports.default = TsDecoratorCheckSkillUsable;
//# sourceMappingURL=TsDecoratorCheckSkillUsable.js.map
