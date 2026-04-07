"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ChessboardPoint = void 0;
const Rotator_1 = require("../../../../../../Core/Utils/Math/Rotator"),
    Vector_1 = require("../../../../../../Core/Utils/Math/Vector");
class ChessboardPoint {
    constructor() {
        this.xe = 0, this.aei = 0, this.UAe = Vector_1.Vector.Create(), this.hwe = Rotator_1.Rotator.Create(), this.sbC = void 0
    }
    Init(t, o, s, r, i) {
        this.xe = t, this.aei = i, this.UAe.DeepCopy(o), this.hwe.DeepCopy(s), r && (this.sbC = Rotator_1.Rotator.Create(), this.sbC.DeepCopy(r))
    }
    GetId() {
        return this.xe
    }
    GetSortIndex() {
        return this.aei
    }
    GetMoveLocationAndRotator(t = !0) {
        return [this.UAe, this.GetPointRotator(t)]
    }
    GetPointLocation() {
        return this.UAe
    }
    GetPointRotator(t = !0) {
        return !t && this.sbC ? this.sbC : this.hwe
    }
}
exports.ChessboardPoint = ChessboardPoint;
//# sourceMappingURL=ChessboradPoint.js.map