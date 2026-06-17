"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.TrapDefenseBuildingDevelopDragDataItem = void 0;
const ConfigManager_1 = require("../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../Manager/ModelManager");
CommonDragLogicDataItem_1 = require("../../../../Ui/Common/CommonDragLogicDataItem");
class TrapDefenseBuildingDevelopDragDataItem extends CommonDragLogicDataItem_1.CommonDragLogicDataItem
{

    constructor()
    {

        super(...arguments);
        this.dfd = -1
    }
    CheckIfCanDrag()
    {

        return ModelManager_1.ModelManager.TrapDefenseModel.ViewModelBuildingDevelop.CheckIfCanDrag()
    }
    CheckIfCurrentDragIndex(e)
    {

        return ModelManager_1.ModelManager.TrapDefenseModel.ViewModelBuildingDevelop.CheckIfCurrentDragIndex(e)
    }
    SetCurrentDragIndex(e)
    {

        ModelManager_1.ModelManager.TrapDefenseModel.ViewModelBuildingDevelop.SetCurrentDragIndex(e)
    }
    ClearCurrentDragIndex()
    {

        ModelManager_1.ModelManager.TrapDefenseModel.ViewModelBuildingDevelop.ClearCurrentDragIndex()
    }
    GetClickTime()
    {

        return -1 === this.dfd && (this.dfd = ConfigManager_1.ConfigManager.TrapDefenseConfig.GetDragItemClickTime());
        this.dfd
    }
}
exports.TrapDefenseBuildingDevelopDragDataItem = TrapDefenseBuildingDevelopDragDataItem;
//# sourceMappingURL=TrapDefenseBuildingDevelopDragDataItem.js.map
