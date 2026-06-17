"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.NewTowerScoreLevel = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class NewTowerScoreLevel {
    constructor() {
        this.J7 = null, this.z7 = 0
    }
    get Id() {
        return this.id()
    }
    get Level() {
        return this.level()
    }
    get Icon() {
        return this.icon()
    }
    get IconSettlement() {
        return this.iconsettlement()
    }
    get BgColor() {
        return this.bgcolor()
    }
    get SquareColor() {
        return this.squarecolor()
    }
    get CircleColor() {
        return this.circlecolor()
    }
    get GridColor() {
        return this.gridcolor()
    }
    get BgLightColor() {
        return this.bglightcolor()
    }
    get TextColor() {
        return this.textcolor()
    }
    __init(t, e) {
        return this.z7 = t, this.J7 = e, this
    }
    static getRootAsNewTowerScoreLevel(t, e) {
        return (e || new NewTowerScoreLevel)
            .__init(t.readInt32(t.position()) + t.position(), t)
    }
    id() {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    level(t) {
        var e = this.J7.__offset(this.z7, 6),
            e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(e), e
    }
    icon(t) {
        var e = this.J7.__offset(this.z7, 8),
            e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(e), e
    }
    iconsettlement(t) {
        var e = this.J7.__offset(this.z7, 10),
            e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(e), e
    }
    bgcolor(t) {
        var e = this.J7.__offset(this.z7, 12),
            e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(e), e
    }
    squarecolor(t) {
        var e = this.J7.__offset(this.z7, 14),
            e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(e), e
    }
    circlecolor(t) {
        var e = this.J7.__offset(this.z7, 16),
            e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(e), e
    }
    gridcolor(t) {
        var e = this.J7.__offset(this.z7, 18),
            e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(e), e
    }
    bglightcolor(t) {
        var e = this.J7.__offset(this.z7, 20),
            e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(e), e
    }
    textcolor(t) {
        var e = this.J7.__offset(this.z7, 22),
            e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(e), e
    }
}
exports.NewTowerScoreLevel = NewTowerScoreLevel;
//# sourceMappingURL=NewTowerScoreLevel.js.map
