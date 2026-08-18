"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.QuickHackCameraControlItem = void 0;
const UE = require("ue");
GridProxyAbstract_1 = require("../../Util/Grid/GridProxyAbstract");
class QuickHackCameraControlItem extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.wDe = 0;
        this.H5e = void 0;
        this.gsp = void 0;
        this.O6p = () =>
        {
            this.gsp?.(this.wDe)
        }
    }
    OnStart()
    {
        var t = this.RootActor.GetComponentByClass(UE.UIExtendToggle.StaticClass());
        t && (this.H5e = t; this.H5e.bLockStateOnSelect = !0; this.H5e.OnPointDownCallBack.Bind(this.O6p))
    }
    OnBeforeDestroy()
    {
        this.H5e?.IsValid() && this.H5e.OnPointDownCallBack.Unbind();
        this.H5e = void 0;
        this.gsp = void 0
    }
    RegisterOnCameraItemClick(t)
    {
        this.gsp = t
    }
    Refresh(t, s, i)
    {
        this.wDe = t;
        this.H5e?.IsValid() && this.H5e.SetToggleState(s ? 1 : 0)
    }
    OnSelected()
    {
        this.H5e?.IsValid() && this.H5e.SetToggleState(1)
    }
    OnDeselected()
    {
        this.H5e?.IsValid() && this.H5e.SetToggleState(0)
    }
}
exports.QuickHackCameraControlItem = QuickHackCameraControlItem;
//# sourceMappingURL=QuickHackCameraControlItem.js.map
