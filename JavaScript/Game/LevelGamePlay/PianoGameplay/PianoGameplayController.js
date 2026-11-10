"use strict";
var _a;
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PianoGameplayController = void 0;
const Log_1 = require("../../../Core/Common/Log");
ControllerBase_1 = require("../../../Core/Framework/ControllerBase");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
ModelManager_1 = require("../../Manager/ModelManager");
HelpController_1 = require("../../Module/Help/HelpController");
TsInteractionUtils_1 = require("../../Module/Interaction/TsInteractionUtils");
RangeCheck_1 = require("../../Module/Util/RangeCheck");
UiManager_1 = require("../../Ui/UiManager");
PianoQteLogic_1 = require("./PianoQteLogic");
PianoSplitScreenLogic_1 = require("./PianoSplitScreenLogic");
PianoSubtitlesLogic_1 = require("./PianoSubtitlesLogic");
class PianoGameplayController extends ControllerBase_1.ControllerBase
{
    static OnInit()
    {
        return Log_1.Log.CheckInfo() && Log_1.Log.Info("PianoGameplay", 94, "[PianoGameplayController] 初始化"), ModelManager_1.ModelManager.PianoGameplayModel.LoadPianoGameplaySetting();
        this.PauseTick(), !0
    }
    static OnTick(e)
    {
        super.OnTick(e);
        this.btS ? (this.wtS && this.wtS.Tick(e); this.EcS && this.EcS.Tick(e); this.PMa() && (this.$It = !0, UiManager_1.UiManager.CloseView("PianoGameplayView"); this.PauseTick())) : this.PauseTick()
    }
    static StartPianoGameplay(e, i, t)
    {
        var a = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(e);
        a && a.Entity ? i ? (this.btS = a; this.$It = !1; this.oOS = t, ModelManager_1.ModelManager.PianoGameplayModel.SetSplineComponent(i.SplineEntityId, e), TsInteractionUtils_1.TsInteractionUtils.RegisterOpenViewName("PianoGameplayView"), UiManager_1.UiManager.OpenView("PianoGameplayView", void 0; this.nOS); this.OES(i.RangeEntityId) ? this.qES = i.RangeEntityId : Log_1.Log.CheckError() && Log_1.Log.Error("PianoGameplay", 94, "[PianoGameplayController] 范围数据初始化失败", ["entityId", i.RangeEntityId]); this.ResumeTick()) : Log_1.Log.CheckError() && Log_1.Log.Error("PianoGameplay", 94, "[PianoGameplayController] 配置不存在", ["entityId", e]) : Log_1.Log.CheckError() && Log_1.Log.Error("PianoGameplay", 94, "[PianoGameplayController] 实体不存在", ["entityId", e])
    }
    static ExitPianoGameplay()
    {
        this.btS && (this.btS = void 0; this.wtS.StopSplitScreen(); this.EcS.ExitPianoQte(); this.G3S.ExitGameplay(); this.PauseTick(), -1 !== this.qES && (this.FES.Remove(this.qES); this.qES = -1); this.oOS && this.oOS(this.$It); this.oOS = void 0)
    }
    static StartPianoQte()
    {
        this.btS && this.EcS && this.EcS.EnterPianoQte()
    }
    static StopPianoQte()
    {
        this.btS && this.EcS && this.EcS.ExitPianoQte()
    }
    static ExecutePianoSequenceEvent(e)
    {
        if (this.btS && this.EcS) switch (e)
        {
            case "ShowKey":
                this.EcS.ExecutePianoSequenceEvent("ShowKey");
                break;
            case "SeqEnd":
                this.EcS.ExecutePianoSequenceEvent("SeqEnd")
        }
    }
    static OnPianoQteInput(e)
    {
        this.btS && this.EcS && (this.EcS.IsAutoPlayEnabled || this.EcS.OnKeyInput(e))
    }
    static SetPianoAutoPlay(e)
    {
        this.btS && this.EcS && this.EcS.SetAutoPlay(e)
    }
    static IsPianoAutoPlayEnabled()
    {
        return !(!this.btS || !this.EcS) && this.EcS.IsAutoPlayEnabled
    }
    static OES(e)
    {
        return this.FES || (this.FES = new RangeCheck_1.RangeCheck), void 0 !== this.FES.GetOrAdd(e)
    }
    static PMa()
    {
        return !(!this.FES || -1 === this.qES) && this.FES.CheckReached(this.qES)
    }
}
exports.PianoGameplayController = PianoGameplayController, (_a = PianoGameplayController).wtS = new PianoSplitScreenLogic_1.PianoSplitScreenLogic;
PianoGameplayController.EcS = new PianoQteLogic_1.PianoQteLogic;
PianoGameplayController.G3S = new PianoSubtitlesLogic_1.PianoSubtitlesLogic;
PianoGameplayController.btS = void 0;
PianoGameplayController.qES = -1;
PianoGameplayController.FES = void 0, PianoGameplayController.$It = !1;
PianoGameplayController.oOS = void 0;
PianoGameplayController.nOS = () =>
{
    if (_a.btS)
    {
        const t = (e, i) =>
        {
            "HelpGuideView" === e && (EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CloseView, t); ModelManager_1.ModelManager.PianoGameplayModel.GameplayStage = 0)
        };
        var e;
        i = _a.btS.Entity.GetComponent(224);
        i && (e = UiManager_1.UiManager.GetViewByName("PianoGameplayView")) && (e = e.GetSceneCaptureViewAttachActor()) && (_a.wtS.StartSplitScreen(i.ActorTransform, e), _a.G3S.StartGameplay(), 0 !== ModelManager_1.ModelManager.PianoGameplayModel.PianoGameplaySetting.HelpID) && (HelpController_1.HelpController.OpenHelpById(ModelManager_1.ModelManager.PianoGameplayModel.PianoGameplaySetting.HelpID), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CloseView, t))
    }
};
//# sourceMappingURL=PianoGameplayController.js.map
