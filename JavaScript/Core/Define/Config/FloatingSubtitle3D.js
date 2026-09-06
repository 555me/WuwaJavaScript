"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.FloatingSubtitle3D = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class FloatingSubtitle3D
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
    get TextKey()
    {
        return this.textkey()
    }
    get Color()
    {
        return this.color()
    }
    get Size()
    {
        return this.size()
    }
    get Audio()
    {
        return this.audio()
    }
    __init(t, i)
    {
        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsFloatingSubtitle3D(t, i)
    {
        return (i || new FloatingSubtitle3D).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    textkey(t)
    {
        var i = this.J7.__offset(this.z7, 6);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    color(t)
    {
        var i = this.J7.__offset(this.z7, 8);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    size()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readFloat32(this.z7 + t) : 0
    }
    audio(t)
    {
        var i = this.J7.__offset(this.z7, 12);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
}
exports.FloatingSubtitle3D = FloatingSubtitle3D;
//# sourceMappingURL=FloatingSubtitle3D.js.map
