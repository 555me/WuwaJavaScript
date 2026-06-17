"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.UiResource = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class UiResource {
    constructor() {
        this.J7 = null, this.z7 = 0
    }
    get Id() {
        return this.id()
    }
    get Path() {
        return this.path()
    }
    get PcPath() {
        return this.pcpath()
    }
    get ResourceType() {
        return this.resourcetype()
    }
    get ActivityType() {
        return GameUtils_1.GameUtils.ConvertToArray(this.activitytypeLength(), this.activitytype, this)
    }
    __init(t, i) {
        return this.z7 = t, this.J7 = i, this
    }
    static getRootAsUiResource(t, i) {
        return (i || new UiResource)
            .__init(t.readInt32(t.position()) + t.position(), t)
    }
    id(t) {
        var i = this.J7.__offset(this.z7, 4),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    path(t) {
        var i = this.J7.__offset(this.z7, 6),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    pcpath(t) {
        var i = this.J7.__offset(this.z7, 8),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    resourcetype(t) {
        var i = this.J7.__offset(this.z7, 10),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    GetActivitytypeAt(t) {
        return this.activitytype(t)
    }
    activitytype(t, i) {
        var s = this.J7.__offset(this.z7, 12),
            s = s ? this.J7.__string(this.J7.__vector(this.z7 + s) + 4 * t, i) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(s), s
    }
    activitytypeLength() {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
}
exports.UiResource = UiResource;
//# sourceMappingURL=UiResource.js.map
