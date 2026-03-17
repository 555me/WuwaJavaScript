"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FlagChallengeAreaStrongholdContainer = void 0;
const UE = require("ue"),
    Info_1 = require("../../../../Core/Common/Info"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase"),
    FlagChallengeUtils_1 = require("../FlagChallengeUtils"),
    FlagChallengeAreaStrongholdItem_1 = require("./FlagChallengeAreaStrongholdItem");
class FlagChallengeAreaStrongholdContainer extends UiPanelBase_1.UiPanelBase {
    constructor(e, t, a) {
        super(), this.LOe = void 0, this.yq = void 0, this.L9e = void 0, this.ysC = new Map, this.SsC = void 0, this.MsC = void 0, this.EsC = e => {
            this.MsC && this.MsC !== e && this.ysC.get(this.MsC).SetSelected(!1), this.MsC = e, this.SsC?.(e)
        }, this.LOe = e, this.yq = t, this.L9e = a
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        var e = [];
        for (const t of ModelManager_1.ModelManager.FlagChallengeModel.GetFlagChallengeData(this.LOe).GetAreaStrongholdDataList(this.L9e)) e.push(this.IsC(t));
        await Promise.all(e)
    }
    OnStart() {
        var e = ConfigManager_1.ConfigManager.FlagChallengeConfig.GetLevelConfig(this.yq).UiStyle,
            t = ConfigManager_1.ConfigManager.FlagChallengeConfig.GetAreaConfig(this.L9e).UiPos,
            e = FlagChallengeUtils_1.FlagChallengeUtils.GetDynamicRes(e, "AreaDetailItemBg", t);
        const a = this.GetTexture(0);
        this.SetTextureByPath(ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(e), a, void 0, () => {
            a.SetSizeFromTexture()
        })
    }
    async IsC(e) {
        var t = this.GetItem(1),
            a = e.IsBossStronghold() ? "UiItem_UnoccupiedFlagBoss" : "UiItem_UnoccupiedFlagLarger",
            i = new FlagChallengeAreaStrongholdItem_1.FlagChallengeAreaStrongholdItem(e);
        await i.CreateByResourceIdAsync(a, t), i.GetRootItem().SetUIRelativeLocation(e.GetUiRelativePos()), i.SetClickCallback(this.EsC), i.SetUiActive(!0), this.ysC.set(e.Id, i), !e.IsBossStronghold() && Info_1.Info.IsPcPlatform() && i.GetRootItem().SetUIItemScale(new UE.Vector(.8, .8, 1))
    }
    SetItemSelectChangeCallback(e) {
        this.SsC = e
    }
    SetItemSelect(e) {
        this.ysC.get(e)?.SetSelected(!0, !0)
    }
    GetBossStrongholdItem() {
        for (const e of this.ysC.values())
            if (e.GetIsBoss()) return e
    }
}
exports.FlagChallengeAreaStrongholdContainer = FlagChallengeAreaStrongholdContainer;
//# sourceMappingURL=FlagChallengeAreaStrongholdContainer.js.map