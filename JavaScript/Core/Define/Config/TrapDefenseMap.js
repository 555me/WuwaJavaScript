"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.TrapDefenseMap = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class TrapDefenseMap
{

    constructor()
    {

        this.J7 = null;
        this.z7 = 0
    }
    get MapId()
    {

        return this.mapid()
    }
    get CenterOffset()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.centeroffsetLength(); this.centeroffset, this)
    }
    get UiOffset()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.uioffsetLength(); this.uioffset, this)
    }
    get BigMapUiOffset()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.bigmapuioffsetLength(); this.bigmapuioffset, this)
    }
    get MiniMapScale()
    {

        return this.minimapscale()
    }
    get MapScale()
    {

        return this.mapscale()
    }
    get MiniMapResourcePath()
    {

        return this.minimapresourcepath()
    }
    get MiniMapLightResourcePath()
    {

        return this.minimaplightresourcepath()
    }
    get MapResourcePath()
    {

        return this.mapresourcepath()
    }
    __init(t, s)
    {

        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsTrapDefenseMap(t, s)
    {

        return (s || new TrapDefenseMap).__init(t.readInt32(t.position()) + t.position(), t)
    }
    mapid()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetCenteroffsetAt(t)
    {

        return this.centeroffset(t)
    }
    centeroffset(t)
    {

        var s = this.J7.__offset(this.z7, 6);
        return s ? this.J7.readFloat32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    centeroffsetLength()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    centeroffsetArray()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? new Float32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetUioffsetAt(t)
    {

        return this.uioffset(t)
    }
    uioffset(t)
    {

        var s = this.J7.__offset(this.z7, 8);
        return s ? this.J7.readFloat32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    uioffsetLength()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    uioffsetArray()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? new Float32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetBigmapuioffsetAt(t)
    {

        return this.bigmapuioffset(t)
    }
    bigmapuioffset(t)
    {

        var s = this.J7.__offset(this.z7, 10);
        return s ? this.J7.readFloat32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    bigmapuioffsetLength()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    bigmapuioffsetArray()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? new Float32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    minimapscale()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readFloat32(this.z7 + t) : 1
    }
    mapscale()
    {

        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readFloat32(this.z7 + t) : 1
    }
    minimapresourcepath(t)
    {

        var s = this.J7.__offset(this.z7, 16);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    minimaplightresourcepath(t)
    {

        var s = this.J7.__offset(this.z7, 18);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    mapresourcepath(t)
    {

        var s = this.J7.__offset(this.z7, 20);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
}
exports.TrapDefenseMap = TrapDefenseMap;
//# sourceMappingURL=TrapDefenseMap.js.map
