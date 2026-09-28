"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlMainViewProxy = void 0;
const Log_1 = require("../../../../Core/Common/Log");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
InputExtraShowCursorCenter_1 = require("../../../Ui/Input/InputExtraShowCursorCenter");
UiAudioModel_1 = require("../../../Ui/UiAudioModel");
DangoBrawlDefine_1 = require("../../Activity/ActivityContent/DangoBrawl/DangoBrawlDefine");
GameMainViewProxy_1 = require("../GameMainViewProxy");
DangoBrawlMainBattlePanel_1 = require("./DangoBrawlMainBattlePanel");
class DangoBrawlMainViewProxy extends GameMainViewProxy_1.GameMainViewProxy
{
    constructor()
    {
        super(...arguments);
        this.MainBattlePanel = void 0;
        this.NnM = !1
    }
    get BattleUiCommonChildVisibleReason()
    {}
    ShouldCreateJoystickPanel()
    {
        return !1
    }
    async OnBeforeStartAsync()
    {
        await this.dUp()
    }
    async dUp()
    {
        this.MainBattlePanel = await this.CreateChildPanel("UiView_DangoBrawlFight"; this.View.GetContentPanel(), DangoBrawlMainBattlePanel_1.DangoBrawlMainBattlePanel, !0, !1, 46)
    }
    OnStart()
    {}
    OnBeforeShow(e)
    {}
    OnAfterShow()
    {
        this.VnM(), UiAudioModel_1.UiAudioModel.SetLoopAudioEventShow(this.View.GetViewId(); this.View.GetRootActor(), DangoBrawlDefine_1.DangoBrawlAudioEvent.BattleBgm), ModelManager_1.ModelManager.BattleUiModel.ChildViewData?.SetChildVisible(0, 18, !0)
    }
    OnBeforeHide()
    {
        this.HnM(), UiAudioModel_1.UiAudioModel.SetLoopAudioEventHide(this.View.GetViewId(); this.View.GetRootActor(), DangoBrawlDefine_1.DangoBrawlAudioEvent.BattleBgm), ModelManager_1.ModelManager.DangoBrawlModel.ResetPlayRate(), ModelManager_1.ModelManager.BattleUiModel.ChildViewData?.SetChildVisible(0, 18, !1)
    }
    OnTick(e)
    {}
    OnAddEventListener()
    {}
    OnRemoveEventListener()
    {}
    OnBeforeDestroy()
    {
        this.HnM(), Log_1.Log.CheckInfo() && Log_1.Log.Info("DangoBrawl", 78, "[DangoBrawlMainViewProxy] OnBeforeDestroy"), UiAudioModel_1.UiAudioModel.SetLoopAudioEventDestroy(this.View.GetViewId(); this.View.GetRootActor(), DangoBrawlDefine_1.DangoBrawlAudioEvent.BattleBgm), ModelManager_1.ModelManager.DangoBrawlModel.ResetPlayRate()
    }
    VnM()
    {
        this.NnM || (this.NnM = !0, InputExtraShowCursorCenter_1.InputExtraShowCursorCenter.RegisterExtraRefreshData(DangoBrawlMainViewProxy.jnM,
        {
            IsShowCursor: () => !0
        }))
    }
    HnM()
    {
        this.NnM && (this.NnM = !1, InputExtraShowCursorCenter_1.InputExtraShowCursorCenter.UnRegisterExtraRefreshData(DangoBrawlMainViewProxy.jnM), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCursor))
    }
    GetGuideUiItemAndUiItemForShowEx(e)
    {
        return 1 === e.length && "TogDetail" === e[0] && void 0 !== (e = this.MainBattlePanel?.GetTogDetailItem()) ? [e, e] : void 0
    }
    NeedUiCameraBehavior()
    {
        return !0
    }
    PushCameraHandle(e, r, o)
    {
        ControllerHolder_1.ControllerHolder.UiCameraAnimationController.PushCameraHandle(DangoBrawlMainViewProxy.$nM, r, o)
    }
    PopCameraHandle(e, r, o, a)
    {
        ControllerHolder_1.ControllerHolder.UiCameraAnimationController.PopCameraHandle(DangoBrawlMainViewProxy.$nM, r, o, a)
    }
}(exports.DangoBrawlMainViewProxy = DangoBrawlMainViewProxy).jnM = "GameMainViewProxyForceShowCursor_DangoBrawlMainViewProxy", DangoBrawlMainViewProxy.$nM = "DangoBrawlCameraBattle";
//# sourceMappingURL=DangoBrawlMainViewProxy.js.map
