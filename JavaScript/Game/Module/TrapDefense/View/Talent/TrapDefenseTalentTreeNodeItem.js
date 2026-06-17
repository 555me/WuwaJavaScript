"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TrapDefenseTalentTreeNodeItem = void 0;
const UE = require("ue"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer");
class TrapDefenseTalentTreeNodeItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.Pe = void 0, this.Hea = void 0, this.ofd = !0, this.eTt = () => {
            ModelManager_1.ModelManager.TrapDefenseModel.ViewModelTalentTree.SelectNode(this.Pe, !1)
        }, this.Ghd = e => {
            e === this.Pe ? this.GetExtendToggle(4)
                .SetToggleState(1) : this.GetExtendToggle(4)
                .SetToggleState(0)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIExtendToggle],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UISprite],
            [8, UE.UIItem],
            [9, UE.UIItem],
            [10, UE.UIItem],
            [11, UE.UIItem],
            [12, UE.UIItem]
        ], this.BtnBindInfo = [
            [4, this.eTt]
        ]
    }
    OnStart() {
        ModelManager_1.ModelManager.TrapDefenseModel.ViewModelTalentTree.AddDelegateOnNodeSelect(this.Ghd), this
            .Hea = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem)
    }
    OnBeforeDestroy() {
        ModelManager_1.ModelManager.TrapDefenseModel.ViewModelTalentTree.RemoveDelegateOnNodeSelect(this.Ghd)
    }
    Refresh(e) {
        this.Pe = e, this.GetItem(5)
            .SetUIActive(!e.IsUnlock), this.GetItem(6)
            .SetUIActive(this.Pe.IsUnlock);
        var t = ModelManager_1.ModelManager.TrapDefenseModel.TalentTreeData.CanNodeUnlock(this.Pe),
            s = ModelManager_1.ModelManager.TrapDefenseModel.TalentTreeData.CanNodeAfford(this.Pe),
            t = (this.GetItem(11)
                .SetUIActive(t && s && !e.IsUnlock), this.GetItem(12)
                .SetUIActive(t && s && !e.IsUnlock), this.GetSprite(7)),
            s = (t.SetChangeColor(!e.IsUnlock, t.changeColor), this.SetSpriteByPath(e.Icon, t, !1), e.IsUnlock ?
                "Loop" : "Start1");
        this.Hea.PlayLevelSequenceByName(s), e.IsUnlock && !this.ofd && this.Hea.PlayLevelSequenceByName(
            "Start2"), this.ofd = e.IsUnlock
    }
    GetUpLines() {
        return [this.GetItem(2), this.GetItem(0)]
    }
    GetDownLines() {
        return [this.GetItem(3), this.GetItem(1)]
    }
    GetMidLines() {
        return [this.GetItem(10), this.GetItem(9)]
    }
    GetAllLines() {
        return [this.GetItem(2), this.GetItem(0), this.GetItem(3), this.GetItem(1), this.GetItem(9), this
            .GetItem(10)
        ]
    }
    SetNodeActive(e) {
        this.GetItem(8)
            .SetUIActive(e)
    }
}
exports.TrapDefenseTalentTreeNodeItem = TrapDefenseTalentTreeNodeItem;
//# sourceMappingURL=TrapDefenseTalentTreeNodeItem.js.map
