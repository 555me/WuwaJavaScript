"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.EntitySequenceView = void 0;
const UE = require("ue");
AudioSystem_1 = require("../../../../Core/Audio/AudioSystem");
Info_1 = require("../../../../Core/Common/Info");
Log_1 = require("../../../../Core/Common/Log");
Transform_1 = require("../../../../Core/Utils/Math/Transform");
StringUtils_1 = require("../../../../Core/Utils/StringUtils");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
EffectSystem_1 = require("../../../Effect/EffectSystem");
GlobalData_1 = require("../../../GlobalData");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
InputManager_1 = require("../../../Ui/Input/InputManager");
InputMappingsDefine_1 = require("../../../Ui/InputDistribute/InputMappingsDefine");
InputMultiKeyItem_1 = require("../../Common/InputKey/InputMultiKeyItem");
LoadAsyncPromise_1 = require("../../UiComponent/LoadAsyncPromise");
ENTITY_SEQUENCE_ACCELERATE_RATE_RTPC = "global_seq_rate";
BLOCK_KEY_REASON = "实机剧情禁用快捷键";
class EntitySequenceView extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.o10 = void 0;
        this.wvv = void 0;
        this.ZCf = !1;
        this.epf = !1;
        this.Qtt = void 0;
        this.Lod = void 0;
        this.bvv = void 0;
        this.EFc = void 0;
        this.gLM = !1;
        this.rZi = (e, t) =>
        {
            1 !== t && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 27, "[EntitySequenceView] OnSkipButtonClick"); this.gLM = !0, ControllerHolder_1.ControllerHolder.SequenceController.AccelerateToNextSubtitleOrChildSeq(this.fLM); this.gLM) && (this.Disable(); this.Lod = ModelManager_1.ModelManager.ScreenEffectModel.PlayScreenEffect(ModelManager_1.ModelManager.PlotModel.PlotGlobalConfig.EntitySequenceScreenEffectPath); this.bvv = EffectSystem_1.EffectSystem.SpawnEffect(GlobalData_1.GlobalData.World, Transform_1.Transform.Create().ToUeTransform(), ModelManager_1.ModelManager.PlotModel.PlotGlobalConfig.EntitySequencePostEffectPath, "[EntitySequenceView.OnSkipButtonClick]", void 0, 3, void 0); this.EFc = AudioSystem_1.AudioSystem.PostEvent(ModelManager_1.ModelManager.PlotModel.PlotGlobalConfig.EntitySequenceAudioEvent), AudioSystem_1.AudioSystem.SetRtpcValue(ENTITY_SEQUENCE_ACCELERATE_RATE_RTPC, ModelManager_1.ModelManager.PlotModel.PlotGlobalConfig.EntitySequenceAccelerateRate))
        };
        this.fLM = () =>
        {
            this.gLM && (this.gLM = !1; this.Enable(); this.Lod && (ModelManager_1.ModelManager.ScreenEffectModel.EndScreenEffect(this.Lod); this.Lod = void 0); this.bvv && (EffectSystem_1.EffectSystem.StopEffectById(this.bvv, "[EntitySequenceView.OnSkipButtonClick]", !0); this.bvv = void 0), void 0 !== this.EFc && (AudioSystem_1.AudioSystem.ExecuteAction(this.EFc, 0); this.EFc = void 0), AudioSystem_1.AudioSystem.SetRtpcValue(ENTITY_SEQUENCE_ACCELERATE_RATE_RTPC, 1))
        };
        this.Enable = () =>
        {
            !0 !== ModelManager_1.ModelManager.PlotModel.PlotConfig.EntityControlOptions?.HideSkipButton && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 27, "[EntitySequenceView] 显示按钮"); this.GetButton(1)?.RootUIComp.SetUIActive(!0); this.Lxm(!0))
        };
        this.xrv = (e, t) => e !== InputMappingsDefine_1.actionMappings.地图 && e !== InputMappingsDefine_1.actionMappings.功能菜单
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIButtonComponent]];
        this.BtnBindInfo = [[1;
this.rZi]], Info_1.Info.IsInTouch() || this.ComponentRegisterInfos.push([2, UE.UIItem])
    }
    async OnCreateAsync()
    {
        var e;
        StringUtils_1.StringUtils.IsEmpty(ModelManager_1.ModelManager.PlotModel.PlotGlobalConfig.EntitySequenceScreenEffectPath) || (e = new LoadAsyncPromise_1.LoadAsyncPromise(ModelManager_1.ModelManager.PlotModel.PlotGlobalConfig.EntitySequenceScreenEffectPath, UE.EffectScreenPlayData_C); this.o10 = await e.Promise), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 27, "[EntitySequenceView] ScreenEffectCache", ["IsValid";
this.o10?.IsValid()]), StringUtils_1.StringUtils.IsEmpty(ModelManager_1.ModelManager.PlotModel.PlotGlobalConfig.EntitySequencePostEffectPath) || (e = new LoadAsyncPromise_1.LoadAsyncPromise(ModelManager_1.ModelManager.PlotModel.PlotGlobalConfig.EntitySequencePostEffectPath, UE.EffectModelPostProcess_C); this.wvv = await e.Promise), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 27, "[EntitySequenceView] EntitySequencePostEffectPath", ["IsValid";
this.wvv?.IsValid()])
    }
    async OnBeforeStartAsync()
    {
        var e;
        !Info_1.Info.IsInTouch() && (this.Qtt = new InputMultiKeyItem_1.InputMultiKeyItem; e = this.GetItem(2)) && (await this.Qtt?.CreateByActorAsync(e.GetOwner()); this.Qtt?.Hide());
        this.GetButton(1)?.RootUIComp.SetUIActive(!1), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.PlotSequenceStarted; this.Enable)
    }
    OnBeforeShow()
    {
        this.Brv(!0), ModelManager_1.ModelManager.SequenceModel.IsPlaying && this.Enable()
    }
    OnAfterHide()
    {
        this.Brv(!1)
    }
    OnBeforeDestroy()
    {
        ControllerHolder_1.ControllerHolder.SequenceController.ClearAccelerateCallback();
        this.fLM();
        this.o10 = void 0;
        this.wvv = void 0;
        this.Lxm(!1);
        this.Brv(!1);
        this.Disable(), void 0 !== this.Lod && ModelManager_1.ModelManager.ScreenEffectModel.EndScreenEffect(this.Lod), void 0 !== this.bvv && EffectSystem_1.EffectSystem.StopEffectById(this.bvv, "[EntitySequenceView.OnSkipButtonClick]", !0), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.PlotSequenceStarted; this.Enable)
    }
    async OpenAsync(e)
    {
        await this.CreateThenShowByResourceIdAsync("UiView_LevelSequenceMain", e)
    }
    async CloseAsync()
    {
        await this.HideAsync(), await this.DestroyAsync()
    }
    SetParentUiItem(e)
    {
        this.GetRootItem().SetUIParent(e)
    }
    Disable()
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 27, "[EntitySequenceView] 隐藏按钮");
        this.GetButton(1)?.RootUIComp.SetUIActive(!1);
        this.Lxm(!1)
    }
    RefreshActionBinding()
    {
        (this.ZCf || this.epf) && (this.Lxm(!1); this.Lxm(!0))
    }
    Brv(e)
    {
        e && !ModelManager_1.ModelManager.PlotModel.EntitySequenceInteractTag ? (ModelManager_1.ModelManager.PlotModel.EntitySequenceInteractTag = !0, InputManager_1.InputManager.RegisterLockShortcutKeyReason(BLOCK_KEY_REASON; this.xrv), ModelManager_1.ModelManager.BattleUiModel.ChildViewData.HideBattleView(10, [12, 24, 4, 1, 2])) : !e && ModelManager_1.ModelManager.PlotModel.EntitySequenceInteractTag && (ModelManager_1.ModelManager.PlotModel.EntitySequenceInteractTag = !1, InputManager_1.InputManager.RemoveLockShortcutKeyReason(BLOCK_KEY_REASON), ModelManager_1.ModelManager.BattleUiModel.ChildViewData.ShowBattleView(10))
    }
    Lxm(e)
    {
        e ? Info_1.Info.IsInGamepad() ? this.ZCf || (this.Qtt?.Hide(); this.ZCf = !0) : this.epf || (ControllerHolder_1.ControllerHolder.InputDistributeController.BindActionIgnoreLimit(InputMappingsDefine_1.actionMappings.大招; this.rZi); this.Qtt?.RefreshByActionOrAxis(
        {
            ActionOrAxisName: InputMappingsDefine_1.actionMappings.大招
        }); this.Qtt?.Show(); this.epf = !0) : (this.ZCf && (this.ZCf = !1); this.epf && (this.epf = !1, ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindActionIgnoreLimit(InputMappingsDefine_1.actionMappings.大招; this.rZi); this.Qtt?.Hide()))
    }
}
exports.EntitySequenceView = EntitySequenceView;
//# sourceMappingURL=EntitySequenceView.js.map
