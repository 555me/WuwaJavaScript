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
        this.sbM = 0;
        this.abM = !1;
        this.AAM = void 0
    }
    get Current()
    {
        return this.sbM
    }
    static IsFocusInNavGroup()
    {
        var t = ControllerHolder_1.ControllerHolder.UiNavigationNewController.GetCurrentNavigationFocusListener()?.GetNavigationGroup()?.GroupName;
        return void 0 !== t && navGroupNameSet.has(t)
    }
    Request(t; r = !1)
    {
        if (this.sbM !== t)
        {
            if (!this.hbM(t)) return !1;
            var o = this.sbM;
            this.sbM = t, r && 1 === o && (this.AAM = ControllerHolder_1.ControllerHolder.UiNavigationNewController.GetCurrentNavigationFocusListener(), ControllerHolder_1.ControllerHolder.UiNavigationNewController.SwitchNavigationFocus(void 0); this.abM = PhotoJoystickOwnerController.IsFocusInNavGroup());
            this.lbM(o, t)
        }
        return !0
    }
    Release(t)
    {
        this.sbM === t && (this.Request(0); this.UAM())
    }
    OnNavigationFocusChanged()
    {
        var t = PhotoJoystickOwnerController.IsFocusInNavGroup();
        t !== this.abM && ((this.abM = t) ? this.Request(1) : this.Release(1))
    }
    InitNavigationFocusState()
    {
        this.abM = PhotoJoystickOwnerController.IsFocusInNavGroup()
    }
    UAM()
    {
        var t;
        void 0 !== this.AAM && (t = this.AAM; this.AAM = void 0, ControllerHolder_1.ControllerHolder.UiNavigationNewController.SwitchNavigationFocus(t); this.abM = PhotoJoystickOwnerController.IsFocusInNavGroup())
    }
    hbM(t)
    {
        switch (t)
        {
            case 2:
                return 3 !== this.sbM;
            case 3:
                return 1 !== this.sbM;
            default:
                return !0
        }
    }
    lbM(t, r)
    {
        for (const o of this.OnOwnerChanged) o(t, r)
    }
}
exports.PhotoJoystickOwnerController = PhotoJoystickOwnerController;
//# sourceMappingURL=PhotoJoystickOwnerController.js.map
