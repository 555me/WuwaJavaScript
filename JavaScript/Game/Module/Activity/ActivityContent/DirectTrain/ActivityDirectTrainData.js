"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ActivityDirectTrainData = exports.ActivityDirectTrainProParam = void 0;
const Log_1 = require("../../../../../Core/Common/Log"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    LocalStorage_1 = require("../../../../Common/LocalStorage"),
    LocalStorageDefine_1 = require("../../../../Common/LocalStorageDefine"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    ActivityData_1 = require("../../ActivityData"),
    ActivityDirectTrainHelper_1 = require("./ActivityDirectTrainHelper");
class ActivityDirectTrainProParam {
    constructor() {
        this.ActivityDataList = [], this.ForceRemindIndex = void 0
    }
    static LoadDataFromModel() {
        var e = new ActivityDirectTrainProParam;
        return e.ActivityDataList = ModelManager_1.ModelManager.ActivityDirectTrainModel.ActivityDataList, e.ForceRemindIndex = ModelManager_1.ModelManager.ActivityDirectTrainModel.ForceRemindIndex, e
    }
}
exports.ActivityDirectTrainProParam = ActivityDirectTrainProParam;
class ActivityDirectTrainData extends ActivityData_1.ActivityBaseData {
    constructor() {
        super(...arguments), this.DPl = void 0
    }
    PhraseEx(e) {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("ActivityDirectTrain", 63, "[剧情直通车]PhraseEx()->", ["直通车数据, data:", e]), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.ActivityDirectTrainDataUpdate), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.ActivityDirectTrainRedDotUpdate, this.Id)
    }
    get HaveDisplayedGotoRedDot() {
        var e;
        return void 0 === this.DPl && (e = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.DirectTrainGotoRedDotHaveDisplayedByActId) ?? new Set, this.DPl = e.has(this.Id)), this.DPl
    }
    set HaveDisplayedGotoRedDot(e) {
        var t;
        this.DPl !== e && ((this.IsUnLock() || ActivityDirectTrainHelper_1.ActivityDirectTrainHelper.IsProOpen) && (t = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.DirectTrainGotoRedDotHaveDisplayedByActId) ?? new Set, e ? t.add(this.Id) : t.delete(this.Id), LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.DirectTrainGotoRedDotHaveDisplayedByActId, t)), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.ActivityDirectTrainRedDotUpdate, this.Id), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.Id)), this.DPl = e
    }
    IsShowRedDot() {
        return !this.GetExDataFinishShowState() && !this.HaveDisplayedGotoRedDot && this.IsUnLock()
    }
    get RedPointShowState() {
        if (!this.CheckIfInShowTime()) return !1;
        try {
            return this.IsShowRedDot()
        } catch (e) {
            return e instanceof Error && Log_1.Log.CheckError() && Log_1.Log.ErrorWithStack("Activity", 37, "[Activity] 活动红点异常", e, ["id", this.Id], ["error", e.message]), !1
        }
    }
    GetExDataFinishShowState() {
        var e = ModelManager_1.ModelManager.ActivityDirectTrainModel.GetSkipQuestId(this.Id);
        return 3 === ModelManager_1.ModelManager.QuestNewModel.GetQuestState(e)
    }
}
exports.ActivityDirectTrainData = ActivityDirectTrainData;
//# sourceMappingURL=ActivityDirectTrainData.js.map