"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.WuWaGoGameplayEntityBase = exports.GameplayEntityRollbackCapture = void 0;
const GameplayTagUtils_1 = require("../../../../../Core/Utils/GameplayTagUtils");
ModelManager_1 = require("../../../../Manager/ModelManager");
WuWaGoDefine_1 = require("../../WuWaGoDefine");
WuWaGoBaseUnit_1 = require("../WuWaGoBaseUnit");
class GameplayEntityRollbackCapture extends WuWaGoBaseUnit_1.ActorWorldRollbackCapture
{
    constructor(t)
    {
        super(t);
        this.ac = "关卡.Common.状态.封锁";
        this._K0 = 0;
        this.ac = t.State;
        this._K0 = t.StandGridId
    }
    get Entity()
    {
        return this.Unit
    }
    Restore()
    {
        this.Entity.SetStateSilently(this.ac);
        this.Entity.SetStandGridId(this._K0);
        this.RestoreActorWorldTransform()
    }
}
exports.GameplayEntityRollbackCapture = GameplayEntityRollbackCapture;
class WuWaGoGameplayEntityBase extends WuWaGoBaseUnit_1.WuWaGoBaseUnit
{
    constructor(t, e, i, s)
    {
        super(i, s);
        this.EntityType = t;
        this.Actionable = !1;
        this.MoveAbility = !1;
        this.hv0 = "关卡.Common.状态.封锁";
        this.hs0 = WuWaGoDefine_1.INVALID_UNIT_ID;
        this.c30 = void 0;
        this.EntityPbDataId = 0;
        this.lv0 = "关卡.Common.状态.常态";
        this.vSv = void 0;
        this.EntityPbDataId = e
    }
    get State()
    {
        return this.hv0
    }
    get OpenAddClientTags()
    {
        return this.vSv
    }
    SetOpenAddClientTags(t)
    {
        this.vSv = t
    }
    get StandGridId()
    {
        return this.hs0
    }
    GetActorRaw()
    {
        return this.EntityHandle?.Entity?.EntityData?.GetActor()
    }
    get EntityHandle()
    {
        return ModelManager_1.ModelManager.CreatureModel?.GetEntityByPbDataId(this.EntityPbDataId)
    }
    get SceneItemMoveComponent()
    {
        return this.EntityHandle?.Entity?.GetComponent(146)
    }
    SetStandGridId(t)
    {
        var e, i;
        this.hs0 !== t && (this.MarkRollbackDirty(); e = this.c30; i = t === WuWaGoDefine_1.INVALID_UNIT_ID ? void 0 : e?.Id === t ? e : ModelManager_1.ModelManager.WuWaGoModel?.GetGridById(t); this.OnBeforeStandGridChanged(e, i); this.hs0 = t; this.c30 = i; this.OnAfterStandGridChanged(e, i))
    }
    SetInitialState(t)
    {
        this.lv0 = t
    }
    SetState(t)
    {
        return this.hv0 !== t && (this.MarkRollbackDirty(); this.hv0 = t; this.OnStateChanged(t), !0)
    }
    Unlock()
    {
        this.hv0 = this.lv0
    }
    RestoreInitialStateForGameOver()
    {
        this.hv0 = this.lv0
    }
    CaptureRollback()
    {
        return new GameplayEntityRollbackCapture(this)
    }
    SetStateSilently(t)
    {
        this.hv0 !== t && (this.MarkRollbackDirty(); this.hv0 = t)
    }
    OnStateChanged(t)
    {}
    RestoreInitialStateWithStateChanged()
    {
        this.hv0 = this.lv0;
        this.OnStateChanged(this.lv0)
    }
    OnBeforeStandGridChanged(t, e)
    {}
    OnAfterStandGridChanged(t, e)
    {}
    SwitchSceneItemStateByGameplayEntityState(t; e = !0; i = !1)
    {
        var s = this.EntityHandle?.Entity;
        a = s?.GetComponent(224);
        s = s?.GetComponent(0);
        a && s && (t = GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(t), void 0 !== (s = (t = GameplayTagUtils_1.GameplayTagUtils.GetGameplayTagById(t)) ? s.GetModelConfig().场景交互物状态列表.Get(t) : void 0)) && a.SwitchToState(s, e, i)
    }
    Destroy()
    {
        this.SetStandGridId(WuWaGoDefine_1.INVALID_UNIT_ID);
        this.hv0 = "关卡.Common.状态.封锁";
        this.hs0 = WuWaGoDefine_1.INVALID_UNIT_ID;
        this.c30 = void 0
    }
}
exports.WuWaGoGameplayEntityBase = WuWaGoGameplayEntityBase;
//# sourceMappingURL=WuWaGoGameplayEntityBase.js.map
