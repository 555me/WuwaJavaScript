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
        this.hfy = !1;
        this.OnPressCallback = void 0;
        this.OnReleaseCallback = void 0;
        this.v6v = () =>
        {
            this.hfy || (this.hfy = !0; this.OnPressCallback?.())
        };
        this.y6v = () =>
        {
            this.hfy && (this.hfy = !1; this.OnReleaseCallback?.())
        };
        this.SkipDestroyActor = !0
    }
    get IsPressed()
    {
        return this.hfy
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
        this.hfy && (this.hfy = !1; this.OnReleaseCallback?.());
        this.I6v();
        this.e0t = void 0
    }
    Z2f()
    {
        this.e0t?.OnPointDownCallBack.Bind(this.v6v);
        this.e0t?.OnPointUpCallBack.Bind(this.y6v);
        this.e0t?.OnPointCancelCallBack.Bind(this.y6v)
    }
    I6v()
    {
        this.e0t?.OnPointDownCallBack.Unbind();
        this.e0t?.OnPointUpCallBack.Unbind();
        this.e0t?.OnPointCancelCallBack.Unbind()
    }
}
exports.SwordControlFlightDirectionButton = SwordControlFlightDirectionButton;
//# sourceMappingURL=SwordControlFlightDirectionButton.js.map
