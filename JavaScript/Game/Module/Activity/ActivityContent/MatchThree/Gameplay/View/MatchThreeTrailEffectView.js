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
        this.O1M = void 0;
        this.klM = void 0;
        this.q1M = void 0;
        this.wBf = void 0;
        this.PBf = void 0;
        this.F1M = 0;
        this.N1M = 0;
        this.V1M = 0;
        this.H1M = 0;
        this.j1M = 0;
        this.$1M = 0;
        this.SaM = 0;
        this.MaM = 0;
        this.ZlM = t => this.RootItem?.SetAnchorOffset(t);
        this.W1M = t =>
        {
            this.K1M(this.F1M + (this.V1M - this.F1M) * this.wBf.GetFloatValue(t); this.N1M + (this.H1M - this.N1M) * this.PBf.GetFloatValue(t))
        };
        this.Eji = () =>
        {
            this.Jna = void 0;
            var t = this.O1M;
            this.O1M = void 0, t?.()
        }
    }
    SetCurves(t, i)
    {
        this.wBf = t;
        this.PBf = i
    }
    BindBoard(t, i, s, e)
    {
        this.j1M = t;
        this.$1M = i;
        this.SaM = s;
        this.MaM = e
    }
    ResetForReuse(t)
    {
        this.o1M();
        this.Q1M(this.j1M + t.Col * this.SaM; this.$1M - t.Row * this.MaM);
        this.RootItem?.SetUIActive(!0)
    }
    ResetForReuseAt(t)
    {
        this.o1M();
        t = t.GetLGUISpaceCenterAbsolutePosition();
        this.Q1M(t.X, t.Y);
        this.RootItem?.SetUIActive(!0)
    }
    RecycleToPool()
    {
        this.o1M();
        this.RootItem?.SetUIActive(!1)
    }
    async FlyToAsync(t; i = 0)
    {
        var s;
        return t instanceof UE.UIItem ? (s = t.GetLGUISpaceCenterAbsolutePosition(); this.X1M(s.X, s.Y)) : this.X1M(this.j1M + t.Col * this.SaM; this.$1M - t.Row * this.MaM, i)
    }
    async X1M(t, i; s = 0)
    {
        return this.o1M();
        this.RootItem ? ([t, i] = this.Y1M(t, i); this.z1M(this.RootItem.GetAnchorOffsetX(); this.RootItem.GetAnchorOffsetY(), t, i, s)) : Promise.resolve()
    }
    async z1M(t, i, s, e, h)
    {
        h = MatchThreeTrailEffectView.J1M(t, i, s, e) + h;
        return !(h <= 0) && (this.Jna = this.wBf && this.PBf ? this.Z1M(t, i, s, e, h) : this.e_M(t, i, s, e, h); this.Jna) ? (t = new Promise(t => this.O1M = t); this.Jna.OnCompleteCallBack.Bind(this.Eji), t) : (this.K1M(s, e), Promise.resolve())
    }
    e_M(t, i, s, e, h)
    {
        return this.klM ??= (0, puerts_1.toManualReleaseDelegate)(this.ZlM), UE.LTweenBPLibrary.Vector2To(GlobalData_1.GlobalData.World; this.klM, new UE.Vector2D(t, i), new UE.Vector2D(s, e), h / 1e3, 0, 1)
    }
    Z1M(t, i, s, e, h)
    {
        return this.F1M = t;
        this.N1M = i;
        this.V1M = s;
        this.H1M = e;
        this.q1M ??= (0, puerts_1.toManualReleaseDelegate)(this.W1M), UE.LTweenBPLibrary.FloatTo(GlobalData_1.GlobalData.World; this.q1M, 0, 1, h / 1e3, 0, 0)
    }
    Q1M(t, i)
    {
        var [t, i] = this.Y1M(t, i);
        this.K1M(t, i)
    }
    Y1M(t, i)
    {
        var s = this.RootItem;
        e = s.RelativeLocation;
        h = s.GetParentAsUIItem()?.GetLGUISpaceAbsolutePosition();
        r = s.GetPivot();
        return [t - (.5 - r.X) * s.GetWidth() - (h?.X ?? 0) - (e.X - s.GetAnchorOffsetX()), i - (.5 - r.Y) * s.GetHeight() - (h?.Y ?? 0) - (e.Y - s.GetAnchorOffsetY())]
    }
    K1M(t, i)
    {
        this.RootItem?.SetAnchorOffset(new UE.Vector2D(t, i))
    }
    static J1M(t, i, s, e)
    {
        return Math.trunc((Math.abs(s - t) + Math.abs(e - i)) / MatchThreeGameplayDefine_1.TRAIL_SPEED_PX_PER_SEC * 1e3)
    }
    o1M()
    {
        this.Jna?.IsValid() && this.Jna.Kill();
        this.Jna = void 0;
        var t = this.O1M;
        this.O1M = void 0, t?.()
    }
    OnBeforeDestroy()
    {
        this.o1M();
        this.klM && (0, puerts_1.releaseManualReleaseDelegate)(this.ZlM);
        this.q1M && (0, puerts_1.releaseManualReleaseDelegate)(this.W1M);
        this.klM = void 0;
        this.q1M = void 0
    }
}
exports.MatchThreeTrailEffectView = MatchThreeTrailEffectView;
//# sourceMappingURL=MatchThreeTrailEffectView.js.map
