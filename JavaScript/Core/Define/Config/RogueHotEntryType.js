"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RogueHotEntryType = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class RogueHotEntryType {
    constructor() {
        this.J7 = null, this.z7 = 0
    }
    get Id() {
        return this.id()
    }
    get Name() {
        return this.name()
    }
    get Icon() {
        return this.icon()
    }
    get ArrowColor() {
        return this.arrowcolor()
    }
    get DescRingColor() {
        return this.descringcolor()
    }
    get NameColor() {
        return this.namecolor()
    }
    get FrameIcon() {
        return this.frameicon()
    }
    __init(t, s) {
        return this.z7 = t, this.J7 = s, this
    }
    static getRootAsRogueHotEntryType(t, s) {
        return (s || new RogueHotEntryType)
            .__init(t.readInt32(t.position()) + t.position(), t)
    }
    id() {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    name(t) {
        var s = this.J7.__offset(this.z7, 6),
            s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(s), s
    }
    icon(t) {
        var s = this.J7.__offset(this.z7, 8),
            s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(s), s
    }
    arrowcolor(t) {
        var s = this.J7.__offset(this.z7, 10),
            s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(s), s
    }
    descringcolor(t) {
        var s = this.J7.__offset(this.z7, 12),
            s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(s), s
    }
    namecolor(t) {
        var s = this.J7.__offset(this.z7, 14),
            s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(s), s
    }
    frameicon(t) {
        var s = this.J7.__offset(this.z7, 16),
            s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(s), s
    }
}
exports.RogueHotEntryType = RogueHotEntryType;
//# sourceMappingURL=RogueHotEntryType.js.map
