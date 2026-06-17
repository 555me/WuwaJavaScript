"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.InputLayerHelper = void 0;
const EventDefine_1 = require("../../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../../Manager/ModelManager");
class InputLayerHelper {
    constructor() {
        this.Bhh = void 0, this.yhf = 0, this.vq = !1, this.xie = () => {
            this._rl()
        }, this.M6l = e => {
            this._rl()
        }, this.E6l = e => {
            this._rl()
        }
    }
    Init(e) {
        this.Bhh = ControllerHolder_1.ControllerHolder.InputController.CreateInputLayer(e), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.OnChangeRole, this.xie), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.OnEnterVehicle, this.M6l), EventSystem_1.EventSystem.Add(EventDefine_1
                .EEventName.OnLeaveVehicle, this.E6l)
    }
    Clear() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnChangeRole, this.xie), EventSystem_1.EventSystem
            .Remove(EventDefine_1.EEventName.OnEnterVehicle, this.M6l), EventSystem_1.EventSystem.Remove(
                EventDefine_1.EEventName.OnLeaveVehicle, this.E6l), this.vq && this.RemoveInputLayer(), this.Bhh &&
            (this.Bhh.Clear(), this.Bhh = void 0)
    }
    AddInputLayer() {
        this.vq || (this.vq = !0, this._rl())
    }
    RemoveInputLayer() {
        this.vq && (this.vq = !1, this._rl())
    }
    GetInputLayer() {
        return this.Bhh
    }
    _rl() {
        if (this.Bhh)
            if (this.vq) {
                var t = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity;
                let e = t?.Id;
                t = t?.Entity?.CheckGetComponent(246);
                (e = (e = t && t.VehicleEntity?.Valid ? t.VehicleEntity?.Id : e) ?? 0) !== this.yhf && (this.yhf =
                        e, ControllerHolder_1.ControllerHolder.InputController.RemoveInputLayer(this.Bhh), e) &&
                    ControllerHolder_1.ControllerHolder.InputController.AddInputLayer(e, this.Bhh)
            } else 0 !== this.yhf && (this.yhf = 0, ControllerHolder_1.ControllerHolder.InputController
                .RemoveInputLayer(this.Bhh))
    }
}
exports.InputLayerHelper = InputLayerHelper;
//# sourceMappingURL=InputLayerHelper.js.map
