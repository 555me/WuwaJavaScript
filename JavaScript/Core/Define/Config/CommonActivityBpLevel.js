"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CommonActivityBpLevel = void 0;
class CommonActivityBpLevel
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
    get GroupId()
    {
        return this.groupid()
    }
    get Level()
    {
        return this.level()
    }
    get NeedExp()
    {
        return this.needexp()
    }
    get LimitSaveBit()
    {
        return this.limitsavebit()
    }
    get PaidSaveBit()
    {
        return this.paidsavebit()
    }
    get LimitDropId()
    {
        return this.limitdropid()
    }
    get PaidDropId()
    {
        return this.paiddropid()
    }
    get IsGrand()
    {
        return this.isgrand()
    }
    __init(t, i)
    {
        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsCommonActivityBpLevel(t, i)
    {
        return (i || new CommonActivityBpLevel).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    groupid()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    level()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    needexp()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt64(this.z7 + t) : BigInt("0")
    }
    limitsavebit()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    paidsavebit()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    limitdropid()
    {
        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    paiddropid()
    {
        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    isgrand()
    {
        var t = this.J7.__offset(this.z7, 20);
        return !!t && !!this.J7.readInt8(this.z7 + t)
    }
}
exports.CommonActivityBpLevel = CommonActivityBpLevel;
//# sourceMappingURL=CommonActivityBpLevel.js.map
