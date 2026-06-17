"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SheriffArrestPopupView = exports.SheriffArrestPopupViewData = void 0;
const UE = require("ue"),
    TimerSystem_1 = require("../../../../Core/Timer/TimerSystem"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    UiViewData_1 = require("../../../Ui/Define/UiViewData"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    DELAY_CLOSE_TIME = 3e3;
class SheriffArrestPopupViewData extends UiViewData_1.UiViewData {
    constructor() {
        super(...arguments), this.CriminalId = 0
    }
}
exports.SheriffArrestPopupViewData = SheriffArrestPopupViewData;
class SheriffArrestPopupView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.IRe = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText],
            [2, UE.UITexture]
        ]
    }
    OnStart() {
        var e, i = this.OpenParam;
        i && (e = ModelManager_1.ModelManager.SheriffModel.GetCriminalInfo(i.CriminalId)
            .Identity, i = ConfigManager_1.ConfigManager.SheriffConfig?.GetCriminalConfigById(i.CriminalId),
            i = (i = ConfigManager_1.ConfigManager.RewardConfig.GetDropPackage(i?.DropId ?? 0)) ? Array
            .from(i.DropPreview.values())[0] ?? 0 : 0, LguiUtil_1.LguiUtil.TrySetLocalTextNew(this.GetText(
                1), "Sheriff_HudDesc_8", i), i = ConfigManager_1.ConfigManager.SheriffConfig
            ?.GetIdentityConfigById(e), LguiUtil_1.LguiUtil.TrySetLocalTextNew(this.GetText(0), i?.Name), i
            ?.IconConfirm) && this.SetTextureByPath(i.IconConfirm, this.GetTexture(2))
    }
    OnAfterPlayStartSequence() {
        this.IRe = TimerSystem_1.TimerSystem.Delay(() => {
            this.IRe = void 0, this.CloseMe()
        }, DELAY_CLOSE_TIME)
    }
    OnBeforeDestroy() {
        void 0 !== this.IRe && (TimerSystem_1.TimerSystem.Remove(this.IRe), this.IRe = void 0)
    }
}
exports.SheriffArrestPopupView = SheriffArrestPopupView;
//# sourceMappingURL=SheriffArrestPopupView.js.map
