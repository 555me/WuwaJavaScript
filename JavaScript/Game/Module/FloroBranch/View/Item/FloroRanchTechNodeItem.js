"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FloroRanchTechNodeItem = void 0;
const UE = require("ue"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    LguiUtil_1 = require("../../../Util/LguiUtil");
class FloroRanchTechNodeItem extends UiPanelBase_1.UiPanelBase {
    constructor(i, t, s) {
        super(), this.Data = void 0, this.PreItem = void 0, this.LineComponentList = [], this.GridPanelItem =
            void 0, this.OnClickCallback = i => {}, this.N8e = () => {
                this.OnClickCallback && this.OnClickCallback(this)
            }, this.Data = t, this.PreItem = i, this.GridPanelItem = s
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [8, UE.UISprite],
            [9, UE.UISprite],
            [6, UE.UISprite],
            [7, UE.UISprite],
            [10, UE.UIExtendToggle],
            [11, UE.UISprite]
        ], this.BtnBindInfo = [
            [10, this.N8e]
        ]
    }
    OnStart() {
        this.GetExtendToggle(10)
            .bLockStateOnSelect = !0
    }
    Refresh(i) {
        this.Data = i ?? this.Data;
        var t = ModelManager_1.ModelManager.FloroRanchModel.GetActivityData(),
            e = this.Data.PreNode;
        for (let s = 0; s < e.length; s++) {
            var h = t.GetFloroRanchTechnologyData(e[s])
                .Row - this.Data.Row,
                h = this.GetPrePosItem(h);
            void 0 === this.LineComponentList[s] ? LguiUtil_1.LguiUtil.LoadPrefabByResourceIdAsync(
                    "UiItem_PastureSkillLine", h)
                .then(i => {
                    const t = new FloroRanchTechLine;
                    t.CreateThenShowByActorAsync(i)
                        .then(() => {
                            t.Refresh(this.Data.IsUnLock)
                        }), this.LineComponentList[s] = t
                }) : this.LineComponentList[s].Refresh(this.Data.IsUnLock)
        }
        var i = t.GetTechnologyCoinNum() >= this.Data.Cost,
            s = t.IsPreNodeAllUnlock(this.Data),
            i = (this.SetSpriteByPath(this.Data.Icon, this.GetSprite(8), !1), this.SetSpriteByPath(this.Data
                    .Icon, this.GetSprite(11), !1), this.GetSprite(11)
                .SetUIActive(!this.Data.IsUnLock), this.GetSprite(8)
                .SetUIActive(this.Data.IsUnLock), this.GetSprite(6)
                .SetUIActive(!this.Data.IsUnLock), this.GetSprite(7)
                .SetUIActive(this.Data.IsUnLock), this.GetSprite(9)
                .SetUIActive(!this.Data.IsUnLock && i && s), t.GetNextCanUnlockTechId());
        i === this.Data.Id && (s = UiManager_1.UiManager.GetViewByName("FloroRanchTechnologyView"))
            .IsShowOrShowing && s.TrySelectTechNode(this)
    }
    GetPrePosItem(i) {
        return 0 < i ? this.GetItem(2) : i < 0 ? this.GetItem(0) : this.GetItem(1)
    }
    SetToggleState(i) {
        this.GetExtendToggle(10)
            .SetToggleState(i, !1)
    }
}
exports.FloroRanchTechNodeItem = FloroRanchTechNodeItem;
class FloroRanchTechLine extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite]
        ]
    }
    Refresh(i) {
        var t = this.GetSprite(0);
        t.SetChangeColor(!i, t.changeColor)
    }
}
//# sourceMappingURL=FloroRanchTechNodeItem.js.map
