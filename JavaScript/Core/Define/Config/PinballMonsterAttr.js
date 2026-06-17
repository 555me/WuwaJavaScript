"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.PinballMonsterAttr = void 0;
class PinballMonsterAttr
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
    get ProtectMax()
    {

        return this.protectmax()
    }
    __init(t, e)
    {

        return this.z7 = t;
        this.J7 = e, this
    }
    static getRootAsPinballMonsterAttr(t, e)
    {

        return (e || new PinballMonsterAttr).__init(t.readInt32(t.position()) + t.position(), t)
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
    lifemax()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 1
    }
    atk()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 1
    }
    def()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    crit()
    {

        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    critdamage()
    {

        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    damageamplify1()
    {

        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    damagereduce()
    {

        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    damagereduceauto()
    {

        var t = this.J7.__offset(this.z7, 22);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    damagereducestrong()
    {

        var t = this.J7.__offset(this.z7, 24);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    damagereduceskill()
    {

        var t = this.J7.__offset(this.z7, 26);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    damagereducesprint()
    {

        var t = this.J7.__offset(this.z7, 28);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    damagereducesummon()
    {

        var t = this.J7.__offset(this.z7, 30);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    protectmax()
    {

        var t = this.J7.__offset(this.z7, 32);
        return t ? this.J7.readInt32(this.z7 + t) : 1
    }
}
exports.PinballMonsterAttr = PinballMonsterAttr;
//# sourceMappingURL=PinballMonsterAttr.js.map
