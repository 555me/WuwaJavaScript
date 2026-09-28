"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.FloatingSubtitle2D = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class FloatingSubtitle2D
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
    get SequenceName()
    {
        return this.sequencename()
    }
    get TextKey()
    {
        return this.textkey()
    }
    get ScaleEn()
    {
        return this.scaleen()
    }
    get ScaleJa()
    {
        return this.scaleja()
    }
    get ScaleKo()
    {
        return this.scaleko()
    }
    get ScaleRu()
    {
        return this.scaleru()
    }
    get ScaleZhHant()
    {
        return this.scalezhhant()
    }
    get ScaleDe()
    {
        return this.scalede()
    }
    get ScaleEs()
    {
        return this.scalees()
    }
    get ScalePt()
    {
        return this.scalept()
    }
    get ScaleIdn()
    {
        return this.scaleidn()
    }
    get ScaleFr()
    {
        return this.scalefr()
    }
    get ScaleVi()
    {
        return this.scalevi()
    }
    get ScaleTh()
    {
        return this.scaleth()
    }
    __init(t, s)
    {
        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsFloatingSubtitle2D(t, s)
    {
        return (s || new FloatingSubtitle2D).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    sequencename(t)
    {
        var s = this.J7.__offset(this.z7, 6);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    textkey(t)
    {
        var s = this.J7.__offset(this.z7, 8);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    scaleen()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readFloat32(this.z7 + t) : 1
    }
    scaleja()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readFloat32(this.z7 + t) : 1
    }
    scaleko()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readFloat32(this.z7 + t) : 1
    }
    scaleru()
    {
        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readFloat32(this.z7 + t) : 1
    }
    scalezhhant()
    {
        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.readFloat32(this.z7 + t) : 1
    }
    scalede()
    {
        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.readFloat32(this.z7 + t) : 1
    }
    scalees()
    {
        var t = this.J7.__offset(this.z7, 22);
        return t ? this.J7.readFloat32(this.z7 + t) : 1
    }
    scalept()
    {
        var t = this.J7.__offset(this.z7, 24);
        return t ? this.J7.readFloat32(this.z7 + t) : 1
    }
    scaleidn()
    {
        var t = this.J7.__offset(this.z7, 26);
        return t ? this.J7.readFloat32(this.z7 + t) : 1
    }
    scalefr()
    {
        var t = this.J7.__offset(this.z7, 28);
        return t ? this.J7.readFloat32(this.z7 + t) : 1
    }
    scalevi()
    {
        var t = this.J7.__offset(this.z7, 30);
        return t ? this.J7.readFloat32(this.z7 + t) : 1
    }
    scaleth()
    {
        var t = this.J7.__offset(this.z7, 32);
        return t ? this.J7.readFloat32(this.z7 + t) : 1
    }
}
exports.FloatingSubtitle2D = FloatingSubtitle2D;
//# sourceMappingURL=FloatingSubtitle2D.js.map
