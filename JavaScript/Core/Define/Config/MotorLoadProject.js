"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.MotorLoadProject = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class MotorLoadProject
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
    get Show()
    {

        return this.show()
    }
    get SortIndex()
    {

        return this.sortindex()
    }
    get Name()
    {

        return this.name()
    }
    get Icon()
    {

        return this.icon()
    }
    get Sticker()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.stickerLength(); this.sticker, this)
    }
    get Frame()
    {

        return this.frame()
    }
    get Decorations()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.decorationsLength(); this.decorations, this)
    }
    __init(t, s)
    {

        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsMotorLoadProject(t, s)
    {

        return (s || new MotorLoadProject).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    show()
    {

        var t = this.J7.__offset(this.z7, 6);
        return !t || !!this.J7.readInt8(this.z7 + t)
    }
    sortindex()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    name(t)
    {

        var s = this.J7.__offset(this.z7, 10);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    icon(t)
    {

        var s = this.J7.__offset(this.z7, 12);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    GetStickerAt(t)
    {

        return this.sticker(t)
    }
    sticker(t)
    {

        var s = this.J7.__offset(this.z7, 14);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    stickerLength()
    {

        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    stickerArray()
    {

        var t = this.J7.__offset(this.z7, 14);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    frame()
    {

        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetDecorationsAt(t)
    {

        return this.decorations(t)
    }
    decorations(t)
    {

        var s = this.J7.__offset(this.z7, 18);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    decorationsLength()
    {

        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    decorationsArray()
    {

        var t = this.J7.__offset(this.z7, 18);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
}
exports.MotorLoadProject = MotorLoadProject;
//# sourceMappingURL=MotorLoadProject.js.map
