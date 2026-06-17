"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.MotorGeneralPreview = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class MotorGeneralPreview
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
    get Frame()
    {

        return this.frame()
    }
    get Sticker()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.stickerLength(); this.sticker, this)
    }
    get Decorations()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.decorationsLength(); this.decorations, this)
    }
    get Title()
    {

        return this.title()
    }
    get SubTitle()
    {

        return this.subtitle()
    }
    get IsShowIcon()
    {

        return this.isshowicon()
    }
    get IconTitle()
    {

        return this.icontitle()
    }
    get Describe()
    {

        return this.describe()
    }
    get CameraId()
    {

        return this.cameraid()
    }
    get IsFree()
    {

        return this.isfree()
    }
    get FreeCamera()
    {

        return this.freecamera()
    }
    get FreeCameraConfig()
    {

        return this.freecameraconfig()
    }
    __init(t, i)
    {

        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsMotorGeneralPreview(t, i)
    {

        return (i || new MotorGeneralPreview).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    frame()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetStickerAt(t)
    {

        return this.sticker(t)
    }
    sticker(t)
    {

        var i = this.J7.__offset(this.z7, 8);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    stickerLength()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    stickerArray()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetDecorationsAt(t)
    {

        return this.decorations(t)
    }
    decorations(t)
    {

        var i = this.J7.__offset(this.z7, 10);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    decorationsLength()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    decorationsArray()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    title(t)
    {

        var i = this.J7.__offset(this.z7, 12);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    subtitle(t)
    {

        var i = this.J7.__offset(this.z7, 14);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    isshowicon()
    {

        var t = this.J7.__offset(this.z7, 16);
        return !!t && !!this.J7.readInt8(this.z7 + t)
    }
    icontitle(t)
    {

        var i = this.J7.__offset(this.z7, 18);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    describe(t)
    {

        var i = this.J7.__offset(this.z7, 20);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    cameraid(t)
    {

        var i = this.J7.__offset(this.z7, 22);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    isfree()
    {

        var t = this.J7.__offset(this.z7, 24);
        return !!t && !!this.J7.readInt8(this.z7 + t)
    }
    freecamera(t)
    {

        var i = this.J7.__offset(this.z7, 26);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    freecameraconfig(t)
    {

        var i = this.J7.__offset(this.z7, 28);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
}
exports.MotorGeneralPreview = MotorGeneralPreview;
//# sourceMappingURL=MotorGeneralPreview.js.map
