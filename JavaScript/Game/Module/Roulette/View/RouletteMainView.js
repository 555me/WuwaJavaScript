"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RouletteMainView = void 0;
const UE = require("ue"),
    Info_1 = require("../../../../Core/Common/Info"),
    Log_1 = require("../../../../Core/Common/Log"),
    CommonParamById_1 = require("../../../../Core/Define/ConfigCommon/CommonParamById"),
    Vector2D_1 = require("../../../../Core/Utils/Math/Vector2D"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    RenderModuleController_1 = require("../../../Render/Manager/RenderModuleController"),
    UiTickViewBase_1 = require("../../../Ui/Base/UiTickViewBase"),
    InputDistributeController_1 = require("../../../Ui/InputDistribute/InputDistributeController"),
    InputDistributeDefine_1 = require("../../../Ui/InputDistribute/InputDistributeDefine"),
    UiInteractLogReport_1 = require("../../../Ui/LogReport/UiInteractLogReport"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    RouletteInputManager_1 = require("../RouletteInputManager");
class RouletteMainView extends UiTickViewBase_1.UiTickViewBase {
    constructor() {
        super(...arguments), this.vfo = void 0, this.RouletteUiItem = void 0, this.ts1 = void 0, this
            .CloseSelf = (e = !0) => {
                e && this.pfo.TryEmitCurrentGridSelectOn(), this.CloseMe()
            }, this.fpo = () => {
                var e, t;
                this.ts1.CanSwitchType && ([e, t] = this.pfo.GetCurrentIndexAndAngle(), this.ts1
                    .RouletteTypeSwitch(), this.pB_(), this.vpo(), this.pfo.Refresh(e, t))
            }, this.cEa = () => {
                Log_1.Log.CheckInfo() && Log_1.Log.Info("Phantom", 37, "检测到轮盘输入变化,关闭自身", ["新输入类型", Info_1.Info
                    .InputControllerType
                ]), this.CloseSelf(!1)
            }, this.Epo = e => {
                ModelManager_1.ModelManager.InputDistributeModel.IsTagMatchAnyCurrentInputTag(
                        InputDistributeDefine_1.inputDistributeTagDefine.UiInputRoot.ShortcutKeyTag) || this
                    .CloseSelf(!1)
            }, this.jXa = (e, t) => {
                1 === t && this.CloseSelf()
            }, this.WXa = () => {
                ControllerHolder_1.ControllerHolder.RouletteController.OpenAssemblyView(this.ts1.RouletteType),
                    this.CloseSelf(!1)
            }, this.fWg = () => {
                this.fpo()
            }
    }
    get pfo() {
        return this.ts1.GetRouletteComponent()
    }
    OnRegisterComponent() {
        switch (this.OpenParam ? this.ts1 = this.OpenParam : Log_1.Log.CheckError() && Log_1.Log.Error(
                "Phantom", 37, "[Roulette] 轮盘打开时未获取到参数"), this.ts1.RegisterView(this), Info_1.Info
            .OperationType) {
            case 2:
                this.ComponentRegisterInfos = [
                    [0, UE.UIItem],
                    [1, UE.UIItem],
                    [2, UE.UIExtendToggle],
                    [3, UE.UIExtendToggle],
                    [4, UE.UIText],
                    [5, UE.UIItem]
                ], this.BtnBindInfo = [
                    [2, this.fpo],
                    [3, this.fpo]
                ];
                break;
            case 1:
                this.ComponentRegisterInfos = [
                    [0, UE.UIItem]
                ]
        }
    }
    OnBeforeCreate() {
        UiInteractLogReport_1.UiInteractLogReport.RecordRouletteOpen()
    }
    async OnBeforeStartAsync() {
        this.RouletteUiItem = this.GetItem(0), await this.ts1.BeforeStartAsync()
    }
    OnStart() {
        this.ts1.Start(), this.pB_(), 2 === Info_1.Info.OperationType && (e = this.ts1.GetPanelSwitchOpen(),
            this.GetItem(1)
            .SetUIActive(e), this.QXa()), this.vpo();
        var e = CommonParamById_1.configCommonParamById.GetFloatConfig("Roulette_Main_Gamepad_DeadLimit"),
            t = Info_1.Info.IsInKeyBoard() ? Vector2D_1.Vector2D.Create(this.GetRootItem()
                .GetPositionInScreen(!0)) : void 0;
        this.vfo = new RouletteInputManager_1.rouletteInputManager[Info_1.Info.InputControllerMainType](t,
                void 0, this.ts1.TouchId, e), this.vfo.BindEvent(), this.vfo.OnInit(), this.vfo
            .RouletteViewType = 1, this.vfo.SetEndInputEvent(this.CloseSelf), this.Spo(), this.vfo
            .ActivateInput(!0), this.ts1.AddEventListenerByStart()
    }
    OnBeforeShow() {
        this.ts1.BeforeShow(), RenderModuleController_1.RenderModuleController.GlobalTimeDilation = .1
    }
    Spo() {
        ModelManager_1.ModelManager.BattleUiModel.ChildViewData.SetChildrenVisible(11, [19], !1), EventSystem_1
            .EventSystem.Emit(EventDefine_1.EEventName.OnRouletteViewVisibleChanged, !0)
    }
    OnBeforeDestroy() {
        this.ts1.RemoveEventListenerByStart(), this.RouletteUiItem = void 0, this.ts1.Destroy(), this.vfo && (
            this.vfo.Destroy(), this.vfo = void 0)
    }
    OnAfterDestroy() {
        RenderModuleController_1.RenderModuleController.GlobalTimeDilation = 1, this.Ipo(),
            UiInteractLogReport_1.UiInteractLogReport.RecordRouletteClose()
    }
    Ipo() {
        ModelManager_1.ModelManager.BattleUiModel.ChildViewData.SetChildrenVisible(11, [19], !0), EventSystem_1
            .EventSystem.Emit(EventDefine_1.EEventName.OnRouletteViewVisibleChanged, !1)
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.InputControllerMainTypeChange, this.cEa),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnInputDistributeTagChanged, this.Epo),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OpenRouletteSetView, this.WXa), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.RouletteSwitchToggleComponentEmit, this.fWg);
        var e = this.ts1.GetActionName();
        InputDistributeController_1.InputDistributeController.BindAction(e, this.jXa), this.ts1
            .AddEventListener()
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.InputControllerMainTypeChange, this.cEa),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnInputDistributeTagChanged, this.Epo),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OpenRouletteSetView, this.WXa),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RouletteSwitchToggleComponentEmit, this
                .fWg);
        var e = this.ts1.GetActionName();
        InputDistributeController_1.InputDistributeController.UnBindAction(e, this.jXa), this.ts1
            .RemoveEventListener()
    }
    OnTick(e) {
        var t;
        super.OnTick(e), this.IsHideOrHiding || ([e, t] = this.vfo.Tick(e), this.pfo.Refresh(e, t))
    }
    vpo() {
        this.zfo(), this.Zfo(), this.epo(), this.pfo.SetAllGridToggleSelfInteractive(!1)
    }
    epo() {
        this.pfo.RefreshRouletteType()
    }
    Zfo() {
        this.pfo.RefreshRoulettePlatformType()
    }
    zfo() {
        this.pfo.RefreshRouletteInputType()
    }
    pB_() {
        var e;
        2 === Info_1.Info.OperationType && (e = this.ts1.GetCanOpenAssembly(this.ts1.RouletteType), this
            .GetItem(5)
            .SetUIActive(e), this.GetExtendToggle(2)
            .SetToggleState(this.ts1.GetToggle1State() ?? 0, !1), this.GetExtendToggle(3)
            .SetToggleState(this.ts1.GetToggle2State() ?? 0, !1))
    }
    QXa() {
        var e = this.ts1.GetActionName(),
            t = this.GetText(4);
        t.SetUIActive(Info_1.Info.IsInGamepad()), LguiUtil_1.LguiUtil.SetLocalTextNew(t,
            "Text_ToolsClosePC_Text", ModelManager_1.ModelManager.RouletteModel.GetRouletteKeyRichText(e))
    }
}
exports.RouletteMainView = RouletteMainView;
//# sourceMappingURL=RouletteMainView.js.map
