"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PhoneMessageAttachment = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class PhoneMessageAttachment {
    constructor() {
        this.J7 = null, this.z7 = 0
    }
    get Id() {
        return this.id()
    }
    get Name() {
        return this.name()
    }
    get Type() {
        return this.type()
    }
    get Thumbnail() {
        return this.thumbnail()
    }
    get ThumbnailMaleVariant() {
        return this.thumbnailmalevariant()
    }
    get AttachmentPath() {
        return this.attachmentpath()
    }
    get AttachmentPathMaleVariant() {
        return this.attachmentpathmalevariant()
    }
    __init(t, e) {
        return this.z7 = t, this.J7 = e, this
    }
    static getRootAsPhoneMessageAttachment(t, e) {
        return (e || new PhoneMessageAttachment)
            .__init(t.readInt32(t.position()) + t.position(), t)
    }
    id() {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    name(t) {
        var e = this.J7.__offset(this.z7, 6),
            e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(e), e
    }
    type(t) {
        var e = this.J7.__offset(this.z7, 8),
            e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(e), e
    }
    thumbnail(t) {
        var e = this.J7.__offset(this.z7, 10),
            e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(e), e
    }
    thumbnailmalevariant(t) {
        var e = this.J7.__offset(this.z7, 12),
            e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(e), e
    }
    attachmentpath(t) {
        var e = this.J7.__offset(this.z7, 14),
            e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(e), e
    }
    attachmentpathmalevariant(t) {
        var e = this.J7.__offset(this.z7, 16),
            e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(e), e
    }
}
exports.PhoneMessageAttachment = PhoneMessageAttachment;
//# sourceMappingURL=PhoneMessageAttachment.js.map
