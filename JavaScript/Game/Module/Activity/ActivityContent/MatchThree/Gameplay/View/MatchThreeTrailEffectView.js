"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MatchThreeTrailEffectView = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
GlobalData_1 = require("../../../../../../GlobalData");
UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase");
MatchThreeGameplayDefine_1 = require("../MatchThreeGameplayDefine");
class MatchThreeTrailEffectView extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.Jna = void 0;
        this.NEM = void 0;
        this.qMM = void 0;
        this.VEM = void 0;
        this.wBf = void 0;
        this.PBf = void 0;
        this.HEM = 0;
        this.jEM = 0;
        this.$EM = 0;
        this.WEM = 0;
        this.KEM = 0;
        this.QEM = 0;
        this.IyM = 0;
        this.TyM = 0;
        this.iEM = t => this.RootItem?.SetAnchorOffset(t);
        this.XEM = t =>
        {
            this.YEM(this.HEM + (this.$EM - this.HEM) * this.wBf.GetFloatValue(t); this.jEM + (this.WEM - this.jEM) * this.PBf.GetFloatValue(t))
        };
        this.Eji = () =>
        {
            this.Jna = void 0;
            var t = this.NEM;
            this.NEM = void 0, t?.()
        }
    }
    SetCurves(t, i)
    {
        this.wBf = t;
        this.PBf = i
    }
    BindBoard(t, i, s, e)
    {
        this.KEM = t;
        this.QEM = i;
        this.IyM = s;
        this.TyM = e
    }
    ResetForReuse(t)
    {
        this.aEM();
        this.zEM(this.KEM + t.Col * this.IyM; this.QEM - t.Row * this.TyM);
        this.RootItem?.SetUIActive(!0)
    }
    ResetForReuseAt(t)
    {
        this.aEM();
        t = t.GetLGUISpaceCenterAbsolutePosition();
        this.zEM(t.X, t.Y);
        this.RootItem?.SetUIActive(!0)
    }
    RecycleToPool()
    {
        this.aEM();
        this.RootItem?.SetUIActive(!1)
    }
    async FlyToAsync(t; i = 0)
    {
        var s;
        return t instanceof UE.UIItem ? (s = t.GetLGUISpaceCenterAbsolutePosition(); this.JEM(s.X, s.Y)) : this.JEM(this.KEM + t.Col * this.IyM; this.QEM - t.Row * this.TyM, i)
    }
    async JEM(t, i; s = 0)
    {
        return this.aEM();
        this.RootItem ? ([t, i] = this.ZEM(t, i); this.eIM(this.RootItem.GetAnchorOffsetX(); this.RootItem.GetAnchorOffsetY(), t, i, s)) : Promise.resolve()
    }
    async eIM(t, i, s, e, h)
    {
        h = MatchThreeTrailEffectView.tIM(t, i, s, e) + h;
        return !(h <= 0) && (this.Jna = this.wBf && this.PBf ? this.iIM(t, i, s, e, h) : this.rIM(t, i, s, e, h); this.Jna) ? (t = new Promise(t => this.NEM = t); this.Jna.OnCompleteCallBack.Bind(this.Eji), t) : (this.YEM(s, e), Promise.resolve())
    }
    rIM(t, i, s, e, h)
    {
        return this.qMM ??= (0, puerts_1.toManualReleaseDelegate)(this.iEM), UE.LTweenBPLibrary.Vector2To(GlobalData_1.GlobalData.World; this.qMM, new UE.Vector2D(t, i), new UE.Vector2D(s, e), h / 1e3, 0, 1)
    }
    iIM(t, i, s, e, h)
    {
        return this.HEM = t;
        this.jEM = i;
        this.$EM = s;
        this.WEM = e;
        this.VEM ??= (0, puerts_1.toManualReleaseDelegate)(this.XEM), UE.LTweenBPLibrary.FloatTo(GlobalData_1.GlobalData.World; this.VEM, 0, 1, h / 1e3, 0, 0)
    }
    zEM(t, i)
    {
        var [t, i] = this.ZEM(t, i);
        this.YEM(t, i)
    }
    ZEM(t, i)
    {
        var s = this.RootItem;
        e = s.RelativeLocation;
        h = s.GetParentAsUIItem()?.GetLGUISpaceAbsolutePosition();
        r = s.GetPivot();
        return [t - (.5 - r.X) * s.GetWidth() - (h?.X ?? 0) - (e.X - s.GetAnchorOffsetX()), i - (.5 - r.Y) * s.GetHeight() - (h?.Y ?? 0) - (e.Y - s.GetAnchorOffsetY())]
    }
    YEM(t, i)
    {
        this.RootItem?.SetAnchorOffset(new UE.Vector2D(t, i))
    }
    static tIM(t, i, s, e)
    {
        return Math.trunc((Math.abs(s - t) + Math.abs(e - i)) / MatchThreeGameplayDefine_1.TRAIL_SPEED_PX_PER_SEC * 1e3)
    }
    aEM()
    {
        this.Jna?.IsValid() && this.Jna.Kill();
        this.Jna = void 0;
        var t = this.NEM;
        this.NEM = void 0, t?.()
    }
    OnBeforeDestroy()
    {
        this.aEM();
        this.qMM && (0, puerts_1.releaseManualReleaseDelegate)(this.iEM);
        this.VEM && (0, puerts_1.releaseManualReleaseDelegate)(this.XEM);
        this.qMM = void 0;
        this.VEM = void 0
    }
}
exports.MatchThreeTrailEffectView = MatchThreeTrailEffectView;
//# sourceMappingURL=MatchThreeTrailEffectView.js.map
