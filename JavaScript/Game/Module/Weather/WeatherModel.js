"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WeatherModel = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    Time_1 = require("../../../Core/Common/Time"),
    CommonDefine_1 = require("../../../Core/Define/CommonDefine"),
    CommonParamById_1 = require("../../../Core/Define/ConfigCommon/CommonParamById"),
    ObservatoryAll_1 = require("../../../Core/Define/ConfigQuery/ObservatoryAll"),
    ModelBase_1 = require("../../../Core/Framework/ModelBase"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    LocalStorage_1 = require("../../Common/LocalStorage"),
    LocalStorageDefine_1 = require("../../Common/LocalStorageDefine"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    ObservatoryModule_1 = require("./ObservatoryModule"),
    WeatherActor_1 = require("./WeatherActor");
class WeatherModel extends ModelBase_1.ModelBase {
        constructor() {
            super(...arguments), this.Oto = 0, this.Edf = new Set, this.zPf = void 0, this.gtg = void 0, this.ehg =
                void 0, this.LastSwitchTime = 0, this.TimeSwitchConfirmNeedShow = !0, this.WDf = void 0, this.Ctg =
                void 0
        }
        get CurrentWeatherId() {
            return this.Oto
        }
        GetCurrentWeatherType() {
            return 0 === this.Oto ? 0 : ConfigManager_1.ConfigManager.WeatherModuleConfig.GetWeatherType(this.Oto)
        }
        SetCurrentWeatherId(e) {
            this.Oto = e
        }
        GetWorldWeatherActor() {
            return WeatherModel.$ko
        }
        get JPf() {
            if (void 0 === this.zPf) {
                this.zPf = new Set;
                for (const e of LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
                        .WeatherCentralClicked) ?? []) this.zPf.add(e)
            }
            return this.zPf
        }
        GetSwitchConfigIdByWeatherId(e) {
            if (void 0 === this.gtg) {
                this.gtg = new Map;
                for (const t of ConfigManager_1.ConfigManager.WeatherModuleConfig.GetWeatherSwitchConfigAll()) t
                    .Weather.forEach(e => {
                        this.gtg.set(e, t.Id)
                    })
            }
            return this.gtg.get(e) ?? 0
        }
        GetCurrentWeatherSwitchConfigId() {
            var e = ModelManager_1.ModelManager.AreaModel.GetCurrentAreaId(),
                e = ConfigManager_1.ConfigManager.AreaConfig.GetLevelOneAreaId(e);
            return this.IsInValidArea(e) ? this.GetSwitchConfigIdByWeatherId(this.CurrentWeatherId) : 0
        }
        IsInValidArea(e) {
            if (void 0 === this.ehg) {
                this.ehg = new Set;
                for (const t of ObservatoryAll_1.configObservatoryAll.GetConfigList()) this.ehg.add(t.AreaId)
            }
            return this.ehg.has(e)
        }
        IsWeatherBanArea(e, t) {
            e = ConfigManager_1.ConfigManager.WeatherModuleConfig.GetWeatherSwitchConfig(e);
            return !!e && e.BanAreaList.includes(t)
        }
        IsCurrentTimeInValidTime(e) {
            var t = ModelManager_1.ModelManager.TimeOfDayModel.GameTime.Hour,
                [e, r] = ConfigManager_1.ConfigManager.WeatherModuleConfig.GetWeatherSwitchConfig(e)
                .ValidTime;
            return e <= r ? e <= t && t <= r : e <= t || t <= r
        }
        GetAccelerateWeatherTime(e) {
            if (this.IsCurrentTimeInValidTime(e)) return 0;
            var t = ModelManager_1.ModelManager.TimeOfDayModel.GameTime.Hour,
                e = ConfigManager_1.ConfigManager.WeatherModuleConfig.GetWeatherSwitchConfig(e)
                .ValidTime[0];
            let r = e - t;
            return r < 0 && (r += CommonDefine_1.HOUR_PER_DAY), Log_1.Log.CheckInfo() && Log_1.Log.Info("Weather",
                90, "当前小时:" + t + " 目标小时:" + e + " 相差小时数:" + r), r * CommonDefine_1.SECOND_PER_HOUR
        }
        SetUnlockedWeatherSwitchConfigIdList(e) {
            this.Edf.clear();
            for (const t of e) this.Edf.add(t);
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnWeatherCentralRedDotUpdate)
        }
        AddUnlockedWeatherSwitchConfigId(e) {
            this.Edf.add(e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnWeatherCentralRedDotUpdate)
        }
        IsWeatherSwitchConfigUnlocked(e) {
            return this.Edf.has(e)
        }
        HasAnyNewWeather() {
            var e = this.Edf?.size ?? 0;
            return this.JPf.size < e
        }
        IsWeatherClicked(e) {
            return this.JPf.has(e)
        }
        RecordWeatherClicked(e) {
            this.JPf.add(e), LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
                .WeatherCentralClicked, [...this.JPf.values()]), EventSystem_1.EventSystem.Emit(EventDefine_1
                .EEventName.OnWeatherCentralRedDotUpdate)
        }
        RecordSwitchTime() {
            this.LastSwitchTime = Time_1.Time.WorldTime
        }
        GetRemainCoolDownTime() {
            var e = (Time_1.Time.WorldTime - this.LastSwitchTime) * CommonDefine_1.SECOND_PER_MILLIONSECOND,
                t = CommonParamById_1.configCommonParamById.GetIntConfig("WeatherControlCoolDown");
            return Math.ceil(t - e)
        }
        CanSwitchWeather() {
            return this.GetRemainCoolDownTime() <= 0
        }
        get ObservatoryModule() {
            return void 0 === this.WDf && (this.WDf = new ObservatoryModule_1.ObservatoryModule), this.WDf
        }
        get TargetWeatherSwitchConfigId() {
            var e;
            if (void 0 !== this.Ctg) return e = this.Ctg, this.Ctg = void 0, e
        }
        SetTargetWeatherSwitchConfigId(e) {
            this.Ctg = e
        }
    }(exports.WeatherModel = WeatherModel)
    .$ko = new WeatherActor_1.WeatherActor;
//# sourceMappingURL=WeatherModel.js.map
