"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SurvivorsItemTabItem = exports.SurvivorsItemTabView = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiAsyncTask_1 = require("../../../../Ui/Base/UiAsyncTask"),
    LoopScrollMediumItemGrid_1 = require("../../../Common/MediumItemGrid/LoopScrollMediumItemGrid"),
    SurvivorsRogueCardBase_1 = require("../../Card/SurvivorsRogueCardBase"),
    SurvivorsRogueCardDataFactory_1 = require("../../Card/SurvivorsRogueCardDataFactory"),
    SurvivorsTabViewBase_1 = require("./SurvivorsTabViewBase");
class SurvivorsItemTabView extends SurvivorsTabViewBase_1.SurvivorsTabViewBase {
    constructor() {
        super(...arguments), this.Xqd = void 0
    }
    get ItemType() {
        return 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UILoopScrollViewComponent],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem]
        ], this.BtnBindInfo = []
    }
    async InitSubComponents() {
        this.Xqd = new SurvivorsRogueCardBase_1.SurvivorsRogueCardBase, await this.Xqd
            .CreateThenShowByActorAsync(this.GetItem(4)
                .GetOwner())
    }
    OnBeforeDestroy() {
        this.Xqd?.Destroy(), this.Xqd = void 0
    }
    GetLoopItemIndex() {
        return 3
    }
    GetLoopScrollComponentIndex() {
        return 1
    }
    CreateLoopItem() {
        var e = new SurvivorsItemTabItem;
        return e.BindOnCanExecuteChange(this.OnCanClickItem), e.OnClickCallBack = this.OnItemClick, e
    }
    GenerateItemUiDataList() {
        var e = ModelManager_1.ModelManager.SurvivorsRogueModel.ActivityData.ActId,
            r = [];
        for (const i of ConfigManager_1.ConfigManager.SurvivorsRogueConfig.GetAllSurvivorsItemByActId(e)) {
            var t = SurvivorsRogueCardDataFactory_1.SurvivorsRogueCardDataFactory.CreateGeneralItem(i.Id);
            if (!t) return [];
            t.LockState = ModelManager_1.ModelManager.SurvivorsRogueModel.GetItemIsLock(this.ItemType, i.Id), t
                .IsNew = ModelManager_1.ModelManager.SurvivorsRogueModel.GetItemIsNew(this.ItemType, i.Id), t
                .LockState && (t.TitleId = "Text_Unknown_Text", t.DescId = "SurvivorsItem_Lock_Desc"), r.push(t)
        }
        return this.OMm(r), r
    }
    OnSelectItem(e, r = !0) {
        var t = new UiAsyncTask_1.UiAsyncTask("SurvivorsRogueCardBase.Apply", async () => {
            await this.Xqd?.Apply(e)
        });
        this.RunAsyncTask(t), r && (this.UiViewSequence?.StopSequenceByKey("Switch"), this.UiViewSequence
            ?.PlaySequence("Switch"))
    }
    OMm(e) {
        e && e.sort((e, r) => e.LockState !== r.LockState ? e.LockState ? 1 : -1 : e.QualityId !== r.QualityId ?
            r.QualityId - e.QualityId : e.Id - r.Id)
    }
}
exports.SurvivorsItemTabView = SurvivorsItemTabView;
class SurvivorsItemTabItem extends LoopScrollMediumItemGrid_1.LoopScrollMediumItemGrid {
    constructor() {
        super(...arguments), this.OnClickCallBack = void 0
    }
    OnRefresh(e, r, t) {
        e = {
            Type: 4,
            Data: e,
            QualityId: e.QualityId,
            IconPath: ConfigManager_1.ConfigManager.SurvivorsRogueConfig.GetSurvivorsItem(e.Id)
                .Icon,
            IsNewVisible: !e.LockState && e.IsNew,
            BottomTextId: e.TitleId,
            IsProhibit: e.LockState
        };
        this.Apply(e), this.SetSelected(r, !0)
    }
    OnSelected(e) {
        this.SetSelected(!0, !0), e && this.OnExtendToggleStateChanged(this.GetItemGridExtendToggle()
            .ToggleState)
    }
    OnDeselected(e) {
        this.SetSelected(!1, !0)
    }
    OnExtendToggleStateChanged(e) {
        this.OnClickCallBack?.(this.Data, this)
    }
}
exports.SurvivorsItemTabItem = SurvivorsItemTabItem;
//# sourceMappingURL=SurvivorsItemTabView.js.map
