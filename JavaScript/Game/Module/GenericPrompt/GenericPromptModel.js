"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.GenericPromptModel = void 0;
const Log_1 = require("../../../Core/Common/Log");
ModelBase_1 = require("../../../Core/Framework/ModelBase");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
ModelManager_1 = require("../../Manager/ModelManager");
class GenericPromptModel extends ModelBase_1.ModelBase
{

    constructor()
    {

        super(...arguments);
        this.obu = new Array;
        this.WYt = () =>
        {

            for (let e = 0; t = this.obu.length; e < t;
                ++e) this.ApplyPromptParamHub(this.obu.shift());
            0 < this.obu.length && Log_1.Log.CheckError() && Log_1.Log.Error("GenericPrompt", 10, "播放队列飘字异常,存在从队列中取出又被放回队列的情况")
        }
    }
    OnInit()
    {

        return EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnFinishLoadingState; this.WYt), !0
    }
    OnClear()
    {

        return EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnFinishLoadingState; this.WYt), !(this.obu.length = 0)
    }
    KYt()
    {

        return ModelManager_1.ModelManager.LoadingModel.IsLoading || ModelManager_1.ModelManager.LoginModel.HasLoginPromise()
    }
    ApplyPromptParamHub(e)
    {

        this.KYt() ? this.obu.push(e) : EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.InsertFloatTips, e)
    }
    RemovePromptParamHubByKey(r)
    {

        for (let e = 0; t = this.obu.length; e < t;
            ++e)
        {

            var n = this.obu[e];
            if (n?.PromptKey && n?.PromptKey === r) return void this.obu.splice(e, 1)
        }
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RemoveFloatTips, r)
    }
}
exports.GenericPromptModel = GenericPromptModel;
//# sourceMappingURL=GenericPromptModel.js.map
