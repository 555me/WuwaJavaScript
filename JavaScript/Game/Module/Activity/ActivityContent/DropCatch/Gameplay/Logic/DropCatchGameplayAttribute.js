"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.DropCatchGameplayAttribute = void 0;
class DropCatchGameplayAttribute {
    constructor(t, e) {
        this.Z$g = t, this.rDa = e, this.eWg = 0, this.eWg = this.rDa
    }
    GetBaseValue() {
        return this.rDa
    }
    GetFinalValue() {
        return this.eWg
    }
    SetFinalValue(t) {
        this.eWg = t
    }
    GetAttrName() {
        return this.Z$g
    }
    Reset() {
        this.eWg = this.rDa
    }
}
exports.DropCatchGameplayAttribute = DropCatchGameplayAttribute;
//# sourceMappingURL=DropCatchGameplayAttribute.js.map