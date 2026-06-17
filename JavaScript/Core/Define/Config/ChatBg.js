"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ChatBg = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class ChatBg {
    constructor() {
        this.J7 = null, this.z7 = 0
    }
    get Id() {
        return this.id()
    }
    get ChatBgPathSmall() {
        return this.chatbgpathsmall()
    }
    get ChatBgPathBig() {
        return this.chatbgpathbig()
    }
    get ScrollViewBgPath() {
        return this.scrollviewbgpath()
    }
    get ReviewBgPath() {
        return this.reviewbgpath()
    }
    get SmallViewBgPath() {
        return this.smallviewbgpath()
    }
    get BgPath() {
        return this.bgpath()
    }
    get Name() {
        return this.name()
    }
    get Desc() {
        return this.desc()
    }
    get GetWay() {
        return this.getway()
    }
    get Icon() {
        return this.icon()
    }
    get IconMiddle() {
        return this.iconmiddle()
    }
    get IconSmall() {
        return this.iconsmall()
    }
    get TypeDescription() {
        return this.typedescription()
    }
    get AttributesDescription() {
        return this.attributesdescription()
    }
    get BgDescription() {
        return this.bgdescription()
    }
    get ItemAccess() {
        return GameUtils_1.GameUtils.ConvertToArray(this.itemaccessLength(), this.itemaccess, this)
    }
    get QualityId() {
        return this.qualityid()
    }
    get SortId() {
        return this.sortid()
    }
    __init(t, i) {
        return this.z7 = t, this.J7 = i, this
    }
    static getRootAsChatBg(t, i) {
        return (i || new ChatBg)
            .__init(t.readInt32(t.position()) + t.position(), t)
    }
    id() {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    chatbgpathsmall(t) {
        var i = this.J7.__offset(this.z7, 6),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    chatbgpathbig(t) {
        var i = this.J7.__offset(this.z7, 8),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    scrollviewbgpath(t) {
        var i = this.J7.__offset(this.z7, 10),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    reviewbgpath(t) {
        var i = this.J7.__offset(this.z7, 12),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    smallviewbgpath(t) {
        var i = this.J7.__offset(this.z7, 14),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    bgpath(t) {
        var i = this.J7.__offset(this.z7, 16),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    name(t) {
        var i = this.J7.__offset(this.z7, 18),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    desc(t) {
        var i = this.J7.__offset(this.z7, 20),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    getway(t) {
        var i = this.J7.__offset(this.z7, 22),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    icon(t) {
        var i = this.J7.__offset(this.z7, 24),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    iconmiddle(t) {
        var i = this.J7.__offset(this.z7, 26),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    iconsmall(t) {
        var i = this.J7.__offset(this.z7, 28),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    typedescription(t) {
        var i = this.J7.__offset(this.z7, 30),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    attributesdescription(t) {
        var i = this.J7.__offset(this.z7, 32),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    bgdescription(t) {
        var i = this.J7.__offset(this.z7, 34),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    GetItemaccessAt(t) {
        return this.itemaccess(t)
    }
    itemaccess(t) {
        var i = this.J7.__offset(this.z7, 36);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    itemaccessLength() {
        var t = this.J7.__offset(this.z7, 36);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    itemaccessArray() {
        var t = this.J7.__offset(this.z7, 36);
        return t ? new Int32Array(this.J7.bytes()
            .buffer, this.J7.bytes()
            .byteOffset + this.J7.__vector(this.z7 + t), this.J7.__vector_len(this.z7 + t)) : null
    }
    qualityid() {
        var t = this.J7.__offset(this.z7, 38);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    sortid() {
        var t = this.J7.__offset(this.z7, 40);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.ChatBg = ChatBg;
//# sourceMappingURL=ChatBg.js.map
