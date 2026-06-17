"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleArrowCollectionSelectView = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../Ui/Common/PopupCaptionItem"),
    UiManager_1 = require("../../../Ui/UiManager"),
    ButtonItem_1 = require("../../Common/Button/ButtonItem"),
    LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    MultiTemplateScrollView_1 = require("../../Util/ScrollView/MultiTemplateScrollView"),
    MotorcycleArrowCollectionGridItem_1 = require("./ChildItem/MotorcycleArrowCollectionGridItem"),
    MotorcycleArrowCollectionItem_1 = require("./ChildItem/MotorcycleArrowCollectionItem"),
    MotorcycleArrowCollectionTypeItem_1 = require("./ChildItem/MotorcycleArrowCollectionTypeItem");
class MotorcycleArrowCollectionSelectView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.ViewModel = void 0, this.PopupCaption = void 0, this.CollectionListParent =
            void 0, this.CollectionItemList = [], this.CollectionItem = void 0, this.RefreshButton = void 0,
            this.ConfirmButton = void 0, this.Mcg = void 0, this.CollectionEmpty = void 0, this.$pt = void 0,
            this.Scg = [], this.OnBtnClose = () => {
                this.ViewModel.CollectionList.length <= 0 && this.CloseMeWithCallBack()
            }, this.Bco = (t, e) => {
                e.SetToggleState(!1), UiManager_1.UiManager.OpenView("MotorcycleArrowCollectionTipsView", t)
            }, this.OnClickRefreshBuff = () => {
                this.ViewModel.RequestUpdateCollectionList()
                    .then(t => {
                        t && (this.ViewModel.RemainRefreshCount = this.ViewModel.RemainRefreshCount - 1,
                            this.UpdateData(!0), ControllerHolder_1.ControllerHolder
                            .UiNavigationNewController.MarkViewHandleRefreshNavigationDirty())
                    })
            }, this.OnClickBtnSure = () => {
                this.ViewModel.CollectionList.length <= 0 ? this.CloseMeWithCallBack() : this.SureBuffSelect()
            }, this.OnSelectCollection = t => {
                this.ViewModel.SetSelectCollectionItem(t), this.UpdateCollectionPanelSelectState(), this
                    .UpdateSureBtnEnable()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIMultiTemplateScrollViewComponent],
            [6, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        this.ViewModel = this.OpenParam, await super.OnBeforeStartAsync(), this.PopupCaption =
            new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0)), this.PopupCaption.SetCloseCallBack(this
                .OnBtnClose), this.PopupCaption.SetHelpBtnActive(!1), this.CollectionListParent = this.GetItem(
                1), this.CollectionItem = this.GetItem(2);
        const t = [];
        this.ViewModel.CollectionList.forEach(() => {
            t.push(this.tlg())
        }), await Promise.all(t), this.CollectionItem.SetUIActive(!1);
        var e = this.GetItem(3),
            e = (this.RefreshButton = new ButtonItem_1.ButtonItem(e), this.RefreshButton.SetFunction(this
                .OnClickRefreshBuff), (1 === this.ViewModel.CollectionList.length || this.ViewModel
                .MaxRefreshCount <= 0) && this.RefreshButton.SetActive(!1), this.GetItem(4)),
            e = (this.ConfirmButton = new ButtonItem_1.ButtonItem(e), this.ConfirmButton.SetFunction(this
                    .OnClickBtnSure), this.CollectionEmpty = this.GetItem(6), this.UpdateCollectionEmptyState(),
                this.Mcg = new MultiTemplateScrollView_1.MultiTemplateScrollView(this
                    .GetMultiTemplateScrollViewComponent(5)), this.Ecg(), new MultiTemplateScrollView_1
                .MultiTemplateScrollViewRefreshContext(this.Scg));
        e.ScrollToGridIndex = 0, this.Mcg.RefreshByData(e), this.$pt = new LevelSequencePlayer_1
            .LevelSequencePlayer(this.RootItem)
    }
    OnBeforeShow() {
        this.$pt.PlaySequencePurely("Start"), this.UpdateData(!1)
    }
    OnAfterDestroy() {
        this.ViewModel.OnViewClose()
    }
    Ecg() {
        for (const o of this.ViewModel.GetSortedMotorFightItemTypeList()) {
            var t = new MotorcycleArrowCollectionTypeItem_1.CollectionTypeItemData,
                e = ConfigManager_1.ConfigManager.MotorcycleArrowConfig.GetCollectionTypeConfigById(o),
                e = (t.Data = e, this.Scg.push(t), this.ViewModel.GetMotorFightItemDataListByType(o));
            if (e)
                for (const s of e) {
                    var i = new MotorcycleArrowCollectionGridItem_1.CollectionGridItemData;
                    i.Data = s, i.OnClickCb = this.Bco, this.Scg.push(i)
                }
        }
    }
    async tlg() {
        var t = new MotorcycleArrowCollectionItem_1.MotorcycleArrowCollectionItem,
            e = LguiUtil_1.LguiUtil.CopyItem(this.CollectionItem, this.CollectionListParent);
        this.CollectionItemList.push(t), await t.CreateThenShowByActorAsync(e.GetOwner()), t.OnSelectCallback =
            this.OnSelectCollection
    }
    async SureBuffSelect() {
        await this.ViewModel.RequestCollectionSelect(), this.CloseMeWithCallBack()
    }
    UpdateData(i) {
        const o = this.ViewModel.CollectionList;
        this.ViewModel.SetSelectCollectionItem(), this.CollectionItemList.forEach((t, e) => {
            e = o[e];
            t.SetActive(!!e), e && (t.UpdateData(e, i), t.SetSelect(!1))
        }), this.UpdateSureBtnEnable(), this.UpdateRefreshBtn()
    }
    UpdateSureBtnEnable() {
        var t = !!this.ViewModel.CurSelectCollectionItem || this.ViewModel.CollectionList.length <= 0;
        this.ConfirmButton?.SetEnableClick(t)
    }
    UpdateRefreshBtn() {
        var t = 0 < this.ViewModel.RemainRefreshCount;
        this.RefreshButton?.SetLocalTextNew("PrefabTextItem_1210882995_Text", this.ViewModel.RemainRefreshCount,
            this.ViewModel.MaxRefreshCount), this.RefreshButton?.SetEnableClick(t)
    }
    UpdateCollectionPanelSelectState() {
        const e = this.ViewModel.CurSelectCollectionItem;
        this.CollectionItemList.forEach(t => {
            t.SetSelect(e === t.CollectionData)
        })
    }
    UpdateCollectionEmptyState() {
        this.CollectionEmpty.SetUIActive(this.ViewModel.IsMotorFightItemEmpty())
    }
    CloseMeWithCallBack() {
        this.CloseMe(t => {
            t && this.ViewModel.OnViewClose()
        })
    }
}
exports.MotorcycleArrowCollectionSelectView = MotorcycleArrowCollectionSelectView;
//# sourceMappingURL=MotorcycleArrowCollectionSelectView.js.map
