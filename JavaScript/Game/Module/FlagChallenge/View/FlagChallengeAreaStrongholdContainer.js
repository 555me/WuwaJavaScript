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
        super(), this.LOe = void 0, this.yq = void 0, this.L9e = void 0, this.VsC = new Map, this.HsC = void 0, this.jsC = void 0, this.$sC = e => {
            this.jsC && this.jsC !== e && this.VsC.get(this.jsC).SetSelected(!1), this.jsC = e, this.HsC?.(e)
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
        for (const t of ModelManager_1.ModelManager.FlagChallengeModel.GetFlagChallengeData(this.LOe).GetAreaStrongholdDataList(this.L9e)) e.push(this.WsC(t));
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
    async WsC(e) {
        var t = this.GetItem(1),
            a = e.IsBossStronghold() ? "UiItem_UnoccupiedFlagBoss" : "UiItem_UnoccupiedFlagLarger",
            i = new FlagChallengeAreaStrongholdItem_1.FlagChallengeAreaStrongholdItem(e);
        await i.CreateByResourceIdAsync(a, t), i.GetRootItem().SetUIRelativeLocation(e.GetUiRelativePos()), i.SetClickCallback(this.$sC), i.SetUiActive(!0), this.VsC.set(e.Id, i), !e.IsBossStronghold() && Info_1.Info.IsPcPlatform() && i.GetRootItem().SetUIItemScale(new UE.Vector(.8, .8, 1))
    }
    SetItemSelectChangeCallback(e) {
        this.HsC = e
    }
    SetItemSelect(e) {
        this.VsC.get(e)?.SetSelected(!0, !0)
    }
    GetBossStrongholdItem() {
        for (const e of this.VsC.values())
            if (e.GetIsBoss()) return e
    }
}
exports.FlagChallengeAreaStrongholdContainer = FlagChallengeAreaStrongholdContainer;
//# sourceMappingURL=FlagChallengeAreaStrongholdContainer.js.map