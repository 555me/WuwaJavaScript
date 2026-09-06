"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlProGroup = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
ProAddEntry_1 = require("./SubType/ProAddEntry");
class DangoBrawlProGroup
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
    get InitAttr()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.initattrLength(); this.initattr, this)
    }
    __init(t, r)
    {
        return this.z7 = t;
        this.J7 = r, this
    }
    static getRootAsDangoBrawlProGroup(t, r)
    {
        return (r || new DangoBrawlProGroup).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetInitattrAt(t, r)
    {
        return this.initattr(t)
    }
    initattr(t, r)
    {
        var i = this.J7.__offset(this.z7, 6);
        return i ? (r || new ProAddEntry_1.ProAddEntry).__init(this.J7.__indirect(this.J7.__vector(this.z7 + i) + 4 * t); this.J7) : null
    }
    initattrLength()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
}
exports.DangoBrawlProGroup = DangoBrawlProGroup;
//# sourceMappingURL=DangoBrawlProGroup.js.map
