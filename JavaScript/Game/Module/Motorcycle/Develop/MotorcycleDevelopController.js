"use strict";
var _a;
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleDevelopController = void 0;
const Protocol_1 = require("../../../../Core/Define/Net/Protocol"),
    ControllerBase_1 = require("../../../../Core/Framework/ControllerBase"),
    Net_1 = require("../../../../Core/Net/Net"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiManager_1 = require("../../../Ui/UiManager"),
    RoleLevelUpSuccessController_1 = require("../../RoleUi/RoleLevel/RoleLevelUpSuccessController");
class MotorcycleDevelopController extends ControllerBase_1.ControllerBase {
    static OnInit() {
        return this.OnRegisterNetEvent(), !0
    }
    static OnClear() {
        return this.OnUnRegisterNetEvent(), !0
    }
    static OnRegisterNetEvent() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnFunctionOpenSet, this.DQe), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnFunctionOpenUpdate, this.RQe), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnEnterVehicle, this.M6l), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnLeaveVehicle, this.E6l), Net_1.Net.Register(26255, MotorcycleDevelopController._mf), Net_1.Net.Register(20476, MotorcycleDevelopController.umf), Net_1.Net.Register(19526, MotorcycleDevelopController.cmf), Net_1.Net.Register(15582, MotorcycleDevelopController.dmf), Net_1.Net.Register(23160, MotorcycleDevelopController.mmf), Net_1.Net.Register(18120, MotorcycleDevelopController.fmf), Net_1.Net.Register(20567, MotorcycleDevelopController.jng)
    }
    static OnUnRegisterNetEvent() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnFunctionOpenSet, this.DQe), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnFunctionOpenUpdate, this.RQe), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnEnterVehicle, this.M6l), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnLeaveVehicle, this.E6l), Net_1.Net.UnRegister(26255), Net_1.Net.UnRegister(20476), Net_1.Net.UnRegister(19526), Net_1.Net.UnRegister(15582), Net_1.Net.UnRegister(23160), Net_1.Net.UnRegister(18120), Net_1.Net.UnRegister(20567)
    }
    static RequestMotorInfo() {
        var e = new Protocol_1.Aki.Protocol.Guf;
        Net_1.Net.Call(16521, e, e => {
            e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 27888) : (ModelManager_1.ModelManager.MotorcycleDevelopModel.UpdateMotorInfo(e.zuf), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.MotorDevelopInfoUpdate), this.hVg = !1)
        })
    }
    static RequestMotorTechLevelUp(o) {
        var e = new Protocol_1.Aki.Protocol.Buf;
        e.Juf = o, Net_1.Net.Call(29190, e, e => {
            e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 18554) : (ModelManager_1.ModelManager.MotorcycleDevelopModel.UpdateOneTechTree(e.Zuf), MotorcycleDevelopController.DDf(o), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.MotorDevelopTechTreeUpdate, !0))
        })
    }
    static DDf(e) {
        var o = ModelManager_1.ModelManager.MotorcycleDevelopModel.GetTechNodeById(e),
            e = ConfigManager_1.ConfigManager.MotorConfig.GetMotorTechConfig(e).TechLv[o.NodeLevel - 1],
            o = {
                Title: "MotorBike_TechTree_LevelUpSuccess",
                TextList: [{
                    TextId: ConfigManager_1.ConfigManager.MotorConfig.GetMotorTechLvConfig(e).Desc,
                    Params: []
                }]
            };
        RoleLevelUpSuccessController_1.RoleLevelUpSuccessController.OpenSuccessEffectView(o)
    }
    static RequestMotorTechTreeSwitch(e, o) {
        var t = new Protocol_1.Aki.Protocol.juf;
        t.ecf = e, Net_1.Net.Call(24697, t, e => {
            e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 28467) : (o && o(), ModelManager_1.ModelManager.MotorcycleDevelopModel.UpdateCurTreeType(e.tcf), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.MotorDevelopTechTreeUpdate, !1))
        })
    }
    static RequestMotorLevelOneKeyReward() {
        var e = new Protocol_1.Aki.Protocol.quf;
        Net_1.Net.Call(20263, e, e => {
            e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 16588) : (ModelManager_1.ModelManager.MotorcycleDevelopModel.UpdateMotorRewardedMaxLevel(e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.MotorDevelopInfoUpdate))
        })
    }
    static RequestMotorTechTaskOneKeyReward(e) {
        var o = new Protocol_1.Aki.Protocol.Nuf;
        o.B6n = e, Net_1.Net.Call(23419, o, e => {
            e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 27418)
        })
    }
    static OpenMotorTechTreeSwitchView() {
        this.Yyf && UiManager_1.UiManager.OpenView("MotorcycleTechTreeSwitchView")
    }
    static async OpenRootView() {
        return void 0 !== await UiManager_1.UiManager.OpenViewAsync("MotorcycleRootView")
    }
    static OpenMotorDevelopTechTreeTabView(e) {
        e = {
            OpenTabView: "MotorcycleTechTreeTabView",
            TreeType: e
        };
        UiManager_1.UiManager.OpenView("MotorcycleRootView", e)
    }
}
exports.MotorcycleDevelopController = MotorcycleDevelopController, (_a = MotorcycleDevelopController).Yyf = !1, MotorcycleDevelopController.hVg = !1, MotorcycleDevelopController.DQe = (e, o) => {
    !o || 10098 !== e || _a.hVg || (_a.hVg = !0, _a.RequestMotorInfo())
}, MotorcycleDevelopController.RQe = (e, o) => {
    !o || 10098 !== e || _a.hVg || (_a.hVg = !0, _a.RequestMotorInfo())
}, MotorcycleDevelopController.M6l = e => {
    ModelManager_1.ModelManager.FunctionModel?.IsOpen(10098) && e.IsDriver && "Motorcycle" === e.VehicleType && (_a.Yyf = !0)
}, MotorcycleDevelopController.E6l = e => {
    ModelManager_1.ModelManager.FunctionModel?.IsOpen(10098) && e.IsDriver && "Motorcycle" === e.VehicleType && (_a.Yyf = !1)
}, MotorcycleDevelopController._mf = e => {
    ModelManager_1.ModelManager.MotorcycleDevelopModel.UpdateMotorInfo(e.zuf), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.MotorDevelopInfoUpdate)
}, MotorcycleDevelopController.umf = e => {
    ModelManager_1.ModelManager.MotorcycleDevelopModel.UpdateMotorExpAndLevel(e), ModelManager_1.ModelManager.MotorcycleDevelopModel.CheckMotorExpChange(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.MotorDevelopInfoUpdate)
}, MotorcycleDevelopController.cmf = e => {
    ModelManager_1.ModelManager.MotorcycleDevelopModel.UpdateAllTreeTask(e.rcf), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.MotorDevelopTaskUpdate)
}, MotorcycleDevelopController.dmf = e => {
    ModelManager_1.ModelManager.MotorcycleDevelopModel.UpdateOneTreeTask(e.vlu), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.MotorDevelopTaskUpdate)
}, MotorcycleDevelopController.mmf = e => {
    ModelManager_1.ModelManager.MotorcycleDevelopModel.UnlockTechNode(e.Juf), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.MotorDevelopTechTreeUpdate, !0)
}, MotorcycleDevelopController.fmf = e => {
    ModelManager_1.ModelManager.MotorcycleDevelopModel.UnlockTechTree(e.ecf), _a.hVg || (_a.hVg = !0, _a.RequestMotorInfo())
}, MotorcycleDevelopController.jng = e => {
    ModelManager_1.ModelManager.MotorcycleDevelopModel.UpdateTechNodeList(e.ocf)
};
//# sourceMappingURL=MotorcycleDevelopController.js.map