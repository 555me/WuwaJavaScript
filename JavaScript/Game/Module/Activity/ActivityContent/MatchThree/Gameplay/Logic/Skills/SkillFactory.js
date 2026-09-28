"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SkillFactory = void 0;
const Log_1 = require("../../../../../../../../Core/Common/Log");
AllureBigSkill_1 = require("./AllureBigSkill");
AllureSmallSkill_1 = require("./AllureSmallSkill");
ChainSkill_1 = require("./ChainSkill");
class SkillFactory
{
    static Create(l)
    {
        switch (l.Type)
        {
            case 1:
                return new AllureSmallSkill_1.AllureSmallSkill(l);
            case 2:
                return new AllureBigSkill_1.AllureBigSkill(l);
            case 3:
            case 4:
                return new ChainSkill_1.ChainSkill(l);
            default:
                return void(Log_1.Log.CheckError() && Log_1.Log.Error("MatchThree", 88, "未知技能类型", ["Type", l.Type], ["Id", l.Id]))
        }
    }
}
exports.SkillFactory = SkillFactory;
//# sourceMappingURL=SkillFactory.js.map
