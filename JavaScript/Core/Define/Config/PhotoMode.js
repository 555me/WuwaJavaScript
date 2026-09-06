"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhotoMode = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class PhotoMode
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
    get Type()
    {
        return this.type()
    }
    get Name()
    {
        return this.name()
    }
    get Icon()
    {
        return this.icon()
    }
    get DAPath()
    {
        return this.dapath()
    }
    get PhotoSetupList()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.photosetuplistLength(); this.photosetuplist, this)
    }
    get MotionSelectMode()
    {
        return this.motionselectmode()
    }
    get PhotoTemplateGroupId()
    {
        return this.phototemplategroupid()
    }
    get NeedAuxiliaryLine()
    {
        return this.needauxiliaryline()
    }
    get IsSupportCharacterLight()
    {
        return this.issupportcharacterlight()
    }
    get IsSupportExpression()
    {
        return this.issupportexpression()
    }
    get IsSupportPauseCharacter()
    {
        return this.issupportpausecharacter()
    }
    get BanTabList()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.bantablistLength(); this.bantablist, this)
    }
    get BanSubTabList()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.bansubtablistLength(); this.bansubtablist, this)
    }
    __init(t, s)
    {
        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsPhotoMode(t, s)
    {
        return (s || new PhotoMode).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    type()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    name(t)
    {
        var s = this.J7.__offset(this.z7, 8);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    icon(t)
    {
        var s = this.J7.__offset(this.z7, 10);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    dapath(t)
    {
        var s = this.J7.__offset(this.z7, 12);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    GetPhotosetuplistAt(t)
    {
        return this.photosetuplist(t)
    }
    photosetuplist(t)
    {
        var s = this.J7.__offset(this.z7, 14);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    photosetuplistLength()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    photosetuplistArray()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    motionselectmode()
    {
        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    phototemplategroupid()
    {
        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    needauxiliaryline()
    {
        var t = this.J7.__offset(this.z7, 20);
        return !!t && !!this.J7.readInt8(this.z7 + t)
    }
    issupportcharacterlight()
    {
        var t = this.J7.__offset(this.z7, 22);
        return !!t && !!this.J7.readInt8(this.z7 + t)
    }
    issupportexpression()
    {
        var t = this.J7.__offset(this.z7, 24);
        return !!t && !!this.J7.readInt8(this.z7 + t)
    }
    issupportpausecharacter()
    {
        var t = this.J7.__offset(this.z7, 26);
        return !!t && !!this.J7.readInt8(this.z7 + t)
    }
    GetBantablistAt(t)
    {
        return this.bantablist(t)
    }
    bantablist(t)
    {
        var s = this.J7.__offset(this.z7, 28);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    bantablistLength()
    {
        var t = this.J7.__offset(this.z7, 28);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    bantablistArray()
    {
        var t = this.J7.__offset(this.z7, 28);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetBansubtablistAt(t)
    {
        return this.bansubtablist(t)
    }
    bansubtablist(t)
    {
        var s = this.J7.__offset(this.z7, 30);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    bansubtablistLength()
    {
        var t = this.J7.__offset(this.z7, 30);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    bansubtablistArray()
    {
        var t = this.J7.__offset(this.z7, 30);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
}
exports.PhotoMode = PhotoMode;
//# sourceMappingURL=PhotoMode.js.map
