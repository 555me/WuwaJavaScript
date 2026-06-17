"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.AreaMapGroup = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
PosRectangle_1 = require("./SubType/PosRectangle");
class AreaMapGroup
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
    get MapId()
    {

        return this.mapid()
    }
    get BlockBorder()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.blockborderLength(); this.blockborder, this)
    }
    get InstanceDungeon()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.instancedungeonLength(); this.instancedungeon, this)
    }
    get UnlockCondition()
    {

        return this.unlockcondition()
    }
    __init(t, s)
    {

        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsAreaMapGroup(t, s)
    {

        return (s || new AreaMapGroup).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    mapid()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 8
    }
    GetBlockborderAt(t, s)
    {

        return this.blockborder(t)
    }
    blockborder(t, s)
    {

        var i = this.J7.__offset(this.z7, 8);
        return i ? (s || new PosRectangle_1.PosRectangle).__init(this.J7.__indirect(this.J7.__vector(this.z7 + i) + 4 * t); this.J7) : null
    }
    blockborderLength()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    GetInstancedungeonAt(t)
    {

        return this.instancedungeon(t)
    }
    instancedungeon(t)
    {

        var s = this.J7.__offset(this.z7, 10);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    instancedungeonLength()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    instancedungeonArray()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    unlockcondition()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.AreaMapGroup = AreaMapGroup;
//# sourceMappingURL=AreaMapGroup.js.map
