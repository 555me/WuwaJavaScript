"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.TrackMarkUiPrefabConfig = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class TrackMarkUiPrefabConfig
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
    get Desc()
    {
        return this.desc()
    }
    get PrefabPath()
    {
        return this.prefabpath()
    }
    get UiOffset()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.uioffsetLength(); this.uioffset, this)
    }
    __init(t, i)
    {
        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsTrackMarkUiPrefabConfig(t, i)
    {
        return (i || new TrackMarkUiPrefabConfig).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    desc(t)
    {
        var i = this.J7.__offset(this.z7, 6);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    prefabpath(t)
    {
        var i = this.J7.__offset(this.z7, 8);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    GetUioffsetAt(t)
    {
        return this.uioffset(t)
    }
    uioffset(t)
    {
        var i = this.J7.__offset(this.z7, 10);
        return i ? this.J7.readFloat32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    uioffsetLength()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    uioffsetArray()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? new Float32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
}
exports.TrackMarkUiPrefabConfig = TrackMarkUiPrefabConfig;
//# sourceMappingURL=TrackMarkUiPrefabConfig.js.map
