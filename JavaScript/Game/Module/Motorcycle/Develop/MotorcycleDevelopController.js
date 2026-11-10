"use strict";
var _a;
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MotorcycleDevelopController = void 0;
const Protocol_1 = require("../../../../Core/Define/Net/Protocol");
ControllerBase_1 = require("../../../../Core/Framework/ControllerBase");
Net_1 = require("../../../../Core/Net/Net");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
UiManager_1 = require("../../../Ui/UiManager");
RoleLevelUpSuccessController_1 = require("../../RoleUi/RoleLevel/RoleLevelUpSuccessController");
class MotorcycleDevelopController extends ControllerBase_1.ControllerBase
{
    static OnInit()
    {
        return this.OnRegisterNetEvent(), !0
    }
    static OnClear()
    {
        return this.OnUnRegisterNetEvent(), !0
    }
    static OnRegisterNetEvent()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnFunctionOpenSet; this.DQe), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnFunctionOpenUpdate; this.RQe), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnEnterVehicle; this.M6l), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnLeaveVehicle; this.E6l), Net_1.Net.Register(25272, MotorcycleDevelopController.Tmf), Net_1.Net.Register(20982, MotorcycleDevelopController.bmf), Net_1.Net.Register(22808, MotorcycleDevelopController.Rmf), Net_1.Net.Register(22342, MotorcycleDevelopController.wmf), Net_1.Net.Register(17862, MotorcycleDevelopController.Lmf), Net_1.Net.Register(20699, MotorcycleDevelopController.Pmf), Net_1.Net.Register(23811, MotorcycleDevelopController.$ng)
    }
    static OnUnRegisterNetEvent()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnFunctionOpenSet; this.DQe), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnFunctionOpenUpdate; this.RQe), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnEnterVehicle; this.M6l), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnLeaveVehicle; this.E6l), Net_1.Net.UnRegister(25272), Net_1.Net.UnRegister(20982), Net_1.Net.UnRegister(22808), Net_1.Net.UnRegister(22342), Net_1.Net.UnRegister(17862), Net_1.Net.UnRegister(20699), Net_1.Net.UnRegister(23811)
    }
    static RequestMotorInfo()
    {
        var e = new Protocol_1.Aki.Protocol.ecf;
        Net_1.Net.Call(17813, e; e =>
        {
            e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 22936) : (ModelManager_1.ModelManager.MotorcycleDevelopModel.UpdateMotorInfo(e.ccf), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.MotorDevelopInfoUpdate); this.F8g = !1)
        })
    }
    static RequestMotorTechLevelUp(o)
    {
        var e = new Protocol_1.Aki.Protocol.Yuf;
        e.dcf = o, Net_1.Net.Call(27727, e; e =>
        {
            e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 15127) : (ModelManager_1.ModelManager.MotorcycleDevelopModel.UpdateOneTechTree(e.mcf), MotorcycleDevelopController.UDf(o), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.MotorDevelopTechTreeUpdate, !0))
        })
    }
    static UDf(e)
    {
        var o = ModelManager_1.ModelManager.MotorcycleDevelopModel.GetTechNodeById(e);
        e = ConfigManager_1.ConfigManager.MotorConfig.GetMotorTechConfig(e).TechLv[o.NodeLevel - 1];
        o = {
            Title: "MotorBike_TechTree_LevelUpSuccess",
            TextList: [
            {
                TextId: ConfigManager_1.ConfigManager.MotorConfig.GetMotorTechLvConfig(e).Desc,
                Params: []
            }]
        };
        RoleLevelUpSuccessController_1.RoleLevelUpSuccessController.OpenSuccessEffectView(o)
    }
    static RequestMotorTechTreeSwitch(e, o)
    {
        var t = new Protocol_1.Aki.Protocol.ncf;
        t.fcf = e, Net_1.Net.Call(25166, t; e =>
        {
            e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 17554) : (o && o(), ModelManager_1.ModelManager.MotorcycleDevelopModel.UpdateCurTreeType(e.gcf), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.MotorDevelopTechTreeUpdate, !1))
        })
    }
    static RequestMotorLevelOneKeyReward()
    {
        var e = new Protocol_1.Aki.Protocol.Juf;
        Net_1.Net.Call(15900, e; e =>
        {
            e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 17604) : (ModelManager_1.ModelManager.MotorcycleDevelopModel.UpdateMotorRewardedMaxLevel(e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.MotorDevelopInfoUpdate))
        })
    }
    static RequestMotorTechTaskOneKeyReward(e)
    {
        var o = new Protocol_1.Aki.Protocol.icf;
        o.B6n = e, Net_1.Net.Call(27567, o; e =>
        {
            e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 26986)
        })
    }
    static OpenMotorTechTreeSwitchView()
    {
        this.uSf && UiManager_1.UiManager.OpenView("MotorcycleTechTreeSwitchView")
    }
    static async OpenRootView()
    {
        return void 0 !== await UiManager_1.UiManager.OpenViewAsync("MotorcycleRootView")
    }
    static OpenMotorDevelopTechTreeTabView(e)
    {
        e = {
            OpenTabView: "MotorcycleTechTreeTabView",
            TreeType: e
        };
        UiManager_1.UiManager.OpenView("MotorcycleRootView", e)
    }
}
exports.MotorcycleDevelopController = MotorcycleDevelopController, (_a = MotorcycleDevelopController).uSf = !1;
MotorcycleDevelopController.F8g = !1;
MotorcycleDevelopController.DQe = (e, o) =>
{
    !o || 10098 !== e || _a.F8g || (_a.F8g = !0, _a.RequestMotorInfo())
};
MotorcycleDevelopController.RQe = (e, o) =>
{
    !o || 10098 !== e || _a.F8g || (_a.F8g = !0, _a.RequestMotorInfo())
};
MotorcycleDevelopController.M6l = e =>
{
    ModelManager_1.ModelManager.FunctionModel?.IsOpen(10098) && e.IsDriver && "Motorcycle" === e.VehicleType && (_a.uSf = !0)
};
MotorcycleDevelopController.E6l = e =>
{
    ModelManager_1.ModelManager.FunctionModel?.IsOpen(10098) && e.IsDriver && "Motorcycle" === e.VehicleType && (_a.uSf = !1)
};
MotorcycleDevelopController.Tmf = e =>
{
    ModelManager_1.ModelManager.MotorcycleDevelopModel.UpdateMotorInfo(e.ccf), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.MotorDevelopInfoUpdate)
};
MotorcycleDevelopController.bmf = e =>
{
    ModelManager_1.ModelManager.MotorcycleDevelopModel.UpdateMotorExpAndLevel(e), ModelManager_1.ModelManager.MotorcycleDevelopModel.CheckMotorExpChange(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.MotorDevelopInfoUpdate)
};
MotorcycleDevelopController.Rmf = e =>
{
    ModelManager_1.ModelManager.MotorcycleDevelopModel.UpdateAllTreeTask(e.pcf), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.MotorDevelopTaskUpdate)
};
MotorcycleDevelopController.wmf = e =>
{
    ModelManager_1.ModelManager.MotorcycleDevelopModel.UpdateOneTreeTask(e.vlu), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.MotorDevelopTaskUpdate)
};
MotorcycleDevelopController.Lmf = e =>
{
    ModelManager_1.ModelManager.MotorcycleDevelopModel.UnlockTechNode(e.dcf), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.MotorDevelopTechTreeUpdate, !0)
};
MotorcycleDevelopController.Pmf = e =>
{
    ModelManager_1.ModelManager.MotorcycleDevelopModel.UnlockTechTree(e.fcf), ModelManager_1.ModelManager.MotorcycleDevelopModel.UpdateTechTreeNewUnlocked(e.fcf, !0), _a.F8g || (_a.F8g = !0, _a.RequestMotorInfo())
}, MotorcycleDevelopController.$ng = e =>
{
    ModelManager_1.ModelManager.MotorcycleDevelopModel.UpdateTechNodeList(e.vcf)
};
//# sourceMappingURL=MotorcycleDevelopController.js.map
