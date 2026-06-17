"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelEventBreakWeakness = void 0;
const EntitySystem_1 = require("../../../Core/Entity/EntitySystem"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelEventBreakWeakness extends LevelGeneralBase_1.LevelEventBase {
    ExecuteNew(e, t) {
        1 === t.Type && (t = EntitySystem_1.EntitySystem.Get(t.EntityId))
            ?.Valid ? (EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.MonsterBeginBroken, t.Id), this
                .FinishExecute(!0)) : this.FinishExecute(!1)
    }
}
exports.LevelEventBreakWeakness = LevelEventBreakWeakness;
//# sourceMappingURL=LevelEventBreakWeakness.js.map
