"use strict";
var _a;
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleDiyController = void 0;
const Protocol_1 = require("../../../../Core/Define/Net/Protocol"),
    ControllerBase_1 = require("../../../../Core/Framework/ControllerBase"),
    Net_1 = require("../../../../Core/Net/Net"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiManager_1 = require("../../../Ui/UiManager");
class MotorcycleDiyController extends ControllerBase_1.ControllerBase {
    static OnInit() {
        return this.OnRegisterNetEvent(), !0
    }
    static OnClear() {
        return this.OnUnRegisterNetEvent(), !0
    }
    static OnRegisterNetEvent() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnFunctionOpenSet, this.DQe), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnFunctionOpenUpdate, this.RQe), Net_1.Net.Register(16775, MotorcycleDiyController.DCf), Net_1.Net.Register(29090, MotorcycleDiyController.UCf), Net_1.Net.Register(25678, MotorcycleDiyController.xCf), Net_1.Net.Register(28458, MotorcycleDiyController.BCf)
    }
    static OnUnRegisterNetEvent() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnFunctionOpenSet, this.DQe), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnFunctionOpenUpdate, this.RQe), Net_1.Net.UnRegister(16775), Net_1.Net.UnRegister(29090), Net_1.Net.UnRegister(25678), Net_1.Net.UnRegister(28458)
    }
    static MotorDiyInfoRequest() {
        var e = Protocol_1.Aki.Protocol.C0f.create();
        Net_1.Net.Call(24228, e, e => {
            e && (e.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs ? ModelManager_1.ModelManager.MotorcycleDiyModel.UpdateMotorOutlookInfo(e) : ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 15886))
        })
    }
    static EquipMotorSkinRequest(e) {
        var t = Protocol_1.Aki.Protocol.d0f.create();
        t.Z7n = e, Net_1.Net.Call(17146, t, e => {
            e && e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 25016)
        })
    }
    static EquipMotorStickerRequest(e, t) {
        var o = Protocol_1.Aki.Protocol.h0f.create();
        o.S0f = e, Net_1.Net.Call(21760, o, e => {
            e && (e.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs ? t && t() : ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 22566))
        })
    }
    static UnloadAllAndEquipMotorSticker(e, t) {
        var o = [0, 0, 0],
            r = [1, 2, 3];
        for (const l of e) {
            var n = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorStickerConfig(l);
            n && (n = n.PartId, -1 !== (n = r.indexOf(n))) && (o[n] = l)
        }
        this.EquipMotorStickerRequest(o, t)
    }
    static OpenDiyRootViewByEquip(e) {
        this.UnloadAllAndEquipMotorSticker(e, () => {
            ModelManager_1.ModelManager.MotorcycleDiyModel.ResetSelectStickerInfo(), UiManager_1.UiManager.OpenView("MotorcycleDiyRootView")
        })
    }
}
exports.MotorcycleDiyController = MotorcycleDiyController, (_a = MotorcycleDiyController).DQe = (e, t) => {
    t && 10098 === e && _a.MotorDiyInfoRequest()
}, MotorcycleDiyController.RQe = (e, t) => {
    t && 10098 === e && _a.MotorDiyInfoRequest()
}, MotorcycleDiyController.DCf = e => {
    e && ModelManager_1.ModelManager.MotorcycleDiyModel.UpdateMotorCanUseSkinInfo(e)
}, MotorcycleDiyController.UCf = e => {
    e && (ModelManager_1.ModelManager.MotorcycleDiyModel.AddMotorOutlookInfo(e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.MotorDiyInfoUpdate))
}, MotorcycleDiyController.xCf = e => {
    e && (ModelManager_1.ModelManager.MotorcycleDiyModel.UpdateMotorOutlookOwnedChange(e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.MotorDiyInfoUpdate))
}, MotorcycleDiyController.BCf = e => {
    e && (ModelManager_1.ModelManager.MotorcycleDiyModel.UpdateMotorOutlookEquippedChange(e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.MotorDiyInfoUpdate))
};
//# sourceMappingURL=MotorcycleDiyController.js.map