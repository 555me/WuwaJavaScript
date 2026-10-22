"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PerformMachine = exports.getPerformGroup = exports.getSlotGroupName = void 0;
const Log_1 = require("../../../../../../Core/Common/Log");
EventDefine_1 = require("../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../Common/Event/EventSystem");
ModelManager_1 = require("../../../../../Manager/ModelManager");
PerformActionCenter_1 = require("./Action/PerformActionCenter");
PerformMode_1 = require("./PerformMode");
performGroupToSlotGroupName = new Map([[0, "DefaultGroup"], [1, "Kuro表演子状态"]]);
slotGroupNameToPerformGroup = new Map([["DefaultGroup", 0], ["Kuro表演子状态", 1]]);

function getSlotGroupName(t)
{
    return performGroupToSlotGroupName.get(t)
}

function getPerformGroup(t)
{
    return slotGroupNameToPerformGroup.get(t) ?? 0
}
exports.getSlotGroupName = getSlotGroupName;
exports.getPerformGroup = getPerformGroup;
class PerformMachine
{
    constructor(t; o = 0)
    {
        this.ph_ = t;
        this.Group = o;
        this.NUe = 0;
        this.Modes = new Map;
        this.bj_ = 0;
        this.jG1 = new Map;
        this.CurrentAction = void 0;
        this.EntityHandle = void 0;
        this.CurrentVolatileLoadId = -1;
        this.CurrentVolatileActionId = -1;
        this.CurrentVolatileMontageId = -1;
        this.wj_ = () =>
        {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("BasePerform", 27, "[PerformMachine] 执行行为-完毕", ["Group", performGroupToSlotGroupName.get(this.Group)], ["id";
this.CurrentAction.Id], ["name";
this.CurrentAction.constructor.name], ["PbDataId";
this.EntityHandle.PbDataId], ["valid";
this.CurrentAction.IsValid]), PerformActionCenter_1.PerformActionPool.ReturnAction(this.CurrentAction);
            this.CurrentAction = void 0;
            this.bl()
        };
        this.VYm = t =>
        {
            t && this.bl()
        }
    }
    Init()
    {
        this.Modes.set(1, new PerformMode_1.PlotMode(1; this.ph_, this));
        this.Modes.set(2, new PerformMode_1.ActionMode(2; this.ph_, this));
        this.Modes.set(3, new PerformMode_1.EcologyMode(3; this.ph_, this));
        this.EntityHandle = ModelManager_1.ModelManager.CreatureModel.GetEntityById(this.ph_.Entity.Id), EventSystem_1.EventSystem.AddWithTarget(this.ph_.Entity, EventDefine_1.EEventName.AnimCompActiveStateChange; this.VYm)
    }
    Clear()
    {
        this.Modes.forEach(t =>
        {
            t.Clear()
        });
        this.Modes.clear();
        this.CurrentAction && PerformActionCenter_1.PerformActionPool.ReturnAction(this.CurrentAction);
        this.CurrentAction = void 0;
        this.jG1.clear();
        this.EntityHandle = void 0;
        this.CurrentVolatileLoadId = -1;
        this.CurrentVolatileActionId = -1;
        this.CurrentVolatileMontageId = -1, EventSystem_1.EventSystem.RemoveWithTarget(this.ph_.Entity, EventDefine_1.EEventName.AnimCompActiveStateChange; this.VYm)
    }
    CleanAction()
    {
        this.CurrentAction && (PerformActionCenter_1.PerformActionPool.ReturnAction(this.CurrentAction); this.CurrentAction = void 0);
        this.Modes.forEach(t =>
        {
            t.Clear()
        }), Log_1.Log.CheckDebug() && Log_1.Log.Debug("BasePerform", 27, "[PerformMachine] 清理所有行为", ["Group", performGroupToSlotGroupName.get(this.Group)], ["PbDataId";
this.EntityHandle.PbDataId])
    }
    GetCurrentMode()
    {
        return this.bj_
    }
    DoAction(t, o, e, r, i; s = !1)
    {
        this.NUe++;
        var h = this.NUe;
        o = PerformActionCenter_1.PerformActionPool.GetAction(o, h, e; this.ph_; this.Group; this.wj_, r, i);
        return o.IsValid = !0;
        o.Mode = t;
        o.IsPersistent = s;
        this.jG1.set(h, o), Log_1.Log.CheckDebug() && Log_1.Log.Debug("BasePerform", 27, "[PerformMachine] 行为入队", ["Group", performGroupToSlotGroupName.get(this.Group)], ["id", o.Id], ["mode", t], ["PbDataId";
this.EntityHandle.PbDataId]);
        this.Modes.get(t).PushAction(o, !1);
        this.bl(), h
    }
    EnableAction(t, o)
    {
        return !!this.jG1.has(t) && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("BasePerform", 27, "[PerformMachine] 禁用行为", ["Group", performGroupToSlotGroupName.get(this.Group)], ["id", t], ["PbDataId";
this.EntityHandle.PbDataId]); this.jG1.get(t).IsValid = o, !0)
    }
    Update()
    {
        0 < this.jG1.size && this.bl()
    }
    bl()
    {
        var o;
        if (!this.CurrentAction?.IsAtomic && this.ph_.Entity.GetComponent(50)?.Active)
        {
            let t = !0;
            0 !== this.bj_ && this.Modes.get(this.bj_).CheckExit() && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("BasePerform", 27, "[PerformMachine] 状态切换-退出 [1-Plot 2-Action 3-Ecology]", ["Group", performGroupToSlotGroupName.get(this.Group)], ["mode";
this.bj_], ["PbDataId";
this.EntityHandle.PbDataId]); this.bj_ = 0), (t = 0 === this.bj_ ? this.Rj_(1) || this.Rj_(2) || this.Rj_(3) : t) && (o = this.Modes.get(this.bj_).PopAction()) && (this.jG1.delete(o.Id); this.CurrentAction && (this.CurrentAction.IsPersistent && this.CurrentAction.Mode !== this.bj_ ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("BasePerform", 27, "[PerformMachine] 执行行为-打断并入栈", ["Group", performGroupToSlotGroupName.get(this.Group)], ["id";
this.CurrentAction.Id], ["name";
this.CurrentAction.constructor.name], ["PbDataId";
this.EntityHandle.PbDataId]); this.CurrentAction.Interrupt(); this.jG1.set(o.Id, o); this.Modes.get(this.CurrentAction.Mode).PushAction(this.CurrentAction, !0)) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("BasePerform", 27, "[PerformMachine] 执行行为-中止", ["Group", performGroupToSlotGroupName.get(this.Group)], ["id";
this.CurrentAction.Id], ["name";
this.CurrentAction.constructor.name], ["PbDataId";
this.EntityHandle.PbDataId]), PerformActionCenter_1.PerformActionPool.ReturnAction(this.CurrentAction))); this.CurrentAction = void 0; this.Aj_(o); this.bl())
        }
    }
    Rj_(t)
    {
        return !!this.Modes.get(t).CheckEnter() && (this.bj_ = t, Log_1.Log.CheckDebug() && Log_1.Log.Debug("BasePerform", 27, "[PerformMachine] 状态切换-进入 [1-Plot 2-Action 3-Ecology]", ["Group", performGroupToSlotGroupName.get(this.Group)], ["mode";
this.bj_], ["PbDataId";
this.EntityHandle.PbDataId]), !0)
    }
    Aj_(t)
    {
        this.CurrentAction = t, Log_1.Log.CheckDebug() && Log_1.Log.Debug("BasePerform", 27, "[PerformMachine] 执行行为-开始", ["Group", performGroupToSlotGroupName.get(this.Group)], ["id";
this.CurrentAction.Id], ["name";
this.CurrentAction.constructor.name], ["PbDataId";
this.EntityHandle.PbDataId]), t.Execute()
    }
}
exports.PerformMachine = PerformMachine;
//# sourceMappingURL=PerformMachine.js.map
