"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoguelikeTalentTreeNodeItem = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer");
class RoguelikeTalentTreeNodeItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.Pe = void 0, this.$pt = void 0, this.ofd = !0, this.A2C = e => {
            this.Pe && this.Refresh(this.Pe)
        }, this.eTt = e => {
            this.Pe && ModelManager_1.ModelManager.RoguelikeModel.GetTalentTreeViewModel()
                .OnClickNode?.(1 === e, this.Pe)
        }, this.EUt = (e, t) => {
            this.GetExtendToggle(4)
                .SetToggleState(e ? 1 : 0, t)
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
            [12, UE.UIItem],
            [13, UE.UITexture]
        ], this.BtnBindInfo = [
            [4, this.eTt]
        ]
    }
    OnStart() {
        this.$pt = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this.GetItem(2)
            .SetUIActive(!0), this.GetItem(0)
            .SetUIActive(!1), this.GetItem(3)
            .SetUIActive(!0), this.GetItem(1)
            .SetUIActive(!1), this.GetItem(10)
            .SetUIActive(!0), this.GetItem(9)
            .SetUIActive(!1)
    }
    OnBeforeShow() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RoguelikeTalentLevelUp, this.A2C)
    }
    OnBeforeHide() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RoguelikeTalentLevelUp, this.A2C)
    }
    OnBeforeDestroy() {
        this.Pe && (this.Pe.SetNodeToggleState = void 0)
    }
    Refresh(e) {
        this.Pe = e, this.Pe.SetNodeToggleState = this.EUt;
        var t = -1 === e.State,
            i = 0 === e.State,
            s = 1 === e.State,
            h = e.CanAfford(),
            t = (this.D2C(t), this.GetItem(11)
                .SetUIActive(i && h), this.GetItem(12)
                .SetUIActive(i && h), e.DescConfig.TalentIcon),
            i = t.includes("Atlas"),
            h = this.GetTexture(13),
            e = (h.SetUIActive(!i), this.GetSprite(7)),
            i = (e.SetUIActive(i), i ? (e.SetChangeColor(!s, e.changeColor), this.SetSpriteByPath(t, e, !1)) : (
                h.SetChangeColor(!s, h.changeColor), this.SetTextureByPath(t, h)), s ? "Loop" : "Start1");
        this.$pt.PlayLevelSequenceByName(i), s && !this.ofd && this.$pt.PlayLevelSequenceByName("Start2"), this
            .ofd = s
    }
    D2C(e) {
        this.GetItem(5)
            .SetUIActive(e), this.GetItem(6)
            .SetUIActive(!e)
    }
    GetUpLine() {
        return this.GetItem(2)
    }
    GetDownLine() {
        return this.GetItem(3)
    }
    GetMidLine() {
        return this.GetItem(10)
    }
    GetAllLines() {
        return [this.GetItem(2), this.GetItem(3), this.GetItem(10)]
    }
    SetNodeActive(e) {
        this.GetItem(8)
            .SetUIActive(e)
    }
}
exports.RoguelikeTalentTreeNodeItem = RoguelikeTalentTreeNodeItem;
//# sourceMappingURL=RoguelikeTalentTreeNodeItem.js.map
