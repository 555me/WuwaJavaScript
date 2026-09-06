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
        this.dWS = void 0;
        this.u$S = void 0;
        this.mWS = void 0;
        this.wBf = void 0;
        this.PBf = void 0;
        this.gWS = 0;
        this.fWS = 0;
        this.CWS = 0;
        this.pWS = 0;
        this.vWS = 0;
        this.yWS = 0;
        this.X9S = 0;
        this.Y9S = 0;
        this.L$S = t => this.RootItem?.SetAnchorOffset(t);
        this.SWS = t =>
        {
            this.MWS(this.gWS + (this.CWS - this.gWS) * this.wBf.GetFloatValue(t); this.fWS + (this.pWS - this.fWS) * this.PBf.GetFloatValue(t))
        };
        this.Eji = () =>
        {
            this.Jna = void 0;
            var t = this.dWS;
            this.dWS = void 0, t?.()
        }
    }
    SetCurves(t, i)
    {
        this.wBf = t;
        this.PBf = i
    }
    BindBoard(t, i, s, e)
    {
        this.vWS = t;
        this.yWS = i;
        this.X9S = s;
        this.Y9S = e
    }
    ResetForReuse(t)
    {
        this.U$S();
        this.EWS(this.vWS + t.Col * this.X9S; this.yWS - t.Row * this.Y9S);
        this.RootItem?.SetUIActive(!0)
    }
    ResetForReuseAt(t)
    {
        this.U$S();
        t = t.GetLGUISpaceCenterAbsolutePosition();
        this.EWS(t.X, t.Y);
        this.RootItem?.SetUIActive(!0)
    }
    RecycleToPool()
    {
        this.U$S();
        this.RootItem?.SetUIActive(!1)
    }
    async FlyToAsync(t; i = 0)
    {
        var s;
        return t instanceof UE.UIItem ? (s = t.GetLGUISpaceCenterAbsolutePosition(); this.IWS(s.X, s.Y)) : this.IWS(this.vWS + t.Col * this.X9S; this.yWS - t.Row * this.Y9S, i)
    }
    async IWS(t, i; s = 0)
    {
        return this.U$S();
        this.RootItem ? ([t, i] = this.TWS(t, i); this.RWS(this.RootItem.GetAnchorOffsetX(); this.RootItem.GetAnchorOffsetY(), t, i, s)) : Promise.resolve()
    }
    async RWS(t, i, s, e, h)
    {
        h = MatchThreeTrailEffectView.wWS(t, i, s, e) + h;
        return !(h <= 0) && (this.Jna = this.wBf && this.PBf ? this.LWS(t, i, s, e, h) : this.PWS(t, i, s, e, h); this.Jna) ? (t = new Promise(t => this.dWS = t); this.Jna.OnCompleteCallBack.Bind(this.Eji), t) : (this.MWS(s, e), Promise.resolve())
    }
    PWS(t, i, s, e, h)
    {
        return this.u$S ??= (0, puerts_1.toManualReleaseDelegate)(this.L$S), UE.LTweenBPLibrary.Vector2To(GlobalData_1.GlobalData.World; this.u$S, new UE.Vector2D(t, i), new UE.Vector2D(s, e), h / 1e3, 0, 1)
    }
    LWS(t, i, s, e, h)
    {
        return this.gWS = t;
        this.fWS = i;
        this.CWS = s;
        this.pWS = e;
        this.mWS ??= (0, puerts_1.toManualReleaseDelegate)(this.SWS), UE.LTweenBPLibrary.FloatTo(GlobalData_1.GlobalData.World; this.mWS, 0, 1, h / 1e3, 0, 0)
    }
    EWS(t, i)
    {
        var [t, i] = this.TWS(t, i);
        this.MWS(t, i)
    }
    TWS(t, i)
    {
        var s = this.RootItem;
        e = s.RelativeLocation;
        h = s.GetParentAsUIItem()?.GetLGUISpaceAbsolutePosition();
        r = s.GetPivot();
        return [t - (.5 - r.X) * s.GetWidth() - (h?.X ?? 0) - (e.X - s.GetAnchorOffsetX()), i - (.5 - r.Y) * s.GetHeight() - (h?.Y ?? 0) - (e.Y - s.GetAnchorOffsetY())]
    }
    MWS(t, i)
    {
        this.RootItem?.SetAnchorOffset(new UE.Vector2D(t, i))
    }
    static wWS(t, i, s, e)
    {
        return Math.trunc((Math.abs(s - t) + Math.abs(e - i)) / MatchThreeGameplayDefine_1.TRAIL_SPEED_PX_PER_SEC * 1e3)
    }
    U$S()
    {
        this.Jna?.IsValid() && this.Jna.Kill();
        this.Jna = void 0;
        var t = this.dWS;
        this.dWS = void 0, t?.()
    }
    OnBeforeDestroy()
    {
        this.U$S();
        this.u$S && (0, puerts_1.releaseManualReleaseDelegate)(this.L$S);
        this.mWS && (0, puerts_1.releaseManualReleaseDelegate)(this.SWS);
        this.u$S = void 0;
        this.mWS = void 0
    }
}
exports.MatchThreeTrailEffectView = MatchThreeTrailEffectView;
//# sourceMappingURL=MatchThreeTrailEffectView.js.map
