"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballItemTipsComponentContentComponent = exports.PinballItemTipComponent = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../../../../../Core/Common/CustomPromise"),
    GlobalData_1 = require("../../../../../../GlobalData"),
    ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase"),
    ItemTipsMaterialComponent_1 = require("../../../../../Common/ItemTips/SubComponents/ItemTipsMaterialComponent"),
    LevelSequencePlayer_1 = require("../../../../../Common/LevelSequencePlayer"),
    LguiUtil_1 = require("../../../../../Util/LguiUtil");
class PinballItemTipComponent extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.SPe = void 0, this.zz = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        this.zz = new PinballItemTipsComponentContentComponent, await this.zz.CreateByActorAsync(this.GetItem(0)
            .GetOwner())
    }
    OnStart() {
        this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem)
    }
    OnBeforeShow() {
        this.bco()
    }
    bco() {
        this.SPe?.PlaySequencePurely("Start")
    }
    async PlayCloseSequence() {
        var e = new CustomPromise_1.CustomPromise;
        await this.SPe.PlaySequenceAsync("Close", e)
    }
    Refresh(e) {
        this.zz?.Refresh(e)
    }
}
exports.PinballItemTipComponent = PinballItemTipComponent;
class PinballItemTipsComponentContentComponent extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.SubComponent = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UITexture],
            [2, UE.UITexture],
            [3, UE.UINiagara],
            [4, UE.UIItem],
            [5, UE.UIText],
            [6, UE.UITexture],
            [7, UE.UIItem]
        ]
    }
    OnStart() {
        this.GetTexture(1)
            .SetUIActive(!1), this.SubComponent = new ItemTipsMaterialComponent_1.TipsMaterialComponent(this
                .GetItem(4))
    }
    Refresh(e) {
        this._xt(e), this.SubComponent.Refresh(e), this.SetActive(!0)
    }
    _xt(e) {
        this.ZC1(e), this.e01(e), this.t01(e), this.uxt(e.ConfigId)
    }
    ZC1(e) {
        var t, i = this.GetText(0);
        e.IsQualityByType ? i.SetUIActive(!1) : (t = ConfigManager_1.ConfigManager.ItemConfig.GetQualityConfig(e
                .QualityId), t = UE.Color.FromHex(t.TypeADropColor), this.GetText(0)
            .SetColor(t), LguiUtil_1.LguiUtil.SetLocalTextNew(i, e.Title))
    }
    e01(e) {
        var t = this.GetItem(7);
        e.IsQualityByType ? t.SetUIActive(!1) : (e = ConfigManager_1.ConfigManager.InventoryConfig
            .GetItemQualityConfig(e.QualityId), e = UE.Color.FromHex(e.TypeAItemTipsEffectColor), t
            .SetColor(e), t.SetUIActive(!0))
    }
    t01(e) {
        this.GetTexture(2)
            .SetUIActive(!1), this.GetTexture(6)
            .SetUIActive(!1);
        let t = this.GetTexture(2);
        e.IsShowIconBig() && (t = this.GetTexture(6)), e.IsIconByType ? t.SetUIActive(!1) : (t.SetUIActive(!0),
            this.SetItemIcon(t, e.ConfigId))
    }
    uxt(e) {
        var t = this.GetText(5);
        GlobalData_1.GlobalData.IsPlayInEditor ? (LguiUtil_1.LguiUtil.SetLocalText(t, "CommonTipsDebugItemId",
            e), t.SetUIActive(!0)) : t.SetUIActive(!1)
    }
}
exports.PinballItemTipsComponentContentComponent = PinballItemTipsComponentContentComponent;
//# sourceMappingURL=PinballItemTipComponent.js.map
