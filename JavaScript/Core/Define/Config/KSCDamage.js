"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.KSCDamage = void 0;
class KSCDamage {
    constructor() {
        this.J7 = null, this.z7 = 0
    }
    get Id() {
        return this.id()
    }
    get KscGameplayType() {
        return this.kscgameplaytype()
    }
    get CalculateType() {
        return this.calculatetype()
    }
    get Element() {
        return this.element()
    }
    get RelatedProperty() {
        return this.relatedproperty()
    }
    get Amplify() {
        return this.amplify()
    }
    __init(t, e) {
        return this.z7 = t, this.J7 = e, this
    }
    static getRootAsKSCDamage(t, e) {
        return (e || new KSCDamage).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id() {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readFloat64(this.z7 + t) : 0
    }
    kscgameplaytype() {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    calculatetype() {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    element() {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    relatedproperty() {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 7
    }
    amplify() {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.KSCDamage = KSCDamage;
//# sourceMappingURL=KSCDamage.js.map