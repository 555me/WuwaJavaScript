"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.MusicGameData = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class MusicGameData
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
    get BgmOffset()
    {

        return this.bgmoffset()
    }
    get Data()
    {

        return this.data()
    }
    __init(t, s)
    {

        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsMusicGameData(t, s)
    {

        return (s || new MusicGameData).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    bgmoffset()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readFloat32(this.z7 + t) : 0
    }
    data(t)
    {

        var s = this.J7.__offset(this.z7, 8);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
}
exports.MusicGameData = MusicGameData;
//# sourceMappingURL=MusicGameData.js.map
