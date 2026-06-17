"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PhantomInteractRouletteTipsPanel = void 0;
const UE = require("ue"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    GRID_COUNT = 8;
class PhantomInteractRouletteTipsPanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.Twf = []
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIText]
        ]
    }
    async OnBeforeStartAsync() {
        var t = this.GetItem(1),
            s = this.GetItem(0),
            a = (t.SetUIActive(!1), []);
        for (let e = 0; e < GRID_COUNT; e++) {
            var i = new PhantomGridItem,
                r = LguiUtil_1.LguiUtil.CopyItem(t, s),
                r = i.CreateByActorAsync(r.GetOwner());
            a.push(r), this.Twf.push(i)
        }
        await Promise.all(a);
        for (const e of this.Twf) e.SetUiActive(!0)
    }
    Refresh() {
        var t = ModelManager_1.ModelManager.PhantomInteractModel;
        for (let e = 0; e < this.Twf.length; e++) {
            var s = this.Twf[e],
                a = t.InteractInfoData.EquippedVisionData[e],
                a = t.InteractInfoData.GridItemDataMap.get(a.MonsterId);
            s.SetIcon(a?.IconPath)
        }
    }
}
exports.PhantomInteractRouletteTipsPanel = PhantomInteractRouletteTipsPanel;
class PhantomGridItem extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UITexture]
        ]
    }
    SetIcon(e) {
        var t = this.GetTexture(1);
        e ? (t?.SetUIActive(!0), this.SetTextureByPath(e, t)) : t?.SetUIActive(!1)
    }
}
//# sourceMappingURL=PhantomInteractRouletteTipsPanel.js.map
