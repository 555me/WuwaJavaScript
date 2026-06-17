"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SequenceCamera = void 0;
const Log_1 = require("../../Core/Common/Log"),
    Entity_1 = require("../../Core/Entity/Entity"),
    GameBudgetAllocatorConfigCreator_1 = require("../World/Define/GameBudgetAllocatorConfigCreator"),
    SequenceCameraDisplayComponent_1 = require("./SequenceCameraDisplayComponent"),
    SequenceCameraPlayerComponent_1 = require("./SequenceCameraPlayerComponent");
class SequenceCamera extends Entity_1.Entity {
    constructor() {
        super(...arguments), this.ele = void 0, this.yme = void 0
    }
    static StaticGameBudgetConfig() {
        return GameBudgetAllocatorConfigCreator_1.GameBudgetAllocatorConfigCreator.TsAlwaysTick2Config
    }
    get DisplayComponent() {
        return this.ele
    }
    get PlayerComponent() {
        return this.yme
    }
    OnCreate(e) {
        return e ? !!this.AddComponent(SequenceCameraDisplayComponent_1.SequenceCameraDisplayComponent, 0, e) &&
            !!this.AddComponent(SequenceCameraPlayerComponent_1.SequenceCameraPlayerComponent, 0, e) && (this
                .RegisterToGameBudgetController(void 0), !0) : (Log_1.Log.CheckError() && Log_1.Log.Error(
                "Camera", 57, "Invalid CameraModelInstance on Create SequenceCamera"), !1)
    }
    OnStart() {
        return this.ele = this.GetComponent(9), this.yme = this.GetComponent(10), !0
    }
    OnClear() {
        return this.ele = void 0, !(this.yme = void 0)
    }
}
exports.SequenceCamera = SequenceCamera;
//# sourceMappingURL=SequenceCamera.js.map
