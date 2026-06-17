"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.HonamiStoryItemCollectItemView = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    SmallItemGrid_1 = require("../../../Common/SmallItemGrid/SmallItemGrid"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../../Util/LguiUtil");
class HonamiStoryItemCollectItemView extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.fGt = void 0, this.eam = void 0, this.OnClickToggleBack = void 0, this
            .CanToggleChange = void 0, this.kqe = () => {
                this.OnClickToggleBack?.(this.GridIndex, this.fGt)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UIItem],
            [2, UE.UIText],
            [3, UE.UIText],
            [4, UE.UISprite]
        ], this.BtnBindInfo = [
            [0, this.kqe]
        ]
    }
    OnStart() {
        this.GetExtendToggle(0)
            .CanExecuteChange.Bind(() => !this.CanToggleChange || this.CanToggleChange(this.GridIndex)), this
            .eam = new SmallItemGrid_1.SmallItemGrid, this.eam.Initialize(this.GetItem(1)
                .GetOwner())
    }
    Refresh(t, i, s) {
        this.fGt = t, this.GetExtendToggle(0)
            .SetEnable(0 === this.fGt.State), this.GetSprite(4)
            .SetUIActive(1 === this.fGt.State);
        var e = {
                Type: 4,
                Data: t,
                ItemConfigId: t.Id
            },
            e = (this.eam.Apply(e), ConfigManager_1.ConfigManager.HonamiStoryConfig.GetHonamiStoryItem(t.Id));
        this.eam.SetIconByPath(e.IconSmall), this.eam.SetQuality(t.Id), this.eam.SetLockBlackVisible(0 === t
            .State), 0 !== this.fGt.State ? (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), this.fGt
            .Name), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3), this.fGt.Desc)) : (this.GetText(2)
            .SetText("???"), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3), this.fGt.GetConfig.Access)
            )
    }
    OnSelected(t) {
        this.GetExtendToggle(0)
            .SetToggleState(1, !1)
    }
    OnDeselected(t) {
        this.GetExtendToggle(0)
            .SetToggleState(0, !1)
    }
}
exports.HonamiStoryItemCollectItemView = HonamiStoryItemCollectItemView;
//# sourceMappingURL=HonamiStoryItemCollectItem.js.map
