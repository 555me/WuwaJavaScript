"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.HonamiStoryTalent = void 0;
const GameUtils_1 = require("../../../Game/GameUtils"),
    DicIntInt_1 = require("./SubType/DicIntInt");
class HonamiStoryTalent {
    constructor() {
        this.J7 = null, this.z7 = 0
    }
    get Id() {
        return this.id()
    }
    get ActivityId() {
        return this.activityid()
    }
    get PreId() {
        return GameUtils_1.GameUtils.ConvertToArray(this.preidLength(), this.preid, this)
    }
    get EffectIds() {
        return GameUtils_1.GameUtils.ConvertToArray(this.effectidsLength(), this.effectids, this)
    }
    get Area() {
        return this.area()
    }
    get Type() {
        return this.type()
    }
    get IndexId() {
        return this.indexid()
    }
    get IndexSortId() {
        return this.indexsortid()
    }
    get ConsumeItems() {
        return GameUtils_1.GameUtils.ConvertToMap(this.consumeitemsLength(), this.consumeitemsKey, this
            .consumeitemsValue, this)
    }
    consumeitemsKey(t) {
        return this.consumeitems(t)
            ?.key()
    }
    consumeitemsValue(t) {
        return this.consumeitems(t)
            ?.value()
    }
    get Icon() {
        return this.icon()
    }
    get GreyIcon() {
        return this.greyicon()
    }
    get Name() {
        return this.name()
    }
    get Desc() {
        return this.desc()
    }
    get MidTitle() {
        return this.midtitle()
    }
    get MidDexc() {
        return this.middexc()
    }
    get LockPopTip() {
        return this.lockpoptip()
    }
    get LockPanelTip() {
        return this.lockpaneltip()
    }
    get SuccessTitle() {
        return this.successtitle()
    }
    get SuccessDesc() {
        return this.successdesc()
    }
    get SuccessDescParams() {
        return GameUtils_1.GameUtils.ConvertToArray(this.successdescparamsLength(), this.successdescparams, this)
    }
    get FlowListName() {
        return this.flowlistname()
    }
    get FlowId() {
        return this.flowid()
    }
    get StateId() {
        return this.stateid()
    }
    get BoZaiTalk() {
        return this.bozaitalk()
    }
    __init(t, s) {
        return this.z7 = t, this.J7 = s, this
    }
    static getRootAsHonamiStoryTalent(t, s) {
        return (s || new HonamiStoryTalent)
            .__init(t.readInt32(t.position()) + t.position(), t)
    }
    id() {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    activityid() {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetPreidAt(t) {
        return this.preid(t)
    }
    preid(t) {
        var s = this.J7.__offset(this.z7, 8);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    preidLength() {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    preidArray() {
        var t = this.J7.__offset(this.z7, 8);
        return t ? new Int32Array(this.J7.bytes()
            .buffer, this.J7.bytes()
            .byteOffset + this.J7.__vector(this.z7 + t), this.J7.__vector_len(this.z7 + t)) : null
    }
    GetEffectidsAt(t) {
        return this.effectids(t)
    }
    effectids(t) {
        var s = this.J7.__offset(this.z7, 10);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    effectidsLength() {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    effectidsArray() {
        var t = this.J7.__offset(this.z7, 10);
        return t ? new Int32Array(this.J7.bytes()
            .buffer, this.J7.bytes()
            .byteOffset + this.J7.__vector(this.z7 + t), this.J7.__vector_len(this.z7 + t)) : null
    }
    area() {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    type() {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    indexid() {
        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    indexsortid() {
        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetConsumeitemsAt(t, s) {
        return this.consumeitems(t)
    }
    consumeitems(t, s) {
        var i = this.J7.__offset(this.z7, 20);
        return i ? (s || new DicIntInt_1.DicIntInt)
            .__init(this.J7.__indirect(this.J7.__vector(this.z7 + i) + 4 * t), this.J7) : null
    }
    consumeitemsLength() {
        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    icon(t) {
        var s = this.J7.__offset(this.z7, 22),
            s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(s), s
    }
    greyicon(t) {
        var s = this.J7.__offset(this.z7, 24),
            s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(s), s
    }
    name(t) {
        var s = this.J7.__offset(this.z7, 26),
            s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(s), s
    }
    desc(t) {
        var s = this.J7.__offset(this.z7, 28),
            s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(s), s
    }
    midtitle(t) {
        var s = this.J7.__offset(this.z7, 30),
            s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(s), s
    }
    middexc(t) {
        var s = this.J7.__offset(this.z7, 32),
            s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(s), s
    }
    lockpoptip(t) {
        var s = this.J7.__offset(this.z7, 34),
            s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(s), s
    }
    lockpaneltip(t) {
        var s = this.J7.__offset(this.z7, 36),
            s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(s), s
    }
    successtitle(t) {
        var s = this.J7.__offset(this.z7, 38),
            s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(s), s
    }
    successdesc(t) {
        var s = this.J7.__offset(this.z7, 40),
            s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(s), s
    }
    GetSuccessdescparamsAt(t) {
        return this.successdescparams(t)
    }
    successdescparams(t, s) {
        var i = this.J7.__offset(this.z7, 42),
            i = i ? this.J7.__string(this.J7.__vector(this.z7 + i) + 4 * t, s) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    successdescparamsLength() {
        var t = this.J7.__offset(this.z7, 42);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    flowlistname(t) {
        var s = this.J7.__offset(this.z7, 44),
            s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(s), s
    }
    flowid() {
        var t = this.J7.__offset(this.z7, 46);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    stateid() {
        var t = this.J7.__offset(this.z7, 48);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    bozaitalk(t) {
        var s = this.J7.__offset(this.z7, 50),
            s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(s), s
    }
}
exports.HonamiStoryTalent = HonamiStoryTalent;
//# sourceMappingURL=HonamiStoryTalent.js.map
