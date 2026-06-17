"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PhantomBattleCardElement = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class PhantomBattleCardElement {
    constructor() {
        this.J7 = null, this.z7 = 0
    }
    get Id() {
        return this.id()
    }
    get Name() {
        return this.name()
    }
    get TabIcon() {
        return this.tabicon()
    }
    get TabElementColor() {
        return this.tabelementcolor()
    }
    get CardElementIcon() {
        return this.cardelementicon()
    }
    get DeleteFilterIcon() {
        return this.deletefiltericon()
    }
    get QuicklyBuildFilterIcon() {
        return this.quicklybuildfiltericon()
    }
    get FieldActivateUi() {
        return this.fieldactivateui()
    }
    get FieldActivateMaterial() {
        return this.fieldactivatematerial()
    }
    get FieldElementNiagara() {
        return this.fieldelementniagara()
    }
    get FieldActivateElementNiagara() {
        return this.fieldactivateelementniagara()
    }
    get FieldCardElementInDeck() {
        return this.fieldcardelementindeck()
    }
    get FieldAudio() {
        return this.fieldaudio()
    }
    __init(t, e) {
        return this.z7 = t, this.J7 = e, this
    }
    static getRootAsPhantomBattleCardElement(t, e) {
        return (e || new PhantomBattleCardElement)
            .__init(t.readInt32(t.position()) + t.position(), t)
    }
    id() {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    name(t) {
        var e = this.J7.__offset(this.z7, 6),
            e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(e), e
    }
    tabicon(t) {
        var e = this.J7.__offset(this.z7, 8),
            e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(e), e
    }
    tabelementcolor(t) {
        var e = this.J7.__offset(this.z7, 10),
            e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(e), e
    }
    cardelementicon(t) {
        var e = this.J7.__offset(this.z7, 12),
            e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(e), e
    }
    deletefiltericon(t) {
        var e = this.J7.__offset(this.z7, 14),
            e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(e), e
    }
    quicklybuildfiltericon(t) {
        var e = this.J7.__offset(this.z7, 16),
            e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(e), e
    }
    fieldactivateui(t) {
        var e = this.J7.__offset(this.z7, 18),
            e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(e), e
    }
    fieldactivatematerial(t) {
        var e = this.J7.__offset(this.z7, 20),
            e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(e), e
    }
    fieldelementniagara(t) {
        var e = this.J7.__offset(this.z7, 22),
            e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(e), e
    }
    fieldactivateelementniagara(t) {
        var e = this.J7.__offset(this.z7, 24),
            e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(e), e
    }
    fieldcardelementindeck(t) {
        var e = this.J7.__offset(this.z7, 26),
            e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(e), e
    }
    fieldaudio(t) {
        var e = this.J7.__offset(this.z7, 28),
            e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(e), e
    }
}
exports.PhantomBattleCardElement = PhantomBattleCardElement;
//# sourceMappingURL=PhantomBattleCardElement.js.map
