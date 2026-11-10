"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CodeAnimNotifyFoxJumpHorizontal = void 0;
const UE = require("ue");
Log_1 = require("../../../../../../../../../Core/Common/Log");
Vector_1 = require("../../../../../../../../../Core/Utils/Math/Vector");
GlobalData_1 = require("../../../../../../../../GlobalData");
ColorUtils_1 = require("../../../../../../../../Utils/ColorUtils");
CodeAnimNotifyBase_1 = require("../CodeAnimNotifyBase");
PEAK_HEIGHT = 15;
MS_PER_SECOND = 1e3;
FIX_LOCATION_TOLERANCE = 5;
DEBUG_SPHERE_RADIUS = 5;
class CodeAnimNotifyFoxJumpHorizontal extends CodeAnimNotifyBase_1.CodeAnimNotifyBase
{
    constructor()
    {
        super(...arguments);
        this.s_e = Vector_1.Vector.Create();
        this.oKy = 0;
        this.nKy = 0;
        this.sKy = 0;
        this.dKy = 0;
        this.mKy = 0;
        this.gKy = 0;
        this.Axa = 0;
        this.usS = 0;
        this.csS = 0;
        this.ZRf = 0;
        this.lsS = !1;
        this.Gce = void 0;
        this.Hte = void 0
    }
    _sS()
    {
        this.lsS = !0;
        this.SpecialSkill.DoJumpLand()
    }
    OnNotifyBegin(t, i, s)
    {
        var h, o, a, e;
        this.SpecialSkill.HasJumpTarget && !this.SpecialSkill.JumpTarget.IsNearlyZero() && (e = (a = this.SpecialSkill.GetOwnerEntity()).GetComponent(3)) && (this.Gce = a.GetComponent(197); this.Gce) && (this.Hte = e; a = this.Gce.CharacterMovement) && (h = e.ActorLocationProxy; o = this.SpecialSkill.JumpTarget; this.oKy = h.X; this.nKy = h.Y; this.sKy = h.Z; this.dKy = o.X; this.mKy = o.Y; this.gKy = this.SpecialSkill.TraceJumpGroundZ(o) + e.ScaledHalfHeight + FIX_LOCATION_TOLERANCE; o = -a.GetGravityZ(); this.Axa = o; e = PEAK_HEIGHT; this.usS = Math.sqrt(2 * o * e); a = Math.sqrt(2 * e / o), (e = h.Z + e - this.gKy) <= 0 ? this.csS = a : (e = Math.sqrt(2 * e / o); this.csS = a + e); this.ZRf = 0; this.lsS = !1; this.SpecialSkill.PrepareJumpMovement(), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Character", 43, "[FoxJump.Horizontal] 开始水平跳跃", ["start", `${Math.round(h.X)},${Math.round(h.Y)},` + Math.round(h.Z)], ["target", `${Math.round(this.dKy)},${Math.round(this.mKy)},` + Math.round(this.gKy)], ["flightTime", Math.round(this.csS * MS_PER_SECOND)], ["gravity", Math.round(o)], ["initialVz", Math.round(this.usS)])
    }
    OnNotifyTick(t, i, s)
    {
        var h, o, a, e;
        this.Gce && this.Hte && !this.lsS && (this.ZRf += t; h = this.Hte.ActorLocationProxy, (i.BoolValues.Get("Debug") ?? !1) && UE.KismetSystemLibrary.D_DrawDebugSphere(GlobalData_1.GlobalData.World; this.Hte.ActorLocation, DEBUG_SPHERE_RADIUS, DEBUG_SPHERE_RADIUS, ColorUtils_1.ColorUtils.LinearCyan, 10); this.ZRf >= this.csS ? (this.s_e.Set(this.dKy - h.X; this.mKy - h.Y; this.gKy - h.Z); this.Gce.MoveCharacter(this.s_e, t); this._sS(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 43, "[FoxJump.Horizontal] 落地（时间到）", ["elapsed", Math.round(this.ZRf * MS_PER_SECOND)])) : (a = (i = this.ZRf) / this.csS; o = this.oKy + (this.dKy - this.oKy) * a; a = this.nKy + (this.mKy - this.nKy) * a; e = this.sKy + this.usS * i - .5 * this.Axa * i * i; this.s_e.Set(o - h.X, a - h.Y, e - h.Z); this.Gce.MoveCharacter(this.s_e, t); this.Hte.ActorLocationProxy.Z - this.gKy <= FIX_LOCATION_TOLERANCE && (this._sS(), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Character", 43, "[FoxJump.Horizontal] 落地（触地）", ["elapsed", Math.round(i * MS_PER_SECOND)])))
    }
    OnNotifyEnd(t, i)
    {
        var s;
        this.Gce && this.Hte && !this.lsS && (s = this.Hte.ActorLocationProxy; this.s_e.Set(this.dKy - s.X; this.mKy - s.Y; this.gKy - s.Z), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 43, "[FoxJump.Horizontal] 结束强制吸附", ["offset", `${Math.round(this.s_e.X)},${Math.round(this.s_e.Y)},` + Math.round(this.s_e.Z)]); this.Gce.MoveCharacter(this.s_e, 0); this._sS());
        this.Gce = void 0;
        this.Hte = void 0
    }
}(exports.CodeAnimNotifyFoxJumpHorizontal = CodeAnimNotifyFoxJumpHorizontal).EventName = "Fox.JumpHorizontal";
//# sourceMappingURL=CodeAnimNotifyFoxJumpHorizontal.js.map
