"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleArrowCollectionSelectView = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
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
        super(...arguments), this.ViewModel = void 0, this.PopupCaption = void 0, this.CollectionListParent = void 0, this.CollectionItemList = [], this.CollectionItem = void 0, this.RefreshButton = void 0, this.ConfirmButton = void 0, this.Scg = void 0, this.CollectionEmpty = void 0, this.$pt = void 0, this.ycg = [], this.OnBtnClose = () => {
            this.ViewModel.CollectionList.length <= 0 && this.CloseMeWithCallBack()
        }, this.Bco = (t, i) => {
            i.SetToggleState(!1), UiManager_1.UiManager.OpenView("MotorcycleArrowCollectionTipsView", t)
        }, this.OnClickRefreshBuff = () => {
            this.ViewModel.RequestUpdateCollectionList().then(t => {
                t && (this.ViewModel.RemainRefreshCount = this.ViewModel.RemainRefreshCount - 1, this.UpdateData(!0))
            })
        }, this.OnClickBtnSure = () => {
            this.ViewModel.CollectionList.length <= 0 ? this.CloseMeWithCallBack() : this.SureBuffSelect()
        }, this.OnSelectCollection = t => {
            this.ViewModel.SetSelectCollectionItem(t), this.UpdateCollectionPanelSelectState(), this.UpdateSureBtnEnable()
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
        this.ViewModel = this.OpenParam, await super.OnBeforeStartAsync(), this.PopupCaption = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0)), this.PopupCaption.SetCloseCallBack(this.OnBtnClose), this.PopupCaption.SetHelpBtnActive(!1), this.CollectionListParent = this.GetItem(1), this.CollectionItem = this.GetItem(2);
        const t = [];
        this.ViewModel.CollectionList.forEach(() => {
            t.push(this.elg())
        }), await Promise.all(t), this.CollectionItem.SetUIActive(!1);
        var i = this.GetItem(3),
            i = (this.RefreshButton = new ButtonItem_1.ButtonItem(i), this.RefreshButton.SetFunction(this.OnClickRefreshBuff), 1 === this.ViewModel.CollectionList.length && this.RefreshButton.SetActive(!1), this.GetItem(4)),
            i = (this.ConfirmButton = new ButtonItem_1.ButtonItem(i), this.ConfirmButton.SetFunction(this.OnClickBtnSure), this.CollectionEmpty = this.GetItem(6), this.UpdateCollectionEmptyState(), this.Scg = new MultiTemplateScrollView_1.MultiTemplateScrollView(this.GetMultiTemplateScrollViewComponent(5)), this.Mcg(), new MultiTemplateScrollView_1.MultiTemplateScrollViewRefreshContext(this.ycg));
        i.ScrollToGridIndex = 0, this.Scg.RefreshByData(i), this.$pt = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem)
    }
    OnBeforeShow() {
        this.$pt.PlaySequencePurely("Start"), this.UpdateData(!1)
    }
    OnAfterDestroy() {
        this.ViewModel.OnViewClose()
    }
    Mcg() {
        for (const s of this.ViewModel.GetSortedMotorFightItemTypeList()) {
            var t = new MotorcycleArrowCollectionTypeItem_1.CollectionTypeItemData,
                i = ConfigManager_1.ConfigManager.MotorcycleArrowConfig.GetCollectionTypeConfigById(s),
                i = (t.Data = i, this.ycg.push(t), this.ViewModel.GetMotorFightItemDataListByType(s));
            if (i)
                for (const o of i) {
                    var e = new MotorcycleArrowCollectionGridItem_1.CollectionGridItemData;
                    e.Data = o, e.OnClickCb = this.Bco, this.ycg.push(e)
                }
        }
    }
    async elg() {
        var t = new MotorcycleArrowCollectionItem_1.MotorcycleArrowCollectionItem,
            i = LguiUtil_1.LguiUtil.CopyItem(this.CollectionItem, this.CollectionListParent);
        this.CollectionItemList.push(t), await t.CreateThenShowByActorAsync(i.GetOwner()), t.OnSelectCallback = this.OnSelectCollection
    }
    async SureBuffSelect() {
        await this.ViewModel.RequestCollectionSelect(), this.CloseMeWithCallBack()
    }
    UpdateData(e) {
        const s = this.ViewModel.CollectionList;
        this.ViewModel.SetSelectCollectionItem(), this.CollectionItemList.forEach((t, i) => {
            i = s[i];
            t.SetActive(!!i), i && (t.UpdateData(i, e), t.SetSelect(!1))
        }), this.UpdateSureBtnEnable(), this.UpdateRefreshBtn()
    }
    UpdateSureBtnEnable() {
        var t = !!this.ViewModel.CurSelectCollectionItem || this.ViewModel.CollectionList.length <= 0;
        this.ConfirmButton?.SetEnableClick(t)
    }
    UpdateRefreshBtn() {
        var t = 0 < this.ViewModel.RemainRefreshCount;
        this.RefreshButton?.SetLocalTextNew("PrefabTextItem_1210882995_Text", this.ViewModel.RemainRefreshCount, this.ViewModel.MaxRefreshCount), this.RefreshButton?.SetEnableClick(t)
    }
    UpdateCollectionPanelSelectState() {
        const i = this.ViewModel.CurSelectCollectionItem;
        this.CollectionItemList.forEach(t => {
            t.SetSelect(i === t.CollectionData)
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