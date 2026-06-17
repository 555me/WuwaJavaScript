"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WheelTowerSeasonOverviewItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    GridProxyAbstract_1 = require("../../../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../../../Util/LguiUtil"),
    WheelTowerSeasonMedalItem_1 = require("./WheelTowerSeasonMedalItem"),
    WheelTowerStageMedalItem_1 = require("./WheelTowerStageMedalItem");
class WheelTowerSeasonOverviewItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Y5c = 0, this.tsv = void 0, this.w0f = void 0, this.NTt = void 0, this.Wnv =
            () => new WheelTowerSeasonMedalItem_1.WheelTowerSeasonMedalItem, this.uD_ = () =>
            new WheelTowerStageMedalItem_1.WheelTowerStageMedalItem, this.usv = () => {
                this.NTt?.(this.Y5c)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UIText],
            [2, UE.UIText],
            [3, UE.UIText],
            [4, UE.UIHorizontalLayout],
            [5, UE.UIItem],
            [6, UE.UIHorizontalLayout],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [9, this.usv]
        ]
    }
    OnStart() {
        this.tsv = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(4), this.Wnv), this.w0f =
            new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(6), this.uD_)
    }
    Refresh(e, t, i) {
        this.Y5c = e;
        var r, s = ConfigManager_1.ConfigManager.WheelTowerConfig?.GetSeasonConfig(e);
        s && (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), s.Name), LguiUtil_1.LguiUtil.SetLocalTextNew(
                this.GetText(3), s.Name), this.GetText(2)
            ?.SetText(s.StartVersionId + "-" + s.EndVersionId), this.SetTextureByPath(s.BossPortrait, this
                .GetTexture(0)), r = (s = ModelManager_1.ModelManager.WheelTowerModel)
            .GetSeasonMedalGroupList(e, 0), s = s.GetSeasonMedalGroupList(e, 1), e = 0 < r.length || 0 < s
            .length, this.GetItem(4)
            ?.SetUIActive(0 < r.length), this.GetItem(6)
            ?.SetUIActive(0 < s.length), e = e && r.every(e => e.IsMaxLevel) && s.every(e => e.IsMaxLevel),
            this.GetItem(8)
            ?.SetUIActive(e), this.tsv?.RefreshByData(this.csv(r)), this.w0f?.RefreshByData(this.csv(s)))
    }
    SetClickCallback(e) {
        this.NTt = e
    }
    csv(i) {
        return i.map((e, t) => ({
            GroupId: e.GroupId,
            IsLast: t === i.length - 1,
            DisableInteract: !0,
            HideDetails: !0
        }))
    }
}
exports.WheelTowerSeasonOverviewItem = WheelTowerSeasonOverviewItem;
//# sourceMappingURL=WheelTowerSeasonOverviewItem.js.map
