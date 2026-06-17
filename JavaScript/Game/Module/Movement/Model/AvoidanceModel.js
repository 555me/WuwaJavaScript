"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.AvoidanceModel = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    ModelBase_1 = require("../../../../Core/Framework/ModelBase"),
    GameUtils_1 = require("../../../GameUtils");
class AvoidanceModel extends ModelBase_1.ModelBase {
        constructor() {
            super(...arguments), this.ald = void 0, this.hld = void 0, this.UseRVOAvoidance = !1, this
                .SceneItemAvoidanceRadius = 200
        }
        get ZeroTuple32() {
            return void 0 === this.hld && (this.hld = GameUtils_1.GameUtils.CreateFixedLengthTuple(32, !1)), this
                .hld
        }
        GetSingleBitMask(e) {
            var t;
            return e < 0 || 32 <= e ? (Log_1.Log.CheckError() && Log_1.Log.Error("Movement", 72,
                `[AvoidanceModel.GetSingleBitMask] ${e}非法`), new UE.NavAvoidanceMask) : AvoidanceModel.lld ? (
                this.ZeroTuple32[e] = !0, t = new UE.NavAvoidanceMask(...this.ZeroTuple32), this.ZeroTuple32[
                e] = !1, t) : (void 0 === this.ald && (this.ald = GameUtils_1.GameUtils.CreateFixedLengthTuple(
                32, void 0)), void 0 === this.ald[e] && (this.ald[e] = GameUtils_1.GameUtils
                .CreateFixedLengthTuple(32, !1), this.ald[e][e] = !0), new UE.NavAvoidanceMask(...this.ald[
                e]))
        }
        get PlayerAvoidanceGroupMask() {
            return this.GetSingleBitMask(31)
        }
        get SceneItemAvoidanceGroupMask() {
            return this.GetSingleBitMask(6)
        }
        get SceneItemGroupsToAvoidMask() {
            return this.GetSingleBitMask(31)
        }
        OnInit() {
            return !0
        }
        OnClear() {
            return !0
        }
    }(exports.AvoidanceModel = AvoidanceModel)
    .lld = !0;
//# sourceMappingURL=AvoidanceModel.js.map
