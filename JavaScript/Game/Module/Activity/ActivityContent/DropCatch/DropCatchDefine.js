"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.inputPriority = exports.TimeCommands = exports.CommandData = exports.commandClass = void 0;
const Json_1 = require("../../../../../Core/Common/Json");
DropCatchGameplayCommand_1 = require("./Gameplay/Logic/DropCatchGameplayCommand");
exports.commandClass = {

    SpawnDropItem: new DropCatchGameplayCommand_1.SpawnDropItemCommand,
    AddEnergy: new DropCatchGameplayCommand_1.AddEnergyCommand,
    FullEnergy: new DropCatchGameplayCommand_1.FullEnergyCommand,
    AddScore: new DropCatchGameplayCommand_1.AddScoreCommand,
    AddTime: new DropCatchGameplayCommand_1.AddTimeCommand,
    AddShield: new DropCatchGameplayCommand_1.AddShieldCommand,
    MoveRole: new DropCatchGameplayCommand_1.MoveRoleCommand,
    CrazyMode: new DropCatchGameplayCommand_1.CrazyModeCommand,
    ConvertDropItem: new DropCatchGameplayCommand_1.ConvertDropItemCommand,
    ModifyRoleSpeed: new DropCatchGameplayCommand_1.ModifyRoleSpeedCommand,
    ModifyDropPoolTimeInterval: new DropCatchGameplayCommand_1.ModifyDropPoolTimeIntervalCommand,
    ModifyAddScoreRate: new DropCatchGameplayCommand_1.ModifyAddScoreRateCommand,
    ModifyEnergyGetRate: new DropCatchGameplayCommand_1.ModifyEnergyGetRateCommand,
    ShowLeftMsg: new DropCatchGameplayCommand_1.ShowLeftMsgCommand,
    ShowFloatEff: new DropCatchGameplayCommand_1.ShowFloatEffCommand,
    ChangeRoleColor: new DropCatchGameplayCommand_1.ChangeRoleColorCommand,
    PostAudioEvent: new DropCatchGameplayCommand_1.PostAudioEventCommand,
    PlayFlow: new DropCatchGameplayCommand_1.PlayFlowCommand,
    SetInputEnabled: new DropCatchGameplayCommand_1.SetInputEnabledCommand
};
class CommandData extends Json_1.JsonObjBase
{

    constructor()
    {

        super(...arguments);
        this.CommandName = void 0;
        this.Params = void 0
    }
}
exports.CommandData = CommandData;
class TimeCommands extends Json_1.JsonObjBase
{

    constructor()
    {

        super(...arguments);
        this.Time = void 0;
        this.Commands = void 0
    }
}
exports.TimeCommands = TimeCommands;
exports.inputPriority = [1, 0];
//# sourceMappingURL=DropCatchDefine.js.map
