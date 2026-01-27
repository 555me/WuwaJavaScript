"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.GameplayCueReference = void 0;
const GameplayCueController_1 = require("./Controller/GameplayCueController"),
    GameplayCueBase_1 = require("./GameplayCueBase");
class GameplayCueReference extends GameplayCueBase_1.GameplayCueBase {
    constructor() {
        super(...arguments), this._wf = -1, this.uwf = [], this.cwf = [], this.UWf = void 0
    }
    OnInit() {
        var e = this.CueConfig.Parameters;
        if (0 < e.length && (this._wf = Number(e[0])), 1 < e.length)
            for (const t of e[1].split("#")) this.uwf.push(Number(t))
    }
    OnCreate() {
        if (0 < this.uwf.length) {
            var e = this.dwf();
            if (e) {
                this.UWf = new WeakRef(e);
                for (const s of this.uwf) {
                    var t = e.AddCue(s, {
                        Instant: this.IsInstant
                    });
                    t !== GameplayCueController_1.INVALID_CUE_HANDLE && t !== GameplayCueController_1.INSTANT_CUE_HANDLE && this.cwf.push(t)
                }
            }
        }
    }
    OnDestroy() {
        if (0 < this.cwf.length) {
            var e = this.UWf?.deref();
            if (e)
                for (const t of this.cwf) e.RemoveCueByHandle(t)
        }
        this.uwf.length = 0, this.cwf.length = 0, this.UWf = void 0
    }
    dwf() {
        if (0 === this._wf) return this.EntityHandle.Entity?.GetComponent(242)?.VehicleEntity?.GetComponent(238)
    }
}
exports.GameplayCueReference = GameplayCueReference;
//# sourceMappingURL=GameplayCueReference.js.map