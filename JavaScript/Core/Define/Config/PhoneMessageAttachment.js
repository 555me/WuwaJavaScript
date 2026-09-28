"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhoneMessageAttachment = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class PhoneMessageAttachment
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
    get Type()
    {
        return this.type()
    }
    get Thumbnail()
    {
        return this.thumbnail()
    }
    get ThumbnailMaleVariant()
    {
        return this.thumbnailmalevariant()
    }
    get AttachmentPath()
    {
        return this.attachmentpath()
    }
    get AttachmentPathMaleVariant()
    {
        return this.attachmentpathmalevariant()
    }
    get InformationViewId()
    {
        return this.informationviewid()
    }
    get InformationViewIdMaleVariant()
    {
        return this.informationviewidmalevariant()
    }
    get CoordinateTeleportId()
    {
        return this.coordinateteleportid()
    }
    __init(t, i)
    {
        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsPhoneMessageAttachment(t, i)
    {
        return (i || new PhoneMessageAttachment).__init(t.readInt32(t.position()) + t.position(), t)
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
    type(t)
    {
        var i = this.J7.__offset(this.z7, 8);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    thumbnail(t)
    {
        var i = this.J7.__offset(this.z7, 10);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    thumbnailmalevariant(t)
    {
        var i = this.J7.__offset(this.z7, 12);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    attachmentpath(t)
    {
        var i = this.J7.__offset(this.z7, 14);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    attachmentpathmalevariant(t)
    {
        var i = this.J7.__offset(this.z7, 16);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    informationviewid()
    {
        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    informationviewidmalevariant()
    {
        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    coordinateteleportid()
    {
        var t = this.J7.__offset(this.z7, 22);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.PhoneMessageAttachment = PhoneMessageAttachment;
//# sourceMappingURL=PhoneMessageAttachment.js.map
