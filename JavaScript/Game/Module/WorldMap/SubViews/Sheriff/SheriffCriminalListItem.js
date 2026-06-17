"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SheriffCriminalListItem = void 0;
const UE = require("ue"),
    LevelGeneralCommons_1 = require("../../../../LevelGamePlay/LevelGeneralCommons"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../../Util/LguiUtil");
class SheriffCriminalListItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Pe = void 0, this.ClickCallBack = void 0, this.$I0 = () => {
            this.Pe && this.ClickCallBack?.(this.Pe)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIText],
            [2, UE.UIText],
            [3, UE.UISprite],
            [4, UE.UIText],
            [5, UE.UIText],
            [6, UE.UIText],
            [7, UE.UIItem],
            [8, UE.UIText],
            [9, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.$I0]
        ]
    }
    Refresh(i, e, t) {
        this.Pe = i;
        var r, s, n, a, h, o = ModelManager_1.ModelManager.SheriffModel.GetAnomalyInfo(i.AnomalyId);
        o && (r = ConfigManager_1.ConfigManager.SheriffConfig?.GetAnomalyConfigById(i.AnomalyId), s =
            ConfigManager_1.ConfigManager.SheriffConfig?.GetCriminalConfigById(i.CriminalId), i =
            ConfigManager_1.ConfigManager.SheriffConfig?.GetIdentityConfigById(i.Identity)) && s && r && (
            a = 4 <= (n = o.State), h = 5 === n, LguiUtil_1.LguiUtil.TrySetLocalTextNew(this.GetText(1),
                2 <= n ? r.Name : "Sheriff_Unknow_1"), this.Nqe(o, n, h), this.pI0(a, i, s), 0 === n ? (this
                .GetItem(7)
                ?.SetUIActive(!0), LguiUtil_1.LguiUtil.TrySetLocalTextNew(this.GetText(8),
                    LevelGeneralCommons_1.LevelGeneralCommons.GetConditionGroupHintText(r
                        .UnlockConditionGroupId))) : this.GetItem(7)
            ?.SetUIActive(!1), this.GetItem(9)
            ?.SetUIActive(h))
    }
    Nqe(i, e, t) {
        2 === e ? LguiUtil_1.LguiUtil.TrySetLocalTextNew(this.GetText(2), "FunctionMap_Content_14") : 3 <= e &&
            !t ? (this.GetText(2)
                ?.SetUIActive(!0), this.GetText(2)
                ?.SetText(i.Progress + "%")) : this.GetText(2)
            ?.SetUIActive(!1)
    }
    pI0(i, e, t) {
        i ? (this.TrySetSpriteByPath(e.IconListData, this.GetSprite(3), !1), this.GetText(4)
            ?.SetUIActive(!1), LguiUtil_1.LguiUtil.TrySetLocalTextNew(this.GetText(5), e.Name), i =
            ConfigManager_1.ConfigManager.RewardConfig.GetDropPackagePreviewItemList(t.DropId), this
            .GetText(6)
            ?.SetText(i[0][1].toString())) : (this.GetSprite(3)
            ?.SetUIActive(!1), this.GetText(4)
            ?.SetUIActive(!0), this.GetText(4)
            ?.SetText("?"), LguiUtil_1.LguiUtil.TrySetLocalTextNew(this.GetText(5), "Sheriff_Unknow_2"),
            LguiUtil_1.LguiUtil.TrySetLocalTextNew(this.GetText(6), "Sheriff_Unknow_3"))
    }
    GetKey(i, e) {
        return i.CriminalId
    }
}
exports.SheriffCriminalListItem = SheriffCriminalListItem;
//# sourceMappingURL=SheriffCriminalListItem.js.map
