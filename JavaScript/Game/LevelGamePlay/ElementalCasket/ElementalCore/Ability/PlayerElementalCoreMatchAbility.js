"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PlayerElementalCoreMatchAbility = void 0;
const UE = require("ue");
AudioSystem_1 = require("../../../../../Core/Audio/AudioSystem");
Log_1 = require("../../../../../Core/Common/Log");
GameplayTagUtils_1 = require("../../../../../Core/Utils/GameplayTagUtils");
Quat_1 = require("../../../../../Core/Utils/Math/Quat");
Rotator_1 = require("../../../../../Core/Utils/Math/Rotator");
Vector_1 = require("../../../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../../../Core/Utils/MathUtils");
ModelManager_1 = require("../../../../Manager/ModelManager");
SceneInteractionManager_1 = require("../../../../Render/Scene/Interaction/SceneInteractionManager");
PlayerElementalCoreFollowAbilityBase_1 = require("./PlayerElementalCoreFollowAbilityBase");
MAX_MOVE_DISTANCE = 800;
class PlayerElementalCoreMatchAbility extends PlayerElementalCoreFollowAbilityBase_1.PlayerElementalCoreFollowAbilityBase
{
    constructor()
    {
        super(...arguments);
        this.j3 = 0;
        this.MZt = 0;
        this.nEc = !1;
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
        return 4 === t.GetComponent(381).ElementalCoreState
    }
    ShouldDeactivate(t)
    {
        return 4 !== t.GetComponent(381).ElementalCoreState
    }
    OnActivated(t)
    {
        var e, i;
        t = t.GetComponent(381);
        r = t.Config.CoreConfig;
        r && (e = t.GetElementalCoreActor())?.IsValid() && ((i = (t.MatchWell?.Entity?.GetComponent(388))?.GetCoreBindActor())?.IsValid() ? (this.j3 = 0; i = i.D_GetTransform(); this._ae.FromUeVector(e.D_K2_GetActorLocation()); this.lwm.FromUeQuat(e.K2_GetActorQuaternion()); this.Due.FromUeVector(i.GetLocation()); this.U$o.FromUeRotator(i.Rotator()); this.U$o.Quaternion(this._wm); this.MZt = r.MatchMoveTime + r.MatchDelay, Vector_1.Vector.DistSquared(this._ae; this.Due) > MAX_MOVE_DISTANCE * MAX_MOVE_DISTANCE && (this.j3 = r.MatchMoveTime), void 0 !== (i = t.GetCoreWhooshAudio()) && AudioSystem_1.AudioSystem.PostEvent(i, e)) : (Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 49, "匹配核心时取不到元素井 CoreBindActor，回退 Holding"); t.MatchWell = void 0; t.ElementalCoreState = 2))
    }
    OnDeactivated(t)
    {
        this.j3 = 0;
        this.MZt = 0;
        this.nEc = !1;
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
        t = t.GetComponent(381);
        r = t.Config.CoreConfig;
        !r || !(i = t.GetElementalCoreActor())?.IsValid() || this.MZt <= 0 || (this.j3 += e / MathUtils_1.MathUtils.SecondToMillisecond; this.j3 < r.MatchMoveTime ? (e = MathUtils_1.MathUtils.Clamp(this.j3 / r.MatchMoveTime, 0, 1); e = UE.KismetMathLibrary.Ease(0, 1, e, 7), Vector_1.Vector.Lerp(this._ae; this.Due, e; this.kRe), Quat_1.Quat.Slerp(this.lwm; this._wm, e; this.e7o); this.e7o.Rotator(this.g11), i.D_K2_SetActorLocationAndRotation(this.kRe.ToUeVector(); this.g11.ToUeRotator(), !1, void 0, !1)) : (this.nEc || (this.nEc = !0, i.D_K2_SetActorLocationAndRotation(this.Due.ToUeVector(); this.U$o.ToUeRotator(), !1, void 0, !1); r = this.B_S(), 0 < (e = t.ElementalCoreHandleId) && 0 !== r && ((i = GameplayTagUtils_1.GameplayTagUtils.GetGameplayTagById(-1003580132)) && SceneInteractionManager_1.SceneInteractionManager.Get().StopExtraEffectByTag(e, i); i = GameplayTagUtils_1.GameplayTagUtils.GetGameplayTagById(r)) && SceneInteractionManager_1.SceneInteractionManager.Get().PlayExtraEffectByTag(e, i, !1); r = ModelManager_1.ModelManager.ElementalCasketModel.PlayerElementalCoreData?.ElementalType, t.MatchWell?.Entity?.GetComponent(388)?.StartWellPerform(r)); this.j3 < this.MZt || (t.PendingMismatch ? (t.PendingMismatch = !1; t.ElementalCoreState = 6) : t.ElementalCoreState = 5)))
    }
    B_S()
    {
        var t = ModelManager_1.ModelManager.ElementalCasketModel.PlayerElementalCoreData;
        if (!t) return 0;
        switch (t.ElementalType)
        {
            case "关卡.Common.匣子元素.火":
                return 246398373;
            case "关卡.Common.匣子元素.水":
                return 1482002429;
            case "关卡.Common.匣子元素.木":
                return 27817624;
            default:
                return 0
        }
    }
}
exports.PlayerElementalCoreMatchAbility = PlayerElementalCoreMatchAbility;
//# sourceMappingURL=PlayerElementalCoreMatchAbility.js.map
