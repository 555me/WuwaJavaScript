"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FormationCancelChoseRoleComponent = void 0;
const Log_1 = require("../../../../Core/Common/Log"),
    StringUtils_1 = require("../../../../Core/Utils/StringUtils"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    HotKeyComponent_1 = require("./HotKeyComponent");
class FormationCancelChoseRoleComponent extends HotKeyComponent_1.HotKeyComponent {
    constructor(o) {
        super(o), ControllerHolder_1.ControllerHolder.FormationDragController
            .AddCustomShieldHotKeyComponentSetData(this.HotKeyMapIndex)
    }
    OnPress(o) {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Formation", 5, "FormationCancelChoseRoleComponent-OnPress"),
            ControllerHolder_1.ControllerHolder.FormationDragController.GamePadSelectModel && ControllerHolder_1
            .ControllerHolder.FormationDragController.CancelDrag()
    }
    OnRefreshSelfHotKeyState(o) {
        var e = this.GetBindButtonTag();
        e && !StringUtils_1.StringUtils.IsEmpty(e) && ((o = o.GetFocusListener()) && this.IsLinkListener(o
                .GetOwner()) && ControllerHolder_1.ControllerHolder.FormationDragController
            .GetDragItemUiActive() ? this.SetVisibleMode(2, 0 <= (o.TagArray?.FindIndex(e) ?? -1)) : this
            .SetVisibleMode(2, !1))
    }
}
exports.FormationCancelChoseRoleComponent = FormationCancelChoseRoleComponent;
//# sourceMappingURL=FormationCancelChoseRoleComponent.js.map
