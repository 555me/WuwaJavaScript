"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.DropCatchGameplayInput = void 0;
const DropCatchDefine_1 = require("../../DropCatchDefine");
class DropCatchGameplayInput {
    constructor() {
        this.Glh = new Map, this.zfC = void 0, this.JfC = void 0
    }
    Init(t) {
        this.JfC = t
    }
    Set(t, i) {
        this.Glh.get(t) !== i && this.Glh.set(t, i)
    }
    Get(t) {
        if (void 0 !== this.zfC) {
            var i = this.Glh.get(this.zfC);
            if (void 0 !== i) return i
        }
        return t
    }
    Delete(t) {
        this.Glh.delete(t)
    }
    OnTick() {
        this.RefreshActiveSource()
    }
    RefreshActiveSource() {
        for (const t of DropCatchDefine_1.inputPriority)
            if (void 0 !== this.Glh.get(t)) {
                this.zfC = t;
                break
            } this.JfC?.(this.zfC)
    }
}
exports.DropCatchGameplayInput = DropCatchGameplayInput;
//# sourceMappingURL=DropCatchGameplayInput.js.map