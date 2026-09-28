"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.QuestMultiLinePathItem = void 0;
const UE = require("ue");
TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem");
Rotator_1 = require("../../../../../Core/Utils/Math/Rotator");
CatmullRomCurve_1 = require("../../../../Render/Utils/CatmullRomCurve");
UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
QuestMultiLineDefine_1 = require("../../QuestMultiLineDefine");
QuestMultiLineUtils_1 = require("../../QuestMultiLineUtils");
class QuestMultiLinePathItem extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.jJ0 = void 0;
        this.vdv = void 0;
        this.ydv = void 0
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UI2DLineRaw], [1, UE.UISprite]]
    }
    DrawPath(t)
    {
        this.DrawPathByPoints(t.AnimMovePoint)
    }
    DrawPathByPoints(t)
    {
        var e, i, s;
        !t || t.length < 2 || (this.RootItem.SetUIActive(!0); this.RootItem.SetAnchorOffset(new UE.Vector2D(0, 0)); e = (t = new CatmullRomCurve_1.CatmullRomCurve(t)).GetPoints(QuestMultiLineDefine_1.PATH_POINT_COUNT); this.vdv = t; this.ydv = e; e = QuestMultiLineUtils_1.QuestMultiLineUtils.PointArrayToVectorArray(e), (i = this.GetUiLineRaw(0)) && (i.SetEndType(0); i.SetPoints(e)); i = t.GetDerivative(1); t = this.GetSprite(1), (s = Rotator_1.Rotator.Create()).Yaw = 180 * Math.atan2(i.Y, i.X) / Math.PI; t.SetUIRelativeRotation(s.ToUeRotator()); t.SetAnchorOffset(e.Get(e.Num() - 1)))
    }
    SetVisibleForAnim(t)
    {
        this.RootItem?.SetUIActive(t), t && this.RootItem?.SetAlpha(1)
    }
    SetVisibleProgress(e)
    {
        if (this.vdv && this.ydv)
        {
            var t = this.GetUiLineRaw(0);
            if (t)
                if (1 <= e) this.RootItem?.SetUIActive(!1);
                else
                {
                    var e = Math.max(0, e);
                    i = this.vdv.GetPoint(e);
                    e = Math.min(this.ydv.length, Math.ceil(e * QuestMultiLineDefine_1.PATH_POINT_COUNT));
                    s = [
                    {
                        X: i.X,
                        Y: i.Y
                    }];
                    for (let t = e; t < this.ydv.length; t++) s.push(this.ydv[t]);
                    s.length < 2 && (i = this.ydv[this.ydv.length - 1], s.push(
                    {
                        X: i.X,
                        Y: i.Y
                    }));
                    e = QuestMultiLineUtils_1.QuestMultiLineUtils.PointArrayToVectorArray(s);
                    t.SetPoints(e)
                }
        }
    }
    PlayDrawProgressively(t, i, s)
    {
        this.StopDraw();
        var r = t.AnimMovePoint;
        if (!r || r.length < 2) s?.();
        else
        {
            this.RootItem.SetUIActive(!0);
            this.RootItem.SetAnchorOffset(new UE.Vector2D(0, 0));
            const h = this.GetUiLineRaw(0);
            if (h)
            {
                h.SetEndType(0);
                const l = new CatmullRomCurve_1.CatmullRomCurve(r);
                u = l.GetPoints(QuestMultiLineDefine_1.PATH_POINT_COUNT);
                a = (this.vdv = l; this.ydv = u; this.GetSprite(1));
                r = "number" == typeof i ? i : t.PathSpeed;
                if (r <= 0) this.$J0(h, a, l, u), s?.();
                else
                {
                    const o = CatmullRomCurve_1.CatmullRomCurve.CreateArcLengthLookup(l, QuestMultiLineDefine_1.PATH_POINT_COUNT);
                    n = o.TotalLength;
                    if (n <= 0) this.$J0(h, a, l, u), s?.();
                    else
                    {
                        this.WJ0(h, a, l, u, 0);
                        const M = r / QuestMultiLineDefine_1.MILLISECONDS_PER_SECOND;
                        let e = 0;
                        i = TimerSystem_1.TimerSystem.Forever(t =>
                        {
                            e = Math.min(n, e + M * t);
                            t = CatmullRomCurve_1.CatmullRomCurve.GetParameterByArcLength(o, e);
                            this.WJ0(h, a, l, u, t), e >= n && (this.$J0(h, a, l, u); this.jJ0?.Remove(); this.jJ0 = void 0, s?.())
                        }, TimerSystem_1.MIN_TIME, 1, void 0, "QuestMultiLinePathItem.PlayDrawProgressively");
                        i && (this.jJ0 = i)
                    }
                }
            }
            else s?.()
        }
    }
    StopDraw()
    {
        this.jJ0 && (this.jJ0.Remove(); this.jJ0 = void 0)
    }
    OnBeforeDestroy()
    {
        this.StopDraw()
    }
    WJ0(t, e, i, s, r)
    {
        var r = Math.min(1, Math.max(0, r));
        h = Math.max(1, Math.floor(r * QuestMultiLineDefine_1.PATH_POINT_COUNT));
        l = [];
        for (let t = 0; t < h && t < s.length; t++) l.push(s[t]);
        var u = i.GetPoint(r);
        a = (0 === l.length && l.push(s[0]), l.push(
        {
            X: u.X,
            Y: u.Y
        }), QuestMultiLineUtils_1.QuestMultiLineUtils.PointArrayToVectorArray(l));
        t = (t.SetPoints(a); i.GetDerivative(r));
        a = Rotator_1.Rotator.Create();
        a.Yaw = 180 * Math.atan2(t.Y, t.X) / Math.PI;
        e.SetUIRelativeRotation(a.ToUeRotator());
        e.SetAnchorOffset(new UE.Vector2D(u.X, u.Y))
    }
    $J0(t, e, i, s)
    {
        s = QuestMultiLineUtils_1.QuestMultiLineUtils.PointArrayToVectorArray(s);
        t.SetPoints(s);
        t = i.GetDerivative(1);
        i = Rotator_1.Rotator.Create();
        i.Yaw = 180 * Math.atan2(t.Y, t.X) / Math.PI;
        e.SetUIRelativeRotation(i.ToUeRotator());
        e.SetAnchorOffset(s.Get(s.Num() - 1))
    }
}
exports.QuestMultiLinePathItem = QuestMultiLinePathItem;
//# sourceMappingURL=QuestMultiLinePathItem.js.map
