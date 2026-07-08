"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.FightPhotoFrameStyle = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class FightPhotoFrameStyle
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
    get Name()
    {
        return this.name()
    }
    get Picture()
    {
        return this.picture()
    }
    get SortId()
    {
        return this.sortid()
    }
    get Mode()
    {
        return this.mode()
    }
    get ShowDecoration()
    {
        return this.showdecoration()
    }
    get MaskWidth()
    {
        return this.maskwidth()
    }
    get MaskHeight()
    {
        return this.maskheight()
    }
    get MaskColor()
    {
        return this.maskcolor()
    }
    get BackgroundStrength()
    {
        return this.backgroundstrength()
    }
    get RotationAngle()
    {
        return this.rotationangle()
    }
    get PreviewBlurIntensity()
    {
        return this.previewblurintensity()
    }
    get CaptureBlurIntensity()
    {
        return this.captureblurintensity()
    }
    get CircleRadius()
    {
        return this.circleradius()
    }
    get FrameThickness()
    {
        return this.framethickness()
    }
    get LineThickness()
    {
        return this.linethickness()
    }
    get ScreenRatio()
    {
        return this.screenratio()
    }
    get AspectRatio()
    {
        return this.aspectratio()
    }
    get ShadowPower()
    {
        return this.shadowpower()
    }
    get ShadowRange()
    {
        return this.shadowrange()
    }
    get ShadowStrength()
    {
        return this.shadowstrength()
    }
    get ShadowColor()
    {
        return this.shadowcolor()
    }
    get EmissionPower()
    {
        return this.emissionpower()
    }
    get EmissionRange()
    {
        return this.emissionrange()
    }
    get EmissionStrength()
    {
        return this.emissionstrength()
    }
    get EmissionColor()
    {
        return this.emissioncolor()
    }
    __init(t, i)
    {
        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsFightPhotoFrameStyle(t, i)
    {
        return (i || new FightPhotoFrameStyle).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    name(t)
    {
        var i = this.J7.__offset(this.z7, 6);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    picture(t)
    {
        var i = this.J7.__offset(this.z7, 8);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    sortid()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    mode()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    showdecoration()
    {
        var t = this.J7.__offset(this.z7, 14);
        return !!t && !!this.J7.readInt8(this.z7 + t)
    }
    maskwidth()
    {
        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readFloat32(this.z7 + t) : 1
    }
    maskheight()
    {
        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.readFloat32(this.z7 + t) : 1
    }
    maskcolor(t)
    {
        var i = this.J7.__offset(this.z7, 20);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    backgroundstrength()
    {
        var t = this.J7.__offset(this.z7, 22);
        return t ? this.J7.readFloat32(this.z7 + t) : .5
    }
    rotationangle()
    {
        var t = this.J7.__offset(this.z7, 24);
        return t ? this.J7.readFloat32(this.z7 + t) : 0
    }
    previewblurintensity()
    {
        var t = this.J7.__offset(this.z7, 26);
        return t ? this.J7.readFloat32(this.z7 + t) : 2
    }
    captureblurintensity()
    {
        var t = this.J7.__offset(this.z7, 28);
        return t ? this.J7.readFloat32(this.z7 + t) : 3
    }
    circleradius()
    {
        var t = this.J7.__offset(this.z7, 30);
        return t ? this.J7.readFloat32(this.z7 + t) : .03
    }
    framethickness()
    {
        var t = this.J7.__offset(this.z7, 32);
        return t ? this.J7.readFloat32(this.z7 + t) : .003
    }
    linethickness()
    {
        var t = this.J7.__offset(this.z7, 34);
        return t ? this.J7.readFloat32(this.z7 + t) : 5e-4
    }
    screenratio()
    {
        var t = this.J7.__offset(this.z7, 36);
        return t ? this.J7.readFloat32(this.z7 + t) : 0
    }
    aspectratio()
    {
        var t = this.J7.__offset(this.z7, 38);
        return t ? this.J7.readFloat32(this.z7 + t) : 0
    }
    shadowpower()
    {
        var t = this.J7.__offset(this.z7, 40);
        return t ? this.J7.readFloat32(this.z7 + t) : .7
    }
    shadowrange()
    {
        var t = this.J7.__offset(this.z7, 42);
        return t ? this.J7.readFloat32(this.z7 + t) : .03
    }
    shadowstrength()
    {
        var t = this.J7.__offset(this.z7, 44);
        return t ? this.J7.readFloat32(this.z7 + t) : .03
    }
    shadowcolor(t)
    {
        var i = this.J7.__offset(this.z7, 46);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    emissionpower()
    {
        var t = this.J7.__offset(this.z7, 48);
        return t ? this.J7.readFloat32(this.z7 + t) : .7
    }
    emissionrange()
    {
        var t = this.J7.__offset(this.z7, 50);
        return t ? this.J7.readFloat32(this.z7 + t) : .03
    }
    emissionstrength()
    {
        var t = this.J7.__offset(this.z7, 52);
        return t ? this.J7.readFloat32(this.z7 + t) : .03
    }
    emissioncolor(t)
    {
        var i = this.J7.__offset(this.z7, 54);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
}
exports.FightPhotoFrameStyle = FightPhotoFrameStyle;
//# sourceMappingURL=FightPhotoFrameStyle.js.map
