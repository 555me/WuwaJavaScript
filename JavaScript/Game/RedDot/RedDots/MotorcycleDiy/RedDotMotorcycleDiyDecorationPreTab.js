"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.RedDotMotorcycleDiyDecorationPreTab = void 0;
const EventDefine_1 = require("../../../Common/Event/EventDefine");
ModelManager_1 = require("../../../Manager/ModelManager");
RedDotBase_1 = require("../../RedDotBase");
class RedDotMotorcycleDiyDecorationPreTab extends RedDotBase_1.RedDotBase
{

    IsMultiple()
    {

        return !0
    }
    OnGetEvents()
    {

        return [EventDefine_1.EEventName.MotorDiyInfoRedDotUpdate]
    }
    OnCheck()
    {

        return ModelManager_1.ModelManager.MotorcycleDiyModel.RedDotIsPreviewInAnyPart(3)
    }
}
exports.RedDotMotorcycleDiyDecorationPreTab = RedDotMotorcycleDiyDecorationPreTab;
//# sourceMappingURL=RedDotMotorcycleDiyDecorationPreTab.js.map
