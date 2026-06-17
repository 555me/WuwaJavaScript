"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WheelTowerSeasonScoreItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../../../Manager/ControllerHolder"),
    SmallItemGrid_1 = require("../../../../../Common/SmallItemGrid/SmallItemGrid"),
    GridProxyAbstract_1 = require("../../../../../Util/Grid/GridProxyAbstract");
class WheelTowerSeasonScoreItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Pe = void 0, this.gOe = void 0, this.qsi = void 0, this.OnClickToGet = void 0,
            this.hJs = () => {
                var t = this.Pe.Score > this.Pe.CurScore,
                    i = this.Pe.Score <= this.Pe.CurScore,
                    e = this.Pe.IsReceived,
                    s = this.Pe.MotorPreviewId;
                e || t ? 0 < s ? ControllerHolder_1.ControllerHolder.MotorcycleDiyController
                    .OpenMotorGeneralPreviewView(s) : ControllerHolder_1.ControllerHolder.ItemController
                    .OpenItemTipsByItemId(this.qsi[0].ItemId) : i && this.OnClickToGet?.()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UISprite],
            [2, UE.UIText]
        ]
    }
    OnStart() {
        this.gOe = new SmallItemGrid_1.SmallItemGrid, this.gOe.Initialize(this.GetItem(0)
            .GetOwner()), this.gOe.BindOnCanExecuteChange(() => !1), this.gOe.BindOnExtendToggleClicked(this
            .hJs)
    }
    Refresh(t, i, e) {
        this.Pe = t, this.GetText(2)
            .SetText(t.Score.toString());
        t = ConfigManager_1.ConfigManager.RewardConfig.GetDropPackagePreviewItemList(this.Pe.DropId);
        this.qsi = t[0], this.cNe(), this.Nqe()
    }
    Nqe() {
        var t = this.Pe.Score - this.Pe.PrevScore;
        t <= 0 ? this.GetSprite(1)
            ?.SetFillAmount(this.Pe.CurScore >= this.Pe.Score ? 1 : 0) : (t = Math.min(Math.max(this.Pe
                    .CurScore - this.Pe.PrevScore, 0) / t, 1), this.GetSprite(1)
                ?.SetFillAmount(t))
    }
    cNe() {
        var t = this.Pe.Score > this.Pe.CurScore,
            i = this.Pe.Score <= this.Pe.CurScore,
            e = this.Pe.IsReceived,
            i = {
                Data: this.Pe,
                Type: 4,
                ItemConfigId: this.qsi[0].ItemId,
                BottomText: this.qsi[1].toString(),
                IsReceivableVisible: i && !e,
                IsReceivedVisible: e,
                IsRedDotVisible: i && !e
            };
        this.gOe.Apply(i), this.gOe.SetLockBlackBigVisible(t)
    }
}
exports.WheelTowerSeasonScoreItem = WheelTowerSeasonScoreItem;
//# sourceMappingURL=WheelTowerSeasonScoreItem.js.map
