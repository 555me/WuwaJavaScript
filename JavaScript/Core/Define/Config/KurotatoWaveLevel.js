"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.KurotatoWaveLevel = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class KurotatoWaveLevel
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
    get WaveRange()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.waverangeLength(); this.waverange, this)
    }
    get Icon()
    {

        return this.icon()
    }
    __init(t, e)
    {

        return this.z7 = t;
        this.J7 = e, this
    }
    static getRootAsKurotatoWaveLevel(t, e)
    {

        return (e || new KurotatoWaveLevel).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetWaverangeAt(t)
    {

        return this.waverange(t)
    }
    waverange(t)
    {

        var e = this.J7.__offset(this.z7, 6);
        return e ? this.J7.readInt32(this.J7.__vector(this.z7 + e) + 4 * t) : 0
    }
    waverangeLength()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    waverangeArray()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    icon(t)
    {

        var e = this.J7.__offset(this.z7, 8);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
}
exports.KurotatoWaveLevel = KurotatoWaveLevel;
//# sourceMappingURL=KurotatoWaveLevel.js.map
