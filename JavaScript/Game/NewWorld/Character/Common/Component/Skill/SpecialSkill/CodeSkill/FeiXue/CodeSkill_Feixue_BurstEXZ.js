"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CodeSkill_Feixue_BurstEXZ = void 0;
const UE = require("ue");
Vector_1 = require("../../../../../../../../../Core/Utils/Math/Vector");
GlobalData_1 = require("../../../../../../../../GlobalData");
CodeSkillBase_1 = require("../CodeSkillBase");
GROUND_ATTACK_MONTAGE_INDEX = 0;
AIR_RISE_MONTAGE_INDEX = 1;
AIR_ATTACK_MONTAGE_INDEX = 2;
LAND_ATTACK_MONTAGE_INDEX = 3;
INTERRUPT_PRIORITY = 10;
SLAM_DOWN_SPEED = -5e3;
MAX_BLOCK_TIME = 1;
class CodeSkill_Feixue_BurstEXZ extends CodeSkillBase_1.CodeSkillBase
{
    constructor()
    {
        super(...arguments);
        this.KTe = 0;
        this.tzv = !1;
        this.izv = 0;
        this.rzv = !1;
        this.ozv = Vector_1.Vector.Create()
    }
    OnBegin(t)
    {
        this.KTe = 0;
        this.tzv = !1;
        this.izv = 0;
        this.rzv = !1;
        this.SkillComp.SetSkillPriority(t.SkillId, INTERRUPT_PRIORITY);
        this.Entity.GetComponent(225)?.HasTag(-1898186757) ? this.wzv(t, 1) : this.Lzv(t)
    }
    OnTick(t, i)
    {
        var s;
        3 === this.KTe && (s = this.Entity.GetComponent(225)) && (s.HasAllTag([40422668, -1867662364]) ? this.azv(i) : this.rzv || (this.rzv = !0, s.HasAnyTag([-1898186757]) ? (this.tzv = !0; this.hzv(i)) : this.EndSelf(i)))
    }
    OnEnd(t)
    {
        this.Entity.GetComponent(3)?.Actor.CapsuleComponent?.SetCollisionResponseToChannel(2, 2);
        this.Entity.GetComponent(196)?.SetForceSpeed(Vector_1.Vector.ZeroVectorProxy)
    }
    wzv(t, i)
    {
        this.KTe = i;
        this.SkillComp.PlaySkillMontage(GROUND_ATTACK_MONTAGE_INDEX, "", 0, () =>
        {
            this.EndSelf(t)
        }, () =>
        {
            this.EndSelf(t)
        }) || this.EndSelf(t)
    }
    Lzv(i)
    {
        this.KTe = 2;
        this.SkillComp.PlaySkillMontage(AIR_RISE_MONTAGE_INDEX, "", 0; t =>
        {
            this.bzv(i, t)
        }; t =>
        {
            this.Pzv(i, t)
        }) || this.EndSelf(i)
    }
    Pzv(t, i)
    {
        2 === this.KTe && (i ? this.EndSelf(t) : this.lzv(t))
    }
    bzv(t, i)
    {
        2 === this.KTe && (i ? this.EndSelf(t) : this.lzv(t))
    }
    lzv(i)
    {
        this.KTe = 3;
        this.SkillComp.PlaySkillMontage(AIR_ATTACK_MONTAGE_INDEX, "", 0; t =>
        {
            this.Dzv(i, t)
        }; t =>
        {
            this.Azv(i, t)
        }) ? this.uzv() : this.EndSelf(i)
    }
    Dzv(t, i)
    {
        i && this.tzv || this.EndSelf(t)
    }
    Azv(t, i)
    {
        this.tzv || this.EndSelf(t)
    }
    hzv(i)
    {
        this.KTe = 4;
        this.SkillComp.PlaySkillMontage(LAND_ATTACK_MONTAGE_INDEX, "", 0; t =>
        {
            this.Uzv(i, t)
        }; t =>
        {
            this.xzv(i, t)
        }) || this.EndSelf(i)
    }
    xzv(t, i)
    {
        4 === this.KTe && (i ? this.EndSelf(t) : this.wzv(t, 5))
    }
    Uzv(t, i)
    {
        4 === this.KTe && (i ? this.EndSelf(t) : this.wzv(t, 5))
    }
    azv(t)
    {
        this.Entity.GetComponent(196)?.CharacterMovement?.Kuro_GetBlockActorWhenMove() instanceof UE.StaticMeshActor ? (this.izv += UE.GameplayStatics.GetWorldDeltaSeconds(GlobalData_1.GlobalData.World); this.izv > MAX_BLOCK_TIME && this.EndSelf(t)) : this.izv = 0
    }
    uzv()
    {
        var t = this.Entity.GetComponent(196);
        t && (this.ozv.DeepCopy(t.GravityUp); this.ozv.MultiplyEqual(SLAM_DOWN_SPEED); t.SetForceSpeed(this.ozv))
    }
}
exports.CodeSkill_Feixue_BurstEXZ = CodeSkill_Feixue_BurstEXZ;
//# sourceMappingURL=CodeSkill_Feixue_BurstEXZ.js.map
