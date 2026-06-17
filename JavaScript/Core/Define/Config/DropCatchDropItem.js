"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.DropCatchDropItem = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class DropCatchDropItem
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
    get MoveSpeed()
    {

        return this.movespeed()
    }
    get Size()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.sizeLength(); this.size, this)
    }
    get EffectCommands()
    {

        return this.effectcommands()
    }
    get Score()
    {

        return this.score()
    }
    get Energy()
    {

        return this.energy()
    }
    get EffectType()
    {

        return this.effecttype()
    }
    get Name()
    {

        return this.name()
    }
    get Desc()
    {

        return this.desc()
    }
    get Icon()
    {

        return this.icon()
    }
    get Priority()
    {

        return this.priority()
    }
    get NiagaraType()
    {

        return this.niagaratype()
    }
    get ItemTemplate()
    {

        return this.itemtemplate()
    }
    __init(t, s)
    {

        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsDropCatchDropItem(t, s)
    {

        return (s || new DropCatchDropItem).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    movespeed()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readFloat32(this.z7 + t) : 0
    }
    GetSizeAt(t)
    {

        return this.size(t)
    }
    size(t)
    {

        var s = this.J7.__offset(this.z7, 8);
        return s ? this.J7.readFloat32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    sizeLength()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    sizeArray()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? new Float32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    effectcommands(t)
    {

        var s = this.J7.__offset(this.z7, 10);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    score()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    energy()
    {

        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    effecttype()
    {

        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    name(t)
    {

        var s = this.J7.__offset(this.z7, 18);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    desc(t)
    {

        var s = this.J7.__offset(this.z7, 20);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    icon(t)
    {

        var s = this.J7.__offset(this.z7, 22);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    priority()
    {

        var t = this.J7.__offset(this.z7, 24);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    niagaratype()
    {

        var t = this.J7.__offset(this.z7, 26);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    itemtemplate()
    {

        var t = this.J7.__offset(this.z7, 28);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.DropCatchDropItem = DropCatchDropItem;
//# sourceMappingURL=DropCatchDropItem.js.map
