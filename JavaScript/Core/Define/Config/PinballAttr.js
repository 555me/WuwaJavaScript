"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.PinballAttr = void 0;
class PinballAttr
{

    constructor()
    {

        this.J7 = null;
        this.z7 = 0
    }
    get Id()
    {

        return this.id()
    }
    get Life()
    {

        return this.life()
    }
    get BaseLife()
    {

        return this.baselife()
    }
    get LifeMax()
    {

        return this.lifemax()
    }
    get Atk()
    {

        return this.atk()
    }
    get Def()
    {

        return this.def()
    }
    get Crit()
    {

        return this.crit()
    }
    get CritDamage()
    {

        return this.critdamage()
    }
    get Energy()
    {

        return this.energy()
    }
    get EnergyMax()
    {

        return this.energymax()
    }
    get EnergyRecoverSpeed()
    {

        return this.energyrecoverspeed()
    }
    get EnergyEfficiency()
    {

        return this.energyefficiency()
    }
    get SprintEnergy()
    {

        return this.sprintenergy()
    }
    get SprintEnergyMax()
    {

        return this.sprintenergymax()
    }
    get SprintEnergyRecoverSpeed()
    {

        return this.sprintenergyrecoverspeed()
    }
    get SprintEnergyEfficiency()
    {

        return this.sprintenergyefficiency()
    }
    get FeverEnergy()
    {

        return this.feverenergy()
    }
    get FeverEnergyMax()
    {

        return this.feverenergymax()
    }
    get FeverEnergyRecoverSpeed()
    {

        return this.feverenergyrecoverspeed()
    }
    get FeverEnergyCostSpeed()
    {

        return this.feverenergycostspeed()
    }
    get FeverEnergyEfficiency()
    {

        return this.feverenergyefficiency()
    }
    get DamageChangeAuto()
    {

        return this.damagechangeauto()
    }
    get DamageChangeStrong()
    {

        return this.damagechangestrong()
    }
    get DamageChangeSkill()
    {

        return this.damagechangeskill()
    }
    get DamageChangeSprint()
    {

        return this.damagechangesprint()
    }
    get DamageChangeSummon()
    {

        return this.damagechangesummon()
    }
    get DamageChange()
    {

        return this.damagechange()
    }
    get DamageAmplify1()
    {

        return this.damageamplify1()
    }
    get DamageReduce()
    {

        return this.damagereduce()
    }
    get DamageReduceAuto()
    {

        return this.damagereduceauto()
    }
    get DamageReduceStrong()
    {

        return this.damagereducestrong()
    }
    get DamageReduceSkill()
    {

        return this.damagereduceskill()
    }
    get DamageReduceSprint()
    {

        return this.damagereducesprint()
    }
    get DamageReduceSummon()
    {

        return this.damagereducesummon()
    }
    get HealEfficiency()
    {

        return this.healefficiency()
    }
    get ProtectEfficiency()
    {

        return this.protectefficiency()
    }
    get ProtectMax()
    {

        return this.protectmax()
    }
    __init(t, e)
    {

        return this.z7 = t;
        this.J7 = e, this
    }
    static getRootAsPinballAttr(t, e)
    {

        return (e || new PinballAttr).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    life()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 1
    }
    baselife()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 1
    }
    lifemax()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 1
    }
    atk()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 1
    }
    def()
    {

        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    crit()
    {

        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    critdamage()
    {

        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    energy()
    {

        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    energymax()
    {

        var t = this.J7.__offset(this.z7, 22);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    energyrecoverspeed()
    {

        var t = this.J7.__offset(this.z7, 24);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    energyefficiency()
    {

        var t = this.J7.__offset(this.z7, 26);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    sprintenergy()
    {

        var t = this.J7.__offset(this.z7, 28);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    sprintenergymax()
    {

        var t = this.J7.__offset(this.z7, 30);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    sprintenergyrecoverspeed()
    {

        var t = this.J7.__offset(this.z7, 32);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    sprintenergyefficiency()
    {

        var t = this.J7.__offset(this.z7, 34);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    feverenergy()
    {

        var t = this.J7.__offset(this.z7, 36);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    feverenergymax()
    {

        var t = this.J7.__offset(this.z7, 38);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    feverenergyrecoverspeed()
    {

        var t = this.J7.__offset(this.z7, 40);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    feverenergycostspeed()
    {

        var t = this.J7.__offset(this.z7, 42);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    feverenergyefficiency()
    {

        var t = this.J7.__offset(this.z7, 44);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    damagechangeauto()
    {

        var t = this.J7.__offset(this.z7, 46);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    damagechangestrong()
    {

        var t = this.J7.__offset(this.z7, 48);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    damagechangeskill()
    {

        var t = this.J7.__offset(this.z7, 50);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    damagechangesprint()
    {

        var t = this.J7.__offset(this.z7, 52);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    damagechangesummon()
    {

        var t = this.J7.__offset(this.z7, 54);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    damagechange()
    {

        var t = this.J7.__offset(this.z7, 56);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    damageamplify1()
    {

        var t = this.J7.__offset(this.z7, 58);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    damagereduce()
    {

        var t = this.J7.__offset(this.z7, 60);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    damagereduceauto()
    {

        var t = this.J7.__offset(this.z7, 62);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    damagereducestrong()
    {

        var t = this.J7.__offset(this.z7, 64);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    damagereduceskill()
    {

        var t = this.J7.__offset(this.z7, 66);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    damagereducesprint()
    {

        var t = this.J7.__offset(this.z7, 68);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    damagereducesummon()
    {

        var t = this.J7.__offset(this.z7, 70);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    healefficiency()
    {

        var t = this.J7.__offset(this.z7, 72);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    protectefficiency()
    {

        var t = this.J7.__offset(this.z7, 74);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    protectmax()
    {

        var t = this.J7.__offset(this.z7, 76);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.PinballAttr = PinballAttr;
//# sourceMappingURL=PinballAttr.js.map
