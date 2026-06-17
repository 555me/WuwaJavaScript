"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.KurotatoGeneralGrowth = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
DicStringFloat_1 = require("./SubType/DicStringFloat");
class KurotatoGeneralGrowth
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
    get ActiveWaveId()
    {

        return this.activewaveid()
    }
    get PropertyGrowth()
    {

        return GameUtils_1.GameUtils.ConvertToMap(this.propertygrowthLength(); this.propertygrowthKey; this.propertygrowthValue, this)
    }
    propertygrowthKey(t)
    {

        return this.propertygrowth(t)?.key()
    }
    propertygrowthValue(t)
    {

        return this.propertygrowth(t)?.value()
    }
    __init(t, r)
    {

        return this.z7 = t;
        this.J7 = r, this
    }
    static getRootAsKurotatoGeneralGrowth(t, r)
    {

        return (r || new KurotatoGeneralGrowth).__init(t.readInt32(t.position()) + t.position(), t)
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
    activewaveid()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 1
    }
    GetPropertygrowthAt(t, r)
    {

        return this.propertygrowth(t)
    }
    propertygrowth(t, r)
    {

        var e = this.J7.__offset(this.z7, 10);
        return e ? (r || new DicStringFloat_1.DicStringFloat).__init(this.J7.__indirect(this.J7.__vector(this.z7 + e) + 4 * t); this.J7) : null
    }
    propertygrowthLength()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
}
exports.KurotatoGeneralGrowth = KurotatoGeneralGrowth;
//# sourceMappingURL=KurotatoGeneralGrowth.js.map
