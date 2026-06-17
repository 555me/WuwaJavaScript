"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.AreaController = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    Net_1 = require("../../../Core/Net/Net"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    UnopenedAreaController_1 = require("../../LevelGamePlay/UnopenedArea/UnopenedAreaController"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    UiControllerBase_1 = require("../../Ui/Base/UiControllerBase"),
    AreaAtmosphere_1 = require("./AreaAtmosphere"),
    AreaAudio_1 = require("./AreaAudio"),
    AreaFunctionDispatcher_1 = require("./AreaFunctionDispatcher"),
    HandlerRegistration_1 = require("./AreaFunction/Handlers/HandlerRegistration"),
    AreaTags_1 = require("./AreaTags");
class AreaController extends UiControllerBase_1.UiControllerBase {
        static SetEnterAreaFunctionEnabled(e, r) {
            AreaController.pO0 !== e && (AreaController.pO0 = e, AreaController.sx0?.SetEnabled(e, r))
        }
        static get IsEnterAreaFunctionEnabled() {
            return AreaController.pO0
        }
        static OnInit() {
            return AreaController.IWe || (AreaController.IWe = new AreaAudio_1.AreaAudio, AreaController.IWe
            .Init()), AreaController.TWe || (AreaController.TWe = new AreaAtmosphere_1.AreaAtmosphere),
                AreaController.M3l || (AreaController.M3l = new AreaTags_1.AreaTags, AreaController.M3l.Init()),
                AreaController.sx0 || ((0, HandlerRegistration_1.RegisterAllAreaFunctionHandlers)(), AreaController
                    .sx0 = new AreaFunctionDispatcher_1.AreaFunctionDispatcher, AreaController.sx0.Init(),
                    AreaController.sx0.SetEnabled(AreaController.pO0, "AreaController.OnInit")), this
                .RegisterNetEvent(), this.RegisterEvents(), !0
        }
        static OnClear() {
            return AreaController.IWe && AreaController.IWe.Destroy(), AreaController.TWe && AreaController.TWe
                .Destroy(), AreaController.M3l && AreaController.M3l.Destroy(), AreaController.sx0 && AreaController
                .sx0.Destroy(), this.UnRegisterNetEvent(), this.UnRegisterEvents(), !0
        }
        static OnTick(e) {
            AreaController.TWe && AreaController.TWe.OnTick(e), AreaController.sx0 && AreaController.sx0.OnTick(e)
        }
        static RegisterNetEvent() {
            Net_1.Net.Register(15954, this.LWe), Net_1.Net.Register(29387, this.bvC)
        }
        static UnRegisterNetEvent() {
            Net_1.Net.UnRegister(15954), Net_1.Net.UnRegister(29387)
        }
        static RegisterEvents() {
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.InitArea, this.DWe), EventSystem_1.EventSystem
                .Add(EventDefine_1.EEventName.TeleportComplete, this.Ilt)
        }
        static UnRegisterEvents() {
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.InitArea, this.DWe), EventSystem_1.EventSystem
                .Remove(EventDefine_1.EEventName.TeleportComplete, this.Ilt)
        }
        static EnterAreaRequest(r, e, o, t) {
            e = Protocol_1.Aki.Protocol.iYn.create({
                s5n: e,
                NKa: 0
            });
            Net_1.Net.Call(20512, e, e => {
                e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && e.Q4n !== Protocol_1.Aki.Protocol.Q4n
                    .Proto_PlayerNotInTheScene ? ControllerHolder_1.ControllerHolder.ErrorCodeController
                    .OpenErrorCodeTipView(e.Q4n, 22966) : o && ModelManager_1.ModelManager.AreaModel
                    .AreaInfo?.AreaId === e.s5n || (Log_1.Log.CheckInfo() && Log_1.Log.Info("Area", 72,
                        "[AreaController.EnterAreaRequest]", ["CurArea", r], ["EnterArea", e.s5n], [
                            "reason", t
                        ]), ModelManager_1.ModelManager.AreaModel.SetAreaName(e.s5n)))
            })
        }
        static EndOverlap(r) {
            var e;
            0 !== r && 1 !== r && (e = Protocol_1.Aki.Protocol.iYn.create({
                s5n: 0,
                NKa: r
            }), Net_1.Net.Call(20512, e, e => {
                e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && e.Q4n !== Protocol_1.Aki.Protocol.Q4n
                    .Proto_PlayerNotInTheScene ? ControllerHolder_1.ControllerHolder
                    .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 22966) : (ModelManager_1
                        .ModelManager.AreaModel.SetAreaInfo(e.s5n), EventSystem_1.EventSystem.Emit(
                            EventDefine_1.EEventName.ChangeArea, r, e.s5n), Log_1.Log.CheckInfo() &&
                        Log_1.Log.Info("Area", 7, "[AreaController.EndOverlap] 离开区域", ["LeaveArea",
                            r
                        ], ["EnterArea", e.s5n])))
            }))
        }
    }(exports.AreaController = AreaController)
    .IWe = void 0, AreaController.TWe = void 0, AreaController.M3l = void 0, AreaController.sx0 = void 0, AreaController
    .pO0 = !0, AreaController.DWe = e => {
        ModelManager_1.ModelManager.AreaModel.InitArea(e), UnopenedAreaController_1.UnopenedAreaController
            .AreaCheckInit(ModelManager_1.ModelManager.AreaModel.GetAreaStates())
    }, AreaController.LWe = e => {
        e || Log_1.Log.CheckWarn() && Log_1.Log.Warn("Area", 7,
                "[AreaController.AreaStatesChangeNotify] Notify Info Error"), ModelManager_1.ModelManager.AreaModel
            .ToggleAreaState(e.GRs.p6n, e.GRs.Y4n), UnopenedAreaController_1.UnopenedAreaController
            .AreaCheckStatesChange(e)
    }, AreaController.Ilt = e => {
        var e = e?.TeleportCfgId;
        e && (e = ConfigManager_1.ConfigManager.WorldMapConfig.GetTeleportEntityConfigId(e)) && (e = (ModelManager_1
                .ModelManager.CreatureModel?.GetEntityData(e))
            ?.AreaId) && (ModelManager_1.ModelManager.AreaModel.GetArea(e) ? e === ModelManager_1.ModelManager
            .AreaModel.AreaInfo?.AreaId && ModelManager_1.ModelManager.AreaModel.SetAreaName(e, !0) : ModelManager_1
            .ModelManager.AreaModel.AddWatchArea(e))
    }, AreaController.bvC = e => {
        ModelManager_1.ModelManager.CreatureModel.SetScenePlayerArea(e.W5n, e.p6n)
    };
//# sourceMappingURL=AreaController.js.map
