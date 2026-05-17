"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RogueTower = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class RogueTower {
    constructor() {
        this.J7 = null, this.z7 = 0
    }
    get Id() {
        return this.id()
    }
    get InstId() {
        return this.instid()
    }
    get SortId() {
        return this.sortid()
    }
    get MaxLevel() {
        return this.maxlevel()
    }
    get Name() {
        return this.name()
    }
    get Stand() {
        return this.stand()
    }
    get PreviewIcon() {
        return this.previewicon()
    }
    __init(t, s) {
        return this.z7 = t, this.J7 = s, this
    }
    static getRootAsRogueTower(t, s) {
        return (s || new RogueTower).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id() {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    instid() {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    sortid() {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    maxlevel() {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    name(t) {
        var s = this.J7.__offset(this.z7, 12),
            s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    stand(t) {
        var s = this.J7.__offset(this.z7, 14),
            s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    previewicon(t) {
        var s = this.J7.__offset(this.z7, 16),
            s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
}
exports.RogueTower = RogueTower;
//# sourceMappingURL=RogueTower.js.map