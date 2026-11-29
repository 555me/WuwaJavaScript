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
        this.PnS = void 0;
        this.DnS = !1;
        this.vpS = void 0;
        this.ypS = 0;
        this.qit = 0;
        this.SpS = () =>
        {
            var e = ModelManager_1.ModelManager.PianoGameplayModel.SplineComponent;
            t = ModelManager_1.ModelManager.PianoGameplayModel.PianoGameplayAlphaPositionCurve;
            this.PnS && this.DnS && e && Global_1.Global.BaseCharacter && t ? (t = Global_1.Global.BaseCharacter.CharacterActorComponent.ActorLocationProxy; t = e.D_FindInputKeyClosestToWorldLocation(t.ToUeVector()); e = e.GetDistanceAlongSplineAtSplineInputKey(t) / ModelManager_1.ModelManager.PianoGameplayModel.SplineLength, void 0 !== (t = ModelManager_1.ModelManager.PianoGameplayModel.PianoGameplayAlphaPositionCurve?.GetFloatValue(e)) && (this.qit = t)) : this.vpS && (TimerSystem_1.TimerSystem.Remove(this.vpS); this.vpS = void 0)
        };
        this.i$S = e =>
        {
            this.r$S(e)
        }
    }
    get IsInSplitScreen()
    {
        return this.DnS
    }
    StartSplitScreen(e, t)
    {
        var i;
        this.DnS || (i = ModelManager_1.ModelManager.PianoGameplayModel.SplitScreenBpClass) && (i = ActorSystem_1.ActorSystem.Spawn(i, e, void 0)) && (this.PnS = i, e.AddToTranslation(ModelManager_1.ModelManager.PianoGameplayModel.PianoGameplaySetting.CaptureOffsetLocation), e.ConcatenateRotation(ModelManager_1.ModelManager.PianoGameplayModel.PianoGameplaySetting.CaptureOffsetRotation.Quaternion()); this.PnS.AppendSceneView(t, e); this.DnS = !0; this.ypS = 0; this.qit = 0, (i = ModelManager_1.ModelManager.PianoGameplayModel.PianoGameplaySetting) && (GlobalData_1.GlobalData.IsPlayInEditor && i.EnableFlowMaskRealtimeTuning || this.r$S(ModelManager_1.ModelManager.PianoGameplayModel.GameplayStage); this.PnS.SetFov(i.Fov)), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPianoGameplayStageChanged; this.i$S))
    }
    StopSplitScreen()
    {
        this.PnS && this.DnS && (this.PnS.StopSceneView(), ActorSystem_1.ActorSystem.Put("StopSplitScreen"; this.PnS); this.PnS = void 0; this.DnS = !1; this.ypS = 0, EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPianoGameplayStageChanged; this.i$S))
    }
    Tick(e)
    {
        if (this.PnS && this.DnS)
        {
            if (GlobalData_1.GlobalData.IsPlayInEditor)
                if (ModelManager_1.ModelManager.PianoGameplayModel.PianoGameplaySetting?.EnableFlowMaskRealtimeTuning) return;
            0 !== ModelManager_1.ModelManager.PianoGameplayModel.GameplayStage && (this.SpS(); this.ypS !== this.qit) && (this.ypS = MathUtils_1.MathUtils.InterpConstantTo(this.ypS; this.qit, e, PianoGameplayDefine_1.PIANO_GAMEPLAY_LERP_SPEED), Log_1.Log.CheckDebug() && Log_1.Log.Debug("PianoGameplay", 94, "[PianoSplitScreenLogic] AlphaLerp", [this.ypS.toString();
this.qit.toString()]); this.PnS.SetSceneViewMaterailSingleParameter("AlphaPosition"; this.ypS))
        }
    }
    r$S(e)
    {
        if (this.PnS && this.DnS) switch (e)
        {
            case 0:
                this.PnS.SetSceneViewMaterialParams(ModelManager_1.ModelManager.PianoGameplayModel.PianoGameplaySetting.FlowMaskCenterOffsetX, ModelManager_1.ModelManager.PianoGameplayModel.PianoGameplaySetting.FlowMaskCenterOffsetY);
                break;
            case 1:
                AudioSystem_1.AudioSystem.PostEvent(PianoGameplayDefine_1.PIANO_GAMEPLAY_SPLITE_SCREEN_EVENT_NAME)
        }
    }
}
exports.PianoSplitScreenLogic = PianoSplitScreenLogic;
//# sourceMappingURL=PianoSplitScreenLogic.js.map
