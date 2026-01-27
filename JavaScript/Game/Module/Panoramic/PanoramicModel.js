"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PanoramicModel = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    ModelBase_1 = require("../../../Core/Framework/ModelBase"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem");
class PanoramicModel extends ModelBase_1.ModelBase {
    constructor() {
        super(...arguments), this.UVm = void 0, this.xVm = void 0, this.cSa = !1, this.fnf = !1, this.Qvf = 0
    }
    get IsPanoramic() {
        return this.fnf
    }
    set IsPanoramic(t) {
        this.fnf = t
    }
    get PlayMoveMotorTag() {
        return this.Qvf
    }
    set PlayMoveMotorTag(t) {
        this.Qvf = t
    }
    OnInit() {
        return this.UVm = void 0, this.cSa = !1, this.fnf = !1, this.xVm = new Map, !0
    }
    OnClear() {
        return this.UVm = void 0, this.cSa = !1, this.fnf = !1, this.ClearPoint(), !0
    }
    OnLeaveLevel() {
        return this.UVm = void 0, this.cSa = !1, this.fnf = !1, this.ClearPoint(), !0
    }
    AddPoint(t, i) {
        this.xVm || (this.xVm = new Map), this.xVm?.has(t) && Log_1.Log.CheckInfo() && Log_1.Log.Info("Panoramic", 45, "[环视] AddPoint but already have", ["Id", t]), this.xVm?.set(t, i)
    }
    RemovePoint(t) {
        var i;
        this.xVm?.has(t) && (i = this.xVm?.get(t), this.UVm === i && (this.UVm = void 0), this.xVm?.delete(t))
    }
    ClearPoint() {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Panoramic", 45, "[环视] ClearPoint"), this.xVm?.clear(), this.xVm = void 0
    }
    FindPoint(t) {
        if (this.xVm?.has(t)) return this.xVm?.get(t);
        Log_1.Log.CheckWarn() && Log_1.Log.Warn("Panoramic", 45, "[环视] FindPoint not find")
    }
    GetPoint() {
        return this.xVm
    }
    GetPointNum() {
        return this.xVm?.size ?? 0
    }
    SetCurrentPanoramic(t, i = !1) {
        if (!t) return i ? void(this.UVm = void 0) : (this.ChangeAllPanoramicType(0), void(this.cSa && (this.cSa = !1, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnPanoramicDisable))));
        this.cSa || (this.cSa = !0, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnPanoramicActive)), t?.GetId() !== this.UVm?.GetId() && (this.ChangeAllPanoramicTypeExecptWhich(0, t?.GetId()), this.UVm = t), this.UVm?.ChangeSpotType(1)
    }
    GetCurrentPanoramic() {
        return this.UVm
    }
    ChangeAllPanoramicType(i) {
        this.xVm?.forEach(t => {
            t.ChangeSpotType(i)
        })
    }
    ChangeAllPanoramicTypeExecptWhich(i, e) {
        this.xVm?.forEach(t => {
            t.GetId() !== e && t.ChangeSpotType(i)
        })
    }
}
exports.PanoramicModel = PanoramicModel;
//# sourceMappingURL=PanoramicModel.js.map