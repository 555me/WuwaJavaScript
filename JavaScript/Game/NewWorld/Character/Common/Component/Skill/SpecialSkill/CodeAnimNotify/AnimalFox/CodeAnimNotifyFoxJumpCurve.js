"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CodeAnimNotifyFoxJumpCurve = void 0;
const UE = require("ue");
Log_1 = require("../../../../../../../../../Core/Common/Log");
Vector_1 = require("../../../../../../../../../Core/Utils/Math/Vector");
GlobalData_1 = require("../../../../../../../../GlobalData");
ColorUtils_1 = require("../../../../../../../../Utils/ColorUtils");
CodeAnimNotifyBase_1 = require("../CodeAnimNotifyBase");
FIX_LOCATION_TOLERANCE = 2;
MS_PER_SECOND = 1e3;
DEBUG_SPHERE_RADIUS = 5;
class CodeAnimNotifyFoxJumpCurve extends CodeAnimNotifyBase_1.CodeAnimNotifyBase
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
        this.PlS = !1;
        this.TmS = void 0;
        this.Gce = void 0;
        this.Hte = void 0
    }
    DlS()
    {
        this.PlS = !0;
        this.SpecialSkill.DoJumpLand()
    }
    OnNotifyBegin(t, i, s)
    {
        var h, o, e, r, a, _;
        this.SpecialSkill.HasJumpTarget && !this.SpecialSkill.JumpTarget.IsNearlyZero() && (h = (o = this.SpecialSkill.GetOwnerEntity()).GetComponent(3)) && (this.Gce = o.GetComponent(197); this.Gce) && ((o = i.ObjectValues.Get("JumpCurve")) ? (this.Hte = h; this.TmS = o; i = h.ActorLocationProxy; o = this.SpecialSkill.JumpTarget; e = this.SpecialSkill.TraceJumpGroundZ(o); this.oKy = i.X; this.nKy = i.Y; this.sKy = i.Z; _ = o.X - i.X; r = o.Y - i.Y, 0 < (a = Math.sqrt(_ * _ + r * r)) ? (this.aKy = _ / a; this.hKy = r / a) : (this.aKy = 0; this.hKy = 0); _ = e - i.Z + h.ScaledHalfHeight + FIX_LOCATION_TOLERANCE; this.dKy = o.X; this.mKy = o.Y; this.gKy = i.Z + _; this.RlS = a; this.LlS = _; this.MZt = t; this.ZRf = 0; this.PlS = !1; this.SpecialSkill.PrepareJumpMovement(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 43, "[FoxJump.Curve] 开始曲线跳跃", ["start", `${Math.round(i.X)},${Math.round(i.Y)},` + Math.round(i.Z)], ["target", `${Math.round(this.dKy)},${Math.round(this.mKy)},` + Math.round(this.gKy)], ["hDist", Math.round(a)], ["vDist", Math.round(_)], ["duration", Math.round(t * MS_PER_SECOND)])) : Log_1.Log.CheckError() && Log_1.Log.Error("Character", 43, "[FoxJump.Curve] payload 缺少 JumpCurve，跳过移动"))
    }
    OnNotifyTick(t, i, s)
    {
        var h, o, e, r, a;
        this.Gce && this.Hte && this.TmS && !this.PlS && (this.ZRf += t; h = Math.min(this.ZRf / this.MZt, 1); o = this.oKy + this.aKy * this.RlS * h; e = this.nKy + this.hKy * this.RlS * h; r = this.TmS.GetFloatValue(h); r = this.sKy + this.LlS * r; a = this.Hte.ActorLocationProxy; this.s_e.Set(o - a.X, e - a.Y, r - a.Z); this.Gce.MoveCharacter(this.s_e, t), 1 <= h ? (this.DlS(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 43, "[FoxJump.Curve] 落地", ["elapsed", Math.round(this.ZRf * MS_PER_SECOND)])) : (i.BoolValues.Get("Debug") ?? !1) && UE.KismetSystemLibrary.D_DrawDebugSphere(GlobalData_1.GlobalData.World; this.Hte.ActorLocation, DEBUG_SPHERE_RADIUS, DEBUG_SPHERE_RADIUS, ColorUtils_1.ColorUtils.LinearCyan, 10))
    }
    OnNotifyEnd(t, i)
    {
        var s;
        this.Gce && this.Hte && !this.PlS && (s = this.Hte.ActorLocationProxy; this.s_e.Set(this.dKy - s.X; this.mKy - s.Y; this.gKy - s.Z), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 43, "[FoxJump.Curve] 结束强制吸附", ["offset", `${Math.round(this.s_e.X)},${Math.round(this.s_e.Y)},` + Math.round(this.s_e.Z)]); this.Gce.MoveCharacter(this.s_e, 0); this.DlS());
        this.Gce = void 0;
        this.Hte = void 0;
        this.TmS = void 0
    }
}(exports.CodeAnimNotifyFoxJumpCurve = CodeAnimNotifyFoxJumpCurve).EventName = "Fox.JumpCurve";
//# sourceMappingURL=CodeAnimNotifyFoxJumpCurve.js.map
