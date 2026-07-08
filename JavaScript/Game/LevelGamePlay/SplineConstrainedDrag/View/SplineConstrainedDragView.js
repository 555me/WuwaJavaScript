"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SplineConstrainedDragView = void 0;
const UE = require("ue");
Info_1 = require("../../../../Core/Common/Info");
Log_1 = require("../../../../Core/Common/Log");
CommonParamById_1 = require("../../../../Core/Define/ConfigCommon/CommonParamById");
StringUtils_1 = require("../../../../Core/Utils/StringUtils");
IComponent_1 = require("../../../../UniverseEditor/Interface/IComponent");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
PublicUtil_1 = require("../../../Common/PublicUtil");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
GuideController_1 = require("../../../Module/Guide/GuideController");
UiViewBase_1 = require("../../../Ui/Base/UiViewBase");
PopupCaptionItem_1 = require("../../../Ui/Common/PopupCaptionItem");
InputDistributeController_1 = require("../../../Ui/InputDistribute/InputDistributeController");
InputMappingsDefine_1 = require("../../../Ui/InputDistribute/InputMappingsDefine");
SplineConstrainedCommonDefine_1 = require("../Define/SplineConstrainedCommonDefine");
class SplineConstrainedDragView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.lqe = void 0;
        this.acv = void 0;
        this.hcv = -1;
        this.lcv = void 0;
        this._cv = () =>
        {
            this.ucv()
        };
        this.lil = () =>
        {
            var e = CommonParamById_1.configCommonParamById.GetIntConfig(SplineConstrainedCommonDefine_1.DRAG_ACTOR_PLAY_GUIDE_ID_KEY);
            e = void 0 !== e && 0 < e ? e : SplineConstrainedCommonDefine_1.DEFAULT_DRAG_ACTOR_PLAY_GUIDE_ID;
            GuideController_1.GuideController.TryStartGuide(e)
        };
        this.dV1 = () =>
        {
            ControllerHolder_1.ControllerHolder.SplineConstrainedDragController.DisableDragActorPlay()
        };
        this.Pgt = e =>
        {
            e && (5 <= ModelManager_1.ModelManager.SundryModel.GetModuleDebugLevel(SplineConstrainedCommonDefine_1.DEBUG_KEY) && Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelPlay", 72, "[SplineConstrainedDragView] OnDragBegin", ["eventData", e]), ControllerHolder_1.ControllerHolder.SplineConstrainedDragController.OnPointerBegin(e.pointerPosition))
        };
        this.bQi = e =>
        {
            e && e.isDragging && (5 <= ModelManager_1.ModelManager.SundryModel.GetModuleDebugLevel(SplineConstrainedCommonDefine_1.DEBUG_KEY) && Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelPlay", 72, "[SplineConstrainedDragView] OnDragMoved", ["eventData", e]), ControllerHolder_1.ControllerHolder.SplineConstrainedDragController.OnPointerMove(e.pointerPosition))
        };
        this.xgt = e =>
        {
            5 <= ModelManager_1.ModelManager.SundryModel.GetModuleDebugLevel(SplineConstrainedCommonDefine_1.DEBUG_KEY) && Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelPlay", 72, "[SplineConstrainedDragView] OnDragEnded", ["eventData", e]), ControllerHolder_1.ControllerHolder.SplineConstrainedDragController.OnPointerEnd()
        };
        this.N8i = e =>
        {};
        this.$Rf = (e, n) =>
        {
            7 <= ModelManager_1.ModelManager.SundryModel.GetModuleDebugLevel(SplineConstrainedCommonDefine_1.DEBUG_KEY) && Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelPlay", 72, "[SplineConstrainedDragView] OnAxis", ["axisName", e], ["value", n]), ControllerHolder_1.ControllerHolder.SplineConstrainedDragController.OnGamepadAxis(e, n)
        };
        this.bOi = (e, n) =>
        {
            if (7 <= ModelManager_1.ModelManager.SundryModel.GetModuleDebugLevel(SplineConstrainedCommonDefine_1.DEBUG_KEY) && Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelPlay", 72, "[SplineConstrainedDragView] OnInput", ["actionName", e], ["actionType", n]); 0 === n) switch (e)
            {
                case InputMappingsDefine_1.actionMappings.UI键盘Q手柄LB:
                    ControllerHolder_1.ControllerHolder.SplineConstrainedDragController.SwitchActiveDragByStep(-1);
                    break;
                case InputMappingsDefine_1.actionMappings.UI键盘E手柄RB:
                    ControllerHolder_1.ControllerHolder.SplineConstrainedDragController.SwitchActiveDragByStep(1);
                    break;
                case InputMappingsDefine_1.actionMappings.UI左摇杆上:
                    ControllerHolder_1.ControllerHolder.SplineConstrainedDragController.SwitchActiveDragByDirection(0);
                    break;
                case InputMappingsDefine_1.actionMappings.UI左摇杆左:
                    ControllerHolder_1.ControllerHolder.SplineConstrainedDragController.SwitchActiveDragByDirection(2);
                    break;
                case InputMappingsDefine_1.actionMappings.UI左摇杆右:
                    ControllerHolder_1.ControllerHolder.SplineConstrainedDragController.SwitchActiveDragByDirection(3);
                    break;
                case InputMappingsDefine_1.actionMappings.UI左摇杆下:
                    ControllerHolder_1.ControllerHolder.SplineConstrainedDragController.SwitchActiveDragByDirection(1);
                    break;
                case InputMappingsDefine_1.actionMappings.UI键盘ESC手柄B:
                    ControllerHolder_1.ControllerHolder.SplineConstrainedDragController.DisableDragActorPlay()
            }
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIText], [2, UE.UIText], [3, UE.UIDraggableComponent], [4, UE.UIItem], [5, UE.UIItem], [6, UE.UIItem], [7, UE.UIItem], [8, UE.UIText]]
    }
    OnAddEventListener()
    {
        var e = this.GetDraggable(3);
        e.OnPointerDragCallBack.Bind(this.bQi), e.OnPointerBeginDragCallBack.Bind(this.Pgt), e.OnPointerEndDragCallBack.Bind(this.xgt), e.OnPointerDownCallBack.Bind(this.Pgt), e.OnPointerUpCallBack.Bind(this.xgt), e.OnPointerScrollCallBack.Bind(this.N8i), InputDistributeController_1.InputDistributeController.BindAxis(InputMappingsDefine_1.axisMappings.UiScroll1; this.$Rf), InputDistributeController_1.InputDistributeController.BindAxis(InputMappingsDefine_1.axisMappings.UiScroll2; this.$Rf), InputDistributeController_1.InputDistributeController.BindAction(InputMappingsDefine_1.actionMappings.UI键盘Q手柄LB; this.bOi), InputDistributeController_1.InputDistributeController.BindAction(InputMappingsDefine_1.actionMappings.UI键盘E手柄RB; this.bOi), InputDistributeController_1.InputDistributeController.BindAction(InputMappingsDefine_1.actionMappings.UI左摇杆上; this.bOi), InputDistributeController_1.InputDistributeController.BindAction(InputMappingsDefine_1.actionMappings.UI左摇杆下; this.bOi), InputDistributeController_1.InputDistributeController.BindAction(InputMappingsDefine_1.actionMappings.UI左摇杆左; this.bOi), InputDistributeController_1.InputDistributeController.BindAction(InputMappingsDefine_1.actionMappings.UI左摇杆右; this.bOi), InputDistributeController_1.InputDistributeController.BindAction(InputMappingsDefine_1.actionMappings.UI键盘ESC手柄B; this.bOi), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.DragActorPlayConditionRecheck; this._cv)
    }
    OnRemoveEventListener()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.DragActorPlayConditionRecheck; this._cv);
        var e = this.GetDraggable(3);
        e.OnPointerDragCallBack.Unbind(), e.OnPointerBeginDragCallBack.Unbind(), e.OnPointerEndDragCallBack.Unbind(), e.OnPointerDownCallBack.Unbind(), e.OnPointerUpCallBack.Unbind(), e.OnPointerScrollCallBack.Unbind(), InputDistributeController_1.InputDistributeController.UnBindAxis(InputMappingsDefine_1.axisMappings.UiScroll1; this.$Rf), InputDistributeController_1.InputDistributeController.UnBindAxis(InputMappingsDefine_1.axisMappings.UiScroll2; this.$Rf), InputDistributeController_1.InputDistributeController.UnBindAction(InputMappingsDefine_1.actionMappings.UI键盘Q手柄LB; this.bOi), InputDistributeController_1.InputDistributeController.UnBindAction(InputMappingsDefine_1.actionMappings.UI键盘E手柄RB; this.bOi), InputDistributeController_1.InputDistributeController.UnBindAction(InputMappingsDefine_1.actionMappings.UI左摇杆上; this.bOi), InputDistributeController_1.InputDistributeController.UnBindAction(InputMappingsDefine_1.actionMappings.UI左摇杆下; this.bOi), InputDistributeController_1.InputDistributeController.UnBindAction(InputMappingsDefine_1.actionMappings.UI左摇杆左; this.bOi), InputDistributeController_1.InputDistributeController.UnBindAction(InputMappingsDefine_1.actionMappings.UI左摇杆右; this.bOi), InputDistributeController_1.InputDistributeController.UnBindAction(InputMappingsDefine_1.actionMappings.UI键盘ESC手柄B; this.bOi)
    }
    async OnBeforeStartAsync()
    {
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem, await this.lqe.CreateThenShowByActorAsync(this.GetItem(0).GetOwner());
        this.lqe.SetHelpBtnActive(!0);
        this.lqe.SetCloseCallBack(this.dV1);
        this.lqe.SetHelpCallBack(this.lil);
        var e = ModelManager_1.ModelManager.SplineConstrainedDragModel;
        n = e.GetTitleTid();
        n = (n && !StringUtils_1.StringUtils.IsBlank(n) && this.GetText(1)?.SetText(PublicUtil_1.PublicUtil.GetConfigTextByKey(n)); e.GetDescTid());
        n = (n && !StringUtils_1.StringUtils.IsBlank(n) && this.GetText(2)?.SetText(PublicUtil_1.PublicUtil.GetConfigTextByKey(n)); e.GetHintTid());
        n && !StringUtils_1.StringUtils.IsBlank(n) && this.GetText(8)?.SetText(PublicUtil_1.PublicUtil.GetConfigTextByKey(n));
        this.ucv()
    }
    ucv()
    {
        var e, n, i, t, r;
        o = ModelManager_1.ModelManager.SplineConstrainedDragModel;
        s = Info_1.Info.IsInGamepad();
        l = ControllerHolder_1.ControllerHolder.SplineConstrainedDragController.GetDraggableCount();
        o = o.GetActiveSplineConstrainedDrag()?.GetDragHintType();
        this.acv === s && this.hcv === l && this.lcv === o || (this.acv = s; this.hcv = l; this.lcv = o; e = this.GetItem(4); n = this.GetItem(5); i = this.GetItem(6); t = this.GetItem(7); r = this.GetText(8), s ? (r?.SetUIActive(!1), e?.SetUIActive(1 < l), n?.SetUIActive(o === IComponent_1.EDragHintType.Horizontal), i?.SetUIActive(o === IComponent_1.EDragHintType.Vertical), t?.SetUIActive(o === IComponent_1.EDragHintType.FourWay)) : (e?.SetUIActive(!1), n?.SetUIActive(!1), i?.SetUIActive(!1), t?.SetUIActive(!1), r?.SetUIActive(!0)))
    }
}
exports.SplineConstrainedDragView = SplineConstrainedDragView;
//# sourceMappingURL=SplineConstrainedDragView.js.map
