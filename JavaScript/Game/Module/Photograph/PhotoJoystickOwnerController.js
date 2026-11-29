"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhotoJoystickOwnerController = void 0;
const ControllerHolder_1 = require("../../Manager/ControllerHolder");
navGroupNameSet = new Set(["Group1", "Group2", "GroupFilter", "GroupSlider"]);
class PhotoJoystickOwnerController
{
    constructor()
    {
        this.OnOwnerChanged = new Set;
        this.b5M = 0;
        this.D5M = !1;
        this.d9M = void 0
    }
    get Current()
    {
        return this.b5M
    }
    static IsFocusInNavGroup()
    {
        var t = ControllerHolder_1.ControllerHolder.UiNavigationNewController.GetCurrentNavigationFocusListener()?.GetNavigationGroup()?.GroupName;
        return void 0 !== t && navGroupNameSet.has(t)
    }
    Request(t; r = !1)
    {
        if (this.b5M !== t)
        {
            if (!this.A5M(t)) return !1;
            var o = this.b5M;
            this.b5M = t, r && 1 === o && (this.d9M = ControllerHolder_1.ControllerHolder.UiNavigationNewController.GetCurrentNavigationFocusListener(), ControllerHolder_1.ControllerHolder.UiNavigationNewController.SwitchNavigationFocus(void 0); this.D5M = PhotoJoystickOwnerController.IsFocusInNavGroup());
            this.U5M(o, t)
        }
        return !0
    }
    Release(t)
    {
        this.b5M === t && (this.Request(0); this.m9M())
    }
    OnNavigationFocusChanged()
    {
        var t = PhotoJoystickOwnerController.IsFocusInNavGroup();
        t !== this.D5M && ((this.D5M = t) ? this.Request(1) : this.Release(1))
    }
    InitNavigationFocusState()
    {
        this.D5M = PhotoJoystickOwnerController.IsFocusInNavGroup()
    }
    m9M()
    {
        var t;
        void 0 !== this.d9M && (t = this.d9M; this.d9M = void 0, ControllerHolder_1.ControllerHolder.UiNavigationNewController.SwitchNavigationFocus(t); this.D5M = PhotoJoystickOwnerController.IsFocusInNavGroup())
    }
    A5M(t)
    {
        switch (t)
        {
            case 2:
                return 3 !== this.b5M;
            case 3:
                return 1 !== this.b5M;
            default:
                return !0
        }
    }
    U5M(t, r)
    {
        for (const o of this.OnOwnerChanged) o(t, r)
    }
}
exports.PhotoJoystickOwnerController = PhotoJoystickOwnerController;
//# sourceMappingURL=PhotoJoystickOwnerController.js.map
