"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.PinballDamage = void 0;
class PinballDamage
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
    get CalculateType()
    {

        return this.calculatetype()
    }
    get Element()
    {

        return this.element()
    }
    get RelatedProperty()
    {

        return this.relatedproperty()
    }
    get Amplify()
    {

        return this.amplify()
    }
    get BaseValue()
    {

        return this.basevalue()
    }
    get IsRecordedCombo()
    {

        return this.isrecordedcombo()
    }
    get RecoverSkillEnergy()
    {

        return this.recoverskillenergy()
    }
    get IsRecoverTeamSkillEnergy()
    {

        return this.isrecoverteamskillenergy()
    }
    get RecoverSprintEnergy()
    {

        return this.recoversprintenergy()
    }
    get RecoverFeverEnergy()
    {

        return this.recoverfeverenergy()
    }
    __init(t, e)
    {

        return this.z7 = t;
        this.J7 = e, this
    }
    static getRootAsPinballDamage(t, e)
    {

        return (e || new PinballDamage).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readFloat64(this.z7 + t) : 0
    }
    calculatetype()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    element()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    relatedproperty()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 7
    }
    amplify()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    basevalue()
    {

        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    isrecordedcombo()
    {

        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    recoverskillenergy()
    {

        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    isrecoverteamskillenergy()
    {

        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    recoversprintenergy()
    {

        var t = this.J7.__offset(this.z7, 22);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    recoverfeverenergy()
    {

        var t = this.J7.__offset(this.z7, 24);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.PinballDamage = PinballDamage;
//# sourceMappingURL=PinballDamage.js.map
