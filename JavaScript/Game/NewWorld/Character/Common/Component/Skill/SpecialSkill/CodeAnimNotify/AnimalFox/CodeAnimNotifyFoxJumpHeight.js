"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CodeAnimNotifyFoxJumpHeight = void 0;
const UE = require("ue");
Log_1 = require("../../../../../../../../../Core/Common/Log");
Vector_1 = require("../../../../../../../../../Core/Utils/Math/Vector");
GlobalData_1 = require("../../../../../../../../GlobalData");
ColorUtils_1 = require("../../../../../../../../Utils/ColorUtils");
CodeAnimNotifyBase_1 = require("../CodeAnimNotifyBase");
FIX_LOCATION_TOLERANCE = 2;
DEFAULT_ARC_HEIGHT = 50;
MS_PER_SECOND = 1e3;
DEBUG_SPHERE_RADIUS = 5;
class CodeAnimNotifyFoxJumpHeight extends CodeAnimNotifyBase_1.CodeAnimNotifyBase
{
    constructor()
    {
        super(...arguments);
        this.s_e = Vector_1.Vector.Create();
        this.oKy = 0;
        this.nKy = 0;
        this.sKy = 0;
        this.aKy = 0;
        this.hKy = 0;
        this.dKy = 0;
        this.mKy = 0;
        this.gKy = 0;
        this.RlS = 0;
        this.LlS = 0;
        this.MZt = 0;
        this.ZRf = 0;
        this.wlS = 0;
        this.blS = 0;
        this.PlS = !1;
        this.Gce = void 0;
        this.Hte = void 0
    }
    DlS()
    {
        this.PlS = !0;
        this.SpecialSkill.DoJumpLand()
    }
    OnNotifyBegin(t, i, h)
    {
        var s, o, e, a, r, _, E;
        this.SpecialSkill.HasJumpTarget && !this.SpecialSkill.JumpTarget.IsNearlyZero() && (E = (o = this.SpecialSkill.GetOwnerEntity()).GetComponent(3)) && (this.Gce = o.GetComponent(197); this.Gce) && (s = (this.Hte = E).ActorLocationProxy; o = this.SpecialSkill.JumpTarget; _ = this.SpecialSkill.TraceJumpGroundZ(o); this.oKy = s.X; this.nKy = s.Y; this.sKy = s.Z; a = o.X - s.X; r = o.Y - s.Y, 0 < (e = Math.sqrt(a * a + r * r)) ? (this.aKy = a / e; this.hKy = r / e) : (this.aKy = 0; this.hKy = 0); a = _ - s.Z + E.ScaledHalfHeight + FIX_LOCATION_TOLERANCE; this.dKy = o.X; this.mKy = o.Y; this.gKy = s.Z + a; this.RlS = e; this.LlS = a; this.MZt = t; this.ZRf = 0; this.PlS = !1; r = i.FloatValues.Get("Height") ?? DEFAULT_ARC_HEIGHT, (_ = i.BoolValues.Get("CompareHigher") ?? !1) || Math.abs(a) <= r ? (this.wlS = 0; E = _ ? Math.max(0, a) + r : Math.min(0, a) + r; this.blS = 2 * E - a + 2 * Math.sqrt(E * (E - a))) : this.wlS = 0 < a ? 1 : 2; this.SpecialSkill.PrepareJumpMovement(), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Character", 43, "[FoxJump.Height] 开始高度跳跃", ["start", `${Math.round(s.X)},${Math.round(s.Y)},` + Math.round(s.Z)], ["target", `${Math.round(this.dKy)},${Math.round(this.mKy)},` + Math.round(this.gKy)], ["hDist", Math.round(e)], ["vDist", Math.round(a)], ["duration", Math.round(t * MS_PER_SECOND)], ["jumpMode";
this.wlS])
    }
    OnNotifyTick(t, i, h)
    {
        var s, o, e, a, r;
        this.Gce && this.Hte && !this.PlS && (this.ZRf += t; s = Math.min(this.ZRf / this.MZt, 1); o = this.oKy + this.aKy * this.RlS * s; e = this.nKy + this.hKy * this.RlS * s; a = 1 === this.wlS ? this.sKy + this.LlS * (2 * s - s * s) : 2 === this.wlS ? this.sKy + this.LlS * s * s : this.sKy + this.LlS * s + this.blS * s * (1 - s); r = this.Hte.ActorLocationProxy; this.s_e.Set(o - r.X, e - r.Y, a - r.Z); this.Gce.MoveCharacter(this.s_e, t), 1 <= s ? (this.DlS(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 43, "[FoxJump.Height] 落地", ["elapsed", Math.round(this.ZRf * MS_PER_SECOND)])) : (i.BoolValues.Get("Debug") ?? !1) && UE.KismetSystemLibrary.D_DrawDebugSphere(GlobalData_1.GlobalData.World; this.Hte.ActorLocation, DEBUG_SPHERE_RADIUS, DEBUG_SPHERE_RADIUS, ColorUtils_1.ColorUtils.LinearCyan, 10))
    }
    OnNotifyEnd(t, i)
    {
        var h;
        this.Gce && this.Hte && !this.PlS && (h = this.Hte.ActorLocationProxy; this.s_e.Set(this.dKy - h.X; this.mKy - h.Y; this.gKy - h.Z), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 43, "[FoxJump.Height] 结束强制吸附", ["offset", `${Math.round(this.s_e.X)},${Math.round(this.s_e.Y)},` + Math.round(this.s_e.Z)]); this.Gce.MoveCharacter(this.s_e, 0); this.DlS());
        this.Gce = void 0;
        this.Hte = void 0
    }
}(exports.CodeAnimNotifyFoxJumpHeight = CodeAnimNotifyFoxJumpHeight).EventName = "Fox.JumpHeight";
//# sourceMappingURL=CodeAnimNotifyFoxJumpHeight.js.map
