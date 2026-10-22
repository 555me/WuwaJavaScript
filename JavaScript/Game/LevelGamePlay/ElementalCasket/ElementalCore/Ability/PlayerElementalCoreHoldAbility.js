"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PlayerElementalCoreHoldAbility = void 0;
const AudioSystem_1 = require("../../../../../Core/Audio/AudioSystem");
Rotator_1 = require("../../../../../Core/Utils/Math/Rotator");
Vector_1 = require("../../../../../Core/Utils/Math/Vector");
PlayerElementalCoreFollowAbilityBase_1 = require("./PlayerElementalCoreFollowAbilityBase");
class PlayerElementalCoreHoldAbility extends PlayerElementalCoreFollowAbilityBase_1.PlayerElementalCoreFollowAbilityBase
{
    constructor()
    {
        super(...arguments);
        this.Due = Vector_1.Vector.Create();
        this.U$o = Rotator_1.Rotator.Create();
        this.I1e = Vector_1.Vector.Create();
        this.oAo = Rotator_1.Rotator.Create();
        this.jRM = AudioSystem_1.INVALID_AUDIO_EVENT_VALUE
    }
    ShouldActivate(t)
    {
        return 2 === t.GetComponent(383).ElementalCoreState
    }
    ShouldDeactivate(t)
    {
        return 2 !== t.GetComponent(383).ElementalCoreState
    }
    OnActivated(t)
    {
        var t = t.GetComponent(383);
        i = t.GetElementalCoreActor();
        i?.IsValid() && (this.I1e.FromUeVector(i.D_K2_GetActorLocation()); this.oAo.FromUeRotator(i.K2_GetActorRotation()), void 0 !== (t = t.GetCoreLoopAudio())) && (this.jRM = AudioSystem_1.AudioSystem.PostEvent(t, i))
    }
    OnDeactivated(t)
    {
        this.Due.Reset();
        this.U$o.Reset();
        this.I1e.Reset();
        this.oAo.Reset();
        this.jRM !== AudioSystem_1.INVALID_AUDIO_EVENT_VALUE && (AudioSystem_1.AudioSystem.ExecuteAction(this.jRM, 0); this.jRM = AudioSystem_1.INVALID_AUDIO_EVENT_VALUE)
    }
    OnTick(t, i)
    {
        var e;
        t = t.GetComponent(383);
        s = t.Config.CoreConfig;
        s && (t = t.GetElementalCoreActor())?.IsValid() && this.GetTargetLocationAndRotation(s; this.Due; this.U$o) && (Vector_1.Vector.DistSquared(this.I1e; this.Due) > s.InterpDistanceThreshold * s.InterpDistanceThreshold ? (this.I1e.Set(this.Due.X; this.Due.Y; this.Due.Z); this.oAo.Set(this.U$o.Pitch; this.U$o.Yaw; this.U$o.Roll)) : (i = .001 * i; e = 1 - Math.exp(-s.LocationInterpSpeed * i); s = 1 - Math.exp(-s.RotationInterpSpeed * i), Vector_1.Vector.Lerp(this.I1e; this.Due, e; this.I1e), Rotator_1.Rotator.Lerp(this.oAo; this.U$o, s; this.oAo)), t.D_K2_SetActorLocationAndRotation(this.I1e.ToUeVector(); this.oAo.ToUeRotator(), !1, void 0, !1))
    }
}
exports.PlayerElementalCoreHoldAbility = PlayerElementalCoreHoldAbility;
//# sourceMappingURL=PlayerElementalCoreHoldAbility.js.map
