"use strict";
Object.defineProperty(exports, "__esModule", {
        value: !0
    }), exports.SetInputEnabledCommand = exports.PlayFlowCommand = exports.PostAudioEventCommand = exports
    .ChangeRoleColorCommand = exports.ShowFloatEffCommand = exports.ShowLeftMsgCommand = exports
    .ModifyEnergyGetRateCommand = exports.ModifyAddScoreRateCommand = exports.ModifyDropPoolTimeIntervalCommand =
    exports.ModifyRoleSpeedCommand = exports.MoveRoleCommand = exports.ConvertDropItemCommand = exports
    .AddShieldCommand = exports.AddTimeCommand = exports.CrazyModeCommand = exports.AddScoreCommand = exports
    .FullEnergyCommand = exports.AddEnergyCommand = exports.SpawnDropItemCommand = void 0;
const AudioSystem_1 = require("../../../../../../../Core/Audio/AudioSystem"),
    Log_1 = require("../../../../../../../Core/Common/Log");
class SpawnDropItemCommand {
    Execute(o, e) {
        o.GetLogicContext()
            .GetGameplayDropItemMgr()
            .SpawnDropItem(e.ItemId, e.PosX), Log_1.Log.CheckDebug() && Log_1.Log.Debug("DropCatch", 87,
                "执行指令:SpawnDropItem", ["ItemId", e.ItemId], ["PosX", e.PosX])
    }
}
exports.SpawnDropItemCommand = SpawnDropItemCommand;
class AddEnergyCommand {
    Execute(o, e) {
        o.GetLogicContext()
            .GetGameplayRoleMgr()
            .GetRole()
            ?.AddEnergy(e.Energy, e.IsCalRate), Log_1.Log.CheckDebug() && Log_1.Log.Debug("DropCatch", 87,
                "执行指令:AddEnergy", ["Energy", e.Energy], ["IsCalRate", e.IsCalRate])
    }
}
exports.AddEnergyCommand = AddEnergyCommand;
class FullEnergyCommand {
    Execute(o, e) {
        o.GetLogicContext()
            .GetGameplayRoleMgr()
            .GetRole()
            ?.FullEnergy(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("DropCatch", 87, "执行指令:FullEnergy")
    }
}
exports.FullEnergyCommand = FullEnergyCommand;
class AddScoreCommand {
    Execute(o, e) {
        o.GetLogicContext()
            .GetProxy()
            .AddScore(e.Score), Log_1.Log.CheckDebug() && Log_1.Log.Debug("DropCatch", 87, "执行指令:AddScore", [
                "Score", e.Score
            ])
    }
}
exports.AddScoreCommand = AddScoreCommand;
class CrazyModeCommand {
    Execute(o, e) {
        o.GetLogicContext()
            .GetProxy()
            .GetGameplayView()
            ?.RefreshCrazyMode(!0), Log_1.Log.CheckDebug() && Log_1.Log.Debug("DropCatch", 87, "执行指令:CrazyMode")
    }
}
exports.CrazyModeCommand = CrazyModeCommand;
class AddTimeCommand {
    Execute(o, e) {
        o.GetLogicContext()
            .GetGameplayTimeMgr()
            .AddTime(e.Time), Log_1.Log.CheckDebug() && Log_1.Log.Debug("DropCatch", 87, "执行指令:AddTime", ["Time", e
                .Time
            ])
    }
}
exports.AddTimeCommand = AddTimeCommand;
class AddShieldCommand {
    Execute(o, e) {
        o.GetLogicContext()
            .GetGameplayRoleMgr()
            .GetRole()
            ?.AddShield(e.Time), Log_1.Log.CheckDebug() && Log_1.Log.Debug("DropCatch", 87, "执行指令:AddShield", [
                "Time", e.Time
            ])
    }
}
exports.AddShieldCommand = AddShieldCommand;
class ConvertDropItemCommand {
    Execute(o, e) {
        o.GetLogicContext()
            .GetGameplayDropItemMgr()
            .ConvertDropItem(e.SourceItemId, e.TargetItemId, e.Duration), Log_1.Log.CheckDebug() && Log_1.Log.Debug(
                "DropCatch", 87, "执行指令:ConvertDropItem", ["SourceItemId", e.SourceItemId], ["TargetItemId", e
                    .TargetItemId
                ], ["Duration", e.Duration])
    }
}
exports.ConvertDropItemCommand = ConvertDropItemCommand;
class MoveRoleCommand {
    Execute(o, e) {
        o.GetLogicContext()
            .GetGameplayInputMgr()
            .SetMoveDirectionCommand(e.Direction, e.Duration), Log_1.Log.CheckDebug() && Log_1.Log.Debug(
                "DropCatch", 87, "执行指令:MoveRole", ["Direction", e.Direction], ["Duration", e.Duration])
    }
}
exports.MoveRoleCommand = MoveRoleCommand;
class ModifyRoleSpeedCommand {
    Execute(o, e) {
        var t, a = o.GetLogicContext()
            .GetGameplayRoleMgr()
            .GetRole()
            ?.GetSpeedAttr();
        a ? (t = (o = o.GetLogicContext()
                    .GetGameplayModifierMgr())
                .AddModifierToAttr(a, e.Type, e.Value, e.Duration), "Skill" === e.Source && o.AddSkillModifier(a,
                t), Log_1.Log.CheckDebug() && Log_1.Log.Debug("DropCatch", 87, "执行指令:ModifyRoleSpeed", ["Type", e
                    .Type
                ], ["Value", e.Value], ["Duration", e.Duration], ["Source", e.Source])) : Log_1.Log.CheckError() &&
            Log_1.Log.Error("DropCatch", 87, "角色速度属性不存在")
    }
}
exports.ModifyRoleSpeedCommand = ModifyRoleSpeedCommand;
class ModifyDropPoolTimeIntervalCommand {
    Execute(o, e) {
        for (const r of e.Modifiers)
            if (void 0 === r.PoolId)
                for (const d of o.GetLogicContext()
                        .GetGameplayDropItemMgr()
                        .GetDropPools()
                        .values()) {
                    var t = d.SpawnTimeInterval;
                    t ? o.GetLogicContext()
                        .GetGameplayModifierMgr()
                        .AddModifierToAttr(t, r.Type, r.Value, r.Duration) : Log_1.Log.CheckError() && Log_1.Log
                        .Error("DropCatch", 87, "掉落池时间间隔属性不存在", ["PoolId", r.PoolId])
                } else {
                    var a = o.GetLogicContext()
                        .GetGameplayDropItemMgr()
                        .GetSpawnTimeIntervalAttrByPoolId(r.PoolId);
                    a ? o.GetLogicContext()
                        .GetGameplayModifierMgr()
                        .AddModifierToAttr(a, r.Type, r.Value, r.Duration) : Log_1.Log.CheckError() && Log_1.Log
                        .Error("DropCatch", 87, "掉落池时间间隔属性不存在", ["PoolId", r.PoolId])
                }
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("DropCatch", 87, "执行指令:ModifyDropPoolTimeInterval", ["Modifiers",
            JSON.stringify(e.Modifiers)
        ])
    }
}
exports.ModifyDropPoolTimeIntervalCommand = ModifyDropPoolTimeIntervalCommand;
class ModifyAddScoreRateCommand {
    Execute(o, e) {
        var t = o.GetLogicContext()
            .GetAddScoreRateAttr(),
            o = o.GetLogicContext()
            .GetGameplayModifierMgr(),
            a = o.AddModifierToAttr(t, e.Type, e.Value, e.Duration);
        "Skill" === e.Source && o.AddSkillModifier(t, a), Log_1.Log.CheckDebug() && Log_1.Log.Debug("DropCatch", 87,
            "执行指令:ModifyAddScoreRate", ["Type", e.Type], ["Value", e.Value], ["Duration", e.Duration], [
                "Source", e.Source
            ])
    }
}
exports.ModifyAddScoreRateCommand = ModifyAddScoreRateCommand;
class ModifyEnergyGetRateCommand {
    Execute(o, e) {
        var t = o.GetLogicContext()
            .GetEnergyGetRateAttr();
        o.GetLogicContext()
            .GetGameplayModifierMgr()
            .AddModifierToAttr(t, e.Type, e.Value, e.Duration), Log_1.Log.CheckDebug() && Log_1.Log.Debug(
                "DropCatch", 87, "执行指令:ModifyEnergyGetRate", ["Type", e.Type], ["Value", e.Value], ["Duration", e
                    .Duration
                ])
    }
}
exports.ModifyEnergyGetRateCommand = ModifyEnergyGetRateCommand;
class ShowLeftMsgCommand {
    Execute(o, e) {
        o.GetLogicContext()
            .GetProxy()
            .GetGameplayView()
            ?.ShowMsgView({
                Type: e.Type,
                Icon: e.Icon,
                TextId: e.TextId,
                Duration: e.Duration
            }), Log_1.Log.CheckDebug() && Log_1.Log.Debug("DropCatch", 87, "执行指令:ShowLeftMsg", ["Type", e.Type], [
                "Icon", e.Icon
            ], ["TextId", e.TextId], ["Duration", e.Duration])
    }
}
exports.ShowLeftMsgCommand = ShowLeftMsgCommand;
class ShowFloatEffCommand {
    Execute(o, e) {
        o.GetLogicContext()
            .GetProxy()
            .GetGameplayView()
            ?.CreateFloatEffView(e.Icon, e.Score ? e.Score * o.GetLogicContext()
                .GetAddScoreRateAttr()
                .GetFinalValue() : void 0), Log_1.Log.CheckDebug() && Log_1.Log.Debug("DropCatch", 87,
                "执行指令:ShowFloatEff", ["params", e])
    }
}
exports.ShowFloatEffCommand = ShowFloatEffCommand;
class ChangeRoleColorCommand {
    Execute(o, e) {
        o.GetLogicContext()
            .GetProxy()
            .GetGameplayView()
            ?.GetRoleView()
            ?.SetChangeColor(e.UseChangeColor, e.HexColor, e.Duration), Log_1.Log.CheckDebug() && Log_1.Log.Debug(
                "DropCatch", 87, "执行指令:ChangeRoleColor", ["params", e])
    }
}
exports.ChangeRoleColorCommand = ChangeRoleColorCommand;
class PostAudioEventCommand {
    Execute(o, e) {
        AudioSystem_1.AudioSystem.PostEvent(e.Event), Log_1.Log.CheckDebug() && Log_1.Log.Debug("DropCatch", 87,
            "执行指令:PostAudioEvent", ["Event", e.Event])
    }
}
exports.PostAudioEventCommand = PostAudioEventCommand;
class PlayFlowCommand {
    Execute(o, e) {
        o.GetLogicContext()
            .GetProxy()
            .PlayFlow(e.FlowId.split(",")), Log_1.Log.CheckDebug() && Log_1.Log.Debug("DropCatch", 87,
                "执行指令:PlayFlow", ["FlowId", e.FlowId])
    }
}
exports.PlayFlowCommand = PlayFlowCommand;
class SetInputEnabledCommand {
    Execute(o, e) {
        o.GetLogicContext()
            .GetProxy()
            .GetGameplayView()
            ?.GetJoystickView()
            ?.SetInputEnabled(e.Enabled), Log_1.Log.CheckDebug() && Log_1.Log.Debug("DropCatch", 87,
                "执行指令:SetInputEnabled", ["Enabled", e.Enabled])
    }
}
exports.SetInputEnabledCommand = SetInputEnabledCommand;
//# sourceMappingURL=DropCatchGameplayCommand.js.map
