"use strict";
var _a;
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MarkFactory = void 0;
const MarkItemEntity_1 = require("../Marks/MarkItemEntity");
class MarkFactory {
    static CreateAndAssembleMark(t) {
        var r = this.sf1(t);
        return this.pn_(r, t), r
    }
    static pn_(t, r) {
        r = this.fn_.get(r.MarkType);
        if (r)
            for (const a of r) t.AddComponent(a)
    }
    static CreateAndAssembleConfigMark(t) {
        var r = this.vn_(t);
        return this.pn_(r, t), r
    }
    static CreateAndAssembleServerMark(t) {
        var r = this.af1(t);
        return this.pn_(r, t), r
    }
    static CreateAndAssembleDynamicConfigMark(t) {
        var r = this.BQu(t);
        return this.pn_(r, t), r
    }
    static sf1(t) {
        var r = new MarkItemEntity_1.MarkItemEntity;
        return r.GamePlay.MarkId = t.MarkId, r.GamePlay.MarkType = t.MarkType, r.GamePlay.Gravity = t.Gravity, r
            .GamePlay.MapId = t.MapId, r
    }
}
exports.MarkFactory = MarkFactory, (_a = MarkFactory)
    .vn_ = t => {
        var r = _a.sf1(t);
        return r.AddComponent(15)
            .MapMarkConfig = t.Config, r.AddComponent(18)
            .EntityId = t.EntityId, r
    }, MarkFactory.af1 = t => {
        var r = _a.sf1(t);
        return r.AddComponent(18)
            .EntityId = t.EntityId, r
    }, MarkFactory.BQu = t => {
        var r = _a.sf1(t);
        return r.AddComponent(15)
            .DynamicConfig = t.DynamicConfig, r
    }, MarkFactory.fn_ = new Map([
        [29, [14]],
        [28, [14]],
        [10, [13]],
        [32, [16, 15]],
        [31, [15]],
        [7, [14]],
        [36, [15]],
        [37, [15]],
        [38, [15]],
        [42, [14]]
    ]);
//# sourceMappingURL=MarkFactory.js.map
