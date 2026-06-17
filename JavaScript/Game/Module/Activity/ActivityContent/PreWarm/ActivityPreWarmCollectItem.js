"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ActivityPreWarmCollectItem = void 0;
const UE = require("ue"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
class ActivityPreWarmCollectItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.xe = 0, this.Smm = void 0, this.Mmm = void 0, this.Wvt = () => {
            void 0 !== this.xe && void 0 !== this.Smm && this.Smm(this.xe)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UISprite],
            [2, UE.UISprite],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UISprite]
        ], this.BtnBindInfo = [
            [0, this.Wvt]
        ]
    }
    SetSelectCallBack(e, t) {
        this.xe = t, this.Smm = e
    }
    Refresh() {
        this.Mmm?.SetUIActive(!1), this.GetSprite(2)
            ?.SetUIActive(!1);
        var e = ModelManager_1.ModelManager.ActivityPreWarmModel?.GetCollectItemDataById(this.xe);
        switch (e?.GetQuestState()) {
            case 0:
            case 1:
                this.Mmm = this.GetItem(3);
                break;
            case 2:
                this.Mmm = this.GetItem(4), this.TrySetSpriteByPath(e?.GetShadowItemIconPath(), this.GetSprite(
                    6), !1);
                break;
            case 3:
                this.Mmm = this.GetItem(5), this.GetSprite(2)
                    ?.SetUIActive(!0), this.TrySetSpriteByPath(e?.GetItemIconPath(), this.GetSprite(2), !1)
        }
        this.Mmm?.SetUIActive(!0)
    }
    SetToggleState(e, t = !1) {
        this.GetExtendToggle(0)
            .SetToggleState(e, t)
    }
}
exports.ActivityPreWarmCollectItem = ActivityPreWarmCollectItem;
//# sourceMappingURL=ActivityPreWarmCollectItem.js.map
