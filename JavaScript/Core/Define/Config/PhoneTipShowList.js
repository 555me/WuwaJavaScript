"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.PhoneTipShowList = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class PhoneTipShowList
{

    constructor()
    {

        this.J7 = null;
        this.z7 = 0
    }
    get DungeonSubType()
    {

        return this.dungeonsubtype()
    }
    get WorldDungeonSubTypeList()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.worlddungeonsubtypelistLength(); this.worlddungeonsubtypelist, this)
    }
    __init(t, s)
    {

        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsPhoneTipShowList(t, s)
    {

        return (s || new PhoneTipShowList).__init(t.readInt32(t.position()) + t.position(), t)
    }
    dungeonsubtype()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetWorlddungeonsubtypelistAt(t)
    {

        return this.worlddungeonsubtypelist(t)
    }
    worlddungeonsubtypelist(t)
    {

        var s = this.J7.__offset(this.z7, 6);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    worlddungeonsubtypelistLength()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    worlddungeonsubtypelistArray()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
}
exports.PhoneTipShowList = PhoneTipShowList;
//# sourceMappingURL=PhoneTipShowList.js.map
