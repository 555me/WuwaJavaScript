"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlPassiveSkill = void 0;
class DangoBrawlPassiveSkill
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
    get IsOnly()
    {
        return this.isonly()
    }
    get PlayEffectId()
    {
        return this.playeffectid()
    }
    __init(t, s)
    {
        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsDangoBrawlPassiveSkill(t, s)
    {
        return (s || new DangoBrawlPassiveSkill).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    isonly()
    {
        var t = this.J7.__offset(this.z7, 6);
        return !!t && !!this.J7.readInt8(this.z7 + t)
    }
    playeffectid()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.DangoBrawlPassiveSkill = DangoBrawlPassiveSkill;
//# sourceMappingURL=DangoBrawlPassiveSkill.js.map
