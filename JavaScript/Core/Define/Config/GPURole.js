"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.GPURole = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class GPURole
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
    get SimpleCombatSubtypeId()
    {
        return this.simplecombatsubtypeid()
    }
    get RoleId()
    {
        return this.roleid()
    }
    get TemplateId()
    {
        return this.templateid()
    }
    get InitBuffs()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.initbuffsLength(); this.initbuffs, this)
    }
    get Prop()
    {
        return this.prop()
    }
    __init(t, i)
    {
        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsGPURole(t, i)
    {
        return (i || new GPURole).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    simplecombatsubtypeid()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    roleid()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    templateid()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetInitbuffsAt(t)
    {
        return this.initbuffs(t)
    }
    initbuffs(t)
    {
        var i = this.J7.__offset(this.z7, 12);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    initbuffsLength()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    initbuffsArray()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    prop()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.GPURole = GPURole;
//# sourceMappingURL=GPURole.js.map
