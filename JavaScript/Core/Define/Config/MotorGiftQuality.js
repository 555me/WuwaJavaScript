"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorGiftQuality = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class MotorGiftQuality {
    constructor() {
        this.J7 = null, this.z7 = 0
    }
    get QualityId() {
        return this.qualityid()
    }
    get Path() {
        return this.path()
    }
    get BgA() {
        return this.bga()
    }
    get BgType() {
        return this.bgtype()
    }
    get BgC() {
        return this.bgc()
    }
    get BgBar() {
        return this.bgbar()
    }
    __init(t, i) {
        return this.z7 = t, this.J7 = i, this
    }
    static getRootAsMotorGiftQuality(t, i) {
        return (i || new MotorGiftQuality)
            .__init(t.readInt32(t.position()) + t.position(), t)
    }
    qualityid() {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    path(t) {
        var i = this.J7.__offset(this.z7, 6),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    bga(t) {
        var i = this.J7.__offset(this.z7, 8),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    bgtype(t) {
        var i = this.J7.__offset(this.z7, 10),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    bgc(t) {
        var i = this.J7.__offset(this.z7, 12),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    bgbar(t) {
        var i = this.J7.__offset(this.z7, 14),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
}
exports.MotorGiftQuality = MotorGiftQuality;
//# sourceMappingURL=MotorGiftQuality.js.map
