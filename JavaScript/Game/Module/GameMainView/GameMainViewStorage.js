"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.GameMainViewStorage = void 0;
class GameMainViewStorage {
    static RegisterMainViewInfo(e, t) {
        this.fHu.set(e, t)
    }
    static RegisterMainViewInfoWorldInstance(e, t) {
        this.cpg.set(e, t)
    }
    static GetMainViewInfo(e, t) {
        return 12 === e ? this.cpg.get(t) : this.fHu.get(e)
    }
    static HasRegisterMainViewInfo(e, t) {
        return 12 === e ? this.cpg.has(t) : this.fHu.has(e)
    }
}(exports.GameMainViewStorage = GameMainViewStorage).fHu = new Map, GameMainViewStorage.cpg = new Map;
//# sourceMappingURL=GameMainViewStorage.js.map