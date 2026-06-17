"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.FloroRanchUnlockRaceData = void 0;
const LevelGeneralCommons_1 = require("../../../../LevelGamePlay/LevelGeneralCommons");
FloroRanchUnlockDataBase_1 = require("./FloroRanchUnlockDataBase");
class FloroRanchUnlockRaceData extends FloroRanchUnlockDataBase_1.FloroRanchUnlockDataBase
{

    constructor(e, a, o)
    {

        super(e, a, o, 3);
        this.oIu = void 0
    }
    SetRaceData(e)
    {

        this.oIu = e
    }
    GetRaceData()
    {

        return this.oIu
    }
    GetConditionText()
    {

        return LevelGeneralCommons_1.LevelGeneralCommons.GetConditionGroupHintText(this.ConditionId) ?? ""
    }
}
exports.FloroRanchUnlockRaceData = FloroRanchUnlockRaceData;
//# sourceMappingURL=FloroRanchUnlockRaceData.js.map
