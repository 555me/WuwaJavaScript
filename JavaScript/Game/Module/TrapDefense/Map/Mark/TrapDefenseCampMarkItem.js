"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.TrapDefenseCampMarkItem = void 0;
const ModelManager_1 = require("../../../../Manager/ModelManager");
TrapDefenseMarkItem_1 = require("./TrapDefenseMarkItem");
class TrapDefenseCampMarkItem extends TrapDefenseMarkItem_1.TrapDefenseMarkItem
{

    OnInitialize()
    {

        this.EnableCachePosition = !0
    }
    get MarkType()
    {

        return 4
    }
    get WorldPosition()
    {

        return ModelManager_1.ModelManager.TrapDefenseModel.MapData.CampPosition
    }
}
exports.TrapDefenseCampMarkItem = TrapDefenseCampMarkItem;
//# sourceMappingURL=TrapDefenseCampMarkItem.js.map
