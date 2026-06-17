"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.LevelConditionOnRollBlockDifficultyChanged = void 0;
const LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelConditionOnRollBlockDifficultyChanged extends LevelGeneralBase_1.LevelConditionBase
{

    Check(e, l, ...i)
    {

        var e = e.LimitParams.get("Difficulty");
        return void 0 !== e && (e = Number(e), !isNaN(e)) && i[0] === e
    }
}
exports.LevelConditionOnRollBlockDifficultyChanged = LevelConditionOnRollBlockDifficultyChanged;
//# sourceMappingURL=LevelConditionOnRollBlockDifficultyChanged.js.map
