"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelEventOpenSimpleGameplay = void 0, require("./SimpleGameplay/SimpleGameplayHandlerBootstrap");
const Log_1 = require("../../../Core/Common/Log"),
    EntitySystem_1 = require("../../../Core/Entity/EntitySystem"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ActivityControllerHolder_1 = require("../../Module/Activity/ActivityControllerHolder"),
    TsInteractionUtils_1 = require("../../Module/Interaction/TsInteractionUtils"),
    KingShipUtil_1 = require("../../Module/KingShip/KingShipUtil"),
    UiManager_1 = require("../../Ui/UiManager"),
    DollGrabMachineController_1 = require("../DollGrabMachine/DollGrabMachineController"),
    DollGrabShowcaseController_1 = require("../DollGrabMachine/DollGrabShowcaseController"),
    FindSunSpiritController_1 = require("../FindSunSprite/FindSunSpiritController"),
    FishingQteController_1 = require("../FishingQte/FishingQteController"),
    LevelGeneralBase_1 = require("../LevelGeneralBase"),
    LevelGeneralContextDefine_1 = require("../LevelGeneralContextDefine"),
    LevelGeneralNetworks_1 = require("../LevelGeneralNetworks"),
    ProjectionPhotoController_1 = require("../ProjectionPhotoGameplay/ProjectionPhotoController"),
    ProjectorPuzzleController_1 = require("../ProjectorPuzzle/ProjectorPuzzleController"),
    SignalDeviceController_1 = require("../SignalDeviceControl/SignalDeviceController"),
    SimpleGameplayHandler_1 = require("./SimpleGameplay/SimpleGameplayHandler");
class LevelEventOpenSimpleGameplay extends LevelGeneralBase_1.LevelEventBase {
    constructor() {
        super(...arguments), this.VDe = void 0, this.z4f = void 0, this.Wpo = -1, this.Context = {}, this
            .FinishCallback = () => {
                this.VDe && LevelGeneralNetworks_1.LevelGeneralNetworks.RequestEntitySendEvent(this.Wpo, this
                    .VDe)
            }, this.FinishWithResultCallback = e => {
                e && this.VDe && LevelGeneralNetworks_1.LevelGeneralNetworks.RequestEntitySendEvent(this.Wpo,
                        this.VDe), !e && this.z4f && LevelGeneralNetworks_1.LevelGeneralNetworks
                    .RequestEntitySendEvent(this.Wpo, this.z4f), this.VDe = void 0, this.z4f = void 0
            }
    }
    SetFinishSendSelfEvent(e) {
        this.VDe = e
    }
    SetFailSendSelfEvent(e) {
        this.z4f = e
    }
    SetCreatureDataId(e) {
        this.Wpo = e
    }
    ExecuteNew(e, i) {
        var t = e;
        if (t) {
            var r = i;
            if (r) {
                this.Context = i;
                e = SimpleGameplayHandler_1.SimpleGameplayHandlerRegistry.Open.Get(t.GameplayConfig.Type);
                if (e) e.Open(t.GameplayConfig, t, this);
                else switch (t.GameplayConfig.Type) {
                    case "Cipher":
                        TsInteractionUtils_1.TsInteractionUtils.RegisterOpenViewName("CipherView"), this
                            .jDe(t.GameplayConfig.CipherId);
                        break;
                    case "SignalBreak":
                        TsInteractionUtils_1.TsInteractionUtils.RegisterOpenViewName("SignalDecodeView"),
                            UiManager_1.UiManager.OpenView("SignalDecodeView", t.GameplayConfig
                                .SignalBreakId);
                        break;
                    case "SundialPuzzle":
                        TsInteractionUtils_1.TsInteractionUtils.RegisterOpenViewName("SundialControlView"),
                            UiManager_1.UiManager.OpenView("SundialControlView");
                        break;
                    case "SignalDevice":
                        this.VDe = t.FinishSendSelfEvent;
                        const l = EntitySystem_1.EntitySystem.Get(r.EntityId);
                        this.Wpo = l.GetComponent(0)
                            .GetCreatureDataId(), TsInteractionUtils_1.TsInteractionUtils
                            .RegisterOpenViewName("SignalDeviceView"), SignalDeviceController_1
                            .SignalDeviceController.OpenGameplay(t.GameplayConfig.Config, this
                                .FinishCallback);
                        break;
                    case "SignalDevice2":
                        this.VDe = t.FinishSendSelfEvent;
                        var n = EntitySystem_1.EntitySystem.Get(r.EntityId);
                        this.Wpo = n.GetComponent(0)
                            .GetCreatureDataId(), TsInteractionUtils_1.TsInteractionUtils
                            .RegisterOpenViewName("SignalDeviceChasingMoonView"), SignalDeviceController_1
                            .SignalDeviceController.OpenGameplayChasingMoon(t.GameplayConfig.Config, this
                                .FinishCallback);
                        break;
                    case "MorseCode":
                        TsInteractionUtils_1.TsInteractionUtils.RegisterOpenViewName("SignalDecodeView"),
                            ControllerHolder_1.ControllerHolder.SignalDecodeController.Open(t.GameplayConfig
                                .MorseCodeId);
                        break;
                    case "RenjuChess":
                        ControllerHolder_1.ControllerHolder.LevelPickInteractController
                            .EnterPickInteractModel(t.GameplayConfig);
                        break;
                    case "LifePoint":
                        var n = {
                                Config: t.GameplayConfig,
                                EntityId: r.EntityId,
                                Callback: this.FinishCallback
                            },
                            o = (this.VDe = t.FinishSendSelfEvent, EntitySystem_1.EntitySystem.Get(r
                                .EntityId));
                        this.Wpo = o.GetComponent(0)
                            .GetCreatureDataId(), TsInteractionUtils_1.TsInteractionUtils
                            .RegisterOpenViewName("LifePointView"), UiManager_1.UiManager.OpenView(
                                "LifePointView", n);
                        break;
                    case "BrokenRock":
                        6 !== i.Type ? Log_1.Log.CheckError() && Log_1.Log.Error("Event", 29,
                            "大个布偶坚固岩石玩法开启失败：只能由行为中打开") : (this.VDe = t.FinishSendSelfEvent,
                            TsInteractionUtils_1.TsInteractionUtils.RegisterOpenViewName(
                                "BigStuffedDollView"), ControllerHolder_1.ControllerHolder
                            .BigStuffedDollController.Open(t.GameplayConfig.Id, i.TreeConfigId, this
                                .FinishCallback));
                        break;
                    case "FishingRoulette":
                        this.VDe = t.FinishSendSelfEvent;
                        o = EntitySystem_1.EntitySystem.Get(r.EntityId);
                        this.Wpo = o.GetComponent(0)
                            .GetCreatureDataId(), FishingQteController_1.FishingQteController.OpenGameplay(
                                o, e => {
                                    e && TsInteractionUtils_1.TsInteractionUtils.RegisterOpenViewName(
                                        "FishingQteView")
                                });
                        break;
                    case "DaolingAuthentication":
                        TsInteractionUtils_1.TsInteractionUtils.RegisterOpenViewName("LiuLiDaoLingView"),
                            UiManager_1.UiManager.OpenView("LiuLiDaoLingView");
                        break;
                    case "Reigns":
                        TsInteractionUtils_1.TsInteractionUtils.RegisterOpenViewName("KingShipMainView");
                        n = KingShipUtil_1.KingShipUtil.GetKingShipOpenData(t.GameplayConfig.ReignsId);
                        UiManager_1.UiManager.OpenView("KingShipLoadingView", n);
                        break;
                    case "TuningStand":
                        this.VDe = t.FinishSendSelfEvent;
                        o = EntitySystem_1.EntitySystem.Get(r.EntityId), n = (this.Wpo = o.GetComponent(0)
                            .GetCreatureDataId(), TsInteractionUtils_1.TsInteractionUtils
                            .RegisterOpenViewName("TuningStandView"), {
                                Config: t.GameplayConfig,
                                Cb: this.FinishCallback
                            });
                        UiManager_1.UiManager.OpenView("TuningStandView", n);
                        break;
                    case "ItemInspection":
                        this.VDe = t.FinishSendSelfEvent;
                        o = EntitySystem_1.EntitySystem.Get(r.EntityId);
                        this.Wpo = o.GetComponent(0)
                            .GetCreatureDataId(), ControllerHolder_1.ControllerHolder.ItemInspectController
                            .OpenItemInspect(t.GameplayConfig, e => {
                                TsInteractionUtils_1.TsInteractionUtils.RegisterOpenViewName(e)
                            }, e => {
                                e && this.FinishCallback()
                            });
                        break;
                    case "SceneInspection":
                        TsInteractionUtils_1.TsInteractionUtils.RegisterOpenViewName(
                        "CheckInteractionView");
                        n = {
                            Config: t.GameplayConfig,
                            Context: LevelGeneralContextDefine_1.GeneralContext.Copy(i)
                        };
                        UiManager_1.UiManager.OpenView("CheckInteractionView", n);
                        break;
                    case "TraceTracing":
                        this.VDe = t.FinishSendSelfEvent;
                        o = EntitySystem_1.EntitySystem.Get(r.EntityId);
                        this.Wpo = o.GetComponent(0)
                            .GetCreatureDataId(), TsInteractionUtils_1.TsInteractionUtils
                            .RegisterOpenViewName("SeekTraceView"), ControllerHolder_1.ControllerHolder
                            .SeekTraceController.OpenSeekTrace(t.GameplayConfig, r.EntityId, e => {
                                e && this.FinishCallback()
                            });
                        break;
                    case "DaemonHack": {
                        this.VDe = t.FinishSendSelfEvent, this.z4f = t.FailSendSelfEvent;
                        n = EntitySystem_1.EntitySystem.Get(r.EntityId);
                        n && (this.Wpo = n.GetComponent(0)
                                .GetCreatureDataId()), TsInteractionUtils_1.TsInteractionUtils
                            .RegisterOpenViewName("GolemHackingGameView");
                        const a = ActivityControllerHolder_1.ActivityControllerHolder.GolemHackingController
                            .OpenGameplayView(t.GameplayConfig.Ids, e => {
                                e && (this.FinishCallback(), ActivityControllerHolder_1
                                    .ActivityControllerHolder.GolemHackingController
                                    .OnUiGameplayFinish(a))
                            }, t.GameplayConfig.FinishOnClose ?? !1);
                        break
                    }
                    case "FindSunSpirit":
                        this.VDe = t.FinishSendSelfEvent, this.z4f = t.FailSendSelfEvent;
                        o = EntitySystem_1.EntitySystem.Get(r.EntityId)
                            .GetComponent(0);
                        this.Wpo = o.GetCreatureDataId(), TsInteractionUtils_1.TsInteractionUtils
                            .RegisterOpenViewName("FindSunSpiritView"), FindSunSpiritController_1
                            .FindSunSpiritController.StartFindSunSpirit(t.GameplayConfig, this
                                .FinishWithResultCallback, o.GetPbDataId());
                        break;
                    case "ProjectorPuzzle":
                        this.VDe = t.FinishSendSelfEvent, this.z4f = t.FailSendSelfEvent;
                        n = EntitySystem_1.EntitySystem.Get(r.EntityId);
                        this.Wpo = n.GetComponent(0)
                            .GetCreatureDataId(), TsInteractionUtils_1.TsInteractionUtils
                            .RegisterOpenViewName("ProjectorPuzzleView"), ProjectorPuzzleController_1
                            .ProjectorPuzzleController.StartProjectorPuzzle(r.EntityId, this
                                .FinishWithResultCallback);
                        break;
                    case "DollGrab":
                        this.VDe = t.FinishSendSelfEvent, this.z4f = t.FailSendSelfEvent;
                        o = EntitySystem_1.EntitySystem.Get(r.EntityId);
                        this.Wpo = o.GetComponent(0)
                            .GetCreatureDataId(), DollGrabMachineController_1.DollGrabMachineController
                            .StartDollGrabMachine(t.GameplayConfig);
                        break;
                    case "ProjectionMachine":
                        this.VDe = t.FinishSendSelfEvent, this.z4f = t.FailSendSelfEvent;
                        n = l.GetComponent(0), o = (this.Wpo = n.GetCreatureDataId(), n.GetPbDataId()), n =
                            t.GameplayConfig;
                        TsInteractionUtils_1.TsInteractionUtils.RegisterOpenViewName("ProjectionPhotoView"),
                            ProjectionPhotoController_1.ProjectionPhotoController
                            .StartProjectionPhotoGameplay(this.Wpo, o, n, this.FinishWithResultCallback);
                        break;
                    case "DollGrabShowcase":
                        this.VDe = t.FinishSendSelfEvent, this.z4f = t.FailSendSelfEvent;
                        o = EntitySystem_1.EntitySystem.Get(r.EntityId);
                        this.Wpo = o.GetComponent(0)
                            .GetCreatureDataId(), DollGrabShowcaseController_1.DollGrabShowcaseController
                            .StartDollGrabShowcaseView(t.GameplayConfig);
                        break;
                    case "WuWaGo":
                        ControllerHolder_1.ControllerHolder.WuWaGoController.StartGameplay(t.GameplayConfig
                            .LevelCenterId);
                        break;
                    case "SheriffReasoning":
                        TsInteractionUtils_1.TsInteractionUtils.RegisterOpenViewName("SheriffMainView"),
                            ActivityControllerHolder_1.ActivityControllerHolder.SheriffController
                            .OpenAnalysisClueView(t.GameplayConfig.Id);
                        break;
                    case "WriteLetter":
                        ControllerHolder_1.ControllerHolder.WriteLetterController.OpenWriteLetter(t
                            .GameplayConfig);
                        break;
                    case "QteHourglass":
                        n = {
                            Config: t.GameplayConfig,
                            AutoStartQte: !1
                        };
                        UiManager_1.UiManager.OpenView("QteHourglassView", n)
                }
            } else Log_1.Log.CheckError() && Log_1.Log.Error("Event", 29, "上下文不合法")
        } else Log_1.Log.CheckError() && Log_1.Log.Error("Event", 29, "参数不合法")
    }
    jDe(e) {
        ControllerHolder_1.ControllerHolder.CipherController.OpenCipherView(e)
    }
}
exports.LevelEventOpenSimpleGameplay = LevelEventOpenSimpleGameplay;
//# sourceMappingURL=LevelEventOpenSimpleGameplay.js.map
