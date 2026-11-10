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
        this.Ezv = !1;
        this.lzv = !1;
        this._zv = 0;
        this.uzv = !1;
        this.Izv = !1;
        this.Tzv = void 0;
        this.Rzv = () =>
        {
            this.wzv(2, SLOPE_MONTAGE_INDEX)
        };
        this.Lzv = () =>
        {
            this.wzv(3, VERTICAL_MONTAGE_INDEX)
        }
    }
    OnBegin(t)
    {
        this.KTe = 0;
        this.Ezv = !1;
        this.lzv = !1;
        this._zv = 0;
        this.uzv = !1;
        this.Tzv = t;
        this.KTe = 1;
        this.SkillComp.PlaySkillMontage(INITIAL_MONTAGE_INDEX, "", 0, () =>
        {
            this.bzv(t)
        }) ? this.Pzv() : this.EndSelf(t)
    }
    OnTick(t, i)
    {
        var s;
        2 !== this.KTe && 3 !== this.KTe || (s = this.Entity.GetComponent(227)) && (s.HasAllTag([40422668, -1867662364]) ? this.gzv(i) : this.uzv || (this.uzv = !0, s.HasAnyTag([-1898186757]) ? (this.lzv = !0; this.fzv(i)) : this.EndSelf(i)))
    }
    OnEnd(t)
    {
        this.Dzv();
        this.Tzv = void 0;
        this.Entity.GetComponent(3)?.Actor.CapsuleComponent?.SetCollisionResponseToChannel(2, 2)
    }
    bzv(t)
    {
        this.Ezv || this.EndSelf(t)
    }
    Pzv()
    {
        var t = this.Entity.GetComponent(19);
        t && (t.AddGameplayEventListener(1911100074; this.Rzv), t.AddGameplayEventListener(1699273796; this.Lzv); this.Izv = !0)
    }
    Dzv()
    {
        var t;
        this.Izv && (this.Izv = !1, (t = this.Entity.GetComponent(19))?.RemoveGameplayEventListener(1911100074; this.Rzv), t?.RemoveGameplayEventListener(1699273796; this.Lzv))
    }
    wzv(t, i)
    {
        const s = this.Tzv;
        !s || this.Ezv || (this.Ezv = !0; this.Dzv(); this.KTe = t; this.SkillComp.PlaySkillMontage(i, "", 0; t =>
        {
            this.Azv(s, t)
        }, () =>
        {
            this.Uzv(s)
        })) || this.EndSelf(s)
    }
    Azv(t, i)
    {
        i && this.lzv || this.EndSelf(t)
    }
    Uzv(t)
    {
        this.lzv || this.EndSelf(t)
    }
    fzv(t)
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
    gzv(t)
    {
        this.Entity.GetComponent(197)?.CharacterMovement?.Kuro_GetBlockActorWhenMove() instanceof UE.StaticMeshActor ? (this._zv += UE.GameplayStatics.GetWorldDeltaSeconds(GlobalData_1.GlobalData.World); this._zv > MAX_BLOCK_TIME && this.EndSelf(t)) : this._zv = 0
    }
}
exports.CodeSkill_Feixue_AirAttack_Common = CodeSkill_Feixue_AirAttack_Common;
//# sourceMappingURL=CodeSkill_Feixue_AirAttack_Common.js.map
