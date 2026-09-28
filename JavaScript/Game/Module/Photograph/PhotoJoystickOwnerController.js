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
        this.CuM = 0;
        this.puM = !1;
        this.qdM = void 0
    }
    get Current()
    {
        return this.CuM
    }
    static IsFocusInNavGroup()
    {
        var t = ControllerHolder_1.ControllerHolder.UiNavigationNewController.GetCurrentNavigationFocusListener()?.GetNavigationGroup()?.GroupName;
        return void 0 !== t && navGroupNameSet.has(t)
    }
    Request(t; r = !1)
    {
        if (this.CuM !== t)
        {
            if (!this.vuM(t)) return !1;
            var o = this.CuM;
            this.CuM = t, r && 1 === o && (this.qdM = ControllerHolder_1.ControllerHolder.UiNavigationNewController.GetCurrentNavigationFocusListener(), ControllerHolder_1.ControllerHolder.UiNavigationNewController.SwitchNavigationFocus(void 0); this.puM = PhotoJoystickOwnerController.IsFocusInNavGroup());
            this.yuM(o, t)
        }
        return !0
    }
    Release(t)
    {
        this.CuM === t && (this.Request(0); this.FdM())
    }
    OnNavigationFocusChanged()
    {
        var t = PhotoJoystickOwnerController.IsFocusInNavGroup();
        t !== this.puM && ((this.puM = t) ? this.Request(1) : this.Release(1))
    }
    InitNavigationFocusState()
    {
        this.puM = PhotoJoystickOwnerController.IsFocusInNavGroup()
    }
    FdM()
    {
        var t;
        void 0 !== this.qdM && (t = this.qdM; this.qdM = void 0, ControllerHolder_1.ControllerHolder.UiNavigationNewController.SwitchNavigationFocus(t); this.puM = PhotoJoystickOwnerController.IsFocusInNavGroup())
    }
    vuM(t)
    {
        switch (t)
        {
            case 2:
                return 3 !== this.CuM;
            case 3:
                return 1 !== this.CuM;
            default:
                return !0
        }
    }
    yuM(t, r)
    {
        for (const o of this.OnOwnerChanged) o(t, r)
    }
}
exports.PhotoJoystickOwnerController = PhotoJoystickOwnerController;
//# sourceMappingURL=PhotoJoystickOwnerController.js.map
