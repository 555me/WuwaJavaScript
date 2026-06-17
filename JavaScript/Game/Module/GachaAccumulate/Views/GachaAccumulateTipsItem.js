"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.GachaAccumulateTipsItemContent = exports.GachaAccumulateTipsItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase"),
    UiSequencePlayer_1 = require("../../../Ui/Base/UiSequencePlayer"),
    UiManager_1 = require("../../../Ui/UiManager"),
    LguiUtil_1 = require("../../Util/LguiUtil");
class GachaAccumulateTipsItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.Dqp = 0, this.Gqp = new Map
    }
    async RefreshView(t, i = !0) {
        var a, s;
        if (0 !== this.Dqp && this.Gqp.get(this.Dqp)
            ?.SetActive(!1), ConfigManager_1.ConfigManager.GachaAccumulateConfig.GetGachaAccumulateConfig(t)) {
            this.Dqp = t;
            let e = this.Gqp.get(t);
            e || (a = ConfigManager_1.ConfigManager.GachaAccumulateConfig.GetGachaAccumulateTipsPrefabPath(t),
                a = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(a), await (s =
                    new GachaAccumulateTipsItemContent)
                .CreateThenShowByPathAsync(a, this.RootItem), this.Gqp.set(t, s), e = s), e.RefreshView(t,
                i), e.SetActive(!0)
        }
    }
}
exports.GachaAccumulateTipsItem = GachaAccumulateTipsItem;
class GachaAccumulateTipsItemContent extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.rcr = void 0, this.Oqp = 0, this.Fqp = () => {
            UiManager_1.UiManager.OpenView("GachaAccumulateBonusView", this.Oqp)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UITexture],
            [2, UE.UIText],
            [3, UE.UIText],
            [4, UE.UIText],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIText]
        ], this.BtnBindInfo = [
            [0, this.Fqp]
        ]
    }
    OnStart() {
        this.rcr = new UiSequencePlayer_1.UiSequencePlayer(this.RootItem)
    }
    RefreshView(e, t = !0) {
        this.Oqp = e;
        e = ModelManager_1.ModelManager.GachaAccumulateModel.GetAccumulateData(e);
        e && (this.It1(e), this.Nqp(e), this.Vqp(e), this.Hqp(e), this.Qbe(e), this.jqp(e), this.$qp(e), t) &&
            this.bco()
    }
    bco() {
        this.rcr?.PlaySequencePurely("Start")
    }
    It1(e) {
        var t, i = e.GetTipsShowReward();
        i && (t = this.GetTexture(1), this.SetTextureByPath(i.GetConfig()
            .Icon, t), t.SetChangeColor(e.GetIfTakeAllReward(), t.changeColor))
    }
    Nqp(e) {
        var t, e = e.GetTipsShowReward();
        e && (t = this.GetText(2), LguiUtil_1.LguiUtil.SetLocalTextNew(t, "GachaAccumulateTipsText", e.Count
            .toString()))
    }
    Vqp(e) {
        var t = this.GetItem(6);
        e.GetIfTakeAllReward() ? t.SetUIActive(!0) : t.SetUIActive(!1)
    }
    $qp(e) {
        this.GetItem(5)
            .SetUIActive(!e.GetIfTakeAllReward())
    }
    Hqp(e) {
        var t, e = e.GetUnTakeRewardNum();
        this.GetItem(7)
            .SetUIActive(0 < e), 0 < e && (t = this.GetText(8), LguiUtil_1.LguiUtil.SetLocalTextNew(t,
                "GachaAccumulateTipsUnTakeNumText", e.toString()))
    }
    Qbe(e) {
        var t = this.GetText(3),
            e = e.GetProgress();
        LguiUtil_1.LguiUtil.SetLocalTextNew(t, "GachaAccumulateTipsProgressText", e[0].toString(), e[1]
            .toString())
    }
    jqp(e) {
        var e = e.GetNextRewardNeedGachaNum(),
            t = this.GetText(4);
        0 < e ? LguiUtil_1.LguiUtil.SetLocalTextNew(t, "GachaAccumulateTipsProgressTipsText", e.toString()) :
            LguiUtil_1.LguiUtil.SetLocalTextNew(t, "GachaAccumulateTipsProgressFinishText", e.toString())
    }
}
exports.GachaAccumulateTipsItemContent = GachaAccumulateTipsItemContent;
//# sourceMappingURL=GachaAccumulateTipsItem.js.map
