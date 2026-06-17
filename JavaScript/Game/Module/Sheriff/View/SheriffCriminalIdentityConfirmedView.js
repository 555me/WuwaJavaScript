"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SheriffCriminalIdentityConfirmedView = exports.SheriffCriminalIdentityConfirmedViewData = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    UiViewData_1 = require("../../../Ui/Define/UiViewData"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    SheriffDefine_1 = require("../SheriffDefine");
class SheriffCriminalIdentityConfirmedViewData extends UiViewData_1.UiViewData {
    constructor() {
        super(...arguments), this.BoardId = 0
    }
}
exports.SheriffCriminalIdentityConfirmedViewData = SheriffCriminalIdentityConfirmedViewData;
class SheriffCriminalIdentityConfirmedView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.pFe = () => {
            this.CloseMe()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UITexture],
            [2, UE.UIText],
            [3, UE.UIText],
            [4, UE.UIText],
            [5, UE.UIText],
            [6, UE.UIText]
        ], this.BtnBindInfo = [
            [0, this.pFe]
        ]
    }
    OnStart() {
        var i, e = this.OpenParam;
        e && (e = ConfigManager_1.ConfigManager.SheriffConfig?.GetIdentityConfigById(e.BoardId), LguiUtil_1
            .LguiUtil.TrySetLocalTextNew(this.GetText(3), e?.Name), LguiUtil_1.LguiUtil.TrySetLocalTextNew(
                this.GetText(4), e?.Accusal), LguiUtil_1.LguiUtil.TrySetLocalTextNew(this.GetText(5), e
                ?.Witness), i = SheriffDefine_1.sheriffCriminalIdentityTxt[e?.IdentityState ?? 0] ?? "",
            LguiUtil_1.LguiUtil.TrySetLocalTextNew(this.GetText(6), i), e?.IconListData && this
            .SetTextureByPath(e.IconListData, this.GetTexture(1)), i = ConfigManager_1.ConfigManager
            .SheriffConfig?.GetCriminalConfigById(e?.CriminalId ?? 0), e = ConfigManager_1.ConfigManager
            .RewardConfig.GetDropPackage(i?.DropId ?? 0)
            ?.DropPreview.values()
            .next()
            .value ?? 0, i = ModelManager_1.ModelManager.PayShopModel.GetPayShopInfoMoney(ModelManager_1
                .ModelManager.SheriffModel.ShopId), i = (i = ConfigManager_1.ConfigManager.InventoryConfig
                .GetItemConfigData(i[0] ?? 0)) ? i.Icon : "", LguiUtil_1.LguiUtil.TrySetLocalTextNew(this
                .GetText(2), "Sheriff_HudDesc_7", i, e))
    }
}
exports.SheriffCriminalIdentityConfirmedView = SheriffCriminalIdentityConfirmedView;
//# sourceMappingURL=SheriffCriminalIdentityConfirmedView.js.map
