"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.AnniversaryPersonalRewardItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    SmallItemGrid_1 = require("../../../../Common/SmallItemGrid/SmallItemGrid"),
    GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract");
class AnniversaryPersonalRewardItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Pe = void 0, this.qsi = void 0, this.NTt = () => {}, this.eTt = () => {
            this.Pe && this.NTt(this.Pe.CfgId)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIText],
            [5, UE.UISprite],
            [6, UE.UIItem],
            [7, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        this.qsi = new SmallItemGrid_1.SmallItemGrid, this.qsi.BindOnExtendToggleClicked(this.eTt), this.qsi
            .BindOnCanExecuteChange(() => !1), await this.qsi.CreateThenShowByActorAsync(this.GetItem(0)
                .GetOwner())
    }
    SetClickCallback(e) {
        this.NTt = e
    }
    Refresh(e, t, i) {
        if (e) {
            this.Pe = e;
            var r = ConfigManager_1.ConfigManager.AnniversaryActivityConfig?.GetPersonProgressCurveById(e
            .CfgId);
            if (r) {
                var s = e.State ?? 0;
                if (this.GetText(4)
                    ?.SetText(r.Progress.toString()), this.GetText(4)
                    ?.SetColor(this.G8C(s)), this.GetSprite(5)
                    ?.SetFillAmount(e.CurProgress), this.GetItem(1)
                    ?.SetUIActive(0 === s), this.GetItem(2)
                    ?.SetUIActive(1 === s), this.GetItem(3)
                    ?.SetUIActive(2 === s), this.GetItem(7)
                    ?.SetUIActive(r.ShowEffect), this.qsi && 0 < r.DropId) {
                    e = ConfigManager_1.ConfigManager.RewardConfig.GetDropPackagePreview(r.DropId);
                    if (e && 0 < e.size)
                        for (var [a, o] of e) {
                            a = {
                                Data: void 0,
                                Type: 4,
                                ItemConfigId: a,
                                BottomText: o.toString(),
                                IsReceivableVisible: 1 === s,
                                IsReceivedVisible: 2 === s
                            };
                            this.qsi.ApplyPropSmallItemGrid(a);
                            break
                        }
                }
            }
        }
    }
    G8C(e) {
        switch (e) {
            case 1:
                return UE.Color.FromHex("#010100FF");
            case 2:
                return UE.Color.FromHex("#9EFF2BFF");
            default:
                return UE.Color.FromHex("#FFFFFFFF")
        }
    }
}
exports.AnniversaryPersonalRewardItem = AnniversaryPersonalRewardItem;
//# sourceMappingURL=AnniversaryPersonalRewardItem.js.map
