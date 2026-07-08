"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.KscSubModelBase = void 0;
const EventDefine_1 = require("../Common/Event/EventDefine");
EventSystem_1 = require("../Common/Event/EventSystem");
UiAsyncTaskManager_1 = require("../Ui/Base/UiAsyncTaskManager");
KscHeadStateData_1 = require("./UI/KscHeadStateData");
class KscSubModelBase
{
    constructor()
    {
        this.KscGameplayType = 0;
        this.PropertyConfigs = new Map;
        this.SkillDataDt = new Map;
        this.EntityDataDt = new Map;
        this.dRu = new Map;
        this.EntityProcessMgr = new UiAsyncTaskManager_1.UiAsyncTaskManager(!0);
        this.KscEntities = new Map;
        this.DamageIds = new Map;
        this.KscPlayerEntity = void 0;
        this.KscPlayerCreatureDataId = 0;
        this.KscPlayerEntityId = 0;
        this.KscPlayerHeadStateData = void 0;
        this.NextPlayerHpSyncTime = 0;
        this.IsHpModify = !1;
        this.KscInitState = 0;
        this.KfcAlgorithm = void 0
    }
    GetSkillDtPath()
    {
        return ""
    }
    GetEntityDtPath()
    {
        return ""
    }
    Init()
    {
        return this.OnInit()
    }
    Clear()
    {
        return this.PropertyConfigs.clear();
        this.SkillDataDt.clear();
        this.EntityDataDt.clear();
        this.dRu.clear();
        this.KscEntities.clear();
        this.DamageIds.clear();
        this.SetKscPlayerEntity(void 0, 0);
        this.KscInitState = 0;
        this.OnClear()
    }
    OnInit()
    {
        return !0
    }
    OnClear()
    {
        return !0
    }
    get GameplayType()
    {
        return this.KscGameplayType
    }
    SetLogicProxy(t, e)
    {
        this.dRu.set(t, e)
    }
    GetLogicProxy(t)
    {
        if (this.dRu && 0 !== this.dRu.size) return this.dRu.get(t)
    }
    GetKscEntityHandle(t)
    {
        t = this.GetLogicProxy(t);
        if (t) return this.KscEntities.get(t)
    }
    RemoveLogicProxy(t)
    {
        return this.dRu.delete(t)
    }
    GetAllEntityIds()
    {
        return Array.from(this.dRu.keys())
    }
    GetEntityCreatureId(t)
    {
        t = this.KscEntities.get(t);
        return t?.Valid ? t.CreatureDataId : 0
    }
    GetEntityPathById(t)
    {
        return this.EntityDataDt.get(t)?.[1]
    }
    SetKscPlayerEntity(t, e)
    {
        this.KscPlayerEntity = t;
        this.NextPlayerHpSyncTime = 0;
        this.IsHpModify = !1, t ? (this.KscPlayerEntityId = t.EntityId_; this.KscPlayerCreatureDataId = e; this.KscPlayerHeadStateData = new KscHeadStateData_1.KscHeadStateData; this.KscPlayerHeadStateData.EntityId = this.KscPlayerEntityId, (e = t.GetSkillComp()?.AttrSet_?.Attrs_) ? (this.KscPlayerHeadStateData.MaxHp = e.Get(2) ?? 0; this.KscPlayerHeadStateData.Hp = e.Get(3) ?? 0; this.KscPlayerHeadStateData.Shield = e.Get(4) ?? 0) : (this.KscPlayerHeadStateData.MaxHp = 0; this.KscPlayerHeadStateData.Hp = 0; this.KscPlayerHeadStateData.Shield = 0), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnKscPlayerHpChanged; this.KscPlayerHeadStateData)) : (this.KscPlayerEntityId = 0; this.KscPlayerCreatureDataId = 0; this.KscPlayerHeadStateData = void 0, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnKscPlayerHpChanged, void 0))
    }
    IsMapLoadOrWorldDone()
    {
        return 2 === this.KscInitState || 3 === this.KscInitState
    }
    IsCreatureIdValid(t)
    {
        return !1
    }
}
exports.KscSubModelBase = KscSubModelBase;
//# sourceMappingURL=KscSubModelBase.js.map
