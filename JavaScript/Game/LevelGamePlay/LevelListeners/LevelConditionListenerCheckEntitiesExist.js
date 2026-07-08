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
        this.zEv = new Map;
        this.eMm = (...e) =>
        {
            var t = e[1];
            this.JEv(t?.PbDataId) && this.ZEv(t.PbDataId, !0, LevelGeneralContextDefine_1.ClientEventContext.Create(EventDefine_1.EEventName.AddEntity, ...e))
        };
        this.tMm = (...e) =>
        {
            var t = e[1];
            this.JEv(t?.PbDataId) && this.ZEv(t.PbDataId, !1, LevelGeneralContextDefine_1.ClientEventContext.Create(EventDefine_1.EEventName.RemoveEntity, ...e))
        }
    }
    OnListen(e, t, i)
    {
        this.zEv.clear();
        for (const s of e.EntityIds)
        {
            var n = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(s);
            n = (n?.Valid && n?.Entity?.Valid) ?? !1;
            this.zEv.set(s, n)
        }
        Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelCondition", 79, "[CheckEntitiesExist] 开始监听, 初始化缓存", ["EntityIds", e.EntityIds], ["IsExist", e.IsExist], ["IsFinishLoading", e.IsFinishLoading], ["InitCache", Array.from(this.zEv.entries())]), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.AddEntity; this.eMm) || EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.AddEntity; this.eMm), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.RemoveEntity; this.tMm) || EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RemoveEntity; this.tMm)
    }
    OnUnListen()
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelCondition", 79, "[CheckEntitiesExist] 取消监听", ["EntityIds";
this.ListeningInfo?.EntityIds]);
        this.zEv.clear(), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.AddEntity; this.eMm) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.AddEntity; this.eMm), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.RemoveEntity; this.tMm) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RemoveEntity; this.tMm)
    }
    JEv(e)
    {
        return void 0 !== e && this.zEv.has(e)
    }
    ZEv(e, t, i)
    {
        var n;
        s = this.zEv.get(e);
        s !== t && (Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelCondition", 79, "[CheckEntitiesExist] 实体存在状态变化", ["PbDataId", e], ["OldExist", s], ["NewExist", t]); this.zEv.set(e, t); n = this.ListeningInfo, (s = this.eIv(n, e, s)) !== (t = this.eIv(n, e, t))) && (Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelCondition", 79, "[CheckEntitiesExist] 条件结果变化, 触发回调", ["EntityIds", n.EntityIds], ["OldConditionResult", s], ["NewConditionResult", t], ["ChangedEntity", e]); this.Callback?.(i))
    }
    eIv(e, t, i)
    {
        for (const n of e.EntityIds)
            if ((n === t ? i : this.zEv.get(n) ?? !1) !== e.IsExist) return !1;
        return !0
    }
}
exports.LevelConditionListenerCheckEntitiesExist = LevelConditionListenerCheckEntitiesExist;
//# sourceMappingURL=LevelConditionListenerCheckEntitiesExist.js.map
