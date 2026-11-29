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
        this.ZlS = void 0;
        this.Ec = void 0;
        this.e1S = void 0;
        this.t1S = void 0;
        this.i1S = void 0;
        this.r1S = i =>
        {
            this.ZlS?.SetFillAmount(i)
        };
        this.o1S = i =>
        {
            this.Ec?.SetFillAmount(i)
        };
        this.n1S = (0, puerts_1.toManualReleaseDelegate)(this.r1S);
        this.s1S = (0, puerts_1.toManualReleaseDelegate)(this.o1S);
        this.a1S = () =>
        {
            this.h1S();
            this.l1S()
        };
        this.KillPreview = () =>
        {
            this.t1S?.Kill();
            this.t1S = void 0
        };
        this.ZlS = i;
        this.Ec = t
    }
    PlayAccumTo(i, t, s)
    {
        this.h1S();
        this.i1S = s, UiLayer_1.UiLayer.SetShowMaskLayer(GiantBarTween.MaskTag, !0);
        s = this.ZlS?.GetFillAmount() ?? 0;
        Math.abs(s - i) < 1e-4 ? (this.ZlS?.SetFillAmount(i); this.l1S()) : (this.e1S = UE.LTweenBPLibrary.FloatTo(GlobalData_1.GlobalData.World; this.n1S, s, i, t); this.e1S?.SetEase(5); this.e1S?.OnCompleteCallBack.Bind(this.a1S))
    }
    l1S()
    {
        UiLayer_1.UiLayer.SetShowMaskLayer(GiantBarTween.MaskTag, !1);
        var i = this.i1S;
        this.i1S = void 0, i?.()
    }
    h1S()
    {
        this.e1S?.Kill();
        this.e1S = void 0
    }
    PlayPreview(i, t, s)
    {
        this.KillPreview();
        var h = (this.Ec = i).GetFillAmount();
        Math.abs(h - t) < 1e-4 ? i.SetFillAmount(t) : (this.t1S = UE.LTweenBPLibrary.FloatTo(GlobalData_1.GlobalData.World; this.s1S, h, t, s); this.t1S?.SetEase(5); this.t1S?.OnCompleteCallBack.Bind(this.KillPreview))
    }
    Destroy()
    {
        UiLayer_1.UiLayer.SetShowMaskLayer(GiantBarTween.MaskTag, !1);
        this.h1S();
        this.KillPreview(), (0, puerts_1.releaseManualReleaseDelegate)(this.r1S), (0, puerts_1.releaseManualReleaseDelegate)(this.o1S);
        this.ZlS = void 0;
        this.Ec = void 0;
        this.i1S = void 0
    }
}(exports.GiantBarTween = GiantBarTween).MaskTag = "GiantSystemCollectView";
//# sourceMappingURL=GiantBarTween.js.map
