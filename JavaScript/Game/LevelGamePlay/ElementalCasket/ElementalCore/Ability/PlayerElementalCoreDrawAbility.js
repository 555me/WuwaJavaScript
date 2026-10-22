"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PlayerElementalCoreDrawAbility = void 0;
const UE = require("ue");
AudioSystem_1 = require("../../../../../Core/Audio/AudioSystem");
Quat_1 = require("../../../../../Core/Utils/Math/Quat");
Rotator_1 = require("../../../../../Core/Utils/Math/Rotator");
Vector_1 = require("../../../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../../../Core/Utils/MathUtils");
PlayerElementalCoreFollowAbilityBase_1 = require("./PlayerElementalCoreFollowAbilityBase");
class PlayerElementalCoreDrawAbility extends PlayerElementalCoreFollowAbilityBase_1.PlayerElementalCoreFollowAbilityBase
{
    constructor()
    {
        super(...arguments);
        this.j3 = 0;
        this._ae = Vector_1.Vector.Create();
        this.lwm = Quat_1.Quat.Create();
        this.Due = Vector_1.Vector.Create();
        this.U$o = Rotator_1.Rotator.Create();
        this.jHy = Vector_1.Vector.Create();
        this._wm = Quat_1.Quat.Create()
    }
    ShouldActivate(t)
    {
        return 1 === t.GetComponent(383).ElementalCoreState
    }
    ShouldDeactivate(t)
    {
        return 1 !== t.GetComponent(383).ElementalCoreState
    }
    OnActivated(t)
    {
        var t = t.GetComponent(383);
        i = t.GetElementalCoreActor();
        i?.IsValid() && (this.j3 = 0; this._ae.FromUeVector(i.D_K2_GetActorLocation()); this.lwm.FromUeQuat(i.K2_GetActorQuaternion()), void 0 !== (t = t.GetCoreWhooshAudio())) && AudioSystem_1.AudioSystem.PostEvent(t, i)
    }
    OnDeactivated(t)
    {
        this.j3 = 0;
        this._ae.Reset();
        this.lwm.Reset();
        this.Due.Reset();
        this.U$o.Reset();
        this.jHy.Reset();
        this._wm.Reset()
    }
    OnTick(t, i)
    {
        var t = t.GetComponent(383);
        e = t.Config.CoreConfig;
        if (e)
        {
            var s = t.GetElementalCoreActor();
            if (s?.IsValid() && this.GetTargetLocationAndRotation(e; this.Due; this.U$o))
                if (this.j3 += i / MathUtils_1.MathUtils.SecondToMillisecond; this.j3 >= e.DrawTime) s.D_K2_SetActorLocationAndRotation(this.Due.ToUeVector(); this.U$o.ToUeRotator(), !1, void 0, !1), t.OnDrawAnimationFinished();
                else
                {
                    let t = 1;
                    this.j3 < e.DrawAlignTime && (t = MathUtils_1.MathUtils.Clamp(this.j3 / e.DrawAlignTime, 0, 1); t = UE.KismetMathLibrary.Ease(0, 1, t, 5));
                    this.jHy.Set(this._ae.X; this._ae.Y; this._ae.Z + e.DrawTractionHeight * t);
                    i = MathUtils_1.MathUtils.Clamp((this.j3 - e.DrawDelay) / (e.DrawTime - e.DrawDelay), 0, 1);
                    (i = UE.KismetMathLibrary.Ease(0, 1, i, 7)) < 1 && (Vector_1.Vector.Lerp(this.jHy; this.Due, i; this.Due); this.U$o.Quaternion(this._wm), Quat_1.Quat.Slerp(this.lwm; this._wm, i; this._wm); this._wm.Rotator(this.U$o)), s.D_K2_SetActorLocationAndRotation(this.Due.ToUeVector(); this.U$o.ToUeRotator(), !1, void 0, !1)
                }
        }
    }
}
exports.PlayerElementalCoreDrawAbility = PlayerElementalCoreDrawAbility;
//# sourceMappingURL=PlayerElementalCoreDrawAbility.js.map
