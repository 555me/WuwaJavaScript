"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorFightQuality = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class MotorFightQuality {
    constructor() {
        this.J7 = null, this.z7 = 0
    }
    get Id() {
        return this.id()
    }
    get SmallGridBg() {
        return this.smallgridbg()
    }
    get DetailCardBg() {
        return this.detailcardbg()
    }
    get BgColor() {
        return this.bgcolor()
    }
    get DoorBuffGateBg() {
        return this.doorbuffgatebg()
    }
    get DropBuffGateBg() {
        return this.dropbuffgatebg()
    }
    __init(t, i) {
        return this.z7 = t, this.J7 = i, this
    }
    static getRootAsMotorFightQuality(t, i) {
        return (i || new MotorFightQuality)
            .__init(t.readInt32(t.position()) + t.position(), t)
    }
    id() {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    smallgridbg(t) {
        var i = this.J7.__offset(this.z7, 6),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    detailcardbg(t) {
        var i = this.J7.__offset(this.z7, 8),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    bgcolor(t) {
        var i = this.J7.__offset(this.z7, 10),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    doorbuffgatebg(t) {
        var i = this.J7.__offset(this.z7, 12),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    dropbuffgatebg(t) {
        var i = this.J7.__offset(this.z7, 14),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
}
exports.MotorFightQuality = MotorFightQuality;
//# sourceMappingURL=MotorFightQuality.js.map
