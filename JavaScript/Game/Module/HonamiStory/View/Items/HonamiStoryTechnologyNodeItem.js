"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.HonamiStoryTechnologyNodeItem = void 0;
const UE = require("ue"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer");
class HonamiStoryTechnologyNodeItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.cVd = void 0, this.Hea = void 0, this.OnClickToggleBack = void 0, this.kqe =
        () => {
            this.OnClickToggleBack?.(this, this.cVd, this.GetExtendToggle(0))
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UISprite],
            [2, UE.UITexture],
            [3, UE.UISprite],
            [4, UE.UITexture],
            [5, UE.UIItem],
            [6, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.kqe]
        ]
    }
    async OnBeforeStartAsync() {
        this.Hea = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem)
    }
    GetNodeDataConfig() {
        return this.cVd.GetConfig
    }
    async RefreshNodeAsyncByData(e) {
        this.cVd = e;
        var e = this.cVd.GetNodeStatus,
            t = ModelManager_1.ModelManager.HonamiStoryModel.CheckNodeCanActiveAndIsEnough(this.cVd),
            s = [this.SetTextureAsync(this.cVd.GetConfig.Icon, this.GetTexture(2)), this.SetTextureAsync(this
                .cVd.GetConfig.GreyIcon, this.GetTexture(4))];
        await Promise.all(s), this.GetTexture(2)
            .SetUIActive(2 === e), this.GetSprite(1)
            .SetUIActive(2 === e), this.GetTexture(4)
            .SetUIActive(2 !== e), this.GetSprite(3)
            .SetUIActive(2 !== e), this.GetItem(5)
            .SetUIActive(0 === e), this.GetItem(6)
            .SetUIActive(t)
    }
    async RefreshNodeAsync() {
        await this.RefreshNodeAsyncByData(this.cVd)
    }
    SelectNode() {
        this.GetExtendToggle(0)
            .SetToggleState(1, !1), this.OnClickToggleBack?.(this, this.cVd, this.GetExtendToggle(0))
    }
    UnSelectNode() {
        this.GetExtendToggle(0)
            .SetToggleState(0, !1)
    }
    PlayActivateAnim() {
        this.Hea?.StopSequenceByKey("Activate"), this.Hea?.PlayLevelSequenceByName("Activate")
    }
    get ToggleItem() {
        return this.GetExtendToggle(0)
    }
    OnBeforeDestroy() {
        this.Hea?.Clear(), this.Hea = void 0
    }
}
exports.HonamiStoryTechnologyNodeItem = HonamiStoryTechnologyNodeItem;
//# sourceMappingURL=HonamiStoryTechnologyNodeItem.js.map
