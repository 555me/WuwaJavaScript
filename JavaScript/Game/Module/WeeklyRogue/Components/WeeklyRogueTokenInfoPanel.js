"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WeeklyRogueTokenInfoPanel = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase"),
    GenericLayout_1 = require("../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    WeeklyRogueArtifactGrid_1 = require("./WeeklyRogueArtifactGrid"),
    WeeklyRogueArtifactItem_1 = require("./WeeklyRogueArtifactItem"),
    WeeklyRogueTokenGrid_1 = require("./WeeklyRogueTokenGrid"),
    WeeklyRogueTokenItem_1 = require("./WeeklyRogueTokenItem");
class WeeklyRogueTokenInfoPanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.CoreTokenLayout = void 0, this.ArtifactGrid = void 0, this.TokenLayout =
            void 0, this.TokenItem = void 0, this.ArtifactItem = void 0, this.SelectOnTokenId = -1, this.eV_ = (
                e, i) => {
                i && this.z9u(e)
            }, this.gke = (e, i, t) => 0 < e, this.tV_ = () => {
                var e = new WeeklyRogueTokenGrid_1.WeeklyRogueTokenInfoGrid;
                return e.BindOnCanExecuteChange(this.gke), e.OnSelectedChange = this.eV_, e
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIText],
            [2, UE.UIHorizontalLayout],
            [3, UE.UIItem],
            [4, UE.UIGridLayout],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        var e = [];
        this.ArtifactGrid = new WeeklyRogueArtifactGrid_1.WeeklyRogueArtifactGrid, this.ArtifactGrid
            .OnSelectedChange = this.eV_, e.push(this.ArtifactGrid.CreateThenShowByActorAsync(this.GetItem(0)
                .GetOwner())), this.CoreTokenLayout = new GenericLayout_1.GenericLayout(this
                .GetHorizontalLayout(2), this.tV_), this.TokenLayout = new GenericLayout_1.GenericLayout(this
                .GetGridLayout(4), this.tV_), this.TokenItem = new WeeklyRogueTokenItem_1.WeeklyRogueTokenItem,
            e.push(this.TokenItem.CreateByActorAsync(this.GetItem(7)
                .GetOwner())), this.ArtifactItem = new WeeklyRogueArtifactItem_1.WeeklyRogueArtifactItem, e
            .push(this.ArtifactItem.CreateByActorAsync(this.GetItem(8)
                .GetOwner())), await Promise.all(e), this.ArtifactItem.SetInteractive(!1), this.TokenItem
            .SetInteractive(!1)
    }
    OnStart() {
        this.J9u(), this.Z9u(), this.tst(), this.ArtifactGrid?.OnSelected(!0)
    }
    z9u(e) {
        if (0 < this.SelectOnTokenId) {
            const i = ConfigManager_1.ConfigManager.WeeklyRogueConfig.GetRogueWeeklyBuffPool(this
                .SelectOnTokenId);
            if (!i) return;
            switch (i.BuffType) {
                case 1:
                    this.ArtifactGrid?.OnDeselected(!1);
                    break;
                case 2:
                    this.CoreTokenLayout?.GetLayoutItemByKey(this.SelectOnTokenId)
                        ?.OnDeselected(!1);
                    break;
                default:
                    this.TokenLayout?.GetLayoutItemByKey(this.SelectOnTokenId)
                        ?.OnDeselected(!1)
            }
        }
        const i = ConfigManager_1.ConfigManager.WeeklyRogueConfig.GetRogueWeeklyBuffPool(e);
        i && ((1 === i.BuffType ? (this.TokenItem?.SetActive(!1), this.ArtifactItem?.UpdateByConfigId(e), this
                .ArtifactItem) : (this.ArtifactItem?.SetActive(!1), this.TokenItem?.UpdateByConfigId(e),
                this.TokenItem))
            ?.SetActive(!0), this.SelectOnTokenId = e)
    }
    J9u() {
        var e = ModelManager_1.ModelManager.WeeklyRogueModel.GetArtifactBuffId();
        this.ArtifactGrid?.Refresh(e, !0, 0)
    }
    Z9u() {
        var e = ModelManager_1.ModelManager.WeeklyRogueModel.GetArtifactBuffId(),
            i = ModelManager_1.ModelManager.WeeklyRogueModel.GetCoreTokenIdListByArtifactId(e),
            t = ModelManager_1.ModelManager.WeeklyRogueModel.GetBuffIdListByType(2),
            r = [];
        for (let e = 0; e < i.length; e++) e < t.length ? r.push(t[e]) : r.push(0);
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), "WeRogueOverviewCoreBuff", t.length, i.length),
            this.CoreTokenLayout?.RefreshByData(r)
    }
    tst() {
        var e = ModelManager_1.ModelManager.WeeklyRogueModel.GetBuffIdListByType(3),
            i = ModelManager_1.ModelManager.WeeklyRogueModel.GetBuffIdListByType(4);
        e.push(...i), this.TokenLayout?.SetActive(0 < e.length), 0 < e.length && this.TokenLayout
            ?.RefreshByData(e), this.GetItem(6)
            .SetUIActive(0 === e.length)
    }
}
exports.WeeklyRogueTokenInfoPanel = WeeklyRogueTokenInfoPanel;
//# sourceMappingURL=WeeklyRogueTokenInfoPanel.js.map
