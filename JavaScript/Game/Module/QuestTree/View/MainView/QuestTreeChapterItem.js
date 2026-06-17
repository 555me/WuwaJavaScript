"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.QuestTreeChapterItem = void 0;
const UE = require("ue"),
    Info_1 = require("../../../../../Core/Common/Info"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer"),
    LguiUtil_1 = require("../../../Util/LguiUtil");
class QuestTreeChapterItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.Pe = void 0, this.sZr = !1, this.Hea = void 0, this.swd = () => {
            this.GetExtendToggle(3)
                .SetToggleState(0), this.Pe.IsUnlock ? (ControllerHolder_1.ControllerHolder
                    .QuestTreeController.OpenChapterView(this.Pe.Id), ModelManager_1.ModelManager
                    .QuestTreeModel.ViewModelMain.SetShouldLocateToDefaultNode(!1)) : ControllerHolder_1
                .ControllerHolder.ScrollingTipsController.ShowTipsByTextId("QuestTree_ChapterIsLocked")
        }, this.t3d = (e, t) => {
            var i;
            e === this.Pe && (i = this.GetExtendToggle(3)
                    .GetRootComponent(), ModelManager_1.ModelManager.QuestTreeModel.ViewModelMain
                    .LocatingHelper?.LocateToNode(i, t), e?.IsTracking && this.Hea.PlayLevelSequenceByName(
                        "Jumpy"), Info_1.Info.IsInGamepad()) && ControllerHolder_1.ControllerHolder
                .UiNavigationNewController.SetNavigationFocusForView(i, !0)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UIText],
            [2, UE.UIText],
            [3, UE.UIExtendToggle],
            [4, UE.UITexture],
            [5, UE.UIItem],
            [6, UE.UISprite],
            [7, UE.UIText],
            [8, UE.UITexture],
            [9, UE.UIItem],
            [10, UE.UIItem],
            [11, UE.UIItem],
            [12, UE.UIItem]
        ], this.BtnBindInfo = [
            [3, this.swd]
        ]
    }
    OnStart() {
        this.Hea = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), ModelManager_1.ModelManager
            .QuestTreeModel.ViewModelMain.AddOnLocatingNode(this.t3d)
    }
    OnBeforeDestroy() {
        ModelManager_1.ModelManager.QuestTreeModel.ViewModelMain.RemoveOnLocatingNode(this.t3d)
    }
    async LoadOrRefresh(e, t) {
        this.Pe = e, this.sZr || (await this.CreateThenShowByResourceIdAsync("UiItem_TaskTreeMain", t), this
            .sZr = !0), this.nOe(), await this.zMd()
    }
    async zMd() {
        var e, t, i, s;
        this.Pe && (e = this.GetTexture(0), t = this.GetTexture(4), i = this.GetTexture(8), s = [], this.Pe
            .Config.RegionImage && s.push(this.SetTextureAsync(this.Pe.Config.RegionImage, e)), s.push(this
                .SetTextureAsync(this.Pe.Image, t), this.SetTextureAsync(this.Pe.Config.RomanNumberImage, i)
                ), await Promise.all(s))
    }
    nOe() {
        var e, t;
        this.Pe && (this.Pe.IsUnlock ? LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), this.Pe.Config
                .RegionName) : this.GetText(1)
            .SetText("???"), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(7), this.Pe.IsUnlock ? this.Pe
                .Config.Name : "QuestTree_Hide"), [e, t] = this.Pe.Progress, this.GetText(2)
            .SetText(`<color=#ffffff>${e}</color>/` + t), this.Pe.IsUnlock || this.GetText(2)
            .SetText("<color=#ffffff>0</color>/??"), this.GetItem(10)
            .SetUIActive(!1), this.GetItem(12)
            .SetUIActive(this.Pe.IsTracking), this.GetItem(11)
            .SetUIActive(this.Pe.IsUnlock && !this.Pe.IsTracking), this.GetItem(9)
            .SetUIActive(!this.Pe.IsUnlock), this.GetSprite(6)
            .SetUIActive(this.Pe.IsUnlock), this.GetItem(5)
            .SetUIActive(this.Pe.HasAvailableQuest))
    }
}
exports.QuestTreeChapterItem = QuestTreeChapterItem;
//# sourceMappingURL=QuestTreeChapterItem.js.map
