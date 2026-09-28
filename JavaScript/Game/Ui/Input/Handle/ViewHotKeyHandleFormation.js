"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ViewHotKeyHandleFormation = void 0;
const ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ViewHotKeyHandle_1 = require("../ViewHotKeyHandle");
class ViewHotKeyHandleFormation extends ViewHotKeyHandle_1.ViewHotKeyHandle
{
    get ViewName()
    {
        return ControllerHolder_1.ControllerHolder.FormationController.GetUseFormation3DView() ? "Formation3DView" : "Formation2DView"
    }
    OnOpenViewImplement()
    {
        ControllerHolder_1.ControllerHolder.FormationController.OpenFormationView(0 < this.ViewParam.length ? this.ViewParam : void 0)
    }
}
exports.ViewHotKeyHandleFormation = ViewHotKeyHandleFormation;
//# sourceMappingURL=ViewHotKeyHandleFormation.js.map
