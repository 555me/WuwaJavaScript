"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.GameplayCueReference = void 0;
const GameplayCueController_1 = require("./Controller/GameplayCueController"),
    GameplayCueBase_1 = require("./GameplayCueBase");
class GameplayCueReference extends GameplayCueBase_1.GameplayCueBase {
    constructor() {
        super(...arguments), this.BDf = -1, this.kDf = [], this.qDf = [], this.Ang = void 0
    }
    OnInit() {
        var e = this.CueConfig.Parameters;
        if (0 < e.length && (this.BDf = Number(e[0])), 1 < e.length)
            for (const t of e[1].split("#")) this.kDf.push(Number(t))
    }
    OnCreate() {
        if (0 < this.kDf.length) {
            var e = this.ODf();
            if (e) {
                this.Ang = new WeakRef(e);
                for (const s of this.kDf) {
                    var t = e.AddCue(s, {
                        Instant: this.IsInstant
                    });
                    t !== GameplayCueController_1.INVALID_CUE_HANDLE && t !== GameplayCueController_1.INSTANT_CUE_HANDLE && this.qDf.push(t)
                }
            }
        }
    }
    OnDestroy() {
        if (0 < this.qDf.length) {
            var e = this.Ang?.deref();
            if (e)
                for (const t of this.qDf) e.RemoveCueByHandle(t)
        }
        this.kDf.length = 0, this.qDf.length = 0, this.Ang = void 0
    }
    ODf() {
        if (0 === this.BDf) return this.EntityHandle.Entity?.GetComponent(242)?.VehicleEntity?.GetComponent(238)
    }
}
exports.GameplayCueReference = GameplayCueReference;
//# sourceMappingURL=GameplayCueReference.js.map