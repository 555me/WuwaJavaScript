"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RacingBetsDangoRankPanel = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../../../Core/Common/CustomPromise"),
    ResourceSystem_1 = require("../../../../../Core/Resource/ResourceSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    RacingBetsDefine_1 = require("../../RacingBetsDefine"),
    RacingBetsDangoRankItem_1 = require("./RacingBetsDangoRankItem");
class RacingBetsDangoRankPanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.fGo = void 0, this.IT1 = new Map, this.DangoRankItemHeight = 0, this
            .DangoRankInterval = RacingBetsDefine_1.RACING_BETS_DANGO_RANK_ITEM_OFFSET_INTERVAL, this.TT1 = [],
            this.ST1 = void 0, this.M5C = !0, this.N$p = !1, this.Xva = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        const t = new CustomPromise_1.CustomPromise;
        var e = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("RacingBetsRankChangeCurve");
        ResourceSystem_1.ResourceSystem.LoadAsync(e, UE.CurveFloat, e => {
                this.ST1 = e, t.SetResult(void 0)
            }, 100, this.MemoryTag), await t.Promise, this.Xva = this.GetItem(0)
            .GetOwner()
            .GetComponentByClass(UE.UIInturnAnimController.StaticClass())
    }
    OnStart() {
        this.fGo = this.GetItem(0)
            .GetAttachUIChild(0)
            ?.GetOwner(), this.fGo && (this.DangoRankItemHeight = this.fGo.GetUIItem()
                .GetHeight(), this.fGo.GetUIItem()
                .SetUIActive(!1))
    }
    async InitAsync(t, e = !0, i = !1) {
        this.M5C = e, this.N$p = i, this.IT1.clear(), this.TT1 = new Array(t.length);
        var s = new Array(t.length);
        for (let e = 0; e < t.length; e++) s[e] = this.bT1(e, t[e]);
        await Promise.all(s), this.Xva?.Play()
    }
    async bT1(e, t) {
        var i = this.RT1()
            .GetOwner(),
            s = new RacingBetsDangoRankItem_1.RacingBetsDangoRankItem,
            i = (s.NeedRank = this.M5C, await s.CreateThenShowByActorAsync(i), this.N$p ? e + 1 : t.Rank);
        s.Init(t, this.ST1, this.DangoRankInterval, i), this.TT1[e] = s, this.IT1.set(t, s)
    }
    RT1() {
        return LguiUtil_1.LguiUtil.CopyItem(this.fGo.GetUIItem(), this.GetRootItem())
    }
    async RefreshRankItemAsync() {
        var t = new Array(this.TT1.length);
        for (let e = 0; e < this.TT1.length; e++) t[e] = this.TT1[e].RefreshAsync();
        await Promise.all(t)
    }
}
exports.RacingBetsDangoRankPanel = RacingBetsDangoRankPanel;
//# sourceMappingURL=RacingBetsDangoRankPanel.js.map
