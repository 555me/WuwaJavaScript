"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LevelConditionOnDangoBrawlHasCombinableItem = void 0;
const ModelManager_1 = require("../../Manager/ModelManager");
DangoBrawlDefine_1 = require("../../Module/Activity/ActivityContent/DangoBrawl/DangoBrawlDefine");
DangoBrawlCombineUtil_1 = require("../../Module/Activity/ActivityContent/DangoBrawl/Util/DangoBrawlCombineUtil");
LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelConditionOnDangoBrawlHasCombinableItem extends LevelGeneralBase_1.LevelConditionBase
{
    Check(e, a)
    {
        return 0 !== e.LimitParams.size && void 0 !== (e = e.LimitParams.get("ActivityId")) && void 0 !== (e = ModelManager_1.ModelManager.ActivityModel.GetActivityById(Number.parseInt(e, 10))) && 0 < DangoBrawlCombineUtil_1.DangoBrawlCombineUtil.GetCombineDataListAll(e, [DangoBrawlDefine_1.EDragSourceKind.Bag, DangoBrawlDefine_1.EDragSourceKind.Bench]).length
    }
}
exports.LevelConditionOnDangoBrawlHasCombinableItem = LevelConditionOnDangoBrawlHasCombinableItem;
//# sourceMappingURL=LevelConditionOnDangoBrawlHasCombinableItem.js.map
