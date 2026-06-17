"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.LevelConditionOnKingShipAllAttrShown = exports.LevelConditionOnKingShipFirstAttrShow = void 0;
const LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelConditionOnKingShipFirstAttrShow extends LevelGeneralBase_1.LevelConditionBase
{

    Check(e, n, ...t)
    {

        var [t, r] = t;
        return 1 === t && r
    }
}
exports.LevelConditionOnKingShipFirstAttrShow = LevelConditionOnKingShipFirstAttrShow;
class LevelConditionOnKingShipAllAttrShown extends LevelGeneralBase_1.LevelConditionBase
{

    Check(e, n, ...t)
    {

        var [t] = t;
        return t
    }
}
exports.LevelConditionOnKingShipAllAttrShown = LevelConditionOnKingShipAllAttrShown;
//# sourceMappingURL=LevelConditionKingShipGuide.js.map
