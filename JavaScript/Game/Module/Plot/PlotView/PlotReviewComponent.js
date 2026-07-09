"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PlotReviewComponent = void 0;
const InputManager_1 = require("../../../Ui/Input/InputManager");
class PlotReviewComponent
{
    constructor(t, s)
    {
        this.dce = !1;
        this.quc = void 0;
        this.xPC = !0;
        this.EnableReviewButton = s =>
        {
            if (this.dce !== s)
            {
                this.dce = s;
                let t = this.dce;
                t && InputManager_1.InputManager.IsImmersiveMouseModeEnabled() && (t = this.xPC);
                this.Ouc.SetUIActive(t)
            }
        };
        this.Guc = () =>
        {
            this.dce && this.NTt?.()
        };
        this.quc = t;
        this.Ouc = t.RootUIComp;
        this.NTt = s;
        this.quc.OnClickCallBack.Bind(this.Guc);
        this.dce = !1
    }
    OnClear()
    {
        this.dce = !1;
        this.NTt = void 0;
        this.quc?.OnClickCallBack.Unbind()
    }
    IsReviewButtonEnabled()
    {
        return this.dce
    }
    UpdateImmersiveInputWakeState(t)
    {
        t && !this.xPC && this.dce && this.Ouc.SetUIActive(!0);
        this.xPC = t
    }
}
exports.PlotReviewComponent = PlotReviewComponent;
//# sourceMappingURL=PlotReviewComponent.js.map
