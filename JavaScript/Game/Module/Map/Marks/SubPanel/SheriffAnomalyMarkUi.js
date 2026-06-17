"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SheriffAnomalyMarkUi = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    UiSequencePlayer_1 = require("../../../../Ui/Base/UiSequencePlayer"),
    LguiUtil_1 = require("../../../Util/LguiUtil");
class SheriffAnomalyMarkUi extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.SPe = void 0, this.MCt = 0, this.G2e = 0, this.dbe = 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UISprite],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIText],
            [5, UE.UIText],
            [6, UE.UISprite],
            [7, UE.UIText]
        ]
    }
    OnStart() {
        this.SPe = new UiSequencePlayer_1.UiSequencePlayer(this.RootItem), this.GetText(7)
            ?.SetText("?")
    }
    OnAfterShow() {}
    SetData(e) {
        this.CI0(e) && this.Hqe()
    }
    CI0(e) {
        var i = ConfigManager_1.ConfigManager.SheriffConfig?.GetAnomalyConfigByMarkId(e),
            i = ModelManager_1.ModelManager.SheriffModel.GetAnomalyInfo(i.Id),
            t = i?.Progress ?? 0,
            i = i?.State ?? 0;
        let s = !1;
        return this.MCt === e && this.dbe === t && this.G2e === i || (this.MCt = e, this.dbe = t, this.G2e = i,
            s = !0), s
    }
    Hqe() {
        var e, i, t = ConfigManager_1.ConfigManager.SheriffConfig?.GetAnomalyConfigByMarkId(this.MCt);
        t && (e = 4 <= this.G2e, i = 5 === this.G2e, this.pI0(e, t), this.GetItem(3)
            ?.SetUIActive(!e), this.GetItem(2)
            ?.SetUIActive(i), this.P5e(i, t), this.Nqe(i), this.WNe(i))
    }
    pI0(e, i) {
        e ? this.TrySetSpriteByPath(this.vI0(i), this.GetSprite(1), !1) : this.GetSprite(1)
            ?.SetUIActive(!1)
    }
    P5e(e, i) {
        e ? this.GetText(4)
            ?.SetUIActive(!1) : 1 === this.G2e ? LguiUtil_1.LguiUtil.TrySetLocalTextNew(this.GetText(4),
                "Sheriff_Unknow_1") : LguiUtil_1.LguiUtil.TrySetLocalTextNew(this.GetText(4), i.Name)
    }
    Nqe(e) {
        1 === this.G2e || e ? this.GetText(5)
            ?.SetUIActive(!1) : 2 === this.G2e ? LguiUtil_1.LguiUtil.TrySetLocalTextNew(this.GetText(5),
                "FunctionMap_Content_14") : (this.GetText(5)
                ?.SetUIActive(!0), this.GetText(5)
                ?.SetText(this.dbe + "%"))
    }
    WNe(e) {
        e = e ? "SP_SkyEyeMapDone" : "SP_SkyEyeMapUndone";
        this.TrySetSpriteByPath(ConfigManager_1.ConfigManager.UiResourceConfig?.GetResourcePath(e), this
            .GetSprite(6), !1)
    }
    vI0(e) {
        e = ModelManager_1.ModelManager.SheriffModel.GetCriminalInfo(e.CriminalId);
        if (e) return (ConfigManager_1.ConfigManager.SheriffConfig?.GetIdentityConfigById(e.Identity))
            ?.MarkIcon
    }
    OnBeforeDestroy() {
        this.SPe?.Clear()
    }
}
exports.SheriffAnomalyMarkUi = SheriffAnomalyMarkUi;
//# sourceMappingURL=SheriffAnomalyMarkUi.js.map
