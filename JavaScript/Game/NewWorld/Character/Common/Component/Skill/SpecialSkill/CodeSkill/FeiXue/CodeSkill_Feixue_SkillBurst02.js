"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CodeSkill_Feixue_SkillBurst02 = void 0;
const UE = require("ue");
Vector_1 = require("../../../../../../../../../Core/Utils/Math/Vector");
GlobalData_1 = require("../../../../../../../../GlobalData");
CodeSkillBase_1 = require("../CodeSkillBase");
START_MONTAGE_INDEX = 0;
AIR_ATTACK_MONTAGE_INDEX = 1;
LAND_ATTACK_MONTAGE_INDEX = 2;
SLAM_DOWN_SPEED = -3500;
MAX_BLOCK_TIME = 1;
class CodeSkill_Feixue_SkillBurst02 extends CodeSkillBase_1.CodeSkillBase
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
    OnBegin(i)
    {
        this.KTe = 0;
        this.lzv = !1;
        this._zv = 0;
        this.uzv = !1;
        this.KTe = 1;
        this.SkillComp.PlaySkillMontage(START_MONTAGE_INDEX, "", 0; t =>
        {
            this.MJv(i, t)
        }; t =>
        {
            this.EJv(i, t)
        }) || this.EndSelf(i)
    }
    OnTick(t, i)
    {
        var s;
        2 === this.KTe && (s = this.Entity.GetComponent(229)) && (s.HasAllTag([40422668, -1867662364]) ? this.gzv(i) : this.uzv || (this.uzv = !0, s.HasAnyTag([-1898186757]) ? (this.lzv = !0; this.fzv(i)) : this.EndSelf(i)))
    }
    OnEnd(t)
    {
        this.Entity.GetComponent(3)?.Actor.CapsuleComponent?.SetCollisionResponseToChannel(2, 2);
        this.Entity.GetComponent(197)?.SetForceSpeed(Vector_1.Vector.ZeroVectorProxy)
    }
    EJv(t, i)
    {
        1 === this.KTe && (i ? this.EndSelf(t) : this.Czv(t))
    }
    MJv(t, i)
    {
        1 === this.KTe && (i ? this.EndSelf(t) : this.Czv(t))
    }
    Czv(i)
    {
        this.KTe = 2;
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
    fzv(t)
    {
        this.KTe = 3;
        this.SkillComp.PlaySkillMontage(LAND_ATTACK_MONTAGE_INDEX, "", 0, () =>
        {
            this.EndSelf(t)
        }, () =>
        {
            this.EndSelf(t)
        }) || this.EndSelf(t)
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
exports.CodeSkill_Feixue_SkillBurst02 = CodeSkill_Feixue_SkillBurst02;
//# sourceMappingURL=CodeSkill_Feixue_SkillBurst02.js.map
