"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LordGymThird5LittleLoadingView = void 0;
const Log_1 = require("../../../../Core/Common/Log");
LordGymEntranceSetById_1 = require("../../../../Core/Define/ConfigQuery/LordGymEntranceSetById");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
UiViewBase_1 = require("../../../Ui/Base/UiViewBase");
UiManager_1 = require("../../../Ui/UiManager");
UiCameraAnimationManager_1 = require("../../UiCameraAnimation/UiCameraAnimationManager");
UiSceneManager_1 = require("../../UiComponent/UiSceneManager");
LordGymDefine_1 = require("../LordGymDefine");
class LordGymThird5LittleLoadingView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.hov = void 0;
        this.lSv = void 0;
        this._Sv = !1;
        this.oSi = () =>
        {
            !this._Sv && this.lSv && (this._Sv = !0, ModelManager_1.ModelManager.LordGymModel.PlayThird5SceneEffect(this.K40()), UiCameraAnimationManager_1.UiCameraAnimationManager.PushCameraHandleByHandleName(this.lSv, !0, !0, LordGymDefine_1.LORD_GYM_THIRD5_START_CAMERA_BLEND_NAME, !1, () =>
            {
                this.lov()
            }); this.PlaySequence("Sync"))
        }
    }
    OnStartImplementImplement()
    {
        this.UiViewSequence.AddSequenceFinishEvent("Start"; this.oSi)
    }
    OnHandleLoadScene()
    {
        UiSceneManager_1.UiSceneManager.HasLordSkeletalHandle() || UiSceneManager_1.UiSceneManager.InitLordSkeletalHandle();
        var e = this.K40();
        0 < e && (ControllerHolder_1.ControllerHolder.LordGymController.CreateLordModelByEntranceId(), ControllerHolder_1.ControllerHolder.LordGymController.LoadLordModelByEntranceIdThird5(e, !0, !0), ModelManager_1.ModelManager.LordGymModel.PreloadThird5SceneEffect(e))
    }
    K40()
    {
        var e = this.OpenParam;
        e = LordGymEntranceSetById_1.configLordGymEntranceSetById.GetConfig(e?.EntranceSetId ?? 0)?.LordEntranceList;
        if (!e || 0 === e.length) return 0;
        var a = ModelManager_1.ModelManager.LordGymModel;
        let r = 0;
        i = 0;
        return 0 < a.EntranceEntityId && UiSceneManager_1.UiSceneManager.HasLordSkeletalHandle() ? (i = a.EntranceEntityId; r = e.indexOf(i)) : 0 < (i = a.LastChallengeLordEntranceId) && (r = e.indexOf(i)), e[r = r < 0 ? 0 : r]
    }
    async OnHandlePostLoadSceneAsync(e)
    {
        e && await ModelManager_1.ModelManager.LordGymModel.EnterLordGymThird5BossScene();
        var e = ConfigManager_1.ConfigManager.UiCameraAnimationConfig.GetUiCameraMappingConfig(LordGymDefine_1.LORD_GYM_THIRD5_START_CAMERA_HANDLE)?.DefaultUiCameraSettingsName;
        a = ConfigManager_1.ConfigManager.UiCameraAnimationConfig.GetUiCameraMappingConfig(LordGymDefine_1.LORD_GYM_THIRD5_BOSS_SELECT_CAMERA_HANDLE)?.DefaultUiCameraSettingsName;
        e && a ? (this.lSv = a; this.hov = UiCameraAnimationManager_1.UiCameraAnimationManager.PushCameraHandleByHandleName(e, !1)) : (Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 78, "[LordGymLittleLoading] camera settings name missing", ["startSettingsName", e ?? ""], ["bossSettingsName", a ?? ""]); this.lov())
    }
    PushCameraHandle()
    {}
    PopCameraHandle()
    {
        this.hov && (UiCameraAnimationManager_1.UiCameraAnimationManager.PopCameraHandle(this.hov); this.hov = void 0)
    }
    lov()
    {
        var e = this.OpenParam;
        UiManager_1.UiManager.CloseAndOpenView("LordGymThird5LittleLoadingView", "LordGymThird5BossSelectView", e)
    }
}
exports.LordGymThird5LittleLoadingView = LordGymThird5LittleLoadingView;
//# sourceMappingURL=LordGymThird5LittleLoadingView.js.map
