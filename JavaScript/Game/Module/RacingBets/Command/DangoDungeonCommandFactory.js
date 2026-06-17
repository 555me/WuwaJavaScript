"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.DangoDungeonCommandFactory = void 0;
const OpenRacingBetsDungeonResultViewCommand_1 = require("./OpenRacingBetsDungeonResultViewCommand");
OpenRacingBetsGamePlayPreviewViewCommand_1 = require("./OpenRacingBetsGamePlayPreviewViewCommand");
OpenRacingBetsGamePlayViewCommand_1 = require("./OpenRacingBetsGamePlayViewCommand");
RacingBetsBlackHoleTransmitCommand_1 = require("./RacingBetsBlackHoleTransmitCommand");
RacingBetsChangeDangoCameraBlendCommand_1 = require("./RacingBetsChangeDangoCameraBlendCommand");
RacingBetsDangoChangeHighCommand_1 = require("./RacingBetsDangoChangeHighCommand");
RacingBetsDangoDestinationCommand_1 = require("./RacingBetsDangoDestinationCommand");
RacingBetsDangoMoveCommand_1 = require("./RacingBetsDangoMoveCommand");
RacingBetsDangoRankChangeCommand_1 = require("./RacingBetsDangoRankChangeCommand");
RacingBetsDangoRoundStartCommand_1 = require("./RacingBetsDangoRoundStartCommand");
RacingBetsDangoTransmitCommand_1 = require("./RacingBetsDangoTransmitCommand");
RacingBetsDiceCommand_1 = require("./RacingBetsDiceCommand");
RacingBetsDungeonBeginCommand_1 = require("./RacingBetsDungeonBeginCommand");
RacingBetsInitDungeonCommand_1 = require("./RacingBetsInitDungeonCommand");
RacingBetsNextRoundRequestCommand_1 = require("./RacingBetsNextRoundRequestCommand");
RacingBetsOrganEffectCommand_1 = require("./RacingBetsOrganEffectCommand");
RacingBetsRoundStartCommand_1 = require("./RacingBetsRoundStartCommand");
RacingBetsSkillCommand_1 = require("./RacingBetsSkillCommand");
class DangoDungeonCommandFactory
{

    static CreateRacingBetsInitDungeonCommand(n, e, a)
    {

        var t = new RacingBetsInitDungeonCommand_1.RacingBetsInitDungeonCommand;
        return t.Init(n, e, a), t
    }
    static CreateOpenRacingBetsGameplayView()
    {

        return new OpenRacingBetsGamePlayViewCommand_1.OpenRacingBetsGamePlayViewCommand
    }
    static CreateOpenRacingBetsGamePlayPreviewView(n = !1)
    {

        var e = new OpenRacingBetsGamePlayPreviewViewCommand_1.OpenRacingBetsGamePlayPreviewViewCommand;
        return e.Init(n), e
    }
    static CreateRacingBetsDungeonBeginCommand()
    {

        return new RacingBetsDungeonBeginCommand_1.RacingBetsDungeonBeginCommand
    }
    static CreateRacingBetsRoundStartCommand()
    {

        return new RacingBetsRoundStartCommand_1.RacingBetsRoundStartCommand
    }
    static CreateRacingBetsDangoRoundStartCommand(n)
    {

        var e = new RacingBetsDangoRoundStartCommand_1.RacingBetsDangoRoundStartCommand;
        return e.Init(n), e
    }
    static CreateRacingBetsDiceCommand(n, e)
    {

        var a = new RacingBetsDiceCommand_1.RacingBetsDiceCommand;
        return a.Init(n, e), a
    }
    static CreateRacingBetsSkillCommand(n)
    {

        var e = new RacingBetsSkillCommand_1.RacingBetsSkillCommand;
        return e.Init(n), e
    }
    static CreateRacingBetsDangoMoveCommand(n)
    {

        var e = new RacingBetsDangoMoveCommand_1.RacingBetsDangoMoveCommand;
        return e.Init(n), e
    }
    static CreateRacingBetsDangoChangeHighCommand(n)
    {

        var e = new RacingBetsDangoChangeHighCommand_1.RacingBetsDangoChangeHighCommand;
        return e.Init(n), e
    }
    static CreateRacingBetsDangoTransmitCommand(n)
    {

        var e = new RacingBetsDangoTransmitCommand_1.RacingBetsDangoTransmitCommand;
        return e.Init(n), e
    }
    static CreateRacingBetsBlackHoleTransmitCommand(n)
    {

        var e = new RacingBetsBlackHoleTransmitCommand_1.RacingBetsBlackHoleTransmitCommand;
        return e.Init(n), e
    }
    static CreateRacingBetsChangeDangoCameraBlendCommand(n)
    {

        var e = new RacingBetsChangeDangoCameraBlendCommand_1.RacingBetsChangeDangoCameraBlendCommand;
        return e.SetDangoId(n), e
    }
    static CreateRacingBetsNextRoundRequestCommand(n, e, a)
    {

        var t = new RacingBetsNextRoundRequestCommand_1.RacingBetsNextRoundRequestCommand;
        return t.Init(n, e, a), t
    }
    static CreateOpenRacingBetsDungeonResultView(n)
    {

        var e = new OpenRacingBetsDungeonResultViewCommand_1.OpenRacingBetsDungeonResultViewCommand;
        return e.Init(n), e
    }
    static CreateRacingBetsDangoDestinationCommand(n)
    {

        var e = new RacingBetsDangoDestinationCommand_1.RacingBetsDangoDestinationCommand;
        return e.Init(n), e
    }
    static CreateRacingBetsDangoRankChangeCommand(n)
    {

        var e = new RacingBetsDangoRankChangeCommand_1.RacingBetsDangoRankChangeCommand;
        return e.Init(n), e
    }
    static CreateRacingBetsOrganEffectCommand(n)
    {

        var e = new RacingBetsOrganEffectCommand_1.RacingBetsOrganEffectCommand;
        return e.Init(n), e
    }
}
exports.DangoDungeonCommandFactory = DangoDungeonCommandFactory;
//# sourceMappingURL=DangoDungeonCommandFactory.js.map
