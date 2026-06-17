"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TrapDefenseLevelTabPanel = void 0;
const UE = require("ue"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    GenericScrollViewNew_1 = require("../../../Util/ScrollView/GenericScrollViewNew"),
    TrapDefenseDifficultyChangePanel_1 = require("./TrapDefenseDifficultyChangePanel"),
    TrapDefenseLevelItem_1 = require("./TrapDefenseLevelItem");
class TrapDefenseLevelTabPanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.ModeData = void 0, this.PanelDifficultyChange = void 0, this.ScrollLevel =
            void 0, this.OnSelectLevelCallback = void 0, this.CurSelectLevel = void 0, this.IsInstance = !1,
            this.OnClickBtnBdSum = () => {
                ModelManager_1.ModelManager.TrapDefenseModel?.OpenViewBdSum(this.IsInstance, 0)
            }, this.CreateItemLevel = () => {
                var e = new TrapDefenseLevelItem_1.TrapDefenseLevelItem;
                return e.OnSelectLevelCallBack = this.SelectLevelItem, e
            }, this.SelectLevelItem = e => {
                e = e.ItemData;
                this.CurSelectLevel = e, this.OnSelectLevelCallback?.(e)
            }
    }
    async Init(e) {
        await this.CreateThenShowByActorAsync(e.GetOwner())
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIScrollViewWithScrollbarComponent],
            [2, UE.UIItem],
            [3, UE.UIButtonComponent],
            [4, UE.UIText],
            [5, UE.UIArtText]
        ], this.BtnBindInfo = [
            [3, this.OnClickBtnBdSum]
        ]
    }
    async OnBeforeStartAsync() {
        await super.OnBeforeStartAsync();
        var e = this.GetItem(0),
            e = (this.PanelDifficultyChange = new TrapDefenseDifficultyChangePanel_1
                .TrapDefenseDifficultyChangePanel, await this.PanelDifficultyChange.Init(e), this
                .GetScrollViewWithScrollbar(1)),
            i = this.GetItem(2)
            .GetOwner();
        this.ScrollLevel = new GenericScrollViewNew_1.GenericScrollViewNew(e, this.CreateItemLevel, i, !0)
    }
    InitSelectLevel(e) {
        this.CurSelectLevel = e
    }
    UpdateLevelDataList(e) {
        const i = this.bJc(e);
        this.CurSelectLevel = e[i], this.ScrollLevel.SelectGridProxy(-1), this.ScrollLevel.RefreshByData(e,
        () => {
                this.ScrollLevel.SelectGridProxy(i);
                var e = this.ScrollLevel.GetItemByIndex(i);
                e && this.ScrollLevel.ScrollTo(e)
            }, !0)
    }
    bJc(e) {
        var i = e.findIndex(e => e.Id === this.CurSelectLevel?.Id);
        return 0 <= i ? i : (i = e.findIndex(e => !e.IsUnlock)) < 0 ? e.length - 1 : 0 === i ? 0 : i - 1
    }
    UpdateBdSumProgress() {
        var e = ModelManager_1.ModelManager.TrapDefenseModel.RougeModeData,
            i = this.GetArtText(5),
            t = e.GetUnlockBdBuffSum(),
            e = e.BdBuffDataList.length;
        i.SetText(t + "/" + e)
    }
}
exports.TrapDefenseLevelTabPanel = TrapDefenseLevelTabPanel;
//# sourceMappingURL=TrapDefenseLevelTabPanel.js.map
