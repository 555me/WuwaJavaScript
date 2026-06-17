"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SkeletalMeshEffectContext = void 0;
const cpp_1 = require("cpp"),
    EffectContext_1 = require("./EffectContext");
class SkeletalMeshEffectContext extends EffectContext_1.EffectContext {
    constructor() {
        super(...arguments), this.SkeletalMeshComp = void 0, this.IsSyncEffectTimeScale = !1, this
            .IsSyncEventTimeToEffectTime = !1
    }
    ToKuroEffectContext(t) {
        super.ToKuroEffectContext(t), t instanceof cpp_1.FSkeletalMeshEffectContext && (t
            .SkeletalMeshComponent = this.SkeletalMeshComp, t.IsSyncTimeDilation = this
            .IsSyncEffectTimeScale, t.IsSyncEventTimeToEffectTime = this.IsSyncEventTimeToEffectTime)
    }
}
exports.SkeletalMeshEffectContext = SkeletalMeshEffectContext;
//# sourceMappingURL=SkeletalMeshEffectContext.js.map
