"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ActivityRougeData = void 0;
const Log_1 = require("../../../../../Core/Common/Log"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    ActivityData_1 = require("../../ActivityData");
class ActivityRougeData extends ActivityData_1.ActivityBaseData {
    constructor() {
        super(...arguments), this.qra = !1, this.Mgl = void 0
    }
    set FunctionBtnRedDot(e) {
        this.qra = e, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this
            .Id)
    }
    get FunctionBtnRedDot() {
        return this.qra
    }
    get SeasonData() {
        return this.Mgl
    }
    PhraseEx(e) {
        e = e.Wps;
        e ? (this.Mgl = e.PS_, ModelManager_1.ModelManager.RoguelikeModel.TempCountdown = e.PS_?.dps, this.qra =
            this.GetIfFirstOpen()) : Log_1.Log.CheckError() && Log_1.Log.Error("Roguelike", 58,
            "ActivityRougeData无肉鸽额外数据")
    }
    NeedSelfControlFirstRedPoint() {
        return !1
    }
    get RedPointShowState() {
        return 2 !== this.GetRogueActivityState() && (!!this.GetIfFirstOpen() || !!this.IsUnLock() && !!this
            .GetExDataRedPointShowState())
    }
    GetExtraConfig() {
        return ConfigManager_1.ConfigManager.ActivityRogueConfig.GetActivityUniversalConfig(this.Id)
    }
    GetExDataRedPointShowState() {
        return !!this.GetPreGuideQuestFinishState() && (this.qra || ModelManager_1.ModelManager.RoguelikeModel
            .GetRoguelikeAchievementRedDot() || ModelManager_1.ModelManager.RoguelikeModel
            .CheckHasCanUnlockSkill() || ModelManager_1.ModelManager.RoguelikeModel
            .CheckRoguelikeShopRedDot())
    }
    GetRogueActivityState() {
        return this.CheckIfInOpenTime() ? 0 : 2
    }
    OnQuestStateChange(e, t) {
        this.LocalConfig.PreShowGuideQuest.includes(e) && t === Protocol_1.Aki.Protocol.hTs.a3_ && EventSystem_1
            .EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.Id)
    }
}
exports.ActivityRougeData = ActivityRougeData;
//# sourceMappingURL=ActivityRogueData.js.map
