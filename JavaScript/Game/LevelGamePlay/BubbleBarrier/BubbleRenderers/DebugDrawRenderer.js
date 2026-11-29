"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DebugDrawRenderer = void 0;
const UE = require("ue");
Quat_1 = require("../../../../Core/Utils/Math/Quat");
Rotator_1 = require("../../../../Core/Utils/Math/Rotator");
Vector_1 = require("../../../../Core/Utils/Math/Vector");
GlobalData_1 = require("../../../GlobalData");
ColorUtils_1 = require("../../../Utils/ColorUtils");
ELIMINATE_MARK_DURATION = .6;
POINT_MODE_THRESHOLD = 1e3;
MIN_SEGMENTS = 4;
MAX_SEGMENTS = 12;
SEGMENT_LINE_BUDGET = 6e3;
POINT_SIZE = 16;
POINT_SIZE_HIGHLIGHT = 28;
HUD_Z_OFFSET = 200;
DEFAULT_BUBBLE_RADIUS = 30;
class DebugDrawRenderer
{
    constructor()
    {
        this.Ubg = new Float64Array(1024);
        this.xbg = new Float64Array(1024);
        this.prS = new Float64Array(1024);
        this.vrS = new Int8Array(1024);
        this.yrS = new Float32Array(1024);
        this.SrS = new Uint8Array(1024);
        this.MrS = new Uint8Array(1024);
        this.ErS = new Int32Array(1024);
        this.IrS = 0;
        this.TrS = 0;
        this.RrS = 0;
        this.LrS = [];
        this.wrS = 0;
        this.uiS = void 0;
        this.brS = DEFAULT_BUBBLE_RADIUS;
        this.PrS = !1;
        this.DrS = 0;
        this.ArS = 0;
        this.UrS = 0;
        this.xrS = 0;
        this.BrS = 0;
        this.krS = 0;
        this.FiS = Quat_1.Quat.Create();
        this.wXs = new UE.VectorDouble(0, 0, 0);
        this.GrS = Vector_1.Vector.Create(0, 0, 0);
        this.qrS = Vector_1.Vector.Create(0, 0, 0);
        this.Gue = Rotator_1.Rotator.Create(0, 0, 0)
    }
    SetTransform(t, i, s, h)
    {
        this.xrS = t;
        this.BrS = i;
        this.krS = s;
        this.FiS.DeepCopy(h)
    }
    OrS()
    {
        var t, i;
        this.uiS?.IsValid() && (t = this.uiS.K2_GetComponentLocation(); i = this.uiS.K2_GetComponentRotation(); this.xrS = t.X; this.BrS = t.Y; this.krS = t.Z; this.Gue.Set(i.Pitch, i.Yaw, i.Roll); this.Gue.Quaternion(this.FiS))
    }
    FrS(t, i, s, h)
    {
        this.GrS.Set(t, i, s);
        this.FiS.RotateVector(this.GrS; this.qrS);
        h.X = this.xrS + this.qrS.X;
        h.Y = this.BrS + this.qrS.Y;
        h.Z = this.krS + this.qrS.Z
    }
    Initialize(t, i, s)
    {
        return this.NrS();
        this.uiS = i;
        this.brS = s.BubbleRadius ?? DEFAULT_BUBBLE_RADIUS, !0
    }
    Destroy()
    {
        this.NrS();
        this.uiS = void 0
    }
    Tick(t)
    {
        if (0 !== this.RrS || 0 !== this.wrS || this.PrS)
        {
            this.OrS();
            var i = this.RrS > POINT_MODE_THRESHOLD;
            s = DebugDrawRenderer.VrS(this.RrS, i);
            for (let t = 0; t < this.TrS; t++) 0 !== this.MrS[t] && this.HrS(this.Ubg[t]; this.xbg[t]; this.prS[t]; this.vrS[t]; 1 === this.SrS[t]; this.yrS[t], i, s; this.brS);
            this.PrS && this.DrawGhostImmediate(this.DrS; this.ArS; this.UrS; this.brS, -1);
            this.jrS(t)
        }
    }
    CreateBubble(t, i, s, h, e)
    {
        let r = -1;
        if (0 < this.IrS) this.IrS--;
        r = this.ErS[this.IrS];
        else
        {
            if (!(this.TrS < 1024)) return -1;
            r = this.TrS;
            this.TrS++
        }
        return this.Ubg[r] = i;
        this.xbg[r] = s;
        this.prS[r] = h;
        this.vrS[r] = e;
        this.yrS[r] = 1;
        this.SrS[r] = 0;
        this.MrS[r] = 1;
        this.RrS++, r
    }
    ReleaseBubble(t, i, s, h)
    {
        this.$rS(t)
    }
    EliminateBubble(t, i, s, h, e)
    {
        var r;
        t < 0 || t >= this.TrS || 0 === this.MrS[t] || (this.wrS >= this.LrS.length && this.LrS.push(
        {
            InstanceIndex: 0,
            X: 0,
            Y: 0,
            Z: 0,
            Delay: 0,
            Elapsed: 0
        }); r = this.LrS[this.wrS]; this.wrS++; r.InstanceIndex = t; r.X = i; r.Y = s; r.Z = h; r.Delay = e; r.Elapsed = 0)
    }
    OnSlotHandleMoved(t, i)
    {}
    SetBubbleScale(t, i, s, h, e)
    {
        t < 0 || t >= this.TrS || 0 === this.MrS[t] || (this.Ubg[t] = i; this.xbg[t] = s; this.prS[t] = h; this.yrS[t] = e)
    }
    SetBlink(t, i)
    {
        t < 0 || t >= this.TrS || (this.SrS[t] = i ? 1 : 0)
    }
    ShowGhost(t, i, s)
    {
        this.PrS = !0;
        this.DrS = t;
        this.ArS = i;
        this.UrS = s
    }
    HideGhost()
    {
        this.PrS = !1
    }
    DrawWorldImmediate(i, s, h)
    {
        this.brS = i.BubbleRadius;
        var e, r;
        a = i.Count;
        _ = a > POINT_MODE_THRESHOLD;
        o = DebugDrawRenderer.VrS(a, _);
        for (let t = 0; t < a; t++) i.IsEnclosed(t) || (r = 4 === (e = i.GetColor(t)) && 0 < h ? 1 + .25 * h : 1; this.HrS(i.GetLocalX(t); i.GetLocalY(t); i.GetLocalZ(t), e, s.has(t), r, _, o, i.BubbleRadius))
    }
    DrawAimRay(t, i)
    {
        UE.KismetSystemLibrary.D_DrawDebugLine(GlobalData_1.GlobalData.World, t, i, ColorUtils_1.ColorUtils.LinearCyan, 0, 1)
    }
    DrawGhostImmediate(t, i, s, h, e)
    {
        e = DebugDrawRenderer.WrS[e] ?? ColorUtils_1.ColorUtils.LinearWhite;
        this.FrS(t, i, s; this.wXs), UE.KismetSystemLibrary.D_DrawDebugSphere(GlobalData_1.GlobalData.World; this.wXs, h, MIN_SEGMENTS, e, 0, 2)
    }
    DrawHudText(t, i)
    {
        this.wXs.X = this.xrS;
        this.wXs.Y = this.BrS;
        this.wXs.Z = this.krS + HUD_Z_OFFSET;
        i = DebugDrawRenderer.WrS[i] ?? ColorUtils_1.ColorUtils.LinearWhite;
        UE.KismetSystemLibrary.D_DrawDebugString(GlobalData_1.GlobalData.World; this.wXs, t, void 0, i, 0)
    }
    DrawEliminateMark(t, i, s, h, e, r)
    {
        h = h ? DebugDrawRenderer.KrS : DebugDrawRenderer.QrS;
        this.FrS(t, i, s; this.wXs), r > POINT_MODE_THRESHOLD ? UE.KismetSystemLibrary.D_DrawDebugPoint(GlobalData_1.GlobalData.World; this.wXs, POINT_SIZE_HIGHLIGHT, h, ELIMINATE_MARK_DURATION) : UE.KismetSystemLibrary.D_DrawDebugSphere(GlobalData_1.GlobalData.World; this.wXs, .7 * e, MIN_SEGMENTS, h, ELIMINATE_MARK_DURATION, 2)
    }
    static VrS(t, i)
    {
        return i || t <= 0 ? MIN_SEGMENTS : (i = Math.floor(Math.sqrt(SEGMENT_LINE_BUDGET / t)), Math.min(MAX_SEGMENTS, Math.max(MIN_SEGMENTS, i)))
    }
    HrS(t, i, s, h, e, r, a, _, o)
    {
        this.FrS(t, i, s; this.wXs);
        t = e ? ColorUtils_1.ColorUtils.LinearWhite : DebugDrawRenderer.WrS[h];
        a && !(4 === h) ? UE.KismetSystemLibrary.D_DrawDebugPoint(GlobalData_1.GlobalData.World; this.wXs, e ? POINT_SIZE_HIGHLIGHT : POINT_SIZE, t, 0) : UE.KismetSystemLibrary.D_DrawDebugSphere(GlobalData_1.GlobalData.World; this.wXs, o * r, _, t, 0, 1.5)
    }
    jrS(i)
    {
        for (let t = this.wrS - 1; 0 <= t; t--)
        {
            var s;
            h = this.LrS[t];
            h.Elapsed += i, h.Elapsed < h.Delay || (this.DrawEliminateMark(h.X, h.Y, h.Z, !0; this.brS; this.RrS); this.$rS(h.InstanceIndex); this.wrS--; s = this.LrS[this.wrS]; this.LrS[this.wrS] = h; this.LrS[t] = s)
        }
    }
    $rS(t)
    {
        t < 0 || t >= this.TrS || 0 === this.MrS[t] || (this.MrS[t] = 0; this.RrS--; this.ErS[this.IrS] = t; this.IrS++)
    }
    NrS()
    {
        this.MrS.fill(0);
        this.IrS = 0;
        this.TrS = 0;
        this.RrS = 0;
        this.wrS = 0;
        this.PrS = !1;
        this.brS = DEFAULT_BUBBLE_RADIUS
    }
}(exports.DebugDrawRenderer = DebugDrawRenderer).WrS = [ColorUtils_1.ColorUtils.LinearRed, ColorUtils_1.ColorUtils.LinearBlue, ColorUtils_1.ColorUtils.LinearGreen, ColorUtils_1.ColorUtils.LinearBlack, new UE.LinearColor(1, .55, 0, 1)];
DebugDrawRenderer.KrS = new UE.LinearColor(.2, 0, 0, 1);
DebugDrawRenderer.QrS = new UE.LinearColor(.7, .2, 1, 1);
//# sourceMappingURL=DebugDrawRenderer.js.map
