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
    UiManager_1 = require("../../../Ui/UiManager"),
    MotorcycleDiyDefine_1 = require("./MotorcycleDiyDefine");
class MotorcycleDiyController extends ControllerBase_1.ControllerBase {
    static OnInit() {
        return this.OnRegisterNetEvent(), !0
    }
    static OnClear() {
        return this.OnUnRegisterNetEvent(), !0
    }
    static OnRegisterNetEvent() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnFunctionOpenSet, this.DQe), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnFunctionOpenUpdate, this.RQe), Net_1.Net.Register(15248, MotorcycleDiyController.Pyf), Net_1.Net.Register(17011, MotorcycleDiyController.Ayf), Net_1.Net.Register(28266, MotorcycleDiyController.Dyf), Net_1.Net.Register(16102, MotorcycleDiyController.Uyf)
    }
    static OnUnRegisterNetEvent() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnFunctionOpenSet, this.DQe), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnFunctionOpenUpdate, this.RQe), Net_1.Net.UnRegister(15248), Net_1.Net.UnRegister(17011), Net_1.Net.UnRegister(28266), Net_1.Net.UnRegister(16102)
    }
    static MotorDiyInfoRequest() {
        var e = Protocol_1.Aki.Protocol.Bpf.create();
        Net_1.Net.Call(24816, e, e => {
            e && (e.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs ? ModelManager_1.ModelManager.MotorcycleDiyModel.UpdateMotorOutlookInfo(e) : ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 18550))
        })
    }
    static EquipMotorSkinRequest(e) {
        var o = Protocol_1.Aki.Protocol.Apf.create();
        o.Z7n = e, Net_1.Net.Call(28750, o, e => {
            e && e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 28180)
        })
    }
    static EquipMotorOutLookRequest(e, o, r, t) {
        var a = Protocol_1.Aki.Protocol.bpf.create();
        a.Gpf = e, a.Tvg = o, a.bvg = r, Net_1.Net.Call(29862, a, e => {
            e && (e.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs ? t && t() : ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 19564))
        })
    }
    static EquipMotorStickerRequest(e, o) {
        var r = ModelManager_1.ModelManager.MotorcycleDiyModel.GetEquippedFrameId(),
            t = ModelManager_1.ModelManager.MotorcycleDiyModel.GetEquippedDecorationIdList();
        this.EquipMotorOutLookRequest(e, t, r, o)
    }
    static EquipMotorFrameRequest(e, o) {
        var r = ModelManager_1.ModelManager.MotorcycleDiyModel.GetEquippedStickerIdList(),
            t = ModelManager_1.ModelManager.MotorcycleDiyModel.GetEquippedDecorationIdList();
        this.EquipMotorOutLookRequest(r, t, e, o)
    }
    static EquipMotorDecorationRequest(e, o) {
        var r = ModelManager_1.ModelManager.MotorcycleDiyModel.GetEquippedStickerIdList(),
            t = ModelManager_1.ModelManager.MotorcycleDiyModel.GetEquippedFrameId();
        this.EquipMotorOutLookRequest(r, e, t, o)
    }
    static async OpenRootView() {
        return void 0 !== await UiManager_1.UiManager.OpenViewAsync("MotorcycleDiyRootView")
    }
    static OpenRootViewByReward(e, o = 0) {
        var r = [],
            t = [];
        let a = l = ModelManager_1.ModelManager.MotorcycleDiyModel.GetEquippedFrameId(),
            n = "MotorcycleDiyFrameTabView";
        switch (o) {
            case 1:
                n = "MotorcycleDiyFrameTabView";
                break;
            case 2:
                n = "MotorcycleDiyStickerTabView";
                break;
            case 3:
                n = "MotorcycleDiyDecorationTabView"
        }
        for (const y of e) {
            var i = ConfigManager_1.ConfigManager.InventoryConfig.GetItemDataTypeByConfigId(y.ConfigId);
            25 === i ? a = y.ConfigId : 21 === i ? r.push(y.ConfigId) : 26 === i && t.push(y.ConfigId)
        }
        if (l !== a && ModelManager_1.ModelManager.MotorcycleDiyModel.IsEquipFrameLockedByPlayer()) return ModelManager_1.ModelManager.MotorcycleDiyModel.ResetSelectedItemInfo(), void ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("MotorDIYWarning02");
        var l = a,
            c = [0, 0, 0];
        for (const v of r) {
            var M = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorStickerConfig(v);
            M && (M = M.PartId, -1 !== (M = MotorcycleDiyDefine_1.MOTORCYCLE_DIY_STICKER_PART.indexOf(M))) && (c[M] = v)
        }
        var _ = ModelManager_1.ModelManager.MotorcycleDiyModel.GetDefaultDecorationIdList();
        for (const D of t) {
            var s = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorDecorationConfig(D);
            s && (s = s.PartId, -1 !== (s = MotorcycleDiyDefine_1.MOTORCYCLE_DIY_DECORATION_PART.indexOf(s))) && (_[s] = D)
        }
        this.EquipMotorOutLookRequest(c, _, l, () => {
            ModelManager_1.ModelManager.MotorcycleDiyModel.ResetSelectedItemInfo();
            var e = {
                OpenTabView: n
            };
            UiManager_1.UiManager.OpenView("MotorcycleDiyRootView", e)
        })
    }
    static OpenMotorGeneralPreviewView(o) {
        var r = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorGeneralPreviewConfig(o);
        if (r) {
            let e = void 0;
            0 < r.Sticker.length ? e = "MotorcycleDiyStickerPreviewView" : 0 < r.Decorations.length && (e = "MotorcycleDiyDecorationPreviewView"), e && UiManager_1.UiManager.OpenView(e, o)
        }
    }
}
exports.MotorcycleDiyController = MotorcycleDiyController, (_a = MotorcycleDiyController).DQe = (e, o) => {
    o && 10098 === e && _a.MotorDiyInfoRequest()
}, MotorcycleDiyController.RQe = (e, o) => {
    o && 10098 === e && _a.MotorDiyInfoRequest()
}, MotorcycleDiyController.Pyf = e => {
    e && ModelManager_1.ModelManager.MotorcycleDiyModel.UpdateMotorCanUseOutlookInfo(e)
}, MotorcycleDiyController.Ayf = e => {
    e && (ModelManager_1.ModelManager.MotorcycleDiyModel.AddMotorOutlookInfo(e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.MotorDiyInfoUpdate))
}, MotorcycleDiyController.Dyf = e => {
    e && (ModelManager_1.ModelManager.MotorcycleDiyModel.UpdateMotorOutlookOwnedChange(e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.MotorDiyInfoUpdate))
}, MotorcycleDiyController.Uyf = e => {
    e && (ModelManager_1.ModelManager.MotorcycleDiyModel.UpdateMotorOutlookEquippedChange(e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.MotorDiyInfoUpdate))
};
//# sourceMappingURL=MotorcycleDiyController.js.map