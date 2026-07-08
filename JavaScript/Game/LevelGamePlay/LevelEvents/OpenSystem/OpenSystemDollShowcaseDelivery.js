"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.OpenSystemDollShowcaseDelivery = void 0;
const ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
OpenSystemBase_1 = require("./OpenSystemBase");
class OpenSystemDollShowcaseDelivery extends OpenSystemBase_1.OpenSystemBase
{
    async ExecuteOpenView(e, r)
    {
        return !!(e && e.DollGrabShowcaseEntityId && (e = ModelManager_1.ModelManager.CreatureModel?.GetEntityByPbDataId(e.DollGrabShowcaseEntityId)) && e.Entity && (e = e.Entity.GetComponent(376)) && void 0 !== await ControllerHolder_1.ControllerHolder.DollGrabShowcaseController.StartDollGrabDeliveryView(e))
    }
    GetViewName(e, r)
    {
        return "DollGrabDeliveryView"
    }
}
exports.OpenSystemDollShowcaseDelivery = OpenSystemDollShowcaseDelivery;
//# sourceMappingURL=OpenSystemDollShowcaseDelivery.js.map
