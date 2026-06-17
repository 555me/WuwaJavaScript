"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.KurotatoLevelItemTemplateData = exports.KurotatoLevelItem = void 0;
const UE = require("ue"),
    ActivityControllerHolder_1 = require("../../../Activity/ActivityControllerHolder"),
    SyncGridProxyAbstract_1 = require("../../../Util/Grid/SyncGridProxyAbstract"),
    LguiUtil_1 = require("../../../Util/LguiUtil");
class KurotatoLevelItem extends SyncGridProxyAbstract_1.SyncGridProxyAbstract {
    constructor() {
        super(...arguments), this.Id = 0, this.OnClickCb = void 0, this.IsSelected = t => !1, this.N8e = () => {
            this.OnClickCb(this.Id)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UIText],
            [2, UE.UIText],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.N8e]
        ]
    }
    Refresh(t) {
        this.Id = t;
        var t = ActivityControllerHolder_1.ActivityControllerHolder.KurotatoActivityController.GetActivityData()
            .GetKurotatoLevelData(this.Id),
            e = (this.GetText(1)
                ?.SetText(t.Number), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), t.Name), this.GetItem(
                    3)
                ?.SetUIActive(t.IsFinished), this.GetItem(4)
                ?.SetUIActive(!t.IsUnLock), this.IsSelected(this.Id)),
            i = e ? 1 : 0;
        this.GetExtendToggle(0)
            .SetToggleState(i), e && t.ReadRedDot(), this.GetItem(5)
            ?.SetUIActive(t.HasRedDot)
    }
}
exports.KurotatoLevelItem = KurotatoLevelItem;
class KurotatoLevelItemTemplateData {
    constructor() {
        this.Data = 0, this.OnClickCb = void 0, this.IsSelected = t => !1
    }
    GetTemplateIndex() {
        return 1
    }
    CreateProxy() {
        const e = new KurotatoLevelItem;
        return e.OnClickCb = t => {
            this.OnClickCb(t, e.GridIndex)
        }, e.IsSelected = this.IsSelected, e
    }
}
exports.KurotatoLevelItemTemplateData = KurotatoLevelItemTemplateData;
//# sourceMappingURL=KurotatoLevelItem.js.map
