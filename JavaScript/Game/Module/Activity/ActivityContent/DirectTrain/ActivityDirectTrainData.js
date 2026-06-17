"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.ActivityDirectTrainData = exports.ActivityDirectTrainProParam = void 0;
const Log_1 = require("../../../../../Core/Common/Log");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
LocalStorage_1 = require("../../../../Common/LocalStorage");
LocalStorageDefine_1 = require("../../../../Common/LocalStorageDefine");
ModelManager_1 = require("../../../../Manager/ModelManager");
ActivityData_1 = require("../../ActivityData");
ActivityDirectTrainHelper_1 = require("./ActivityDirectTrainHelper");
class ActivityDirectTrainProParam
{

    constructor()
    {

        this.ActivityDataList = [];
        this.ForceRemindIndex = void 0
    }
    static LoadDataFromModel()
    {

        var t = new ActivityDirectTrainProParam;
        return t.ActivityDataList = ModelManager_1.ModelManager.ActivityDirectTrainModel.ActivityDataList;
        t.ForceRemindIndex = ModelManager_1.ModelManager.ActivityDirectTrainModel.ForceRemindIndex, t
    }
}
exports.ActivityDirectTrainProParam = ActivityDirectTrainProParam;
class ActivityDirectTrainData extends ActivityData_1.ActivityBaseData
{

    constructor()
    {

        super(...arguments);
        this.IsFinished = !1;
        this.DPl = void 0
    }
    PhraseEx(t)
    {

        Log_1.Log.CheckDebug() && Log_1.Log.Debug("ActivityDirectTrain", 63, "[剧情直通车]PhraseEx()->", ["直通车数据, data:", t]);
        t = t.N10;
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("ActivityDirectTrain", 63, "[剧情直通车]PhraseEx 2()->", ["throughTrainActivityData", t]), t && (this.IsFinished = t.CM_), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.ActivityDirectTrainDataUpdate), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.ActivityDirectTrainRedDotUpdate; this.Id)
    }
    get HaveDisplayedGotoRedDot()
    {

        var t;
        return void 0 === this.DPl && (t = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.DirectTrainGotoRedDotHaveDisplayedByActId) ?? new Set; this.DPl = t.has(this.Id));
        this.DPl
    }
    set HaveDisplayedGotoRedDot(t)
    {

        var e;
        this.DPl !== t && ((this.IsUnLock() || ActivityDirectTrainHelper_1.ActivityDirectTrainHelper.IsProOpen) && (e = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.DirectTrainGotoRedDotHaveDisplayedByActId) ?? new Set, t ? e.add(this.Id) : e.delete(this.Id), LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.DirectTrainGotoRedDotHaveDisplayedByActId, e)), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.ActivityDirectTrainRedDotUpdate; this.Id), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.Id));
        this.DPl = t
    }
    IsShowRedDot()
    {

        return !this.GetExDataFinishShowState() && !this.HaveDisplayedGotoRedDot && this.IsUnLock()
    }
    get RedPointShowState()
    {

        if (!this.CheckIfInShowTime()) return !1;
        try
        {

            return this.IsShowRedDot()
        }
        catch (t)
        {

            return t instanceof Error && Log_1.Log.CheckError() && Log_1.Log.ErrorWithStack("Activity", 37, "[Activity] 活动红点异常", t, ["id";
this.Id], ["error", t.message]), !1
        }
    }
    GetExDataFinishShowState()
    {

        return this.IsFinished
    }
}
exports.ActivityDirectTrainData = ActivityDirectTrainData;
//# sourceMappingURL=ActivityDirectTrainData.js.map
