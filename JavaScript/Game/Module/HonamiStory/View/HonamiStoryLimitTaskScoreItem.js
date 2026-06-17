"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.HonamiStoryLimitTaskScoreItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    SmallItemGrid_1 = require("../../Common/SmallItemGrid/SmallItemGrid"),
    GridProxyAbstract_1 = require("../../Util/Grid/GridProxyAbstract"),
    HonamiStoryDefine_1 = require("../HonamiStoryDefine"),
    LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer");
class HonamiStoryLimitTaskScoreItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Pe = void 0, this.gOe = void 0, this.qsi = void 0, this.OnClickToGet = void 0,
            this.JIm = void 0, this.hJs = () => {
                1 === this.Pe.State ? this.OnClickToGet?.() : ControllerHolder_1.ControllerHolder.ItemController
                    .OpenItemTipsByItemId(this.qsi[0].ItemId)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UISprite],
            [2, UE.UIItem],
            [3, UE.UIText]
        ]
    }
    OnStart() {
        this.gOe = new SmallItemGrid_1.SmallItemGrid, this.gOe.Initialize(this.GetItem(0)
            .GetOwner()), this.gOe.BindOnCanExecuteChange(() => !1), this.gOe.BindOnExtendToggleClicked(this
            .hJs), this.JIm = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetRootItem())
    }
    OnBeforeDestroy() {
        this.JIm?.Clear(), this.JIm = void 0
    }
    Refresh(e, i, t) {
        this.Pe = e, this.GetText(3)
            .SetText(e.Score.toString());
        var r = HonamiStoryDefine_1.collectStateToScoreRewardMap.get(e.State),
            r = (r && (r = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(r), this
                    .SetSpriteByPath(r, this.GetSprite(1), !1)), ConfigManager_1.ConfigManager.RewardConfig
                .GetDropPackagePreviewItemList(this.Pe.DropId)),
            e = 1 === e.State;
        this.GetItem(2)
            .SetUIActive(e), e && this.JIm?.PlayLevelSequenceByName("Loop"), this.qsi = r[0], this.cNe()
    }
    cNe() {
        var e = 0 === this.Pe.State,
            i = 1 === this.Pe.State,
            t = 2 === this.Pe.State,
            t = {
                Data: this.Pe,
                Type: 4,
                ItemConfigId: this.qsi[0].ItemId,
                BottomText: this.qsi[1].toString(),
                IsReceivableVisible: i,
                IsReceivedVisible: t,
                IsRedDotVisible: i
            };
        this.gOe.Apply(t), this.gOe.SetLockBlackVisible(e)
    }
}
exports.HonamiStoryLimitTaskScoreItem = HonamiStoryLimitTaskScoreItem;
//# sourceMappingURL=HonamiStoryLimitTaskScoreItem.js.map
