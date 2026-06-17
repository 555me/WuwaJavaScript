"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PhantomManagerConfigNewElementItem = exports.PhantomManagerConfigNewFetterItem = void 0;
const UE = require("ue"),
    PublicUtil_1 = require("../../../../../Common/PublicUtil"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase"),
    GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract");
class PhantomManagerConfigNewFetterItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.ElementItem = void 0, this.CurrentId = 0, this.IsSelectOnCb = void 0, this
            .OnToggleStateChangeFunction = void 0, this.Yai = e => {
                this.OnToggleStateChangeFunction && this.OnToggleStateChangeFunction(this.CurrentId)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UIText],
            [2, UE.UIItem],
            [3, UE.UISprite]
        ]
    }
    async OnBeforeStartAsync() {
        this.ElementItem = new PhantomManagerConfigNewElementItem, await this.ElementItem
            .CreateThenShowByActorAsync(this.GetItem(2)
                .GetOwner()), this.GetExtendToggle(0)
            .OnStateChange.Add(this.Yai)
    }
    Refresh(e, t, i) {
        this.CurrentId = e.FetterId;
        var s = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetFetterGroupById(e.FetterId),
            s = (this.ElementItem?.Refresh(s.FetterElementPath), PublicUtil_1.PublicUtil.GetConfigTextByKey(s
                .FetterGroupName)),
            s = (this.GetText(1)
                ?.SetText(`${s} (${e.Count})`), this.IsSelectOnCb && this.Oei(this.IsSelectOnCb(e.FetterId)),
                ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomConfigData()
                .GetFetterConfigIsOpen(e.FetterId));
        this.GetSprite(3)
            ?.SetUIActive(s)
    }
    OnSelected(e) {
        this.IsSelectOnCb && 0 < this.CurrentId && this.Oei(this.IsSelectOnCb(this.CurrentId))
    }
    Oei(e, t = !1) {
        this.GetExtendToggle(0)
            .SetToggleState(e ? 1 : 0, t)
    }
}
exports.PhantomManagerConfigNewFetterItem = PhantomManagerConfigNewFetterItem;
class PhantomManagerConfigNewElementItem extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UITexture]
        ]
    }
    Refresh(e) {
        this.SetTextureByPath(e, this.GetTexture(1))
    }
}
exports.PhantomManagerConfigNewElementItem = PhantomManagerConfigNewElementItem;
//# sourceMappingURL=PhantomManagerConfigNewFetterItem.js.map
