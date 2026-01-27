"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WeatherCentralBottomItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../Ui/Base/UiPanelBase"),
    SkipTaskManager_1 = require("../SkipInterface/SkipTaskManager"),
    LguiUtil_1 = require("../Util/LguiUtil");
class WeatherCentralBottomItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.duf = 0, this.muf = void 0, this.cuf = e => {
            e <= 0 ? this.Svt() : LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(8), "WeatherControl_Cooldown", e)
        }, this.p5t = () => {
            this.muf?.()
        }, this.Y8d = () => {
            var e = ConfigManager_1.ConfigManager.WeatherModuleConfig.GetWeatherSwitchConfig(this.duf);
            SkipTaskManager_1.SkipTaskManager.Run(7, e.QuestId)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIArtText],
            [2, UE.UIArtText],
            [3, UE.UIButtonComponent],
            [4, UE.UIItem],
            [5, UE.UIText],
            [6, UE.UIButtonComponent],
            [7, UE.UIItem],
            [8, UE.UIText]
        ], this.BtnBindInfo = [
            [3, this.p5t],
            [6, this.Y8d]
        ]
    }
    SetClickConfirmCallback(e) {
        this.muf = e
    }
    RefreshByConfigId(e) {
        this.duf = e, this.u3e(), this.Svt(), this.beu()
    }
    beu() {
        var e = ConfigManager_1.ConfigManager.WeatherModuleConfig.GetWeatherSwitchConfig(this.duf);
        e && 0 !== e.UnlockCondition && (e = ConfigManager_1.ConfigManager.ConditionConfig.GetConditionGroupConfig(e.UnlockCondition)?.HintText ?? "", this.GetText(5)?.ShowTextNew(e))
    }
    Svt() {
        var e, t = ModelManager_1.ModelManager.WeatherModel.IsWeatherSwitchConfigUnlocked(this.duf),
            i = (this.GetItem(4)?.SetUIActive(!t), this.GetButton(3));
        i?.RootUIComp.SetUIActive(t), t && (t = ModelManager_1.ModelManager.WeatherModel.GetCurrentWeatherSwitchConfigId() === this.duf, e = ModelManager_1.ModelManager.WeatherModel.GetRemainCoolDownTime(), i?.SetSelfInteractive(!t && e <= 0), 0 < e ? this.cuf(e) : this.GetText(8)?.ShowTextNew("WeatherControl_Confirm"))
    }
    u3e() {
        var e = ModelManager_1.ModelManager.WeatherModel.IsCurrentTimeInValidTime(this.duf),
            t = this.GetArtText(1),
            i = this.GetArtText(2);
        e ? i?.SetText(this.fuf()) : (t?.SetText(this.fuf()), i?.SetText(this.guf())), t?.SetUIActive(!e), this.GetItem(7)?.SetUIActive(!e)
    }
    fuf() {
        return ModelManager_1.ModelManager.TimeOfDayModel.GameTime.HourMinuteString
    }
    guf() {
        return ("0" + this.Cuf(this.duf)).slice(-2) + ":00"
    }
    Cuf(e) {
        return ConfigManager_1.ConfigManager.WeatherModuleConfig.GetWeatherSwitchConfig(e).ValidTime[0]
    }
}
exports.WeatherCentralBottomItem = WeatherCentralBottomItem;
//# sourceMappingURL=WeatherCentralBottomItem.js.map