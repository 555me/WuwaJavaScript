"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CodeAnimNotifyFoxTurnToTarget = void 0;
const Log_1 = require("../../../../../../../../../Core/Common/Log");
Quat_1 = require("../../../../../../../../../Core/Utils/Math/Quat");
Rotator_1 = require("../../../../../../../../../Core/Utils/Math/Rotator");
Vector_1 = require("../../../../../../../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../../../../../../../Core/Utils/MathUtils");
CodeAnimNotifyBase_1 = require("../CodeAnimNotifyBase");
class CodeAnimNotifyFoxTurnToTarget extends CodeAnimNotifyBase_1.CodeAnimNotifyBase
{
    constructor()
    {
        super(...arguments);
        this.MZv = Vector_1.Vector.Create();
        this.lwm = Quat_1.Quat.Create();
        this._wm = Quat_1.Quat.Create();
        this.SKy = Quat_1.Quat.Create();
        this.MKy = Rotator_1.Rotator.Create();
        this.MZt = 0;
        this.H6 = 0;
        this.Hte = void 0
    }
    OnNotifyBegin(t, i, o)
    {
        var s, h, a, r, e, u;
        n = this.SpecialSkill.GetOwnerEntity();
        this.SpecialSkill.HasJumpTarget && (s = n.GetComponent(3)) && (n = n.GetComponent(197)) && (this.Hte = s; this.MZt = t; this.H6 = 0; h = s.ActorLocationProxy; a = this.SpecialSkill.JumpTarget, (r = this.MZv).Set(a.X - h.X, a.Y - h.Y, a.Z - h.Z); u = n.GravityDirect; e = r.X * u.X + r.Y * u.Y + r.Z * u.Z; r.Set(r.X - e * u.X, r.Y - e * u.Y, r.Z - e * u.Z), r.Normalize(); e = n.GravityUp, MathUtils_1.MathUtils.LookRotationUpFirst(r, e; this._wm); u = s.ActorRotationProxy, Rotator_1.Rotator.Create(u.Pitch, u.Yaw, u.Roll).Quaternion(this.lwm); n = Rotator_1.Rotator.Create(); this._wm.Rotator(n), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Character", 43, "[FoxTurn] Begin", ["startYaw", Math.round(u.Yaw)], ["targetYaw", Math.round(n.Yaw)], ["dir", `${Math.round(100*r.X)/100},${Math.round(100*r.Y)/100},` + Math.round(100 * r.Z) / 100], ["startPos", Math.round(h.X) + "," + Math.round(h.Y)], ["endPos", Math.round(a.X) + "," + Math.round(a.Y)], ["duration", Math.round(1e3 * t) + "ms"])
    }
    OnNotifyTick(t, i, o)
    {
        !this.Hte || this.MZt <= 0 || (this.H6 = Math.min(this.H6 + t; this.MZt); t = this.H6 / this.MZt, Quat_1.Quat.Slerp(this.lwm; this._wm, t; this.SKy); this.SKy.Rotator(this.MKy); this.Hte.SetActorRotation(this.MKy.ToUeRotator(), "CodeAnimNotifyFoxTurnToTarget", !1), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 43, "[FoxTurn] Tick", ["t", Math.round(100 * t) + "%"], ["yaw", Math.round(this.MKy.Yaw)], ["actual", Math.round(this.Hte.ActorRotationProxy.Yaw)]))
    }
    OnNotifyEnd(t, i)
    {
        this.Hte = void 0
    }
}(exports.CodeAnimNotifyFoxTurnToTarget = CodeAnimNotifyFoxTurnToTarget).EventName = "Fox.TurnToTarget";
//# sourceMappingURL=CodeAnimNotifyFoxTurnToTarget.js.map
