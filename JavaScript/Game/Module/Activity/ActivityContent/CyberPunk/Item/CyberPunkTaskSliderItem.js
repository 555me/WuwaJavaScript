"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CyberPunkTaskSliderItem = void 0;
const UE = require("ue"),
    MultiTextLang_1 = require("../../../../../../Core/Define/ConfigQuery/MultiTextLang"),
    Protocol_1 = require("../../../../../../Core/Define/Net/Protocol"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    CommonItemSmallItemGrid_1 = require("../../../../Common/ItemGrid/CommonItemSmallItemGrid"),
    GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract");
class CyberPunkTaskSliderItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.sOn = void 0, this.PKp = void 0, this.gOe = void 0, this.Xji = 0, this.Fy1 =
        () => {
            this.sOn && this.PKp && this.PKp(this.sOn.Id)
        }
    }
    GetCurrentItemId() {
        return this.Xji
    }
    SetOnClaim(t) {
        this.PKp = t
    }
    Refresh(t, e, r) {
        this.sOn = t;
        var i = ConfigManager_1.ConfigManager.CyberPunkConfig?.GetEdgeRunnerScoreRewardConfigById(t.Id);
        i && (this.Nqe(i.Score, t.Current), this.sqe(i.DropId), this._Oe(t.Status))
    }
    GetKey(t, e) {
        return t.Id
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIText],
            [2, UE.UIText],
            [3, UE.UIText],
            [4, UE.UISprite],
            [5, UE.UIText],
            [6, UE.UIButtonComponent],
            [7, UE.UIItem],
            [8, UE.UIItem]
        ], this.BtnBindInfo = [
            [6, this.Fy1]
        ]
    }
    OnStart() {
        var t = this.GetItem(0);
        t && (this.gOe = new CommonItemSmallItemGrid_1.CommonItemSmallItemGrid, this.gOe.Initialize(t
        .GetOwner()), this.gOe.SetAllowClickBack(!0))
    }
    Nqe(t, e) {
        var r = Math.min(e / t, 1);
        this.GetText(3)
            ?.SetText(Math.min(e, t) + "/" + t), this.GetSprite(4)
            ?.SetFillAmount(r)
    }
    sqe(t) {
        var e, r;
        t <= 0 || (t = ConfigManager_1.ConfigManager.RewardConfig?.GetDropPackagePreviewItemList(t)) && 0 !== t
            .length && (t = t[0][0].ItemId, this.Xji = t, (r = ConfigManager_1.ConfigManager.InventoryConfig
                ?.GetItemConfigData(t)) && (e = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(
                "Cyberpunk_Reward") ?? "", r = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(r
                .Name) ?? "", e = e.replace("{0}", r), r = this.GetText(1)) && r.SetText(e), this.gOe) && this
            .gOe.RefreshByConfigId(t)
    }
    _Oe(t) {
        var e = t === Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskRunning,
            r = t === Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskFinish,
            t = t === Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskTaken;
        this.GetText(5)
            ?.SetUIActive(e), this.GetButton(6)
            ?.RootUIComp?.SetUIActive(r), this.GetItem(7)
            ?.SetUIActive(t), this.GetItem(8)
            ?.SetUIActive(r)
    }
}
exports.CyberPunkTaskSliderItem = CyberPunkTaskSliderItem;
//# sourceMappingURL=CyberPunkTaskSliderItem.js.map
