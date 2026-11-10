"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PlayerElementalCoreReturnAbility = void 0;
const UE = require("ue");
AudioSystem_1 = require("../../../../../Core/Audio/AudioSystem");
Log_1 = require("../../../../../Core/Common/Log");
Quat_1 = require("../../../../../Core/Utils/Math/Quat");
Rotator_1 = require("../../../../../Core/Utils/Math/Rotator");
Vector_1 = require("../../../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../../../Core/Utils/MathUtils");
PlayerElementalCoreFollowAbilityBase_1 = require("./PlayerElementalCoreFollowAbilityBase");
class PlayerElementalCoreReturnAbility extends PlayerElementalCoreFollowAbilityBase_1.PlayerElementalCoreFollowAbilityBase
{
    constructor()
    {
        super(...arguments);
        this.j3 = 0;
        this._ae = Vector_1.Vector.Create();
        this.lwm = Quat_1.Quat.Create();
        this.Due = Vector_1.Vector.Create();
        this.U$o = Rotator_1.Rotator.Create();
        this._wm = Quat_1.Quat.Create();
        this.RLn = Vector_1.Vector.Create();
        this.kRe = Vector_1.Vector.Create();
        this.e7o = Quat_1.Quat.Create();
        this.g11 = Rotator_1.Rotator.Create()
    }
    ShouldActivate(t)
    {
        return 3 === t.GetComponent(383).ElementalCoreState
    }
    ShouldDeactivate(t)
    {
        return 3 !== t.GetComponent(383).ElementalCoreState
    }
    OnActivated(t)
    {
        var i;
        t = t.GetComponent(383);
        e = t.GetElementalCoreActor();
        e?.IsValid() && ((i = t.GetLandedFoundationCoreTransform()) ? (this.j3 = 0; this._ae.FromUeVector(e.D_K2_GetActorLocation()); this.lwm.FromUeQuat(e.K2_GetActorQuaternion()); this.Due.FromUeVector(i.GetLocation()); this.U$o.FromUeRotator(i.Rotator()); this.U$o.Quaternion(this._wm), void 0 !== (i = t.GetCoreWhooshAudio()) && AudioSystem_1.AudioSystem.PostEvent(i, e)) : (Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 49, "归还核心时取不到目标底座核心位姿，进行重置"), t.ResetElementalCore()))
    }
    OnDeactivated(t)
    {
        this.j3 = 0;
        this._ae.Reset();
        this.lwm.Reset();
        this.Due.Reset();
        this.U$o.Reset();
        this._wm.Reset();
        this.RLn.Reset();
        this.kRe.Reset();
        this.e7o.Reset();
        this.g11.Reset()
    }
    OnTick(i, e)
    {
        var i = i.GetComponent(383);
        s = i.Config.CoreConfig;
        if (s)
        {
            var r = i.GetElementalCoreActor();
            if (r?.IsValid())
                if (this.j3 += e / MathUtils_1.MathUtils.SecondToMillisecond; this.j3 >= s.ReturnTime) r.D_K2_SetActorLocationAndRotation(this.Due.ToUeVector(); this.U$o.ToUeRotator(), !1, void 0, !1), i.DestroyElementalCore();
                else
                {
                    let t = 1;
                    e = s.ReturnTime - s.ReturnAlignTime;
                    i = (this.j3 > e && (t = MathUtils_1.MathUtils.Clamp((s.ReturnTime - this.j3) / s.ReturnAlignTime, 0, 1); t = UE.KismetMathLibrary.Ease(0, 1, t, 6)); this.RLn.Set(this.Due.X; this.Due.Y; this.Due.Z + s.ReturnTractionHeight * t), MathUtils_1.MathUtils.Clamp(this.j3 / (s.ReturnTime - s.ReturnDelay), 0, 1));
                    i = UE.KismetMathLibrary.Ease(0, 1, i, 7);
                    Vector_1.Vector.Lerp(this._ae; this.RLn, i; this.kRe), Quat_1.Quat.Slerp(this.lwm; this._wm, i; this.e7o);
                    this.e7o.Rotator(this.g11), r.D_K2_SetActorLocationAndRotation(this.kRe.ToUeVector(); this.g11.ToUeRotator(), !1, void 0, !1)
                }
        }
    }
}
exports.PlayerElementalCoreReturnAbility = PlayerElementalCoreReturnAbility;
//# sourceMappingURL=PlayerElementalCoreReturnAbility.js.map
