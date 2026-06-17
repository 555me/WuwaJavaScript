"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.RedDotTrapDefenseDevelopBranchBuilding = void 0;
const EventDefine_1 = require("../../../Common/Event/EventDefine");
ModelManager_1 = require("../../../Manager/ModelManager");
RedDotBase_1 = require("../../RedDotBase");
class RedDotTrapDefenseDevelopBranchBuilding extends RedDotBase_1.RedDotBase
{

    OnGetParentName()
    {

        return "TrapDefenseDevelopBranchAll"
    }
    OnGetEvents()
    {

        return [EventDefine_1.EEventName.TrapDefenseOnBranchUpdate]
    }
    OnCheck()
    {

        return ModelManager_1.ModelManager.TrapDefenseModel.ViewModelBuildingDevelop.CheckBuildingRedDot()
    }
}
exports.RedDotTrapDefenseDevelopBranchBuilding = RedDotTrapDefenseDevelopBranchBuilding;
//# sourceMappingURL=RedDotTrapDefenseDevelopBranchBuilding.js.map
