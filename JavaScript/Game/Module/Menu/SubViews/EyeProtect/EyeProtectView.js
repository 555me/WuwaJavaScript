"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.EyeProtectView = void 0;
const UE = require("ue"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiTimeDilation_1 = require("../../../../Ui/Base/UiTimeDilation"),
    UiViewBase_1 = require("../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../Ui/Common/PopupCaptionItem"),
    UiLayerType_1 = require("../../../../Ui/Define/UiLayerType"),
    InputMappingsDefine_1 = require("../../../../Ui/InputDistribute/InputMappingsDefine"),
    UiLayer_1 = require("../../../../Ui/UiLayer"),
    ButtonItem_1 = require("../../../Common/Button/ButtonItem"),
    ConfirmBoxDefine_1 = require("../../../ConfirmBox/ConfirmBoxDefine"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    MenuDefine_1 = require("../../MenuDefine"),
    EyeProtectItem_1 = require("./EyeProtectItem");
class EyeProtectView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.VmCache = void 0, this.lqe = void 0, this.W6d = void 0, this.qGe = [], this
            .ccc = void 0, this.ucc = void 0, this.Q6d = () => {
                var t = new EyeProtectItem_1.EyeProtectItem;
                return t.SelectCallback = this.K6d, t.CanExecuteChange = this.Bpt, t
            }, this.K6d = t => {
                var i = this.qGe[t];
                i && (this.W6d?.SelectGridProxy(t), this.VmCache?.OnModeValueChange(i.GetModeValue()), this
                    .X6d(), 2 === i.GetModeValue() ? this.GetItem(3)
                    .SetUIActive(!0) : this.GetItem(3)
                    .SetUIActive(!1))
            }, this.Bpt = t => t !== this.W6d?.GetSelectedGridIndex(), this.jtu = () => {
                this.Y6d()
            }, this.Y6d = () => {
                if (2 !== this.VmCache?.ModeCurValue) ControllerHolder_1.ControllerHolder
                    .ScrollingTipsController.ShowTipsByTextId("EyeProtectMode_Tips_ResetFail");
                else {
                    let t = void 0;
                    var i = this.VmCache.GetSliderDataList(2);
                    if (i) {
                        for (const e of i) e.OnChangeValue(e.DefaultCurValue);
                        if (this.W6d) {
                            for (const s of this.W6d.GetLayoutItemList())
                                if (2 === s.Data?.GetModeValue()) {
                                    t = s;
                                    break
                                } t && (t.ScrollView?.RefreshByData(i), ControllerHolder_1.ControllerHolder
                                .ScrollingTipsController.ShowTipsByTextId(
                                    "EyeProtectMode_Tips_ResetSuccess"))
                        }
                    }
                }
            }, this.Htu = () => {
                this.zGl()
            }, this.zGl = () => {
                var t;
                this.VmCache?.IsDirty && (this.VmCache?.OnModeValueApply(), this.W6d && this.W6d
                    .GetLayoutItemList()
                    .forEach(t => {
                        t.OnApply(this.VmCache.ModeCurValue)
                    }), (t = this.VmCache.GetSliderDataList(2)) && (t.forEach(t => {
                        t.OnApplyValue()
                    }), this.VmCache.IsSliderDirty = !1), ModelManager_1.ModelManager.MenuModel.IsEdited = !
                    0), ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(
                    "EyeProtectMode_Tips_ApplySuccess"), this.X6d()
            }, this.z6d = t => {
                this.GetItem(6)
                    .SetUIActive(1 === t), this.GetItem(8)
                    .SetUIActive(1 === t)
            }, this.lPe = () => {
                var t;
                this.VmCache?.IsDirty ? ((t = new ConfirmBoxDefine_1.ConfirmBoxDataNew(381))
                        .FunctionMap.set(2, () => {
                            this.CloseMySelf()
                        }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(t)) :
                    this.CloseMySelf()
            }, this.CloseMySelf = () => {
                ControllerHolder_1.ControllerHolder.FilterSettingController.CloseViewAndReturnWorld()
            }, this.XOe = () => {
                ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(MenuDefine_1
                    .EYE_PROTECT_SETTING_HELP_ID)
            }, this.X6d = () => {
                var t = this.VmCache?.IsDirty;
                this.ucc?.SetEnableClick(t)
            }, this.bQi = t => {
                this.VmCache?.OnDragMoved?.(t)
            }, this.Pgt = () => {
                this.VmCache?.OnDragBegin?.()
            }, this.xgt = () => {
                this.VmCache?.OnDragEnded?.()
            }, this.q8i = (t, i) => {
                this.VmCache?.OnInputUiLookUp?.(t, i)
            }, this.G8i = (t, i) => {
                this.VmCache?.OnInputUiTurn?.(t, i)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIVerticalLayout],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIExtendToggle],
            [6, UE.UIItem],
            [7, UE.UIDraggableComponent],
            [8, UE.UIItem]
        ]
    }
    OnBeforeCreate() {
        this.VmCache = this.OpenParam, this.VmCache.OnSliderValueChange = this.X6d
    }
    async OnBeforeStartAsync() {
        void 0 !== this.VmCache && (this.lqe = new PopupCaptionItem_1.PopupCaptionItem, this.ccc =
            new ButtonItem_1.ButtonItem, this.ucc = new ButtonItem_1.ButtonItem, await Promise.all([this
                .VmCache.InitParam(), this.lqe.CreateThenShowByActorAsync(this.GetItem(0)
                    .GetOwner()), this.ccc.CreateThenShowByActorAsync(this.GetItem(3)
                    .GetOwner()), this.ucc.CreateThenShowByActorAsync(this.GetItem(4)
                    .GetOwner())
            ]), this.VmCache.InitSliderDataList(0), this.VmCache.InitSliderDataList(1), this.VmCache
            .InitSliderDataList(2), this.lqe.SetHelpCallBack(this.XOe), this.lqe.SetCloseCallBack(this.lPe),
            this.lqe.SetCurrencyItemVisible(!1), this.lqe.SetTitleLocalText(this.VmCache.GetTitle()), this
            .ccc.SetFunction(this.jtu), this.ccc.SetLocalTextNew("EyeProtectMode_ResetSetting"), this.ucc
            .SetFunction(this.Htu), this.ucc.SetLocalTextNew("EyeProtectMode_ApplySetting"), this.X6d(),
            this.GetExtendToggle(5)
            .SetToggleState(1), this.GetExtendToggle(5)
            .OnStateChange.Add(this.z6d))
    }
    OnBeforeShow() {
        UiTimeDilation_1.UiTimeDilation.AddWaitSetTimeDilationTag(this.Info.Name)
    }
    OnBeforeHide() {
        UiTimeDilation_1.UiTimeDilation.DeleteWaitSetTimeDilationTag(this.Info.Name)
    }
    OnBeforeDestroy() {
        UiLayer_1.UiLayer.SetLayerActive(UiLayerType_1.ELayerType.HUD, !0), this.VmCache?.FilterCameraComponent
            ?.ClosePhotograph(), this.GetExtendToggle(5)
            .OnStateChange.Remove(this.z6d), ControllerHolder_1.ControllerHolder.EyeProtectController
            .SwitchFilter(!0), ControllerHolder_1.ControllerHolder.EyeProtectController.ApplyEyeProtectSetting()
    }
    OnStart() {
        void 0 !== this.VmCache && (this.W6d = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(1), this
                .Q6d), this.qGe = this.VmCache.GetModeDataList(), this.W6d.RefreshByData(this.qGe), this
            .K6d(this.VmCache.ModeCurValue ?? 0))
    }
    OnAddEventListener() {
        var t = this.GetDraggable(7);
        t?.OnPointerDragCallBack.Bind(this.bQi), t?.OnPointerBeginDragCallBack.Bind(this.Pgt), t
            ?.OnPointerEndDragCallBack.Bind(this.xgt), t?.OnPointerDownCallBack.Bind(this.Pgt), t
            ?.OnPointerUpCallBack.Bind(this.xgt), ControllerHolder_1.ControllerHolder.InputDistributeController
            .BindAxis(InputMappingsDefine_1.axisMappings.UiLookUp, this.q8i), ControllerHolder_1
            .ControllerHolder.InputDistributeController.BindAxis(InputMappingsDefine_1.axisMappings.UiTurn, this
                .G8i)
    }
    OnRemoveEventListener() {
        var t = this.GetDraggable(7);
        t?.OnPointerDragCallBack.Unbind(), t?.OnPointerBeginDragCallBack.Unbind(), t?.OnPointerEndDragCallBack
            .Unbind(), t?.OnPointerDownCallBack.Unbind(), t?.OnPointerUpCallBack.Unbind(), t
            ?.OnPointerScrollCallBack.Unbind(), ControllerHolder_1.ControllerHolder.InputDistributeController
            .UnBindAxis(InputMappingsDefine_1.axisMappings.UiLookUp, this.q8i), ControllerHolder_1
            .ControllerHolder.InputDistributeController.UnBindAxis(InputMappingsDefine_1.axisMappings.UiTurn,
                this.G8i)
    }
}
exports.EyeProtectView = EyeProtectView;
//# sourceMappingURL=EyeProtectView.js.map
