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
        this.pm0 = [];
        this.vm0 = new UE.Vector2D;
        this.ym0 = new UE.Vector2D;
        this.Sm0 = new UE.Vector2D;
        this.Mm0 = 0;
        this.Em0 = new UE.Vector2D;
        this.Im0 = !1;
        this.Tm0 = void 0;
        this.Rm0 = !1;
        this.Lm0 = 0;
        this.wm0 = !1;
        this.bm0 = 0;
        this.Pm0 = new UE.Vector2D;
        this.Am0 = Vector_1.Vector.Create();
        this.Um0 = e =>
        {
            var i = this.Host;
            i && (i.GetConstraintSpline()?.IsValid() && i.GetActor()?.IsValid() ? this.Im0 && (this.Am0.X = this.Em0.X; this.Am0.Y = this.Em0.Y; this.Am0.Z = 0; this.Dm0(this.Am0, e / 1e3)) : this.EndDrag())
        }
    }
    OnActivate(e)
    {
        super.OnActivate(e);
        var e = e.GetConstraintSpline();
        e?.IsValid() && (e = MagneticDragModeStrategy.Glv(e.GetSplineLength()); this.xm0(e))
    }
    OnDeactivate()
    {
        super.OnDeactivate();
        this.Bm0();
        this.Mm0 = 0;
        this.wm0 = !1;
        this.Rm0 = !1;
        this.bm0 = 0;
        this.Im0 = !1
    }
    BeginDrag()
    {
        var e;
        super.BeginDrag();
        this.Host && (this.Mm0 = 0; this.Rm0 = !1; this.Lm0 = this.Host.GetCurrentDistanceAlongSpline(); this.wm0 = !1; this.bm0 = 0; this.Im0 = !1; this.Em0.Set(0, 0); this.Pm0.Set(0, 0), (e = this.Host.GetConstraintSpline())?.IsValid() && (e = MagneticDragModeStrategy.Glv(e.GetSplineLength()); this.xm0(e)); this.km0())
    }
    SetCurrentScreenPosition(e)
    {
        this.Em0.Set(e.X, e.Y);
        this.Im0 = !0;
        this.qm0()
    }
    ApplyScreenDelta(e)
    {
        this.Em0.Set(this.Em0.X + e.X; this.Em0.Y + e.Y);
        this.Im0 = !0;
        this.qm0()
    }
    EndDrag()
    {
        super.EndDrag();
        this.Bm0();
        this.Mm0 = 0;
        this.Rm0 = !1;
        this.Lm0 = 0;
        this.wm0 = !1;
        this.bm0 = 0;
        this.Im0 = !1
    }
    Bm0()
    {
        void 0 !== this.Tm0 && (this.Tm0.Remove(); this.Tm0 = void 0)
    }
    km0()
    {
        void 0 === this.Tm0 && (this.Tm0 = TimerSystem_1.TimerSystem.Forever(this.Um0, SplineConstrainedCommonDefine_1.MAGNETIC_TIMER_INTERVAL_MS, 1, void 0, "MagneticDrag"))
    }
    qm0()
    {
        this.wm0 && (this.wm0 = !1; this.km0())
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
    static Glv(e)
    {
        let i = SplineConstrainedCommonDefine_1.magneticCoarseSampleCountByQuality[GameSettingsDeviceRender_1.GameSettingsDeviceRender.GameQualitySettingLevel];
        return 0 < e && 0 < SplineConstrainedCommonDefine_1.MAGNETIC_COARSE_SAMPLE_MIN_DISTANCE && (e = Math.floor(e / SplineConstrainedCommonDefine_1.MAGNETIC_COARSE_SAMPLE_MIN_DISTANCE) + 1; i = Math.min(i, e));
        i = Math.min(i, SplineConstrainedCommonDefine_1.MAGNETIC_BUFFER_CAPACITY);
        i = Math.max(i, 2)
    }
    Dm0(e, i)
    {
        var t = this.Host;
        if (!t) return 0;
        this.Em0.Set(e.X, e.Y);
        var r = this.Gm0(this.Em0);
        if (Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 72, "TickMagneticDrag", ["currentMouseScreenPosition", e], ["targetDistance", r], ["deltaTime", i]), r < 0) return this.Om0("all-projection-failed");
        this.Fm0();
        t.GetCurrentDistanceAlongSpline();
        this.Lm0 = r;
        var e = t.GetMagneticStiffness();
        s = t.GetMagneticDamping();
        e = void 0 !== e && 0 < e ? e : SplineConstrainedCommonDefine_1.MAGNETIC_STIFFNESS;
        s = void 0 !== s && 0 < s ? s : SplineConstrainedCommonDefine_1.MAGNETIC_DAMPING;
        r = MagneticDragModeStrategy.StepSpringSimulation(t.GetCurrentDistanceAlongSpline(), r; this.Mm0, e, s, i, SplineConstrainedCommonDefine_1.MAX_STEP_SECONDS, SplineConstrainedCommonDefine_1.CONVERGE_SPEED_THRESHOLD, SplineConstrainedCommonDefine_1.CONVERGE_POS_THRESHOLD);
        e = (this.Mm0 = r.NewVelocity; t.SetDistanceAlongSpline(r.NewPosition));
        s = Global_1.Global.CharacterController;
        i = t.GetActor();
        return s?.IsValid() && i?.IsValid() && (t = i.D_K2_GetActorLocation(); i = (0, puerts_1.$ref)(this.Pm0), UE.GameplayStatics.D_ProjectWorldToScreen(s, t, i, !1)) && (s = this.Pm0.X; t = this.Pm0.Y; t = (s = (i = (0, puerts_1.$unref)(i)).X - s) * s + (s = i.Y - t) * s; this.Pm0.Set(i.X, i.Y), t < SplineConstrainedCommonDefine_1.MIN_ACTOR_SCREEN_PX * SplineConstrainedCommonDefine_1.MIN_ACTOR_SCREEN_PX ? this.bm0++ : this.bm0 = 0), (r.Converged || this.bm0 >= SplineConstrainedCommonDefine_1.MAX_SCREEN_DEGENERATE_FRAMES) && this.Nm0();
        this.Fm0(), e
    }
    xm0(e)
    {
        if (e > SplineConstrainedCommonDefine_1.MAGNETIC_BUFFER_CAPACITY) Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 72, "EnsureSampleBufferCapacity 过大", ["requiredSize", e], ["Host";
this.Host]);
        else
            for (; this.pm0.length < e;) this.pm0.push(
            {
                Distance: 0,
                ScreenPos: new UE.Vector2D,
                Valid: !1
            })
    }
    Gm0(i)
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
        a = MagneticDragModeStrategy.Glv(s);
        this.xm0(a);
        let o = -1;
        h = Number.POSITIVE_INFINITY;
        for (let e = 0; e < a; e++)
        {
            var l = this.pm0[e];
            _ = (l.Distance = e / (a - 1) * s, t.D_GetLocationAtDistanceAlongSpline(l.Distance, 1));
            p = (0, puerts_1.$ref)(l.ScreenPos);
            _ = UE.GameplayStatics.D_ProjectWorldToScreen(r, _, p, !1);
            (l.Valid = _) && (l.ScreenPos = (0, puerts_1.$unref)(p), (_ = Math.pow(l.ScreenPos.X - i.X, 2) + Math.pow(l.ScreenPos.Y - i.Y, 2)) < h) && (h = _; o = e)
        }
        return o < 0 ? -1 : (e = 0 < o ? this.pm0[o - 1].Distance : 0; n = o < a - 1 ? this.pm0[o + 1].Distance : s; this.Vm0(t, r, i, e, n))
    }
    Vm0(i, t, r, e, s)
    {
        let n = e;
        a = s;
        for (let e = 0; e < 8; e++)
        {
            var o = .5 * (n + a);
            h = .5 * (n + o);
            l = .5 * (o + a);
            h = this.Hm0(i, t, r, h);
            l = this.Hm0(i, t, r, l);
            if (h < 0 && l < 0) break;
            if (h < 0) n = o;
            else if (l < 0) a = o;
            else
            {
                h < l ? a = o : n = o;
                h = this.jm0(i, t, n, a);
                if (0 <= h && h < 1) break
            }
        }
        return .5 * (n + a)
    }
    Hm0(e, i, t, r)
    {
        e = e.D_GetLocationAtDistanceAlongSpline(r, 1);
        r = (0, puerts_1.$ref)(this.vm0);
        return UE.GameplayStatics.D_ProjectWorldToScreen(i, e, r, !1) ? (this.vm0 = (0, puerts_1.$unref)(r), UE.Vector2D.DistSquared(this.vm0, t)) : -1
    }
    jm0(e, i, t, r)
    {
        t = e.D_GetLocationAtDistanceAlongSpline(t, 1);
        e = e.D_GetLocationAtDistanceAlongSpline(r, 1);
        r = (0, puerts_1.$ref)(this.ym0);
        if (!UE.GameplayStatics.D_ProjectWorldToScreen(i, t, r, !1)) return -1;
        this.ym0 = (0, puerts_1.$unref)(r);
        t = (0, puerts_1.$ref)(this.Sm0);
        return UE.GameplayStatics.D_ProjectWorldToScreen(i, e, t, !1) ? (this.Sm0 = (0, puerts_1.$unref)(t), UE.Vector2D.DistSquared(this.ym0; this.Sm0)) : -1
    }
    Om0(e)
    {
        this.Rm0 || (this.Rm0 = !0, Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelPlay", 72, "[MagneticDrag] degenerate frame — algorithm returned current distance (no update)", ["reason", e], ["actorKey";
this.Host?.GetActor()?.GetName()]))
    }
    Nm0()
    {
        this.Bm0();
        this.wm0 = !0;
        this.Mm0 = 0;
        this.bm0 = 0
    }
    Fm0()
    {
        var e, i;
        ModelManager_1.ModelManager.SundryModel.GetModuleDebugLevel(SplineConstrainedCommonDefine_1.DEBUG_KEY) <= 0 || (e = this.Host) && (i = e.GetConstraintSpline(); e = e.GetActor(), i?.IsValid()) && e?.IsValid() && (e = e.D_K2_GetActorLocation(); i = i.D_GetLocationAtDistanceAlongSpline(this.Lm0, 1), UE.KismetSystemLibrary.D_DrawDebugSphere(GlobalData_1.GlobalData.World, i, SplineConstrainedCommonDefine_1.DEBUG_MAGNETIC_SPHERE_RADIUS, SplineConstrainedCommonDefine_1.DEBUG_DRAW_SEGMENTS, ColorUtils_1.ColorUtils.LinearCyan, SplineConstrainedCommonDefine_1.DEBUG_DRAW_DURATION), UE.KismetSystemLibrary.D_DrawDebugLine(GlobalData_1.GlobalData.World, e, i, ColorUtils_1.ColorUtils.LinearCyan, SplineConstrainedCommonDefine_1.DEBUG_DRAW_DURATION))
    }
}
exports.MagneticDragModeStrategy = MagneticDragModeStrategy;
//# sourceMappingURL=MagneticDragModeStrategy.js.map
