"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.AkiEntitySource = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class AkiEntitySource
{
    constructor()
    {
        this.J7 = null;
        this.z7 = 0
    }
    get SourceId()
    {
        return this.sourceid()
    }
    get MapPath()
    {
        return this.mappath()
    }
    get LoadMapMode()
    {
        return this.loadmapmode()
    }
    get IgnoreWorldOrigin()
    {
        return this.ignoreworldorigin()
    }
    __init(t, i)
    {
        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsAkiEntitySource(t, i)
    {
        return (i || new AkiEntitySource).__init(t.readInt32(t.position()) + t.position(), t)
    }
    sourceid()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    mappath(t)
    {
        var i = this.J7.__offset(this.z7, 6);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    loadmapmode()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    ignoreworldorigin()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.AkiEntitySource = AkiEntitySource;
//# sourceMappingURL=AkiEntitySource.js.map
