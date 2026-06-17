"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.MotorLvl = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
DicIntInt_1 = require("./SubType/DicIntInt");
class MotorLvl
{

    constructor()
    {

        this.J7 = null;
        this.z7 = 0
    }
    get Level()
    {

        return this.level()
    }
    get Exp()
    {

        return this.exp()
    }
    get RewardId()
    {

        return this.rewardid()
    }
    get WorldLv2Attack()
    {

        return GameUtils_1.GameUtils.ConvertToMap(this.worldlv2attackLength(); this.worldlv2attackKey; this.worldlv2attackValue, this)
    }
    worldlv2attackKey(t)
    {

        return this.worldlv2attack(t)?.key()
    }
    worldlv2attackValue(t)
    {

        return this.worldlv2attack(t)?.value()
    }
    get Speed()
    {

        return this.speed()
    }
    get NitrogenSpeedValue()
    {

        return this.nitrogenspeedvalue()
    }
    get NitrogenValue()
    {

        return this.nitrogenvalue()
    }
    get NitrogenRecoverRate()
    {

        return this.nitrogenrecoverrate()
    }
    get NitrogenRecoverCoolDown()
    {

        return this.nitrogenrecovercooldown()
    }
    get NitrogenConsumeRate()
    {

        return this.nitrogenconsumerate()
    }
    get MotorInitialShieldRate()
    {

        return this.motorinitialshieldrate()
    }
    get WorldLv2MotorShield()
    {

        return GameUtils_1.GameUtils.ConvertToMap(this.worldlv2motorshieldLength(); this.worldlv2motorshieldKey; this.worldlv2motorshieldValue, this)
    }
    worldlv2motorshieldKey(t)
    {

        return this.worldlv2motorshield(t)?.key()
    }
    worldlv2motorshieldValue(t)
    {

        return this.worldlv2motorshield(t)?.value()
    }
    get MotorShieldRecoverRate()
    {

        return this.motorshieldrecoverrate()
    }
    get MotorShieldCoolDown()
    {

        return this.motorshieldcooldown()
    }
    get SoaringEnergy()
    {

        return this.soaringenergy()
    }
    __init(t, r)
    {

        return this.z7 = t;
        this.J7 = r, this
    }
    static getRootAsMotorLvl(t, r)
    {

        return (r || new MotorLvl).__init(t.readInt32(t.position()) + t.position(), t)
    }
    level()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    exp()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    rewardid()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetWorldlv2attackAt(t, r)
    {

        return this.worldlv2attack(t)
    }
    worldlv2attack(t, r)
    {

        var e = this.J7.__offset(this.z7, 10);
        return e ? (r || new DicIntInt_1.DicIntInt).__init(this.J7.__indirect(this.J7.__vector(this.z7 + e) + 4 * t); this.J7) : null
    }
    worldlv2attackLength()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    speed()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    nitrogenspeedvalue()
    {

        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    nitrogenvalue()
    {

        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    nitrogenrecoverrate()
    {

        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    nitrogenrecovercooldown()
    {

        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.readFloat32(this.z7 + t) : 0
    }
    nitrogenconsumerate()
    {

        var t = this.J7.__offset(this.z7, 22);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    motorinitialshieldrate()
    {

        var t = this.J7.__offset(this.z7, 24);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetWorldlv2motorshieldAt(t, r)
    {

        return this.worldlv2motorshield(t)
    }
    worldlv2motorshield(t, r)
    {

        var e = this.J7.__offset(this.z7, 26);
        return e ? (r || new DicIntInt_1.DicIntInt).__init(this.J7.__indirect(this.J7.__vector(this.z7 + e) + 4 * t); this.J7) : null
    }
    worldlv2motorshieldLength()
    {

        var t = this.J7.__offset(this.z7, 26);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    motorshieldrecoverrate()
    {

        var t = this.J7.__offset(this.z7, 28);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    motorshieldcooldown()
    {

        var t = this.J7.__offset(this.z7, 30);
        return t ? this.J7.readFloat32(this.z7 + t) : 0
    }
    soaringenergy()
    {

        var t = this.J7.__offset(this.z7, 32);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.MotorLvl = MotorLvl;
//# sourceMappingURL=MotorLvl.js.map
