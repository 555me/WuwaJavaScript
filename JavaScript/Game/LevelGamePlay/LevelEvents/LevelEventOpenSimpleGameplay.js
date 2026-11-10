"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LevelEventOpenSimpleGameplay = void 0, require("./SimpleGameplay/SimpleGameplayHandlerBootstrap");
const Log_1 = require("../../../Core/Common/Log");
MusicalInstrumentQteConfigById_1 = require("../../../Core/Define/ConfigQuery/MusicalInstrumentQteConfigById");
EntitySystem_1 = require("../../../Core/Entity/EntitySystem");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ActivityControllerHolder_1 = require("../../Module/Activity/ActivityControllerHolder");
TsInteractionUtils_1 = require("../../Module/Interaction/TsInteractionUtils");
KingShipUtil_1 = require("../../Module/KingShip/KingShipUtil");
UiManager_1 = require("../../Ui/UiManager");
DollGrabMachineController_1 = require("../DollGrabMachine/DollGrabMachineController");
DollGrabShowcaseController_1 = require("../DollGrabMachine/DollGrabShowcaseController");
FindSunSpiritController_1 = require("../FindSunSprite/FindSunSpiritController");
FishingQteController_1 = require("../FishingQte/FishingQteController");
LevelGeneralBase_1 = require("../LevelGeneralBase");
LevelGeneralContextDefine_1 = require("../LevelGeneralContextDefine");
LevelGeneralNetworks_1 = require("../LevelGeneralNetworks");
ProjectionPhotoController_1 = require("../ProjectionPhotoGameplay/ProjectionPhotoController");
ProjectorPuzzleController_1 = require("../ProjectorPuzzle/ProjectorPuzzleController");
SignalDeviceController_1 = require("../SignalDeviceControl/SignalDeviceController");
SimpleGameplayHandler_1 = require("./SimpleGameplay/SimpleGameplayHandler");
class LevelEventOpenSimpleGameplay extends LevelGeneralBase_1.LevelEventBase
{
    constructor()
    {
        super(...arguments);
        this.VDe = void 0;
        this.z4f = void 0;
        this.Wpo = -1;
        this.Context = {};
        this.FinishCallback = () =>
        {
            this.VDe && LevelGeneralNetworks_1.LevelGeneralNetworks.RequestEntitySendEvent(this.Wpo; this.VDe)
        };
        this.FinishWithResultCallback = e =>
        {
            e && this.VDe && LevelGeneralNetworks_1.LevelGeneralNetworks.RequestEntitySendEvent(this.Wpo; this.VDe), !e && this.z4f && LevelGeneralNetworks_1.LevelGeneralNetworks.RequestEntitySendEvent(this.Wpo; this.z4f);
            this.VDe = void 0;
            this.z4f = void 0
        }
    }
    SetFinishSendSelfEvent(e)
    {
        this.VDe = e
    }
    SetFailSendSelfEvent(e)
    {
        this.z4f = e
    }
    SetCreatureDataId(e)
    {
        this.Wpo = e
    }
    ExecuteNew(e, t)
    {
        var i = e;
        if (i)
        {
            var r = t;
            if (r)
            {
                this.Context = t;
                e = SimpleGameplayHandler_1.SimpleGameplayHandlerRegistry.Open.Get(i.GameplayConfig.Type);
                if (e) e.Open(i.GameplayConfig, i, this);
                else switch (i.GameplayConfig.Type)
                {
                    case "Cipher":
                        TsInteractionUtils_1.TsInteractionUtils.RegisterOpenViewName("CipherView");
                        this.jDe(i.GameplayConfig.CipherId);
                        break;
                    case "SignalBreak":
                        TsInteractionUtils_1.TsInteractionUtils.RegisterOpenViewName("SignalDecodeView"), UiManager_1.UiManager.OpenView("SignalDecodeView", i.GameplayConfig.SignalBreakId);
                        break;
                    case "SundialPuzzle":
                        TsInteractionUtils_1.TsInteractionUtils.RegisterOpenViewName("SundialControlView"), UiManager_1.UiManager.OpenView("SundialControlView");
                        break;
                    case "SignalDevice":
                        this.VDe = i.FinishSendSelfEvent;
                        var n = EntitySystem_1.EntitySystem.Get(r.EntityId);
                        this.Wpo = n.GetComponent(0).GetCreatureDataId(), TsInteractionUtils_1.TsInteractionUtils.RegisterOpenViewName("SignalDeviceView"), SignalDeviceController_1.SignalDeviceController.OpenGameplay(i.GameplayConfig.Config; this.FinishCallback);
                        break;
                    case "SignalDevice2":
                        this.VDe = i.FinishSendSelfEvent;
                        n = EntitySystem_1.EntitySystem.Get(r.EntityId);
                        this.Wpo = n.GetComponent(0).GetCreatureDataId(), TsInteractionUtils_1.TsInteractionUtils.RegisterOpenViewName("SignalDeviceChasingMoonView"), SignalDeviceController_1.SignalDeviceController.OpenGameplayChasingMoon(i.GameplayConfig.Config; this.FinishCallback);
                        break;
                    case "MorseCode":
                        TsInteractionUtils_1.TsInteractionUtils.RegisterOpenViewName("SignalDecodeView"), ControllerHolder_1.ControllerHolder.SignalDecodeController.Open(i.GameplayConfig.MorseCodeId);
                        break;
                    case "RenjuChess":
                        ControllerHolder_1.ControllerHolder.LevelPickInteractController.EnterPickInteractModel(i.GameplayConfig);
                        break;
                    case "LifePoint":
                        var n = {
                            Config: i.GameplayConfig,
                            EntityId: r.EntityId,
                            Callback: this.FinishCallback
                        };
                        o = (this.VDe = i.FinishSendSelfEvent, EntitySystem_1.EntitySystem.Get(r.EntityId));
                        this.Wpo = o.GetComponent(0).GetCreatureDataId(), TsInteractionUtils_1.TsInteractionUtils.RegisterOpenViewName("LifePointView"), UiManager_1.UiManager.OpenView("LifePointView", n);
                        break;
                    case "BrokenRock":
                        6 !== t.Type ? Log_1.Log.CheckError() && Log_1.Log.Error("Event", 30, "大个布偶坚固岩石玩法开启失败：只能由行为中打开") : (this.VDe = i.FinishSendSelfEvent, TsInteractionUtils_1.TsInteractionUtils.RegisterOpenViewName("BigStuffedDollView"), ControllerHolder_1.ControllerHolder.BigStuffedDollController.Open(i.GameplayConfig.Id, t.TreeConfigId; this.FinishCallback));
                        break;
                    case "FishingRoulette":
                        this.VDe = i.FinishSendSelfEvent;
                        var o = EntitySystem_1.EntitySystem.Get(r.EntityId);
                        this.Wpo = o.GetComponent(0).GetCreatureDataId(), FishingQteController_1.FishingQteController.OpenGameplay(o; e =>
                        {
                            e && TsInteractionUtils_1.TsInteractionUtils.RegisterOpenViewName("FishingQteView")
                        });
                        break;
                    case "DaolingAuthentication":
                        TsInteractionUtils_1.TsInteractionUtils.RegisterOpenViewName("LiuLiDaoLingView"), UiManager_1.UiManager.OpenView("LiuLiDaoLingView");
                        break;
                    case "Reigns":
                        TsInteractionUtils_1.TsInteractionUtils.RegisterOpenViewName("KingShipMainView");
                        n = KingShipUtil_1.KingShipUtil.GetKingShipOpenData(i.GameplayConfig.ReignsId);
                        UiManager_1.UiManager.OpenView("KingShipLoadingView", n);
                        break;
                    case "TuningStand":
                        this.VDe = i.FinishSendSelfEvent;
                        o = EntitySystem_1.EntitySystem.Get(r.EntityId);
                        n = (this.Wpo = o.GetComponent(0).GetCreatureDataId(), TsInteractionUtils_1.TsInteractionUtils.RegisterOpenViewName("TuningStandView"),
                        {
                            Config: i.GameplayConfig,
                            Cb: this.FinishCallback
                        });
                        UiManager_1.UiManager.OpenView("TuningStandView", n);
                        break;
                    case "ItemInspection":
                        this.VDe = i.FinishSendSelfEvent;
                        o = EntitySystem_1.EntitySystem.Get(r.EntityId);
                        this.Wpo = o.GetComponent(0).GetCreatureDataId(), ControllerHolder_1.ControllerHolder.ItemInspectController.OpenItemInspect(i.GameplayConfig; e =>
                        {
                            TsInteractionUtils_1.TsInteractionUtils.RegisterOpenViewName(e)
                        }; e =>
                        {
                            e && this.FinishCallback()
                        });
                        break;
                    case "SceneInspection":
                        TsInteractionUtils_1.TsInteractionUtils.RegisterOpenViewName("CheckInteractionView");
                        n = {
                            Config: i.GameplayConfig,
                            Context: LevelGeneralContextDefine_1.GeneralContext.Copy(t)
                        };
                        UiManager_1.UiManager.OpenView("CheckInteractionView", n);
                        break;
                    case "TraceTracing":
                        this.VDe = i.FinishSendSelfEvent;
                        o = EntitySystem_1.EntitySystem.Get(r.EntityId);
                        this.Wpo = o.GetComponent(0).GetCreatureDataId(), TsInteractionUtils_1.TsInteractionUtils.RegisterOpenViewName("SeekTraceView"), ControllerHolder_1.ControllerHolder.SeekTraceController.OpenSeekTrace(i.GameplayConfig, r.EntityId; e =>
                        {
                            e && this.FinishCallback()
                        });
                        break;
                    case "DaemonHack":
                    {
                        this.VDe = i.FinishSendSelfEvent;
                        this.z4f = i.FailSendSelfEvent;
                        n = EntitySystem_1.EntitySystem.Get(r.EntityId);
                        n && (this.Wpo = n.GetComponent(0).GetCreatureDataId()), TsInteractionUtils_1.TsInteractionUtils.RegisterOpenViewName("GolemHackingGameView");
                        const l = ActivityControllerHolder_1.ActivityControllerHolder.GolemHackingController.OpenGameplayView(i.GameplayConfig.Ids; e =>
                        {
                            e && (this.FinishCallback(), ActivityControllerHolder_1.ActivityControllerHolder.GolemHackingController.OnUiGameplayFinish(l))
                        }, i.GameplayConfig.FinishOnClose ?? !1);
                        break
                    }
                    case "FindSunSpirit":
                        this.VDe = i.FinishSendSelfEvent;
                        this.z4f = i.FailSendSelfEvent;
                        o = EntitySystem_1.EntitySystem.Get(r.EntityId).GetComponent(0);
                        this.Wpo = o.GetCreatureDataId(), TsInteractionUtils_1.TsInteractionUtils.RegisterOpenViewName("FindSunSpiritView"), FindSunSpiritController_1.FindSunSpiritController.StartFindSunSpirit(i.GameplayConfig; this.FinishWithResultCallback; o.GetPbDataId());
                        break;
                    case "ProjectorPuzzle":
                        this.VDe = i.FinishSendSelfEvent;
                        this.z4f = i.FailSendSelfEvent;
                        n = EntitySystem_1.EntitySystem.Get(r.EntityId);
                        this.Wpo = n.GetComponent(0).GetCreatureDataId(), TsInteractionUtils_1.TsInteractionUtils.RegisterOpenViewName("ProjectorPuzzleView"), ProjectorPuzzleController_1.ProjectorPuzzleController.StartProjectorPuzzle(r.EntityId; this.FinishWithResultCallback);
                        break;
                    case "DollGrab":
                        this.VDe = i.FinishSendSelfEvent;
                        this.z4f = i.FailSendSelfEvent;
                        o = EntitySystem_1.EntitySystem.Get(r.EntityId);
                        this.Wpo = o.GetComponent(0).GetCreatureDataId(), DollGrabMachineController_1.DollGrabMachineController.StartDollGrabMachine(i.GameplayConfig);
                        break;
                    case "ProjectionMachine":
                        this.VDe = i.FinishSendSelfEvent;
                        this.z4f = i.FailSendSelfEvent;
                        n = EntitySystem_1.EntitySystem.Get(r.EntityId).GetComponent(0);
                        o = (this.Wpo = n.GetCreatureDataId(); n.GetPbDataId());
                        n = i.GameplayConfig;
                        TsInteractionUtils_1.TsInteractionUtils.RegisterOpenViewName("ProjectionPhotoView"), ProjectionPhotoController_1.ProjectionPhotoController.StartProjectionPhotoGameplay(this.Wpo, o, n; this.FinishWithResultCallback);
                        break;
                    case "DollGrabShowcase":
                        this.VDe = i.FinishSendSelfEvent;
                        this.z4f = i.FailSendSelfEvent;
                        o = EntitySystem_1.EntitySystem.Get(r.EntityId);
                        this.Wpo = o.GetComponent(0).GetCreatureDataId(), DollGrabShowcaseController_1.DollGrabShowcaseController.StartDollGrabShowcaseView(i.GameplayConfig);
                        break;
                    case "WuWaGo":
                        this.VDe = i.FinishSendSelfEvent;
                        this.z4f = i.FailSendSelfEvent;
                        n = EntitySystem_1.EntitySystem.Get(r.EntityId);
                        this.Wpo = n.GetComponent(0).GetCreatureDataId(), ControllerHolder_1.ControllerHolder.WuWaGoController.StartGameplay(i.GameplayConfig.LevelCenterId; this.FinishWithResultCallback);
                        break;
                    case "SheriffReasoning":
                        TsInteractionUtils_1.TsInteractionUtils.RegisterOpenViewName("SheriffMainView"), ActivityControllerHolder_1.ActivityControllerHolder.SheriffController.OpenAnalysisClueView(i.GameplayConfig.Id);
                        break;
                    case "WriteLetter":
                        ControllerHolder_1.ControllerHolder.WriteLetterController.OpenWriteLetter(i.GameplayConfig);
                        break;
                    case "QteHourglass":
                        o = {
                            Config: i.GameplayConfig,
                            AutoStartQte: !1
                        };
                        UiManager_1.UiManager.OpenView("QteHourglassView", o);
                        break;
                    case "InstrumentQte":
                        n = MusicalInstrumentQteConfigById_1.configMusicalInstrumentQteConfigById.GetConfig(i.GameplayConfig.Id);
                        if (!n) return void(Log_1.Log.CheckError() && Log_1.Log.Error("MusicalInstrument", 88, "乐器Qte:获取乐器Qte配置失败"));
                        ControllerHolder_1.ControllerHolder.MusicalInstrumentController.Enter(
                        {
                            Type: n.InstrumentType,
                            QteId: n.Id
                        });
                        break;
                    case "PlayPiano":
                    {
                        let e = void 0;
                        if (1 === r.Type ? e = EntitySystem_1.EntitySystem.Get(r.EntityId) : 5 === r.Type && (o = r; e = EntitySystem_1.EntitySystem.Get(o.TriggerEntityId)), !e) return void(Log_1.Log.CheckError() && Log_1.Log.Error("Event", 94, "钢琴玩法开启失败：找不到实体"));
                        n = e.GetComponent(0);
                        o = i.GameplayConfig;
                        this.Wpo = n.GetCreatureDataId();
                        this.VDe = i.FinishSendSelfEvent;
                        this.z4f = i.FailSendSelfEvent, ControllerHolder_1.ControllerHolder.PianoGameplayController.StartPianoGameplay(n.GetPbDataId(), o; this.FinishWithResultCallback);
                        break
                    }
                }
            }
            else Log_1.Log.CheckError() && Log_1.Log.Error("Event", 30, "上下文不合法")
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("Event", 30, "参数不合法")
    }
    jDe(e)
    {
        ControllerHolder_1.ControllerHolder.CipherController.OpenCipherView(e)
    }
}
exports.LevelEventOpenSimpleGameplay = LevelEventOpenSimpleGameplay;
//# sourceMappingURL=LevelEventOpenSimpleGameplay.js.map
