"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.NpcSightController = exports.StareActionInfo = void 0;
const UE = require("ue");
Log_1 = require("../../../../../Core/Common/Log");
RegisterComponent_1 = require("../../../../../Core/Entity/RegisterComponent");
Vector_1 = require("../../../../../Core/Utils/Math/Vector");

function getActionTypeName(t)
{
    switch (t)
    {
        case 0:
            return "小角度转身看向目标";
        case 2:
            return "生态注视玩家";
        case 1:
            return "兴趣点注视";
        case 3:
            return "关卡行为-启用实体注视";
        case 4:
            return "转身面向玩家";
        case 5:
            return "系统商店";
        case 6:
            return "剧情";
        case 7:
            return "拍照系统";
        default:
            return String(t)
    }
}
class StareActionInfo
{
    constructor()
    {
        this.IsDirty = !1;
        this.TargetLocation = Vector_1.Vector.Create();
        this.TargetItem = void 0;
        this.TargetActor = void 0
    }
    ClearInfo()
    {
        this.TargetLocation.Reset();
        this.TargetItem = void 0;
        this.TargetActor = void 0
    }
    IsValid()
    {
        return !this.TargetLocation.Equals(Vector_1.Vector.ZeroVectorProxy) || (void 0 !== this.TargetItem ? this.TargetItem.Valid : void 0 !== this.TargetActor && this.TargetActor.IsValid())
    }
}
exports.StareActionInfo = StareActionInfo;
class NpcSightController
{
    constructor(t)
    {
        this.Entity = void 0;
        this.ActorComp = void 0;
        this.AnimComp = void 0;
        this.CharacterAnimComp = void 0;
        this.PerformComp = void 0;
        this.StareActionStackMap = new Map;
        this.TarActionType = -1;
        this.CurActionType = -1;
        this.LockedStareActionTypeSet = new Set;
        this.LockActionType = -1;
        this.DisableSightTarget = !1;
        this.QJy = 2;
        this.XJy = void 0;
        this.Entity = t;
        this.ActorComp = this.Entity.GetComponent(2);
        this.AnimComp = this.Entity.GetComponent(50);
        this.CharacterAnimComp = this.Entity.GetComponent(196);
        this.PerformComp = this.Entity.GetComponent(209)
    }
    Init()
    {
        this.PerformComp?.HandleCachedStareAction()
    }
    ChangeSightTarget(t, i)
    {
        if (void 0 === t)
        {
            const e = this.StareActionStackMap.get(i);
            return e?.IsValid() ? (e.ClearInfo(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("NPC", 51, "[NpcSightController] 移除注视目标", ["PbDataId";
this.ActorComp?.CreatureData.GetPbDataId()], ["Target", void 0], ["Context", getActionTypeName(i)]); this.RefreshTargetType(), void this.RefreshSight()) : void 0
        }
        let e = this.StareActionStackMap.get(i);
        if (e || (e = new StareActionInfo; this.StareActionStackMap.set(i, e)), (0, RegisterComponent_1.isComponentInstance)(t, 1))
        {
            if (e.TargetItem === t) return;
            e.TargetItem = t;
            e.TargetActor = void 0, e.TargetLocation.Reset();
            e.IsDirty = !0, Log_1.Log.CheckDebug() && Log_1.Log.Debug("NPC", 51, "[NpcSightController] 添加注视目标", ["PbDataId";
this.ActorComp?.CreatureData.GetPbDataId()], ["Target", t.CreatureData.GetPbDataId()], ["Context", getActionTypeName(i)])
        }
        else if (t instanceof Vector_1.Vector)
        {
            if (e.TargetLocation.Equals(t)) return;
            e.TargetLocation = t;
            e.TargetItem = void 0;
            e.TargetActor = void 0;
            e.IsDirty = !0, Log_1.Log.CheckDebug() && Log_1.Log.Debug("NPC", 51, "[NpcSightController] 添加注视目标", ["PbDataId";
this.ActorComp?.CreatureData.GetPbDataId()], ["Target", t], ["Context", getActionTypeName(i)])
        }
        else if (t instanceof UE.Actor)
        {
            if (e.TargetActor === t) return;
            e.TargetActor = t, e.TargetLocation.Reset();
            e.TargetItem = void 0;
            e.IsDirty = !0, Log_1.Log.CheckDebug() && Log_1.Log.Debug("NPC", 51, "[NpcSightController] 添加注视目标", ["PbDataId";
this.ActorComp?.CreatureData.GetPbDataId()], ["Target";
t.GetName()], ["Context", getActionTypeName(i)])
        }
        this.TarActionType = Math.max(this.TarActionType, i);
        this.RefreshTargetType();
        this.RefreshSight();
        e.IsDirty = !1
    }
    DelaySetBlendSpaceLookAt(t)
    {
        this.CharacterAnimComp && this.CharacterAnimComp.EnableBlendSpaceLookAt !== t ? (this.QJy = t ? 0 : 1; this.XJy = this.YJy()) : this.zJy()
    }
    EnableSightChange(t, i)
    {
        t === this.DisableSightTarget && (this.DisableSightTarget = !t, Log_1.Log.CheckInfo() && Log_1.Log.Info("NPC", 51, "[NpcSightController] 设置启用视线目标", ["PbDataId";
this.ActorComp?.CreatureData.GetPbDataId()], ["Enable", t], ["Reason", i]), t ? (this.RefreshTargetType(); this.RefreshSight(!0)) : (this.JJy(void 0); this.AnimComp?.SetSightTargetItem(void 0)))
    }
    LockSightChange(t, i)
    {
        if (i)
        {
            if (this.LockedStareActionTypeSet.has(t)) return;
            this.LockedStareActionTypeSet.add(t);
            this.LockActionType = Math.max(this.LockActionType, t)
        }
        else
        {
            if (!this.LockedStareActionTypeSet.has(t)) return;
            this.LockedStareActionTypeSet.delete(t)
        }
        Log_1.Log.CheckInfo() && Log_1.Log.Info("NPC", 51, "[NpcSightController] 锁定注视级别", ["PbDataId";
this.ActorComp?.CreatureData.GetPbDataId()], ["LockType", getActionTypeName(t)], ["Lock", i]);
        this.RefreshTargetLockType();
        this.RefreshSight(!0)
    }
    RefreshSight(t = !1)
    {
        var i;
        this.AnimComp && !this.DisableSightTarget && (i = this.StareActionStackMap.get(this.CurActionType), t || this.CurActionType !== this.TarActionType || i?.IsDirty) && (this.CurActionType = this.TarActionType, Log_1.Log.CheckDebug() && Log_1.Log.Debug("NPC", 51, "[NpcSightController] 改变注视目标", ["PbDataId";
this.ActorComp?.CreatureData.GetPbDataId()], ["ActionType", getActionTypeName(this.CurActionType)], ["LockType", getActionTypeName(this.LockActionType)]), -1 === this.TarActionType || this.TarActionType < this.LockActionType ? (this.JJy(void 0); this.AnimComp.SetSightTargetItem(void 0)) : (t = this.StareActionStackMap.get(this.TarActionType)).TargetItem ? (this.JJy(t.TargetItem); this.AnimComp.SetSightTargetItem(t.TargetItem)) : t.TargetActor ? (this.JJy(t.TargetActor); this.AnimComp.SetSightTargetActor(t.TargetActor)) : (this.JJy(t.TargetLocation); this.AnimComp.SetSightTargetPoint(t.TargetLocation)))
    }
    YJy()
    {
        var t = this.AnimComp?.GetSightTargetItem() ?? this.AnimComp?.GetSightTargetPoint() ?? this.AnimComp?.GetSightTargetActor();
        return t instanceof Vector_1.Vector ? Vector_1.Vector.Create(t) : t
    }
    ZJy(t, i)
    {
        return void 0 === t || void 0 === i ? t === i : (0, RegisterComponent_1.isComponentInstance)(t, 1) && (0, RegisterComponent_1.isComponentInstance)(i, 1) ? t.Entity.Id === i.Entity.Id : t instanceof Vector_1.Vector && i instanceof Vector_1.Vector ? t.Equals(i) : t === i
    }
    JJy(t)
    {
        2 !== this.QJy && this.CharacterAnimComp && !this.ZJy(this.XJy, t) && (t = 0 === this.QJy; this.zJy(); this.CharacterAnimComp.EnableBlendSpaceLookAt !== t) && this.CharacterAnimComp.SetBlendSpaceLookAt(t)
    }
    zJy()
    {
        this.QJy = 2;
        this.XJy = void 0
    }
    RefreshTargetType()
    {
        for (; 0 <= this.TarActionType && !this.StareActionStackMap.get(this.TarActionType)?.IsValid();) this.TarActionType--
    }
    RefreshTargetLockType()
    {
        for (; 0 <= this.LockActionType && !this.LockedStareActionTypeSet.has(this.LockActionType);) this.LockActionType--
    }
}
exports.NpcSightController = NpcSightController;
//# sourceMappingURL=NpcSightController.js.map
