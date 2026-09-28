"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.FormationChoseRoleComponent = void 0;
const Log_1 = require("../../../../Core/Common/Log");
StringUtils_1 = require("../../../../Core/Utils/StringUtils");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
HotKeyComponent_1 = require("./HotKeyComponent");
class FormationChoseRoleComponent extends HotKeyComponent_1.HotKeyComponent
{
    constructor(o)
    {
        super(o), ControllerHolder_1.ControllerHolder.FormationViewDragController.AddCustomShieldHotKeyComponentSetData(this.HotKeyMapIndex)
    }
    OnPress(o)
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Formation", 5, "FormationChoseRoleComponent-OnPress"), ControllerHolder_1.ControllerHolder.FormationViewDragController.GamePadSelectModel || ControllerHolder_1.ControllerHolder.FormationViewDragController.OnGamePadPress()
    }
    OnRelease(o)
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Formation", 5, "FormationChoseRoleComponent-OnRelease"), ControllerHolder_1.ControllerHolder.FormationViewDragController.DragStartMoveFirstRelease ? ControllerHolder_1.ControllerHolder.FormationViewDragController.DragStartMoveFirstRelease = !1 : ControllerHolder_1.ControllerHolder.FormationViewDragController.GamePadSelectModel ? ControllerHolder_1.ControllerHolder.FormationViewDragController.DragConfirm() : ControllerHolder_1.ControllerHolder.FormationViewDragController.OnGamePadRelease()
    }
    OnRefreshSelfHotKeyState(o)
    {
        var e = this.GetBindButtonTag();
        e && !StringUtils_1.StringUtils.IsEmpty(e) && ((o = o.GetFocusListener()) && this.IsLinkListener(o.GetOwner()) ? this.SetVisibleMode(2, 0 <= (o.TagArray?.FindIndex(e) ?? -1)) : this.SetVisibleMode(2, !1))
    }
}
exports.FormationChoseRoleComponent = FormationChoseRoleComponent;
//# sourceMappingURL=FormationChoseRoleComponent.js.map
