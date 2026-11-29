"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.AlertAreaBarProgress = void 0;
const MathUtils_1 = require("../../../Core/Utils/MathUtils");
PERCENT_TO_PROGRESS = .01;
class AlertAreaBarProgress
{
    constructor()
    {
        this.NUS = void 0;
        this.VUS = void 0;
        this.HUS = void 0;
        this.jUS = 0
    }
    Initialize(t, s, e)
    {
        this.NUS = t;
        this.VUS = s;
        this.HUS = e;
        this.jUS = s.GetWidth();
        this.SetFrontLightActive(!1)
    }
    SetBarProgressByPercent(t; s = !1)
    {
        t = MathUtils_1.MathUtils.Clamp(t, 0, 100) * PERCENT_TO_PROGRESS;
        this.VUS.SetFillAmount(t);
        this.SetFrontLightActive(s), s && this.HUS.SetAnchorOffsetX(this.jUS * (1 - t))
    }
    SetDecreaseBarProgressByPercent(t)
    {
        t = MathUtils_1.MathUtils.Clamp(t, 0, 100) * PERCENT_TO_PROGRESS;
        this.NUS.SetFillAmount(t)
    }
    SetFrontLightActive(t)
    {
        this.HUS.SetUIActive(t)
    }
}
exports.AlertAreaBarProgress = AlertAreaBarProgress;
//# sourceMappingURL=AlertAreaBarProgress.js.map
