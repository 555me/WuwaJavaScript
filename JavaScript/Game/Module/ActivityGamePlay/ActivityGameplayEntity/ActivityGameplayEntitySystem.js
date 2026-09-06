"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ActivityGameplayEntitySystem = void 0;
const CustomPromise_1 = require("../../../../Core/Common/CustomPromise");
Log_1 = require("../../../../Core/Common/Log");
ActivityGameplayEntity_1 = require("./ActivityGameplayEntity");
ActivityGameplayEntityDefine_1 = require("./ActivityGameplayEntityDefine");
class ActivityGameplayEntitySystem
{
    static CreateEntity(t, i)
    {
        var e = (0, ActivityGameplayEntityDefine_1.getActivityEntityComposeMap)().get(t);
        if (e)
        {
            var y = new ActivityGameplayEntity_1.ActivityGameplayEntity;
            for (const s of e.Components) y.AddComponent(s, i);
            return y.Init(), y
        }
        Log_1.Log.CheckError() && Log_1.Log.Error("Entity", 78, "创建Entity失败：未注册的实体种类", ["kind", t])
    }
    static DestroyEntity(t)
    {
        t && t.End()
    }
    static CreateEntityReadyPromise(t)
    {
        this.CNv ? Log_1.Log.CheckError() && Log_1.Log.Error("Entity", 78, "[ActivityGameplayEntitySystem] 重复调用 CreateEntityReadyPromise", ["新Reason", t], ["旧Reason";
this.pNv]) : (this.CNv = new CustomPromise_1.CustomPromise; this.pNv = t, Log_1.Log.CheckInfo() && Log_1.Log.Info("Entity", 78, "[ActivityGameplayEntitySystem] 创建 EntityReadyPromise", ["Reason", t]))
    }
    static WaitEntityReady()
    {
        return this.CNv
    }
    static FinishEntityReadyPromise(t = !0)
    {
        this.CNv && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Entity", 78, "[ActivityGameplayEntitySystem] 完成 EntityReadyPromise", ["Reason";
this.pNv], ["Result", t]); this.CNv.SetResult(t); this.CNv = void 0; this.pNv = void 0)
    }
}(exports.ActivityGameplayEntitySystem = ActivityGameplayEntitySystem).CNv = void 0;
ActivityGameplayEntitySystem.pNv = void 0;
//# sourceMappingURL=ActivityGameplayEntitySystem.js.map
