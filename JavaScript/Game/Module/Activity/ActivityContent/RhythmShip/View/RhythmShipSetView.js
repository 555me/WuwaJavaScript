"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RhythmShipSetView = void 0;
const UE = require("ue"),
    Info_1 = require("../../../../../../Core/Common/Info"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../../../Ui/Base/UiViewBase"),
    UiManager_1 = require("../../../../../Ui/UiManager"),
    CommonTabComponentData_1 = require("../../../../Common/TabComponent/CommonTabComponentData"),
    CommonTabData_1 = require("../../../../Common/TabComponent/CommonTabData"),
    CommonTabTitleData_1 = require("../../../../Common/TabComponent/CommonTabTitleData"),
    TabComponentWithCaptionItem_1 = require("../../../../Common/TabComponent/TabComponentWithCaptionItem"),
    CommonTabItem_1 = require("../../../../Common/TabComponent/TabItem/CommonTabItem"),
    MultiTemplateScrollView_1 = require("../../../../Util/ScrollView/MultiTemplateScrollView"),
    RhythmShipDefine_1 = require("../RhythmShipDefine"),
    RhythmShipSetGirdItem_1 = require("./RhythmShipSetGirdItem");
class RhythmShipSetView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.TabComponent = void 0, this.z0C = void 0, this.Scg = [], this.seC = 0, this.J0C = !0, this.fqe = (e, t) => {
            return new CommonTabItem_1.CommonTabItem
        }, this.pqe = e => {
            this.Esi()
        }, this.yqe = e => {
            var t = new CommonTabTitleData_1.CommonTabTitleData("RhythmRole_SetView_Title"),
                i = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("SP_SETanjian");
            return new CommonTabData_1.CommonTabData(i, t)
        }, this.Z0C = e => {
            this.seC = e
        }, this.X6C = () => {
            this.tpC(), UiManager_1.UiManager.OpenView("RhythmShipCalibrationView")
        }, this.Y6C = () => {
            var e;
            Info_1.Info.IsInTouch() ? ControllerHolder_1.ControllerHolder.TouchUiEditController.OpenCommonTouchUiEditView(4) : (e = {
                Type: 3,
                BgSourceId: "T_RhythmShipLevelBg"
            }, UiManager_1.UiManager.OpenView("CommonKeySettingView", e))
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIMultiTemplateScrollViewComponent],
            [1, UE.UIItem]
        ]
    }
    OnStart() {
        var e = new CommonTabComponentData_1.CommonTabComponentData(this.fqe, this.pqe, this.yqe);
        this.TabComponent = new TabComponentWithCaptionItem_1.TabComponentWithCaptionItem(this.GetItem(1), e, () => {
            this.CloseMe()
        }), this.TabComponent.SetHelpButtonShowState(!1), this.z0C = new MultiTemplateScrollView_1.MultiTemplateScrollView(this.GetMultiTemplateScrollViewComponent(0)), this.TabComponent.RefreshTabItemByLength(1, () => {
            this.TabComponent?.SelectToggleByIndex(0)
        })
    }
    OnBeforeShow() {
        this.J0C ? this.J0C = !1 : this.QHC()
    }
    Esi() {
        this.Ecg();
        var e = new MultiTemplateScrollView_1.MultiTemplateScrollViewRefreshContext(this.Scg);
        e.ScrollToGridIndex = 0, this.z0C?.RefreshByData(e)
    }
    QHC() {
        var e = this.Scg.findIndex(e => 3 === e.Data.Type);
        this.z0C?.GetProxyByGridIndex(e)?.Refresh(this.Scg[e].Data)
    }
    Ecg() {
        this.Scg = [], this.z6C("RhythmShipSetTitle_1", 0), this.J6C("RhythmShipSetItem_1", 2, this.Y6C), this.z6C("RhythmShipSetTitle_2", 0), this.J6C("RhythmShipSetItem_2", 2, this.X6C), this.Z6C("RhythmShipSetItem_3", 3, this.Z0C)
    }
    z6C(e, t) {
        var i = new RhythmShipDefine_1.RhythmShipSetData,
            e = (i.Text = e, i.Type = t, new RhythmShipSetGirdItem_1.RhythmShipSetTitleData(i));
        this.Scg.push(e)
    }
    J6C(e, t, i) {
        var h = new RhythmShipDefine_1.RhythmShipSetData,
            e = (h.Text = e, h.Type = t, h.BtnCallBack = i, new RhythmShipSetGirdItem_1.RhythmShipSetItemBtnData(h));
        this.Scg.push(e)
    }
    Z6C(e, t, i) {
        var h = new RhythmShipDefine_1.RhythmShipSetData,
            e = (h.Text = e, h.Type = t, new RhythmShipSetGirdItem_1.RhythmShipSetItemSliderData(h));
        e.OnSliderValueChangeCallBack = i, this.Scg.push(e)
    }
    OnBeforeHide() {
        this.tpC()
    }
    tpC() {
        ModelManager_1.ModelManager.RhythmShipModel.SetLocalCalibrationValue(this.seC)
    }
    GetGuideUiItemAndUiItemForShowEx(e) {
        var t, i = e[0];
        return "Tab" === i ? (t = Number(e[1]), (t = this.TabComponent?.GetTabItemByIndex(t)?.GetRootItem()) ? [t, t] : void 0) : i.includes("Btn") && (t = Number(e[1]), e = this.z0C.GetProxyByGridIndex(t)) ? (t = e.GetBtnItem(), "Btn" === i ? t ? [t, t] : void 0 : (i = e.GetNavigationItem(), t && i ? [t, i] : void 0)) : void 0
    }
}
exports.RhythmShipSetView = RhythmShipSetView;
//# sourceMappingURL=RhythmShipSetView.js.map