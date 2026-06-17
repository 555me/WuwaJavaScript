"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.QuestTreeChapterStartNodeItem = void 0;
const UE = require("ue"),
    TickSystem_1 = require("../../../../../Core/Tick/TickSystem"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    QuestTreeNodeItemFactory_1 = require("./IoC/QuestTreeNodeItemFactory");
class QuestTreeChapterStartNodeItem extends UiPanelBase_1.UiPanelBase {
    constructor(e) {
        super(), this.Pe = e, this.iwd = void 0, this.sKe = TickSystem_1.TickSystem.InvalidId, this.Rom = 0,
            this.J_ = e => {
                var t = this.GetVerticalLayout(4),
                    t = (ModelManager_1.ModelManager.QuestTreeModel.ViewModelChapter.RecordHeightBalanceValue(-
                        1, 0, t?.GetRootComponent()
                        ?.GetHeight() ?? 0), this.GetUiSizeControlByOther(5)),
                    i = this.iwd.GetLayoutItemByIndex(this.iwd.GetDatas()
                        .length - 1);
                i && t.SetAdditionalHeight(this.Rom - i.GetAdditionalHeight())
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UIText],
            [2, UE.UIText],
            [3, UE.UIItem],
            [4, UE.UIVerticalLayout],
            [5, UE.UISizeControlByOther]
        ]
    }
    async OnBeforeStartAsync() {
        await this.nOe()
    }
    OnStart() {
        this.Rom = this.GetUiSizeControlByOther(5)
            .GetAdditionalHeight(), this.iwd = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(4),
            () => QuestTreeNodeItemFactory_1.QuestTreeNodeItemFactory.Instance.CreateLogicalNodeItem(4)), this
            .rwd(), this.sKe = TickSystem_1.TickSystem.Add(this.J_, "QuestTreeChapterStartNodeItem", 0, !0,
                void 0, !0)
            ?.Id ?? TickSystem_1.TickSystem.InvalidId
    }
    OnBeforeDestroy() {
        this.sKe !== TickSystem_1.TickSystem.InvalidId && (TickSystem_1.TickSystem.Remove(this.sKe), this.sKe =
                TickSystem_1.TickSystem.InvalidId), ModelManager_1.ModelManager.QuestTreeModel.ViewModelChapter
            .RemoveHeightBalanceValue(this.Pe.Id)
    }
    async RefreshByData(e) {
        this.Pe = e, this.rwd(), await this.nOe()
    }
    async nOe() {
        var e = this.GetText(1),
            e = (LguiUtil_1.LguiUtil.SetLocalTextNew(e, this.Pe.Config.RegionName), this.GetTexture(0));
        await this.SetTextureAsync(this.Pe.Config.RegionImage, e)
    }
    rwd() {
        var e = this.Pe.GetNoParentNodeGroupList();
        this.iwd.RefreshByData(e), this.GetItem(3)
            .SetUIActive(0 < e.length)
    }
}
exports.QuestTreeChapterStartNodeItem = QuestTreeChapterStartNodeItem;
//# sourceMappingURL=QuestTreeChapterStartNodeItem.js.map
