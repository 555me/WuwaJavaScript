"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.PhotoDropDown = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class PhotoDropDown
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
    get SetupType()
    {

        return this.setuptype()
    }
    get TextId()
    {

        return this.textid()
    }
    get IsShowInLowDevice()
    {

        return this.isshowinlowdevice()
    }
    get Param()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.paramLength(); this.param, this)
    }
    __init(t, s)
    {

        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsPhotoDropDown(t, s)
    {

        return (s || new PhotoDropDown).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    setuptype()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    textid(t)
    {

        var s = this.J7.__offset(this.z7, 8);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    isshowinlowdevice()
    {

        var t = this.J7.__offset(this.z7, 10);
        return !t || !!this.J7.readInt8(this.z7 + t)
    }
    GetParamAt(t)
    {

        return this.param(t)
    }
    param(t, s)
    {

        var i = this.J7.__offset(this.z7, 12);
        i = i ? this.J7.__string(this.J7.__vector(this.z7 + i) + 4 * t, s) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    paramLength()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
}
exports.PhotoDropDown = PhotoDropDown;
//# sourceMappingURL=PhotoDropDown.js.map
