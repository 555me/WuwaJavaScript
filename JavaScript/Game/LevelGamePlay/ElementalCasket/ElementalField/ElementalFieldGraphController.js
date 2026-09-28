"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ElementalFieldGraphController = void 0;
const UE = require("ue");
ControllerBase_1 = require("../../../../Core/Framework/ControllerBase");
Vector_1 = require("../../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../../Core/Utils/MathUtils");
GlobalData_1 = require("../../../GlobalData");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
SceneItemGraphDefine_1 = require("../../../NewWorld/SceneItem/Common/Define/SceneItemGraphDefine");
ElementalCasketDefine_1 = require("../ElementalCasketDefine");
class ElementalFieldGraphController extends ControllerBase_1.ControllerBase
{
    static tNy()
    {
        return ModelManager_1.ModelManager.SundryModel?.GetModuleDebugLevel(ElementalCasketDefine_1.ELEMENTAL_FIELD_GRAPH_DEBUG_KEY) ?? 0
    }
    static SelectWanderPoint(e, r, t, a)
    {
        t = ControllerHolder_1.ControllerHolder.SceneItemGraphController.CollectCandidates(e, r, t);
        if (0 !== t.length)
        {
            var n = this.tNy();
            i = 4 <= n;
            l = [];
            for (const _ of t)
            {
                var o = e.GetNodeLocation(_);
                o && (this.IsNodeInfluenced(e, _, a) ? i && this.iNy(n, o, SceneItemGraphDefine_1.selectInvalidColor, _ + " NodeInfluenced", 2) : ControllerHolder_1.ControllerHolder.ElementalFieldVolumeController.IsSegmentInAnyField(r, o, a) ? i && this.iNy(n, o, SceneItemGraphDefine_1.selectInvalidColor, _ + " PathInfluenced", 2) : (i && this.iNy(n, o, SceneItemGraphDefine_1.selectValidColor, _ + " Valid", 2), l.push(_)))
            }
            if (0 !== l.length)
            {
                var t = l[Math.min(Math.floor(MathUtils_1.MathUtils.GetRandomRange(0, l.length)), l.length - 1)];
                c = e.GetNodeLocation(t);
                if (c) return i && this.rNy(n, r, c, t),
                {
                    NodeId: t,
                    Location: c
                }
            }
        }
    }
    static SelectFleePoint(n, i, l, o, c)
    {
        o = ControllerHolder_1.ControllerHolder.SceneItemGraphController.CollectCandidates(n, i, o);
        if (0 !== o.length)
        {
            var _ = this.tNy();
            h = 4 <= _;
            s = this.oNy;
            i.Subtraction(l, s), s.Normalize(), h && (l = this.nNy, s.Multiply(SceneItemGraphDefine_1.DEBUG_DRAW_SELECT_AWAY_DIR_LENGTH, l), l.Addition(i, l); this.sNy(i, l, SceneItemGraphDefine_1.selectAwayDirColor));
            let e = void 0;
            r = -Number.MAX_VALUE;
            t = void 0;
            a = -Number.MAX_VALUE;
            for (const m of o)
            {
                var d, f;
                D = n.GetNodeLocation(m);
                D && (d = this.aNy, D.Subtraction(i, d), d.Normalize()) && ((d = d.DotProduct(s)) > r && (r = d; e = m), !(f = this.IsNodeInfluenced(n, m, c) || ControllerHolder_1.ControllerHolder.ElementalFieldVolumeController.IsSegmentInAnyField(i, D, c)) && d > a && (a = d; t = m), h) && this.iNy(_, D, f ? SceneItemGraphDefine_1.selectInvalidColor : SceneItemGraphDefine_1.selectValidColor, m + " Score " + d.toFixed(2) + (f ? " Influenced" : ""), 3)
            }
            l = t ?? e;
            if (void 0 !== l)
            {
                o = n.GetNodeLocation(l);
                if (o) return h && this.rNy(_, i, o, l),
                {
                    NodeId: l,
                    Location: o
                }
            }
        }
    }
    static IsNodeInfluenced(e, r, t)
    {
        e = e.GetNodeLocation(r);
        return !!e && ControllerHolder_1.ControllerHolder.ElementalFieldVolumeController.IsLocationInAnyField(e, t)
    }
    static iNy(e, r, t, a; n = 1)
    {
        var i = GlobalData_1.GlobalData.World;
        i && (UE.KismetSystemLibrary.D_DrawDebugSphere(i, r.ToUeVector(), SceneItemGraphDefine_1.DEBUG_DRAW_SELECT_NODE_RADIUS, SceneItemGraphDefine_1.DEBUG_DRAW_NODE_SEGMENTS, t, SceneItemGraphDefine_1.DEBUG_DRAW_SELECT_DURATION, SceneItemGraphDefine_1.DEBUG_DRAW_LINE_THICKNESS), 6 <= e) && 0 < a.length && (e = new UE.VectorDouble(r.X, r.Y, r.Z + SceneItemGraphDefine_1.DEBUG_DRAW_SELECT_TEXT_Z_OFFSET * n), UE.KismetSystemLibrary.D_DrawDebugString(i, e, a, void 0, t, SceneItemGraphDefine_1.DEBUG_DRAW_SELECT_DURATION))
    }
    static rNy(e, r, t, a)
    {
        this.iNy(e, t, SceneItemGraphDefine_1.selectPickedColor, "Picked " + a, 2);
        this.sNy(r, t, SceneItemGraphDefine_1.selectPickedColor)
    }
    static sNy(e, r, t)
    {
        var a = GlobalData_1.GlobalData.World;
        a && UE.KismetSystemLibrary.D_DrawDebugArrow(a, e.ToUeVector(), r.ToUeVector(), SceneItemGraphDefine_1.DEBUG_DRAW_SELECT_ARROW_SIZE, t, SceneItemGraphDefine_1.DEBUG_DRAW_SELECT_DURATION, SceneItemGraphDefine_1.DEBUG_DRAW_LINE_THICKNESS)
    }
}(exports.ElementalFieldGraphController = ElementalFieldGraphController).aNy = Vector_1.Vector.Create();
ElementalFieldGraphController.oNy = Vector_1.Vector.Create();
ElementalFieldGraphController.nNy = Vector_1.Vector.Create();
//# sourceMappingURL=ElementalFieldGraphController.js.map
