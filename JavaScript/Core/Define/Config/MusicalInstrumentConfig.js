"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MusicalInstrumentConfig = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class MusicalInstrumentConfig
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
    get InstrumentType()
    {
        return this.instrumenttype()
    }
    get KeyConfigs()
    {
        return this.keyconfigs()
    }
    __init(t, s)
    {
        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsMusicalInstrumentConfig(t, s)
    {
        return (s || new MusicalInstrumentConfig).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    instrumenttype()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    keyconfigs(t)
    {
        var s = this.J7.__offset(this.z7, 8);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
}
exports.MusicalInstrumentConfig = MusicalInstrumentConfig;
//# sourceMappingURL=MusicalInstrumentConfig.js.map
