"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.KurotatoLimitedTimeRewardBottomItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    ActivityControllerHolder_1 = require("../../../Activity/ActivityControllerHolder"),
    SmallItemGrid_1 = require("../../../Common/SmallItemGrid/SmallItemGrid"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    REWARD_ITEM_WIDTH = 130;
class KurotatoLimitedTimeRewardBottomItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.W0g = void 0, this.Afl = 0, this.Q0g = () => {
            var t = new GiftItem;
            return t.ReceiveCallback = this.lwg, t
        }, this.lwg = () => {
            this.Refresh()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UILayoutBase],
            [2, UE.UIItem],
            [3, UE.UISprite]
        ]
    }
    OnStart() {
        this.W0g = new GenericLayout_1.GenericLayout(this.GetLayoutBase(1), this.Q0g), this.Afl = this
            .GetSprite(3)
            .GetWidth()
    }
    Refresh() {
        var t = ActivityControllerHolder_1.ActivityControllerHolder.KurotatoActivityController.GetActivityData()
            .GetCurrentMilestone(),
            e = ConfigManager_1.ConfigManager.KurotatoConfig.GetAllKurotatoScoreAwardConfig()
            .map(t => t.Id);
        this.RefreshProgressItem(t, e)
    }
    RefreshProgressItem(e, i) {
        this.GetText(0)
            ?.SetText(e.toString());
        let r = 0,
            s = 0;
        var o = i.length;
        let a = 0;
        for (let t = 0; t < o; t++) {
            var l = i[t],
                l = ConfigManager_1.ConfigManager.KurotatoConfig.GetKurotatoScoreAwardConfigById(l);
            if (e >= l.Score) r += 1 / o;
            else if (e > a) {
                var l = l.Score,
                    n = this.Afl / o - REWARD_ITEM_WIDTH,
                    l = (e - a) / (l - a);
                s = (n * l + REWARD_ITEM_WIDTH / 2) / this.Afl;
                break
            }
            a = 0
        }
        this.GetSprite(3)
            .SetFillAmount(r + s), this.W0g?.RefreshByData(i)
    }
}
exports.KurotatoLimitedTimeRewardBottomItem = KurotatoLimitedTimeRewardBottomItem;
class GiftItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Mne = 0, this.K0g = void 0, this.sft = void 0, this.ReceiveCallback = void 0,
            this.hJs = () => {
                var t = ConfigManager_1.ConfigManager.KurotatoConfig.GetKurotatoScoreAwardConfigById(this.Mne);
                ActivityControllerHolder_1.ActivityControllerHolder.KurotatoActivityController.GetActivityData()
                    .IsScoreRewardCanReceived(t.Id) ? ActivityControllerHolder_1.ActivityControllerHolder
                    .KurotatoActivityController?.RequestScoreRewardReceive(this.ReceiveCallback) :
                    ControllerHolder_1.ControllerHolder.ItemController.OpenItemTipsByItemId(this.sft[0].ItemId)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UIText],
            [2, UE.UIItem]
        ]
    }
    OnStart() {
        this.K0g = new SmallItemGrid_1.SmallItemGrid, this.K0g.Initialize(this.GetItem(2)
            .GetOwner()), this.K0g.BindOnCanExecuteChange(() => !1), this.K0g.BindOnExtendToggleClicked(this
            .hJs)
    }
    Refresh(t, e, i) {
        this.Mne = t;
        var t = ConfigManager_1.ConfigManager.KurotatoConfig.GetKurotatoScoreAwardConfigById(t),
            r = (this.GetText(1)
                .SetText(t.Score.toString()), ActivityControllerHolder_1.ActivityControllerHolder
                .KurotatoActivityController.GetActivityData()
                .GetCurrentMilestone()),
            r = r >= t.Score,
            r = (this.GetSprite(0)
                .SetUIActive(r), ConfigManager_1.ConfigManager.RewardConfig.GetDropPackagePreviewItemList(t
                    .DropId));
        this.sft = r[0], this.cNe(t)
    }
    cNe(t) {
        var e = ActivityControllerHolder_1.ActivityControllerHolder.KurotatoActivityController
        .GetActivityData(),
            i = e.IsScoreRewardCanReceived(t.Id),
            e = e.IsScoreRewardReceived(t.Id),
            r = !i && !e,
            t = {
                Data: t,
                Type: 4,
                ItemConfigId: this.sft[0].ItemId,
                BottomText: this.sft[1].toString(),
                IsReceivableVisible: i,
                IsReceivedVisible: e,
                IsRedDotVisible: i
            };
        this.K0g.Apply(t), this.K0g.SetLockBlackVisible(r)
    }
}
//# sourceMappingURL=KurotatoLimitedTimeRewardBottomItem.js.map
