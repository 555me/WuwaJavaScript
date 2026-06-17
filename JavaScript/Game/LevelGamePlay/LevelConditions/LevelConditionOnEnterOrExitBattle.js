"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.LevelConditionOnEnterOrExitBattle = void 0;
const LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelConditionOnEnterOrExitBattle extends LevelGeneralBase_1.LevelConditionBase
{

    Check(e, t, ...r)
    {

        return !!e.LimitParams && !!(e = e.LimitParams.get("CheckValue")) && ([r] = r; r === ("TRUE" === e))
    }
}
exports.LevelConditionOnEnterOrExitBattle = LevelConditionOnEnterOrExitBattle;
//# sourceMappingURL=LevelConditionOnEnterOrExitBattle.js.map
