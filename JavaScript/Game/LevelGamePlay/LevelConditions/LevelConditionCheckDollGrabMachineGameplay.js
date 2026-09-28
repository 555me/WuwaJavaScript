"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LevelConditionCheckDollGrabMachineGameplay = void 0;
const EntitySystem_1 = require("../../../Core/Entity/EntitySystem");
LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelConditionCheckDollGrabMachineGameplay extends LevelGeneralBase_1.LevelConditionBase
{
    CheckNew(e, t, r)
    {
        if (!e) return !1;
        let i = !1;
        if (11 === r?.Type)
        {
            var n = r.GetContextByType(10);
            if (!n || 10 !== n.Type) return !1;
            n = n.Params;
            if (n[0] !== e.DollGrabEntityId) return !1;
            i = n[1]
        }
        else if (1 === r?.Type)
        {
            n = EntitySystem_1.EntitySystem.Get(r.EntityId);
            if (!n) return !1;
            i = n.GetComponent(378)?.IsMachineActive ?? !1
        }
        return i === e.IsIn
    }
}
exports.LevelConditionCheckDollGrabMachineGameplay = LevelConditionCheckDollGrabMachineGameplay;
//# sourceMappingURL=LevelConditionCheckDollGrabMachineGameplay.js.map
