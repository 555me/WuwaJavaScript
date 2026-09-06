"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LevelConditionOnDangoBrawlBackpackAddItem = void 0;
const DangoBrawlDefine_1 = require("../../Module/Activity/ActivityContent/DangoBrawl/DangoBrawlDefine");
LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelConditionOnDangoBrawlBackpackAddItem extends LevelGeneralBase_1.LevelConditionBase
{
    Check(e, a, ...n)
    {
        return 0 !== n.length && n[0] === DangoBrawlDefine_1.EDangoBrawlModifyType.Add
    }
}
exports.LevelConditionOnDangoBrawlBackpackAddItem = LevelConditionOnDangoBrawlBackpackAddItem;
//# sourceMappingURL=LevelConditionOnDangoBrawlBackpackAddItem.js.map
