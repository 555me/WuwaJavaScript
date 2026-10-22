"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PlayerElementalCoreMismatchAbility = void 0;
const UE = require("ue");
AudioSystem_1 = require("../../../../../Core/Audio/AudioSystem");
GameplayTagUtils_1 = require("../../../../../Core/Utils/GameplayTagUtils");
Quat_1 = require("../../../../../Core/Utils/Math/Quat");
Rotator_1 = require("../../../../../Core/Utils/Math/Rotator");
Vector_1 = require("../../../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../../../Core/Utils/MathUtils");
ModelManager_1 = require("../../../../Manager/ModelManager");
SceneInteractionManager_1 = require("../../../../Render/Scene/Interaction/SceneInteractionManager");
PlayerElementalCoreFollowAbilityBase_1 = require("./PlayerElementalCoreFollowAbilityBase");
class PlayerElementalCoreMismatchAbility extends PlayerElementalCoreFollowAbilityBase_1.PlayerElementalCoreFollowAbilityBase
{
    constructor()
    {
        super(...arguments);
        this.j3 = 0;
        this.q2S = void 0;
        this.F2S = !1;
        this._ae = Vector_1.Vector.Create();
        this.lwm = Quat_1.Quat.Create();
        this.Due = Vector_1.Vector.Create();
        this.U$o = Rotator_1.Rotator.Create();
        this._wm = Quat_1.Quat.Create();
        this.kRe = Vector_1.Vector.Create();
        this.e7o = Quat_1.Quat.Create();
        this.g11 = Rotator_1.Rotator.Create()
    }
    ShouldActivate(t)
    {
        return 6 === t.GetComponent(383).ElementalCoreState
    }
    ShouldDeactivate(t)
    {
        return 6 !== t.GetComponent(383).ElementalCoreState
    }
    OnActivated(t)
    {
        var e, i;
        t = t.GetComponent(383);
        s = t.GetElementalCoreActor();
        s?.IsValid() && (t.GetElementalCoreActor()?.K2_DetachFromActor(1, 1, 1); this.q2S = t.MatchWell; this.F2S = !1; t.MatchWell = void 0; this.j3 = 0; this._ae.FromUeVector(s.D_K2_GetActorLocation()); this.lwm.FromUeQuat(s.K2_GetActorQuaternion()); e = this.oSS(), 0 < (i = t.ElementalCoreHandleId) && 0 !== e && (e = GameplayTagUtils_1.GameplayTagUtils.GetGameplayTagById(e)) && SceneInteractionManager_1.SceneInteractionManager.Get().PlayExtraEffectByTag(i, e, !1), void 0 !== (i = t.GetCoreWhooshAudio())) && AudioSystem_1.AudioSystem.PostEvent(i, s)
    }
    OnDeactivated(t)
    {
        this.j3 = 0;
        this.q2S = void 0;
        this.F2S = !1;
        this._ae.Reset();
        this.lwm.Reset();
        this.Due.Reset();
        this.U$o.Reset();
        this._wm.Reset();
        this.kRe.Reset();
        this.e7o.Reset();
        this.g11.Reset()
    }
    OnTick(t, e)
    {
        var i;
        t = t.GetComponent(383);
        s = t.Config.CoreConfig;
        s && (i = t.GetElementalCoreActor())?.IsValid() && this.GetTargetLocationAndRotation(s; this.Due; this.U$o) && (this.j3 += e / MathUtils_1.MathUtils.SecondToMillisecond; this.j3 < s.MismatchDelay || (this.F2S || (this.F2S = !0; this.q2S?.Entity?.GetComponent(390)?.StopWellPerform(); this.q2S = void 0), (e = this.j3 - s.MismatchDelay) < s.MismatchMoveTime ? (e = MathUtils_1.MathUtils.Clamp(e / s.MismatchMoveTime, 0, 1); e = UE.KismetMathLibrary.Ease(0, 1, e, 7), Vector_1.Vector.Lerp(this._ae; this.Due, e; this.kRe); this.U$o.Quaternion(this._wm), Quat_1.Quat.Slerp(this.lwm; this._wm, e; this.e7o); this.e7o.Rotator(this.g11), i.D_K2_SetActorLocationAndRotation(this.kRe.ToUeVector(); this.g11.ToUeRotator(), !1, void 0, !1)) : (i.D_K2_SetActorLocationAndRotation(this.Due.ToUeVector(); this.U$o.ToUeRotator(), !1, void 0, !1), t.BackToHolding())))
    }
    oSS()
    {
        var t = ModelManager_1.ModelManager.ElementalCasketModel.PlayerElementalCoreData;
        if (!t) return 0;
        switch (t.ElementalType)
        {
            case "关卡.Common.匣子元素.火":
                return -200161322;
            case "关卡.Common.匣子元素.水":
                return -790770466;
            case "关卡.Common.匣子元素.木":
                return 478052199;
            default:
                return 0
        }
    }
}
exports.PlayerElementalCoreMismatchAbility = PlayerElementalCoreMismatchAbility;
//# sourceMappingURL=PlayerElementalCoreMismatchAbility.js.map
