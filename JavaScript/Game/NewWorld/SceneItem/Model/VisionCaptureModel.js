"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.VisionCaptureModel = void 0;
const Log_1 = require("../../../../Core/Common/Log"),
    ModelBase_1 = require("../../../../Core/Framework/ModelBase");
class VisionCaptureModel extends ModelBase_1.ModelBase {
    constructor() {
        super(...arguments), this.jsr = void 0, this.Vku = void 0, this.jif = void 0
    }
    OnInit() {
        return this.jsr = new Map, this.Vku = new Map, this.jif = new Map, !0
    }
    AddVisionCapture(i, e) {
        i && (this.jsr.has(i) && Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneGameplay", 7, "[VisionCaptureModel]重复添加收服声骸", ["Capture Owner ID:", i]), this.jsr.set(i, e)), this.jif.set(e, !0)
    }
    AddVisionCaptureFinish(i, e) {
        i && this.Vku.set(i, e)
    }
    RemoveVisionCapture(i, e = 0) {
        i && (this.jsr.delete(i), this.Vku.delete(i)), this.jif.delete(e)
    }
    GetVisionCapture(i) {
        return this.jsr.get(i)
    }
    GetVisionFinish() {
        return this.Vku
    }
    get AllVisionEntityIds() {
        return this.jif
    }
    OnClear() {
        return this.jsr = void 0, this.Vku?.clear(), this.Vku = void 0, this.jif?.clear(), !(this.jif = void 0)
    }
}
exports.VisionCaptureModel = VisionCaptureModel;
//# sourceMappingURL=VisionCaptureModel.js.map