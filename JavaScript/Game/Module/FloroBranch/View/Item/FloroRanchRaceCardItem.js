"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FloroRanchRaceCardItem = void 0;
const UE = require("ue"),
    LocalStorage_1 = require("../../../../Common/LocalStorage"),
    LocalStorageDefine_1 = require("../../../../Common/LocalStorageDefine"),
    LevelGeneralCommons_1 = require("../../../../LevelGamePlay/LevelGeneralCommons"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    ScrollingTipsController_1 = require("../../../ScrollingTips/ScrollingTipsController"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../../Util/LguiUtil");
class FloroRanchRaceCardItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.oIu = void 0, this.ActivityDataType = 0, this.IsFixedRace = void 0, this
            .OnToggleCallBack = void 0, this.kqe = () => {
                var e, t = ModelManager_1.ModelManager.FloroRanchModel.GetActivityData(this.ActivityDataType);
                0 === this.ActivityDataType && (e = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1
                        .ELocalStoragePlayerKey.FloroRanchRaceRedDot) ?? new Set, t.IsRaceUnlocked(this.oIu
                        .Id)) && !e.has(this.oIu.Id) && (e.add(this.oIu.Id), LocalStorage_1.LocalStorage
                        .SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.FloroRanchRaceRedDot, e)), this
                    .GetItem(8)
                    .SetUIActive(!1), this.IsFixedRace?.(this.oIu.Id) ? (ScrollingTipsController_1
                        .ScrollingTipsController.ShowTipsByTextId("FarmCannotBeModified"), this.SetToggleState(!
                            0)) : t.IsRaceUnlocked(this.oIu.Id) ? this.OnToggleCallBack && this
                    .OnToggleCallBack(this.oIu.Id) : this.SetToggleState(!1)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UITexture],
            [4, UE.UIText],
            [5, UE.UIText],
            [6, UE.UIItem],
            [7, UE.UIText],
            [8, UE.UIItem],
            [9, UE.UIExtendToggle],
            [10, UE.UIItem]
        ], this.BtnBindInfo = [
            [9, this.kqe]
        ]
    }
    Refresh(e, t, i) {
        this.oIu = e, this.SetTextureByPath(e.Icon, this.GetTexture(3)), LguiUtil_1.LguiUtil.SetLocalTextNew(
                this.GetText(4), e.GetRaceName()), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(5), e
                .GetDesc()), this.GetText(5)
            .bBestFit = !1;
        var r = ModelManager_1.ModelManager.FloroRanchModel.GetActivityData(this.ActivityDataType),
            o = this.IsFixedRace(e.Id),
            s = !r.IsRaceUnlocked(e.Id);
        this.GetItem(1)
            .SetUIActive(o), this.GetItem(6)
            .SetUIActive(!o && s), this.GetItem(10)
            .SetUIActive(!1), o && this.SetToggleState(!0), this.GetItem(8)
            .SetUIActive(!1), s ? (o = LevelGeneralCommons_1.LevelGeneralCommons.GetConditionGroupHintText(r
                .GetRaceConditionId(e.Id)), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(7), o)) : 0 !==
            this.ActivityDataType || (LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1
                .ELocalStoragePlayerKey.FloroRanchRaceRedDot) ?? new Set)
            .has(e.Id) || this.GetItem(8)
            .SetUIActive(!0)
    }
    GetKey(e, t) {
        return e.Id
    }
    SetToggleState(e) {
        e = e ? 1 : 0;
        this.GetExtendToggle(9)
            .SetToggleState(e)
    }
    SetEquippedPanelVisible(e) {
        this.GetItem(10)
            ?.SetUIActive(e)
    }
}
exports.FloroRanchRaceCardItem = FloroRanchRaceCardItem;
//# sourceMappingURL=FloroRanchRaceCardItem.js.map
