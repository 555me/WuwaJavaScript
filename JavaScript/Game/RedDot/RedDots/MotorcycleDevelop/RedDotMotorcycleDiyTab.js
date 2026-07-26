"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RedDotMotorcycleDiyTab = void 0;
const EventDefine_1 = require("../../../Common/Event/EventDefine");
ModelManager_1 = require("../../../Manager/ModelManager");
RedDotBase_1 = require("../../RedDotBase");
class RedDotMotorcycleDiyTab extends RedDotBase_1.RedDotBase
{
    IsMultiple()
    {
        return !0
    }
    OnGetEvents()
    {
        return [EventDefine_1.EEventName.MotorDiyInfoUpdate, EventDefine_1.EEventName.MotorDiyInfoRedDotUpdate, EventDefine_1.EEventName.MotorDiySceneItemUpdate]
    }
    OnCheck()
    {
        return ModelManager_1.ModelManager.MotorcycleDiyModel.RedDotHasAnyNewItem()
    }
}
exports.RedDotMotorcycleDiyTab = RedDotMotorcycleDiyTab;
//# sourceMappingURL=RedDotMotorcycleDiyTab.js.map
