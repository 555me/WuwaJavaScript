"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.FloroRanchUnlockSkillData = void 0;
const LevelGeneralCommons_1 = require("../../../../LevelGamePlay/LevelGeneralCommons");
FloroRanchUnlockDataBase_1 = require("./FloroRanchUnlockDataBase");
class FloroRanchUnlockSkillData extends FloroRanchUnlockDataBase_1.FloroRanchUnlockDataBase
{

    constructor(e, o, a)
    {

        super(e, o, a, 2);
        this.Bmo = void 0
    }
    SetSkillData(e)
    {

        this.Bmo = e
    }
    GetSkillData()
    {

        return this.Bmo
    }
    GetConditionText()
    {

        return LevelGeneralCommons_1.LevelGeneralCommons.GetConditionGroupHintText(this.ConditionId) ?? ""
    }
}
exports.FloroRanchUnlockSkillData = FloroRanchUnlockSkillData;
//# sourceMappingURL=FloroRanchUnlockSkillData.js.map
