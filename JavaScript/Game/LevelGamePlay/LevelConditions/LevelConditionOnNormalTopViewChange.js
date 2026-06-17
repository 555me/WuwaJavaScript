"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.LevelConditionOnNormalTopViewChange = void 0;
const LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelConditionOnNormalTopViewChange extends LevelGeneralBase_1.LevelConditionBase
{

    Check(e, n, ...o)
    {

        return e.LimitParams.get("UIName") === o[0]
    }
}
exports.LevelConditionOnNormalTopViewChange = LevelConditionOnNormalTopViewChange;
//# sourceMappingURL=LevelConditionOnNormalTopViewChange.js.map
