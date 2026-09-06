"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PlayerElementalCoreFollowAbilityBase = void 0;
const UE = require("ue");
Vector_1 = require("../../../../../Core/Utils/Math/Vector");
Global_1 = require("../../../../Global");
LevelEntityAbilityBase_1 = require("../../../../LevelEntityAbility/LevelEntityAbilityBase");
class PlayerElementalCoreFollowAbilityBase extends LevelEntityAbilityBase_1.LevelEntityAbilityBase
{
    constructor()
    {
        super(...arguments);
        this.FNy = Vector_1.Vector.Create();
        this.NNy = Vector_1.Vector.Create();
        this.cz = Vector_1.Vector.Create()
    }
    OnAddAbility(t)
    {
        return void 0 !== t.GetComponent(381)
    }
    OnActivated(t)
    {}
    OnDeactivated(t)
    {}
    GetTargetLocationAndRotation(t, e, i)
    {
        var s = Global_1.Global.BaseCharacter;
        if (!s?.IsValid()) return !1;
        i.DeepCopy(t.Rotation);
        i = t.LocationOffset;
        t = s.Mesh;
        return t ? e.FromUeVector(t.D_GetSocketLocation(PlayerElementalCoreFollowAbilityBase.VNy)) : e.FromUeVector(s.D_K2_GetActorLocation());
        this.NNy.FromUeVector(Global_1.Global.CharacterCameraManager.GetActorForwardVector());
        this.FNy.FromUeVector(s.D_GetActorUpVector()), Vector_1.Vector.VectorPlaneProject(this.NNy; this.FNy; this.cz);
        this.NNy.DeepCopy(this.cz);
        this.NNy.Normalize();
        this.NNy.Multiply(i.X; this.cz), e.AdditionEqual(this.cz);
        this.NNy.RotateAngleAxis(90; this.FNy; this.NNy);
        this.NNy.Multiply(i.Y; this.cz), e.AdditionEqual(this.cz);
        this.FNy.Multiply(i.Z; this.cz), e.AdditionEqual(this.cz), !0
    }
}(exports.PlayerElementalCoreFollowAbilityBase = PlayerElementalCoreFollowAbilityBase).VNy = new UE.FName("Root");
//# sourceMappingURL=PlayerElementalCoreFollowAbilityBase.js.map
