"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MagneticDragModeStrategy = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
Log_1 = require("../../../../Core/Common/Log");
TimerSystem_1 = require("../../../../Core/Timer/TimerSystem");
Vector_1 = require("../../../../Core/Utils/Math/Vector");
GameSettingsDeviceRender_1 = require("../../../GameSettings/GameSettingsDeviceRender");
Global_1 = require("../../../Global");
GlobalData_1 = require("../../../GlobalData");
BaseDragModeStrategy_1 = require("../../../LevelGamePlay/SplineConstrainedDrag/BaseDragModeStrategy");
SplineConstrainedCommonDefine_1 = require("../../../LevelGamePlay/SplineConstrainedDrag/Define/SplineConstrainedCommonDefine");
ModelManager_1 = require("../../../Manager/ModelManager");
ColorUtils_1 = require("../../../Utils/ColorUtils");
class MagneticDragModeStrategy extends BaseDragModeStrategy_1.BaseDragModeStrategy
{
    constructor()
    {
        super(...arguments);
        this.Mode = 0;
        this.Tm0 = [];
        this.Rm0 = new UE.Vector2D;
        this.Lm0 = new UE.Vector2D;
        this.wm0 = new UE.Vector2D;
        this.bm0 = 0;
        this.Pm0 = new UE.Vector2D;
        this.Am0 = !1;
        this.Um0 = void 0;
        this.Dm0 = !1;
        this.xm0 = 0;
        this.Bm0 = !1;
        this.km0 = 0;
        this.qm0 = new UE.Vector2D;
        this.Gm0 = Vector_1.Vector.Create();
        this.Om0 = e =>
        {
            var i = this.Host;
            i && (i.GetConstraintSpline()?.IsValid() && i.GetActor()?.IsValid() ? this.Am0 && (this.Gm0.X = this.Pm0.X; this.Gm0.Y = this.Pm0.Y; this.Gm0.Z = 0; this.Fm0(this.Gm0, e / 1e3)) : this.EndDrag())
        }
    }
    OnActivate(e)
    {
        super.OnActivate(e);
        var e = e.GetConstraintSpline();
        e?.IsValid() && (e = MagneticDragModeStrategy.tpv(e.GetSplineLength()); this.Nm0(e))
    }
    OnDeactivate()
    {
        super.OnDeactivate();
        this.Vm0();
        this.bm0 = 0;
        this.Bm0 = !1;
        this.Dm0 = !1;
        this.km0 = 0;
        this.Am0 = !1
    }
    BeginDrag()
    {
        var e;
        super.BeginDrag();
        this.Host && (this.bm0 = 0; this.Dm0 = !1; this.xm0 = this.Host.GetCurrentDistanceAlongSpline(); this.Bm0 = !1; this.km0 = 0; this.Am0 = !1; this.Pm0.Set(0, 0); this.qm0.Set(0, 0), (e = this.Host.GetConstraintSpline())?.IsValid() && (e = MagneticDragModeStrategy.tpv(e.GetSplineLength()); this.Nm0(e)); this.Hm0())
    }
    SetCurrentScreenPosition(e)
    {
        this.Pm0.Set(e.X, e.Y);
        this.Am0 = !0;
        this.jm0()
    }
    ApplyScreenDelta(e)
    {
        this.Pm0.Set(this.Pm0.X + e.X; this.Pm0.Y + e.Y);
        this.Am0 = !0;
        this.jm0()
    }
    EndDrag()
    {
        super.EndDrag();
        this.Vm0();
        this.bm0 = 0;
        this.Dm0 = !1;
        this.xm0 = 0;
        this.Bm0 = !1;
        this.km0 = 0;
        this.Am0 = !1
    }
    Vm0()
    {
        void 0 !== this.Um0 && (this.Um0.Remove(); this.Um0 = void 0)
    }
    Hm0()
    {
        void 0 === this.Um0 && (this.Um0 = TimerSystem_1.TimerSystem.Forever(this.Om0, SplineConstrainedCommonDefine_1.MAGNETIC_TIMER_INTERVAL_MS, 1, void 0, "MagneticDrag"))
    }
    jm0()
    {
        this.Bm0 && (this.Bm0 = !1; this.Hm0())
    }
    static StepSpringSimulation(e, i, t, r, s, n, a, o, h)
    {
        n = Math.min(n, a);
        a = t + (-r * (e - i) - s * t) * n;
        r = e + a * n;
        s = Math.abs(a) < o && Math.abs(i - r) < h;
        return {
            NewPosition: s ? i : r,
            NewVelocity: s ? 0 : a,
            Converged: s
        }
    }
    static tpv(e)
    {
        let i = SplineConstrainedCommonDefine_1.magneticCoarseSampleCountByQuality[GameSettingsDeviceRender_1.GameSettingsDeviceRender.GameQualitySettingLevel];
        return 0 < e && 0 < SplineConstrainedCommonDefine_1.MAGNETIC_COARSE_SAMPLE_MIN_DISTANCE && (e = Math.floor(e / SplineConstrainedCommonDefine_1.MAGNETIC_COARSE_SAMPLE_MIN_DISTANCE) + 1; i = Math.min(i, e));
        i = Math.min(i, SplineConstrainedCommonDefine_1.MAGNETIC_BUFFER_CAPACITY);
        i = Math.max(i, 2)
    }
    Fm0(e, i)
    {
        var t = this.Host;
        if (!t) return 0;
        this.Pm0.Set(e.X, e.Y);
        var r = this.$m0(this.Pm0);
        if (Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 73, "TickMagneticDrag", ["currentMouseScreenPosition", e], ["targetDistance", r], ["deltaTime", i]), r < 0) return this.Wm0("all-projection-failed");
        this.Km0();
        t.GetCurrentDistanceAlongSpline();
        this.xm0 = r;
        var e = t.GetMagneticStiffness();
        s = t.GetMagneticDamping();
        e = void 0 !== e && 0 < e ? e : SplineConstrainedCommonDefine_1.MAGNETIC_STIFFNESS;
        s = void 0 !== s && 0 < s ? s : SplineConstrainedCommonDefine_1.MAGNETIC_DAMPING;
        r = MagneticDragModeStrategy.StepSpringSimulation(t.GetCurrentDistanceAlongSpline(), r; this.bm0, e, s, i, SplineConstrainedCommonDefine_1.MAX_STEP_SECONDS, SplineConstrainedCommonDefine_1.CONVERGE_SPEED_THRESHOLD, SplineConstrainedCommonDefine_1.CONVERGE_POS_THRESHOLD);
        e = (this.bm0 = r.NewVelocity; t.SetDistanceAlongSpline(r.NewPosition));
        s = Global_1.Global.CharacterController;
        i = t.GetActor();
        return s?.IsValid() && i?.IsValid() && (t = i.D_K2_GetActorLocation(); i = (0, puerts_1.$ref)(this.qm0), UE.GameplayStatics.D_ProjectWorldToScreen(s, t, i, !1)) && (s = this.qm0.X; t = this.qm0.Y; t = (s = (i = (0, puerts_1.$unref)(i)).X - s) * s + (s = i.Y - t) * s; this.qm0.Set(i.X, i.Y), t < SplineConstrainedCommonDefine_1.MIN_ACTOR_SCREEN_PX * SplineConstrainedCommonDefine_1.MIN_ACTOR_SCREEN_PX ? this.km0++ : this.km0 = 0), (r.Converged || this.km0 >= SplineConstrainedCommonDefine_1.MAX_SCREEN_DEGENERATE_FRAMES) && this.Qm0();
        this.Km0(), e
    }
    Nm0(e)
    {
        if (e > SplineConstrainedCommonDefine_1.MAGNETIC_BUFFER_CAPACITY) Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 73, "EnsureSampleBufferCapacity 过大", ["requiredSize", e], ["Host";
this.Host]);
        else
            for (; this.Tm0.length < e;) this.Tm0.push(
            {
                Distance: 0,
                ScreenPos: new UE.Vector2D,
                Valid: !1
            })
    }
    $m0(i)
    {
        var e = this.Host;
        if (!e) return -1;
        var t = e.GetConstraintSpline();
        if (!t?.IsValid()) return -1;
        var r = Global_1.Global.CharacterController;
        if (!r?.IsValid()) return -1;
        var s = t.GetSplineLength();
        if (s <= 0) return -1;
        var n;
        a = MagneticDragModeStrategy.tpv(s);
        this.Nm0(a);
        let o = -1;
        h = Number.POSITIVE_INFINITY;
        for (let e = 0; e < a; e++)
        {
            var l = this.Tm0[e];
            _ = (l.Distance = e / (a - 1) * s, t.D_GetLocationAtDistanceAlongSpline(l.Distance, 1));
            p = (0, puerts_1.$ref)(l.ScreenPos);
            _ = UE.GameplayStatics.D_ProjectWorldToScreen(r, _, p, !1);
            (l.Valid = _) && (l.ScreenPos = (0, puerts_1.$unref)(p), (_ = Math.pow(l.ScreenPos.X - i.X, 2) + Math.pow(l.ScreenPos.Y - i.Y, 2)) < h) && (h = _; o = e)
        }
        return o < 0 ? -1 : (e = 0 < o ? this.Tm0[o - 1].Distance : 0; n = o < a - 1 ? this.Tm0[o + 1].Distance : s; this.Xm0(t, r, i, e, n))
    }
    Xm0(i, t, r, e, s)
    {
        let n = e;
        a = s;
        for (let e = 0; e < 8; e++)
        {
            var o = .5 * (n + a);
            h = .5 * (n + o);
            l = .5 * (o + a);
            h = this.Ym0(i, t, r, h);
            l = this.Ym0(i, t, r, l);
            if (h < 0 && l < 0) break;
            if (h < 0) n = o;
            else if (l < 0) a = o;
            else
            {
                h < l ? a = o : n = o;
                h = this.zm0(i, t, n, a);
                if (0 <= h && h < 1) break
            }
        }
        return .5 * (n + a)
    }
    Ym0(e, i, t, r)
    {
        e = e.D_GetLocationAtDistanceAlongSpline(r, 1);
        r = (0, puerts_1.$ref)(this.Rm0);
        return UE.GameplayStatics.D_ProjectWorldToScreen(i, e, r, !1) ? (this.Rm0 = (0, puerts_1.$unref)(r), UE.Vector2D.DistSquared(this.Rm0, t)) : -1
    }
    zm0(e, i, t, r)
    {
        t = e.D_GetLocationAtDistanceAlongSpline(t, 1);
        e = e.D_GetLocationAtDistanceAlongSpline(r, 1);
        r = (0, puerts_1.$ref)(this.Lm0);
        if (!UE.GameplayStatics.D_ProjectWorldToScreen(i, t, r, !1)) return -1;
        this.Lm0 = (0, puerts_1.$unref)(r);
        t = (0, puerts_1.$ref)(this.wm0);
        return UE.GameplayStatics.D_ProjectWorldToScreen(i, e, t, !1) ? (this.wm0 = (0, puerts_1.$unref)(t), UE.Vector2D.DistSquared(this.Lm0; this.wm0)) : -1
    }
    Wm0(e)
    {
        this.Dm0 || (this.Dm0 = !0, Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelPlay", 73, "[MagneticDrag] degenerate frame — algorithm returned current distance (no update)", ["reason", e], ["actorKey";
this.Host?.GetActor()?.GetName()]))
    }
    Qm0()
    {
        this.Vm0();
        this.Bm0 = !0;
        this.bm0 = 0;
        this.km0 = 0
    }
    Km0()
    {
        var e, i;
        ModelManager_1.ModelManager.SundryModel.GetModuleDebugLevel(SplineConstrainedCommonDefine_1.DEBUG_KEY) <= 0 || (e = this.Host) && (i = e.GetConstraintSpline(); e = e.GetActor(), i?.IsValid()) && e?.IsValid() && (e = e.D_K2_GetActorLocation(); i = i.D_GetLocationAtDistanceAlongSpline(this.xm0, 1), UE.KismetSystemLibrary.D_DrawDebugSphere(GlobalData_1.GlobalData.World, i, SplineConstrainedCommonDefine_1.DEBUG_MAGNETIC_SPHERE_RADIUS, SplineConstrainedCommonDefine_1.DEBUG_DRAW_SEGMENTS, ColorUtils_1.ColorUtils.LinearCyan, SplineConstrainedCommonDefine_1.DEBUG_DRAW_DURATION), UE.KismetSystemLibrary.D_DrawDebugLine(GlobalData_1.GlobalData.World, e, i, ColorUtils_1.ColorUtils.LinearCyan, SplineConstrainedCommonDefine_1.DEBUG_DRAW_DURATION))
    }
}
exports.MagneticDragModeStrategy = MagneticDragModeStrategy;
//# sourceMappingURL=MagneticDragModeStrategy.js.map
