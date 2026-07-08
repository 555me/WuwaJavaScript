"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SheriffCriminal = void 0;
class SheriffCriminal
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
    get InitIdentityId()
    {
        return this.initidentityid()
    }
    get SheriffAnomalyId()
    {
        return this.sheriffanomalyid()
    }
    get DropId()
    {
        return this.dropid()
    }
    get Priority()
    {
        return this.priority()
    }
    __init(t, i)
    {
        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsSheriffCriminal(t, i)
    {
        return (i || new SheriffCriminal).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    initidentityid()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    sheriffanomalyid()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    dropid()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    priority()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.SheriffCriminal = SheriffCriminal;
//# sourceMappingURL=SheriffCriminal.js.map
