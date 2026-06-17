"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WuWaGoLevelCsv = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class WuWaGoLevelCsv {
    constructor() {
        this.J7 = null, this.z7 = 0
    }
    get Key() {
        return this.key()
    }
    get RoleList() {
        return this.rolelist()
    }
    get GridDatas() {
        return this.griddatas()
    }
    __init(t, s) {
        return this.z7 = t, this.J7 = s, this
    }
    static getRootAsWuWaGoLevelCsv(t, s) {
        return (s || new WuWaGoLevelCsv)
            .__init(t.readInt32(t.position()) + t.position(), t)
    }
    key(t) {
        var s = this.J7.__offset(this.z7, 4),
            s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(s), s
    }
    rolelist(t) {
        var s = this.J7.__offset(this.z7, 6),
            s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(s), s
    }
    griddatas(t) {
        var s = this.J7.__offset(this.z7, 8),
            s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(s), s
    }
}
exports.WuWaGoLevelCsv = WuWaGoLevelCsv;
//# sourceMappingURL=WuWaGoLevelCsv.js.map
