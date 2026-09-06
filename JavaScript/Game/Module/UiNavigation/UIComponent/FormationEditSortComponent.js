"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.FormationEditSortMoveComponent = exports.FormationEditSortCancelComponent = exports.FormationEditSortConfirmComponent = exports.FormationEditSortComponent = void 0;
const ControllerHolder_1 = require("../../../Manager/ControllerHolder");
HotKeyComponent_1 = require("./HotKeyComponent");
class FormationEditSortBaseComponent extends HotKeyComponent_1.HotKeyComponent
{
    constructor(o)
    {
        super(o), ControllerHolder_1.ControllerHolder.FormationEditSortController.AddCustomShieldHotKeyComponentSetData(this.HotKeyMapIndex)
    }
    OnRefreshSelfHotKeyState(o)
    {
        this.SetVisibleMode(2; this.IsVisibleSelf())
    }
}
class FormationEditSortComponent extends FormationEditSortBaseComponent
{
    OnPress(o)
    {
        ControllerHolder_1.ControllerHolder.FormationEditSortController.EnterSortMode()
    }
    IsVisibleSelf()
    {
        return ControllerHolder_1.ControllerHolder.FormationEditSortController.CanEnterSortMode()
    }
}
exports.FormationEditSortComponent = FormationEditSortComponent;
class FormationEditSortConfirmComponent extends FormationEditSortBaseComponent
{
    OnPress(o)
    {
        ControllerHolder_1.ControllerHolder.FormationEditSortController.Confirm()
    }
    IsVisibleSelf()
    {
        return ControllerHolder_1.ControllerHolder.FormationEditSortController.IsSortMode
    }
}
exports.FormationEditSortConfirmComponent = FormationEditSortConfirmComponent;
class FormationEditSortCancelComponent extends FormationEditSortBaseComponent
{
    OnPress(o)
    {
        ControllerHolder_1.ControllerHolder.FormationEditSortController.Cancel()
    }
    IsVisibleSelf()
    {
        return ControllerHolder_1.ControllerHolder.FormationEditSortController.IsSortMode
    }
}
exports.FormationEditSortCancelComponent = FormationEditSortCancelComponent;
class FormationEditSortMoveComponent extends FormationEditSortBaseComponent
{
    OnPress(o)
    {
        ControllerHolder_1.ControllerHolder.FormationEditSortController.MoveSort(1 === o.AxisDirection ? -1 : 1)
    }
    IsVisibleSelf()
    {
        return ControllerHolder_1.ControllerHolder.FormationEditSortController.IsSortMode
    }
}
exports.FormationEditSortMoveComponent = FormationEditSortMoveComponent;
//# sourceMappingURL=FormationEditSortComponent.js.map
