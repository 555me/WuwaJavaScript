"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LevelConditionListenerCheckEntitiesExist = void 0;
const Log_1 = require("../../../Core/Common/Log");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
ModelManager_1 = require("../../Manager/ModelManager");
LevelGeneralContextDefine_1 = require("../LevelGeneralContextDefine");
LevelListenerBase_1 = require("./LevelListenerBase");
class LevelConditionListenerCheckEntitiesExist extends LevelListenerBase_1.LevelListenerBase
{
    constructor()
    {
        super(...arguments);
        this.B6v = new Map;
        this.eMm = (...e) =>
        {
            var t = e[1];
            this.k6v(t?.PbDataId) && this.G6v(t.PbDataId, !0, LevelGeneralContextDefine_1.ClientEventContext.Create(EventDefine_1.EEventName.AddEntity, ...e))
        };
        this.tMm = (...e) =>
        {
            var t = e[1];
            this.k6v(t?.PbDataId) && this.G6v(t.PbDataId, !1, LevelGeneralContextDefine_1.ClientEventContext.Create(EventDefine_1.EEventName.RemoveEntity, ...e))
        }
    }
    OnListen(e, t, i)
    {
        this.B6v.clear();
        for (const s of e.EntityIds)
        {
            var n = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(s);
            n = (n?.Valid && n?.Entity?.Valid) ?? !1;
            this.B6v.set(s, n)
        }
        Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelCondition", 80, "[CheckEntitiesExist] 开始监听, 初始化缓存", ["EntityIds", e.EntityIds], ["IsExist", e.IsExist], ["IsFinishLoading", e.IsFinishLoading], ["InitCache", Array.from(this.B6v.entries())]), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.AddEntity; this.eMm) || EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.AddEntity; this.eMm), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.RemoveEntity; this.tMm) || EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RemoveEntity; this.tMm)
    }
    OnUnListen()
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelCondition", 80, "[CheckEntitiesExist] 取消监听", ["EntityIds";
this.ListeningInfo?.EntityIds]);
        this.B6v.clear(), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.AddEntity; this.eMm) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.AddEntity; this.eMm), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.RemoveEntity; this.tMm) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RemoveEntity; this.tMm)
    }
    k6v(e)
    {
        return void 0 !== e && this.B6v.has(e)
    }
    G6v(e, t, i)
    {
        var n;
        s = this.B6v.get(e);
        s !== t && (Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelCondition", 80, "[CheckEntitiesExist] 实体存在状态变化", ["PbDataId", e], ["OldExist", s], ["NewExist", t]); this.B6v.set(e, t); n = this.ListeningInfo, (s = this.q6v(n, e, s)) !== (t = this.q6v(n, e, t))) && (Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelCondition", 80, "[CheckEntitiesExist] 条件结果变化, 触发回调", ["EntityIds", n.EntityIds], ["OldConditionResult", s], ["NewConditionResult", t], ["ChangedEntity", e]); this.Callback?.(i))
    }
    q6v(e, t, i)
    {
        for (const n of e.EntityIds)
            if ((n === t ? i : this.B6v.get(n) ?? !1) !== e.IsExist) return !1;
        return !0
    }
}
exports.LevelConditionListenerCheckEntitiesExist = LevelConditionListenerCheckEntitiesExist;
//# sourceMappingURL=LevelConditionListenerCheckEntitiesExist.js.map
