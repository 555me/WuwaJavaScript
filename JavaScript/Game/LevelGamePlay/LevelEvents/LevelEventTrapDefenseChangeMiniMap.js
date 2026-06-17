"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.LevelEventTrapDefenseChangeMiniMap = void 0;
const ControllerHolder_1 = require("../../Manager/ControllerHolder");
LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelEventTrapDefenseChangeMiniMap extends LevelGeneralBase_1.LevelEventBase
{

    ExecuteNew(e, r)
    {

        ControllerHolder_1.ControllerHolder.TrapDefenseController.ChangeMap(e.MiniMapId);
        this.FinishExecute(!0)
    }
}
exports.LevelEventTrapDefenseChangeMiniMap = LevelEventTrapDefenseChangeMiniMap;
//# sourceMappingURL=LevelEventTrapDefenseChangeMiniMap.js.map
