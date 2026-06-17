"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SkipToMapWithPhantomAreaChallenge = void 0;
const ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    SkipTask_1 = require("./SkipTask");
class SkipToMapWithPhantomAreaChallenge extends SkipTask_1.SkipTask {
    OnRun(e) {
        ControllerHolder_1.ControllerHolder.PhantomArenaBattleController.OpenPhantomArenaMapEntrance(e, !0),
            this.Finish()
    }
}
exports.SkipToMapWithPhantomAreaChallenge = SkipToMapWithPhantomAreaChallenge;
//# sourceMappingURL=SkipToMapWithPhantomAreaChallenge.js.map
