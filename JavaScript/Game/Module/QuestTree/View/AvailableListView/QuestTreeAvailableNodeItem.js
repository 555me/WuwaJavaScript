"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.QuestTreeAvailableNodeItem = void 0;
const UE = require("ue"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../../Util/LguiUtil");
class QuestTreeAvailableNodeItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Pe = void 0, this.zNd = () => {
            UiManager_1.UiManager.IsViewOpen("QuestTreeChapterView") ? ModelManager_1.ModelManager
                .QuestTreeModel.ViewModelChapter.SelectData(this.Pe) : ControllerHolder_1.ControllerHolder
                .QuestTreeController.OpenChapterView(this.Pe.ChapterId, this.Pe.Id), ControllerHolder_1
                .ControllerHolder.QuestTreeController.OpenNodeDetailView(this.Pe), UiManager_1.UiManager
                .CloseView("QuestTreeAvailableListView")
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UISprite],
            [2, UE.UIText],
            [3, UE.UIButtonComponent],
            [4, UE.UIButtonComponent],
            [5, UE.UISprite],
            [6, UE.UIText],
            [7, UE.UISprite],
            [8, UE.UIItem]
        ], this.BtnBindInfo = [
            [3, this.zNd]
        ]
    }
    Refresh(e, r, t) {
        this.Pe = e, this.SetSpriteByPath(e.TypeIconPath, this.GetSprite(7), !1), LguiUtil_1.LguiUtil
            .SetLocalTextNew(this.GetText(2), e.Config.Name), this.GetSprite(0)
            .SetUIActive(2 === e.Type), this.GetSprite(1)
            .SetUIActive(9 === e.Type), this.GetItem(8)
            .SetUIActive(e.HasNewTag()), this.GetSprite(5)
            .SetUIActive(!1), this.GetText(6)
            .SetUIActive(!1), this.GetButton(3)
            .GetRootComponent()
            .SetUIActive(!0), e.RemoveNewTag()
    }
}
exports.QuestTreeAvailableNodeItem = QuestTreeAvailableNodeItem;
//# sourceMappingURL=QuestTreeAvailableNodeItem.js.map
