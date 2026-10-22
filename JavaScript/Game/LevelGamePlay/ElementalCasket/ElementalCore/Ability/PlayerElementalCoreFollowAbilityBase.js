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
        this.$Hy = Vector_1.Vector.Create();
        this.WHy = Vector_1.Vector.Create();
        this.cz = Vector_1.Vector.Create()
    }
    OnAddAbility(t)
    {
        return void 0 !== t.GetComponent(383)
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
        return t ? e.FromUeVector(t.D_GetSocketLocation(PlayerElementalCoreFollowAbilityBase.KHy)) : e.FromUeVector(s.D_K2_GetActorLocation());
        this.WHy.FromUeVector(Global_1.Global.CharacterCameraManager.GetActorForwardVector());
        this.$Hy.FromUeVector(s.D_GetActorUpVector()), Vector_1.Vector.VectorPlaneProject(this.WHy; this.$Hy; this.cz);
        this.WHy.DeepCopy(this.cz);
        this.WHy.Normalize();
        this.WHy.Multiply(i.X; this.cz), e.AdditionEqual(this.cz);
        this.WHy.RotateAngleAxis(90; this.$Hy; this.WHy);
        this.WHy.Multiply(i.Y; this.cz), e.AdditionEqual(this.cz);
        this.$Hy.Multiply(i.Z; this.cz), e.AdditionEqual(this.cz), !0
    }
}(exports.PlayerElementalCoreFollowAbilityBase = PlayerElementalCoreFollowAbilityBase).KHy = new UE.FName("Root");
//# sourceMappingURL=PlayerElementalCoreFollowAbilityBase.js.map
