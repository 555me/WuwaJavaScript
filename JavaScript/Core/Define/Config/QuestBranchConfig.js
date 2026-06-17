"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.QuestBranchConfig = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class QuestBranchConfig {
    constructor() {
        this.J7 = null, this.z7 = 0
    }
    get Id() {
        return this.id()
    }
    get CompleteCondition() {
        return this.completecondition()
    }
    get Icon() {
        return this.icon()
    }
    get Icons() {
        return GameUtils_1.GameUtils.ConvertToArray(this.iconsLength(), this.icons, this)
    }
    get Name() {
        return this.name()
    }
    get Desc() {
        return this.desc()
    }
    get ShownAreaRoute() {
        return GameUtils_1.GameUtils.ConvertToArray(this.shownarearouteLength(), this.shownarearoute, this)
    }
    get Component() {
        return GameUtils_1.GameUtils.ConvertToArray(this.componentLength(), this.component, this)
    }
    __init(t, s) {
        return this.z7 = t, this.J7 = s, this
    }
    static getRootAsQuestBranchConfig(t, s) {
        return (s || new QuestBranchConfig)
            .__init(t.readInt32(t.position()) + t.position(), t)
    }
    id() {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    completecondition() {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    icon(t) {
        var s = this.J7.__offset(this.z7, 8),
            s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(s), s
    }
    GetIconsAt(t) {
        return this.icons(t)
    }
    icons(t, s) {
        var i = this.J7.__offset(this.z7, 10),
            i = i ? this.J7.__string(this.J7.__vector(this.z7 + i) + 4 * t, s) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    iconsLength() {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    name(t) {
        var s = this.J7.__offset(this.z7, 12),
            s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(s), s
    }
    desc(t) {
        var s = this.J7.__offset(this.z7, 14),
            s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(s), s
    }
    GetShownarearouteAt(t) {
        return this.shownarearoute(t)
    }
    shownarearoute(t) {
        var s = this.J7.__offset(this.z7, 16);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    shownarearouteLength() {
        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    shownarearouteArray() {
        var t = this.J7.__offset(this.z7, 16);
        return t ? new Int32Array(this.J7.bytes()
            .buffer, this.J7.bytes()
            .byteOffset + this.J7.__vector(this.z7 + t), this.J7.__vector_len(this.z7 + t)) : null
    }
    GetComponentAt(t) {
        return this.component(t)
    }
    component(t) {
        var s = this.J7.__offset(this.z7, 18);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    componentLength() {
        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    componentArray() {
        var t = this.J7.__offset(this.z7, 18);
        return t ? new Int32Array(this.J7.bytes()
            .buffer, this.J7.bytes()
            .byteOffset + this.J7.__vector(this.z7 + t), this.J7.__vector_len(this.z7 + t)) : null
    }
}
exports.QuestBranchConfig = QuestBranchConfig;
//# sourceMappingURL=QuestBranchConfig.js.map
