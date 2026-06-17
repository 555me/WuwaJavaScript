"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.LevelConditionItemCheck = void 0;
const ModelManager_1 = require("../../Manager/ModelManager");
LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelConditionItemCheck extends LevelGeneralBase_1.LevelConditionBase
{

    Check(e, r)
    {

        var a;
        return !!e.LimitParams && (a = e.LimitParams.get("ItemID"); e = e.NeedNum, !!a) && e <= ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(parseInt(a))
    }
    CheckNew(e, r)
    {

        if (!e) return !1;
        var a = e;
        if (a.Items?.length)
            for (const t of a.Items)
            {

                var n = ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(t.ItemId);
                if (!this.CheckCompareValue(a.Compare, n, t.Count)) return !1
            }
        return !0
    }
}
exports.LevelConditionItemCheck = LevelConditionItemCheck;
//# sourceMappingURL=LevelConditionItemCheck.js.map
