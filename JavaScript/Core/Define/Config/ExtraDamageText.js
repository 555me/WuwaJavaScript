"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ExtraDamageText = void 0;
class ExtraDamageText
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
    get DamageTextId()
    {
        return this.damagetextid()
    }
    get DamageTextAreaId()
    {
        return this.damagetextareaid()
    }
    __init(t, e)
    {
        return this.z7 = t;
        this.J7 = e, this
    }
    static getRootAsExtraDamageText(t, e)
    {
        return (e || new ExtraDamageText).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    damagetextid()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 1
    }
    damagetextareaid()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 1
    }
}
exports.ExtraDamageText = ExtraDamageText;
//# sourceMappingURL=ExtraDamageText.js.map
