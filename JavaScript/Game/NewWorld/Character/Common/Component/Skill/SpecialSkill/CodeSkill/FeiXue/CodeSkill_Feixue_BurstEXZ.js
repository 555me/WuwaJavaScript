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
        this.lzv = !1;
        this._zv = 0;
        this.uzv = !1;
        this.czv = Vector_1.Vector.Create()
    }
    OnBegin(t)
    {
        this.KTe = 0;
        this.lzv = !1;
        this._zv = 0;
        this.uzv = !1;
        this.SkillComp.SetSkillPriority(t.SkillId, INTERRUPT_PRIORITY);
        this.Entity.GetComponent(229)?.HasTag(-1898186757) ? this.Bzv(t, 1) : this.kzv(t)
    }
    OnTick(t, i)
    {
        var s;
        3 === this.KTe && (s = this.Entity.GetComponent(229)) && (s.HasAllTag([40422668, -1867662364]) ? this.gzv(i) : this.uzv || (this.uzv = !0, s.HasAnyTag([-1898186757]) ? (this.lzv = !0; this.fzv(i)) : this.EndSelf(i)))
    }
    OnEnd(t)
    {
        this.Entity.GetComponent(3)?.Actor.CapsuleComponent?.SetCollisionResponseToChannel(2, 2);
        this.Entity.GetComponent(197)?.SetForceSpeed(Vector_1.Vector.ZeroVectorProxy)
    }
    Bzv(t, i)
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
    kzv(i)
    {
        this.KTe = 2;
        this.SkillComp.PlaySkillMontage(AIR_RISE_MONTAGE_INDEX, "", 0; t =>
        {
            this.Gzv(i, t)
        }; t =>
        {
            this.qzv(i, t)
        }) || this.EndSelf(i)
    }
    qzv(t, i)
    {
        2 === this.KTe && (i ? this.EndSelf(t) : this.Czv(t))
    }
    Gzv(t, i)
    {
        2 === this.KTe && (i ? this.EndSelf(t) : this.Czv(t))
    }
    Czv(i)
    {
        this.KTe = 3;
        this.SkillComp.PlaySkillMontage(AIR_ATTACK_MONTAGE_INDEX, "", 0; t =>
        {
            this.Ozv(i, t)
        }; t =>
        {
            this.Fzv(i, t)
        }) ? this.vzv() : this.EndSelf(i)
    }
    Ozv(t, i)
    {
        i && this.lzv || this.EndSelf(t)
    }
    Fzv(t, i)
    {
        this.lzv || this.EndSelf(t)
    }
    fzv(i)
    {
        this.KTe = 4;
        this.SkillComp.PlaySkillMontage(LAND_ATTACK_MONTAGE_INDEX, "", 0; t =>
        {
            this.Nzv(i, t)
        }; t =>
        {
            this.Vzv(i, t)
        }) || this.EndSelf(i)
    }
    Vzv(t, i)
    {
        4 === this.KTe && (i ? this.EndSelf(t) : this.Bzv(t, 5))
    }
    Nzv(t, i)
    {
        4 === this.KTe && (i ? this.EndSelf(t) : this.Bzv(t, 5))
    }
    gzv(t)
    {
        this.Entity.GetComponent(197)?.CharacterMovement?.Kuro_GetBlockActorWhenMove() instanceof UE.StaticMeshActor ? (this._zv += UE.GameplayStatics.GetWorldDeltaSeconds(GlobalData_1.GlobalData.World); this._zv > MAX_BLOCK_TIME && this.EndSelf(t)) : this._zv = 0
    }
    vzv()
    {
        var t = this.Entity.GetComponent(197);
        t && (this.czv.DeepCopy(t.GravityUp); this.czv.MultiplyEqual(SLAM_DOWN_SPEED); t.SetForceSpeed(this.czv))
    }
}
exports.CodeSkill_Feixue_BurstEXZ = CodeSkill_Feixue_BurstEXZ;
//# sourceMappingURL=CodeSkill_Feixue_BurstEXZ.js.map
