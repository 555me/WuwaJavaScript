"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.GiantBarTween = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
GlobalData_1 = require("../../../GlobalData");
UiLayer_1 = require("../../../Ui/UiLayer");
class GiantBarTween
{
    constructor(i, t)
    {
        this.aYy = void 0;
        this.Ec = void 0;
        this.hYy = void 0;
        this.lYy = void 0;
        this._Yy = void 0;
        this.uYy = i =>
        {
            this.aYy?.SetFillAmount(i)
        };
        this.cYy = i =>
        {
            this.Ec?.SetFillAmount(i)
        };
        this.dYy = (0, puerts_1.toManualReleaseDelegate)(this.uYy);
        this.mYy = (0, puerts_1.toManualReleaseDelegate)(this.cYy);
        this.gYy = () =>
        {
            this.fYy();
            this.CYy()
        };
        this.KillPreview = () =>
        {
            this.lYy?.Kill();
            this.lYy = void 0
        };
        this.aYy = i;
        this.Ec = t
    }
    PlayAccumTo(i, t, s)
    {
        this.fYy();
        this._Yy = s, UiLayer_1.UiLayer.SetShowMaskLayer(GiantBarTween.MaskTag, !0);
        s = this.aYy?.GetFillAmount() ?? 0;
        Math.abs(s - i) < 1e-4 ? (this.aYy?.SetFillAmount(i); this.CYy()) : (this.hYy = UE.LTweenBPLibrary.FloatTo(GlobalData_1.GlobalData.World; this.dYy, s, i, t); this.hYy?.SetEase(5); this.hYy?.OnCompleteCallBack.Bind(this.gYy))
    }
    CYy()
    {
        UiLayer_1.UiLayer.SetShowMaskLayer(GiantBarTween.MaskTag, !1);
        var i = this._Yy;
        this._Yy = void 0, i?.()
    }
    fYy()
    {
        this.hYy?.Kill();
        this.hYy = void 0
    }
    PlayPreview(i, t, s)
    {
        this.KillPreview();
        var h = (this.Ec = i).GetFillAmount();
        Math.abs(h - t) < 1e-4 ? i.SetFillAmount(t) : (this.lYy = UE.LTweenBPLibrary.FloatTo(GlobalData_1.GlobalData.World; this.mYy, h, t, s); this.lYy?.SetEase(5); this.lYy?.OnCompleteCallBack.Bind(this.KillPreview))
    }
    Destroy()
    {
        UiLayer_1.UiLayer.SetShowMaskLayer(GiantBarTween.MaskTag, !1);
        this.fYy();
        this.KillPreview(), (0, puerts_1.releaseManualReleaseDelegate)(this.uYy), (0, puerts_1.releaseManualReleaseDelegate)(this.cYy);
        this.aYy = void 0;
        this.Ec = void 0;
        this._Yy = void 0
    }
}(exports.GiantBarTween = GiantBarTween).MaskTag = "GiantSystemCollectView";
//# sourceMappingURL=GiantBarTween.js.map
