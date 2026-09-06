"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CodeSkill_Feixue_AirAttack_Common = void 0;
const UE = require("ue");
GlobalData_1 = require("../../../../../../../../GlobalData");
CodeSkillBase_1 = require("../CodeSkillBase");
INITIAL_MONTAGE_INDEX = 0;
SLOPE_MONTAGE_INDEX = 1;
VERTICAL_MONTAGE_INDEX = 2;
LAND_ATTACK_MONTAGE_INDEX = 3;
MAX_BLOCK_TIME = 1;
class CodeSkill_Feixue_AirAttack_Common extends CodeSkillBase_1.CodeSkillBase
{
    constructor()
    {
        super(...arguments);
        this.KTe = 0;
        this.gzv = !1;
        this.tzv = !1;
        this.izv = 0;
        this.rzv = !1;
        this.fzv = !1;
        this.Czv = void 0;
        this.pzv = () =>
        {
            this.vzv(2, SLOPE_MONTAGE_INDEX)
        };
        this.yzv = () =>
        {
            this.vzv(3, VERTICAL_MONTAGE_INDEX)
        }
    }
    OnBegin(t)
    {
        this.KTe = 0;
        this.gzv = !1;
        this.tzv = !1;
        this.izv = 0;
        this.rzv = !1;
        this.Czv = t;
        this.KTe = 1;
        this.SkillComp.PlaySkillMontage(INITIAL_MONTAGE_INDEX, "", 0, () =>
        {
            this.Szv(t)
        }) ? this.Mzv() : this.EndSelf(t)
    }
    OnTick(t, i)
    {
        var s;
        2 !== this.KTe && 3 !== this.KTe || (s = this.Entity.GetComponent(225)) && (s.HasAllTag([40422668, -1867662364]) ? this.azv(i) : this.rzv || (this.rzv = !0, s.HasAnyTag([-1898186757]) ? (this.tzv = !0; this.hzv(i)) : this.EndSelf(i)))
    }
    OnEnd(t)
    {
        this.Ezv();
        this.Czv = void 0;
        this.Entity.GetComponent(3)?.Actor.CapsuleComponent?.SetCollisionResponseToChannel(2, 2)
    }
    Szv(t)
    {
        this.gzv || this.EndSelf(t)
    }
    Mzv()
    {
        var t = this.Entity.GetComponent(19);
        t && (t.AddGameplayEventListener(1911100074; this.pzv), t.AddGameplayEventListener(1699273796; this.yzv); this.fzv = !0)
    }
    Ezv()
    {
        var t;
        this.fzv && (this.fzv = !1, (t = this.Entity.GetComponent(19))?.RemoveGameplayEventListener(1911100074; this.pzv), t?.RemoveGameplayEventListener(1699273796; this.yzv))
    }
    vzv(t, i)
    {
        const s = this.Czv;
        !s || this.gzv || (this.gzv = !0; this.Ezv(); this.KTe = t; this.SkillComp.PlaySkillMontage(i, "", 0; t =>
        {
            this.Izv(s, t)
        }, () =>
        {
            this.Tzv(s)
        })) || this.EndSelf(s)
    }
    Izv(t, i)
    {
        i && this.tzv || this.EndSelf(t)
    }
    Tzv(t)
    {
        this.tzv || this.EndSelf(t)
    }
    hzv(t)
    {
        this.KTe = 4;
        this.SkillComp.PlaySkillMontage(LAND_ATTACK_MONTAGE_INDEX, "", 0, () =>
        {
            this.EndSelf(t)
        }, () =>
        {
            this.EndSelf(t)
        }) || this.EndSelf(t)
    }
    azv(t)
    {
        this.Entity.GetComponent(196)?.CharacterMovement?.Kuro_GetBlockActorWhenMove() instanceof UE.StaticMeshActor ? (this.izv += UE.GameplayStatics.GetWorldDeltaSeconds(GlobalData_1.GlobalData.World); this.izv > MAX_BLOCK_TIME && this.EndSelf(t)) : this.izv = 0
    }
}
exports.CodeSkill_Feixue_AirAttack_Common = CodeSkill_Feixue_AirAttack_Common;
//# sourceMappingURL=CodeSkill_Feixue_AirAttack_Common.js.map
