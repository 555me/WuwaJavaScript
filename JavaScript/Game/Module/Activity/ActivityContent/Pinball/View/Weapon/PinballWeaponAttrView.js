"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballWeaponAttrView = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../../../Core/Common/Log"),
    ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase"),
    GridProxyAbstract_1 = require("../../../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../../../Util/LguiUtil");
class PinballWeaponAttrView extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.PropLayout = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIScrollViewWithScrollbarComponent],
            [1, UE.UIVerticalLayout],
            [2, UE.UIItem],
            [3, UE.UIText],
            [4, UE.UIText]
        ]
    }
    OnStart() {
        this.PropLayout = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(1), () => {
                return new PinballWeaponPropItemView
            }), this.GetItem(2)
            ?.SetUIActive(!1)
    }
    Refresh(e) {
        this.PropLayout?.RefreshByData(e.PropList);
        var i = ConfigManager_1.ConfigManager.PinballConfig?.GetPinballWeaponMainEntryConfigById(e.MainEntryId);
        i ? (LguiUtil_1.LguiUtil.TrySetLocalTextNew(this.GetText(3), i.ProperDesc, ...i.ProperVal), (i =
            ConfigManager_1.ConfigManager.PinballConfig?.GetPinballWeaponSubEntryConfigById(e
                .SubEntryId)) ? LguiUtil_1.LguiUtil.TrySetLocalTextNew(this.GetText(4), i.ProperDesc,
            ...i.ProperVal) : Log_1.Log.CheckError() && Log_1.Log.Error("PinballBattle", 87,
            "武器副词条配置不存在", ["Id", e.SubEntryId])) : Log_1.Log.CheckError() && Log_1.Log.Error(
            "PinballBattle", 87, "武器主词条配置不存在", ["Id", e.MainEntryId])
    }
}
exports.PinballWeaponAttrView = PinballWeaponAttrView;
class PinballWeaponPropItemView extends GridProxyAbstract_1.GridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText],
            [2, UE.UITexture],
            [3, UE.UISprite]
        ]
    }
    Refresh(e) {
        var i, t, r = ConfigManager_1.ConfigManager.PinballConfig?.GetPinballWeaponAttrConfigById(e);
        r ? (i = ConfigManager_1.ConfigManager.PinballConfig?.GetPinballPropertyIndexConfigById(r.ProperKey)) ?
            (LguiUtil_1.LguiUtil.TrySetLocalTextNew(this.GetText(0), i.Name), t = i.IsPercent ? r.ProperVal +
                "%" : r.ProperVal.toString(), this.GetText(1)
                ?.SetText(t), this.TrySetTextureByPath(i.Icon, this.GetTexture(2))) : Log_1.Log.CheckError() &&
            Log_1.Log.Error("PinballBattle", 87, "属性索引配置不存在", ["Id", r.ProperKey]) : Log_1.Log.CheckError() &&
            Log_1.Log.Error("PinballBattle", 87, "武器属性配置不存在", ["Id", e])
    }
}
//# sourceMappingURL=PinballWeaponAttrView.js.map
