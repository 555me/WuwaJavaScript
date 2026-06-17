"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SpringManorPhantomExhibitIconItem = exports.SpringManorPhantomExhibitGrid = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    LoopScrollSmallItemGrid_1 = require("../../../../../Common/SmallItemGrid/LoopScrollSmallItemGrid"),
    GridProxyAbstract_1 = require("../../../../../Util/Grid/GridProxyAbstract");
class SpringManorPhantomExhibitGrid extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.ppt = void 0, this.CanToggleChange = void 0, this.OnToggleClick = void 0, this
            .Pe = void 0, this.Bke = () => {
                this.Pe && this.OnToggleClick?.(this.Pe.PhantomId, this.GridIndex)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UIItem],
            [2, UE.UIText],
            [3, UE.UIItem],
            [5, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.Bke]
        ]
    }
    OnStart() {
        this.GetExtendToggle(0)
            ?.CanExecuteChange.Bind(() => !this.CanToggleChange || this.CanToggleChange(this.GridIndex)), this
            .ppt = new SpringManorPhantomExhibitIconItem, this.ppt.CreateThenShowByActor(this.GetItem(1)
                .GetOwner()), this.ppt.SetToggleInteractive(!1), this.GetItem(3)
            ?.SetUIActive(!1)
    }
    Refresh(t, i, e) {
        this.Pe = t, this.ppt.Refresh(t);
        var i = i ? 1 : 0,
            r = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetPhantomItemById(t.PhantomId)
            .MonsterName ?? "";
        this.GetText(2)
            ?.ShowTextNew(r), this.GetExtendToggle(0)
            ?.SetToggleStateForce(i), this.GetItem(5)
            ?.SetUIActive(t.IsSelected)
    }
    OnSelected(t) {
        this.GetExtendToggle(0)
            .SetToggleState(1)
    }
    OnDeselected(t) {
        this.GetExtendToggle(0)
            ?.SetToggleState(0)
    }
}
exports.SpringManorPhantomExhibitGrid = SpringManorPhantomExhibitGrid;
class SpringManorPhantomExhibitIconItem extends LoopScrollSmallItemGrid_1.LoopScrollSmallItemGrid {
    constructor() {
        super(...arguments), this.spt = 0
    }
    OnExtendToggleStateChanged(t) {
        this.SetSelected(!1, !1)
    }
    OnRefresh(t, i, e) {
        this.Refresh(t)
    }
    Refresh(t) {
        this.spt = t.PhantomId;
        var i = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetPhantomItemById(this.spt);
        i && ConfigManager_1.ConfigManager.CalabashConfig.GetCalabashDevelopRewardByMonsterId(i.MonsterId) && (
            i = {
                Data: t,
                Type: 3,
                ItemConfigId: t.PhantomId,
                IsQualityHidden: !0
            }, this.Apply(i))
    }
}
exports.SpringManorPhantomExhibitIconItem = SpringManorPhantomExhibitIconItem;
//# sourceMappingURL=SpringManorPhantomExhibitGrid.js.map
