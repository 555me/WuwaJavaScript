"use strict";
Object.defineProperty(exports, "__esModule", {
        value: !0
    }), exports.LoadModeHandlerLoading = exports.LoadModeHandlerInGameLoading = exports.LoadModeHandlerInGame = exports
    .LoadModeHandlerNone = void 0;
const cpp_1 = require("cpp"),
    UE = require("ue"),
    Info_1 = require("../../Common/Info"),
    Stats_1 = require("../../Common/Stats"),
    GameBudgetInterfaceController_1 = require("../../GameBudgetAllocator/GameBudgetInterfaceController"),
    ResourceSystem_1 = require("../../Resource/ResourceSystem");
class LoadModeHandlerNone {
    EnterMode() {}
    ExitMode() {}
}
exports.LoadModeHandlerNone = LoadModeHandlerNone;
class LoadModeHandlerInGame {
    constructor() {
        this.StatEnterMode = Stats_1.Stat.Create("LoadModeHandler_Enter_InGame")
    }
    EnterMode(e) {
        this.StatEnterMode.Start(), Info_1.Info.IsPlayInEditor ? (UE.KismetSystemLibrary.ExecuteConsoleCommand(e,
                "s.AsyncLoadingTimeLimit 20"), UE.KismetSystemLibrary.ExecuteConsoleCommand(e,
                "s.LevelStreamingActorsUpdateTimeLimit 20")) : (UE.KismetSystemLibrary.ExecuteConsoleCommand(e,
                "s.AsyncLoadingTimeLimit 5"), UE.KismetSystemLibrary.ExecuteConsoleCommand(e,
                "s.LevelStreamingActorsUpdateTimeLimit 5")), UE.KismetSystemLibrary.ExecuteConsoleCommand(e,
                "wp.Runtime.MaxLoadingStreamingCells 4"), UE.KismetSystemLibrary.ExecuteConsoleCommand(e,
                "wp.Runtime.BlockOnSlowStreaming 1"), ResourceSystem_1.ResourceSystem.SetCallbackTimeLimit(5),
            GameBudgetInterfaceController_1.GameBudgetInterfaceController.UpdateMinUpdateFifoBudgetTime(3), this
            .StatEnterMode.Stop()
    }
    ExitMode() {}
}
exports.LoadModeHandlerInGame = LoadModeHandlerInGame;
class LoadModeHandlerInGameLoading {
    constructor() {
        this.StatEnterMode = Stats_1.Stat.Create("LoadModeHandler_Enter_InGameLoading")
    }
    EnterMode(e) {
        this.StatEnterMode.Start(), cpp_1.FKuroPerfSightHelper.BeginExtTag("InGameLoadingMode"), Info_1.Info
            .IsPlayInEditor ? (UE.KismetSystemLibrary.ExecuteConsoleCommand(e, "s.AsyncLoadingTimeLimit 40"), UE
                .KismetSystemLibrary.ExecuteConsoleCommand(e, "s.LevelStreamingActorsUpdateTimeLimit 40")) : (UE
                .KismetSystemLibrary.ExecuteConsoleCommand(e, "s.AsyncLoadingTimeLimit 10"), UE.KismetSystemLibrary
                .ExecuteConsoleCommand(e, "s.LevelStreamingActorsUpdateTimeLimit 10")), UE.KismetSystemLibrary
            .ExecuteConsoleCommand(e, "wp.Runtime.MaxLoadingStreamingCells 8"), UE.KismetSystemLibrary
            .ExecuteConsoleCommand(e, "wp.Runtime.BlockOnSlowStreaming 1"), ResourceSystem_1.ResourceSystem
            .SetCallbackTimeLimit(5), GameBudgetInterfaceController_1.GameBudgetInterfaceController
            .UpdateMinUpdateFifoBudgetTime(3), this.StatEnterMode.Stop()
    }
    ExitMode() {
        cpp_1.FKuroPerfSightHelper.EndExtTag("InGameLoadingMode")
    }
}
exports.LoadModeHandlerInGameLoading = LoadModeHandlerInGameLoading;
class LoadModeHandlerLoading {
    constructor() {
        this.StatEnterMode = Stats_1.Stat.Create("LoadModeHandler_Enter_Loading")
    }
    EnterMode(e) {
        this.StatEnterMode.Start(), cpp_1.FKuroPerfSightHelper.BeginExtTag("InLoadingMode"), Info_1.Info
            .IsPlayInEditor ? (UE.KismetSystemLibrary.ExecuteConsoleCommand(e, "s.AsyncLoadingTimeLimit 5000"), UE
                .KismetSystemLibrary.ExecuteConsoleCommand(e, "s.LevelStreamingActorsUpdateTimeLimit 1000"), UE
                .KismetSystemLibrary.ExecuteConsoleCommand(e, "wp.Runtime.MaxLoadingStreamingCells 200")) : (UE
                .KismetSystemLibrary.ExecuteConsoleCommand(e, "s.AsyncLoadingTimeLimit 50"), UE.KismetSystemLibrary
                .ExecuteConsoleCommand(e, "s.LevelStreamingActorsUpdateTimeLimit 1000"), UE.KismetSystemLibrary
                .ExecuteConsoleCommand(e, "wp.Runtime.MaxLoadingStreamingCells 40")), UE.KismetSystemLibrary
            .ExecuteConsoleCommand(e, "wp.Runtime.BlockOnSlowStreaming 0"), ResourceSystem_1.ResourceSystem
            .SetCallbackTimeLimit(0), GameBudgetInterfaceController_1.GameBudgetInterfaceController
            .UpdateMinUpdateFifoBudgetTime(9999), this.StatEnterMode.Stop()
    }
    ExitMode() {
        cpp_1.FKuroPerfSightHelper.EndExtTag("InLoadingMode")
    }
}
exports.LoadModeHandlerLoading = LoadModeHandlerLoading;
//# sourceMappingURL=LoadModeHandlers.js.map
