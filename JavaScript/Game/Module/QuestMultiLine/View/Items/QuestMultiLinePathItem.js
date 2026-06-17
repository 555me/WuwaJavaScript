"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.QuestMultiLinePathItem = void 0;
const UE = require("ue"),
    TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem"),
    Rotator_1 = require("../../../../../Core/Utils/Math/Rotator"),
    CatmullRomCurve_1 = require("../../../../Render/Utils/CatmullRomCurve"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    QuestMultiLineDefine_1 = require("../../QuestMultiLineDefine"),
    QuestMultiLineUtils_1 = require("../../QuestMultiLineUtils");
class QuestMultiLinePathItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.zX0 = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UI2DLineRaw],
            [1, UE.UISprite]
        ]
    }
    DrawPath(e) {
        this.DrawPathByPoints(e.AnimMovePoint)
    }
    DrawPathByPoints(e) {
        var t, i, s;
        !e || e.length < 2 || (this.RootItem.SetUIActive(!0), this.RootItem.SetAnchorOffset(new UE.Vector2D(0,
                0)), t = (e = new CatmullRomCurve_1.CatmullRomCurve(e))
            .GetPoints(QuestMultiLineDefine_1.PATH_POINT_COUNT), t = QuestMultiLineUtils_1
            .QuestMultiLineUtils.PointArrayToVectorArray(t), (i = this.GetUiLineRaw(0)) && (i.SetEndType(0),
                i.SetPoints(t)), i = e.GetDerivative(1), e = this.GetSprite(1), (s = Rotator_1.Rotator
                .Create())
            .Yaw = 180 * Math.atan2(i.Y, i.X) / Math.PI, e.SetUIRelativeRotation(s.ToUeRotator()), e
            .SetAnchorOffset(t.Get(t.Num() - 1)))
    }
    SetVisibleForAnim(e) {
        this.RootItem?.SetUIActive(e)
    }
    PlayDrawProgressively(e, i, s) {
        this.StopDraw();
        var r = e.AnimMovePoint;
        if (!r || r.length < 2) s?.();
        else {
            this.RootItem.SetUIActive(!0), this.RootItem.SetAnchorOffset(new UE.Vector2D(0, 0));
            const u = this.GetUiLineRaw(0);
            if (u) {
                u.SetEndType(0);
                const l = new CatmullRomCurve_1.CatmullRomCurve(r),
                    a = l.GetPoints(QuestMultiLineDefine_1.PATH_POINT_COUNT),
                    o = this.GetSprite(1);
                r = "number" == typeof i ? i : e.PathSpeed;
                if (r <= 0) this.JX0(u, o, l, a), s?.();
                else {
                    const n = CatmullRomCurve_1.CatmullRomCurve.CreateArcLengthLookup(l, QuestMultiLineDefine_1
                            .PATH_POINT_COUNT),
                        h = n.TotalLength;
                    if (h <= 0) this.JX0(u, o, l, a), s?.();
                    else {
                        this.ZX0(u, o, l, a, 0);
                        const _ = r / QuestMultiLineDefine_1.MILLISECONDS_PER_SECOND;
                        let t = 0;
                        i = TimerSystem_1.TimerSystem.Forever(e => {
                                t = Math.min(h, t + _ * e);
                                e = CatmullRomCurve_1.CatmullRomCurve.GetParameterByArcLength(n, t);
                                this.ZX0(u, o, l, a, e), t >= h && (this.JX0(u, o, l, a), this.zX0
                                ?.Remove(), this.zX0 = void 0, s?.())
                            }, TimerSystem_1.MIN_TIME, 1, void 0,
                            "QuestMultiLinePathItem.PlayDrawProgressively");
                        i && (this.zX0 = i)
                    }
                }
            } else s?.()
        }
    }
    StopDraw() {
        this.zX0 && (this.zX0.Remove(), this.zX0 = void 0)
    }
    OnBeforeDestroy() {
        this.StopDraw()
    }
    ZX0(e, t, i, s, r) {
        var r = Math.min(1, Math.max(0, r)),
            u = Math.max(1, Math.floor(r * QuestMultiLineDefine_1.PATH_POINT_COUNT)),
            l = [];
        for (let e = 0; e < u && e < s.length; e++) l.push(s[e]);
        var a = i.GetPoint(r),
            o = (0 === l.length && l.push(s[0]), l.push({
                X: a.X,
                Y: a.Y
            }), QuestMultiLineUtils_1.QuestMultiLineUtils.PointArrayToVectorArray(l)),
            e = (e.SetPoints(o), i.GetDerivative(r)),
            o = Rotator_1.Rotator.Create();
        o.Yaw = 180 * Math.atan2(e.Y, e.X) / Math.PI, t.SetUIRelativeRotation(o.ToUeRotator()), t
            .SetAnchorOffset(new UE.Vector2D(a.X, a.Y))
    }
    JX0(e, t, i, s) {
        s = QuestMultiLineUtils_1.QuestMultiLineUtils.PointArrayToVectorArray(s), e.SetPoints(s), e = i
            .GetDerivative(1), i = Rotator_1.Rotator.Create();
        i.Yaw = 180 * Math.atan2(e.Y, e.X) / Math.PI, t.SetUIRelativeRotation(i.ToUeRotator()), t
            .SetAnchorOffset(s.Get(s.Num() - 1))
    }
}
exports.QuestMultiLinePathItem = QuestMultiLinePathItem;
//# sourceMappingURL=QuestMultiLinePathItem.js.map
