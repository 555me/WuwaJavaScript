"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ServerNotifyAssistant = void 0;
const Log_1 = require("../../../../Core/Common/Log");
Protocol_1 = require("../../../../Core/Define/Net/Protocol");
Net_1 = require("../../../../Core/Net/Net");
MathUtils_1 = require("../../../../Core/Utils/MathUtils");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
UiManager_1 = require("../../../Ui/UiManager");
ActionTask_1 = require("../../../World/Task/ActionTask");
DelayTask_1 = require("../../../World/Task/DelayTask");
TaskSystem_1 = require("../../../World/Task/TaskSystem");
ConfirmBoxController_1 = require("../../ConfirmBox/ConfirmBoxController");
ConfirmBoxDefine_1 = require("../../ConfirmBox/ConfirmBoxDefine");
InfrastructureController_1 = require("../../Infrastructure/InfrastructureController");
GeneralLogicTreeDefine_1 = require("../Define/GeneralLogicTreeDefine");
ControllerAssistantBase_1 = require("./ControllerAssistantBase");
class ServerNotifyAssistant extends ControllerAssistantBase_1.ControllerAssistantBase
{
    constructor()
    {
        super(...arguments);
        this.X$t = e =>
        {
            var o = MathUtils_1.MathUtils.LongToBigInt(e.C9n);
            r = ModelManager_1.ModelManager.GeneralLogicTreeModel.GetBehaviorTree(o);
            r ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("Quest", 19, "行为树节点状态更新", ["树Id", r.TreeConfigId], ["节点Id", e.b5n], ["节点状态", GeneralLogicTreeDefine_1.btNodeStatusLogString[e.H6n]]), r.UpdateNodeState(0, e.b5n, e.H6n)) : Log_1.Log.CheckError() && Log_1.Log.Error("GeneralLogicTree", 19, "收到节点状态更新协议时：行为树不存在，1.检查本地配置是否正确 2.服务端检查协议下发顺序", ["treeId", o])
        };
        this.$$t = e =>
        {
            var o = MathUtils_1.MathUtils.LongToBigInt(e.C9n);
            r = ModelManager_1.ModelManager.GeneralLogicTreeModel.GetBehaviorTree(o);
            r ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Quest", 19, "行为树节点进度更新", ["树Id", r.TreeConfigId], ["节点Id", e.b5n]), r.UpdateNodeProgress(e.b5n, e.nvs)) : Log_1.Log.CheckError() && Log_1.Log.Error("GeneralLogicTree", 19, "收到节点进度更新协议时：行为树不存在，1.检查本地配置是否正确 2.服务端检查协议下发顺序", ["treeId", o])
        };
        this.Y$t = e =>
        {
            var o = MathUtils_1.MathUtils.LongToBigInt(e.C9n);
            o = ModelManager_1.ModelManager.GeneralLogicTreeModel.GetBehaviorTree(o);
            o ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("Quest", 19, "行为树ChildQuest节点状态更新", ["树Id", o.TreeConfigId], ["节点Id", e.b5n], ["ChildQuest子节点状态", GeneralLogicTreeDefine_1.btChildQuestNodeStatusLogString[e.H6n]]), o.UpdateChildQuestNodeState(e.b5n, e.H6n, 0)) : Log_1.Log.CheckError() && Log_1.Log.Error("GeneralLogicTree", 19, "收到子任务节点状态更新协议时：行为树不存在，1.检查本地配置是否正确 2.服务端检查协议下发顺序", ["treeId", e.C9n])
        };
        this.J$t = e =>
        {
            var o = MathUtils_1.MathUtils.LongToBigInt(e.C9n);
            o = ModelManager_1.ModelManager.GeneralLogicTreeModel.GetBehaviorTree(o);
            o ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("GeneralLogicTree", 19, "服务器通知客户端做回退准备", ["treeConfigId", o.TreeConfigId]), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.GeneralLogicTreePrepareRollback, o.TreeConfigId), o.PrepareRollback(e.NEs, e.kEs)) : Log_1.Log.CheckError() && Log_1.Log.Error("GeneralLogicTree", 19, "服务器通知回退准备时：行为树不存在，1.检查本地配置是否正确 2.服务端检查协议下发顺序", ["treeId", e.C9n])
        };
        this.z$t = e =>
        {
            (e.FEs || e.VEs) && (e = new DelayTask_1.DelayTask("OnBtRollbackStartNotify", void 0, () => (ControllerHolder_1.ControllerHolder.LevelLoadingController.OpenLoading(2, 3, "BehaviorTreeRollbackNotify"), !0)), TaskSystem_1.TaskSystem.AddTask(e), TaskSystem_1.TaskSystem.Run())
        };
        this.Z$t = e =>
        {
            var o = MathUtils_1.MathUtils.LongToBigInt(e.C9n);
            r = ModelManager_1.ModelManager.GeneralLogicTreeModel.GetBehaviorTree(o);
            if (r)
            {
                Log_1.Log.CheckInfo() && Log_1.Log.Info("GeneralLogicTree", 19, "服务器通知行为树回退", ["treeConfigId", r.TreeConfigId]);
                var t = ModelManager_1.ModelManager.GeneralLogicTreeModel;
                i = r.IsTracking();
                t.RemoveBehaviorTree(o, 1);
                const n = t.CreateBehaviorTree(e.$Es);
                i && (r.BtType === Protocol_1.Aki.Protocol.hps.Proto_BtTypeLevelPlay ? ModelManager_1.ModelManager.LevelPlayModel.SetTrackLevelPlayId(0) : n.SetTrack(!0));
                t = new ActionTask_1.ActionTask("OnRollbackInfoNotify", () => (ControllerHolder_1.ControllerHolder.LevelLoadingController.CloseLoading(2, "BehaviorTreeRollbackNotify"), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.GeneralLogicTreePrepareRollbackFinish, n?.TreeConfigId ?? 0), !0));
                TaskSystem_1.TaskSystem.AddTask(t), TaskSystem_1.TaskSystem.Run()
            }
            else Log_1.Log.CheckError() && Log_1.Log.Error("GeneralLogicTree", 19, "收到服务器回退通知时：行为树不存在，1.检查本地配置是否正确 2.服务端检查协议下发顺序", ["treeId", o]), ControllerHolder_1.ControllerHolder.LevelLoadingController.CloseLoading(2, "BehaviorTreeRollbackNotify")
        };
        this.Ahl = e =>
        {
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnQuestRedDotStateChange, e.B5n)
        };
        this.eYt = e =>
        {
            var o = MathUtils_1.MathUtils.LongToBigInt(e.C9n);
            r = ModelManager_1.ModelManager.GeneralLogicTreeModel.GetBehaviorTree(o);
            r ? r.UpdateOccupations(e.b5n, e._Es, e.uEs) : Log_1.Log.CheckError() && Log_1.Log.Error("GeneralLogicTree", 19, "收到服务器挂起通知时：行为树不存在，1.检查本地配置是否正确 2.服务端检查协议下发顺序", ["treeId", o])
        };
        this.iYt = e =>
        {
            var o = MathUtils_1.MathUtils.LongToBigInt(e.C9n);
            r = ModelManager_1.ModelManager.GeneralLogicTreeModel.GetBehaviorTree(o);
            r ? r.UpdateTimer(e.HEs) : Log_1.Log.CheckError() && Log_1.Log.Error("GeneralLogicTree", 19, "服务器通知更新定时器时：行为树不存在，1.检查本地配置是否正确 2.服务端检查协议下发顺序", ["treeId", o])
        };
        this.oYt = e =>
        {
            var o = MathUtils_1.MathUtils.LongToBigInt(e.C9n);
            r = ModelManager_1.ModelManager.GeneralLogicTreeModel.GetBehaviorTree(o);
            r || Log_1.Log.CheckError() && Log_1.Log.Error("GeneralLogicTree", 32, "服务器通知更新变量时：行为树不存在，1.检查本地配置是否正确 2.服务端检查协议下发顺序", ["treeId", o]), r.UpdateTreeVars(e)
        };
        this.rYt = e =>
        {
            e = e.cEs;
            if (e && 0 !== e.length)
                for (const o of e) ModelManager_1.ModelManager.GeneralLogicTreeModel.CreateBehaviorTree(o)
        };
        this.nYt = e =>
        {
            e = e.dEs;
            if (e && 0 !== e.length)
                for (const r of e)
                {
                    var o = MathUtils_1.MathUtils.LongToBigInt(r);
                    ModelManager_1.ModelManager.GeneralLogicTreeModel.RemoveBehaviorTree(o)
                }
        };
        this.sYt = e =>
        {
            ModelManager_1.ModelManager.AutoRunModel.ShouldFastSkip = e.C2s, ModelManager_1.ModelManager.AutoRunModel.SetAutoRunMode(e.C2s ? "ServerControlledSkip" : "Disabled"), ModelManager_1.ModelManager.AutoRunModel.SetAutoRunState(e.C2s ? "Running" : "Stopped")
        };
        this.uMa = e =>
        {
            var o = ModelManager_1.ModelManager.PlayerInfoModel.GetId();
            if (!o || e.W5n === o)
            {
                const t = e.K4s;
                if (t) switch (t.uS_)
                {
                    case Protocol_1.Aki.Protocol.tw_.Proto_ActionOpenSystem:
                        var r = t.dS_;
                        r ? ((r = new ConfirmBoxDefine_1.ConfirmBoxDataNew(r.cS_)).FunctionMap.set(1, () =>
                        {
                            this.OpenSystemBoardResultRequest(0, t.w5n)
                        }), r.FunctionMap.set(2, () =>
                        {
                            this.OpenSystemBoardResultRequest(1, t.w5n)
                        }), ConfirmBoxController_1.ConfirmBoxController.ShowConfirmBoxNew(r)) : Log_1.Log.CheckError() && Log_1.Log.Error("GeneralLogicTree", 19, "ActionOpenSystemBoardNotify:打开带返回值的确认框时，服务端下发参数为空");
                        break;
                    case Protocol_1.Aki.Protocol.tw_.Proto_SoaringChallenge:
                        r = t.mS_;
                        if (!r) return void(Log_1.Log.CheckError() && Log_1.Log.Error("GeneralLogicTree", 19, "ActionOpenSystemBoardNotify:打开翱翔结算时，服务端下发参数为空"));
                        r = new GeneralLogicTreeDefine_1.FlySettlementViewParams(r.SMs, r.aS_, r.hS_, r.lS_, ModelManager_1.ModelManager.GeneralLogicTreeModel.HistorySoarScore, t.w5n);
                        UiManager_1.UiManager.OpenView("FlySettlementView", r);
                        break;
                    case Protocol_1.Aki.Protocol.tw_.Proto_FishingHandIn:
                        r = t.fS_;
                        if (!r) return void(Log_1.Log.CheckError() && Log_1.Log.Error("GeneralLogicTree", 10, "ActionOpenSystemBoardNotify:打开捕鱼交付界面时，服务端下发参数为空"));
                        ControllerHolder_1.ControllerHolder.FishingController.OpenDockyardInteractView(r._S_, t.w5n);
                        break;
                    case Protocol_1.Aki.Protocol.tw_.Proto_GreatSwordChallenge:
                        r = t.j$c;
                        if (!r) return void(Log_1.Log.CheckError() && Log_1.Log.Error("GeneralLogicTree", 89, "ActionOpenSystemBoardNotify:打开大剑挑战时，服务端下发参数为空"));
                        ControllerHolder_1.ControllerHolder.GreatSwordController.RequestGreatSwordInfoAndOpenView(r.s5n, t.w5n);
                        break;
                    case Protocol_1.Aki.Protocol.tw_.Proto_InfrHandIn:
                        r = t.O3m;
                        if (!r) return void(Log_1.Log.CheckError() && Log_1.Log.Error("Infrastructure", 87, "ActionOpenSystemBoardNotify:打开基建交付时，服务端下发参数为空"));
                        if (ModelManager_1.ModelManager.CreatureModel.GetIsLoadingScene()) return void ControllerHolder_1.ControllerHolder.GeneralLogicTreeController.OpenSystemBoardResultRequest(0, t.w5n);
                        InfrastructureController_1.InfrastructureController.OpenMaterialDelivery(r.h5n, r.s5n, t.w5n, 1);
                        break;
                    case Protocol_1.Aki.Protocol.tw_.Proto_MotorRaceChallenge:
                        r = t.sAf;
                        if (!r) return void(Log_1.Log.CheckError() && Log_1.Log.Error("GeneralLogicTree", 72, "ActionOpenSystemBoardNotify:打开摩托模拟赛结算时，服务端下发参数为空"));
                        r = new GeneralLogicTreeDefine_1.MotorSettlementViewParams(r.SMs, r.aS_, r.hS_, r.lS_, t.w5n);
                        UiManager_1.UiManager.OpenView("MotorRaceSettlementView", r);
                        break;
                    case Protocol_1.Aki.Protocol.tw_.Proto_GiantSystem:
                        var r = t.Nqy;
                        r ? (r = {
                            EcoType: r.uby,
                            IncId: t.w5n
                        }, UiManager_1.UiManager.OpenView("GiantSystemCollectView", r)) : Log_1.Log.CheckError() && Log_1.Log.Error("GeneralLogicTree", 19, "ActionOpenSystemBoardNotify:打开巨人交付界面时，服务端下发参数为空")
                }
            }
        }
    }
    OnDestroy()
    {}
    OnRegisterNetEvent()
    {
        Net_1.Net.Register(25074; this.X$t), Net_1.Net.Register(17313; this.$$t), Net_1.Net.Register(27182; this.Y$t), Net_1.Net.Register(28671; this.J$t), Net_1.Net.Register(26024; this.z$t), Net_1.Net.Register(26215; this.Z$t), Net_1.Net.Register(15786; this.eYt), Net_1.Net.Register(24576; this.iYt), Net_1.Net.Register(22370; this.oYt), Net_1.Net.Register(20496; this.rYt), Net_1.Net.Register(19654; this.nYt), Net_1.Net.Register(17087; this.sYt), Net_1.Net.Register(16237; this.uMa), Net_1.Net.Register(25499; this.Ahl)
    }
    OnUnRegisterNetEvent()
    {
        Net_1.Net.UnRegister(25074), Net_1.Net.UnRegister(17313), Net_1.Net.UnRegister(27182), Net_1.Net.UnRegister(28671), Net_1.Net.UnRegister(26215), Net_1.Net.UnRegister(15786), Net_1.Net.UnRegister(24576), Net_1.Net.UnRegister(22370), Net_1.Net.UnRegister(20496), Net_1.Net.UnRegister(19654), Net_1.Net.UnRegister(17087), Net_1.Net.UnRegister(16237), Net_1.Net.UnRegister(25499)
    }
    OpenSystemBoardResultRequest(e, o)
    {
        var r = ModelManager_1.ModelManager.PlayerInfoModel.GetId();
        r = Protocol_1.Aki.Protocol.mm_.create(
        {
            W5n: r,
            j7n: e,
            w5n: o
        });
        Net_1.Net.Call(22488, r; e =>
        {
            e.Cvs !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Cvs, 22843, void 0, !1)
        })
    }
}
exports.ServerNotifyAssistant = ServerNotifyAssistant;
//# sourceMappingURL=ServerNotifyAssistant.js.map
