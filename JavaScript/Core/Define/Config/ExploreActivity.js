"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ExploreActivity = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class ExploreActivity {
    constructor() {
        this.J7 = null, this.z7 = 0
    }
    get Id() {
        return this.id()
    }
    get Bg() {
        return this.bg()
    }
    get ExploreTitle() {
        return this.exploretitle()
    }
    get PercentDesc() {
        return this.percentdesc()
    }
    get AreaTitle() {
        return this.areatitle()
    }
    get MainTitle() {
        return this.maintitle()
    }
    get Desc() {
        return this.desc()
    }
    get SumRewardDesc() {
        return this.sumrewarddesc()
    }
    get SumRewardNum() {
        return this.sumrewardnum()
    }
    get RecommendAreaList() {
        return GameUtils_1.GameUtils.ConvertToArray(this.recommendarealistLength(), this.recommendarealist, this)
    }
    get SourceList() {
        return GameUtils_1.GameUtils.ConvertToArray(this.sourcelistLength(), this.sourcelist, this)
    }
    get IsNewPrefab() {
        return this.isnewprefab()
    }
    __init(t, s) {
        return this.z7 = t, this.J7 = s, this
    }
    static getRootAsExploreActivity(t, s) {
        return (s || new ExploreActivity)
            .__init(t.readInt32(t.position()) + t.position(), t)
    }
    id() {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    bg(t) {
        var s = this.J7.__offset(this.z7, 6),
            s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(s), s
    }
    exploretitle(t) {
        var s = this.J7.__offset(this.z7, 8),
            s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(s), s
    }
    percentdesc(t) {
        var s = this.J7.__offset(this.z7, 10),
            s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(s), s
    }
    areatitle(t) {
        var s = this.J7.__offset(this.z7, 12),
            s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(s), s
    }
    maintitle(t) {
        var s = this.J7.__offset(this.z7, 14),
            s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(s), s
    }
    desc(t) {
        var s = this.J7.__offset(this.z7, 16),
            s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(s), s
    }
    sumrewarddesc(t) {
        var s = this.J7.__offset(this.z7, 18),
            s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(s), s
    }
    sumrewardnum() {
        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetRecommendarealistAt(t) {
        return this.recommendarealist(t)
    }
    recommendarealist(t) {
        var s = this.J7.__offset(this.z7, 22);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    recommendarealistLength() {
        var t = this.J7.__offset(this.z7, 22);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    recommendarealistArray() {
        var t = this.J7.__offset(this.z7, 22);
        return t ? new Int32Array(this.J7.bytes()
            .buffer, this.J7.bytes()
            .byteOffset + this.J7.__vector(this.z7 + t), this.J7.__vector_len(this.z7 + t)) : null
    }
    GetSourcelistAt(t) {
        return this.sourcelist(t)
    }
    sourcelist(t) {
        var s = this.J7.__offset(this.z7, 24);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    sourcelistLength() {
        var t = this.J7.__offset(this.z7, 24);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    sourcelistArray() {
        var t = this.J7.__offset(this.z7, 24);
        return t ? new Int32Array(this.J7.bytes()
            .buffer, this.J7.bytes()
            .byteOffset + this.J7.__vector(this.z7 + t), this.J7.__vector_len(this.z7 + t)) : null
    }
    isnewprefab() {
        var t = this.J7.__offset(this.z7, 26);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.ExploreActivity = ExploreActivity;
//# sourceMappingURL=ExploreActivity.js.map
