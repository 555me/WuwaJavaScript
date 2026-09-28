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
    get SizeEn()
    {
        return this.sizeen()
    }
    get SizeJa()
    {
        return this.sizeja()
    }
    get SizeKo()
    {
        return this.sizeko()
    }
    get SizeRu()
    {
        return this.sizeru()
    }
    get SizeZhHant()
    {
        return this.sizezhhant()
    }
    get SizeDe()
    {
        return this.sizede()
    }
    get SizeEs()
    {
        return this.sizees()
    }
    get SizePt()
    {
        return this.sizept()
    }
    get SizeIdn()
    {
        return this.sizeidn()
    }
    get SizeFr()
    {
        return this.sizefr()
    }
    get SizeVi()
    {
        return this.sizevi()
    }
    get SizeTh()
    {
        return this.sizeth()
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
    sizeen()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readFloat32(this.z7 + t) : 0
    }
    sizeja()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readFloat32(this.z7 + t) : 0
    }
    sizeko()
    {
        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readFloat32(this.z7 + t) : 0
    }
    sizeru()
    {
        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.readFloat32(this.z7 + t) : 0
    }
    sizezhhant()
    {
        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.readFloat32(this.z7 + t) : 0
    }
    sizede()
    {
        var t = this.J7.__offset(this.z7, 22);
        return t ? this.J7.readFloat32(this.z7 + t) : 0
    }
    sizees()
    {
        var t = this.J7.__offset(this.z7, 24);
        return t ? this.J7.readFloat32(this.z7 + t) : 0
    }
    sizept()
    {
        var t = this.J7.__offset(this.z7, 26);
        return t ? this.J7.readFloat32(this.z7 + t) : 0
    }
    sizeidn()
    {
        var t = this.J7.__offset(this.z7, 28);
        return t ? this.J7.readFloat32(this.z7 + t) : 0
    }
    sizefr()
    {
        var t = this.J7.__offset(this.z7, 30);
        return t ? this.J7.readFloat32(this.z7 + t) : 0
    }
    sizevi()
    {
        var t = this.J7.__offset(this.z7, 32);
        return t ? this.J7.readFloat32(this.z7 + t) : 0
    }
    sizeth()
    {
        var t = this.J7.__offset(this.z7, 34);
        return t ? this.J7.readFloat32(this.z7 + t) : 0
    }
    audio(t)
    {
        var i = this.J7.__offset(this.z7, 36);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
}
exports.FloatingSubtitle3D = FloatingSubtitle3D;
//# sourceMappingURL=FloatingSubtitle3D.js.map
