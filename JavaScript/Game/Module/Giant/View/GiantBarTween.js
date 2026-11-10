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
        this.xsS = void 0;
        this.Ec = void 0;
        this.BsS = void 0;
        this.ksS = void 0;
        this.GsS = void 0;
        this.qsS = i =>
        {
            this.xsS?.SetFillAmount(i)
        };
        this.OsS = i =>
        {
            this.Ec?.SetFillAmount(i)
        };
        this.FsS = (0, puerts_1.toManualReleaseDelegate)(this.qsS);
        this.NsS = (0, puerts_1.toManualReleaseDelegate)(this.OsS);
        this.VsS = () =>
        {
            this.HsS();
            this.jsS()
        };
        this.KillPreview = () =>
        {
            this.ksS?.Kill();
            this.ksS = void 0
        };
        this.xsS = i;
        this.Ec = t
    }
    PlayAccumTo(i, t, s)
    {
        this.HsS();
        this.GsS = s, UiLayer_1.UiLayer.SetShowMaskLayer(GiantBarTween.MaskTag, !0);
        s = this.xsS?.GetFillAmount() ?? 0;
        Math.abs(s - i) < 1e-4 ? (this.xsS?.SetFillAmount(i); this.jsS()) : (this.BsS = UE.LTweenBPLibrary.FloatTo(GlobalData_1.GlobalData.World; this.FsS, s, i, t); this.BsS?.SetEase(5); this.BsS?.OnCompleteCallBack.Bind(this.VsS))
    }
    jsS()
    {
        UiLayer_1.UiLayer.SetShowMaskLayer(GiantBarTween.MaskTag, !1);
        var i = this.GsS;
        this.GsS = void 0, i?.()
    }
    HsS()
    {
        this.BsS?.Kill();
        this.BsS = void 0
    }
    PlayPreview(i, t, s)
    {
        this.KillPreview();
        var h = (this.Ec = i).GetFillAmount();
        Math.abs(h - t) < 1e-4 ? i.SetFillAmount(t) : (this.ksS = UE.LTweenBPLibrary.FloatTo(GlobalData_1.GlobalData.World; this.NsS, h, t, s); this.ksS?.SetEase(5); this.ksS?.OnCompleteCallBack.Bind(this.KillPreview))
    }
    Destroy()
    {
        UiLayer_1.UiLayer.SetShowMaskLayer(GiantBarTween.MaskTag, !1);
        this.HsS();
        this.KillPreview(), (0, puerts_1.releaseManualReleaseDelegate)(this.qsS), (0, puerts_1.releaseManualReleaseDelegate)(this.OsS);
        this.xsS = void 0;
        this.Ec = void 0;
        this.GsS = void 0
    }
}(exports.GiantBarTween = GiantBarTween).MaskTag = "GiantSystemCollectView";
//# sourceMappingURL=GiantBarTween.js.map
