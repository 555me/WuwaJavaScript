"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.KSCDamage = void 0;
class KSCDamage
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
    get KscGameplayType()
    {
        return this.kscgameplaytype()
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
    get MainDamageType()
    {
        return this.maindamagetype()
    }
    get SubDamageType()
    {
        return this.subdamagetype()
    }
    get RelatedProperty1()
    {
        return this.relatedproperty1()
    }
    get Amplify1()
    {
        return this.amplify1()
    }
    get MainDamageType1()
    {
        return this.maindamagetype1()
    }
    get SubDamageType1()
    {
        return this.subdamagetype1()
    }
    get RelatedProperty2()
    {
        return this.relatedproperty2()
    }
    get Amplify2()
    {
        return this.amplify2()
    }
    get MainDamageType2()
    {
        return this.maindamagetype2()
    }
    get SubDamageType2()
    {
        return this.subdamagetype2()
    }
    get RelatedProperty3()
    {
        return this.relatedproperty3()
    }
    get Amplify3()
    {
        return this.amplify3()
    }
    get MainDamageType3()
    {
        return this.maindamagetype3()
    }
    get SubDamageType3()
    {
        return this.subdamagetype3()
    }
    get Knocked()
    {
        return this.knocked()
    }
    get CritAttrType()
    {
        return this.critattrtype()
    }
    __init(t, e)
    {
        return this.z7 = t;
        this.J7 = e, this
    }
    static getRootAsKSCDamage(t, e)
    {
        return (e || new KSCDamage).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readFloat64(this.z7 + t) : 0
    }
    kscgameplaytype()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    calculatetype()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    element()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    relatedproperty()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 7
    }
    amplify()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    maindamagetype()
    {
        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    subdamagetype()
    {
        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    relatedproperty1()
    {
        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.readInt32(this.z7 + t) : 7
    }
    amplify1()
    {
        var t = this.J7.__offset(this.z7, 22);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    maindamagetype1()
    {
        var t = this.J7.__offset(this.z7, 24);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    subdamagetype1()
    {
        var t = this.J7.__offset(this.z7, 26);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    relatedproperty2()
    {
        var t = this.J7.__offset(this.z7, 28);
        return t ? this.J7.readInt32(this.z7 + t) : 7
    }
    amplify2()
    {
        var t = this.J7.__offset(this.z7, 30);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    maindamagetype2()
    {
        var t = this.J7.__offset(this.z7, 32);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    subdamagetype2()
    {
        var t = this.J7.__offset(this.z7, 34);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    relatedproperty3()
    {
        var t = this.J7.__offset(this.z7, 36);
        return t ? this.J7.readInt32(this.z7 + t) : 7
    }
    amplify3()
    {
        var t = this.J7.__offset(this.z7, 38);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    maindamagetype3()
    {
        var t = this.J7.__offset(this.z7, 40);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    subdamagetype3()
    {
        var t = this.J7.__offset(this.z7, 42);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    knocked()
    {
        var t = this.J7.__offset(this.z7, 44);
        return !!t && !!this.J7.readInt8(this.z7 + t)
    }
    critattrtype()
    {
        var t = this.J7.__offset(this.z7, 46);
        return t ? this.J7.readInt32(this.z7 + t) : 8
    }
}
exports.KSCDamage = KSCDamage;
//# sourceMappingURL=KSCDamage.js.map
