"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorOnlineBuff = void 0;
class MotorOnlineBuff {
    constructor() {
        this.J7 = null, this.z7 = 0
    }
    get Id() {
        return this.id()
    }
    get InstId() {
        return this.instid()
    }
    get TriggerRank() {
        return this.triggerrank()
    }
    get BroadcastGroup() {
        return this.broadcastgroup()
    }
    __init(t, r) {
        return this.z7 = t, this.J7 = r, this
    }
    static getRootAsMotorOnlineBuff(t, r) {
        return (r || new MotorOnlineBuff).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id() {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    instid() {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    triggerrank() {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    broadcastgroup() {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.MotorOnlineBuff = MotorOnlineBuff;
//# sourceMappingURL=MotorOnlineBuff.js.map