"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PianoSplitScreenLogic = void 0;
const ActorSystem_1 = require("../../../Core/Actor/ActorSystem");
AudioSystem_1 = require("../../../Core/Audio/AudioSystem");
Log_1 = require("../../../Core/Common/Log");
TimerSystem_1 = require("../../../Core/Timer/TimerSystem");
MathUtils_1 = require("../../../Core/Utils/MathUtils");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
Global_1 = require("../../Global");
GlobalData_1 = require("../../GlobalData");
ModelManager_1 = require("../../Manager/ModelManager");
PianoGameplayDefine_1 = require("./PianoGameplayDefine");
class PianoSplitScreenLogic
{
    constructor()
    {
        this.HtS = void 0;
        this.jtS = !1;
        this.CmS = void 0;
        this.pmS = 0;
        this.qit = 0;
        this.vmS = () =>
        {
            var e = ModelManager_1.ModelManager.PianoGameplayModel.SplineComponent;
            t = ModelManager_1.ModelManager.PianoGameplayModel.PianoGameplayAlphaPositionCurve;
            this.HtS && this.jtS && e && Global_1.Global.BaseCharacter && t ? (t = Global_1.Global.BaseCharacter.CharacterActorComponent.ActorLocationProxy; t = e.D_FindInputKeyClosestToWorldLocation(t.ToUeVector()); e = e.GetDistanceAlongSplineAtSplineInputKey(t) / ModelManager_1.ModelManager.PianoGameplayModel.SplineLength, void 0 !== (t = ModelManager_1.ModelManager.PianoGameplayModel.PianoGameplayAlphaPositionCurve?.GetFloatValue(e)) && (this.qit = t)) : this.CmS && (TimerSystem_1.TimerSystem.Remove(this.CmS); this.CmS = void 0)
        };
        this.lOS = e =>
        {
            this._OS(e)
        }
    }
    get IsInSplitScreen()
    {
        return this.jtS
    }
    StartSplitScreen(e, t)
    {
        var i;
        this.jtS || (i = ModelManager_1.ModelManager.PianoGameplayModel.SplitScreenBpClass) && (i = ActorSystem_1.ActorSystem.Spawn(i, e, void 0)) && (this.HtS = i, e.AddToTranslation(ModelManager_1.ModelManager.PianoGameplayModel.PianoGameplaySetting.CaptureOffsetLocation), e.ConcatenateRotation(ModelManager_1.ModelManager.PianoGameplayModel.PianoGameplaySetting.CaptureOffsetRotation.Quaternion()); this.HtS.AppendSceneView(t, e); this.jtS = !0; this.pmS = 0; this.qit = 0, (i = ModelManager_1.ModelManager.PianoGameplayModel.PianoGameplaySetting) && (GlobalData_1.GlobalData.IsPlayInEditor && i.EnableFlowMaskRealtimeTuning || this._OS(ModelManager_1.ModelManager.PianoGameplayModel.GameplayStage); this.HtS.SetFov(i.Fov)), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPianoGameplayStageChanged; this.lOS))
    }
    StopSplitScreen()
    {
        this.HtS && this.jtS && (this.HtS.StopSceneView(), ActorSystem_1.ActorSystem.Put("StopSplitScreen"; this.HtS); this.HtS = void 0; this.jtS = !1; this.pmS = 0, EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPianoGameplayStageChanged; this.lOS))
    }
    Tick(e)
    {
        if (this.HtS && this.jtS)
        {
            if (GlobalData_1.GlobalData.IsPlayInEditor)
                if (ModelManager_1.ModelManager.PianoGameplayModel.PianoGameplaySetting?.EnableFlowMaskRealtimeTuning) return;
            0 !== ModelManager_1.ModelManager.PianoGameplayModel.GameplayStage && (this.vmS(); this.pmS !== this.qit) && (this.pmS = MathUtils_1.MathUtils.InterpConstantTo(this.pmS; this.qit, e, PianoGameplayDefine_1.PIANO_GAMEPLAY_LERP_SPEED), Log_1.Log.CheckDebug() && Log_1.Log.Debug("PianoGameplay", 94, "[PianoSplitScreenLogic] AlphaLerp", [this.pmS.toString();
this.qit.toString()]); this.HtS.SetSceneViewMaterailSingleParameter("AlphaPosition"; this.pmS))
        }
    }
    _OS(e)
    {
        if (this.HtS && this.jtS) switch (e)
        {
            case 0:
                this.HtS.SetSceneViewMaterialParams(ModelManager_1.ModelManager.PianoGameplayModel.PianoGameplaySetting.FlowMaskCenterOffsetX, ModelManager_1.ModelManager.PianoGameplayModel.PianoGameplaySetting.FlowMaskCenterOffsetY);
                break;
            case 1:
                AudioSystem_1.AudioSystem.PostEvent(PianoGameplayDefine_1.PIANO_GAMEPLAY_SPLITE_SCREEN_EVENT_NAME)
        }
    }
}
exports.PianoSplitScreenLogic = PianoSplitScreenLogic;
//# sourceMappingURL=PianoSplitScreenLogic.js.map
