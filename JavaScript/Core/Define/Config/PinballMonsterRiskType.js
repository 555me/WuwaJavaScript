"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballMonsterRiskType = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class PinballMonsterRiskType {
    constructor() {
        this.J7 = null, this.z7 = 0
    }
    get Id() {
        return this.id()
    }
    get Name() {
        return this.name()
    }
    get Icon1() {
        return this.icon1()
    }
    get Icon2() {
        return this.icon2()
    }
    get TitleColor() {
        return this.titlecolor()
    }
    __init(t, s) {
        return this.z7 = t, this.J7 = s, this
    }
    static getRootAsPinballMonsterRiskType(t, s) {
        return (s || new PinballMonsterRiskType).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id() {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    name(t) {
        var s = this.J7.__offset(this.z7, 6),
            s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    icon1(t) {
        var s = this.J7.__offset(this.z7, 8),
            s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    icon2(t) {
        var s = this.J7.__offset(this.z7, 10),
            s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    titlecolor(t) {
        var s = this.J7.__offset(this.z7, 12),
            s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
}
exports.PinballMonsterRiskType = PinballMonsterRiskType;
//# sourceMappingURL=PinballMonsterRiskType.js.map