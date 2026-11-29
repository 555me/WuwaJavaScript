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
        this.fnS ? (this.gnS && this.gnS.Tick(e); this.yfS && this.yfS.Tick(e); this.PMa() && (this.$It = !0, UiManager_1.UiManager.CloseView("PianoGameplayView"); this.PauseTick())) : this.PauseTick()
    }
    static StartPianoGameplay(e, i, t)
    {
        var a = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(e);
        a && a.Entity ? i ? (this.fnS = a; this.$It = !1; this.zjS = t, ModelManager_1.ModelManager.PianoGameplayModel.SetSplineComponent(i.SplineEntityId, e), TsInteractionUtils_1.TsInteractionUtils.RegisterOpenViewName("PianoGameplayView"), UiManager_1.UiManager.OpenView("PianoGameplayView", void 0; this.JjS); this.EDS(i.RangeEntityId) ? this.IDS = i.RangeEntityId : Log_1.Log.CheckError() && Log_1.Log.Error("PianoGameplay", 94, "[PianoGameplayController] 范围数据初始化失败", ["entityId", i.RangeEntityId]); this.ResumeTick()) : Log_1.Log.CheckError() && Log_1.Log.Error("PianoGameplay", 94, "[PianoGameplayController] 配置不存在", ["entityId", e]) : Log_1.Log.CheckError() && Log_1.Log.Error("PianoGameplay", 94, "[PianoGameplayController] 实体不存在", ["entityId", e])
    }
    static ExitPianoGameplay()
    {
        this.fnS && (this.fnS = void 0; this.gnS.StopSplitScreen(); this.yfS.ExitPianoQte(); this._YS.ExitGameplay(); this.PauseTick(), -1 !== this.IDS && (this.TDS.Remove(this.IDS); this.IDS = -1); this.zjS && this.zjS(this.$It); this.zjS = void 0)
    }
    static StartPianoQte()
    {
        this.fnS && this.yfS && this.yfS.EnterPianoQte()
    }
    static StopPianoQte()
    {
        this.fnS && this.yfS && this.yfS.ExitPianoQte()
    }
    static ExecutePianoSequenceEvent(e)
    {
        if (this.fnS && this.yfS) switch (e)
        {
            case "ShowKey":
                this.yfS.ExecutePianoSequenceEvent("ShowKey");
                break;
            case "SeqEnd":
                this.yfS.ExecutePianoSequenceEvent("SeqEnd")
        }
    }
    static OnPianoQteInput(e)
    {
        this.fnS && this.yfS && (this.yfS.IsAutoPlayEnabled || this.yfS.OnKeyInput(e))
    }
    static SetPianoAutoPlay(e)
    {
        this.fnS && this.yfS && this.yfS.SetAutoPlay(e)
    }
    static IsPianoAutoPlayEnabled()
    {
        return !(!this.fnS || !this.yfS) && this.yfS.IsAutoPlayEnabled
    }
    static EDS(e)
    {
        return this.TDS || (this.TDS = new RangeCheck_1.RangeCheck), void 0 !== this.TDS.GetOrAdd(e)
    }
    static PMa()
    {
        return !(!this.TDS || -1 === this.IDS) && this.TDS.CheckReached(this.IDS)
    }
}
exports.PianoGameplayController = PianoGameplayController, (_a = PianoGameplayController).gnS = new PianoSplitScreenLogic_1.PianoSplitScreenLogic;
PianoGameplayController.yfS = new PianoQteLogic_1.PianoQteLogic;
PianoGameplayController._YS = new PianoSubtitlesLogic_1.PianoSubtitlesLogic;
PianoGameplayController.fnS = void 0;
PianoGameplayController.IDS = -1;
PianoGameplayController.TDS = void 0, PianoGameplayController.$It = !1;
PianoGameplayController.zjS = void 0;
PianoGameplayController.JjS = () =>
{
    if (_a.fnS)
    {
        const t = (e, i) =>
        {
            "HelpGuideView" === e && (EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CloseView, t); ModelManager_1.ModelManager.PianoGameplayModel.GameplayStage = 0)
        };
        var e;
        i = _a.fnS.Entity.GetComponent(226);
        i && (e = UiManager_1.UiManager.GetViewByName("PianoGameplayView")) && (e = e.GetSceneCaptureViewAttachActor()) && (_a.gnS.StartSplitScreen(i.ActorTransform, e), _a._YS.StartGameplay(), 0 !== ModelManager_1.ModelManager.PianoGameplayModel.PianoGameplaySetting.HelpID) && (HelpController_1.HelpController.OpenHelpById(ModelManager_1.ModelManager.PianoGameplayModel.PianoGameplaySetting.HelpID), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CloseView, t))
    }
};
//# sourceMappingURL=PianoGameplayController.js.map
