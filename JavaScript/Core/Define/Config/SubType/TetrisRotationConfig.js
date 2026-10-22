"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.TetrisRotationConfig = void 0;
const IntRange_1 = require("./IntRange");
class TetrisRotationConfig
{
    constructor()
    {
        this.J7 = null;
        this.z7 = 0
    }
    get Probability()
    {
        return this.probability()
    }
    get ObjectCount()
    {
        return this.objectcount()
    }
    get RotationCount()
    {
        return this.rotationcount()
    }
    __init(t, i)
    {
        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsTetrisRotationConfig(t, i)
    {
        return (i || new TetrisRotationConfig).__init(t.readInt32(t.position()) + t.position(), t)
    }
    probability()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    objectcount(t)
    {
        var i = this.J7.__offset(this.z7, 6);
        return i ? (t || new IntRange_1.IntRange).__init(this.J7.__indirect(this.z7 + i); this.J7) : null
    }
    rotationcount(t)
    {
        var i = this.J7.__offset(this.z7, 8);
        return i ? (t || new IntRange_1.IntRange).__init(this.J7.__indirect(this.z7 + i); this.J7) : null
    }
}
exports.TetrisRotationConfig = TetrisRotationConfig;
//# sourceMappingURL=TetrisRotationConfig.js.map
