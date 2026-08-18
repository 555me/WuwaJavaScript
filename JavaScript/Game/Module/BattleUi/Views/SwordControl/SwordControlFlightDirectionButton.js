"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SwordControlFlightDirectionButton = void 0;
const UE = require("ue");
UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
class SwordControlFlightDirectionButton extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super();
        this.e0t = void 0;
        this.kXv = !1;
        this.OnPressCallback = void 0;
        this.OnReleaseCallback = void 0;
        this.IBv = () =>
        {
            this.kXv || (this.kXv = !0; this.OnPressCallback?.())
        };
        this.TBv = () =>
        {
            this.kXv && (this.kXv = !1; this.OnReleaseCallback?.())
        };
        this.SkipDestroyActor = !0
    }
    get IsPressed()
    {
        return this.kXv
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UISelectableStateHolder]]
    }
    OnStart()
    {
        this.e0t = this.GetButton(0);
        this.Z2f()
    }
    OnBeforeDestroy()
    {
        this.kXv && (this.kXv = !1; this.OnReleaseCallback?.());
        this.bBv();
        this.e0t = void 0
    }
    Z2f()
    {
        this.e0t?.OnPointDownCallBack.Bind(this.IBv);
        this.e0t?.OnPointUpCallBack.Bind(this.TBv);
        this.e0t?.OnPointCancelCallBack.Bind(this.TBv)
    }
    bBv()
    {
        this.e0t?.OnPointDownCallBack.Unbind();
        this.e0t?.OnPointUpCallBack.Unbind();
        this.e0t?.OnPointCancelCallBack.Unbind()
    }
}
exports.SwordControlFlightDirectionButton = SwordControlFlightDirectionButton;
//# sourceMappingURL=SwordControlFlightDirectionButton.js.map
