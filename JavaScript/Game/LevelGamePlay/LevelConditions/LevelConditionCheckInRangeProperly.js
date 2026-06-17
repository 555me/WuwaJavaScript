"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.LevelConditionCheckInRangeProperly = void 0;
const ModelManager_1 = require("../../Manager/ModelManager");
LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelConditionCheckInRangeProperly extends LevelGeneralBase_1.LevelConditionBase
{

    ShouldSkip(e, r)
    {

        return "ClientPreCheck" === e && "Host" !== r.OnlinePlayerConditionTargetOption?.Type
    }
    CheckNew(e, r)
    {

        var n = e;
        for (const o of n.RangeEntities)
        {

            var a = ModelManager_1.ModelManager.CreatureModel?.GetEntityByPbDataId(o);
            if (a?.Valid)
            {

                a = a.Entity?.GetComponent(93);
                if (a?.GetIsSetupComplete() && a.IsOverlappingPlayer()) return n.InRange
            }
        }
        return !n.InRange
    }
}
exports.LevelConditionCheckInRangeProperly = LevelConditionCheckInRangeProperly;
//# sourceMappingURL=LevelConditionCheckInRangeProperly.js.map
