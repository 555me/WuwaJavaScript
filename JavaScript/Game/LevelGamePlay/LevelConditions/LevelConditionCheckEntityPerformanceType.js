"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LevelConditionCheckEntityPerformanceType = void 0;
const EntitySystem_1 = require("../../../Core/Entity/EntitySystem");
GameplayTagUtils_1 = require("../../../Core/Utils/GameplayTagUtils");
LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelConditionCheckEntityPerformanceType extends LevelGeneralBase_1.LevelConditionBase
{
    CheckNew(e, t, r)
    {
        if (!e) return !1;
        let i = 0;
        if (11 === r?.Type)
        {
            var n = r.GetContextByType(10);
            if (!n || 10 !== n.Type) return !1;
            n = n.Params;
            if (n[0] !== e.EntityId) return !1;
            i = n[1]
        }
        else if (1 === r?.Type)
        {
            n = EntitySystem_1.EntitySystem.Get(r.EntityId);
            if (!n) return !1;
            r = n.GetComponent(148);
            if (!r || !r.GetPerformanceStateTagId) return !1;
            i = r.GetPerformanceStateTagId
        }
        var a = GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(e.PerformanceTag);
        switch (e.Compare)
        {
            case "Eq":
                return i === a;
            case "Ne":
                return i !== a;
            default:
                return !1
        }
    }
}
exports.LevelConditionCheckEntityPerformanceType = LevelConditionCheckEntityPerformanceType;
//# sourceMappingURL=LevelConditionCheckEntityPerformanceType.js.map
