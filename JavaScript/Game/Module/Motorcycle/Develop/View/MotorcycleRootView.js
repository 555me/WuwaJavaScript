"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleRootView = void 0;
const UE = require("ue"),
    Info_1 = require("../../../../../Core/Common/Info"),
    Time_1 = require("../../../../../Core/Common/Time"),
    CommonParamById_1 = require("../../../../../Core/Define/ConfigCommon/CommonParamById"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../../Ui/Base/UiViewBase"),
    UiLayer_1 = require("../../../../Ui/UiLayer"),
    CommonTabComponentData_1 = require("../../../Common/TabComponent/CommonTabComponentData"),
    CommonTabData_1 = require("../../../Common/TabComponent/CommonTabData"),
    CommonTabTitleData_1 = require("../../../Common/TabComponent/CommonTabTitleData"),
    TabComponentWithCaptionItem_1 = require("../../../Common/TabComponent/TabComponentWithCaptionItem"),
    TabViewComponent_1 = require("../../../Common/TabComponent/TabViewComponent"),
    MotorcycleUiModelUtil_1 = require("../../Model/MotorcycleUiModelUtil"),
    MotorcycleDevelopDefine_1 = require("../MotorcycleDevelopDefine"),
    MotorcycleTabItem_1 = require("../TabItem/MotorcycleTabItem");
class MotorcycleRootView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.TabDataList = [], this.TabComponent = void 0, this.TabViewComponent = void 0,
            this.rmo = void 0, this.L6e = void 0, this.CanToggleChange = e => {
                var t;
                return !!Info_1.Info.IsInGamepad() || (t = CommonParamById_1.configCommonParamById.GetIntConfig(
                    "panel_interval_time"), !this.L6e) || Time_1.Time.Now - this.L6e >= t
            }, this.R6e = (e, t) => {
                return new MotorcycleTabItem_1.MotorcycleTabItem
            }, this.pqe = e => {
                this.L6e = Time_1.Time.Now;
                var t = this.TabDataList[e];
                const o = t.ChildViewName;
                e = this.TabComponent.GetTabItemByIndex(e);
                this.TabViewComponent.ToggleCallBack(t, o, e), "MotorcycleTechTreeTabView" !== (this.rmo = o) &&
                    this.TabComponent.SetCurrencyItemList([]), this.TabComponent.SetHelpButtonCallBack(() => {
                        "MotorcycleDiyMainView" === o ? ControllerHolder_1.ControllerHolder.HelpController
                            .OpenHelpById(MotorcycleDevelopDefine_1.MOTORCYCLE_DEVELOP_HELP_DIY) :
                            ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(
                                MotorcycleDevelopDefine_1.MOTORCYCLE_DEVELOP_HELP)
                    })
            }, this.yqe = e => {
                e = this.TabDataList[e];
                return new CommonTabData_1.CommonTabData(e.Icon, new CommonTabTitleData_1.CommonTabTitleData(e
                    .TabName))
            }, this.Kmf = e => {
                if (e.Currency && this.TabComponent.SetCurrencyItemList(e.Currency), void 0 !== e.IsObserving) {
                    const t = e.IsObserving;
                    t ? this.PlaySequence("UiOut", () => {
                        this.TabComponent.SetUiActive(!t)
                    }, !0) : (this.TabComponent.SetUiActive(!t), this.PlaySequence("UiIn", () => {}, !0))
                }
            }, this.kNf = t => {
                var e = this.TabDataList.findIndex(e => e.ChildViewName === t);
                this.TabComponent.SelectToggleByIndex(e)
            }, this.CloseClick = () => {
                this.CloseMe()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem]
        ]
    }
    OnStart() {
        var e = this.OpenParam;
        e && (this.rmo = e.OpenTabView, e.TreeType) && ModelManager_1.ModelManager.MotorcycleDevelopModel
            .UpdateSelectedTreeType(e.TreeType), this.InitTabComponent()
    }
    OnHandleLoadScene() {
        MotorcycleUiModelUtil_1.MotorcycleUiModelUtil.CreateMotor(), MotorcycleUiModelUtil_1
            .MotorcycleUiModelUtil.LoadEquippedMotor()
    }
    OnBeforeShow() {
        this.RefreshTabListAsync(), MotorcycleUiModelUtil_1.MotorcycleUiModelUtil.ShowMotor(!0)
    }
    OnAfterHide() {
        this.TabViewComponent.SetCurrentTabViewState(!1)
    }
    OnHandleReleaseScene() {
        MotorcycleUiModelUtil_1.MotorcycleUiModelUtil.DestroyMotor()
    }
    OnBeforeDestroy() {
        this.TabComponent && (this.TabComponent.Destroy(), this.TabComponent = void 0), this.TabViewComponent &&
            (this.TabViewComponent.DestroyTabViewComponent(), this.TabViewComponent = void 0), ModelManager_1
            .ModelManager.MotorcycleDevelopModel.UpdateSelectedTreeType(0)
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.MotorDevelopRootUpdate, this.Kmf), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.SelectMotorDevelopTab, this.kNf)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.MotorDevelopRootUpdate, this.Kmf),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.SelectMotorDevelopTab, this.kNf)
    }
    InitTabComponent() {
        var e = new CommonTabComponentData_1.CommonTabComponentData(this.R6e, this.pqe, this.yqe);
        this.TabComponent = new TabComponentWithCaptionItem_1.TabComponentWithCaptionItem(this.GetItem(1), e,
                this.CloseClick), this.L6e = void 0, this.TabComponent.SetCanChange(this.CanToggleChange), this
            .TabViewComponent = new TabViewComponent_1.TabViewComponent(this.GetItem(0))
    }
    async RefreshTabListAsync() {
        UiLayer_1.UiLayer.SetShowMaskLayer("RefreshTabListAsync", !0);
        var e = ModelManager_1.ModelManager.MotorcycleDevelopModel.GetMotorTabList(),
            t = this.TabDataList.toString() !== e.toString(),
            o = (this.TabDataList = e, this.TabDataList.length),
            i = this.TabComponent.CreateTabItemDataByLength(o);
        for (let e = 0; e < o; e++) {
            var n = this.TabDataList[e].ChildViewName;
            i[e].RedDotName = this.GetRedDotName(n)
        }
        if (await this.TabComponent.RefreshTabItemAsync(i, t)
            .finally(() => {
                UiLayer_1.UiLayer.SetShowMaskLayer("RefreshTabListAsync", !1)
            }), t) {
            let t = 0;
            for (let e = 0; e < this.TabDataList.length; e++)
                if (this.TabDataList[e].ChildViewName === this.rmo) {
                    t = e;
                    break
                } this.TabComponent.SelectToggleByIndex(t, !0)
        } else this.TabViewComponent?.SetCurrentTabViewState(!0)
    }
    GetRedDotName(e) {
        return "MotorcycleLevelInfoTabView" === e ? "MotorcycleLevelTab" : "MotorcycleTechTreeTabView" === e ?
            "MotorcycleTechTreeTab" : "MotorcycleTaskTabView" === e ? "MotorcycleTaskTab" :
            "MotorcycleDiyMainView" === e ? "MotorcycleDiyTab" : void 0
    }
    GetGuideUiItemAndUiItemForShowEx(e) {
        return 0 !== e.length && "Tab" === e[0] && (e = Number(e[1]), e = this.TabComponent?.GetTabItemByIndex(
                e)
            ?.GetRootItem()) ? [e, e] : void 0
    }
}
exports.MotorcycleRootView = MotorcycleRootView;
//# sourceMappingURL=MotorcycleRootView.js.map
