"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.GiantLevelUnlock = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class GiantLevelUnlock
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
    get EcoType()
    {
        return this.ecotype()
    }
    get Level()
    {
        return this.level()
    }
    get PreUnlockDesc()
    {
        return this.preunlockdesc()
    }
    get PostUnlockDesc1()
    {
        return this.postunlockdesc1()
    }
    get PostUnlockDesc2()
    {
        return this.postunlockdesc2()
    }
    get NodeUnlockDesc()
    {
        return this.nodeunlockdesc()
    }
    get PicWeight()
    {
        return this.picweight()
    }
    __init(t, s)
    {
        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsGiantLevelUnlock(t, s)
    {
        return (s || new GiantLevelUnlock).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    ecotype()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    level()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    preunlockdesc(t)
    {
        var s = this.J7.__offset(this.z7, 10);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    postunlockdesc1(t)
    {
        var s = this.J7.__offset(this.z7, 12);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    postunlockdesc2(t)
    {
        var s = this.J7.__offset(this.z7, 14);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    nodeunlockdesc(t)
    {
        var s = this.J7.__offset(this.z7, 16);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    picweight()
    {
        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.GiantLevelUnlock = GiantLevelUnlock;
//# sourceMappingURL=GiantLevelUnlock.js.map
