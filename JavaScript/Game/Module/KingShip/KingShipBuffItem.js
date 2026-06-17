"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.KingShipBuffItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    UiPanelBase_1 = require("../../Ui/Base/UiPanelBase"),
    LevelSequencePlayer_1 = require("../Common/LevelSequencePlayer"),
    LguiUtil_1 = require("../Util/LguiUtil");
class KingShipBuffItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.eHr = 0, this.zXc = 0, this.SPe = void 0, this.OnClickTipsCallBack = void 0,
            this.nqe = () => {
                var i;
                this.eHr && (this.GetItem(2)
                    .SetUIActive(!0), this.OnClickTipsCallBack?.(!0), this.SPe?.StopCurrentSequence(), this
                    .SPe?.PlayOrReplaySequenceByName("InfoIn"), i = ConfigManager_1.ConfigManager
                    .KingShipConfig.GetKingShipBuff(this.eHr), LguiUtil_1.LguiUtil.SetLocalTextNew(this
                        .GetText(4), i.DesText), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3), i
                        .NameText))
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UISprite],
            [2, UE.UIItem],
            [3, UE.UIText],
            [4, UE.UIText]
        ], this.BtnBindInfo = [
            [0, this.nqe]
        ]
    }
    OnBeforeDestroy() {
        this.SPe?.Clear(), this.SPe = void 0
    }
    OnStart() {
        this.GetItem(2)
            .SetUIActive(!1), this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this.SPe
            .BindSequenceCloseEvent(i => {
                "Close" === i && this.SetUiActive(!1)
            })
    }
    RefreshItem() {
        this.zXc--, this.zXc <= 0 && (this.SPe?.StopCurrentSequence(), this.SPe?.PlayOrReplaySequenceByName(
            "Close"))
    }
    ShowBuffItem(i, e) {
        this.eHr = i, this.zXc = e, this.SetUiActive(!0), this.SPe?.StopCurrentSequence(), this.SPe
            ?.PlayOrReplaySequenceByName("Start");
        e = ConfigManager_1.ConfigManager.KingShipConfig.GetKingShipBuff(i);
        this.SetSpriteByPath(e.Icon, this.GetSprite(1), !1)
    }
    CloseTipsItem() {
        this.GetItem(2)
            .SetUIActive(!1), this.OnClickTipsCallBack?.(!1), this.SPe?.StopCurrentSequence(), this.SPe
            ?.PlayOrReplaySequenceByName("InfoOut")
    }
    GetIsShowingRoundsBuff() {
        return 0 < this.zXc
    }
}
exports.KingShipBuffItem = KingShipBuffItem;
//# sourceMappingURL=KingShipBuffItem.js.map
