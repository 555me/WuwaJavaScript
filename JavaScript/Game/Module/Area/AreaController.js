"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.AreaController = void 0;
const Log_1 = require("../../../Core/Common/Log");
Protocol_1 = require("../../../Core/Define/Net/Protocol");
Net_1 = require("../../../Core/Net/Net");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
UnopenedAreaController_1 = require("../../LevelGamePlay/UnopenedArea/UnopenedAreaController");
ConfigManager_1 = require("../../Manager/ConfigManager");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
UiControllerBase_1 = require("../../Ui/Base/UiControllerBase");
AreaAtmosphere_1 = require("./AreaAtmosphere");
AreaAudio_1 = require("./AreaAudio");
AreaFunctionDispatcher_1 = require("./AreaFunctionDispatcher");
HandlerRegistration_1 = require("./AreaFunction/Handlers/HandlerRegistration");
AreaTags_1 = require("./AreaTags");
class AreaController extends UiControllerBase_1.UiControllerBase
{
    static SetEnterAreaFunctionEnabled(e, r)
    {
        AreaController.ZO0 !== e && (AreaController.ZO0 = e, AreaController.Nx0?.SetEnabled(e, r))
    }
    static get IsEnterAreaFunctionEnabled()
    {
        return AreaController.ZO0
    }
    static OnInit()
    {
        return AreaController.IWe || (AreaController.IWe = new AreaAudio_1.AreaAudio, AreaController.IWe.Init()), AreaController.TWe || (AreaController.TWe = new AreaAtmosphere_1.AreaAtmosphere), AreaController.M3l || (AreaController.M3l = new AreaTags_1.AreaTags, AreaController.M3l.Init()), AreaController.Nx0 || ((0, HandlerRegistration_1.RegisterAllAreaFunctionHandlers)(); AreaController.Nx0 = new AreaFunctionDispatcher_1.AreaFunctionDispatcher, AreaController.Nx0.Init(), AreaController.Nx0.SetEnabled(AreaController.ZO0, "AreaController.OnInit"));
        this.RegisterNetEvent();
        this.RegisterEvents(), !0
    }
    static OnClear()
    {
        return AreaController.IWe && AreaController.IWe.Destroy(), AreaController.TWe && AreaController.TWe.Destroy(), AreaController.M3l && AreaController.M3l.Destroy(), AreaController.Nx0 && AreaController.Nx0.Destroy();
        this.UnRegisterNetEvent();
        this.UnRegisterEvents(), !0
    }
    static OnTick(e)
    {
        AreaController.TWe && AreaController.TWe.OnTick(e), !AreaController.VDi && AreaController.Nx0 && AreaController.Nx0.OnTick(e)
    }
    static RegisterNetEvent()
    {
        Net_1.Net.Register(27914; this.LWe), Net_1.Net.Register(29588; this.bvC)
    }
    static UnRegisterNetEvent()
    {
        Net_1.Net.UnRegister(27914), Net_1.Net.UnRegister(29588)
    }
    static RegisterEvents()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.InitArea; this.DWe), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.TeleportStart; this.bpr), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.TeleportComplete; this.Ilt)
    }
    static UnRegisterEvents()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.InitArea; this.DWe), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.TeleportStart; this.bpr), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.TeleportComplete; this.Ilt)
    }
    static EnterAreaRequest(r, e, o, t)
    {
        AreaController.Nx0?.IncrementPendingAreaRequest();
        e = Protocol_1.Aki.Protocol.iYn.create(
        {
            s5n: e,
            NKa: 0
        });
        Net_1.Net.Call(28495, e; e =>
        {
            try
            {
                e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && e.Q4n !== Protocol_1.Aki.Protocol.Q4n.Proto_PlayerNotInTheScene ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 23858) : o && ModelManager_1.ModelManager.AreaModel.AreaInfo?.AreaId === e.s5n || (Log_1.Log.CheckInfo() && Log_1.Log.Info("Area", 73, "[AreaController.EnterAreaRequest]", ["CurArea", r], ["EnterArea", e.s5n], ["reason", t]), ModelManager_1.ModelManager.AreaModel.SetAreaName(e.s5n)))
            }
            finally
            {
                AreaController.Nx0?.DecrementPendingAreaRequest()
            }
        })
    }
    static EndOverlap(r)
    {
        var e;
        0 !== r && 1 !== r && (AreaController.Nx0?.IncrementPendingAreaRequest(); e = Protocol_1.Aki.Protocol.iYn.create(
        {
            s5n: 0,
            NKa: r
        }), Net_1.Net.Call(28495, e; e =>
        {
            try
            {
                e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && e.Q4n !== Protocol_1.Aki.Protocol.Q4n.Proto_PlayerNotInTheScene ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 23858) : (ModelManager_1.ModelManager.AreaModel.SetAreaInfo(e.s5n), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.ChangeArea, r, e.s5n), Log_1.Log.CheckInfo() && Log_1.Log.Info("Area", 7, "[AreaController.EndOverlap] 离开区域", ["LeaveArea", r], ["EnterArea", e.s5n])))
            }
            finally
            {
                AreaController.Nx0?.DecrementPendingAreaRequest()
            }
        }))
    }
}(exports.AreaController = AreaController).IWe = void 0;
AreaController.TWe = void 0;
AreaController.M3l = void 0;
AreaController.Nx0 = void 0;
AreaController.ZO0 = !0;
AreaController.VDi = !1;
AreaController.DWe = e =>
{
    ModelManager_1.ModelManager.AreaModel.InitArea(e), UnopenedAreaController_1.UnopenedAreaController.AreaCheckInit(ModelManager_1.ModelManager.AreaModel.GetAreaStates())
};
AreaController.LWe = e =>
{
    e || Log_1.Log.CheckWarn() && Log_1.Log.Warn("Area", 7, "[AreaController.AreaStatesChangeNotify] Notify Info Error"), ModelManager_1.ModelManager.AreaModel.ToggleAreaState(e.GRs.p6n, e.GRs.Y4n), UnopenedAreaController_1.UnopenedAreaController.AreaCheckStatesChange(e)
};
AreaController.bpr = () =>
{
    AreaController.VDi = !0
};
AreaController.Ilt = e =>
{
    AreaController.VDi = !1;
    var e = e?.TeleportCfgId;
    e && (e = ConfigManager_1.ConfigManager.WorldMapConfig.GetTeleportEntityConfigId(e)) && (e = (ModelManager_1.ModelManager.CreatureModel?.GetEntityData(e))?.AreaId) && (ModelManager_1.ModelManager.AreaModel.GetArea(e) ? e === ModelManager_1.ModelManager.AreaModel.AreaInfo?.AreaId && ModelManager_1.ModelManager.AreaModel.SetAreaName(e, !0) : ModelManager_1.ModelManager.AreaModel.AddWatchArea(e))
};
AreaController.bvC = e =>
{
    ModelManager_1.ModelManager.CreatureModel.SetScenePlayerArea(e.W5n, e.p6n)
};
//# sourceMappingURL=AreaController.js.map
