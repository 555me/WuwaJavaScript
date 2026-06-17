"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.MapRoadWays = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class MapRoadWays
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
    get ShowDungeonList()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.showdungeonlistLength(); this.showdungeonlist, this)
    }
    get RoadBuildId()
    {

        return this.roadbuildid()
    }
    get UiPosition()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.uipositionLength(); this.uiposition, this)
    }
    get UiScale()
    {

        return this.uiscale()
    }
    get ResourcePath()
    {

        return this.resourcepath()
    }
    get FogIdArray()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.fogidarrayLength(); this.fogidarray, this)
    }
    __init(t, i)
    {

        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsMapRoadWays(t, i)
    {

        return (i || new MapRoadWays).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    mapid()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetShowdungeonlistAt(t)
    {

        return this.showdungeonlist(t)
    }
    showdungeonlist(t)
    {

        var i = this.J7.__offset(this.z7, 8);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    showdungeonlistLength()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    showdungeonlistArray()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    roadbuildid()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetUipositionAt(t)
    {

        return this.uiposition(t)
    }
    uiposition(t)
    {

        var i = this.J7.__offset(this.z7, 12);
        return i ? this.J7.readFloat32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    uipositionLength()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    uipositionArray()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? new Float32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    uiscale()
    {

        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readFloat32(this.z7 + t) : 1
    }
    resourcepath(t)
    {

        var i = this.J7.__offset(this.z7, 16);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    GetFogidarrayAt(t)
    {

        return this.fogidarray(t)
    }
    fogidarray(t)
    {

        var i = this.J7.__offset(this.z7, 18);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    fogidarrayLength()
    {

        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    fogidarrayArray()
    {

        var t = this.J7.__offset(this.z7, 18);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
}
exports.MapRoadWays = MapRoadWays;
//# sourceMappingURL=MapRoadWays.js.map
